// ENG 201 — Research & Argument. Professor Iris Vale, the Rose Room (upstairs).
// After ENG 102 (The Essay): finding sources and judging them (primary and
// secondary, scholarly and popular, credibility, bias, reading laterally);
// quoting, paraphrasing and summarizing without plagiarism; citing in MLA
// (9th edition) and APA (7th edition) — the in-text citation and the list
// entry for a book, a journal article and a web page; building an argument
// (claim, reasons, evidence, warrant); and answering the other side.
//
// Every source named in a lesson is MADE UP for class, and the lesson says so:
// the citation formats are real, the books and articles are not. A DOI shown
// uses the 10.5555 prefix, which Crossref keeps for examples; web addresses
// use example.com, which is reserved for examples.
//
// The board cannot show italics, so a title meant to be in italics is marked
// with *stars* on the board and in the writing exercises (the lesson says so).
//
// Writing exercises are `code` steps of kind 'write': judged on the text he
// writes (words, sentences, paragraphs, uses, lacks, count), with a `review`
// for the AI professor's reading. Shape: see ./index.js.

const lines = (...rows) => rows.join('\n');
const para = (...rows) => rows.join('\n\n');

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

// The sample passage lesson 2 works with (made up for class); lesson 4 quotes it again.
const OKOYE = lines(
  'Turning an office tower into apartments is',
  'rarely simple. Deep floors leave inner rooms',
  'with no windows, and each new kitchen and bath',
  'needs plumbing the building was never built to',
  'carry. So only a minority of office buildings',
  'are good candidates, even where many sit empty.',
  '',
  '— Dana Okoye (made up), 2023, p. 14',
);
const OKOYE_TEXT =
  'Turning an office tower into apartments is rarely simple. Deep floors leave inner rooms with no windows, and each new kitchen and bath needs plumbing the building was never built to carry. So only a minority of office buildings are good candidates, even where many sit empty.';

// A second made-up passage, for lesson 7 (the sample passage of lessons 2 and 4 is Okoye's, above).
const SHAH = lines(
  'Most small shops that fail do not run out of',
  'customers first. They run out of cash. Rent,',
  'wages and stock are due on fixed dates, while',
  'sales arrive unevenly, so a slow month can sink',
  'a business that is otherwise healthy.',
  '',
  '— Priya Shah (made up), 2024, p. 31',
);
const SHAH_TEXT =
  'Most small shops that fail do not run out of customers first. They run out of cash. Rent, wages and stock are due on fixed dates, while sales arrive unevenly, so a slow month can sink a business that is otherwise healthy.';

