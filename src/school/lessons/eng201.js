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
];