export const ENG201 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng201-1',
    title: 'Finding and Judging Sources',
    minutes: 14,
    goals: [
      'Turn a topic into a research question and good search terms',
      'Search a library database and Google Scholar well',
      'Tell primary from secondary, and scholarly from popular',
      'Judge a source you have never heard of by reading laterally',
    ],
    steps: [
      {
        say: "Welcome to the Rose Room, and to ENG 201. I'm Professor Vale. I wrote for magazines and for businesses for years, and research paid my rent.",
        board: {
          title: 'ENG 201 · Lesson 1: Finding and Judging Sources',
          lines: [
            'Start with a question, not a topic',
            'Where to search: your library and Google Scholar',
            'Primary or secondary? Scholarly or popular?',
            'Can you trust it? What is its angle?',
          ],
        },
      },
      { say: 'In ENG 102 you built essays around a thesis. This class is about proving one: finding the evidence, using it honestly, and arguing well.' },
      { say: 'None of it stays in school. A market report for a client, a memo to your boss, where to open a business — it all runs on research.' },
      {
        say: "Rule one: research starts with a question, not a topic. A topic is a field. A question is a path through it.",
        board: {
          title: 'From topic to question',
          lines: [
            'Topic: remote work',
            'Narrower: remote work and empty downtown offices',
            'Question: Should cities help turn empty offices into homes?',
            'A good question is specific, and honest people could disagree',
          ],
        },
      },
      { say: "A good research question is specific, and reasonable people could answer it more than one way. If one search answers it, it's a fact, not a question." },
      {
        check: {
          ask: 'Which is the best research question?',
          replies: [
            'What is remote work?',
            'Should cities make it easier to turn empty offices into homes?',
            'Office buildings',
            'How many people live in Chicago?',
          ],
          right: 1,
          why: 'It is specific and arguable. The first asks for a definition, the third is only a topic, and the last is a fact one search will answer.',
        },
      },
      {
        say: "Next, search terms. A library database isn't Google. It matches words, so feed it the key ideas, not a whole sentence.",
        board: {
          title: 'From question to search terms',
          lines: [
            'Pull out the key ideas: office, conversion, housing',
            'List other words for each: adaptive reuse, residential',
            'Quotation marks keep a phrase together: "adaptive reuse"',
            'AND narrows. OR widens. NOT cuts something out.',
            'convert* finds convert, converts, conversion (most databases)',
          ],
        },
      },
      { say: "List other words for each idea. Experts say 'adaptive reuse' where you'd say 'turning offices into homes'. Search their words and you find their work." },
      { say: 'Quotation marks keep a phrase together. AND narrows a search, OR widens it, and NOT cuts something out.' },
      { say: 'And the star. In most library databases, convert-star finds convert, converts and conversion. One search instead of three.' },
      {
        check: {
          ask: 'Your search finds 40,000 results. What helps most?',
          replies: [
            'Add another key idea with AND',
            'Swap AND for OR',
            'Take the quotation marks off',
            'Use the first result and stop',
          ],
          right: 0,
          why: 'AND makes every result contain both ideas, so the pile shrinks. OR and dropping the quotation marks both make it bigger.',
        },
      },
      {
        code: {
          title: 'A Question and a Search',
          kind: 'write',
          prompt: para(
            'Your topic: online reviews and small restaurants. On the first line, write a research question that ends with a question mark. On the second, write a search for a library database.',
            'Your search must use AND, and keep one phrase together in quotation marks.',
          ),
          starter: lines('Question: ', 'Search: '),
          tests: [
            { name: 'asks a real question (with a question mark)', uses: '\\?' },
            { name: 'joins ideas with AND', uses: '\\bAND\\b' },
            { name: 'keeps a phrase together in quotation marks', uses: '"[^"\\n]+"|“[^”\\n]+”' },
            { name: 'between 12 and 60 words in all', words: [12, 60] },
          ],
          hints: [
            'First the question: who, what, and an effect. Do online reviews change something for small restaurants?',
            'Pull out the key ideas: online reviews, restaurants, and what changes — sales, maybe.',
            'Search: "online reviews" AND restaurant* AND (sales OR revenue)',
          ],
          solution: lines(
            'Question: Do online reviews change how much small restaurants earn?',
            'Search: "online reviews" AND restaurant* AND (revenue OR sales)',
          ),
          review: 'A strong answer asks a specific, arguable question (not a definition or a single fact) and turns its key ideas into a search: a phrase in quotation marks, ideas joined with AND, other words for one idea joined with OR, and perhaps a truncation star.',
          after: 'That is a real search. Paste it into your library’s search box tonight and see what comes back.',
        },
      },
      {
        say: "Where to search. Start at your school library's website. Your tuition already pays for databases most people can't get into.",
        board: {
          title: 'Where to search',
          lines: [
            "Your library's site: one search box over many databases",
            "Databases: JSTOR, EBSCO, ProQuest — check your school's list",
            'Filters: peer-reviewed, a date range, full text',
            'Google Scholar: scholarly work from across the web',
            'A paywall? Log in through your library, or ask a librarian',
          ],
        },
      },
      { say: 'Databases like JSTOR, EBSCO and ProQuest hold journals, news and reports. Use their filters: peer-reviewed, a date range, full text.' },
      { say: "Google Scholar searches scholarly work across the web. Under each result, 'Cited by' counts the later papers that cite it. A rough sign it mattered." },
      { say: "Hit a paywall? Don't pay. In Scholar's settings, add your school under Library links, or search the title in your library's catalog." },
      { say: 'And ask a librarian. They are the most underused free help on any campus, and they find in ten minutes what takes you an evening.' },
      { pause: PAUSE },
      {
        say: 'Now, what kind of source did you find? Two questions sort almost everything.',
        board: {
          title: 'Primary or secondary?',
          lines: [
            'Primary: firsthand — the original data, document or event',
            'e.g. census data, a lease, an interview, a court ruling, a survey',
            'Secondary: someone analyzing primary sources',
            'e.g. a journal article, a textbook, a news analysis',
            'Tertiary: summaries of summaries — encyclopedias, Wikipedia',
          ],
        },
      },
      { say: 'A primary source is firsthand: the original data, a document, an interview, a survey you ran. A secondary source analyzes primary ones.' },
      { say: "In a literature class, the novel is primary and a critic's essay about it is secondary. Same idea." },
      { say: 'Wikipedia and encyclopedias are tertiary. Great for getting your bearings and for the sources in their footnotes. Rarely what you cite.' },
      {
        say: 'Second question: scholarly or popular?',
        board: {
          title: 'Scholarly or popular?',
          lines: [
            'Scholarly: by experts, for experts, usually peer-reviewed',
            'Shows its methods, cites its sources, slow to publish',
            'Popular: for anyone — news, magazines, blogs',
            'Fast and readable, but checked less',
            'Trade: by and for an industry, like a brokerage market report',
          ],
        },
      },
      { say: "Peer-reviewed means other experts checked the work before it was published. It's slow, which is exactly why it's trusted." },
      { say: "Popular sources are fast and easy to read: good for last week's news, weaker as proof. Trade reports sit between — useful, but know who's selling." },
      {
        check: {
          ask: 'Your city posts a spreadsheet of every vacant office building. A news site writes a story about it. Which is the primary source?',
          replies: [
            "The city's spreadsheet",
            'The news story',
            'Both are secondary',
          ],
          right: 0,
          why: 'The spreadsheet is the original, firsthand data. The news story reports on it and interprets it, so it is secondary.',
        },
      },
      {
        say: 'Now the hard part: is it any good? Most students read a page top to bottom and decide. Professional fact-checkers do something smarter.',
        board: {
          title: 'Read laterally',
          lines: [
            "Don't judge a site by its own About page",
            'Open new tabs: what do OTHERS say about this source?',
            'Who is behind it? Who pays for it? What do they gain?',
            'Trace each claim back to where it first appeared',
            'Then judge: how current, who wrote it, what evidence, why',
          ],
        },
      },
      { say: 'They leave the page. They open new tabs and search for the source itself: who runs it, who funds it, what others say about it.' },
      { say: "It's called reading laterally — across, not down. A slick site with a neutral name can be a lobby group. Thirty seconds in another tab tells you so." },
      { say: "Then trace the claim. If a blog says 'studies show', find the study. Often it says something smaller than the blog claimed." },
      { say: 'Bias is not the same as wrong. A landlord group and a tenant group can both be accurate, and still choose different facts to show you.' },
      { say: 'So ask what the source wants you to believe, and what it leaves out. Use it knowing its angle, and balance it with others.' },
      {
        check: {
          ask: 'A site called Housing Facts Today says office conversions always fail. What should you do first?',
          replies: [
            "Search the site's name in a new tab to see who runs it",
            'Read its About page carefully',
            'Trust it, because the name sounds neutral',
            'Count how many charts it has',
          ],
          right: 0,
          why: "Read laterally: see what others say about who is behind it. A site's own About page tells you only what it wants you to know.",
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you tell a primary source from a secondary one, and how do you check a source you have never heard of?',
          example: 'Primary = the original (data, a lease, an interview). Secondary = someone analyzing it. To check a new source: leave it, open new tabs, see who is behind it and what others say about it.',
        },
      },
      {
        code: {
          title: 'Size Up a Source',
          kind: 'write',
          prompt: para(
            'Here is a made-up source. In three to five sentences, judge it: name at least two warning signs, and say what you would do next to check it.',
            'A blog post from 2019 on a site called CityLiving Insider. No author is named. It says office conversions "always pay off" and links to no study. The site sells conversion consulting.',
          ),
          starter: 'This source looks fine because the website looks professional.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'names at least two warning signs', count: '\\b(author\\w*|2019|old|outdated|dated|sells?|selling|consult\\w*|profit\\w*|money|stud(y|ies)|evidence|links?|always|bias\\w*|funds?|funded|motive)\\b', min: 2, flags: 'i' },
            { name: 'says what you would do next to check it', uses: '\\b(search\\w*|look\\w* up|tabs?|check\\w*|find|trace|compare|lateral\\w*|other sources|verify)\\b', flags: 'i' },
          ],
          hints: [
            'Go through the facts one by one: when was it written, who wrote it, what proof does it give, and who gains if you believe it?',
            'No author, six years old, "always", no study, and the site sells the very thing it praises: that is a lot of warning signs.',
            'For the next step, think like a fact-checker: what would you search for in a new tab?',
          ],
          solution: 'This post is a weak source. It is several years old, no author is named, and it says conversions "always" pay off without linking to any study. The site also sells conversion consulting, so it gains if readers believe the claim. I would search the site\'s name in a new tab to see who runs it, then look for a recent peer-reviewed study or city report on conversion costs instead.',
          review: 'A strong answer names several warning signs — no author, its age, an absolute claim ("always") with no evidence or link to a study, and a commercial motive (the site sells consulting) — and says what to do next: read laterally about the site and find better, more current sources on the same question.',
          after: 'That is exactly how a fact-checker thinks. Four warning signs, and a plan for what to check next.',
        },
      },
      {
        explain: {
          ask: 'Explain to a classmate what "reading laterally" means, and why it beats reading a site\'s About page.',
          look: ['tab', 'others', 'who', 'fund', 'about'],
          model: "Reading laterally means leaving the site and checking it from outside: open new tabs, search for who runs it and who pays for it, and see what other sources say about it. A site's About page only tells you what it wants you to believe.",
        },
      },
      { say: 'Good work. Next time: what to do with a source once you trust it — quote it, paraphrase it or sum it up, and never steal it.' },
    ],
    recap: [
      'Start with a specific, arguable question, then turn its key ideas into search terms.',
      'Search your library databases and Google Scholar, with AND, OR, quotation marks and filters.',
      'Primary sources are firsthand; secondary sources analyze them. Peer review means experts checked it.',
      'Read laterally: check who is behind a source in other tabs, and trace claims to the original.',
      "Bias is not the same as wrong. Know a source's angle and balance it with others.",
    ],
    words: [
      { term: 'research question', means: 'A specific question that reasonable people could answer in more than one way; the start of any research.' },
      { term: 'database', means: 'A searchable collection of journals, news and reports, like JSTOR, EBSCO or ProQuest. Your library pays for access.' },
      { term: 'Boolean operators', means: 'AND (narrows), OR (widens) and NOT (excludes), for combining search terms.' },
      { term: 'truncation', means: 'A star at the end of a word root, so convert* finds convert, converts and conversion.' },
      { term: 'primary source', means: 'A firsthand source: original data, a document, an interview, a survey, a work of literature.' },
      { term: 'secondary source', means: 'A source that analyzes or interprets primary sources, like a journal article or textbook.' },
      { term: 'peer review', means: 'Checking by other experts before a scholarly work is published.' },
      { term: 'scholarly source', means: 'Written by experts for experts, with methods and citations, usually peer-reviewed.' },
      { term: 'popular source', means: 'Written for a general audience — news, magazines, blogs. Faster, but checked less.' },
      { term: 'lateral reading', means: 'Checking a source by leaving it and seeing what other sources say about it.' },
      { term: 'bias', means: 'A point of view that shapes what a source chooses to say. Not the same as being wrong.' },
    ],
    homework: {
      deed: 'Find two scholarly sources on a question I truly care about',
      how: lines(
        '1. Pick a question you actually care about — for a class, or for work.',
        '2. Write it as one sentence that ends in a question mark.',
        '3. List its 2 or 3 key ideas, and one or two other words for each.',
        "4. Search your school library's website and Google Scholar. Filter to peer-reviewed.",
        '5. Save two articles. For each, write one line: primary or secondary, who wrote it, and one reason to trust it (or not).',
        "6. Stuck? Use your library's chat to ask a librarian. That's what they're there for.",
      ),
      link: 'https://scholar.google.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng201-2',
    title: 'Quote, Paraphrase, Summarize',
    minutes: 14,
    goals: [
      'Choose between quoting, paraphrasing and summarizing',
      'Quote exactly, and fit a quote into your own sentence',
      'Paraphrase in truly your own words — no patchwriting',
      'Say what plagiarism is, and how careful notes prevent it',
    ],
    steps: [
      {
        say: 'Welcome back. Last time you found sources and judged them. Today: how to use their words and ideas — honestly.',
        board: {
          title: 'ENG 201 · Lesson 2: Quote, Paraphrase, Summarize',
          lines: [
            'Quote: their exact words',
            'Paraphrase: their idea, in your words',
            'Summarize: the main point, much shorter',
            'All three get a citation',
          ],
        },
      },
      { say: 'Three tools. A quote uses their exact words. A paraphrase gives their idea in your words. A summary gives only the main point, much shorter.' },
      { say: "And one rule that never bends: all three get a citation. Putting an idea in your own words doesn't make it your idea." },
      {
        say: "Here's a passage we'll work with. The author and article are made up for class, but the problem they describe is real.",
        board: {
          title: 'Sample source (made up for class)',
          code: OKOYE,
        },
      },
      {
        say: "When should you quote? Less often than you'd think. Quote when the exact words matter: they're vivid, or precise, or you're arguing about them.",
        board: {
          title: 'When to use which',
          lines: [
            'Quote: the wording itself matters — vivid, precise, or disputed',
            'Paraphrase: you need the detail, not the wording',
            'Summarize: you need only the big idea',
            'Most of a good paper is YOUR words, with sources woven in',
          ],
        },
      },
      { say: 'Paraphrase when you need the detail but not the wording. Summarize when you need only the big idea — a whole article in two sentences.' },
      { say: 'A paper stitched together from long quotes reads like a scrapbook. Readers want your thinking, with sources as support.' },
      {
        check: {
          ask: 'You want one statistic from a 30-page report. The wording around it is dull. Which tool?',
          replies: [
            'Paraphrase it, with a citation',
            'Quote the whole paragraph',
            'Summarize all 30 pages',
            "Skip the citation — it's just a number",
          ],
          right: 0,
          why: 'You need the detail, not the wording, so paraphrase it — and cite it. A number from a source always needs a citation.',
        },
      },
      {
        say: 'Now quoting well. Copy it exactly — every word, every comma.',
        board: {
          title: 'Quoting well',
          lines: [
            'Copy it exactly — every word and comma',
            'Introduce it: who is speaking, and why they matter',
            'Cut words with an ellipsis (...); add words in [brackets]',
            "Don't let a quote stand alone as its own sentence",
            'Follow it with what YOU think it means',
          ],
        },
      },
      { say: 'If you cut words from the middle, show it with an ellipsis: three dots. If you add a word to make it clear, put it in square brackets.' },
      { say: "Introduce every quote with a signal phrase: who's speaking and why we should listen. A quote dropped in alone, with no lead-in, confuses readers." },
      {
        say: "Here's one done well.",
        board: {
          title: 'A signal phrase',
          lines: ['Signal verbs: argues, notes, warns, finds, points out'],
          code: lines(
            'Urban planner Dana Okoye warns that',
            '"only a minority of office buildings are',
            'good candidates" for new homes (14).',
          ),
        },
      },
      { say: "The quote sits inside my own sentence, and the page number goes in parentheses at the end. Next lesson we'll make citations exact." },
      { say: "And after a quote, say what it means for your point. Never make a quote do your thinking for you." },
      { pause: PAUSE },
      {
        say: 'Now paraphrase. This is where most students slip into plagiarism without meaning to.',
        board: {
          title: 'Paraphrase, not patchwrite',
          lines: [
            'Patchwriting: their sentence, a few words swapped. Still theirs.',
            'A real paraphrase: new words AND a new sentence structure',
            '1. Read until you understand it',
            '2. Close the source. Write it from memory.',
            '3. Check it against the original, then cite it',
          ],
        },
      },
      { say: "Patchwriting is keeping the author's sentence and swapping in synonyms. It looks like your words, but it's still their writing." },
      { say: "The fix is simple. Understand it, close the source, and write it from memory. Then check you didn't borrow a phrase, and cite it." },
      {
        check: {
          ask: 'Which is a fair paraphrase of the Okoye passage?',
          replies: [
            'Turning an office tower into apartments is seldom simple.',
            'Deep floors and missing plumbing make most offices poor fits for homes (Okoye 14).',
            'Only a few office buildings are good candidates, even where many sit empty.',
          ],
          right: 1,
          why: "It uses new words and a new structure, and it's cited. The others keep Okoye's sentences with a word swapped — and give her no credit.",
        },
      },
      {
        code: {
          title: 'Paraphrase the Passage',
          kind: 'write',
          prompt: para(
            'Paraphrase the whole passage in your own words and your own sentence structure, in one to three sentences. End with the citation (Okoye 14). No quotation marks: this is a paraphrase, not a quote.',
            `Okoye, page 14 (made up for class): "${OKOYE_TEXT}"`,
          ),
          starter: 'Turning an office tower into apartments is rarely simple, so only a minority of office buildings are good candidates.',
          tests: [
            { name: 'cites it: (Okoye 14)', uses: '\\(Okoye 14\\)' },
            { name: "borrows none of Okoye's phrases", lacks: '(rarely simple|never built to carry|good candidates|a minority of office buildings|deep floors leave|inner rooms with no windows|even where many sit empty)', flags: 'i' },
            { name: 'no quotation marks — a paraphrase, not a quote', lacks: '["“”]' },
            { name: 'between 15 and 70 words', words: [15, 70] },
          ],
          hints: [
            'Read the passage once more, then look away from it.',
            'Say the idea out loud the way you would to a friend: why are most office towers hard to turn into homes?',
            'Two problems (rooms far from windows, missing plumbing) and one result (only a few buildings work). Write those in your words, then add (Okoye 14).',
          ],
          solution: 'Office towers make awkward homes: their wide floors leave rooms far from any window, and new kitchens and bathrooms need pipes the towers lack. That is why only a small share of empty office buildings can realistically become housing (Okoye 14).',
          review: "A strong paraphrase keeps all of Okoye's meaning — the two problems (rooms without windows, plumbing the building can't carry) and the result (only a minority of buildings are suitable) — in new words and a new sentence shape, borrows no distinctive phrase, and ends with (Okoye 14).",
          after: 'New words, a new shape, the same meaning, and credit given. That is a real paraphrase.',
        },
      },
      {
        say: 'Summary is shorter still: the main point, in your words, with the examples and details left out.',
        board: {
          title: 'Summarize',
          lines: [
            'The main point, in your words — much shorter than the original',
            'Leave out the examples and details',
            "Don't mix in your own opinion",
            'A whole article can be two sentences',
            'Still cite it',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best one-sentence summary of the Okoye passage?',
          replies: [
            'Few office towers suit conversion to homes, mostly because of their design (Okoye 14).',
            'Office towers have deep floors.',
            'Cities should stop wasting money on conversions (Okoye 14).',
          ],
          right: 0,
          why: "It keeps the main point, in new words, and cites it. The second is one detail, and the third puts an opinion in Okoye's mouth that she never gave.",
        },
      },
      {
        say: "Now let's say it plainly. Plagiarism is presenting someone else's words or ideas as your own.",
        board: {
          title: 'Plagiarism — and how to avoid it',
          lines: [
            'Using words or ideas without credit, on purpose or not',
            'Patchwriting, missing quotation marks, a missing citation',
            'Handing in your own old paper again, without permission',
            'AI-written text passed off as yours — follow your class policy',
            'Common knowledge needs no citation. When unsure, cite.',
          ],
        },
      },
      { say: "Most of it isn't theft on purpose. It's a lost citation, a quote that lost its marks, notes where your words and theirs got mixed up." },
      { say: 'So take notes that keep them apart. Put quotes in quotation marks, mark paraphrases with a P, and write the page number every time.' },
      { say: "Common knowledge needs no citation: facts most people know, found in many places — like Washington being the first U.S. president." },
      { say: 'A specific number from one report is not common knowledge. Neither is an idea that one writer came up with. Cite those.' },
      { say: "AI tools: the rules differ by class, so read the syllabus and ask. If you're allowed to use one, say how you used it. MLA and APA both explain how." },
      {
        check: {
          ask: 'Which of these needs a citation?',
          replies: [
            'That the United States has fifty states',
            "A vacancy rate you read in one city's report",
            'Your own opinion that the city should act',
          ],
          right: 1,
          why: 'A specific figure from one source always needs credit. Facts everyone knows, and your own opinions, do not.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between quoting, paraphrasing and summarizing — and what is patchwriting?',
          example: 'Quote = their exact words, in quotation marks. Paraphrase = their idea in my words and my sentence shape. Summary = just the main point, much shorter. Patchwriting = their sentence with a few words swapped — still plagiarism. Cite all three.',
        },
      },
      {
        code: {
          title: 'Quote It Well',
          kind: 'write',
          prompt: para(
            'Write two to four sentences that use a short quote from the Okoye passage. Introduce it with a signal phrase that names Okoye, quote her exact words in quotation marks, put the page in parentheses — (14) — and then add a sentence of your own about what it means.',
            `Okoye, page 14 (made up for class): "${OKOYE_TEXT}"`,
          ),
          starter: '"Only a minority of office buildings are good candidates."',
          tests: [
            { name: 'names Okoye in a signal phrase', uses: 'Okoye' },
            { name: 'quotes her exact words in quotation marks', uses: '["“][^"”]*(turning an office tower|rarely simple|deep floors leave|with no windows|each new kitchen|never built to carry|only a minority|a minority of office|good candidates|even where many sit empty)[^"”]*["”]', flags: 'i' },
            { name: 'gives the page: (14)', uses: '\\((Okoye )?14\\)' },
            { name: 'two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'Pick a short, striking phrase — not the whole passage. "only a minority of office buildings are good candidates" works well.',
            'Lead in with a signal phrase: Planner Dana Okoye warns that "..." (14).',
            'Then one sentence of your own: what does that mean for a city deciding where to spend money?',
          ],
          solution: 'Empty towers are not an easy fix. Urban planner Dana Okoye warns that "only a minority of office buildings are good candidates" for new homes (14). A city that wants more housing should aim its help at the buildings that can really work.',
          review: 'A strong answer names Okoye in a signal phrase, quotes a short stretch of her exact words inside quotation marks, fits the quote into its own sentence, gives the page as (14), and follows it with a sentence of the writer’s own that says what the quote means.',
          after: 'Introduced, quoted exactly, cited and explained. That is how quotes look in papers that earn A’s.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why changing a few words in a sentence from a source is not a real paraphrase.',
          look: ['structure', 'own words', 'close', 'cite', 'patchwriting'],
          model: "Swapping a few words keeps the author's sentence and its shape — that's patchwriting, and it's still their writing. A real paraphrase comes from understanding: close the source, write the idea in your own words and structure, then cite it.",
        },
      },
      { say: "Next time we make citations exact, in the two styles you'll meet most often: MLA and APA." },
    ],
    recap: [
      'Quote when the wording matters; paraphrase for detail; summarize for the big idea.',
      'Quote exactly, introduce it with a signal phrase, and say what it means after.',
      'A real paraphrase changes the words AND the structure: read, close the source, write, check.',
      'Plagiarism is using words or ideas without credit. Careful notes prevent most of it.',
      'Cite everything you took except common knowledge. When unsure, cite.',
    ],
    words: [
      { term: 'quotation', means: "A source's exact words, inside quotation marks, with a citation." },
      { term: 'paraphrase', means: "A source's idea in your own words and sentence structure, about as detailed as the original, with a citation." },
      { term: 'summary', means: 'The main point of a source, in your own words, much shorter than the original, with a citation.' },
      { term: 'signal phrase', means: 'Words that introduce a source: "Okoye warns that ..."' },
      { term: 'ellipsis', means: 'Three dots (...) showing words cut from a quotation.' },
      { term: 'square brackets', means: '[ ] around a word you added to a quotation to make it clear.' },
      { term: 'patchwriting', means: "Keeping a source's sentence and swapping in synonyms. Still plagiarism." },
      { term: 'plagiarism', means: "Presenting someone else's words or ideas as your own, on purpose or not." },
      { term: 'common knowledge', means: 'Facts most people know and can find in many places. They need no citation.' },
    ],
    homework: {
      deed: 'Paraphrase and summarize a real article, then check it against the source',
      how: lines(
        '1. Pick one article you found last time, or any article for a class.',
        '2. Choose one paragraph. Read it twice, then close it.',
        '3. Write a paraphrase from memory.',
        '4. Open the article again and underline any phrase you borrowed. Rewrite those.',
        '5. Summarize the whole article in two sentences.',
        "6. Add the author and page to both. Keep them in a notes file — you'll cite them properly next lesson.",
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng201-3',
    title: 'Citing in MLA and APA',
    minutes: 15,
    goals: [
      'Know when to use MLA and when to use APA',
      'Write in-text citations in both styles',
      'Build the list entry for a book, an article and a web page in both styles',
    ],
    steps: [
      {
        say: 'Welcome back. Today is the least glamorous lesson in this class, and one of the most useful: citing sources exactly.',
        board: {
          title: 'ENG 201 · Lesson 3: Citing in MLA and APA',
          lines: [
            'Why citations exist',
            'MLA or APA: which, and when',
            'In-text citations',
            'Entries for a book, an article, a web page',
            'Tools that help — and their mistakes',
          ],
        },
      },
      { say: "A citation does two jobs. It gives credit, and it lets your reader find the source and check you. It's a trail anyone can follow." },
      { say: 'Every citation has two halves: a short tag in your sentence, and a full entry in a list at the end. The tag points to the entry.' },
      {
        say: 'Which style? Your professor, editor or company decides, so read the syllabus. But the usual split is this.',
        board: {
          title: 'MLA or APA?',
          lines: [
            'MLA: English, languages, the humanities',
            'APA: psychology, education, nursing, business, social sciences',
            'Chicago: history, and many book publishers',
            'Above all: use what the syllabus says',
            'One style per paper. Never mix them.',
          ],
        },
      },
      { say: 'MLA cares most about who wrote it and where in the text. APA puts the year up front, because in the sciences, newer research often matters most.' },
      { say: "Today's sources are all made up for class. The formats are real: MLA's ninth edition and APA's seventh, the current ones." },
      {
        say: "MLA first. In your sentence, it's the author's last name and the page, with no comma between.",
        board: {
          title: 'MLA in-text',
          lines: [
            '(Author page), no comma: (Marsh 42)',
            'Named in your sentence? Just the page: Marsh argues ... (42).',
            'Two authors: (Reyes and Liu 50)',
            'Three or more: (Reyes et al. 50)',
            'No page, like a web page? Just the name: (Shah)',
          ],
        },
      },
      { say: "If you named the author in your sentence, give just the page. And the period goes after the closing parenthesis. That one catches everyone." },
      {
        check: {
          ask: 'Which MLA in-text citation is right?',
          replies: ['(Marsh, 42).', '(Marsh 42).', '(Marsh p. 42).', '(42 Marsh).'],
          right: 1,
          why: 'MLA is the last name and the page — no comma, no p. — and the period comes after the parentheses.',
        },
      },
      {
        say: "MLA's list at the end is called Works Cited: full entries, A to Z by last name. Here's a book.",
        board: {
          title: 'MLA Works Cited: a book',
          lines: [
            'Author last, First. Title. Publisher, Year.',
            '*Stars* mark italics here — use real italics in your paper',
          ],
          code: lines(
            'Marsh, Daniel. *The Corner Lot: How Small',
            '    Buildings Make Cities*. Harbor Press, 2021.',
          ),
        },
      },
      { say: "Last name first, so the list can be put in order. The book's title in italics, with every major word capitalized. Then the publisher and the year." },
      { say: "See the indent on the second line? That's a hanging indent: the first line sticks out, the rest tuck in. Both styles use it." },
      {
        say: 'A journal article has more pieces, because it lives inside something bigger: the journal. MLA calls that the container.',
        board: {
          title: 'MLA: a journal article',
          lines: [
            '"Article Title." *Journal*, vol., no., year, pp., DOI.',
            "Found it in a database? Add the database's name before the DOI",
          ],
          code: lines(
            'Reyes, Ana, and Tom Liu. "Who Rents Downtown',
            '    Now?" *Journal of Urban Markets*, vol. 12,',
            '    no. 3, 2022, pp. 45-67, https://doi.org/',
            '    10.5555/jum.2022.03.',
          ),
        },
      },
      { say: "The article's title goes in quotation marks; the journal's name in italics. Then volume, issue, year, pages, and the DOI." },
      { say: 'A DOI is a permanent ID for an article. If it has one, use it, written as a link that starts https://doi.org/.' },
      {
        say: 'And a web page.',
        board: {
          title: 'MLA: a web page',
          lines: [
            'Author. "Page Title." *Website*, Day Month Year, URL.',
            'Long months shortened: Jan., Feb., Aug., Sept., Dec. ...',
            'Drop the https:// from a plain URL (keep it on a DOI)',
            'No date on the page? End with: Accessed 3 Feb. 2025.',
          ],
          code: lines(
            'Shah, Priya. "How Commercial Rents Are Set."',
            '    *Example Realty Blog*, 12 Mar. 2024,',
            '    www.example.com/rents.',
          ),
        },
      },
      { say: 'Day, month, year, with long month names shortened. If a page shows no date, add the day you read it at the end: Accessed, then the date.' },
      { pause: PAUSE },
      {
        say: 'Now APA, seventh edition. Same sources, a different accent. Watch the year move up front.',
        board: {
          title: 'APA in-text',
          lines: [
            '(Author, Year): (Marsh, 2021)',
            'Quoting? Add the page: (Marsh, 2021, p. 42)',
            'Named in your sentence: Marsh (2021) found ...',
            'Two authors: (Reyes & Liu, 2022)',
            'Three or more: (Reyes et al., 2022)',
          ],
        },
      },
      { say: "In APA it's the last name and the year, with a comma. Quoting? Add the page, with p. And no date? Write n.d., for no date." },
      { say: 'One small thing: & inside the parentheses, the word and in your sentence. Reyes and Liu (2022) found ... but (Reyes & Liu, 2022).' },
      {
        check: {
          ask: "Which APA citation is right for a quote from page 42 of Marsh's 2021 book?",
          replies: ['(Marsh 42)', '(Marsh, 2021, p. 42)', '(Marsh, p. 42, 2021)', '(2021, Marsh, 42)'],
          right: 1,
          why: 'APA is the name, the year, then the page with p., with commas between. (Marsh 42) is MLA.',
        },
      },
      {
        say: "APA's list is called References. Here's the same book.",
        board: {
          title: 'APA References: a book',
          lines: [
            'Author, A. (Year). *Title in sentence case*. Publisher.',
            'Initials, not first names',
            'Sentence case: first word, first word after a colon, and names',
          ],
          code: lines(
            'Marsh, D. (2021). *The corner lot: How small',
            '    buildings make cities*. Harbor Press.',
          ),
        },
      },
      { say: 'Three changes from MLA. Initials instead of first names. The year in parentheses, right after the author. And the title in sentence case.' },
      {
        say: 'The article, in APA.',
        board: {
          title: 'APA: a journal article',
          lines: [
            "The article's title in sentence case, no quotation marks",
            'The journal and volume in italics; the issue in (parentheses)',
            'The DOI as a link, with no period after it',
          ],
          code: lines(
            'Reyes, A., & Liu, T. (2022). Who rents',
            '    downtown now? *Journal of Urban Markets,',
            '    12*(3), 45–67. https://doi.org/10.5555/',
            '    jum.2022.03',
          ),
        },
      },
      { say: "No quotation marks on the article's title, and nothing after the DOI. APA leaves the period off so the link still works." },
      {
        say: 'And the web page.',
        board: {
          title: 'APA: a web page',
          lines: [
            'Author, A. (Year, Month Day). *Title*. Site Name. URL',
            "The page's title is in italics in APA",
            'Leave out the site name if it is the same as the author',
          ],
          code: lines(
            'Shah, P. (2024, March 12). *How commercial',
            '    rents are set*. Example Realty Blog.',
            '    https://www.example.com/rents',
          ),
        },
      },
      {
        check: {
          ask: 'Which belongs to APA, not MLA?',
          replies: [
            'The year in parentheses right after the author',
            "The article's title in quotation marks",
            "The author's full first name in the list",
            'Months shortened, like Mar.',
          ],
          right: 0,
          why: 'APA puts (Year) right after the author. Quotation marks on article titles, full first names and shortened months are MLA habits.',
        },
      },
      {
        say: "Tools help. Google Scholar's Cite button, your library's cite tool, and Zotero, which is free, will all draft citations for you.",
        board: {
          title: 'Tools — and why you still check',
          lines: [
            'Google Scholar: the Cite button under each result',
            'Zotero (free): saves your sources and builds the list',
            'They often get capitals, names and missing pieces wrong',
            'Check every entry against the style guide',
            'Purdue OWL · style.mla.org · apastyle.apa.org',
          ],
        },
      },
      { say: 'But they make mistakes: wrong capitals, missing pages, names flipped. Treat a generated citation as a draft, and check it against the guide.' },
      {
        note: {
          prompt: 'Write the MLA and the APA in-text citation for a quote from page 42 of a 2021 book by Daniel Marsh — and say what APA adds.',
          example: 'MLA: (Marsh 42). APA: (Marsh, 2021, p. 42). APA adds the year, commas, and p. before the page.',
        },
      },
      {
        code: {
          title: 'Cite It in MLA',
          kind: 'write',
          prompt: para(
            'A made-up book: by Lena Ortiz, titled The Quiet Storefront: Retail After the Internet, published by Copper Press in 2020.',
            'Write its MLA Works Cited entry. Mark the italic title with *stars*, as on the board.',
          ),
          starter: 'Lena Ortiz, The Quiet Storefront: Retail After the Internet (2020), Copper Press',
          tests: [
            { name: 'begins with the last name: Ortiz, Lena.', uses: '^\\s*Ortiz, Lena\\.' },
            { name: 'the title in *stars*, title case, then a period', uses: '\\*The Quiet Storefront: Retail After the Internet\\*\\.' },
            { name: 'ends: Copper Press, 2020.', uses: 'Copper Press, 2020\\.\\s*$' },
            { name: 'no (2020) after the name — that is APA', lacks: '\\(2020\\)' },
          ],
          hints: [
            'Last name first, then the first name: Ortiz, Lena.',
            'Then the title in stars, with a period after: *The Quiet Storefront: Retail After the Internet*.',
            'Last, the publisher, a comma, the year and a period: Copper Press, 2020.',
          ],
          solution: 'Ortiz, Lena. *The Quiet Storefront: Retail After the Internet*. Copper Press, 2020.',
          review: 'The entry should read exactly: Ortiz, Lena. *The Quiet Storefront: Retail After the Internet*. Copper Press, 2020. — last name first, the title in italics (stars) and title case, then the publisher and the year, with periods in the right places.',
          after: 'A perfect MLA entry. Every book you ever cite in MLA has that same shape.',
        },
      },
      {
        code: {
          title: 'Now in APA',
          kind: 'write',
          prompt: para(
            'The same book, now as an APA reference entry. Then, on a new line, write a sentence that quotes the book’s words "rent is a story about foot traffic" from page 88, with an APA in-text citation. (The quote is made up too.)',
            'The starter is the MLA entry from before. Change it to APA.',
          ),
          starter: 'Ortiz, Lena. *The Quiet Storefront: Retail After the Internet*. Copper Press, 2020.\n\n',
          tests: [
            { name: 'begins: Ortiz, L. (2020).', uses: '^\\s*Ortiz, L\\. \\(2020\\)\\.' },
            { name: 'the title in *stars*, in sentence case', uses: '\\*The quiet storefront: Retail after the [Ii]nternet\\*\\.' },
            { name: 'the entry ends with the publisher: Copper Press.', uses: 'Copper Press\\.' },
            { name: 'quotes the words exactly, in quotation marks', uses: '["“]rent is a story about foot traffic["”]', flags: 'i' },
            { name: 'cites the quote APA-style, with the page', uses: '\\(Ortiz, 2020, p\\. 88\\)|Ortiz \\(2020\\)[^\\n]*\\(p\\. 88\\)' },
          ],
          hints: [
            'APA wants the initial and the year up front: Ortiz, L. (2020).',
            'Sentence case: only the first word, the first word after the colon, and names get capitals: *The quiet storefront: Retail after the internet*. Then: Copper Press.',
            'For the sentence: ... "rent is a story about foot traffic" (Ortiz, 2020, p. 88).',
          ],
          solution: 'Ortiz, L. (2020). *The quiet storefront: Retail after the internet*. Copper Press.\n\nOne retail expert puts it simply: "rent is a story about foot traffic" (Ortiz, 2020, p. 88).',
          review: 'The reference should read: Ortiz, L. (2020). *The quiet storefront: Retail after the internet*. Copper Press. — an initial, the year in parentheses, the title in italics and sentence case (a capital after the colon), and no year at the end. The sentence should quote the words exactly, in quotation marks, and end with (Ortiz, 2020, p. 88) — or name Ortiz (2020) in the sentence and put (p. 88) after the quote.',
          after: 'Same book, two accents, both right. You can now cite in the two styles you will meet most.',
        },
      },
      {
        explain: {
          ask: 'Explain to a classmate the main differences between an MLA and an APA citation.',
          look: ['year', 'page', 'initial', 'sentence case', 'works cited', 'references'],
          model: 'MLA puts the author and the page in the text, like (Marsh 42), and its Works Cited list uses full names and title case. APA puts the year up front, (Marsh, 2021, p. 42), and its References list uses initials and sentence-case titles.',
        },
      },
      { say: "That's the dull part, done and done right. Next time the fun begins: building an argument that holds." },
    ],
    recap: [
      'Every citation has two halves: a tag in your sentence, and a full entry in the list at the end.',
      'MLA: (Marsh 42), full names, title case, and a Works Cited list.',
      'APA: (Marsh, 2021, p. 42), initials, the year up front, sentence case, and a References list.',
      'Use a DOI when an article has one. Both styles use a hanging indent.',
      'Citation tools draft; you check. The syllabus decides the style.',
    ],
    words: [
      { term: 'citation', means: 'Credit for a source: a short tag in the text, plus a full entry in a list at the end.' },
      { term: 'in-text citation', means: 'The short tag in your sentence, like (Marsh 42) in MLA or (Marsh, 2021, p. 42) in APA.' },
      { term: 'Works Cited', means: "MLA's list of sources, A to Z by last name, at the end of a paper." },
      { term: 'References', means: "APA's list of sources, A to Z by last name, at the end of a paper." },
      { term: 'MLA', means: 'Modern Language Association style, used in English and the humanities. Now in its 9th edition.' },
      { term: 'APA', means: 'American Psychological Association style, used in the social sciences, education and business. Now in its 7th edition.' },
      { term: 'DOI', means: 'Digital Object Identifier: a permanent ID for an article, written as https://doi.org/...' },
      { term: 'hanging indent', means: 'The first line of an entry sticks out; the lines under it are indented half an inch.' },
      { term: 'title case', means: 'Every major word capitalized: The Corner Lot. MLA uses it for all titles.' },
      { term: 'sentence case', means: 'Only the first word, the first word after a colon, and names capitalized. APA uses it for most titles.' },
      { term: 'container', means: "In MLA, the larger thing a source sits inside, like the journal an article appears in." },
    ],
    homework: {
      deed: 'Build a correct MLA or APA source list for a paper I am writing',
      how: lines(
        '1. Check your syllabus: MLA or APA?',
        '2. Take the sources you have found, or three from a class reading list.',
        '3. Write each entry yourself, using the Purdue OWL guide for your style.',
        "4. Then run one of them through Google Scholar's Cite button and compare. Find what it got wrong.",
        '5. Format the list: in order by last name, double-spaced, with a hanging indent (in Word or Google Docs, find the paragraph indent settings and choose Special: Hanging, 0.5 inch).',
        "6. Keep it. That's the list for your final paper.",
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng201-4',
    title: 'Building an Argument',
    minutes: 14,
    goals: [
      'Write a claim that is arguable, specific and supportable',
      'Support it with reasons, and each reason with evidence',
      'Explain how the evidence proves the claim (the warrant)',
    ],
    steps: [
      {
        say: 'Welcome back. You can find sources, use them and cite them. Now we put them to work: an argument.',
        board: {
          title: 'ENG 201 · Lesson 4: Building an Argument',
          lines: [
            'An argument = a claim + reasons + evidence',
            'What makes a claim worth arguing',
            'Kinds of evidence, and which is strongest',
            'The link between evidence and claim',
          ],
        },
      },
      { say: "An argument isn't a fight. It's a case: here's what I think, here's why, and here's the proof. Lawyers, investors and editors live by it." },
      {
        say: 'Three parts.',
        board: {
          title: 'Claim, reasons, evidence',
          lines: [
            'Claim: what you want the reader to believe or do',
            'Reasons: why — usually the "because"',
            'Evidence: the proof for each reason',
          ],
          code: lines(
            'Claim:    The city should speed up permits',
            '          for turning offices into homes,',
            'Reason:   because empty towers drain the',
            '          tax base.',
            "Evidence: the assessor's figures show ...",
          ),
        },
      },
      { say: "The claim is the thesis you met in ENG 102, made sharper. It's what you want the reader to believe — or do." },
      {
        say: "A good claim is arguable, specific and supportable. If nobody could disagree, it's a fact. If you can't prove it, it's a wish.",
        board: {
          title: 'A strong claim',
          lines: [
            'Arguable: a sensible person could disagree',
            'Specific: says who, what, and how much',
            'Supportable: evidence for it exists',
            'Weak: Housing is important.',
            'Strong: Our city should waive permit fees for office conversions.',
          ],
        },
      },
      {
        check: {
          ask: 'Which claim is strongest?',
          replies: [
            'Downtown has a lot of empty offices.',
            'Empty offices are bad.',
            'The city should cut permit fees for turning empty offices into apartments.',
            'Some people think housing costs too much.',
          ],
          right: 2,
          why: 'It is arguable, specific and could be proved. The first is a fact, the second is vague, and the last only reports that people disagree.',
        },
      },
      { say: 'Reasons answer why. Most strong claims rest on two or three. And each reason is a smaller claim you can support.' },
      { say: "A quick test for each reason: can you picture the evidence that would prove it? If you can't, rewrite the reason until you can." },
      {
        say: 'Then evidence. Not all evidence is equal.',
        board: {
          title: 'Kinds of evidence',
          lines: [
            'Data and statistics: numbers from a reliable source',
            'Examples and cases: a real building, a real city',
            'Expert testimony: someone with real credentials',
            "Anecdote: one person's story — vivid, but weakest alone",
            'Best: several kinds that point the same way',
          ],
        },
      },
      { say: 'Data is powerful when it comes from a reliable source and you say which. A number with no source is decoration.' },
      { say: 'Examples make data real. One building that converted well puts a face on the numbers.' },
      { say: 'An anecdote is one story. It grabs attention, but one story proves little. Use it to open, never to carry the weight.' },
      { say: 'And everything from lesson one still applies. Who made this number, how, and what do they gain if you believe it?' },
      {
        check: {
          ask: "Which evidence best supports 'Converting offices can bring people back downtown'?",
          replies: [
            'A friend says downtown feels empty',
            'A city report counting downtown residents before and after conversions',
            'A post online saying conversions are great',
            'Your own feeling that it would work',
          ],
          right: 1,
          why: 'Data from a reliable source that measures exactly what the claim says. The others are an anecdote, an opinion and a feeling.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the step most arguments skip: connecting the evidence to the claim. The philosopher Stephen Toulmin called that link the warrant.',
        board: {
          title: 'The warrant: why it proves it',
          lines: [
            'Evidence: downtown vacancy doubled in five years (sample)',
            'Claim: the city should help convert offices',
            'Warrant: empty buildings cost the city tax money and street life,',
            'so filling them with homes helps the whole city',
            "Spell it out. Don't make the reader guess.",
          ],
        },
      },
      { say: 'Evidence never speaks for itself. After each piece, write a sentence or two on why it proves your point. That is where your thinking shows.' },
      {
        say: 'Many teachers call it the quote sandwich, though it works for any evidence.',
        board: {
          title: 'The evidence sandwich',
          lines: [
            '1. Introduce: who says it, and why they matter',
            '2. Give it: the quote, paraphrase or number, cited',
            '3. Explain: what it means for YOUR claim',
            'Most weak paragraphs skip step 3',
          ],
        },
      },
      {
        say: "Here's a sandwich, made with Okoye's line from lesson two.",
        board: {
          title: 'A sandwich in action',
          lines: ['Introduce → give it, cited → explain'],
          code: lines(
            'Planner Dana Okoye notes that "only a',
            'minority of office buildings are good',
            'candidates" for homes (14). So the city',
            'should not fund every conversion — only',
            'the towers that can really work.',
          ),
        },
      },
      { say: 'And qualify your claim when the evidence calls for it. Words like most, often and in many cities make you more believable, not less.' },
      {
        check: {
          ask: 'A paragraph gives a strong statistic, then goes straight on to the next point. What is missing?',
          replies: [
            'An explanation of how the number supports the claim',
            'A second statistic',
            'A longer quote',
            'Nothing — numbers speak for themselves',
          ],
          right: 0,
          why: 'Evidence never speaks for itself. The sentence after it, explaining why it matters, is where the arguing happens.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are a claim, a reason, evidence and a warrant? Use an example from your own life or work.',
          example: 'Claim: I should get a raise. Reason: because I took on more work. Evidence: I now run three accounts, up from one. Warrant: pay should match responsibility.',
        },
      },
      {
        code: {
          title: 'A Claim With Reasons',
          kind: 'write',
          prompt: para(
            'Pick something you believe — about your school, your work, your city, a business. Write one sentence that states a specific, arguable claim, then "because", then two reasons joined by "and".',
            'Leave out "I think" — the claim is already yours.',
          ),
          starter: 'I think the library should be open more.',
          tests: [
            { name: 'one sentence (two at most)', sentences: [1, 2] },
            { name: 'gives reasons with "because"', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'two reasons, joined by "and"', uses: '\\bbecause\\b[^.!?]*\\band\\b', flags: 'i' },
            { name: 'between 15 and 60 words', words: [15, 60] },
            { name: 'states it plainly — no "I think" or "I believe"', lacks: '\\b(I think|I believe|in my opinion)\\b', flags: 'i' },
          ],
          hints: [
            'Make it specific: who should do what? "The city should..." or "Our company should..."',
            'Then "because" and your first reason — something you could find evidence for.',
            'Then "and" and a second, different reason. Example: ... because the towers are losing tax value and the city needs homes near its jobs.',
          ],
          solution: 'The city should waive permit fees for turning empty offices into apartments because the empty towers are losing tax value and the city badly needs more homes near its jobs.',
          review: 'A strong answer states one specific, arguable claim — something a sensible person could disagree with — and gives two distinct reasons after "because", each something evidence could prove. No hedging like "I think".',
          after: 'A claim with two reasons is the skeleton of a whole paper. Each reason becomes a section.',
        },
      },
      {
        code: {
          title: 'The Evidence Sandwich',
          kind: 'write',
          prompt: para(
            'Claim: "The city should help turn empty offices into homes." Support it with this made-up evidence: a 2024 report by the City of Harborview found that 31 office buildings downtown were more than half empty.',
            'Write a paragraph of three to five sentences: introduce the report, give the number with the APA citation (City of Harborview, 2024), then explain what it means for the claim.',
          ),
          starter: 'The city should help turn empty offices into homes. ',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'gives the number: 31', uses: '\\b31\\b' },
            { name: 'cites it: (City of Harborview, 2024)', uses: '\\(City of Harborview, 2024\\)|City of Harborview \\(2024\\)' },
            { name: 'explains what it means, after giving it', uses: '2024\\)[^]*\\b(means|shows|suggests|proves|tells us|so|therefore|which|because)\\b', flags: 'i' },
          ],
          hints: [
            'Introduce it: A recent city report found that ...',
            'Give it: ... 31 office buildings downtown were more than half empty (City of Harborview, 2024).',
            'Then explain: That means ... — why do half-empty towers matter to a city? Think taxes, and empty streets after six.',
          ],
          solution: 'The city should help turn its empty offices into homes. A recent city report found that 31 office buildings downtown were more than half empty (City of Harborview, 2024). That means the problem is not only the landlords’: half-empty towers pay less in taxes and leave whole blocks dark after six. Turning even a few of them into apartments would bring back tax money and people at the same time.',
          review: 'A strong paragraph states or leads into the claim, introduces the report, gives the number with (City of Harborview, 2024), then spends at least one sentence explaining why 31 half-empty buildings matter for the claim — the warrant — instead of leaving the number to speak for itself.',
          after: 'Introduce, give, explain. Do that with every piece of evidence and your paragraphs will argue for you.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why evidence "never speaks for itself" in an argument.',
          look: ['explain', 'claim', 'connect', 'warrant', 'why'],
          model: 'Evidence is just a fact until you show what it proves. You have to explain how it connects to your claim — the warrant — or the reader may draw a different conclusion, or none at all.',
        },
      },
      { say: 'Next time, the move that makes an argument truly convincing: taking on the other side.' },
    ],
    recap: [
      'An argument is a claim, the reasons for it, and evidence for each reason.',
      'A strong claim is arguable, specific and supportable.',
      'Data from a reliable source beats a lone anecdote; several kinds together are best.',
      'Explain every piece of evidence: introduce it, give it, say what it means — the warrant.',
      'Qualify a claim when the evidence calls for it. It makes you more believable.',
    ],
    words: [
      { term: 'argument', means: 'A case for a claim: the claim, the reasons for it, and the evidence for each reason.' },
      { term: 'claim', means: 'What you want the reader to believe or do. In an essay, the thesis.' },
      { term: 'reason', means: 'Why the claim is true — usually the part after "because".' },
      { term: 'evidence', means: 'The proof for a reason: data, examples, expert testimony.' },
      { term: 'warrant', means: 'The link that explains why the evidence supports the claim (Stephen Toulmin’s term).' },
      { term: 'anecdote', means: "One person's story. Vivid, but weak as proof on its own." },
      { term: 'qualifier', means: 'A word that limits a claim to what the evidence supports: most, often, in many cities.' },
    ],
    homework: {
      deed: 'Outline an argument on a real question: claim, reasons, evidence',
      how: lines(
        '1. Use your research question from lesson 1, or a real decision at work.',
        '2. Write your claim in one sentence. Check it: arguable, specific, supportable?',
        "3. Write two or three reasons, each starting with 'because'.",
        '4. Under each reason, list the evidence you have and its source. Mark any reason with no evidence yet.',
        '5. For one piece of evidence, write the sentence that explains why it proves the reason.',
        '6. Show the outline to a friend and ask: what would make you doubt this? Save their answer for next lesson.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng201-5',
    title: 'Counterarguments and Rebuttal',
    minutes: 15,
    goals: [
      'Find the strongest objection to your claim and state it fairly',
      'Answer it: concede, refute, or show your side outweighs it',
      'Put a whole argument together, start to finish',
    ],
    steps: [
      {
        say: 'Welcome back. Today: the part of an argument that wins over people who start out disagreeing with you.',
        board: {
          title: 'ENG 201 · Lesson 5: Counterarguments and Rebuttal',
          lines: [
            'Why answer the other side at all',
            'Find the strongest objection',
            'State it fairly',
            'Concede, refute, or outweigh',
            'The whole argument, start to finish',
          ],
        },
      },
      { say: 'An argument that ignores the other side only convinces people who already agree. Readers who doubt you are holding an objection. Answer it.' },
      { say: "Answering objections also shows you did the work. You saw the problem coming, and you have an answer. That's how trust is built." },
      {
        say: 'Step one: find the strongest objection, not the weakest. Ask a friend who disagrees. Read the best source on the other side.',
        board: {
          title: 'Finding the counterargument',
          lines: [
            'What would a smart person who disagrees say?',
            'Is it about cost? Fairness? Whether it works? Side effects?',
            'Read the best source on the other side',
            'Pick the strongest objection, not the easiest',
          ],
        },
      },
      { say: 'Knocking down a weak, twisted version of the other side has a name: a straw man. Readers spot it, and they stop trusting you.' },
      { say: "The opposite is steelmanning: putting their view so well they'd say, yes, that's what I mean. Then answering it." },
      { say: "A good test: write the best paragraph your opponent could write. If you can't, you haven't read enough of their side yet." },
      {
        check: {
          ask: 'Your claim: the city should fund office conversions. Which objection is the strongest one to answer?',
          replies: [
            'People who disagree just hate change',
            'Conversions are costly, and that money could build more homes elsewhere',
            'Some office buildings are ugly',
            'Apartments are boring',
          ],
          right: 1,
          why: 'It is serious, specific and fair — the one a thoughtful opponent would really raise. The others are straw men, or beside the point.',
        },
      },
      {
        say: "Step two: state it fairly, in plain words, before you answer it. Signal it clearly, so the reader knows it isn't your view.",
        board: {
          title: 'Saying it fairly',
          lines: ['Name it before you answer it', 'Give it its best evidence, briefly'],
          code: lines(
            'Critics argue that ...',
            'Some readers may object that ...',
            'It is true that ...',
            'One could reasonably ask whether ...',
          ),
        },
      },
      {
        say: 'Step three: answer it. You have three moves.',
        board: {
          title: 'Three ways to answer',
          lines: [
            'Concede: admit what is true — then show your claim still holds',
            'Refute: show the objection is wrong, or its evidence is weak',
            'Outweigh: grant it, but show the benefits are bigger',
            'Often the best answer concedes a little and refutes the rest',
            'Never raise an objection and then ignore it',
          ],
        },
      },
      { say: "Conceding sounds like losing. It isn't. 'Yes, conversions are expensive' makes everything after it more believable." },
      { say: 'Then turn: but, however, even so. Show why your claim still stands, with a reason or evidence of your own.' },
      {
        say: "Here's the whole move, on our office example.",
        board: {
          title: 'Concede, then answer',
          code: lines(
            'Critics argue that conversions cost too much.',
            'It is true that adding plumbing to an office',
            'tower is expensive. However, the city would',
            'only help with buildings that suit conversion,',
            'and each one that converts pays taxes again',
            'instead of sitting empty.',
          ),
        },
      },
      { say: 'See the pieces? The objection, stated fairly. A real concession. Then a turn, with a reason. Three sentences, and the reader feels heard.' },
      {
        check: {
          ask: 'Which is the best way to begin a rebuttal?',
          replies: [
            'Only fools think conversions cost too much.',
            'It is true that conversions are costly; however, the cost falls when...',
            'Some say they cost too much. Anyway, moving on.',
            "Cost doesn't matter.",
          ],
          right: 1,
          why: 'It concedes what is true, then turns with however to an answer. The others insult, dodge, or deny without proof.',
        },
      },
      { pause: PAUSE },
      { say: 'Where does it go? Usually after your own reasons, near the end. Some writers put it first, when readers arrive already disagreeing.' },
      { say: "Wherever it goes, don't give the other side the last word. Raise it, answer it, then come back to your own case." },
      {
        say: 'Now the whole argument as one structure. It works for a research paper, a business case, even a pitch to your boss.',
        board: {
          title: 'The whole argument',
          lines: [
            '1. Intro: the issue, why it matters, your claim',
            '2. Reasons, one per section, each with evidence and explanation',
            '3. The strongest objection, stated fairly',
            '4. Your answer: concede, refute, outweigh',
            '5. Conclusion: what it means, and what should happen',
          ],
        },
      },
      { say: "Your conclusion isn't a summary of the paper. Say what it all means, or what should happen next." },
      { say: 'And every source in it cited, every piece of evidence explained. You now have every tool for that.' },
      {
        note: {
          prompt: 'In your own words: what is a straw man, and what are the three ways to answer an objection?',
          example: "A straw man is a weak, twisted version of the other side that's easy to knock down. Better: state their best point fairly, then concede it, refute it, or show my side outweighs it.",
        },
      },
      {
        code: {
          title: 'Answer the Other Side',
          kind: 'write',
          prompt: para(
            'The claim: "Our company should let staff work from home two days a week."',
            'Write a counterargument paragraph of three to five sentences. State the strongest objection fairly, concede what is true in it, then turn with "however" (or "but") and answer it.',
          ),
          starter: 'Some people disagree, but they are wrong.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: "presents the objection as others' view", uses: '\\b(critics|opponents|skeptics|some|others|one could|may object|might object|might argue|may argue|worry|worries|concern\\w*)\\b', flags: 'i' },
            { name: 'concedes something', uses: '\\b(it is true|it\'s true|true that|admittedly|granted|to be sure|of course|fair|understandable|reasonable|valid|makes sense|agree|a point)\\b', flags: 'i' },
            { name: 'turns to your answer (however, but, even so)', uses: '\\b(however|but|yet|even so|still|nevertheless)\\b', flags: 'i' },
            { name: 'no insults — answer the idea, not the people', lacks: '\\b(stupid|idiots?|fools?|dumb|ridiculous|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'What would a careful manager worry about? Maybe teamwork, or training new staff.',
            'Say it fairly: Some managers worry that ... Then concede: It is true that ...',
            'Then turn: However, ... — what about the three days in the office? What does everyone gain?',
          ],
          solution: 'Some managers worry that staff working from home will work together less, and that new hires will learn more slowly. It is true that quick questions are easier across a desk, and new staff do learn by watching. However, two home days still leave three days together, and the team could hold its training and planning on those days. The company would keep most of the benefit of being together while saving staff hours of commuting each week.',
          review: 'A strong paragraph states the most serious objection fairly (no straw man), concedes the part of it that is true, then turns with however or but and answers it with a reason or evidence — while staying respectful to the people who hold the objection.',
          after: 'Fair, honest, and still on your side. That paragraph is what changes minds.',
        },
      },
      {
        code: {
          title: 'An Argument in Miniature',
          kind: 'write',
          prompt: para(
            'Write a short argument of your own: two or three paragraphs, 120 to 300 words.',
            'Paragraph one: your claim, a reason with "because", and one piece of evidence with a citation in parentheses (a made-up sample source is fine — say it is made up). Paragraph two: the strongest objection, conceded and answered with "however" or "but".',
          ),
          starter: 'Claim:\n\nObjection:',
          tests: [
            { name: 'two or three paragraphs', paragraphs: [2, 3] },
            { name: 'between 120 and 300 words', words: [120, 300] },
            { name: 'gives a reason with "because"', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'cites a source in parentheses', uses: '\\([^()]*\\d[^()]*\\)' },
            { name: 'answers the objection (however, but)', uses: '\\b(however|but|even so|yet|still)\\b', flags: 'i' },
          ],
          hints: [
            'Reuse your claim and reasons from last lesson, or the work-from-home claim.',
            'Paragraph one: claim, because, then evidence — introduce it, give it with a citation like (Lee, 2024), explain it.',
            'Paragraph two: Some readers may object that ... It is true that ... However, ...',
          ],
          solution: 'Our campus should keep the library open until 2 a.m. during finals week, because students already study late and need a quiet place to do it. In a made-up sample survey of 400 students, 62 percent said they studied after midnight during finals (Student Council, 2025). That means most students are already awake and working when the library closes; the only question is whether they work somewhere quiet and safe.\n\nSome administrators may object that late hours cost money in staff and security. It is true that keeping a building open costs something. However, the extra hours would run for only two weeks a year, and the library could open just one floor with one staff member and a guard. A small cost for two weeks would buy better studying, and better grades, for most of the campus.',
          review: 'A strong miniature argument states a specific, arguable claim with a reason after "because", supports it with cited evidence and explains what that evidence means, then states the strongest objection fairly, concedes what is true in it, and answers it with however or but. It reads as one connected case.',
          after: 'That is a complete argument: claim, reason, evidence, explanation, objection, answer. Everything in this class, in one place.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a good argument brings up the other side instead of ignoring it.',
          look: ['objection', 'fair', 'concede', 'trust', 'convince'],
          model: "Readers who disagree already have an objection in mind. If you state it fairly and answer it — admitting what's true and showing why your claim still holds — they trust you more. Ignoring it only convinces people who already agreed.",
        },
      },
      { say: "That's ENG 201. You can find sources, judge them, use them honestly, cite them, and build a case that holds when someone pushes back." },
      { say: 'Those skills follow you out of this room. Every memo, pitch and proposal you write will use them. Well done.' },
    ],
    recap: [
      'Answer the strongest objection, never a straw man.',
      'State it fairly, then concede, refute or outweigh it — often a mix.',
      'Signal it clearly: critics argue, it is true that, however.',
      'A whole argument: claim, reasons with evidence, the objection, your answer, a conclusion.',
    ],
    words: [
      { term: 'counterargument', means: 'An objection to your claim — the other side’s best point.' },
      { term: 'rebuttal', means: 'Your answer to a counterargument.' },
      { term: 'concession', means: 'Admitting what is true in the other side’s point.' },
      { term: 'refute', means: 'To show an objection is wrong, or that its evidence is weak.' },
      { term: 'straw man', means: 'A weak or twisted version of the other side, set up only to be knocked down.' },
      { term: 'steelman', means: 'Stating the other side so fairly that its supporters would agree, before answering it.' },
    ],
    homework: {
      deed: 'Ask someone to argue against my claim, then write my rebuttal',
      how: lines(
        "1. Take your claim from last lesson's outline.",
        "2. Ask a friend, classmate or coworker: what's the best argument against this? Listen. Don't defend yet.",
        "3. Write their objection in one fair sentence — one they'd agree with.",
        '4. Write your answer: concede what is true, then turn with however and give your reason or evidence.',
        '5. Read it to them. Did it feel fair? Revise.',
        '6. Put it near the end of your paper, proposal or pitch.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng201-6',
    title: 'Sorting a Pile of Sources',
    minutes: 13,
    goals: [
      'Screen a source in about a minute with three questions',
      'Rank three sources on one question, and follow a story back to its study',
      'Keep a source log that says why you trust each keeper',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: practice. In real research you never get one tidy source. You get a pile. Today you learn to sort it fast.',
        board: {
          title: 'ENG 201 · Lesson 6: Sorting a Pile of Sources',
          lines: [
            'A one-minute screen for any source',
            'Three made-up sources, one question: rank them',
            'Following a news story back to its study',
            'The source log: what you keep, and why',
          ],
        },
      },
      { say: 'In lesson 1 you learned to read laterally and to tell primary from secondary. Today we use those tools on messy, realistic material.' },
      {
        say: 'You will not read every source in full. You screen first, then read only the keepers. Three questions do most of the screening.',
        board: {
          title: 'The one-minute screen',
          lines: [
            'Who made it? Name, group, or nobody?',
            'How do they know? Data, method, or just a claim?',
            'What do they gain if you believe it?',
            'Also: how old is it, and is it about YOUR question?',
          ],
        },
      },
      { say: 'If a source fails the first two, skip it. Life is short and the pile is big. A source with no author and no evidence is a rumor.' },
      {
        say: 'Our question: do standing desks help office workers? Here are three sources. All three are made up for class.',
        board: {
          title: 'Three sources (made up for class)',
          lines: [
            'A: Journal article, 2022. A six-month study of 210',
            '   workers at one insurance company, on back pain',
            'B: Blog post, 2023, StandUp Desks: "Studies prove it"',
            'C: Newspaper story, 2023, about A, quoting its author',
          ],
        },
      },
      { say: "Source A first. Who made it: named researchers at a university. How do they know: they measured 210 people over six months. That's a method." },
      { say: "Source B is a company that sells standing desks. It says studies prove it, but names no study. It gains when you believe it. Treat it as advertising." },
      { say: 'Source C is a news story. It is readable, and it links to the study. That link is the gift: a good story points to its own evidence.' },
      {
        check: {
          ask: 'Which source is the weakest evidence on whether standing desks help, and why?',
          replies: [
            'A, because it only studied one company',
            'B: it sells desks, and names no study',
            'C, because newspapers are never reliable',
            'All three are equal',
          ],
          right: 1,
          why: 'B has a motive, no named study and no method. A has limits but a real method, and C points to A. Not every news story is weak.',
        },
      },
      { say: "Now the rule for stories. Don't cite the news story for the study's numbers. Follow its link, read the study, and cite the study itself." },
      {
        solve: {
          title: 'Which one do you cite?',
          prompt: 'You want to state exactly how many workers were in the standing-desk study. Which source should you read and cite: A, B or C? Type the letter.',
          answer: 'A',
          accept: ['a', 'Source A'],
          hints: ['One source is the study itself; one reports on it; one only claims.', 'Cite the original whenever you can read it.'],
          solution: 'A is the study. C only reports on it, and B names nothing. Read A, then cite A (the original), not the story.',
          after: 'Right. If you cannot find the original, say so in your paper: "as reported in" the story.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Say you keep Source A. You do not have to read all thirty pages. Read in this order.',
        board: {
          title: 'Reading a study fast',
          lines: [
            '1. Abstract: the question and the result in a paragraph',
            '2. Methods: who, how many, how long, how measured',
            '3. Limits: what the authors say they could not show',
            '4. Funding and conflicts: who paid, who gains',
            'Then read the rest only if it is a keeper',
          ],
        },
      },
      { say: "Limits matter most when you write. A study of 210 people at one company can't speak for every office. Say what the study did show: 'in this company'." },
      {
        check: {
          ask: 'Source A studied 210 workers at one insurance company. Which sentence is fair?',
          replies: [
            'Standing desks help every office worker.',
            'In one company, workers with standing desks reported less back pain.',
            'Standing desks help nobody.',
          ],
          right: 1,
          why: 'It says only what the study measured, and where. The other two stretch it past its evidence in opposite directions.',
        },
      },
      {
        say: 'Keepers go in a source log: one row per source. It is the habit that saves your paper the night before it is due.',
        board: {
          title: 'A source log',
          lines: [
            'Full citation, copied once and checked',
            'Type: primary or secondary; scholarly or popular',
            'The point, in one line of YOUR words',
            'Trust: high, medium or low — and one reason',
            'Pages worth returning to',
          ],
        },
      },
      { say: 'Keep the log in a spreadsheet or a document. The reason column forces you to decide now what you would otherwise forget by Friday.' },
      {
        code: {
          title: 'A Log Entry for Source B',
          kind: 'write',
          prompt: para(
            'Write a source-log entry for Source B, the StandUp Desks blog post: three to five sentences.',
            'Say what it is, give two reasons for caution, and say how you would use it, if at all.',
          ),
          starter: 'Source B is fine.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'gives at least two reasons for caution', count: '\\b(sells?|selling|company|advertis\\w*|motive|gains?|profit\\w*|bias\\w*|no study|names? no|does not name|doesn.t name|no author|no evidence|no method|vague|claims?)\\b', min: 2, flags: 'i' },
            { name: 'says how you would use it (or not)', uses: '\\b(use|cite|avoid|skip|only|instead|lead|follow|search|look for|find)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what it is: a blog post from a company that sells standing desks.',
            'Reasons for caution: what does the company gain, and what does the post fail to show?',
            'End with a plan: skip it, or use it only as an example of what sellers claim, and look for the study itself.',
          ],
          solution: 'Source B is a 2023 blog post from StandUp Desks, a company that sells standing desks. It says studies prove its desks work but names no study, so I cannot check the claim. The company also gains if readers believe it. I would not cite it as evidence; I would only use it as an example of what sellers claim, and search for the real studies instead.',
          review: 'A strong entry says what the source is, gives at least two reasons for caution (a seller with a motive, a claim with no named study or method), and says what to do: skip it as evidence, use it only as an example of a claim, and look for the study.',
          after: 'That entry took one minute and just saved you an hour. Do it for every keeper.',
        },
      },
      {
        explain: {
          ask: 'Explain why you cite a study itself instead of the news story that reported it.',
          look: ['original', 'study', 'story', 'link', 'numbers', 'check'],
          model: 'A news story is secondary. It may leave out limits or get a number wrong. Following its link to the study lets you read the real numbers and method yourself, and you cite what you actually read.',
        },
      },
      { say: 'Next time: taking those sources and weaving them into your own paragraph, so the paper still sounds like you.' },
    ],
    recap: [
      'Screen fast: who made it, how do they know, and what do they gain?',
      "A good news story links to its study. Follow the link, read the study, cite the study.",
      "Read a study abstract first, then methods, limits and funding. Say only what it showed, and where.",
      'A source log records the citation, the point, and why you trust it, while you still remember.',
    ],
    words: [
      { term: 'screening', means: 'A fast first check of a source, before you decide to read it closely.' },
      { term: 'abstract', means: "A short summary at the start of a study: its question and result." },
      { term: 'methods', means: 'The part of a study that says who was studied, how many, and how it was measured.' },
      { term: 'limitations', means: 'What the authors say their study could not show.' },
      { term: 'conflict of interest', means: 'A reason a source might lean one way, like money from a company that sells the thing.' },
      { term: 'source log', means: 'Your own list of sources with a citation, the point, and how far you trust each.' },
    ],
    homework: {
      deed: 'Screen five sources on a real question and log the keepers',
      how: lines(
        '1. Pick a question you really want answered: a purchase, a class paper, a work problem.',
        '2. Search and gather five possible sources: a mix of articles, reports and web pages.',
        '3. Screen each in one minute: who made it, how do they know, what do they gain?',
        '4. Drop the ones that fail. For each keeper, make a row in a spreadsheet: citation, type, the point in your words, trust level and one reason.',
        '5. Where a story points to a study, find the study and log it instead.',
        '6. Save the file as "Source Log" in a folder you will use all unit.',
      ),
      link: 'https://scholar.google.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng201-7',
    title: 'Weaving Sources Into Your Own Paragraph',
    minutes: 13,
    goals: [
      'Fix a dropped quote and a disguised copy',
      'Cut and change a quotation without changing its meaning',
      'Write a paragraph that is mostly yours, with sources woven in',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 2 you learned three tools for using a source. Today is the skill that makes them work together: weaving.',
        board: {
          title: 'ENG 201 · Lesson 7: Weaving Sources In',
          lines: [
            'Two failures: the scrapbook and the disguised copy',
            'Fixing a dropped quote',
            'Cutting a quote fairly: ellipses and brackets',
            'Catching a disguised copy, then writing your own',
          ],
        },
      },
      { say: 'Weak research writing fails in two ways. The scrapbook: quote after quote with little of you. And the disguise: a copied sentence with new words.' },
      {
        say: 'Here is the source for today. It is made up, but the idea is a well-known one in small business.',
        board: {
          title: 'Sample source (made up for class)',
          code: SHAH,
        },
      },
      {
        say: 'First failure: the dropped quote. Watch a quote with no introduction and no explanation, and then the fix.',
        board: {
          title: 'Fixing a dropped quote',
          lines: ['Before: the quote stands alone. After: it is woven in.'],
          code: lines(
            'BEFORE: Shops struggle. "A slow month can',
            'sink a business that is otherwise healthy."',
            'Rent is due.',
            'AFTER: Researcher Priya Shah argues that',
            '"a slow month can sink a business that is',
            'otherwise healthy" (31), because rent comes',
            'due whether or not the customers do.',
          ),
        },
      },
      { say: 'The fix has three moves. A signal phrase names the speaker. The quote sits inside your own sentence. And you explain it right after.' },
      {
        check: {
          ask: 'Which version weaves the quote in best?',
          replies: [
            '"Run out of cash." Shops close.',
            'Shah says "they run out of cash" (31), which is why a slow month can close a healthy shop.',
            'Shops fail. Quote: they run out of cash.',
          ],
          right: 1,
          why: 'It names the source, builds the quote into its own sentence, cites the page and explains what it means. The others drop the words in without a lead-in.',
        },
      },
      {
        say: "Now cutting a quote. Writers shorten quotes all the time, but there's one rule above the rest: never change what the author meant.",
        board: {
          title: 'Cutting and changing a quote',
          lines: [
            'Ellipsis (...) shows cut words, and only words',
            '[Brackets] show a word you added or changed',
            'Never cut a "not", or a "but" that flips the meaning',
            'A long quote is a last resort: paraphrase instead',
            'Long = over four lines in MLA, 40+ words in APA',
          ],
        },
      },
      { say: 'Long quotes get set apart as a block, with no quotation marks, indented from the left. But a paper full of blocks is a paper of other people.' },
      {
        check: {
          ask: 'The source says: "The program did not raise test scores, but it did raise attendance." Which quote misleads?',
          replies: [
            'The program "did ... raise test scores."',
            'The program "did not raise test scores, but it did raise attendance."',
            'The program "did raise attendance," though not test scores.',
          ],
          right: 0,
          why: 'Cutting "not" flips the meaning, and an ellipsis hides the cut. The other two keep the author\'s meaning whole.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the Dropped Quote',
          kind: 'write',
          prompt: para(
            'Rewrite the starter in two to four sentences. Introduce the quote with a signal phrase that names Shah, keep her exact words inside quotation marks, give the page as (31), and add your own sentence saying what it means.',
            `Shah, page 31 (made up for class): "${SHAH_TEXT}"`,
          ),
          starter: 'Shops struggle. "They run out of cash." Rent is due.',
          tests: [
            { name: 'names Shah in a signal phrase', uses: 'Shah' },
            { name: 'quotes her exact words in quotation marks', uses: '["“][^"”]*(run out of cash|a slow month can sink|otherwise healthy|fixed dates|run out of customers)[^"”]*["”]', flags: 'i' },
            { name: 'gives the page: (31)', uses: '\\((Shah )?31\\)' },
            { name: 'two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'Lead in with a verb: Shah argues that, notes that, warns that.',
            'Then her exact words in quotes, built into your sentence, and (31) after them.',
            'Last, your own sentence: why does it matter that bills arrive on fixed dates?',
          ],
          solution: 'Small shops rarely fail for lack of shoppers alone. Researcher Priya Shah notes that most failing shops "run out of cash" (31). Bills arrive on fixed dates while sales come and go, so even a good shop can be caught short in one slow month.',
          review: "A strong answer names Shah in a signal phrase, builds a short exact quote into its own sentence in quotation marks, cites the page as (31), and follows with the writer's own sentence explaining what the quote shows.",
          after: 'Named, quoted, cited, explained. The quote is now doing a job in your paragraph instead of sitting in it.',
        },
      },
      {
        say: 'Second failure: the disguise. Here is a paraphrase that a plagiarism checker would flag, and any teacher would see through.',
        board: {
          title: 'Spot the disguise',
          lines: [
            'Source: "...do not run out of customers first."',
            'Copy: Most failing shops do not run out of customers first.',
            'Test 1: can you line the two up, phrase by phrase?',
            'Test 2: does a distinctive phrase survive intact?',
            'If yes to either, rewrite from memory with a new shape',
          ],
        },
      },
      { say: 'Lining up is the fastest test. If your sentence follows the same order as the source, idea by idea, you are still standing on their structure.' },
      { say: 'Change the shape: start from the result instead of the cause, join two ideas into one, or use your own example. Then cite it.' },
      { say: 'And a habit that makes it easy: take notes in your own words from the start, with quotes marked as quotes. Then the disguise never forms.' },
      {
        code: {
          title: 'Paraphrase From Memory',
          kind: 'write',
          prompt: para(
            'Read the passage, then look away and paraphrase it in one or two sentences of your own. Do not copy any distinctive phrase. End with (Shah 31). No quotation marks.',
            `Shah, page 31 (made up for class): "${SHAH_TEXT}"`,
          ),
          starter: 'Most small shops that fail do not run out of customers first, but run out of cash.',
          tests: [
            { name: 'cites it: (Shah 31)', uses: '\\(Shah 31\\)' },
            { name: "borrows none of Shah's distinctive phrases", lacks: '(run out of customers|run out of cash|otherwise healthy|slow month can sink|due on fixed dates|sales arrive unevenly)', flags: 'i' },
            { name: 'no quotation marks: a paraphrase, not a quote', lacks: '["“”]' },
            { name: 'between 15 and 60 words', words: [15, 60] },
          ],
          hints: [
            'What is the big idea? Money, not customers, is what usually ends a small shop.',
            'What is the reason? Bills come on set dates, while income is bumpy.',
            'Put the reason first, or the result first, and use your own words. Then add (Shah 31).',
          ],
          solution: 'Shops that close usually do so because the money gives out before the shoppers do: bills land on set days, but income comes and goes, and one weak month can be enough to end a sound business (Shah 31).',
          review: "A strong paraphrase keeps Shah's meaning (cash, not customers, usually ends a small shop; bills arrive on set dates while income is uneven; one slow month can be fatal), in new words and a new sentence shape, with no borrowed phrase, and ends with (Shah 31).",
          after: 'New shape, same meaning, credit given. A reader could not line that up against the original.',
        },
      },
      {
        check: {
          ask: 'A draft paragraph is three quotes in a row with one short sentence of yours at the end. What is the best fix?',
          replies: [
            'Add a fourth quote for balance',
            'Paraphrase two, keep the best quote, and explain each in your own words',
            'Make the quotes longer',
            'Delete your sentence',
          ],
          right: 1,
          why: 'Readers came for your thinking. Keep the one quote whose wording matters, paraphrase the rest, and explain what each source shows.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist, three to five lines, for weaving a source into a paragraph so it is not a scrapbook or a disguise.',
          example: 'Name the source. Build the quote into my sentence. Cut only words, never meaning. Line up my paraphrase against the original. Explain what it means after.',
        },
      },
      { say: 'Next time: errors in the citations themselves. Even good writers get these wrong, so you will learn to find them quickly.' },
    ],
    recap: [
      'Weave a quote in: a signal phrase, the quote inside your sentence, and your explanation after.',
      'Ellipses show cut words and brackets show added words. Never change what the author meant.',
      'A disguised copy follows the source phrase by phrase. A real paraphrase has a new shape, written from memory.',
      'Most of the paragraph should be yours. Sources support your thinking; they do not replace it.',
    ],
    words: [
      { term: 'weaving', means: 'Blending a source into your own sentences so the paragraph still reads as yours.' },
      { term: 'dropped quote', means: 'A quotation placed with no introduction and no explanation.' },
      { term: 'block quotation', means: 'A long quotation set apart from the text in an indented block, with no quotation marks.' },
      { term: 'ellipsis', means: 'Three dots (...) showing words cut from a quotation.' },
      { term: 'scrapbook paragraph', means: 'A paragraph built mostly from other people\'s quotations.' },
    ],
    homework: {
      deed: 'Weave two real sources into one paragraph of my own',
      how: lines(
        '1. Take two sources from your Source Log (or any two articles you are reading for class or work).',
        '2. Choose one short quote that is worth keeping, and one idea to paraphrase.',
        '3. Write one paragraph of 100 to 150 words that makes your own point, using both. The quote needs a signal phrase and a page or paragraph if there is one.',
        '4. Test the paraphrase: line it up against the original, and rewrite any sentence that follows it phrase by phrase.',
        '5. Underline your own sentences in one colour and the source material in another. Most of the paragraph should be your colour.',
        '6. Keep the paragraph as your writing sample for the project.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng201-8',
    title: 'Fixing Broken Citations',
    minutes: 13,
    goals: [
      'Spot the most common citation mistakes by sight',
      'Correct a broken APA reference and match tags to a list',
      'Check that every source you cite really exists',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 3 you learned how citations are built. Today you learn to take one apart and find what is wrong with it.',
        board: {
          title: 'ENG 201 · Lesson 8: Fixing Broken Citations',
          lines: [
            'The mistakes that cost the most marks',
            'Fixing a broken APA reference',
            'Matching in-text tags to the list',
            'Ghost sources: check that each one is real',
          ],
        },
      },
      { say: 'Editors, teachers and managers all do this: scan a source list and spot the broken ones. It is a skill, and it takes minutes to learn.' },
      {
        say: 'Here are the mistakes you will see most. Learn this list and you will catch most errors.',
        board: {
          title: 'The usual suspects',
          lines: [
            'A tag in the text with no entry in the list, or the reverse',
            'List not in order by last name',
            'Two styles mixed: MLA tags with an APA list',
            'Title case where APA wants sentence case, or the reverse',
            'A quote with no page, or punctuation in the wrong spot',
          ],
        },
      },
      { say: 'The first one is the most common, and the easiest to check. Every name cited in the text must be in the list. Every entry must be cited.' },
      {
        check: {
          ask: 'Which citation is wrong in a paper that uses APA?',
          replies: [
            '(Marsh, 2021, p. 42)',
            '(Reyes & Liu, 2022)',
            '(Marsh 42)',
            'Marsh (2021) found that rents rose.',
          ],
          right: 2,
          why: '(Marsh 42) is MLA style. In APA the year goes in the tag, with commas. The other three are fine APA.',
        },
      },
      {
        say: 'Now a broken entry. It is APA, and it has four mistakes. Read it slowly.',
        board: {
          title: 'Broken, then fixed (APA reference)',
          code: lines(
            'BROKEN:',
            'Reyes, Ana and Tom Liu. 2022. "Who Rents',
            'Downtown Now?" Journal of Urban Markets',
            '12(3), 45-67.',
            'FIXED:',
            'Reyes, A., & Liu, T. (2022). Who rents',
            '  downtown now? *Journal of Urban Markets,',
            '  12*(3), 45–67. https://doi.org/10.5555/',
            '  jum.2022.03',
          ),
        },
      },
      { say: 'Here are the fixes. Initials, not first names. The year in parentheses. Sentence case, no quotation marks. Then italics, the issue and the DOI.' },
      { say: 'Notice the en dash in 45–67, and the ampersand before the last author. Small marks, but an editor sees them first.' },
      {
        code: {
          title: 'Repair an APA Reference',
          kind: 'write',
          prompt: para(
            'The starter is a broken APA reference for a made-up book. Fix it. Mark italics with *stars*, as on the board.',
            'The book: Daniel Marsh, 2021, The Corner Lot: How Small Buildings Make Cities, published by Harbor Press.',
          ),
          starter: 'Marsh, Daniel. "The Corner Lot: How Small Buildings Make Cities." Harbor Press, 2021.',
          tests: [
            { name: 'begins with last name and initial: Marsh, D. (2021).', uses: '^\\s*Marsh, D\\. \\(2021\\)\\.' },
            { name: 'the title in *stars*, in sentence case', uses: '\\*The corner lot: How small buildings make cities\\*\\.' },
            { name: 'ends with the publisher: Harbor Press.', uses: 'Harbor Press\\.\\s*$' },
            { name: 'no quotation marks on a book title', lacks: '["“”]' },
          ],
          hints: [
            'APA starts with the last name, a comma, then the initial: Marsh, D.',
            'The year follows in parentheses with a period: (2021).',
            'The title is in sentence case, in stars, then a period, then the publisher: Harbor Press.',
          ],
          solution: 'Marsh, D. (2021). *The corner lot: How small buildings make cities*. Harbor Press.',
          review: 'The fix should read: Marsh, D. (2021). *The corner lot: How small buildings make cities*. Harbor Press. — an initial instead of a first name, the year in parentheses, the title in italics (stars) and sentence case with a capital after the colon, no quotation marks, and the publisher last.',
          after: 'That is the same entry you would hand an editor. The shape is always the same.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Next, matching tags to the list. This is a check of the whole paper, and it takes two minutes. Read your text, and tick each name off the list.',
        board: {
          title: 'Match the tags to the list',
          lines: [
            'Text cites: (Ortiz 20), (Shah), (Reyes and Liu 50)',
            'List has: Marsh · Ortiz · Reyes and Liu',
            'Cited but missing from the list: Shah',
            'Listed but never cited: Marsh',
            'Tick each name off in both directions',
          ],
        },
      },
      { say: 'Two kinds of error appear. A tag with no entry means a reader cannot find your source. An entry never cited means padding. Fix both.' },
      {
        solve: {
          title: 'Which name is missing?',
          prompt: 'A paper cites (Okoye 14), (Liu 50) and (Wen 8) in its text. Its Works Cited lists Marsh, Daniel; Okoye, Dana; and Liu, Tom. Which cited author has NO entry in the list? Type the last name.',
          answer: 'Wen',
          accept: ['wen'],
          hints: ['Go through the three tags one at a time and look for each in the list.', 'Okoye and Liu are there. Who is left?'],
          solution: 'Okoye and Liu both appear in the list. Wen is cited in the text but has no entry, so one must be added. (Marsh is listed but never cited, which is a second problem.)',
          after: 'Right, and Marsh is a padding entry. Either cite him in the text or take him out.',
        },
      },
      {
        say: 'One more check, and it matters more each year. Writing tools can invent sources: a real-sounding title and author, and no such book.',
        board: {
          title: 'Ghost sources',
          lines: [
            'Never cite what you cannot find and open',
            'Search the exact title in your library or Google Scholar',
            'Does the DOI work? Does the journal exist?',
            'An answer you cannot trace is a lead, not a source',
            'This applies to every tool, and to a friend\'s tip',
          ],
        },
      },
      { say: 'The rule is old and simple: cite only what you have found and read. A citation to a source that does not exist can cost you a grade or a job.' },
      {
        check: {
          ask: 'An AI tool gives you a reference with a DOI. What do you do first?',
          replies: [
            'Paste it into your list; the DOI looks real',
            'Search the title, open the DOI, and read the source before citing it',
            'Change the year slightly so it is safe',
            'Cite it only in the text, not in the list',
          ],
          right: 1,
          why: 'Tools can invent plausible references. Treat any reference as a lead until you have found, opened and read the real thing yourself.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check a reference list in five minutes before turning in a paper.',
          look: ['tag', 'list', 'order', 'style', 'exist', 'real'],
          model: 'I would tick each name cited in the text against the list, and each entry against the text. Then I would check the order, that one style is used throughout, the capitals, and that every source can be found and opened.',
        },
      },
      { say: 'Next time: stress-testing the argument itself. Your sources can be perfect and the reasoning still full of holes.' },
    ],
    recap: [
      'Check that every tag has an entry and every entry has a tag, in one style and in order.',
      'APA wants initials, the year in parentheses, sentence case and a DOI link; MLA wants full names and title case.',
      'Cite only sources you have found, opened and read. Tool-made references can be invented.',
      'A five-minute pass before you hand a paper in catches most errors.',
    ],
    words: [
      { term: 'reference list', means: 'The full list of sources at the end of a paper, A to Z by last name.' },
      { term: 'tag', means: 'A short in-text citation, like (Ortiz 20) or (Ortiz, 2020, p. 20).' },
      { term: 'padding', means: 'List entries for sources the paper never cites.' },
      { term: 'ghost source', means: 'A reference to a book or article that does not exist.' },
      { term: 'proofread', means: 'To read slowly looking only for mistakes, not for meaning.' },
    ],
    homework: {
      deed: 'Audit the citations of a paper or article and fix every error I find',
      how: lines(
        '1. Take your own source list from lesson 3, or a paper you wrote for class.',
        '2. Make two columns on paper: names cited in the text, and names in the list. Tick them off against each other.',
        '3. Check the order, the one style used, the capitals in each title, and the hanging indent.',
        '4. Open every link or DOI. Does each one reach the source you cite?',
        '5. Fix every error you found and write one line saying what you changed.',
        '6. Save the corrected list. You will reuse it in the project.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng201-9',
    title: 'Finding the Holes in an Argument',
    minutes: 14,
    goals: [
      'Name five common flaws in reasoning when you meet them',
      'Check a statistic: percent against percentage points, and cause against link',
      'Repair an overstated claim so the evidence can hold it',
    ],
    steps: [
      {
        say: 'Welcome back. Your sources are sound and your citations are clean. The last test of research is whether the reasoning on top of it holds.',
        board: {
          title: 'ENG 201 · Lesson 9: Finding the Holes',
          lines: [
            'Five flaws that appear everywhere',
            'A link is not a cause',
            'Percent or percentage points?',
            'Repairing an overstated claim',
          ],
        },
      },
      { say: 'You will use this in two directions: to find holes in other people\'s arguments, and, more usefully, to find them in your own before a reader does.' },
      {
        say: 'Here are five flaws. They all have names, and the names help you spot them. None of them means the claim is false, only that the proof is weak.',
        board: {
          title: 'Five common flaws',
          lines: [
            'Hasty generalization: one case stretched to all cases',
            'False dilemma: only two options, when there are more',
            'Appeal to authority: an expert, but not in this field',
            'Slippery slope: one step "will" lead to disaster',
            'Straw man: a twisted version of the other side',
          ],
        },
      },
      { say: 'A hasty generalization sounds like this: my cousin\'s cafe closed after a delivery app arrived, so apps kill cafes. One cafe is a story, not a pattern.' },
      { say: 'A false dilemma says either we ban it or we lose everything. Usually there are options between. Ask: what third choice is being hidden?' },
      {
        check: {
          ask: '"Either we cut all permit fees, or downtown dies." Which flaw is this?',
          replies: [
            'Hasty generalization',
            'False dilemma',
            'Appeal to authority',
            'Straw man',
          ],
          right: 1,
          why: 'It offers two extremes and hides every option in between, like cutting some fees or helping only certain buildings.',
        },
      },
      {
        say: 'The flaw behind most bad statistics is mixing up a link and a cause. Two things rise together, and the writer announces that one causes the other.',
        board: {
          title: 'A link is not a cause',
          lines: [
            'Claim: shops with a loyalty app grew faster, so the app works',
            'Maybe the app caused it',
            'Maybe bigger, healthier shops are the ones adding apps',
            'Maybe a third thing (a good location) drives both',
            'Ask: what else could explain it?',
          ],
        },
      },
      { say: 'To show a cause you need more: a comparison of similar shops with and without the app, or a test where the shops were chosen by chance.' },
      {
        check: {
          ask: 'Towns with more ice cream shops also have more sunburns. What is the best explanation?',
          replies: [
            'Ice cream causes sunburn',
            'Sunburn makes people buy ice cream',
            'Hot, sunny weather drives both',
            'It is a coincidence, and it is always a coincidence',
          ],
          right: 2,
          why: 'A third factor, sunny weather, makes both rise. The link is real, but neither one causes the other.',
        },
      },
      { say: 'You do not need to prove a cause to write honestly. You only need to say "linked to" when you mean linked, and "caused" when you can show it.' },
      { pause: PAUSE },
      {
        say: 'Now numbers, where careful writers slip. Two very different things sound the same: a percent change and a percentage-point change.',
        board: {
          title: 'Percent or percentage points?',
          lines: [
            'Vacancy went from 10% to 15% of buildings',
            'Percentage points: 15 − 10 = 5 points',
            'Percent change: 5 ÷ 10 = 0.5, so 50% more vacancy',
            'Both are true. Say which one you mean.',
            'A big percent of a tiny base can still be tiny',
          ],
        },
      },
      {
        solve: {
          title: 'How many points?',
          prompt: 'A city report says downtown vacancy rose from 12% to 18%. By how many percentage points did it rise?',
          answer: 6,
          unit: 'percentage points',
          hints: ['Percentage points are the plain difference between the two percentages.', '18 − 12.'],
          solution: '18% − 12% = 6 percentage points. (As a percent change it is 6 ÷ 12 = 50% more vacancy. Both are true, so say which one you mean.)',
          after: 'Six points. And the same change is "50 percent more", which sounds far bigger. Know which you are reading.',
        },
      },
      {
        solve: {
          title: 'The percent change',
          prompt: 'Same report: vacancy went from 12% to 18%. What is the percent change in vacancy? Type the number of percent.',
          answer: 50,
          unit: 'percent',
          accept: ['50%', '50 percent'],
          hints: ['Percent change = (new − old) ÷ old.', '(18 − 12) ÷ 12 = 6 ÷ 12.'],
          solution: '(18 − 12) ÷ 12 = 6 ÷ 12 = 0.5, which is 50 percent. Writers who want a dramatic headline pick the percent; writers who want calm pick the points.',
          after: 'Fifty. Notice how differently "6 points" and "50 percent more" read, though they describe one change.',
        },
      },
      {
        say: 'And watch the starting point. Sales "doubled" from two coffees a day to four? True, and almost meaningless. Ask: doubled from what?',
      },
      {
        say: 'Last, repairing. A hole in your own argument rarely means throwing it out. You shrink the claim to what the evidence can hold.',
        board: {
          title: 'How to repair an overstated claim',
          lines: [
            'Shrink it: from "all" and "always" to "some" and "often"',
            'Limit it: say where, when and for whom',
            'Name what would settle it: the data you would need',
            'Keep the point; drop the part you cannot prove',
          ],
        },
      },
      {
        code: {
          title: 'Repair the Claim',
          kind: 'write',
          prompt: para(
            'The starter overstates its case. Rewrite it in two to four sentences: keep the cafe as a possible example, shrink the claim to what one cafe can show, and say what data you would want before believing it more widely.',
            'Avoid words like everyone, always and never.',
          ),
          starter: 'My cousin\'s cafe closed after a delivery app arrived, so delivery apps kill cafes. Everyone knows it.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'no overstating words: everyone, always, never', lacks: '\\b(everyone|everybody|always|never|all cafes|all cafés|every cafe|every café)\\b', flags: 'i' },
            { name: 'shrinks the claim (some, may, might, often, one cafe)', uses: '\\b(some|may|might|often|sometimes|one cafe|one café|can|could)\\b', flags: 'i' },
            { name: 'names evidence you would want', uses: '\\b(data|evidence|study|survey|compare|records|numbers|need to know|would need|would want)\\b', flags: 'i' },
          ],
          hints: [
            'One cafe is a story. Start with it as one example, not as proof of everything.',
            'Use a softer verb: may have hurt, could have contributed.',
            'Then say what you would need: closing dates of many cafes, with and without the app, compared.',
          ],
          solution: 'My cousin\'s cafe closed after a delivery app arrived, and the app may have hurt it. But one cafe cannot show what apps do to cafes in general. I would want data on many cafes, with and without the app, before saying the apps were the cause.',
          review: 'A strong answer treats the cafe as one example, softens the claim (may have, could), removes absolutes like everyone and always, and names the evidence that would be needed: many cafes compared, with and without the app.',
          after: 'Smaller, truer and harder to knock down. A shrunk claim you can defend beats a big one you cannot.',
        },
      },
      {
        note: {
          prompt: 'Pick one flaw from today and write a short example of it, from news, work or your own life. Then write how you would fix it.',
          example: 'Hasty generalization: "I got food poisoning there once, so that restaurant is dangerous." Fix: one visit is a story; look for inspection reports and reviews over time.',
        },
      },
      { say: 'Next, Unit 3. You take everything so far out of the classroom and into the work that research and argument actually do.' },
    ],
    recap: [
      'Five flaws to watch for: hasty generalization, false dilemma, appeal to authority, slippery slope and straw man.',
      'A link is not a cause. Ask what else could explain it, and what comparison would show it.',
      'Percentage points and percent change are different. Say which one you mean, and ask: from what base?',
      'To repair an overstated claim, shrink it to what the evidence holds and name the data that would settle it.',
    ],
    words: [
      { term: 'fallacy', means: 'A common flaw in reasoning that makes an argument look stronger than it is.' },
      { term: 'hasty generalization', means: 'Drawing a broad conclusion from too few cases.' },
      { term: 'false dilemma', means: 'Offering two choices as if no others existed.' },
      { term: 'correlation', means: 'Two things rising or falling together. It does not prove that one causes the other.' },
      { term: 'percentage points', means: 'The plain difference between two percentages: 12% to 18% is 6 points.' },
      { term: 'base', means: 'The starting number a change is measured from.' },
    ],
    homework: {
      deed: 'Find a flaw in a real argument and write the repaired version',
      how: lines(
        '1. Find a short real argument: an opinion column, an ad, a news headline with a statistic, or a point someone made at work.',
        '2. Write down its claim in one sentence.',
        '3. Name one flaw from today\'s list, or a statistic you cannot check. Say why in two sentences.',
        '4. If there is a number, find its source and compute both the points and the percent change if you can.',
        '5. Rewrite the claim so the evidence could hold it: shrink it, limit it, and say what data would settle it.',
        '6. Save the original and your repair on one page.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng201-10',
    title: 'The One-Page Briefing Memo',
    minutes: 14,
    goals: [
      'Put the recommendation first, then the reasons, risks and next step',
      'Gather inside, outside and people evidence for a work decision',
      'Say what you know, what you estimate and what you do not know',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: on the job. Now we use research and argument the way people are paid to use them. First, the memo that gets read.',
        board: {
          title: 'ENG 201 · Lesson 10: The One-Page Briefing Memo',
          lines: [
            'A manager asks a question; you answer it on one page',
            'Bottom line first, then reasons, risks, next step',
            'Where the evidence comes from',
            'Honest labels: known, estimated, unknown',
          ],
        },
      },
      { say: 'Your first week at Larkspur Hardware, a family store. Owner Ms. Dunn asks: should we offer online ordering with curbside pickup? One page by Thursday.' },
      { say: 'Ms. Dunn is busy. She will read the top of your page and maybe the middle. So the answer goes first, and everything else earns its place.' },
      {
        say: 'Here is the layout most workplaces use. It is a memo, a short document from one person to another about one decision.',
        board: {
          title: 'The briefing memo',
          lines: [
            'To, From, Date, Subject: one line saying what it decides',
            'Bottom line: your recommendation, in two sentences',
            'Why: two or three reasons, each with its evidence',
            'Risks: what could go wrong, and your answer',
            'Next step and sources at the foot of the page',
          ],
        },
      },
      { say: 'Putting the recommendation first is called BLUF: bottom line up front. It is the reverse of an essay, and it is on purpose.' },
      { say: 'Evidence comes from three places. Inside: your own records, like last year\'s sales. Outside: reports and public data. And people: staff, customers.' },
      {
        say: 'Your own records are a primary source, and often the best one. Cite them like any other: what they are, who kept them, and the period.',
        board: {
          title: 'Tools of the memo',
          lines: [
            'Spreadsheet (Excel or Google Sheets): sort, sum, compare',
            'Document (Word or Google Docs): the memo itself',
            'A small table beats a paragraph of numbers',
            'Send it as a PDF so the layout holds',
            'Cite internal data: (Larkspur sales records, 2024)',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening sentence suits a briefing memo?',
          replies: [
            'First, some background on online shopping in general.',
            'I recommend a four-week curbside pilot, because early signs show real demand.',
            'There are many things to consider about this question.',
          ],
          right: 1,
          why: 'It leads with the answer and a reason. The other two make a busy reader wait for the point, and may never reach it.',
        },
      },
      { say: 'Say you suggest a small test rather than a big launch. A pilot lasts four weeks. It brings in 25 orders a week at an average of $48 each.' },
      {
        solve: {
          title: 'What did the pilot bring in?',
          prompt: 'The curbside pilot runs 4 weeks, with 25 orders a week at an average of $48 an order. How many dollars in sales is that over the whole pilot?',
          answer: 4800,
          unit: 'dollars',
          accept: ['$4,800', '4800.00'],
          hints: ['First find orders in all: 25 a week for 4 weeks.', '100 orders × $48.'],
          solution: '25 orders × 4 weeks = 100 orders. 100 × $48 = $4,800 in sales. (Sales are not profit: staff time and costs come off.)',
          after: '$4,800. Notice the memo must say "sales", not "profit". That one word is an honesty point.',
        },
      },
      {
        say: 'Now honesty, which is the heart of the job. A memo that sounds sure about guesses gets people to spend money on guesses.',
        board: {
          title: 'Known, estimated, unknown',
          lines: [
            'Known: from your own records, with the period',
            'Estimated: from a report or a guess, and labelled so',
            'Unknown: say so, and say how you would find out',
            'Give a range when unsure: 20 to 30 orders a week',
            'Your job is to inform the decision, not to win it',
          ],
        },
      },
      { say: 'Include the risk even if the boss will like the idea. A memo that hides the downside will be trusted once, and not again.' },
      {
        check: {
          ask: 'Your memo says "Online orders will bring in $50,000 a year." It is a guess from one competitor\'s blog. What do you do?',
          replies: [
            'Keep it. Confident numbers persuade.',
            'Label it an estimate, name the source, and give a range',
            'Delete all numbers from the memo',
            'Round it up to be safe',
          ],
          right: 1,
          why: 'An estimate with its source and a range is honest and useful. Hiding every number or inflating one both mislead the reader.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep it to one page: about 300 to 400 words, short paragraphs, and bold labels so a skimming eye lands on the right thing.' },
      {
        code: {
          title: 'Write the Bottom Line',
          kind: 'write',
          prompt: para(
            'Write the "Bottom line" paragraph of the Larkspur memo in two to four sentences. Recommend a four-week pilot, give one reason with a citation in parentheses (use: Larkspur sales records, 2024), and name one risk.',
            'Remember: answer first, and say "sales", not "profit", unless you have costs.',
          ),
          starter: 'I think online ordering is probably a good idea for us.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'recommends a pilot', uses: '\\b(recommend\\w*|suggest\\w*|propose\\w*)\\b[^]*\\bpilot\\b|\\bpilot\\b[^]*\\b(recommend\\w*|suggest\\w*|propose\\w*)\\b', flags: 'i' },
            { name: 'cites its evidence in parentheses with a year', uses: '\\([^()]*(20\\d\\d)[^()]*\\)' },
            { name: 'names a risk', uses: '\\b(risk\\w*|however|but|could|may|might|concern\\w*|cost\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the answer: I recommend a four-week curbside pilot.',
            'Then one reason with its source, like: because about a fifth of our sales already start with a phone call (Larkspur sales records, 2024).',
            'Finish with the risk: the main risk is staff time at busy hours, so we would start with two pickup windows.',
          ],
          solution: 'I recommend a four-week curbside pilot before we commit to a full online store. Our own records show many customers already phone ahead to ask what is in stock (Larkspur sales records, 2024). The main risk is staff time at busy hours, so the pilot would offer only two pickup windows a day.',
          review: 'A strong bottom line leads with the recommendation (a four-week pilot), gives one reason tied to a cited source with a year, and honestly names a risk with a way to limit it. It is short and says sales, not profit, unless costs are known.',
          after: 'Answer, reason, risk, in three sentences. That is a paragraph a busy owner will actually read.',
        },
      },
      {
        say: 'The memo does not travel alone. It goes out with a short email, and that email is read before the attachment is opened.',
        board: {
          title: 'The cover email',
          lines: [
            'A subject line that says what it is and what you need',
            'One sentence of bottom line',
            'The decision you need, and by when',
            'An offer: ten minutes to talk it through',
          ],
        },
      },
      {
        code: {
          title: 'Write the Cover Email',
          kind: 'write',
          prompt: para(
            'Write the email to Ms. Dunn that carries the memo: three to five sentences. Greet her, give the bottom line in one sentence, say the memo is attached, ask for a decision by Friday, and offer a short talk.',
          ),
          starter: 'Here is the memo.',
          tests: [
            { name: 'greets her by name', uses: '^\\s*(Hi|Hello|Dear)\\b[^\\n]*Dunn', flags: 'i' },
            { name: 'says the memo is attached', uses: '\\battach\\w*', flags: 'i' },
            { name: 'asks for a decision with a day', uses: '\\b(decid\\w*|decision|approve\\w*|go ahead|let me know)\\b[^]*\\b(Monday|Tuesday|Wednesday|Thursday|Friday|end of the week|tomorrow)\\b|\\b(by|before)\\b[^.!?]*\\b(Monday|Tuesday|Wednesday|Thursday|Friday)\\b', flags: 'i' },
            { name: 'three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Hi Ms. Dunn, then one line of bottom line.',
            'Say the memo is attached, and what you need: your decision by Friday.',
            'Close by offering ten minutes to talk it through.',
          ],
          solution: 'Hi Ms. Dunn, I recommend we try a four-week curbside pilot before building a full online store. The one-page memo is attached, with my reasons, the main risk and a next step. Could you let me know your decision by Friday? I am happy to talk it through for ten minutes whenever suits you.',
          review: 'A strong email greets Ms. Dunn by name, states the recommendation in one sentence, says the memo is attached, asks for a clear decision by a named day, and offers a short conversation. It is brief and polite.',
          after: 'Clear and short. She knows what you found, what you need, and by when.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new coworker why a briefing memo puts the recommendation first.',
          look: ['busy', 'answer', 'first', 'reader', 'decision', 'reasons'],
          model: 'The reader is busy and may read only the top. Putting the answer first means she gets the decision and a reason right away, and the rest of the page is there to check it, not to find it.',
        },
      },
      { say: 'Next, a different kind of case: a client asks what the market for a new business looks like, and you gather the evidence.' },
    ],
    recap: [
      'A briefing memo gives the bottom line first, then reasons with evidence, risks, a next step and sources.',
      'Evidence comes from inside (your records), outside (reports, public data) and people. Cite all three.',
      'Label what is known, estimated and unknown. Sales are not profit. Give a range when unsure.',
      'Send the memo with a short email that says the bottom line, the decision you need, and by when.',
    ],
    words: [
      { term: 'memo', means: 'A short workplace document from one person to another about one decision or topic.' },
      { term: 'BLUF', means: 'Bottom line up front: put the answer in the first sentence or two.' },
      { term: 'pilot', means: 'A small, short trial of an idea before committing to the full thing.' },
      { term: 'internal data', means: "An organization's own records, like its sales or attendance." },
      { term: 'estimate', means: 'A number worked out or guessed, not counted. Label it as one.' },
      { term: 'stakeholder', means: 'A person who is affected by a decision or has a say in it.' },
    ],
    homework: {
      deed: 'Write and send a one-page briefing memo on a small real decision',
      how: lines(
        '1. Choose a small real decision involving someone else: a household purchase, a club plan, a change at work, where a group should meet.',
        '2. Write the question as one sentence, and who will decide.',
        '3. Gather at least three pieces of evidence: one inside (your own records or a quick poll), one outside (a source you can cite) and one from a person.',
        '4. Write a page of 300 to 400 words: bottom line, two or three reasons, a risk and your answer, a next step, and a short source list. Label any estimate.',
        '5. Write a three-sentence cover email and send both to the decider.',
        '6. Save the memo as a PDF for your portfolio.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng201-11',
    title: 'Market Research for a Client',
    minutes: 14,
    goals: [
      'Use public data first, then collect your own with a fair survey',
      'Write survey questions that are neutral and ask one thing at a time',
      'Report findings with the number, the sample and the limits',
    ],
    steps: [
      {
        say: 'Welcome back. Today a client wants to know whether people will buy what she plans to sell. That is market research: research and argument at work.',
        board: {
          title: 'ENG 201 · Lesson 11: Market Research for a Client',
          lines: [
            'Secondary data first: already collected, often free',
            'Primary data next: surveys, interviews, watching',
            'Fair questions, fair samples',
            'Reporting what you found, and its limits',
          ],
        },
      },
      { say: 'The case: Rosa wants to open a Saturday bread stall at the Harborview market, a made-up town. She asks you: is there demand, and what should I charge?' },
      {
        say: 'There are two kinds of research. Start with the cheap one.',
        board: {
          title: 'Two kinds of market research',
          lines: [
            'Secondary: someone else already collected it',
            'e.g. Census data, government labor statistics, trade groups',
            'Primary: you collect it yourself',
            'e.g. a short survey, interviews, counting shoppers',
            'Secondary first; primary to fill what is missing',
          ],
        },
      },
      { say: 'In the U.S. the Census Bureau\'s QuickFacts page gives a town\'s population, ages, income and housing, free, with the year of each figure.' },
      { say: 'Much of it comes from the American Community Survey, a sample survey, so the figures are estimates with a margin of error. Say "about".' },
      {
        say: 'For Rosa, I would look up the things that decide a bread stall. Each one has a place you can check.',
        board: {
          title: "What to look up for Rosa's stall",
          lines: [
            'People: how many live nearby, and their ages',
            'Money: typical household income',
            'Competition: bakeries, stalls, supermarkets, and their prices',
            'Rules: market fees, permits, food-safety rules',
            'Rules vary by city and state: check with the local office',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is PRIMARY research for Rosa?',
          replies: [
            "The town's population from the Census Bureau",
            'A chart of national bakery sales from a trade group',
            'Counting how many people pass her market spot between 9 and 11 on a Saturday',
          ],
          right: 2,
          why: 'She collected the count herself, firsthand. The other two were gathered by someone else, so they are secondary.',
        },
      },
      { say: 'Primary research can be simple. Watching is free: stand at the market and count. Chatting with shoppers or stall holders is free too.' },
      {
        say: 'A survey is the tool people misuse most. The words of a question change the answers, so questions have to be fair.',
        board: {
          title: 'Fair survey questions',
          lines: [
            'One idea per question: never "and"',
            'Neutral wording: no "don\'t you agree" or "delicious"',
            'Include a way out: "I don\'t buy bread"',
            'Keep it short: five questions or fewer',
            'Ask people who are not just your friends',
          ],
        },
      },
      { say: 'That last point is sampling. If Rosa asks only her friends, they will be kind. Aim for people who could really be customers.' },
      {
        check: {
          ask: 'Which survey question is the fairest?',
          replies: [
            'How often do you buy fresh bread, and where?',
            "Don't you think fresh bread is worth paying more for?",
            'About how often do you buy fresh bread from a bakery or stall?',
            'Wouldn\'t you love a delicious loaf every Saturday?',
          ],
          right: 2,
          why: 'It asks one thing in neutral words. The first asks two things at once, and the others lead the answer.',
        },
      },
      { say: 'Ethics matter here too. Tell people why you are asking. Make it voluntary. Do not collect names or details you do not need.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'Reading the survey',
          prompt: 'Rosa surveys 40 shoppers at the market. 28 say they buy fresh bread every week. What percent of her sample buy weekly? Type the number.',
          answer: 70,
          unit: 'percent',
          accept: ['70%', '70 percent'],
          hints: ['Percent = part ÷ whole × 100.', '28 ÷ 40.'],
          solution: '28 ÷ 40 = 0.7, which is 70 percent of the 40 people she asked. It does not mean 70 percent of the town: the sample is small and chosen at a market.',
          after: 'Seventy percent of 40. Always report the 40 beside the 70.',
        },
      },
      {
        say: 'Tools. Google Forms makes a free survey, and a clipboard works too. A sheet tallies it: the COUNTIF function counts the rows that match.',
        board: {
          title: 'From answers to a finding',
          lines: [
            'Collect: a form or a clipboard',
            'Tally: a sheet, one row per person',
            'COUNTIF counts the answers that match',
            'Percent = count ÷ total, and keep the total',
            'Write one finding per question, in words',
          ],
        },
      },
      { say: 'When you report, give the finding, then the number, then the sample and its limits. Then say what Rosa should do.' },
      {
        code: {
          title: 'Fix a Leading Question',
          kind: 'write',
          prompt: para(
            'Rosa drafted this survey question: "Don\'t you agree our delicious bread is cheaper and fresher than the supermarket\'s?"',
            'Rewrite it as one neutral question, one sentence ending with a question mark, about a single thing: how much price matters to a shopper choosing where to buy bread.',
          ),
          starter: "Don't you agree our delicious bread is cheaper and fresher than the supermarket's?",
          tests: [
            { name: 'one question, ending with a question mark', uses: '\\?\\s*$' },
            { name: 'no leading words (agree, delicious, cheaper, fresher)', lacks: '\\b(agree|delicious|cheaper|fresher|better|love)\\b', flags: 'i' },
            { name: 'about one thing: no "and" or "or"', lacks: '\\b(and|or)\\b', flags: 'i' },
            { name: 'asks about price', uses: '\\b(price|cost|prices|afford\\w*)\\b', flags: 'i' },
            { name: 'between 6 and 25 words', words: [6, 25] },
          ],
          hints: [
            'Take out the praise words. A fair question does not hint at the answer.',
            'Ask about one thing only, such as how important price is.',
            'For example: How important is price when you choose where to buy bread?',
          ],
          solution: 'How important is price when you choose where to buy bread?',
          review: 'A strong rewrite is a single neutral question about price (how important it is when choosing where to buy bread) with no leading words, no praise for Rosa\'s bread and no second question joined by and or or.',
          after: 'Neutral, single-minded, and it will give Rosa answers she can trust.',
        },
      },
      {
        code: {
          title: 'Report the Finding',
          kind: 'write',
          prompt: para(
            'Write the findings paragraph for Rosa in three to five sentences. Use these facts (made up): of 40 shoppers surveyed at the Harborview market, 28 buy fresh bread weekly; the survey was taken only on one Saturday.',
            'Give the number and the sample, state one limit, and end with what you recommend.',
          ),
          starter: 'Most people want bread, so your stall will be a success.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'gives the number: 28 of 40, or 70 percent', uses: '\\b28\\b|\\b70\\b' },
            { name: 'says how many were asked: 40', uses: '\\b40\\b' },
            { name: 'states a limit (one day, small, only)', uses: '\\b(one saturday|one day|only|small|limit\\w*|may not|might not|cannot say|can.t say|not enough)\\b', flags: 'i' },
            { name: 'ends with a recommendation', uses: '\\b(recommend\\w*|suggest\\w*|should|try|start)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the finding and the numbers: 28 of the 40 shoppers surveyed buy fresh bread weekly.',
            'Then the limit: you asked on one Saturday, in one place, so it may not hold for the whole town.',
            'End with a next step: start with a few weeks at the stall and keep counting.',
          ],
          solution: 'Of the 40 shoppers we surveyed at the Harborview market, 28 (70 percent) buy fresh bread every week. That is a promising sign, but we asked only on one Saturday and only 40 people, so it may not hold for the whole town. I recommend starting with a few Saturdays and keeping a count of your sales.',
          review: 'A strong paragraph states the finding with the number and the sample (28 of 40, 70 percent), says plainly how far it can be trusted (one day, 40 people, one place), and ends with a recommendation that fits the evidence.',
          after: 'Number, sample, limit, advice. That is how a research finding is reported to a client.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between secondary and primary research, and why is a survey of your friends a weak sample?',
          example: 'Secondary: data someone else collected, like Census figures. Primary: I collect it, like a survey or counting shoppers. Friends are kind and alike, so they will not show what real customers think.',
        },
      },
      { say: 'Next, the other half of this job: checking what you and others claim, before it goes out with your name on it.' },
    ],
    recap: [
      'Start with secondary data, like Census QuickFacts, then collect primary data to fill the gaps.',
      'A fair survey asks one thing at a time, in neutral words, with a way out, of people who are not just friends.',
      'Report the number with its sample and its limits. 28 of 40 is a finding; "most people" is a guess.',
      'Tell people why you are asking, make it voluntary, and collect no more personal detail than you need.',
    ],
    words: [
      { term: 'market research', means: 'Finding out whether people will buy something, and at what price.' },
      { term: 'secondary data', means: 'Information someone else already collected, like Census figures.' },
      { term: 'primary data', means: 'Information you collect yourself, like a survey or a count.' },
      { term: 'sample', means: 'The group of people you actually ask, standing in for a larger group.' },
      { term: 'leading question', means: 'A question worded to push the answer one way.' },
      { term: 'margin of error', means: 'How far a survey estimate may be from the truth.' },
    ],
    homework: {
      deed: 'Run a five-question survey of ten real people and report the result',
      how: lines(
        '1. Pick a harmless question to research: what classmates want from a club, what neighbors would buy at a sale, what coworkers prefer for lunch.',
        '2. Write five survey questions: one idea each, neutral, with a way out. Check each for leading words.',
        '3. Ask at least ten people, not only close friends. Tell them why you are asking and that it is optional. Do not collect names.',
        '4. Tally the answers in a spreadsheet and work out one percentage with its total.',
        '5. Write a findings paragraph: the number, the sample, one limit, one recommendation.',
        '6. Keep the questions, the tally and the paragraph together.',
      ),
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng201-12',
    title: 'Fact-Checking Before You Send',
    minutes: 13,
    goals: [
      'List the claims in a draft that can be checked, and check them',
      'Trace a statistic or a quote back to where it began',
      'Report an error to a manager clearly and kindly',
    ],
    steps: [
      {
        say: 'Welcome back. You have researched and written. Now the step that protects your name and your employer\'s: checking the claims before anything goes out.',
        board: {
          title: 'ENG 201 · Lesson 12: Fact-Checking Before You Send',
          lines: [
            'Which claims can be checked?',
            'A claims sheet to keep track',
            'SIFT: a fact-checker\'s four moves',
            'Reporting an error, and fixing one after sending',
          ],
        },
      },
      { say: 'The case: you work in marketing at Brightpath Coffee, a made-up company. The newsletter is drafted; your manager wants it checked first.' },
      {
        say: 'Start by finding what can be checked. Opinions cannot. Facts can. Read the draft and mark every claim a stranger could test.',
        board: {
          title: 'What can be checked',
          lines: [
            'Numbers and percentages',
            'Names, titles and spellings',
            'Dates and places',
            'Quotes and who said them',
            '"Studies show", "the best", "the first": all checkable',
          ],
        },
      },
      {
        say: 'Put every claim on a claims sheet. It is a simple table, and it is how newsrooms and communications teams keep honest.',
        board: {
          title: 'The claims sheet',
          lines: [
            'Claim: copied exactly from the draft',
            'Source: where it came from, with a link or a file',
            'Checked by, and the date',
            'Status: confirmed, fix it, or cut it',
          ],
        },
      },
      {
        say: 'To check a claim, fact-checkers use four moves. The short name is SIFT.',
        board: {
          title: 'SIFT',
          lines: [
            'Stop: pause before you share or trust',
            'Investigate the source: who is it, and what do they gain?',
            'Find better coverage: what do other sources say?',
            'Trace the claim to where it first appeared',
          ],
        },
      },
      { say: 'The draft says: 9 out of 10 customers love our beans, according to a study. Trace it. Whose study? How many people? Asked how? Who paid?' },
      {
        check: {
          ask: 'You trace "9 out of 10 love our beans" to ten customers asked at the register by the owner. What should happen to the claim?',
          replies: [
            'Keep it. Nine out of ten is nine out of ten.',
            'Fix it or cut it: ten people asked by the owner is not a study',
            'Change it to "all customers love our beans"',
            'Keep it but add the word "studies"',
          ],
          right: 1,
          why: 'Ten people asked at the register by the owner is not a real study. Say what happened, such as "nine of ten customers we asked", or cut the claim.',
        },
      },
      { say: 'Quotes need care. Check the words with the speaker, and get their okay in writing if your workplace expects it. Never invent or improve one.' },
      { say: 'Names and titles are checked against an official page, like the company website or the city. A misspelled name tells readers you did not look.' },
      {
        say: 'When a check is done, every claim ends in one of three places. Be willing to use all three.',
        board: {
          title: 'Three results',
          lines: [
            'Confirmed: write the source on the sheet',
            'Fix it: change the claim to match what you found',
            'Cut it: you cannot prove it, so say less or nothing',
            'Never leave a claim on the sheet unmarked',
          ],
        },
      },
      { say: 'Numbers deserve a second look. The draft says sales rose 50 percent this year. The sales sheet says sales went from $200,000 to $260,000.' },
      {
        solve: {
          title: 'Is it 50 percent?',
          prompt: 'The newsletter says sales rose 50 percent. The records show $200,000 last year and $260,000 this year. What is the real percent increase? Type the number.',
          answer: 30,
          unit: 'percent',
          accept: ['30%', '30 percent'],
          hints: ['Percent increase = (new − old) ÷ old.', '$60,000 rise ÷ $200,000.'],
          solution: '($260,000 − $200,000) ÷ $200,000 = $60,000 ÷ $200,000 = 0.30, or 30 percent. The claim of 50 percent is too high.',
          after: 'Thirty, not fifty. Good thing someone checked before it went to a thousand inboxes.',
        },
      },
      {
        check: {
          ask: 'You found the real figure is 30 percent, not 50. What is the right next move?',
          replies: [
            'Say nothing; the draft is not your job',
            'Tell your manager, give the source, and suggest the corrected wording',
            'Quietly change the number and send it',
            'Round the 30 up to 40 to compromise',
          ],
          right: 1,
          why: 'Tell the owner of the draft what you found and where, and propose the fix. Changing it silently skips the person responsible, and rounding up is another error.',
        },
      },
      { pause: PAUSE },
      { say: 'A word about AI. Drafts from a writing tool can include confident false facts and invented sources. Check every claim as if a stranger wrote it.' },
      { say: 'Many employers also have rules for using such tools, and about saying so. Know yours before you paste anything from work into one.' },
      {
        say: 'And if an error gets out anyway? Companies that handle it well do the same few things.',
        board: {
          title: 'When an error gets out',
          lines: [
            'Tell your manager right away',
            'Fix the source, then say plainly what was wrong',
            'Never quietly change it and hope nobody noticed',
            'Follow your company\'s corrections process',
            'Then ask: what check would have caught it?',
          ],
        },
      },
      {
        code: {
          title: 'Tell Your Manager',
          kind: 'write',
          prompt: para(
            'Write a short email to your manager flagging the newsletter error: three to five sentences. Say the claim of 50 percent is wrong, give the correct figure (30 percent) and where it comes from (the sales records), and suggest the corrected wording.',
            'Be clear and kind. State what is wrong with the number, not who is to blame.',
          ),
          starter: 'The 50 percent is wrong.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'gives the correct figure: 30', uses: '\\b30\\b' },
            { name: 'names where it comes from: the sales records', uses: '\\b(sales records|records|sales sheet|spreadsheet|report)\\b', flags: 'i' },
            { name: 'suggests corrected wording', uses: '\\b(suggest\\w*|recommend\\w*|change\\w*|replace\\w*|revise\\w*|reword\\w*|fix\\w*)\\b', flags: 'i' },
            { name: 'no blame', lacks: '\\b(stupid|careless|sloppy|your fault|you got|you made)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you found: when I checked the newsletter, the 50 percent sales claim did not match our records.',
            'Give the real number and its source: sales rose from $200,000 to $260,000, which is 30 percent.',
            'Then offer the fix: could we change it to 30 percent before it goes out?',
          ],
          solution: 'While checking the newsletter I found that the claim of a 50 percent sales increase does not match our sales records. They show sales rising from $200,000 to $260,000, which is 30 percent. I suggest we change the line to say sales rose 30 percent. I have marked the other claims on the sheet and will send it over in an hour.',
          review: 'A strong email says plainly what does not match, gives the correct figure (30 percent) and its source (the sales records), suggests corrected wording, and stays kind and factual without blaming anyone.',
          after: 'Clear, sourced and kind. Managers remember people who catch problems that way.',
        },
      },
      {
        explain: {
          ask: 'Explain what "trace the claim" means, and why it matters before you send something out.',
          look: ['original', 'source', 'where', 'study', 'check', 'first'],
          model: 'Tracing a claim means finding where it first appeared, such as the actual study or record, instead of trusting the retelling. Retellings drop limits and change numbers, so you check the original before your name goes on it.',
        },
      },
      { say: 'Next, the last piece of Unit 3: asking someone to say yes, with evidence on your side.' },
    ],
    recap: [
      'List every checkable claim on a claims sheet: numbers, names, dates, quotes and "studies show".',
      'SIFT: stop, investigate the source, find better coverage, trace the claim to its origin.',
      'Each claim ends confirmed, fixed or cut. Never invent or improve a quote.',
      'Report an error to the owner of the draft with the source and a suggested fix, and fix mistakes in the open.',
    ],
    words: [
      { term: 'fact-check', means: 'To test each checkable claim in a draft against a reliable source before publishing.' },
      { term: 'claims sheet', means: 'A table listing each claim, its source, who checked it and its status.' },
      { term: 'SIFT', means: 'Stop, Investigate the source, Find better coverage, Trace the claim.' },
      { term: 'attribution', means: 'Saying who said or found something.' },
      { term: 'correction', means: 'A plain public fix for something that was wrong.' },
    ],
    homework: {
      deed: 'Fact-check a real article or post and make a claims sheet',
      how: lines(
        '1. Choose a short article, post or flyer with at least five checkable claims. It can be your own work or something you saw today.',
        '2. In a spreadsheet, list each claim exactly as written: claim, source, status.',
        '3. For at least three claims, trace to the original: the study, the report, the official page. Note what you found.',
        '4. Mark each claim confirmed, fix it or cut it, and write the fix for any that need one.',
        '5. Work out any percentage in the piece yourself to make sure it is right.',
        '6. Save the sheet. If you found an error, write a two-sentence note to the author.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng201-13',
    title: 'The Proposal and the Pitch',
    minutes: 14,
    goals: [
      'Build a proposal around what the decider cares about',
      'Show a budget that adds up, and answer the obvious objection',
      'Say the ask in thirty seconds, and follow up in writing',
    ],
    steps: [
      {
        say: 'Welcome back. This is the lesson where everything comes together: you ask someone with money, time or a signature to say yes.',
        board: {
          title: 'ENG 201 · Lesson 13: The Proposal and the Pitch',
          lines: [
            'The shape of a proposal',
            'Start with what the decider cares about',
            'The budget, and the objection',
            'The 30-second pitch and the follow-up',
          ],
        },
      },
      { say: 'The case: the Hawthorn Hiking Club, twelve students, wants the student council to cover part of a trip. You are asked to write the proposal.' },
      {
        say: 'A proposal has a fixed shape, and readers expect it. Know it and you never face a blank page.',
        board: {
          title: 'The proposal',
          lines: [
            'Need: the problem, in a sentence or two',
            'Proposal: what you will do, who and when',
            'Evidence: why it will work, with a source',
            'Budget: every cost, and what you are asking for',
            'Objection answered, then the ask and the next step',
          ],
        },
      },
      { say: 'Start from the decider\'s side, not yours. A treasurer cares about cost and fairness. A boss cares about time and risk. What does this reader fear?' },
      {
        check: {
          ask: 'Which opening suits a funding request to a student council?',
          replies: [
            'We really want to go on a trip.',
            'Twelve students have never seen a mountain; a day trip for $388 would change that.',
            'You owe us this money.',
          ],
          right: 1,
          why: 'It names the need, the size of the ask and a concrete picture. The others state a wish or a demand, with nothing the council can weigh.',
        },
      },
      { say: 'Next, the budget. Every cost goes on the page, as a number a stranger can check. A hidden cost you find later ends trust.' },
      {
        say: 'Here is the Hawthorn Club\'s budget. Each line is a number the council can check against a price list. All made up for class.',
        board: {
          title: 'A budget (made up for class)',
          lines: [
            'Bus for the day: $480',
            'Park entry: 12 students × $9 = $108',
            'Total cost: $588',
            'Club has raised: $200',
            'Request to council: total − raised',
          ],
        },
      },
      {
        solve: {
          title: 'What is the ask?',
          prompt: 'The trip costs $480 for the bus plus 12 entries at $9 each. The club has raised $200. How many dollars should the proposal ask the council for?',
          answer: 388,
          unit: 'dollars',
          accept: ['$388', '388.00'],
          hints: ['Entries: 12 × $9 = $108. Add the bus.', '$588 total, minus the $200 the club has.'],
          solution: '12 × $9 = $108. $480 + $108 = $588 in all. $588 − $200 = $388 to ask for.',
          after: 'Three hundred eighty-eight, and the club puts in $200 of its own. Showing both makes the ask look fair.',
        },
      },
      { say: 'Many proposals add a small buffer for surprises, and say so. If you do, label it. What you may never do is pad a number quietly.' },
      {
        say: 'Now the objection. You know the one the council will raise. Put it in the proposal and answer it before they can.',
        board: {
          title: 'Answering the obvious objection',
          lines: [
            'Likely objection: why should the council pay for twelve?',
            'Concede what is true: it is a small group',
            'Answer: the club welcomes any student, and last year\'s',
            'trip had two new members come in after',
            'Evidence beats assurance: use a number or an example',
          ],
        },
      },
      { say: 'This is the move from lesson 5, now with real stakes: state it fairly, concede what is true, answer with evidence.' },
      { pause: PAUSE },
      {
        say: 'Then the pitch, the same case in thirty seconds, said aloud. Meetings often give you exactly that.',
        board: {
          title: 'The 30-second pitch',
          lines: [
            'Need: one sentence',
            'Idea: one sentence',
            'Evidence: one number or one example',
            'Ask: the amount and the date',
            'Say it aloud and time it. 70 to 90 words fits.',
          ],
        },
      },
      {
        check: {
          ask: 'Which closing line makes the clearest ask?',
          replies: [
            'So, anyway, we would appreciate any help.',
            'We are asking the council for $388, decided by March 1, so we can book the bus.',
            'Please consider us sometime.',
          ],
          right: 1,
          why: 'It gives an amount, a date and the reason for the date. A reader can say yes or no to it. The others cannot be answered.',
        },
      },
      { say: 'Be honest in the details. Disclose any interest you have in the outcome. Never promise what you cannot deliver. Credit the people whose work you use.' },
      {
        code: {
          title: 'Write the Pitch',
          kind: 'write',
          prompt: para(
            'Write the club\'s pitch as one paragraph of 60 to 100 words. State the need, give one piece of evidence, ask for exactly $388 by March 1, and answer the objection that the group is small.',
            'Use only these (made-up) facts: twelve students; a day trip; $588 total, $200 raised; two new members joined after last year\'s trip.',
          ),
          starter: 'We would like some money for a trip.',
          tests: [
            { name: 'between 60 and 100 words', words: [60, 100] },
            { name: 'asks for exactly $388', uses: '\\$\\s?388' },
            { name: 'gives a date: March 1', uses: 'March 1' },
            { name: 'raises the objection about a small group', uses: '\\b(small|twelve|only 12|only twelve|few|why should)\\b', flags: 'i' },
            { name: 'answers it with the evidence (two new members)', uses: '\\b(two new members|two students|2 new members|joined)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the need: twelve students, a day trip, many of whom have never hiked a real trail.',
            'Say the ask clearly: we are asking the council for $388, by March 1, so we can book the bus. The club has already raised $200.',
            'Then the objection: some may say twelve is too small a group; however, two new members joined after last year\'s trip.',
          ],
          solution: 'The Hawthorn Hiking Club is a group of twelve students planning a day trip to the mountains, and most of us have never hiked a real trail. The trip costs $588 in all, and we have already raised $200 ourselves. We are asking the council for $388 by March 1, so that we can book the bus. Some may say twelve is too small a group to fund. However, our last trip brought two new members into the club, and every student is welcome to join the next one.',
          review: 'A strong pitch opens with the need, shows the club contributing its own $200, asks plainly for $388 by March 1 and says why the date matters, and answers the objection that twelve is small, using the evidence of two new members after last year\'s trip. It stays honest and within the facts given.',
          after: 'Need, evidence, objection, ask. That paragraph could be read aloud at the meeting as it stands.',
        },
      },
      {
        say: 'And after the meeting, a follow-up within a day. It is short, it is polite, and it is the part most people skip.',
        board: {
          title: 'The follow-up',
          lines: [
            'Thank them for their time',
            'Restate the ask and the date in one line',
            'Attach the proposal',
            'Offer to answer questions',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why a proposal should answer the likely objection instead of hoping nobody raises it.',
          look: ['objection', 'trust', 'answer', 'evidence', 'decide', 'fair'],
          model: 'The decider will probably think of the objection anyway. If the proposal states it fairly and answers it with evidence, it earns trust and shows the work was done. If it hides it, the objection is the last thing the reader remembers.',
        },
      },
      { say: 'That is Unit 3. In Unit 4 you do one real project of your own, from the first plan to the finished page.' },
    ],
    recap: [
      'A proposal gives the need, the plan, the evidence, the budget, the answered objection, the ask and the next step.',
      'Start with what the decider cares about. Show every cost, and your own contribution.',
      'Answer the obvious objection fairly, with evidence, inside the proposal.',
      'The pitch is thirty seconds and ends with an amount and a date. Follow up in writing within a day.',
    ],
    words: [
      { term: 'proposal', means: 'A written request for a decision or for money, with the plan and the reasons.' },
      { term: 'budget', means: 'A list of costs and what pays for them.' },
      { term: 'the ask', means: 'The exact thing you want the reader to do or give.' },
      { term: 'pitch', means: 'A very short spoken version of a proposal.' },
      { term: 'conflict of interest', means: 'A personal stake in the outcome that a reader would want to know about.' },
      { term: 'follow-up', means: 'A short message after a meeting that restates the ask.' },
    ],
    homework: {
      deed: 'Write a one-page proposal for a small real request and pitch it aloud',
      how: lines(
        '1. Choose a small, real ask: a schedule change at work, a supply for a club, a study room, a favor from a landlord. Not a large sum of money.',
        '2. Write who will decide, and what they care about most.',
        '3. Draft one page: need, plan, evidence with a source, a budget that adds up (even if it is only time), the likely objection answered, and the ask with a date.',
        '4. Record yourself saying the pitch in thirty seconds. Cut it until it fits.',
        '5. Make the ask in real life, in person or by message, if it is appropriate. Send a follow-up.',
        '6. Save the page and the recording.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng201-14',
    title: 'Your Project: Choose the Question, Plan the Search',
    minutes: 13,
    goals: [
      'Pick a real choice of your own that suits a research project',
      'Write the decision question and the criteria that will settle it',
      'Plan the sources you will look for before you start searching',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4: your project. Over four lessons you will do one real piece of research and argument, for a decision that is yours.',
        board: {
          title: 'ENG 201 · Lesson 14: Choose the Question, Plan the Search',
          lines: [
            'The project: a two-page recommendation on a real choice',
            'Choosing a choice that suits research',
            'The question and the criteria',
            'The source plan, and doing it safely',
          ],
        },
      },
      { say: 'The project is a two-page recommendation with sources. It answers a choice you really face: a laptop, a study method, a phone plan, a class.' },
      {
        say: 'Here is the whole road, so you can see where we are going. Each lesson in this unit is one sitting of homework.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 14: choose the question; plan the search',
            'Lesson 15: gather evidence; take notes; build a table',
            'Lesson 16: draft; test it on a reader; revise',
            'Lesson 17: finish, show it, and put it to use',
          ],
        },
      },
      { say: 'At the end you will have something real: a finished page you can send, use for the decision, and keep as a writing sample.' },
      { say: 'Pick a choice with real stakes, two to four options, and an answer you do not already know. If you know it, you will only collect proof.' },
      {
        check: {
          ask: 'Which is the best choice for this project?',
          replies: [
            'Which of three laptops best fits my coursework and budget?',
            'Whether I should change a medicine I take',
            'What is the capital of France?',
            'Which religion is true?',
          ],
          right: 0,
          why: 'It is yours, has options, real evidence exists and you cannot just look it up. A medicine belongs with a doctor, the capital is a fact, and the last has no shared evidence to settle it.',
        },
      },
      { say: 'Health, legal and money choices that are big deserve a professional. You can research to ask better questions, but the project is not a replacement.' },
      {
        say: 'Now write the question so it can be answered. Name the options, and what matters. Then list your criteria: the yardsticks you will judge by.',
        board: {
          title: 'A decision question and its criteria',
          lines: [
            'Question: Which of laptop A, B or C best fits my',
            '  coursework and a $700 budget?',
            'Criteria: price, battery life, weight, repair cost',
            'Each criterion: measurable and it matters to YOU',
            'Three to five is plenty',
          ],
        },
      },
      { say: 'Criteria keep you honest. Decide them before you look at the options, or you will pick the winner first and invent reasons after.' },
      {
        say: 'You can also weight them. Price might matter three times as much as weight. Score each option from one to five, multiply, and add.',
        board: {
          title: 'A weighted score',
          lines: [
            'Weights: price 3, battery 2, weight 1',
            'Option A scores: price 4, battery 5, weight 3',
            'A total = 4×3 + 5×2 + 3×1',
            'The score informs you. It does not decide for you.',
          ],
        },
      },
      {
        solve: {
          title: 'Option A\'s total',
          prompt: 'Weights: price 3, battery 2, weight 1. Option A scores price 4, battery 5, weight 3. What is Option A\'s weighted total? Type the number.',
          answer: 25,
          hints: ['Multiply each score by its weight.', '4×3 = 12, 5×2 = 10, 3×1 = 3. Add them.'],
          solution: '4 × 3 = 12. 5 × 2 = 10. 3 × 1 = 3. 12 + 10 + 3 = 25.',
          after: 'Twenty-five. Next time you fill in the scores from evidence, not hunches.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Next, the source plan. Decide what kinds of source you need before you start, so you do not end up with five pages from one seller.',
        board: {
          title: 'The source plan',
          lines: [
            'Five or more sources in all',
            'At least two independent: testers, studies, official data',
            'At least one primary: a spec sheet, a price list, a trial',
            'At least one that argues against your leading option',
            'Search terms for each criterion',
          ],
        },
      },
      { say: 'For a personal choice, a primary source might be a spec sheet, a price list, a contract, or someone who made the same choice. Ask before quoting them.' },
      {
        check: {
          ask: 'Which makes the best criterion?',
          replies: [
            'Looks nice',
            'Battery life in hours, because I study away from outlets',
            'What everyone says is good',
            'Whatever is cheapest',
          ],
          right: 1,
          why: 'It can be measured, and it ties to a real reason in your life. "Looks nice" is vague, "everyone says" is borrowed, and cheapest is a single criterion pretending to be a plan.',
        },
      },
      { say: 'And keep the whole thing in one folder, with the Source Log from lesson 6, so every sitting starts where the last one ended.' },
      {
        code: {
          title: 'Question and Criteria',
          kind: 'write',
          prompt: para(
            'Write your project\'s starting page in two lines. Line 1: "Question:" and a decision question that names at least two options joined by "or" and ends with a question mark. Line 2: "Criteria:" and three to five things that matter, separated by commas.',
            'Use your real choice, or this one: which of two used bicycles to buy for commuting.',
          ),
          starter: lines('Question: ', 'Criteria: '),
          tests: [
            { name: 'a question line ending with a question mark', uses: '^\\s*Question:[^\\n]*\\?' },
            { name: 'names options joined by "or"', uses: '\\bor\\b', flags: 'i' },
            { name: 'a criteria line with at least three items', uses: '\\n\\s*Criteria:\\s*[^,\\n]+,[^,\\n]+,[^\\n]+' },
            { name: 'between 15 and 70 words', words: [15, 70] },
          ],
          hints: [
            'Name the options and what you need: Which used bicycle, the blue one or the red one, is better for my commute?',
            'Then a Criteria line with commas between each one.',
            'Criteria: price, weight, repair cost, how comfortable the ride is.',
          ],
          solution: lines(
            'Question: Which used bicycle, the blue one or the red one, is the better buy for my five-mile commute?',
            'Criteria: price, condition of the brakes and tires, weight, repair costs.',
          ),
          review: 'A strong answer names the options in a real, specific decision question that ends with a question mark, and gives three to five measurable criteria that tie to the writer\'s own needs, separated by commas.',
          after: 'A decision question, and the yardsticks to settle it. That page is your project\'s foundation.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should write your criteria before you look at the options.',
          look: ['criteria', 'before', 'bias', 'honest', 'winner', 'reasons'],
          model: 'If I look at the options first, I will probably pick a favorite and then choose criteria that make it win. Writing criteria first makes the judging fair, because the yardsticks are set before I know who wins.',
        },
      },
      { say: 'Next sitting: the research itself. You will gather the evidence and organize it so the draft almost writes itself.' },
    ],
    recap: [
      'The project is a two-page recommendation on a real choice of yours, with sources, done in four sittings.',
      'Pick a choice with options and an answer you do not already know. Big health, legal and money choices need a professional.',
      'Write the question and the criteria first. Weight the criteria and score each option from evidence.',
      'Plan five or more sources: two independent, one primary, one that argues the other way.',
    ],
    words: [
      { term: 'criteria', means: 'The yardsticks you will judge the options by, written before you look at them.' },
      { term: 'weighting', means: 'Counting some criteria for more than others, like price three times weight.' },
      { term: 'independent source', means: 'A source with no stake in which option you choose, like a tester or official data.' },
      { term: 'source plan', means: 'A list of the kinds of sources you need, written before you search.' },
      { term: 'recommendation', means: 'A written answer to "what should I choose?", with the reasons and evidence.' },
    ],
    homework: {
      deed: 'Project step 1: write my question and criteria, and plan the search',
      how: lines(
        '1. Choose a real decision of your own with two to four options, that you do not already know the answer to.',
        '2. Write the decision question, naming the options.',
        '3. Write three to five criteria, each measurable and tied to a reason in your life. Add weights from 1 to 3.',
        '4. Write a source plan: five or more sources, with at least two independent, one primary and one that argues against your leading option. List search terms for each criterion.',
        '5. Make a project folder and a Source Log file in it. Put the date you will finish drafting at the top.',
        '6. Skip any health, legal or large money decision. Pick one that is safe to research alone.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng201-15',
    title: 'Your Project: Gather Evidence and Take Notes',
    minutes: 14,
    goals: [
      'Gather a mix of sources and screen out the weak ones',
      'Take notes that keep your words and theirs apart',
      'Fill an evidence table, and see where the gaps are',
    ],
    steps: [
      {
        say: 'Welcome back. Sitting two: the research. You have a question, criteria and a plan. Now you fill the plan with evidence.',
        board: {
          title: 'ENG 201 · Lesson 15: Gather Evidence and Take Notes',
          lines: [
            'Gather sources, screen them, log the keepers',
            'Notes that keep your words and theirs apart',
            'The evidence table: criteria against options',
            'Talking to a person, and knowing when to stop',
          ],
        },
      },
      { say: 'Your Source Log from lesson 6 is back in use. Gather about eight candidates, and expect to keep five.' },
      {
        say: 'Check your plan against what you find. A good set for a personal choice looks like this.',
        board: {
          title: 'A good mix of sources',
          lines: [
            'Independent: testers, studies, official data',
            'Primary: a spec sheet, a price list, a trial, a person',
            'Reviews from users: good for patterns, weak as proof',
            'At least one source that argues against your pick',
            'Recent: check the date on anything that changes fast',
          ],
        },
      },
      { say: 'Customer reviews are real experiences, so look for the same complaint repeated, not one angry post. Single stories are anecdotes.' },
      { say: 'And watch for "best of" lists. Many earn a commission when you click a link and buy, which gives them a reason to praise. Check how the site earns.' },
      {
        check: {
          ask: 'A "10 Best Laptops" page earns money on every purchase link. How do you treat it?',
          replies: [
            'As a neutral expert',
            'As a lead: check its claims against an independent test, and say it earns commission',
            'As worthless; never look at it',
            'As proof, because it lists prices',
          ],
          right: 1,
          why: 'Its motive does not make it wrong, but it makes it a lead. Verify its claims with an independent source and be open about its angle.',
        },
      },
      {
        say: 'Now the notes, which is where most research goes wrong later. Every note gets the same four things.',
        board: {
          title: 'A note that stays honest',
          lines: [
            'Tag: the source, and the page or section',
            'Type: Q for quote, P for paraphrase, S for summary',
            'The note itself: quotes in quotation marks',
            'So what: one line of YOUR words on what it means',
          ],
        },
      },
      { say: 'The "so what" line is the best habit in this lesson. It is where your thinking starts, and it saves you from a pile of facts with no point.' },
      {
        say: 'Then the evidence table. Each criterion is a row, each option a column, and each cell holds a finding and its source tag.',
        board: {
          title: 'An evidence table (made up)',
          lines: [
            'Battery: A 11 h (Lab 2024) | B 8 h (Lab 2024)',
            'Price: A $620 (Maker) | B $690 (Maker)',
            'Weight: A 4.1 lb (Maker) | B 3.4 lb (Maker)',
            'Repair: A ? | B ? (gap: find repair data)',
          ],
        },
      },
      { say: 'The table shows gaps at a glance. An empty cell is not a failure. It is your next search.' },
      {
        solve: {
          title: 'Option B\'s total',
          prompt: 'Weights: price 3, battery 2, weight 1. Option B scores price 3, battery 4, weight 5. (Option A scored 25.) What is Option B\'s weighted total? Type the number.',
          answer: 22,
          hints: ['Multiply each score by its weight: price, battery, weight.', '3×3 = 9, 4×2 = 8, 5×1 = 5. Add them.'],
          solution: '3 × 3 = 9. 4 × 2 = 8. 5 × 1 = 5. 9 + 8 + 5 = 22. Option A, at 25, scores higher.',
          after: 'Twenty-two against twenty-five. A close call, which the memo should say, along with what could change it.',
        },
      },
      {
        check: {
          ask: 'Two options score 25 and 22, and your criteria are weighted. What does the score tell you?',
          replies: [
            'A clearly wins; stop thinking',
            'A leads, narrowly; the memo should say it is close and what could change it',
            'The scores are meaningless',
            'B wins because it is cheaper',
          ],
          right: 1,
          why: 'The score is a summary of your evidence, not an oracle. A narrow lead is a fact worth reporting, along with what would flip it.',
        },
      },
      { pause: PAUSE },
      { say: 'People are sources too. If you talk to someone who made the same choice, ask permission to quote them, and ask open questions: what surprised you?' },
      { say: 'Cite them. MLA lists an interview in Works Cited. APA cites a personal conversation in the text only. Either way, note the date and who they are.' },
      { say: 'Share no private details in return, and use only people you know or places made for it. This project is about gathering, not exposing.' },
      { say: 'When sources disagree, record that. Disagreement is evidence, and your draft is stronger for admitting it.' },
      { say: 'Stop researching when new sources only repeat the old ones. More of the same is comfort, not evidence.' },
      {
        code: {
          title: 'One Honest Note',
          kind: 'write',
          prompt: para(
            'Write one note in two to four sentences for the battery row. Source (made up): an independent lab, 2024, found Laptop A lasted 11 hours on a video-playback test and Laptop B lasted 8 hours.',
            'Paraphrase the finding with the tag (Lab, 2024), then add a "so what" sentence about what it means for a student who studies away from outlets.',
          ),
          starter: 'Laptop A has better battery.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'gives both numbers: 11 and 8', uses: '\\b11\\b[^]*\\b8\\b|\\b8\\b[^]*\\b11\\b' },
            { name: 'tags the source: (Lab, 2024)', uses: '\\(Lab,? 2024\\)' },
            { name: 'adds a "so what" for the student', uses: '\\b(means|matters|so|which|because|for a student|for me|study)\\b', flags: 'i' },
          ],
          hints: [
            'State it in your own words: in one lab test, A ran 11 hours and B ran 8.',
            'Add the tag (Lab, 2024) straight after the finding.',
            'Then the so what: three more hours means getting through a whole day of classes without hunting for a plug.',
          ],
          solution: 'In an independent video-playback test, Laptop A ran for 11 hours and Laptop B for 8 (Lab, 2024). That three-hour gap means A could last through a full day of classes without a charger, which matters to a student who studies away from outlets.',
          review: 'A strong note paraphrases the lab\'s finding with both numbers (11 and 8 hours), tags it (Lab, 2024), and adds a "so what" sentence in the writer\'s own words linking the gap to a student\'s real need.',
          after: 'Finding, tag, so what. Twenty of those and your draft is nearly written.',
        },
      },
      {
        note: {
          prompt: 'Describe in your own words the note format you will use for the project: what each note holds, and how you will keep quotes separate from paraphrase.',
          example: 'Each note: the source tag and page, Q/P/S, the note, then a "so what" line. Quotes always in quotation marks, so I never mix their words with mine.',
        },
      },
      { say: 'Next sitting: the draft, and then the part that makes it good: testing it on a real reader.' },
    ],
    recap: [
      'Gather about eight candidates, keep five, and mix independent, primary and opposing sources.',
      'Treat commission-earning "best of" pages as leads, and check them against independent tests.',
      'Every note has a tag, a type (Q, P or S) and a "so what" in your own words.',
      'An evidence table shows each option against each criterion, with sources, and shows the gaps to search next.',
    ],
    words: [
      { term: 'evidence table', means: 'A grid with criteria as rows, options as columns, and a sourced finding in each cell.' },
      { term: 'affiliate link', means: 'A link that pays the site a commission when you buy, giving it a reason to praise.' },
      { term: 'gap', means: 'An empty cell in the table: something you still need evidence for.' },
      { term: 'so what', means: 'Your own line after a note, saying what it means for your question.' },
      { term: 'interview', means: 'A planned conversation with a person to gather firsthand information.' },
    ],
    homework: {
      deed: 'Project step 2: gather five sources, take notes and fill the table',
      how: lines(
        '1. Gather about eight candidate sources following your plan. Screen each in a minute and log the keepers in your Source Log.',
        '2. Take at least ten notes from them: tag, Q or P or S, the note, and a "so what" line.',
        '3. Build your evidence table in a spreadsheet: criteria down the side, options across the top, a finding and its tag in each cell.',
        '4. Mark every gap, and do one more search for each.',
        '5. If you talk to someone who made the same choice, ask permission to quote them and note the date.',
        '6. Work out each option\'s weighted score, and write one line on how close it is.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng201-16',
    title: 'Your Project: Draft, Test and Revise',
    minutes: 13,
    goals: [
      'Draft the recommendation in the shape of a whole argument',
      'Test it on a real reader, and with a checklist of your own',
      'Revise from the big problems down to the small ones',
    ],
    steps: [
      {
        say: 'Welcome back. Sitting three: you have the evidence. Now you write it up, and then you try to break it, the way a skeptic would.',
        board: {
          title: 'ENG 201 · Lesson 16: Draft, Test and Revise',
          lines: [
            'The shape of the draft',
            'The reader test',
            'The checklist',
            'Revising big to small, and cutting',
          ],
        },
      },
      {
        say: 'The draft is the whole argument from lesson 5, scaled to two pages: about 600 to 800 words.',
        board: {
          title: 'The two-page recommendation',
          lines: [
            'Bottom line: your pick, and why, in two sentences',
            'Reasons: two or three, each with evidence and a so what',
            'The strongest objection, stated fairly, and your answer',
            'What would change your mind, and your next step',
            'Source list in one style',
          ],
        },
      },
      { say: 'Write a rough draft fast. Do not polish as you go. Put your tags in as you write, like (Lab, 2024), so no source goes unnamed.' },
      { say: 'Use your evidence table as the outline. Each reason is a row that came out in your option\'s favor, and the objection is the row that did not.' },
      {
        say: 'Then test it. The best test is another person. Ask them to read it cold and answer two questions.',
        board: {
          title: 'The reader test',
          lines: [
            'Ask them: what is my recommendation?',
            'Ask them: what would make you doubt it?',
            'If they cannot say the first, the point is buried',
            'The second tells you what to add or to answer',
            'Listen. Do not defend. Take notes.',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader finishes and says, "I am not sure what you recommend." What is the best fix?',
          replies: [
            'Explain it aloud and leave the page as it is',
            'Move the recommendation into the first two sentences',
            'Add more sources',
            'Lengthen the conclusion',
          ],
          right: 1,
          why: 'The point is buried. Put the bottom line first, as in a briefing memo. More sources or a longer ending leave it buried.',
        },
      },
      {
        say: 'Then your own checklist. Run it after the reader has had a go. It catches what both of you missed.',
        board: {
          title: 'The checklist',
          lines: [
            'Is the recommendation clear, and first?',
            'Does every reason have evidence and a "so what"?',
            'Is every number cited, with source and date?',
            'Are my claims as strong as the evidence, no more?',
            'Does every tag match the list, and the reverse? One style?',
          ],
        },
      },
      { say: 'Revise from the big things down. First the argument, then the paragraphs, then the sentences, then the citations, and typos last of all.' },
      { say: 'Reading aloud finds what your eyes skip. Where you stumble, the sentence is too long or the idea is not finished.' },
      {
        say: 'Then cut. Most drafts are ten percent too long. Cut throat-clearing, doubled words, and filler.',
        board: {
          title: 'Cutting without losing the point',
          lines: [
            'Cut: "I think", "in my opinion", "really", "very"',
            'Cut: "all things considered", "basically", "definitely"',
            'Keep: every number, its source, and every so what',
            'Shorter is not weaker: it is easier to trust',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is tighter, and still complete?',
          replies: [
            'I think that, basically, Laptop A is really the better choice.',
            'Laptop A is the better choice because its battery lasted 11 hours in testing (Lab, 2024).',
            'In my opinion, it seems that Laptop A may be better.',
          ],
          right: 1,
          why: 'It states the claim, the reason and the source in one sentence. The others add filler and hedging and give no evidence.',
        },
      },
      { pause: PAUSE },
      { say: 'One honesty check before the last pass. Did you leave out evidence against your pick? Did you quote fairly? Does anyone gain if you choose one way?' },
      { say: 'If a friend works at the store, or you already own a brand, say so in a line. A small disclosure costs nothing and buys trust.' },
      {
        code: {
          title: 'Tighten a Flabby Paragraph',
          kind: 'write',
          prompt: para(
            'The starter is padded. Rewrite it as one or two sentences of under 40 words that keep the claim, the number 11 and the citation (Lab, 2024), and drop the filler.',
          ),
          starter: 'In my personal opinion, I think that, all things considered, Laptop A is really very probably the better choice for me because it basically has a battery that lasts a lot longer, and it was found to last 11 hours in a test (Lab, 2024), which is definitely a lot longer than Laptop B\'s 8 hours.',
          tests: [
            { name: 'between 18 and 40 words', words: [18, 40] },
            { name: 'keeps the number 11', uses: '\\b11\\b' },
            { name: 'keeps the citation (Lab, 2024)', uses: '\\(Lab,? 2024\\)' },
            { name: 'no filler words', lacks: '\\b(really|very|basically|definitely|I think|in my opinion|personal opinion|all things considered|probably)\\b', flags: 'i' },
          ],
          hints: [
            'Find the claim: Laptop A is the better choice. Find the reason: its battery lasted 11 hours, longer than Laptop B\'s 8.',
            'Cut every filler word: really, very, basically, definitely, I think.',
            'Keep the tag: (Lab, 2024).',
          ],
          solution: 'Laptop A is the better choice for me because its battery lasted 11 hours in testing, against 8 hours for Laptop B (Lab, 2024).',
          review: 'A strong revision keeps the claim (Laptop A is the better choice), the number (11 hours, against 8 for Laptop B) and the citation (Lab, 2024), in under 40 words, with all the filler removed.',
          after: 'Less than half the words, none of the meaning lost. That is what revising feels like.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should revise from the big problems down to the small ones, and not the other way round.',
          look: ['argument', 'paragraph', 'sentence', 'typo', 'waste', 'first'],
          model: 'If I polish sentences first and then cut or rebuild a paragraph, the polish is wasted. Fixing the argument first, then paragraphs, then sentences, and typos last means each pass is done once.',
        },
      },
      { say: 'Next, the last sitting: finishing, showing your work to someone, and putting it where it counts.' },
    ],
    recap: [
      'The draft is the whole argument in two pages: bottom line, reasons with evidence, objection and answer, next step, sources.',
      'Test it on a reader: what is my recommendation, and what would make you doubt it?',
      'Revise from the big problems down: argument, paragraphs, sentences, citations, typos. Read aloud.',
      'Cut filler, keep every number and its source, and disclose any interest you have in the outcome.',
    ],
    words: [
      { term: 'draft', means: 'A first full version, written to be improved.' },
      { term: 'cold read', means: 'Having someone read your work without any explanation from you.' },
      { term: 'revision', means: 'Rebuilding a draft to be clearer and stronger, not only fixing typos.' },
      { term: 'filler', means: 'Words that add length but no meaning, like "really" or "in my opinion".' },
      { term: 'disclosure', means: 'Telling the reader about any interest you have in the outcome.' },
    ],
    homework: {
      deed: 'Project step 3: draft the recommendation and test it on a reader',
      how: lines(
        '1. Using your evidence table as the outline, write a rough draft of 600 to 800 words: bottom line, two or three reasons with evidence and a so what, the strongest objection and your answer, a next step.',
        '2. Put tags in as you write, and list the sources in your chosen style at the end.',
        '3. Ask one person to read it cold. Ask: what is my recommendation? What would make you doubt it? Write down what they say.',
        '4. Run the checklist from today and fix every item.',
        '5. Revise big to small, read it aloud, and cut ten percent.',
        '6. Add a one-line disclosure if anyone you know gains from the choice. Save the new draft beside the old.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng201-17',
    title: 'Your Project: Finish, Show and Use It',
    minutes: 14,
    goals: [
      'Finish the page so it looks and reads as professional',
      'Describe the project on a résumé and in a portfolio, truthfully',
      'Tell its story in thirty seconds, and know what to learn next',
    ],
    steps: [
      {
        say: 'Welcome back. The last sitting. You have a tested draft. Now you finish it, show it, and learn how to talk about it.',
        board: {
          title: 'ENG 201 · Lesson 17: Finish, Show and Use It',
          lines: [
            'The finishing pass',
            'Showing it, and acting on it',
            'On a résumé and in a portfolio',
            'The 30-second story, and what to learn next',
          ],
        },
      },
      {
        say: 'Finishing is a short list, and skipping it is how good work looks careless.',
        board: {
          title: 'The finishing pass',
          lines: [
            'A title, your name and the date',
            'One citation style from top to bottom',
            'The source list in order, with a hanging indent',
            'Read it aloud once for typos, then save it as a PDF',
            'A plain file name: Lastname-Recommendation.pdf',
          ],
        },
      },
      { say: 'A PDF holds its layout on any screen. Check it on your phone before you send it, because that is where it will often be read.' },
      { say: 'Then show it to someone it could help: family, a friend making the same choice, an advisor. Add a short cover note and ask for one honest comment.' },
      { say: 'And use it. The point was the decision. Make it, and write a line on what happened. If the choice is large, talk with a professional first.' },
      {
        say: 'Now naming the project. A résumé bullet has a pattern: a strong verb, what you did, how much, and the result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + how much or how + result',
            'Researched and compared 3 options on 5 criteria,',
            'citing 6 sources in APA; the findings informed a purchase.',
            'Only claim what is true, in numbers you can show',
            'Avoid "responsible for" and "helped with"',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest, if it is true?',
          replies: [
            'Responsible for research about laptops.',
            'Compared three laptops on five criteria, using six sources, in a cited report.',
            'Helped with a school thing.',
          ],
          right: 1,
          why: 'It starts with a verb, says what was done, uses numbers and names the product of the work. The others are vague and could describe anything.',
        },
      },
      {
        say: 'For a portfolio, put the PDF with a two-sentence description: the question, what you did, and what you learned. Clean it first.',
        board: {
          title: 'A portfolio entry',
          lines: [
            'The PDF, plus two sentences of description',
            'Remove private details: your address, account numbers',
            'Remove names of people who did not agree to appear',
            'Keep the sources: they show you did the work',
            'A good writing sample is short and recent',
          ],
        },
      },
      {
        check: {
          ask: 'Your recommendation mentions where you live and a friend\'s full name. Before putting it in a public portfolio, you should:',
          replies: [
            'Leave both in; honesty is best',
            'Remove or generalize the address and ask or drop the friend\'s name',
            'Post it and hope nobody minds',
            'Delete the whole project',
          ],
          right: 1,
          why: 'A portfolio is public. Private details and other people\'s names do not belong there without their permission, and the project is still worth keeping.',
        },
      },
      { say: 'In an interview, someone may say: tell me about a time you used research. You will have a story already, if you use this simple shape.' },
      { say: 'Interviewers like it because it shows how you work, not only what you know. A real project with real sources beats a claim of being a good researcher.' },
      {
        say: 'Four parts, about thirty seconds. Practice it aloud, because writing it and saying it are different skills.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: the choice, in one sentence',
            'What I did: the sources, the table, the test on a reader',
            'Result: what I recommended, and what happened',
            'What I would do differently next time',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the Résumé Bullet',
          kind: 'write',
          prompt: para(
            'Write one résumé bullet, 15 to 40 words, for a project like this one. Start with a strong verb, use at least two numbers (digits or number words), and name a result.',
            'In real life, write only what is true of your own project.',
          ),
          starter: 'Responsible for a project about laptops.',
          tests: [
            { name: 'starts with a strong verb', uses: '^\\s*(Researched|Compared|Wrote|Analyzed|Evaluated|Reviewed|Drafted|Produced|Built|Developed|Synthesized|Investigated|Created)\\b' },
            { name: 'uses at least two numbers', count: '\\b(\\d+|two|three|four|five|six|seven|eight|nine|ten)\\b', min: 2, flags: 'i' },
            { name: 'avoids "responsible for" and "helped with"', lacks: '\\b(responsible for|helped with|worked on)\\b', flags: 'i' },
            { name: 'between 15 and 40 words', words: [15, 40] },
          ],
          hints: [
            'Begin with a verb: Compared, Researched, Evaluated, Wrote.',
            'Add the amounts: how many options, criteria and sources, and how long the page was.',
            'End with the result: what the recommendation was used for.',
          ],
          solution: 'Compared three laptops on five criteria using six sources, then wrote a two-page, APA-cited recommendation that a family member used to make a purchase.',
          review: 'A strong bullet begins with a verb, says what was compared and how (three options, five criteria, six sources), names the product (a two-page, cited recommendation) and a result, in under 40 words, with no weak openers.',
          after: 'Verb, numbers, result. It is the same pattern for any bullet you will ever write.',
        },
      },
      {
        code: {
          title: 'Say It in 30 Seconds',
          kind: 'write',
          prompt: para(
            'Write what you would say in an interview, in 60 to 100 words, in first person. Give the situation, what you did, the result, and one thing you would do differently.',
            'Use the laptop project as your example or your own real project.',
          ),
          starter: 'I did a project.',
          tests: [
            { name: 'between 60 and 100 words', words: [60, 100] },
            { name: 'in first person', count: '\\b(I|my|me)\\b', min: 3 },
            { name: 'says what you did (compared, researched, built a table, tested)', uses: '\\b(compar\\w*|research\\w*|table|sources|survey\\w*|interview\\w*|tested|read)\\b', flags: 'i' },
            { name: 'names something to change next time', uses: '\\b(next time|would change|would do differently|would start|would add|learned|differently)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the situation: I needed to choose a laptop for college within a $700 budget.',
            'Say what you did: compared three options against five criteria, using six sources, and had a friend read my draft.',
            'End with the result and one change: I recommended Laptop A. Next time I would look for repair data sooner.',
          ],
          solution: 'I needed to choose a laptop for college within a $700 budget, and I did not want to rely on ads. I compared three laptops against five criteria, using six sources, including an independent lab test and the maker\'s spec sheets. I built an evidence table, wrote a two-page recommendation and asked a friend to find its weak points. I recommended Laptop A, and my family used the page to buy it. Next time I would look for repair data sooner.',
          review: 'A strong answer is in first person and follows the four parts: the situation, what the writer did (sources, a table, a reader test), the result, and one thing the writer would do differently. It stays within 30 seconds spoken.',
          after: 'That is a real answer to a very common interview question. Practice it aloud until it sounds like you.',
        },
      },
      {
        say: 'What next? ENG 202, Writing for Work, turns this into emails, reports and requests. ENG 301, Rhetoric and Persuasion, studies how audiences are moved.',
        board: {
          title: 'What next',
          lines: [
            'ENG 202: Writing for Work',
            'ENG 301: Rhetoric & Persuasion',
            'Your library: ask a librarian about research guides',
            'A spreadsheet course: tables and simple statistics',
            'Repeat: question, sources, notes, draft, test, tell',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how you would describe your project to an employer, and what you would leave out of a public portfolio.',
          look: ['question', 'sources', 'result', 'learned', 'private', 'remove'],
          model: 'I would say what the choice was, how I researched it with several sources and a table, what I recommended and what happened, and what I would do differently. I would leave out my address, account details and anyone\'s name without permission.',
        },
      },
      { say: 'That is ENG 201: find it, judge it, use it honestly, cite it, argue it, check it, show it. Every choice you make from now on can use that.' },
    ],
    recap: [
      'Finish with a title, one citation style, a sorted list and a PDF checked on your phone.',
      'Show it to someone it could help, and use it for the decision. Large decisions need a professional too.',
      'A résumé bullet is a verb, what you did, numbers and a result. Claim only what is true.',
      'Clean a portfolio entry of private details, and practice the 30-second story: situation, action, result, what you would change.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your best finished work, shown to employers or schools.' },
      { term: 'writing sample', means: 'A short piece of your writing used to show what you can do.' },
      { term: 'résumé bullet', means: 'One line describing something you did, starting with a verb and giving results.' },
      { term: 'cover note', means: 'A short message sent with a piece of work, saying what it is and what you want.' },
      { term: 'story answer', means: 'A short, structured spoken account of what you did, for an interview.' },
    ],
    homework: {
      deed: 'Project step 4: finish the PDF, show it, and write my résumé line',
      how: lines(
        '1. Do the finishing pass: title, name, date, one citation style, the source list in order with a hanging indent. Read it aloud and save it as a PDF.',
        '2. Open the PDF on your phone to check it.',
        '3. Send it with a three-sentence cover note to one person it could help, and ask for one honest comment.',
        '4. Use it: make the decision, or take the next step, and write one line about what happened.',
        '5. Write a true résumé bullet, and two sentences describing the project for a portfolio, with private details removed.',
        '6. Say the 30-second story aloud twice. Record yourself once if you can.',
      ),
    },
  },
];

// The final test: twenty questions of its own, never asked by a lesson's check (the first ten on unit 1, the rest on units 2–4).
export const EXAM = [
  {
    "ask": "Which search would best narrow results on turning empty offices into housing?",
    "replies": [
      "office OR housing OR city",
      "\"office conversion\" AND housing AND downtown",
      "offices",
      "the best thing to do about empty offices"
    ],
    "right": 1,
    "why": "Quotation marks keep a phrase together and AND requires every term, so the results narrow. OR widens a search."
  },
  {
    "ask": "Which is a secondary source on a 1919 strike?",
    "replies": [
      "A worker's diary from 1919",
      "A newspaper photo taken at the strike",
      "The union's 1919 meeting minutes",
      "A historian's 2015 book about the strike"
    ],
    "right": 3,
    "why": "Primary sources are firsthand records from the time. A later historian's book analyzes them, which makes it secondary."
  },
  {
    "ask": "What does it mean that a journal article was peer reviewed?",
    "replies": [
      "Other experts checked it before it was published",
      "The author's friends read and liked it",
      "Readers rated it online after it appeared",
      "It contains no bias of any kind"
    ],
    "right": 0,
    "why": "Peer review means experts in the field checked the work before publication. It raises trust but does not make a source perfect."
  },
  {
    "ask": "When does the lesson say a direct quote is the best choice?",
    "replies": [
      "When you need one number from a long report",
      "Whenever a source is hard to understand",
      "When the exact wording itself matters",
      "When you want to fill out a paragraph"
    ],
    "right": 2,
    "why": "Quote when the wording matters. Paraphrase for detail, and summarize for the big idea."
  },
  {
    "ask": "Which of these is plagiarism?",
    "replies": [
      "Quoting a sentence and citing it",
      "Summarizing a study and citing it",
      "Using a writer's idea in your own words with no credit",
      "Saying water freezes at 32°F without a source"
    ],
    "right": 2,
    "why": "Plagiarism covers ideas, not only words. Common knowledge, like the freezing point of water, needs no citation."
  },
  {
    "ask": "In an APA reference list, how is a journal article's title written?",
    "replies": [
      "In sentence case: only the first word and proper nouns capitalized",
      "In title case: every major word capitalized",
      "In all capital letters",
      "In quotation marks, with title case"
    ],
    "right": 0,
    "why": "APA uses sentence case for article titles. MLA uses title case and puts the title in quotation marks."
  },
  {
    "ask": "What is a hanging indent in a Works Cited or References list?",
    "replies": [
      "Every line indented the same amount",
      "The first line indented and the rest flush left",
      "The whole list centered on the page",
      "The first line flush left and later lines indented"
    ],
    "right": 3,
    "why": "Both MLA and APA use a hanging indent, so the first word of each entry, usually the author, stands out."
  },
  {
    "ask": "In an argument, what is the warrant?",
    "replies": [
      "The date the source was published",
      "The explanation of why the evidence proves the claim",
      "The strongest objection to the claim",
      "The list of works cited"
    ],
    "right": 1,
    "why": "Evidence does not explain itself. The warrant is the link that says how the evidence supports the claim."
  },
  {
    "ask": "Which claim is qualified to fit limited evidence?",
    "replies": [
      "In some mid-size cities, office conversions have added housing.",
      "Office conversions solve every housing problem.",
      "Office conversions never work anywhere.",
      "Every downtown will recover through conversions."
    ],
    "right": 0,
    "why": "'In some mid-size cities' limits the claim to what the evidence shows. A qualified claim is more believable."
  },
  {
    "ask": "What is a straw man in an argument?",
    "replies": [
      "The strongest version of the other side",
      "A fair concession to the critics",
      "A weak version of the other side, set up to knock down",
      "A statistic that has no source"
    ],
    "right": 2,
    "why": "A straw man answers an argument nobody made. A strong rebuttal faces the best objection, stated fairly."
  },
  {
    "ask": "Which three questions does the lesson use to screen a source in about a minute?",
    "replies": [
      "How long is it, how old, and how popular?",
      "Is it free, short and recent?",
      "Does it agree with me, and is it well designed?",
      "Who made it, how do they know, and what do they gain?"
    ],
    "right": 3,
    "why": "Who made it, how they know and what they gain tell you quickly whether a source deserves a closer read."
  },
  {
    "ask": "In a quotation, what do square brackets show?",
    "replies": [
      "Words the writer cut out",
      "Words you added or changed for clarity",
      "A quote inside a quote",
      "The page number"
    ],
    "right": 1,
    "why": "Brackets mark your own additions. An ellipsis marks cut words. Neither may change what the author meant."
  },
  {
    "ask": "Why must you open and read every source an AI tool suggests?",
    "replies": [
      "AI tools only suggest old sources",
      "Opened sources load faster the next time",
      "Tool-made references can be invented",
      "Instructors always ask for a screenshot"
    ],
    "right": 2,
    "why": "A reference from a tool may not exist. Cite only sources you have found, opened and read."
  },
  {
    "ask": "A rate rose from 10% to 15%. Which statement is accurate?",
    "replies": [
      "It rose 5 percentage points, a 50% increase.",
      "It rose 5%, a 5-point increase.",
      "It rose 15 percentage points.",
      "It rose 50 percentage points."
    ],
    "right": 0,
    "why": "The gap is 5 percentage points. As a percent change, 5 is half of 10, so the rate rose 50%."
  },
  {
    "ask": "'If we allow one food truck downtown, soon the streets will be nothing but trucks.' Which flaw is this?",
    "replies": [
      "False dilemma",
      "Slippery slope",
      "Appeal to authority",
      "Hasty generalization"
    ],
    "right": 1,
    "why": "A slippery slope claims one small step must lead to an extreme without showing why."
  },
  {
    "ask": "In a briefing memo, how should you present a figure you only estimated?",
    "replies": [
      "State it as a fact to sound confident",
      "Leave it out of the memo entirely",
      "Round it up so it looks stronger",
      "Label it an estimate and give a range"
    ],
    "right": 3,
    "why": "Say what you know, what you estimate and what you do not know. A labeled range is honest and still useful."
  },
  {
    "ask": "Which survey question is leading?",
    "replies": [
      "Don't you agree our new menu is better?",
      "How often do you visit in a month?",
      "Which day do you usually shop?",
      "How far do you travel to get here?"
    ],
    "right": 0,
    "why": "It pushes the person toward 'yes.' A fair question uses neutral words and asks one thing at a time."
  },
  {
    "ask": "In the SIFT method, what does the T stand for?",
    "replies": [
      "Test the website's design",
      "Tell a friend about the claim",
      "Trace the claim to its origin",
      "Type it into a search engine"
    ],
    "right": 2,
    "why": "SIFT is stop, investigate the source, find better coverage, and trace claims, quotes and media back to where they began."
  },
  {
    "ask": "How should a thirty-second pitch for a proposal end?",
    "replies": [
      "With a summary of the research",
      "With a thank-you and nothing more",
      "With a list of the sources used",
      "With a specific amount and a date"
    ],
    "right": 3,
    "why": "The pitch ends with the ask: how much you need and by when, so the decider knows exactly what to say yes to."
  },
  {
    "ask": "You weight price at 3 and battery life at 1. Laptop A scores 4 on price and 2 on battery life. What is its weighted total?",
    "replies": [
      "6",
      "14",
      "10",
      "24"
    ],
    "right": 1,
    "why": "Multiply each score by its weight and add: 4 × 3 + 2 × 1 = 12 + 2 = 14."
  }
];
