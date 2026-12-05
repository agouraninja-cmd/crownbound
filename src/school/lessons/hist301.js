// HIST 301 — Historical Methods. Professor Dov Pakulski, the Archive Room (the
// Atheneum). Primary and secondary sources; finding evidence in archives and
// databases; reading a source for bias, context and purpose; citing, footnotes
// and plagiarism. Its stations: 0 the demonstration table (a database search
// narrowed step by step, a paragraph marked for its notes), 1 the source cases
// (the ledger, the census page, a private letter — the letter and ledger of the
// cases are invented for the room, as the lessons say). The research project
// that uses these skills is HIST 302; the stories are HIST 101–203.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hist301-1',
    title: 'Primary and secondary sources',
    minutes: 12,
    goals: [
      'Tell a primary source from a secondary one',
      'See that a source’s kind depends on your question',
      'Say why “primary” does not mean “true”',
    ],
    steps: [
      {
        say: 'Welcome to Historical Methods. Earlier classes told you what happened. This one shows how anyone knows. Reporters and lawyers use the same skills.',
        board: {
          title: 'HIST 301 · Lesson 1: Primary and secondary sources',
          lines: [
            'Primary: made at the time, or by someone who was there',
            'Secondary: made later, by someone interpreting',
            'The kind depends on your question',
            'Primary does not mean true',
          ],
        },
      },
      { say: 'Look at the cases beside me: a ship’s ledger, a census page, a private letter. Each was made by a person at the time, for their own reasons.' },
      {
        say: 'That is what makes them primary sources. They are the evidence itself: raw material from the period you study, not someone’s account of it afterward.',
        board: {
          title: 'Primary sources',
          lines: [
            'Letters, diaries, speeches, laws, court records',
            'Photographs, maps, receipts, ledgers, census pages',
            'Newspaper articles written as events unfolded',
            'Memoirs and interviews (the person remembers)',
          ],
        },
      },
      { say: 'A secondary source comes later and interprets. Its author usually was not there. They read the primary sources and built an argument from them.' },
      {
        say: 'Textbooks, biographies and journal articles are secondary. So is a documentary. Historians read them to learn what other scholars have argued.',
        board: {
          title: 'Secondary sources',
          lines: [
            'Books and journal articles by historians',
            'Biographies, textbooks, documentaries',
            'They interpret; they do not create the evidence',
            'Tertiary: encyclopedias and guides, a place to start',
          ],
        },
      },
      {
        check: {
          ask: 'A nurse’s diary from 1863 and a 2010 book about Civil War nurses. Which is the primary source?',
          replies: [
            'The 2010 book, because it is better researched',
            'The diary, because the nurse wrote it at the time',
            'Both are primary because both are about nurses',
          ],
          right: 1,
          why: 'Primary means made by someone living through the events. The 2010 book is a modern author’s interpretation, however careful. Good research makes a book good, not primary.',
        },
      },
      { say: 'Here is the part that surprises people. One document can be primary or secondary. It depends on what you are asking.' },
      {
        say: 'A 1925 textbook on the Civil War is secondary for the war itself. For the question “what were children taught in 1925?” it is primary.',
        board: {
          title: 'The question decides',
          lines: [
            'Source: a 1925 school textbook on the Civil War',
            'Question: what happened in the war? Secondary',
            'Question: what did 1925 schools teach? Primary',
            'Ask first: evidence of what, exactly?',
          ],
        },
      },
      {
        check: {
          ask: 'You study how a town talked about a strike. You find a newspaper editorial written the same week. For your question, it is…',
          replies: [
            'Secondary, because newspapers only report',
            'Tertiary, because it is printed',
            'Primary: it shows how people talked about it then',
          ],
          right: 2,
          why: 'Your question is about the talk, and the editorial is the talk. Even if its facts were wrong, it is first-hand evidence of what some people said and wanted others to believe.',
        },
      },
      { say: 'Now a warning. Primary does not mean true. A diary can be wrong, a letter can lie, and a memoir written decades later can drift.' },
      { say: 'Secondary does not mean wrong either. A good one sees patterns no single witness could. You need both kinds, for different jobs.' },
      { say: 'Let us practice. Four items from one river town are laid out. You will sort them the way a historian does.' },
      {
        lab: {
          title: 'Sorting the source cases',
          at: 1,
          intro: 'Come over to the source cases. Pilar has laid out four items from one made-up river town. Sort them the way a historian would.',
          steps: [
            {
              do: 'Open the ship’s ledger',
              see: 'A clerk’s tidy columns: barrels of flour, dates, prices. It was a business record. Nobody wrote it to tell a story, which is part of why it is so useful.',
            },
            {
              do: 'Look at the census page',
              ask: 'The census page lists the households on one street, written by a census taker at the door. What is it?',
              replies: ['A primary source', 'A secondary source', 'A tertiary source'],
              right: 0,
              why: 'It was made at the time by an official who visited the homes. It is a government record, and one of the most used primary sources there is.',
            },
            {
              do: 'Read the private letter',
              see: 'A young woman writes to her sister about the move to town: rents, a new job, a neighbor who gossips. She never expected a stranger to read it, so she is frank.',
            },
            {
              do: 'Check the modern history of the town',
              ask: 'A 2005 history of the town draws on the ledger and the letter. Where does it sit?',
              replies: [
                'Primary, since it quotes primary sources',
                'Secondary: it interprets evidence later',
                'Neither, since it is a book',
              ],
              right: 1,
              why: 'Quoting a primary source does not make a book primary. The author came later and built an argument from the evidence. That is the mark of a secondary source.',
            },
          ],
          record: 'In your own words: how would you decide whether any document is primary or secondary?',
          after: 'Good sorting. You will do this in your head with every document you ever read.',
        },
      },
      {
        solve: {
          title: 'When records open',
          prompt: 'The 1940 U.S. census opened to the public in 2012. Using the same 72-year rule, in what year will the 1960 census open?',
          answer: 2032,
          tolerance: 0,
          hints: [
            'Check the rule: 1940 + 72 = 2012.',
            'Add 72 years to 1960.',
          ],
          solution: '1940 + 72 = 2012, so the rule holds. 1960 + 72 = 2032. Names stay sealed for privacy until then.',
          after: 'Records have their own calendar. Plan a project around it.',
        },
      },
      {
        note: {
          prompt: 'Pick a topic you care about. List one primary and one secondary source you could use, and say why each is which.',
          example: 'Topic: the 1918 flu. Primary: a nurse’s letter home. Secondary: a historian’s book on the pandemic.',
        },
      },
      { pause: PAUSE },
      { say: 'Why sort at all? Each kind does a different job. Primary sources are the evidence. Secondary sources show what scholars have already argued.' },
      { say: 'Next time we go hunting in real archives and databases. For now, keep one habit: ask what kind of source it is before you ask what it says.' },
    ],
    recap: [
      'Primary sources come from the time you study; secondary sources interpret them later.',
      'A source’s kind depends on the question you ask of it.',
      'Primary does not mean true, and secondary does not mean wrong.',
      'Strong research uses both, for different jobs.',
    ],
    words: [
      { term: 'primary source', means: 'Evidence from the time you study, or from someone who lived it' },
      { term: 'secondary source', means: 'A later interpretation built from evidence' },
      { term: 'tertiary source', means: 'A guide or summary of secondary sources, such as an encyclopedia' },
      { term: 'evidence', means: 'Material a historian reasons from, such as a letter or a ledger' },
      { term: 'interpretation', means: 'A historian’s argument about what the evidence means' },
    ],
    homework: {
      deed: 'Sort five documents into primary and secondary',
      how: 'Pick five things you can find at home or online: a letter, a news story from last week, a history book, a receipt, a photo. For each, write one line: primary or secondary, and for what question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hist301-2',
    title: 'Finding evidence in archives and databases',
    minutes: 13,
    goals: [
      'Search a database with smart keywords and limits',
      'Read how an archive is organized, down to box and folder',
      'Follow footnotes and ask a librarian to find more',
    ],
    steps: [
      {
        say: 'Last time we sorted sources. Today we find them. Most good evidence is not on page one of a search engine. You have to know where it lives.',
        board: {
          title: 'HIST 301 · Lesson 2: Finding evidence',
          lines: [
            'Archives: papers kept by collection, box and folder',
            'Databases: digitized newspapers, books, records',
            'Search smart: keywords, limits, spelling variants',
            'Follow the footnotes; ask the librarian',
          ],
        },
      },
      { say: 'Start with archives. An archive is a place that keeps original records, often papers from one person, family, business or government office.' },
      {
        say: 'Archivists keep a collection in the order its creator left it. That order is evidence too: what sat next to what shows how someone thought.',
        board: {
          title: 'How an archive is organized',
          lines: [
            'Repository: the archive itself',
            'Collection: one person’s or office’s papers',
            'Series: a group inside it (letters, ledgers, photos)',
            'Box, then folder, then item',
          ],
        },
      },
      { say: 'You do not browse shelves. You read the finding aid, a guide to what is in each box. Many are online, so you can plan before you visit.' },
      { say: 'A finding aid might say “Box 7, Folder 3: letters, 1848 to 1851.” That is an address. When you cite a letter, you give the collection, box and folder.' },
      {
        check: {
          ask: 'A finding aid says “Series 2: Letters. Box 4, Folder 12.” What does this tell you?',
          replies: [
            'The letters are in Series 2, in Box 4, inside Folder 12',
            'The collection has twelve boxes in total',
            'There are exactly twelve letters in Box 4',
          ],
          right: 0,
          why: 'It is an address: the series, then the box, then the folder inside it. It says nothing about how many letters or boxes there are. You still have to open the folder and read.',
        },
      },
      { say: 'Many archives have rules. Often you use pencil, not pen, and you may photograph pages if allowed. Check the rules and request boxes ahead.' },
      {
        say: 'Now databases. The Library of Congress and the National Archives put records online. Chronicling America has U.S. newspapers from the 1700s to 1963.',
        board: {
          title: 'Places to look (U.S.)',
          lines: [
            'National Archives catalog: catalog.archives.gov',
            'Library of Congress: loc.gov, Chronicling America',
            'HathiTrust: digitized books, many free to read',
            'JSTOR, Google Scholar: scholars’ articles',
          ],
        },
      },
      { say: 'Digitized does not mean everything. Most archives hold far more than is scanned. If a search finds nothing, that is not proof there is nothing.' },
      {
        say: 'Search with care. Quote a phrase. Use AND to need two words, OR for variants, NOT to leave one out. Add limits. Sites differ; check the help.',
        board: {
          title: 'Search tools',
          lines: [
            '"coal strike": the exact phrase',
            'strike AND miners: both words',
            'strike OR walkout: either word',
            'Limits: dates, place, newspaper title',
          ],
        },
      },
      { say: 'Scanned old print is read by software, and it makes errors. Old spellings differ too. Try variants, and the word as a machine might misread it.' },
      {
        lab: {
          title: 'Narrowing a newspaper search',
          at: 0,
          intro: 'Come to the demonstration table. We search a newspaper database for one town’s reaction to a railroad strike. The numbers are invented.',
          steps: [
            {
              do: 'Search the single word: strike',
              see: 'The database returns 12,000 results across many years and states. Way too many. A search this broad is a sign you have not yet asked a question.',
            },
            {
              do: 'Choose the best way to narrow',
              ask: 'You study one town in 1877. Which change helps most?',
              replies: [
                'Add the words “the” and “and”',
                'Limit to 1877 and that state, and add “railroad”',
                'Search a longer list of unrelated words',
              ],
              right: 1,
              why: 'Date, place and a second topic word all cut the pile toward your question. Filler words like “the” match nearly every page and narrow nothing.',
            },
            {
              do: 'Check the scanned text',
              see: 'The headline reads “RAILROAD STRIKE” on the page, but the text search misses it. The scan read it as “RAILKOAD STRIKE.” Searching a variant spelling found it.',
            },
            {
              do: 'Open one hit and read the full page',
              ask: 'The article is on the front page of a Tuesday paper. What should you note down first?',
              replies: [
                'Only the quote you like best',
                'The newspaper, date, page and column',
                'Nothing, you can find it again',
              ],
              right: 1,
              why: 'You need the paper, date, page and any link so you and your readers can find the exact article again. Write the citation down at the moment you find it.',
            },
          ],
          record: 'In your own words: what are two ways to make a search more precise?',
          after: 'That is the whole craft: begin wide, narrow with a reason, and record as you go.',
        },
      },
      {
        solve: {
          title: 'How many results remain?',
          prompt: 'A search gives 12,000 results (an invented number). Limiting to one year keeps 1/4 of them. Adding a state keeps 1/5 of what is left. How many results remain?',
          answer: 600,
          hints: [
            'Do the first limit: one quarter of 12,000.',
            '12,000 ÷ 4 = 3,000. Now take one fifth of 3,000.',
          ],
          solution: '12,000 ÷ 4 = 3,000 after the year limit. 3,000 ÷ 5 = 600 after the state limit. Six hundred is a pile you can actually skim.',
          after: 'Each limit multiplies the pile down. That is why limits are so strong.',
        },
      },
      { say: 'One more trick, and it is the oldest. Read the footnotes and bibliography of a good book. They are a map to the sources the author used.' },
      {
        check: {
          ask: 'You search a scanned-newspaper site for 1870 and find nothing about a small town. What is the fair conclusion?',
          replies: [
            'No newspaper ever mentioned it',
            'Nothing digitized matched; print copies or archives may still hold it',
            'The town did not exist yet',
          ],
          right: 1,
          why: 'Digitized collections hold only part of what survives, and scans can be misread. An empty result sends you to other searches, archives and a librarian, not to a conclusion.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would find sources for a topic you know little about. Name three places or methods.',
          look: ['catalog', 'footnote', 'database', 'librarian', 'finding aid', 'bibliography'],
          model: 'Start with a recent book or article on the topic and read its footnotes and bibliography. Search library and archive databases with limits for date and place, and read finding aids for collections. Then ask a librarian or archivist what else exists.',
        },
      },
      { pause: PAUSE },
      { say: 'Last tip: archivists and reference librarians love questions. Tell them your question and they will point you to boxes you would never have found.' },
    ],
    recap: [
      'An archive is organized by collection, series, box and folder; the finding aid is the map.',
      'Digitized databases are large but incomplete, and scanned text has errors.',
      'Narrow a search with quotes, AND / OR / NOT, and date and place limits.',
      'Footnotes and librarians are two of the best search tools you have.',
    ],
    words: [
      { term: 'archive', means: 'A place that keeps original records and papers' },
      { term: 'finding aid', means: 'A guide listing what a collection holds, by box and folder' },
      { term: 'collection', means: 'The papers of one person, family or office, kept together' },
      { term: 'Boolean search', means: 'Using AND, OR and NOT to shape what a search finds' },
      { term: 'OCR', means: 'Optical character recognition: software that turns a scan into text; it errs on old print' },
    ],
    homework: {
      deed: 'Find one primary source in a free online archive',
      how: 'Go to Chronicling America (on loc.gov) or the National Archives catalog. Search a topic with a date limit, open one hit, and write down its title, date, page and link.',
      link: 'https://www.loc.gov/collections/chronicling-america/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hist301-3',
    title: 'Reading a source: bias, context and purpose',
    minutes: 13,
    goals: [
      'Ask who made a source, when, for whom and why',
      'Use a biased source honestly instead of throwing it out',
      'Corroborate a claim with a second, independent source',
    ],
    steps: [
      {
        say: 'You have found a source. Now the real work begins. A historian never asks only “what does it say?” She asks who said it, and why.',
        board: {
          title: 'HIST 301 · Lesson 3: Reading a source',
          lines: [
            'Sourcing: who made it, when, for whom, why?',
            'Context: what was going on around it?',
            'Corroboration: what do other sources say?',
            'Bias is something to read, not a reason to quit',
          ],
        },
      },
      { say: 'Historians who teach reading use three habits: sourcing, contextualizing and corroborating. Watch how each changes what a page tells you.' },
      {
        say: 'Sourcing means you look at the author before the words. Who wrote it? When? Were they there? Whom was it written for? What did they want?',
        board: {
          title: 'Sourcing questions',
          lines: [
            'Author: who, and what position did they hold?',
            'Date: how soon after the events?',
            'Audience: whom was it written for?',
            'Purpose: what did they want to happen?',
          ],
        },
      },
      { say: 'Take Julius Caesar’s account of his Gallic wars. He wrote of himself in the third person, for readers in Rome. It also served his reputation.' },
      { say: 'Does that make it worthless? No. It is poor proof that every claim is true. But it is excellent evidence of how Caesar wanted Romans to see him.' },
      {
        check: {
          ask: 'A general writes a memoir praising his own campaign. How should a historian treat it?',
          replies: [
            'Throw it out, since he is biased',
            'Accept every claim, since he was there',
            'Use it, but check its claims and read it as self-presentation',
          ],
          right: 2,
          why: 'He was an eyewitness, so he knows things others do not. He also has reasons to look good. Use him for what he reveals, and check his claims against other evidence.',
        },
      },
      {
        say: 'Bias is a point of view, and everyone has one. The question is not “is it biased?” but “how, and what does that bias let me learn?”',
        board: {
          title: 'Using a biased source',
          lines: [
            'Everyone writes from somewhere',
            'Ask which way it leans and why',
            'Read for what the author wants you to believe',
            'Also read for what it gives away by accident',
          ],
        },
      },
      { say: 'That last line matters. A letter about the price of eggs was not trying to describe daily life, but it does. Unintended evidence is often honest.' },
      { say: 'Sourcing is the first habit. You judge a document by its maker before you judge it by its words.' },
      { say: 'Context is the second habit. Where and when was this made? A wartime letter may be read by censors. An election pamphlet is selling something.' },
      {
        say: 'Corroboration is the third habit: compare. One source is a claim. Two independent sources that agree are a pattern. A gap between them is a lead.',
        board: {
          title: 'Corroboration',
          lines: [
            'One source: a claim',
            'Independent sources that agree: stronger',
            'Sources that disagree: ask why',
            'Different makers, different purposes: best',
          ],
        },
      },
      { say: 'Let us try all three on a pair of documents from the cases. The letter and ledger are invented, but the method is real.' },
      {
        lab: {
          title: 'The letter against the ledger',
          at: 1,
          intro: 'Come over to the source cases. Pilar has set out another made-up letter and more pages of the ship’s ledger. We will read them together.',
          steps: [
            {
              do: 'Read the letter’s claim',
              see: 'In 1849 a woman writes to her mother: “Do not worry. The voyage was easy and the food was good.” She is on a crowded ship bound for the goldfields.',
            },
            {
              do: 'Ask why she wrote it that way',
              ask: 'What purpose best explains the cheerful claim to her mother?',
              replies: [
                'She wants to reassure her family and spare them worry',
                'She is writing a report for historians',
                'She is selling the voyage to strangers',
              ],
              right: 0,
              why: 'Her audience is her mother, and her purpose is comfort. That does not mean she is lying about everything, but it does mean we should not rely on this one letter alone about hardship.',
            },
            {
              do: 'Open the ship’s ledger',
              see: 'The ship’s ledger, kept by the purchasing clerk, lists large orders of medicine, fresh water barrels bought twice, and a note: “four passengers lost on passage.”',
            },
            {
              do: 'Compare the two',
              ask: 'What does corroboration suggest about the voyage?',
              replies: [
                'The letter was entirely true',
                'It was probably harder than the letter said',
                'Nothing, since two sources cannot be compared',
              ],
              right: 1,
              why: 'The ledger was made for business, not for her mother, and it points to illness. Independent sources that disagree show where to look harder, not which to trust blindly.',
            },
            {
              do: 'Note what the letter gives away',
              see: 'She mentions that eggs cost a dollar each at port. She meant it as a complaint, but it tells us about prices and shortages in a port town at the time.',
            },
          ],
          record: 'In your own words: what did the ledger show that the letter did not?',
          after: 'One source gave comfort. The other gave numbers. Together they told you more than either alone.',
        },
      },
      {
        check: {
          ask: 'Two newspapers report a rally. One says 5,000 came, the other 500. Which move is best?',
          replies: [
            'Average them and use 2,750',
            'Trust the larger number as more exciting',
            'Find who each paper backed and look for a third, independent count',
          ],
          right: 2,
          why: 'Disagreement is a clue. Check each paper’s politics and look for something independent, like a police estimate or photographs. Averaging hides the disagreement instead of explaining it.',
        },
      },
      {
        code: {
          title: 'Analyze a poster',
          kind: 'write',
          prompt: 'Here is a made-up U.S. war poster from 1917: “Buy Liberty Bonds. Every dollar fights.” Write four to six sentences analyzing it: its purpose, its audience, and what it is good evidence of.',
          starter: 'This poster is biased.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the purpose', uses: 'purpose|persuad|convinc|encourag|urge', flags: 'i' },
            { name: 'Names the audience', uses: 'audience|public|citizens|Americans|readers', flags: 'i' },
            { name: 'Says what it is evidence of', uses: 'evidence', flags: 'i' },
          ],
          hints: [
            'Ask who made it and what they wanted people to do.',
            'It was aimed at ordinary citizens during a war. Say so.',
            'Finish by saying what it is good evidence of: how the government tried to persuade people.',
          ],
          solution: 'The purpose of this poster was to persuade citizens to lend money to the government during the war. Its audience was the American public, who saw it on walls and in shops. It treats buying a bond as a way to fight. It does not prove how many people actually bought bonds. It is strong evidence of how the government tried to turn war spending into a personal duty.',
          review: 'A good answer names who made it and why, who it was meant for, and what it can and cannot show. It treats the poster’s bias as evidence of the persuasion, not as a reason to dismiss it.',
          after: 'You read the poster for what it wanted, not just what it said. That is the habit.',
        },
      },
      {
        note: {
          prompt: 'Think of a news story you saw this week. Who made it, for whom, and what did they want you to do or believe?',
          example: 'A shoe ad: a company made it for shoppers, and it wants me to buy.',
        },
      },
      { pause: PAUSE },
      { say: 'Before you quote any source, run the checklist: who, when, for whom, why, and what do other sources say? It takes a minute and saves a paper.' },
    ],
    recap: [
      'Source a document first: author, date, audience and purpose.',
      'Bias is a point of view to read, not a reason to discard a source.',
      'Check context: what was happening, and who might have been reading.',
      'Corroborate with independent sources; disagreement shows where to dig.',
    ],
    words: [
      { term: 'bias', means: 'A point of view that shapes what a source includes and leaves out' },
      { term: 'context', means: 'The time, place and events surrounding a source' },
      { term: 'corroboration', means: 'Checking a claim against other, independent evidence' },
      { term: 'purpose', means: 'What the author wanted the document to do' },
      { term: 'audience', means: 'The people the document was written for' },
    ],
    homework: {
      deed: 'Source-check a primary document in five questions',
      how: 'Pick a primary source from last week’s homework or a free archive. Answer in writing: who made it, when, for whom, why, and what other source could check it? Aim for one short paragraph.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hist301-4',
    title: 'Citing, footnotes and avoiding plagiarism',
    minutes: 13,
    goals: [
      'Write a Chicago-style footnote for a book, an article and a letter',
      'Say what plagiarism is, including close paraphrase',
      'Know when a claim needs a note and when it does not',
    ],
    steps: [
      {
        say: 'Last lesson of the unit. You found and read your sources. Now you tell readers where each came from, so they can check you. That is a citation.',
        board: {
          title: 'HIST 301 · Lesson 4: Citing and plagiarism',
          lines: [
            'A citation lets a reader find your evidence',
            'Historians use footnotes (Chicago style)',
            'Plagiarism: using others’ words or ideas as your own',
            'When in doubt, cite',
          ],
        },
      },
      { say: 'History uses footnotes. A small number sits in the text, and the full source appears at the bottom of the page. Chicago style is the standard.' },
      {
        say: 'The first note for a source is complete: author, title in italics, then (place, publisher, year), then the page. The book here is invented.',
        board: {
          title: 'First note: a book',
          lines: [
            '1. Ada Marlowe, Harvest Towns (Chicago: Prairie Press,',
            '    2010), 45.',
            'Parts: author, title (italic), (place: publisher, year),',
            '    page. Commas between, a period at the end',
          ],
        },
      },
      { say: 'The newest Chicago edition (2024) lets you leave out the place: (Prairie Press, 2010). Many teachers still want it, so we keep it here.' },
      { say: 'Later notes are shorter: last name, short title, page. Chicago prefers that to “ibid.,” though some instructors still accept it.' },
      {
        say: 'An article’s note is built the same way. The article title goes in quotation marks, the journal is italic, and the volume, issue and year follow.',
        board: {
          title: 'Other kinds of note',
          lines: [
            'Article: 1. Name, “Title,” Journal 12, no. 3 (2015): 45.',
            'Later note: 2. Marlowe, Harvest Towns, 47.',
            'Letter: Hannah Pruitt to Mary Pruitt, May 4, 1849,',
            '    box 2, folder 5, Pruitt Family Papers, [repository].',
          ],
        },
      },
      { say: 'A letter note gives who wrote to whom, the date, then where it is kept. The Pruitt letter is made up, and guides differ on order, so check yours.' },
      {
        check: {
          ask: 'You cite the same book a second time, on a later page. Which note fits Chicago style?',
          replies: [
            'Marlowe, Harvest Towns, 47.',
            'The full first note again, with page 47, every time',
            'A footnote is not needed the second time',
          ],
          right: 0,
          why: 'After the first full note, a short note with the last name, short title and page is enough. A new page still needs a new note, since the reader must find that page.',
        },
      },
      { say: 'Many papers also end with a bibliography, listing each source once, last name first: “Marlowe, Ada. Harvest Towns. Chicago: Prairie Press, 2010.”' },
      {
        say: 'Now plagiarism: passing off someone else’s words or ideas as your own. That includes copying, and also changing a few words and calling it yours.',
        board: {
          title: 'What counts as plagiarism',
          lines: [
            'Copying words without quotation marks',
            'Close paraphrase: same shape, a few words swapped',
            'Using another’s idea or evidence without a note',
            'Related: citing a source that does not exist (fabrication)',
          ],
        },
      },
      { say: 'To use exact words, use quotation marks and a note. To paraphrase, change the structure and the words, and still add a note: the idea is theirs.' },
      { say: 'Common knowledge needs no note, like “World War II ended in 1945.” If a fact is in many general sources, you may skip it. If you hesitate, cite.' },
      { say: 'One warning: if a tool suggests a source, find it and read it. Never cite what you have not read. Citing a source that does not exist is fabrication.' },
      {
        lab: {
          title: 'Which sentences need a note?',
          at: 0,
          intro: 'Come to the demonstration table. Here is a student paper. Its source lines are made up. Decide, sentence by sentence, what needs a note.',
          steps: [
            {
              do: 'Sentence one: the war ended in 1945',
              ask: 'Does “The Second World War ended in 1945” need a note?',
              replies: ['Yes, every date does', 'No, it is common knowledge', 'Only if it is in quotation marks'],
              right: 1,
              why: 'It appears in every general source and nobody disputes it, so it is common knowledge. A date that is contested or obscure is different and would need a note.',
            },
            {
              do: 'Sentence two: a statistic',
              ask: 'The paper says 40 percent of a town’s men left for the goldfields. What does it need?',
              replies: ['Nothing, it sounds right', 'A note giving the source of the figure', 'Quotation marks only'],
              right: 1,
              why: 'A specific number is someone’s finding. The reader must be able to check where it came from, even in your own words. No note means it looks like your own research.',
            },
            {
              do: 'Sentence three: a close paraphrase',
              see: 'The original: “The railroad turned a sleepy crossroads into a bustling market.” The student wrote: “The railway changed a sleepy crossroad into a busy market.” Same shape; only synonyms swapped.',
            },
            {
              do: 'Fix the third sentence',
              ask: 'What is the best repair?',
              replies: [
                'Swap more words for synonyms',
                'Quote it exactly, with a note, or restate the idea in your own structure and cite',
                'Delete the note and keep it',
              ],
              right: 1,
              why: 'More synonyms is still close paraphrase. Either quote with quotation marks and a note, or truly restate the idea in your own sentence and still cite it.',
            },
          ],
          record: 'In your own words: what is the difference between a quotation, a paraphrase and plagiarism?',
          after: 'You now know where the line is. When in doubt, a note costs one line.',
        },
      },
      {
        check: {
          ask: 'You paraphrase a historian’s argument in your own words and structure, with no quotation marks. Do you need a note?',
          replies: [
            'No, the words are yours',
            'Yes, the idea is the historian’s, so cite it',
            'Only if you used more than ten words',
          ],
          right: 1,
          why: 'A paraphrase changes the words, not who thought of the idea. Credit the source with a note every time, quoted or not.',
        },
      },
      {
        code: {
          title: 'Write a footnote',
          kind: 'write',
          prompt: 'Write note number 1 for the invented book Harvest Towns by Ada Marlowe, published in Chicago by Prairie Press in 2010. You are citing page 45. Include the place of publication. Italics are not needed.',
          starter: 'Marlowe, Ada. Harvest Towns. 2010.',
          tests: [
            { name: 'Starts with note number 1', uses: '^\\s*1\\.\\s*Ada Marlowe,' },
            { name: 'Gives the title after the author', uses: 'Marlowe,\\s*Harvest Towns\\s*\\(' },
            { name: 'Gives place, publisher and year in parentheses', uses: '\\(Chicago: Prairie Press, 2010\\)' },
            { name: 'Ends with the page number', uses: ',\\s*45\\.?\\s*$' },
            { name: 'Author name not reversed', lacks: 'Marlowe, Ada' },
          ],
          hints: [
            'A first note puts the author as First Last, followed by a comma.',
            'After the title, put the place, publisher and year in parentheses.',
            'Finish with a comma, the page number and a period.',
          ],
          solution: '1. Ada Marlowe, Harvest Towns (Chicago: Prairie Press, 2010), 45.',
          after: 'Exactly right. Notes look fussy, but once you know the pattern they take seconds.',
        },
      },
      {
        note: {
          prompt: 'Write a sentence in your own words about something you learned this week, then add a note saying where you learned it.',
          example: 'Archives group papers by collection, box and folder.¹  1. Class notes, HIST 301, lesson 2.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the methods unit. In the Senior Research Seminar you will use it on a question of your own. Good historians are careful, and so are you.' },
    ],
    recap: [
      'Chicago footnotes: full note first, short notes after, and a bibliography at the end.',
      'Quote with quotation marks and a note; paraphrase in your own structure and still cite.',
      'Plagiarism includes copying, close paraphrase and uncited ideas; citing a made-up source is fabrication.',
      'Common knowledge needs no note; if you hesitate, cite.',
    ],
    words: [
      { term: 'footnote', means: 'A note at the bottom of a page citing a source' },
      { term: 'bibliography', means: 'A list at the end of a paper of all the sources used' },
      { term: 'paraphrase', means: 'Restating an idea in your own words and structure' },
      { term: 'plagiarism', means: 'Presenting someone else’s words or ideas as your own' },
      { term: 'common knowledge', means: 'Facts so widely known that they need no citation' },
    ],
    homework: {
      deed: 'Write three Chicago-style notes for real sources',
      how: 'Pick a book, an article and a document you have used. Write a first note for each in Chicago style, then one shortened note for the book. Check them against the Chicago Manual of Style quick guide.',
      link: 'https://www.chicagomanualofstyle.org/tools_citationguide.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hist301-5',
    title: 'Practice: tricky sources, sorted',
    minutes: 12,
    goals: [
      'Sort memoirs, oral histories, photos and web pages by what they are evidence of',
      'Spot the layers added after a source was first made',
      'Run a one-minute check on any source before you use it',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned the ideas. Now you use them on messy material, because real sources rarely come labeled.',
        board: {
          title: 'HIST 301 · Lesson 5: Tricky sources, sorted',
          lines: [
            'Memoir: primary, but written long after',
            'Oral history: primary, made by an interview',
            'Photo: primary; its caption may be later',
            'Web page: find the maker before you trust it',
          ],
        },
      },
      { say: 'Start with a memoir. The author lived the events, so it is a primary source. But she wrote it years later, and memory edits. It is strong on feeling.' },
      { say: 'Weaker on exact dates and numbers. So when you use a memoir, ask how many years lie between the events and the writing. A long gap means more care.' },
      {
        say: 'An oral history is an interview recorded so the memory is saved. It is primary for what the person remembers, and for the time of the interview too.',
        board: {
          title: 'Two clocks in an oral history',
          lines: [
            'Clock one: the events remembered',
            'Clock two: the day of the interview',
            'The interviewer’s questions shaped the answers',
            'Ask: who asked, when, and why was it recorded?',
          ],
        },
      },
      {
        check: {
          ask: 'A woman born in 1910 was interviewed in 1975 about the flood of 1920. The tape is best called…',
          replies: [
            'A primary source: her memory, recorded 55 years later',
            'A secondary source, since she was a child',
            'A tertiary source, since it is a recording',
          ],
          right: 0,
          why: 'She was there, so it is first-hand. The long gap means memory has had time to shift, so it is a strong source for her experience and a weaker one for exact details.',
        },
      },
      { say: 'Now a photograph. The image is primary: a camera saw it. But the caption under it in a book or archive is often added much later, by someone else.' },
      {
        say: 'Archives sometimes label a photo “about 1890” from the clothing. That label is a guess made later. Treat the picture and its caption as two sources.',
        board: {
          title: 'Layers on one source',
          lines: [
            'The thing itself: made at the time',
            'A caption, date or title added later',
            'A translation or an editor’s notes',
            'A printed edition: someone chose what to include',
          ],
        },
      },
      { say: 'The same goes for printed letters. The letters are primary. The editor’s introduction and the choice of which letters to print are secondary.' },
      {
        check: {
          ask: 'A book prints fifty letters from one family, with an editor’s introduction. Which part is secondary?',
          replies: [
            'All of it, since it is a printed book',
            'The letters themselves',
            'The introduction and the choice of letters',
          ],
          right: 2,
          why: 'The letters were written then. The editor came later, picked which to print and explained them. Check the original if a claim really depends on a letter.',
        },
      },
      { say: 'Web pages are the trickiest. First find the maker: an author, an organization and a date. A page with none of those is weak evidence.' },
      { say: 'Wikipedia and encyclopedias are tertiary: a place to start. Scroll to the notes at the bottom, find the sources they cite, and read those instead.' },
      {
        say: 'Here is a one-minute check for any source. Say it out loud until it becomes a habit. It uses the sourcing questions from lesson three.',
        board: {
          title: 'The one-minute check',
          lines: [
            '1. Evidence of what, for my question?',
            '2. Who made it, and how close were they?',
            '3. When, compared with the events?',
            '4. Why was it made, and for whom?',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting the tricky cases',
          at: 1,
          intro: 'Come to the source cases. Pilar has pulled four awkward items from the river town box. Use the one-minute check on each.',
          steps: [
            {
              do: 'Open Hannah Pell’s memoir',
              ask: 'Hannah wrote in 1920 about the flood of 1880. She was a girl then. What is the main caution?',
              replies: [
                'None; she was there',
                'Forty years of memory may have shifted details',
                'It is secondary because it is printed',
              ],
              right: 1,
              why: 'Being there makes her a first-hand witness. Forty years is long enough for details to blur, so check dates and numbers against records made at the time.',
            },
            {
              do: 'Play the 1975 interview',
              see: 'An old man says the flood was “the worst week of my life.” Then you hear the interviewer’s voice asking, “Was it very frightening?” His next answer follows that lead.',
            },
            {
              do: 'Look at the photograph and its label',
              ask: 'A photo of Main Street has a card: “Flood, 1880, photographer unknown.” The card was typed in 1990. What did the archivist add?',
              replies: [
                'Nothing; the card is the photo',
                'A later caption, which may be a guess',
                'A primary source from 1880',
              ],
              right: 1,
              why: 'The photograph is primary. The typed card is a later layer by someone who was not there. Ask how they knew the date and who the photographer was.',
            },
            {
              do: 'Read the printed letters',
              see: 'A book of the Pell letters, edited in 1962. The editor’s preface says some “tedious” passages were left out. You cannot tell what was cut without the originals.',
            },
          ],
          record: 'In your own words: which of the four needs the most checking, and what would you check it against?',
          after: 'Good. None of them is useless. Each just needs the right question.',
        },
      },
      {
        solve: {
          title: 'The memory gap',
          prompt: 'A man was interviewed in 1975 about a flood in 1920. How many years passed between the flood and the interview?',
          answer: 55,
          tolerance: 0,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later one.',
            '1975 minus 1920.',
          ],
          solution: '1975 − 1920 = 55 years. That is a long time for details to fade, so the tape is rich in experience but needs checking for dates and numbers.',
          after: 'Do this sum with any memoir or interview. The gap tells you how hard to check.',
        },
      },
      { say: 'Three mistakes to catch in yourself. One: calling a source “primary” and stopping there. Two: trusting a caption as much as the picture.' },
      { say: 'Three: quoting an editor’s summary as if it were the original. Each mistake has the same cure: ask who made which layer, and when.' },
      {
        note: {
          prompt: 'Pick one source you used recently. Run the one-minute check and write your answers in a few lines.',
          example: 'A grandmother’s recipe card: evidence of what she cooked. Made by her, undated, for herself. Caution: handwriting is hard to read.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice searching, which is where you find all these sources. Keep the check handy; it costs one minute and saves an hour.' },
    ],
    recap: [
      'Memoirs and oral histories are first-hand but come later, so measure the gap.',
      'A photo, a letter or a document may carry later layers: captions, editors, translations.',
      'Web pages need a maker and a date; encyclopedias are a place to start, not to stop.',
      'The one-minute check: evidence of what, who, when, why.',
    ],
    words: [
      { term: 'memoir', means: 'A person’s own account of their life, written later' },
      { term: 'oral history', means: 'A recorded interview that saves a memory of the past' },
      { term: 'caption', means: 'A label under a picture; it may be added long after the picture' },
      { term: 'edition', means: 'A printed or published version of a source, shaped by an editor' },
      { term: 'provenance', means: 'The chain of who made and kept a source' },
    ],
    homework: {
      deed: 'Run the one-minute check on six real sources',
      how: '1. Find six sources about one topic: a photo, a memoir or interview, a news story, a book, a web page, a family item.\n2. For each, write one line each: evidence of what, who made it, when, why.\n3. Mark the one you trust least and say what you would check it against.\n4. Save the page or table somewhere you can show it.',
      link: 'https://www.docsteach.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hist301-6',
    title: 'Practice: from 8,000 hits to ten',
    minutes: 13,
    goals: [
      'Narrow a big search step by step with phrases, limits and variant spellings',
      'Keep a search log so you can repeat and cite your work',
      'Follow a good book’s notes to the evidence behind it',
    ],
    steps: [
      {
        say: 'Last time you checked sources. Today you find them. A good search is a series of small, written steps, and you will practice that series.',
        board: {
          title: 'HIST 301 · Lesson 6: From 8,000 hits to ten',
          lines: [
            'Start with your question, not a keyword',
            'Narrow: phrase, limits, place, date',
            'Widen: variant spellings and names',
            'Log every search you run',
          ],
        },
      },
      { say: 'Say your question is: how did Dayton, Ohio, respond to the great flood of March 1913? That is a real event, and papers across the country covered it.' },
      { say: 'Typing “flood” into a newspaper database gives thousands of results about floods everywhere. The fix is to add what you already know.' },
      {
        say: 'Four levers narrow a search. Use them one at a time so you can see which one helped.',
        board: {
          title: 'Four ways to narrow',
          lines: [
            'Phrase: “relief committee” in quotation marks',
            'Date range: March to April 1913',
            'Place: Dayton, or a state filter',
            'Type: newspapers only, or letters only',
          ],
        },
      },
      {
        check: {
          ask: 'You search “flood” and get 8,000 results. Which change narrows it most toward your question?',
          replies: [
            'Add the word “water”',
            'Add “Dayton” and limit the dates to spring 1913',
            'Search for “flood” again',
          ],
          right: 1,
          why: 'Place and dates are specific to your question. “Water” is about as broad as “flood” and changes little.',
        },
      },
      { say: 'Now widen the other way. Sources do not always use your word. A newspaper in 1913 may say “high water” or “inundation” instead of “flood.”' },
      {
        say: 'Names vary too. Catherine, Katherine and Kate may all be one woman. Immigrant names were often respelled. Places change: Bombay is now Mumbai.',
        board: {
          title: 'Variants to try',
          lines: [
            'Old words: “high water,” “freshet,” “inundation”',
            'Name spellings: Schmidt, Smith, Schmitt',
            'Old and new place names',
            'Scanner errors: e read as c, rn as m',
          ],
        },
      },
      { say: 'That last one matters. Scanning software confuses shapes like e and c, or rn and m, so a word may be on the page but not in the search.' },
      { say: 'Operators help. Quotation marks keep a phrase together. OR allows variants. AND needs both. NOT drops a word. Sites differ, so read the help page.' },
      {
        lab: {
          title: 'Narrowing a search',
          at: 0,
          intro: 'Come to the demonstration table. A pretend newspaper database sits here. We will run a search and trim it, one lever at a time.',
          steps: [
            {
              do: 'Search for: flood',
              see: 'The screen reads: 8,000 results. Most are from other cities and other years. You could not read them all in a month.',
            },
            {
              do: 'Add the date range March–April 1913',
              ask: 'The count drops to 2,000. What did the date limit do?',
              replies: [
                'Removed results from other years',
                'Removed results from other cities',
                'Corrected the scanner errors',
              ],
              right: 0,
              why: 'A date limit only cuts by when. Other cities are still there until you add a place.',
            },
            {
              do: 'Add the place: Dayton',
              see: 'Now 200 results, all local. A few are advertisements and a few are from the wrong year because of a misread date. That is normal.',
            },
            {
              do: 'Search the phrase “relief committee”',
              ask: 'Only 12 results remain. Is it safe to conclude nothing else was written about relief?',
              replies: [
                'Yes, 12 is everything',
                'No; other words and scanner errors may hide more',
                'Yes, because the phrase is exact',
              ],
              right: 1,
              why: 'An exact phrase misses variants and misread text. Try “relief fund” and “aid,” then widen again before you conclude.',
            },
          ],
          record: 'In your own words: which lever helped most here, and which would you try next?',
          after: 'That is the rhythm: narrow to read, widen to be fair, and write down what you did.',
        },
      },
      {
        solve: {
          title: 'Counting the narrowing',
          prompt: 'A search returns 8,000 results. A date limit keeps one quarter of them. Then a phrase keeps one tenth of those. How many results remain?',
          answer: 200,
          tolerance: 0,
          unit: 'results',
          hints: [
            'One quarter of 8,000 first.',
            '2,000 is what the date limit leaves. Now take a tenth of that.',
          ],
          solution: '8,000 × 1/4 = 2,000. Then 2,000 × 1/10 = 200 results to scan. Two small limits cut 8,000 to a pile you can read.',
          after: 'Each limit multiplies. Small cuts add up fast.',
        },
      },
      { say: 'Now keep a search log. A log is a simple table: date, database, search string, number of results, and what you found. It is boring and it saves you.' },
      { say: 'Without a log you cannot repeat a search or say honestly how you found something. A reader or a boss may ask. A log lets you answer in one minute.' },
      {
        code: {
          title: 'Write your search strings',
          kind: 'write',
          prompt: 'Your question: how did Dayton respond to the 1913 flood? Write three search strings in a newspaper database, one per line. Use a quoted phrase, the word OR for variants, and the word Dayton.',
          starter: 'flood',
          tests: [
            { name: 'At least three lines', uses: '\\S[^\\n]*\\n+[^\\n]*\\S[^\\n]*\\n+[^\\n]*\\S' },
            { name: 'Uses a quoted phrase', uses: '"[^"\\n]+"' },
            { name: 'Uses OR for variants', uses: '\\bOR\\b' },
            { name: 'Names the place', uses: 'Dayton' },
            { name: 'Names the year', uses: '1913' },
          ],
          hints: [
            'Put a phrase such as "relief committee" inside quotation marks.',
            'Write ("flood" OR "high water" OR "inundation") to catch other words.',
            'Add Dayton and 1913 to at least one line.',
          ],
          solution: '"relief committee" Dayton 1913\n("flood" OR "high water" OR "inundation") AND Dayton\n"Dayton" AND "relief fund" 1913',
          after: 'Three lines, each with a purpose. Log them and you can run them again tomorrow.',
        },
      },
      { say: 'One more trick: citation chasing. Open a good book on your topic and read its footnotes and bibliography. The author already did a search for you.' },
      {
        say: 'Notice which sources the notes cite again and again, and look them up. Then ask a librarian, who knows collections you will not find alone.',
        board: {
          title: 'Where to look next',
          lines: [
            'Footnotes and bibliographies of a good book',
            'WorldCat (worldcat.org): which library has it',
            'HathiTrust, Internet Archive: scanned old books',
            'A librarian: ask early, ask specifically',
          ],
        },
      },
      {
        check: {
          ask: 'Your search finds one great book on your topic. What is a smart next step?',
          replies: [
            'Copy its conclusion',
            'Read its footnotes and look up the sources it cites',
            'Stop, since the book covers it',
          ],
          right: 1,
          why: 'The notes show the evidence behind the book. You can read the same sources and judge for yourself, and you may find something it missed.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would go from 8,000 results to a readable pile, and what you would write down as you go.',
          look: ['phrase', 'date', 'place', 'variant', 'log'],
          model: 'I would add limits one at a time: a date range, a place and a quoted phrase. Then I would try variant words and spellings so I do not miss anything. I would write each search string and its result count in a log.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next lesson we take what you found and read it hard: comparing sources that disagree.' },
    ],
    recap: [
      'Narrow one lever at a time: phrase, date, place, type.',
      'Widen for old words, name spellings, place names and scanner errors.',
      'Keep a search log: date, database, string, count, result.',
      'Mine footnotes, ask a librarian, and never read an empty search as proof of nothing.',
    ],
    words: [
      { term: 'search string', means: 'The exact words and operators you type into a search box' },
      { term: 'operator', means: 'A word or mark such as AND, OR or quotation marks that shapes a search' },
      { term: 'search log', means: 'A written record of each search, so it can be repeated and explained' },
      { term: 'OCR', means: 'Software that reads scanned print; it often makes errors' },
      { term: 'citation chasing', means: 'Following a book’s notes back to the sources it used' },
    ],
    homework: {
      deed: 'Run and log five searches in a free newspaper database',
      how: '1. Pick a question about an event between 1850 and 1963 in a U.S. town.\n2. Search Chronicling America with a place and date range.\n3. Run five searches, trying a phrase, OR and a variant spelling.\n4. Log each: date, search string, number of results.\n5. Save two pages that help and note the paper, date and page.',
      link: 'https://chroniclingamerica.loc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hist301-7',
    title: 'Practice: comparing sources that disagree',
    minutes: 13,
    goals: [
      'Build a table that shows where sources agree, differ or stand alone',
      'Tell independent sources from ones that copy each other',
      'Write a short, fair paragraph that weighs two accounts',
    ],
    steps: [
      {
        say: 'You found sources. Now you set them against each other. Disagreement is where many real discoveries start, so do not be afraid of it.',
        board: {
          title: 'HIST 301 · Lesson 7: Sources that disagree',
          lines: [
            'List the claims, then compare across sources',
            'Agree: stronger. Differ: ask why',
            'Independent means they did not copy each other',
            'Weigh, then state how sure you are',
          ],
        },
      },
      { say: 'Here is a made-up case. A shopkeeper writes to her sister: the whole street burned last night. The town paper says three houses were lost.' },
      { say: 'Do not pick a winner yet. First list what each says, claim by claim. A table beats a feeling every time.' },
      {
        say: 'Make three columns: the claim, what the letter says, what the paper says. Then mark each row as agree, differ or only one source.',
        board: {
          title: 'A comparison table',
          lines: [
            'Claim: houses lost | Letter: whole street | Paper: 3',
            'Claim: cause | Letter: not stated | Paper: a stove',
            'Claim: nobody hurt | Letter: yes | Paper: yes',
            'Mark: differ, only one, agree',
          ],
        },
      },
      {
        check: {
          ask: 'Both sources say nobody was hurt. What does that tell you?',
          replies: [
            'It is proven, since two sources agree',
            'It is more likely, but check whether they are independent',
            'Nothing, since the rest disagree',
          ],
          right: 1,
          why: 'Agreement raises confidence. But if the shopkeeper simply repeated what the paper said, they count as one voice. Independence matters.',
        },
      },
      { say: 'Why do sources differ? Four usual reasons: vantage, timing, purpose and scale. Each one is a clue about the writer, not a flaw.' },
      { say: 'The shopkeeper was frightened and wrote that night. The editor counted houses the next day, aiming to be exact. Both are honest, in different ways.' },
      {
        say: 'So the letter is weak evidence of how many houses burned. It is strong evidence of how the fire felt. Each source answers a different question well.',
        board: {
          title: 'Why accounts differ',
          lines: [
            'Vantage: who stood where',
            'Timing: that night or a week later',
            'Purpose: comfort, news, a legal claim',
            'Scale: “street” can mean a few houses',
          ],
        },
      },
      {
        say: 'Now independence. Suppose two newspapers print almost the same story. Maybe both copied one wire report. That is one source seen twice.',
      },
      { say: 'Check by asking who the information first came from. If two accounts trace back to the same person, they do not corroborate each other.' },
      {
        lab: {
          title: 'The ledger against the letter',
          at: 1,
          intro: 'Come over to the source cases. Pilar has set out the river town’s ledger beside Hannah Pell’s letter. Both are invented for the room.',
          steps: [
            {
              do: 'Read the letter’s claim',
              see: 'Hannah’s brother writes that his mill shipped “300 barrels of flour that season.” He wrote it to impress a lender.',
            },
            {
              do: 'Open the ledger',
              ask: 'The ledger lists 12 shipments of 20 barrels each from that mill. How many barrels is that?',
              replies: ['200 barrels', '240 barrels', '300 barrels'],
              right: 1,
              why: '12 shipments × 20 barrels = 240. The ledger is a business record made at the time, with no reason to boast.',
            },
            {
              do: 'Compare the two',
              ask: 'The letter says 300, the ledger 240. What is the likeliest reason?',
              replies: [
                'The ledger is wrong because it is old',
                'He rounded up to impress the lender',
                'Barrels were different sizes in the ledger',
              ],
              right: 1,
              why: 'The letter’s purpose was to win a loan, so it leans high. That is a reasonable reading, not a certainty, so say so and look for a third source.',
            },
            {
              do: 'Look for a third source',
              see: 'A tax list of the river town credits the mill with 250 barrels of output. It lies between the two, and it was made by an official with another purpose. The picture sharpens.',
            },
          ],
          record: 'In your own words: how would you report the mill’s output, and how sure would you be?',
          after: 'Three sources, three purposes. The honest answer is a range with a reason.',
        },
      },
      {
        solve: {
          title: 'How far off was the letter?',
          prompt: 'The letter claims 300 barrels. The ledger shows 240. By what percent does the letter overstate the ledger’s figure?',
          answer: 25,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'First find the difference: 300 − 240.',
            'Divide the difference by the ledger’s 240, then multiply by 100.',
          ],
          solution: '300 − 240 = 60. 60 ÷ 240 = 0.25, which is 25 percent. The letter claims a quarter more than the ledger records.',
          after: 'A number lets you say how far apart sources are, not just that they differ.',
        },
      },
      {
        say: 'Mistakes to watch. Cherry-picking: using only what fits your idea. Treating silence as proof: a source not mentioning something proves little.',
        board: {
          title: 'Mistakes in comparing',
          lines: [
            'Cherry-picking: only what fits your idea',
            'Silence as proof: “it never says” proves little',
            'Presentism: judging by today’s rules',
            'False balance: a weak source weighed as strong',
          ],
        },
      },
      { say: 'Presentism means judging people by today’s rules without asking what they knew. False balance gives a weak source the same weight as a strong one.' },
      {
        check: {
          ask: 'A diary never mentions the fire. A historian says the fire did not matter to the writer. What is the problem?',
          replies: [
            'None; silence proves it',
            'Silence proves little; the writer may have had other reasons not to write',
            'The diary must be fake',
          ],
          right: 1,
          why: 'A source not mentioning something is weak evidence. The writer may have written it elsewhere, thought it obvious, or kept the diary for another purpose.',
        },
      },
      {
        code: {
          title: 'Weigh two accounts',
          kind: 'write',
          prompt: 'A shopkeeper’s letter says the whole street burned. The newspaper says three houses burned. Write 3 to 5 sentences saying how a historian should use both.',
          starter: 'The newspaper is right and the letter is wrong.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Mentions the shopkeeper', uses: 'shopkeeper|letter' },
            { name: 'Mentions the newspaper', uses: 'newspaper|paper' },
            { name: 'Gives a reason they differ', uses: 'frighten|afraid|fear|upset|panic|exaggerat|vantage|stood|scared|emotion|counted' },
            { name: 'Says to check more evidence', uses: 'other|another|third|more evidence|compare|corroborat|check' },
            { name: 'Does not call anyone a liar', lacks: 'liar|lying|lied' },
          ],
          hints: [
            'Say why each account looks the way it does: where the writer stood and how soon.',
            'Name something that would settle it, such as a fire record or a third account.',
            'Avoid calling either source a liar; say what each is good evidence of.',
          ],
          solution: 'The shopkeeper wrote that night, frightened, so her letter is strong evidence of how the fire felt but weak on how many houses burned. The newspaper counted the next day and aimed at accuracy, so its figure is likelier, though an editor can err. A historian should compare both with a third source, such as a fire record, before settling on a number.',
          after: 'Fair to both and clear about the next step. That is the whole method in five sentences.',
        },
      },
      {
        note: {
          prompt: 'Think of two accounts of one event you know, such as a game or a news story. Write one way they differ and one reason why.',
          example: 'Two fans’ accounts of one game: one angry about a call, one calm. The reason is their purpose and which team they back.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we go back to citing. A careful comparison is wasted if a reader cannot find your sources, so we practice notes you can trust.' },
    ],
    recap: [
      'Make a table of claims and mark each as agree, differ or only one source.',
      'Differences come from vantage, timing, purpose and scale; they are clues, not failures.',
      'Corroboration only counts when the sources are independent.',
      'Avoid cherry-picking, silence as proof and presentism; report a range with a reason.',
    ],
    words: [
      { term: 'vantage point', means: 'The position from which a writer saw events' },
      { term: 'independent sources', means: 'Sources that did not copy each other or share one origin' },
      { term: 'cherry-picking', means: 'Using only the evidence that fits your view' },
      { term: 'presentism', means: 'Judging the past by today’s standards without its context' },
      { term: 'wire report', means: 'A news story sold to many papers, so many print the same text' },
    ],
    homework: {
      deed: 'Compare two accounts of one event in a table',
      how: '1. Choose an event you can find two accounts of: a news story from two outlets, or two relatives’ memories of one day.\n2. Make a table: claim, source A, source B, agree or differ.\n3. For each difference, write one possible reason (vantage, timing, purpose or scale).\n4. Write two sentences on what you would check next.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hist301-8',
    title: 'Practice: notes, quotes and clean citations',
    minutes: 12,
    goals: [
      'Write notes for archives, articles, newspapers, websites and interviews',
      'Quote and shorten a passage honestly',
      'Catch the mistakes that make notes hard to follow',
    ],
    steps: [
      {
        say: 'In lesson four you learned the first note for a book. Real research draws on many kinds of source, so today you practice them all in Chicago style.',
        board: {
          title: 'HIST 301 · Lesson 8: Notes, quotes, clean citations',
          lines: [
            'Archive item: who to whom, date, box, folder, collection',
            'Article: author, title, journal, volume, year, page',
            'Newspaper: headline, paper, date, page',
            'Interview: person, interviewer, place, date',
          ],
        },
      },
      { say: 'The goal of a note never changes: a stranger could find exactly what you used. Every kind of source has the same few pieces, in a set order.' },
      {
        say: 'An archive letter note names who wrote to whom, then the date, then the address: box, folder, collection and the archive that holds it.',
        board: {
          title: 'An archive note',
          lines: [
            '1. Hannah Pell to Ruth Pell, March 3, 1880,',
            'box 2, folder 5, Pell Family Papers,',
            'Riverton Historical Society.',
            'Who to whom, date, address, collection, place',
          ],
        },
      },
      {
        check: {
          ask: 'Which detail would a stranger need most to find the letter in the archive?',
          replies: [
            'The letter’s first line',
            'The box, folder and collection name',
            'The color of the paper',
          ],
          right: 1,
          why: 'Box and folder are the address, and the collection tells which holdings. Without them, a stranger cannot find it, however well you describe the page.',
        },
      },
      {
        say: 'A journal article: author, the title in quotation marks, the journal in italics, volume and issue, the year in parentheses, then the page.',
        board: {
          title: 'An article note',
          lines: [
            '2. Mara Kent, “Flour and Floods,”',
            'Mill Town Review 14, no. 2 (2011): 31.',
            'Author, “Title,” Journal volume, issue (year): page',
            '(Kent and her article are invented here)',
          ],
        },
      },
      { say: 'A newspaper: the headline in quotation marks, the paper’s name, the date and the page. Chicago often cites news in notes only.' },
      { say: 'A web page: author or organization, page title, site name, a date and the address. With no date, note when you saw it; pages change.' },
      { say: 'An interview you did yourself: the person, “interview by author,” the place and the date. Keep the notes safe, and record only with permission.' },
      { say: 'At the end of a paper a bibliography lists each source once, in order by last name. Notes point to a page; the bibliography names the whole source.' },
      {
        say: 'Later notes can be short: last name, short title, page. Recent editions of Chicago prefer short notes to “ibid.,” so do not lean on it.',
        board: {
          title: 'Short notes',
          lines: [
            'First: full note, every piece',
            'Later: Pell, “Letter,” March 3, 1880.',
            'Or: Marlowe, Harvest Towns, 52.',
            'Prefer short notes to “ibid.”',
          ],
        },
      },
      {
        lab: {
          title: 'Fix the broken notes',
          at: 0,
          intro: 'Come to the demonstration table. A student’s notes are laid out, each with a mistake. Find what is wrong and mend it.',
          steps: [
            {
              do: 'Read note one',
              ask: 'The note says: “Pell Letter, 1880, Historical Society.” What is missing?',
              replies: [
                'Nothing; it is short and clear',
                'The writer and reader, the exact date, the box and folder, the collection',
                'A picture of the letter',
              ],
              right: 1,
              why: 'The note names a society but not who wrote to whom, which day, or where in the holdings. A stranger could not find it.',
            },
            {
              do: 'Read note two',
              ask: 'A note reads: “Marlowe, Harvest Towns, 52,” but it is the first time the book appears. What is wrong?',
              replies: [
                'The page number is too long',
                'A first note needs the full details',
                'Nothing is wrong',
              ],
              right: 1,
              why: 'Short notes are for later mentions. The first note needs author, title, place, publisher, year and page so the reader can find the book.',
            },
            {
              do: 'Read note three',
              see: 'A quoted line in the paper cites “p. 52” of an article the student never read. The student found the quote inside someone else’s book. The note should say so: “quoted in…”',
            },
            {
              do: 'Read note four',
              ask: 'A note cites a web page with no date and a dead link. What helps most?',
              replies: [
                'Delete it',
                'Add the date you viewed it and save a copy, such as a PDF',
                'Guess a date',
              ],
              right: 1,
              why: 'Pages change and vanish. Recording when you saw it, and keeping a copy, lets a reader trust what you saw.',
            },
          ],
          record: 'In your own words: what are the three pieces every note needs, whatever the source?',
          after: 'Notes are a habit. After ten of them you will write them without looking.',
        },
      },
      { say: 'Now quoting. A short quotation sits inside your sentence in quotation marks, with a note. A long one, a hundred words or more, is set off as a block.' },
      { say: 'If you cut words from a quotation, mark the cut with an ellipsis. If you add a word for clarity, use square brackets. Never change the meaning.' },
      {
        check: {
          ask: 'An original says: “The mill closed, and the town, though sad, carried on.” You quote: “The mill closed … the town … carried on.” Is that fair?',
          replies: [
            'Yes; the ellipses show the cuts and the meaning holds',
            'No; you must always quote the full sentence',
            'No; it needs no ellipses',
          ],
          right: 0,
          why: 'Ellipses mark honest cuts. It would be unfair only if the cuts reversed the meaning, for example by dropping “not.”',
        },
      },
      {
        code: {
          title: 'Write an archive note',
          kind: 'write',
          prompt: 'Write note number 1 for a letter from Hannah Pell to Ruth Pell, dated March 3, 1880, in box 2, folder 5 of the Pell Family Papers at the Riverton Historical Society.',
          starter: 'Pell letter, 1880.',
          tests: [
            { name: 'Starts with note number 1 and the writer and reader', uses: '^\\s*1\\.\\s*Hannah Pell to Ruth Pell' },
            { name: 'Gives the exact date', uses: 'March 3, 1880' },
            { name: 'Gives box and folder', uses: 'box 2, folder 5' },
            { name: 'Names the collection', uses: 'Pell Family Papers' },
            { name: 'Names the archive', uses: 'Riverton Historical Society' },
          ],
          hints: [
            'Start with the number, then who wrote to whom.',
            'After the date, give the box and folder as the address.',
            'End with the collection name, then the archive.',
          ],
          solution: '1. Hannah Pell to Ruth Pell, March 3, 1880, box 2, folder 5, Pell Family Papers, Riverton Historical Society.',
          after: 'That note would let a stranger walk straight to the right box.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a good note does, and why it is more than a formality.',
          look: ['find', 'reader', 'source', 'check', 'credit'],
          model: 'A good note lets any reader find exactly the source I used, so they can check my claim for themselves. It also gives credit to the person who did the original work. That makes my argument honest and testable.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes practice. Next you move to the job: how people paid to do this work fact-check, archive, curate and report. The skills are the same.' },
    ],
    recap: [
      'Every note has a maker, a title or description, and an address a stranger could follow.',
      'Archive notes give who to whom, date, box, folder, collection and archive.',
      'Cut quotations with ellipses, add words in brackets, and never change the meaning.',
      'Use short notes after the first, and note when you saw a web page.',
    ],
    words: [
      { term: 'finding aid', means: 'An archive’s guide to what is in each box and folder' },
      { term: 'ellipsis', means: 'Three dots marking words left out of a quotation' },
      { term: 'block quotation', means: 'A long quotation set off from the text, with no quotation marks' },
      { term: 'short note', means: 'A shortened later note: last name, short title and page' },
      { term: 'ibid.', means: 'Latin for “in the same place”; newer Chicago editions prefer short notes' },
    ],
    homework: {
      deed: 'Write notes for five different kinds of real source',
      how: '1. Collect five real sources you have used: a book, an article, a news story, a web page and a person you could interview.\n2. Write a full Chicago note for each; use the citation quick guide to check the order.\n3. Write one short note for the book.\n4. Save the list as a document you can show.',
      link: 'https://www.chicagomanualofstyle.org/tools_citationguide.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hist301-9',
    title: 'On the job: the fact-check desk',
    minutes: 13,
    goals: [
      'Trace a claim, image or quote back to its earliest source',
      'Rate a claim honestly and say how sure you are',
      'Report a finding to an editor in a short note',
    ],
    steps: [
      {
        say: 'Welcome to the unit on real work. Today you sit at a fact-check desk. Newsrooms, libraries and campaigns all pay people to do what you just learned.',
        board: {
          title: 'HIST 301 · Lesson 9: The fact-check desk',
          lines: [
            'Case: a photo shared online as “Dayton, 1913”',
            'Task: trace it to its earliest source',
            'Result: a short note to the editor',
            'Tools: reverse image search, archives, a log',
          ],
        },
      },
      { say: 'Here is the case. An editor forwards a dramatic flood photo. A post says it shows Dayton in 1913. She asks: is that true? Can we run it?' },
      { say: 'Notice the first move. You do not ask whether the photo is real. You ask what exactly is being claimed: where, when and by whom. Write the claim down.' },
      {
        say: 'A claim has parts. Each part can be checked on its own, and a photo is often right about one and wrong about another.',
        board: {
          title: 'Split the claim',
          lines: [
            'What: a flooded street',
            'Where: Dayton, Ohio',
            'When: March 1913',
            'Who made it: unknown, so find the earliest copy',
          ],
        },
      },
      {
        check: {
          ask: 'A post says “this photo shows Dayton in 1913.” What is the first step?',
          replies: [
            'Share it, since it looks old',
            'Split the claim into what, where, when and who, then check each',
            'Ask the poster to prove it is false',
          ],
          right: 1,
          why: 'Breaking a claim into parts shows what you must check. The burden is on the claim, not on you to disprove it.',
        },
      },
      { say: 'Now find the earliest copy. A reverse image search, such as Google Lens or TinEye, finds where else a picture appears online, often with dates.' },
      { say: 'The oldest copy you can find is your best lead. Find who first published it. A wire service, museum or newspaper beats an anonymous account.' },
      {
        say: 'Metadata is the hidden information in a photo file, like the time it was taken. It can help, but social sites usually strip it, and it can be changed.',
        board: {
          title: 'Tracing an image',
          lines: [
            '1. Reverse image search; sort by oldest',
            '2. Find the earliest credited publication',
            '3. Check an archive for the original and caption',
            '4. Compare details: signs, clothing, buildings',
          ],
        },
      },
      { say: 'For old photos, look for the original in an archive such as the Library of Congress. Then check details: a street sign, a shop name, a building.' },
      {
        lab: {
          title: 'Tracing the flood photo',
          at: 0,
          intro: 'Come to the demonstration table. A pretend search screen shows the flood photo. Trace it the way a fact-checker would.',
          steps: [
            {
              do: 'Run the reverse image search',
              see: 'Eleven pages show the photo. The oldest online post is a 2004 forum post. A digitized 1913 newspaper page appears too, further down, with a smaller version of the same street.',
            },
            {
              do: 'Open the 1913 newspaper page',
              ask: 'The paper is dated March 28, 1913, and credits a staff photographer. What does it add?',
              replies: [
                'A source made at the time, with a credit and a date',
                'Nothing; a forum post is as good',
                'Proof that every post is accurate',
              ],
              right: 0,
              why: 'A credited publication from the time beats a forum post. It does not prove every post is right, but it anchors the date and place.',
            },
            {
              do: 'Compare the details',
              ask: 'The post says the photo is Dayton, but a shop sign reads “Hartwell & Co., Pittsburgh.” What do you conclude?',
              replies: [
                'The location is wrong or unproven; flag it',
                'The sign must be fake',
                'Nothing; signs do not matter',
              ],
              right: 0,
              why: 'A sign naming another city is strong evidence against the location. You would rate the caption wrong or at least unproven until the original is found.',
            },
            {
              do: 'Check the archive',
              see: 'A catalog record gives the photo’s title: “Flood scene, Pittsburgh, March 1913,” credit to a named photographer. The year is right, the city is not.',
            },
          ],
          record: 'In your own words: which part of the claim held up, and which part failed?',
          after: 'The year was right and the place was wrong. Splitting the claim is what showed it.',
        },
      },
      { say: 'Quotes work the same way. Search for the exact words with the person’s name, then look for the earliest printed source, not the latest repost.' },
      {
        say: 'Now rate it. Do not just say true or false. Honest ratings have shades, and each needs a reason you can show.',
        board: {
          title: 'Honest ratings',
          lines: [
            'Confirmed: evidence from the time agrees',
            'Wrong: evidence from the time disagrees',
            'Misleading: true detail, false frame',
            'Unproven: not enough evidence yet',
          ],
        },
      },
      {
        solve: {
          title: 'The checking log',
          prompt: 'An article has 12 checkable claims. You confirm 9, find 2 unclear and 1 wrong. What percent of the claims did you confirm?',
          answer: 75,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Divide the confirmed claims by all the claims.',
            '9 ÷ 12, then multiply by 100.',
          ],
          solution: '9 ÷ 12 = 0.75, which is 75 percent. Logging each claim lets you say exactly how much held up, and what still needs work.',
          after: 'An editor wants the number and the list. Keep both.',
        },
      },
      { say: 'Standards matter here. Show your evidence so a reader can check you. Do not repost a false claim just to debunk it. Correct your own errors openly.' },
      {
        check: {
          ask: 'You find a photo’s caption is wrong. What should the published fact-check do?',
          replies: [
            'Say only that it is false',
            'Show the evidence, give the correct caption and say what remains unknown',
            'Hide the original post',
          ],
          right: 1,
          why: 'Readers can only trust a rating they can check. Show the trail and be honest about what you could not find.',
        },
      },
      {
        code: {
          title: 'The note to the editor',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences to the editor about the flood photo. Say what you found about the claim, name the earliest source you traced, and say how sure you are.',
          starter: 'The photo is fake.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the claim', uses: 'Dayton|1913|caption|claim' },
            { name: 'Names the earliest or original source', uses: 'earliest|original|first published|archive|1913 newspaper' },
            { name: 'Says how sure you are', uses: 'confiden|sure|likely|unproven|certain|probably' },
            { name: 'Does not just say fake', lacks: '^The photo is fake\\.?$' },
          ],
          hints: [
            'Start with what the post claims, then what you found.',
            'Name the archive or paper where the original appears.',
            'End with how sure you are and what you would still check.',
          ],
          solution: 'The post claims this photo shows Dayton in 1913, but the earliest credited source I found is a 1913 newspaper page, and an archive record titled “Flood scene, Pittsburgh, March 1913” places it in Pittsburgh. A shop sign in the picture agrees with that. I am highly confident the year is right and the city in the caption is wrong. I would run the corrected caption only if the archive record is quoted.',
          after: 'Short, clear and checkable. That note is what an editor can act on.',
        },
      },
      {
        note: {
          prompt: 'Think of something you saw shared online recently. Split it into what, where, when and who, and write one thing you would check first.',
          example: 'A quote on a poster: who said it, when, where. I would search the exact words with the speaker’s name for the earliest source.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you step behind the scenes of an archive: what happens when a family brings in a box of papers.' },
    ],
    recap: [
      'Split a claim into what, where, when and who, and check each part.',
      'Trace a picture or quote to its earliest credited source before trusting it.',
      'Rate with shades — confirmed, wrong, misleading, unproven — and show your evidence.',
      'Report findings briefly: the claim, the trail, the rating and your confidence.',
    ],
    words: [
      { term: 'fact-check', means: 'Testing a claim against evidence and reporting what held up' },
      { term: 'reverse image search', means: 'A search that starts from a picture to find where it appeared' },
      { term: 'metadata', means: 'Hidden data in a file, such as when it was made' },
      { term: 'earliest source', means: 'The oldest credited place a claim or picture can be traced to' },
      { term: 'unproven', means: 'A claim with too little evidence to call true or false' },
    ],
    homework: {
      deed: 'Fact-check one image or quote and write a short note',
      how: '1. Pick one widely shared public image or quote (not a private person’s post).\n2. Split the claim into what, where, when and who.\n3. Run a reverse image search or search the exact quote; find the earliest credited source.\n4. Write a half-page note: the claim, your trail, a rating and how sure you are.\n5. Save the note with links or screenshots.',
      link: 'https://web.archive.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hist301-10',
    title: 'On the job: the donated box',
    minutes: 13,
    goals: [
      'Describe how an archive takes in, protects and describes a donation',
      'Write a plain scope note a researcher can use',
      'Handle papers, privacy and permissions the way archivists do',
    ],
    steps: [
      {
        say: 'Today you work behind the scenes. A family has given a box of letters to the Riverton Historical Society. You make it usable for others.',
        board: {
          title: 'HIST 301 · Lesson 10: The donated box',
          lines: [
            'Case: the Pell family papers arrive in a box',
            'Task: log it, protect it, describe it',
            'Result: a note a researcher can use',
            'Tools: accession log, folders, a finding aid',
          ],
        },
      },
      { say: 'First step is accession: you log the gift the day it comes in. Write the donor, the date, what it is and a unique number, such as 2026.014.' },
      {
        say: 'Then comes the deed of gift. It is a signed paper that says the donor gives the papers to the archive and what rights go with them.',
        board: {
          title: 'Intake',
          lines: [
            'Accession: donor, date, description, number',
            'Deed of gift: signed transfer of ownership',
            'Rights: who may copy or publish',
            'Condition: note damage, mold, pests',
          ],
        },
      },
      { say: 'Do not decide rights yourself. If a donor wants limits, such as keeping private diaries closed for years, the archivist and the deed record it.' },
      { say: 'Why does this matter? Donors trust an archive with family secrets. If staff ignore the terms, no one will donate again, and history is lost.' },
      {
        check: {
          ask: 'A donor says some letters should stay closed until 2050. Who decides, and how is it recorded?',
          replies: [
            'The new assistant decides by memory',
            'The archivist and the donor agree it, and the deed of gift records it',
            'Anyone may read them anyway',
          ],
          right: 1,
          why: 'Restrictions are legal and ethical commitments. They are written in the deed, and staff follow the written terms, not recall.',
        },
      },
      { say: 'Next is provenance, the story of who made, owned and kept the papers. The archive records it, because a source’s history is part of its evidence.' },
      {
        say: 'Then original order. Keep the papers as the family had them, even if they look messy. How someone filed things shows how they lived and thought.',
        board: {
          title: 'Protect and keep order',
          lines: [
            'Keep original order: do not reshuffle',
            'Pencil only; clean, dry hands',
            'Acid-free folders and boxes',
            'Ask before removing staples or clips',
          ],
        },
      },
      { say: 'Archives use pencil because ink cannot be erased and may bleed. Clean, dry hands are enough for most paper; gloves can make you clumsy and tear it.' },
      { say: 'Safety and care: use a clean table and pencil, and never tape or glue an old paper. If you see mold, stop and tell your supervisor. Do not clean it.' },
      {
        lab: {
          title: 'Processing the Pell box',
          at: 1,
          intro: 'Come to the source cases. Pilar has set out the Pell box on the table. Process it the way an archivist would.',
          steps: [
            {
              do: 'Log the accession',
              see: 'You write: Pell family, donor Ellen Pell Hale, gift on a spring morning, one box of letters and receipts, number 2026.014. The number goes in pencil on the box.',
            },
            {
              do: 'Look at the order of the papers',
              ask: 'The letters are tied in bundles by year, with receipts mixed in. What do you do?',
              replies: [
                'Sort them all by date and type',
                'Keep the family’s order and describe it',
                'Throw out the receipts',
              ],
              right: 1,
              why: 'The family’s order is evidence. You can add a finding aid to help researchers without rearranging the papers.',
            },
            {
              do: 'Check for hazards',
              ask: 'One letter has fuzzy gray spots that look like mold. What is the right move?',
              replies: [
                'Brush it off and carry on',
                'Stop, set it apart and tell your supervisor',
                'Seal it in a plastic bag yourself and file it',
              ],
              right: 1,
              why: 'Mold can spread and can harm people. A conservator or supervisor decides how to treat it. You protect the rest of the box and report.',
            },
            {
              do: 'Read a letter about a living person',
              see: 'One letter, from 1952, discusses a neighbor’s illness by name. The neighbor’s family still lives in town. You flag it for the archivist, who may restrict it for privacy.',
            },
          ],
          record: 'In your own words: what are two things you did not do, and why not?',
          after: 'Careful hands and honest records. Most of an archivist’s work is exactly that.',
        },
      },
      { say: 'Now describe the collection. A finding aid has a scope and content note: what is here, from when, and what it is good for. Researchers read it first.' },
      {
        say: 'Good notes are plain, specific and neutral. They say what a researcher will find, not how wonderful it is. Give dates, kinds of paper and subjects.',
        board: {
          title: 'A scope note',
          lines: [
            'What: letters, receipts, a ledger page',
            'Who: the Pell family of Riverton',
            'When: 1878 to 1952',
            'Useful for: mill life, family news, prices',
          ],
        },
      },
      {
        solve: {
          title: 'How much shelf space?',
          prompt: 'Archives measure collections in linear feet of shelf. A donation fills 6 boxes, and each box takes up 0.5 linear feet. How many linear feet is the collection?',
          answer: 3,
          tolerance: 0,
          unit: 'linear feet',
          hints: [
            'Multiply the boxes by the space each takes.',
            '6 × 0.5.',
          ],
          solution: '6 boxes × 0.5 linear feet = 3 linear feet. The figure goes in the finding aid under “extent,” so a researcher knows how big it is before visiting.',
          after: 'Extent tells a researcher how many days to plan for.',
        },
      },
      {
        check: {
          ask: 'Which scope-note sentence is best for a finding aid?',
          replies: [
            'These amazing letters will change history.',
            'Letters and receipts of the Pell family, 1878 to 1952, on mill life and family news.',
            'Some old papers from a family.',
          ],
          right: 1,
          why: 'The best note says what, who and when, and what the collection is useful for. “Amazing” is opinion, and “some old papers” helps no one.',
        },
      },
      {
        code: {
          title: 'Write a scope note',
          kind: 'write',
          prompt: 'Write a scope and content note of 40 to 80 words for the Pell Family Papers: letters and receipts, 1878 to 1952, about mill life in Riverton. Keep it plain and neutral.',
          starter: 'These old papers are amazing.',
          tests: [
            { name: 'Forty to eighty words', words: [40, 80] },
            { name: 'Names the family', uses: 'Pell' },
            { name: 'Gives the date range', uses: '1878' },
            { name: 'Names the kinds of papers', uses: 'letters' },
            { name: 'Says what it is useful for', uses: 'mill|family|research|prices|daily life' },
            { name: 'Stays neutral', lacks: '\\b(amazing|fascinating|incredible|wonderful|best)\\b' },
          ],
          hints: [
            'Start with what and who: letters and receipts of the Pell family.',
            'Give the dates, and say what a researcher can learn.',
            'Leave out opinions like amazing or fascinating.',
          ],
          solution: 'The Pell Family Papers contain letters, receipts and a ledger page created by the Pell family of Riverton between 1878 and 1952. The letters discuss family news, work at the family mill, rents and prices, and daily life in the town. The receipts record purchases and mill business. The papers are useful for research on small-town industry and household life. A few letters are restricted for privacy.',
          after: 'A researcher can decide in ten seconds whether to request the box.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why an archive keeps the original order and records provenance instead of just sorting everything neatly.',
          look: ['order', 'evidence', 'provenance', 'context', 'history'],
          model: 'How the papers were kept shows how the family lived and thought, so changing the order destroys evidence. Provenance records who made and owned them, which helps researchers judge them. A finding aid can help people search without rearranging anything.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we move to the gallery, where those papers become something visitors read: an exhibit label with a clear credit line.' },
    ],
    recap: [
      'Intake: accession number, deed of gift, rights and condition notes.',
      'Keep original order and record provenance; both are evidence.',
      'Use pencil, clean dry hands and acid-free folders; report mold and ask before removing fasteners.',
      'A scope note is plain and neutral: what, who, when and what it is useful for.',
    ],
    words: [
      { term: 'accession', means: 'Logging a new gift to an archive with a number' },
      { term: 'deed of gift', means: 'A signed paper transferring papers to an archive and stating rights' },
      { term: 'original order', means: 'Keeping papers in the order their creator kept them' },
      { term: 'scope and content note', means: 'A finding-aid summary of what a collection holds' },
      { term: 'linear feet', means: 'The shelf space a collection takes up' },
    ],
    homework: {
      deed: 'Make an inventory and scope note for a small box of papers',
      how: '1. Choose one small box or folder of papers at home that belongs to you or your family (ask first).\n2. Keep the order; do not remove staples or discard anything.\n3. List each item in a table: description, date, kind.\n4. Write a 40–80 word scope note: what, who, when, useful for.\n5. Save the inventory as a document and put it in the box.',
      link: 'https://www.loc.gov/preservation/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hist301-11',
    title: 'On the job: the exhibit label and its credits',
    minutes: 12,
    goals: [
      'Write a short exhibit label that visitors will actually read',
      'Credit sources and check rights before using an image',
      'Report your sources to a curator in a clear note',
    ],
    steps: [
      {
        say: 'Public historians work in museums, parks and historical societies. They turn research into something read in half a minute. Today you write a label.',
        board: {
          title: 'HIST 301 · Lesson 11: The exhibit label',
          lines: [
            'Case: the Riverton mill ledger goes on display',
            'Task: a short label and a credit line',
            'Check: facts, rights and respect',
            'Result: a source note for the curator',
          ],
        },
      },
      { say: 'A visitor gives a case about thirty seconds. Most labels run fifty to seventy-five words. Aim for that, and put the most interesting thing first.' },
      {
        say: 'Start with what the visitor sees, then what it shows, then why it matters. One idea per label. If you need two, make two labels.',
        board: {
          title: 'The shape of a label',
          lines: [
            'See: name the object in plain words',
            'Show: what it tells us about people',
            'Matter: why it is worth a look',
            'Credit: courtesy of the lender or archive',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening works best for the ledger’s label?',
          replies: [
            'This ledger is a primary source of the nineteenth century.',
            'Twelve shipments of flour, one line at a time: this clerk’s ledger counted every barrel.',
            'In 1880, a ledger was made.',
          ],
          right: 1,
          why: 'It begins with something concrete the visitor can see. The first option uses a term, primary source, that most visitors do not know. The third says almost nothing.',
        },
      },
      { say: 'Check each label against the object itself. Read the ledger’s pages, not just a note about them, so your claim matches what a visitor can see.' },
      {
        say: 'Write for everyone. Short sentences, plain words, and no jargon. If you must use a term like “provenance,” explain it in the same sentence.',
        board: {
          title: 'Plain words',
          lines: [
            'Short sentences; active verbs',
            'Say “bought” not “acquired”',
            'Explain any term the first time',
            'Read it aloud; trim what stumbles',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is best for a general visitor?',
          replies: [
            'The artifact’s provenance is well documented.',
            'The Pell family kept this ledger for three generations before giving it to the town.',
            'This was acquired thereafter.',
          ],
          right: 1,
          why: 'It uses plain words and a concrete fact. The first uses jargon with no explanation, and the third says nothing a visitor can picture.',
        },
      },
      { say: 'Accuracy comes before charm. Check every date and number against your sources. A single wrong number on a wall is read thousands of times.' },
      {
        say: 'Now credits and rights. A label says who lent or owns the object. An image may be protected by copyright even if it is easy to find online.',
        board: {
          title: 'Rights check',
          lines: [
            'Find the owner, not just a web copy',
            'Look for a rights statement or license',
            'U.S. federal government works are usually public domain',
            'Unsure? Ask the owner in writing',
          ],
        },
      },
      { say: 'A label stays on a wall for years. Before it goes up, someone else should read it for errors, tone and anything that might hurt a visitor.' },
      { say: 'Copyright rules differ by place and date, and I am not a lawyer. The owner or curator grants permission. You flag every image and ask early.' },
      {
        lab: {
          title: 'Checking before it goes on the wall',
          at: 1,
          intro: 'Come to the source cases. The ledger sits next to a draft label and a photo of the mill. Check the label before it is printed.',
          steps: [
            {
              do: 'Read the draft label',
              see: 'The draft says: “This ledger shows the mill shipped 300 barrels in 1880.” Remember the ledger itself records 12 shipments of 20 barrels.',
            },
            {
              do: 'Check the number against the ledger',
              ask: 'What should the label say?',
              replies: [
                '300 barrels, as the letter claims',
                '240 barrels, as the ledger records',
                'About a thousand barrels',
              ],
              right: 1,
              why: '12 × 20 = 240, and the label is about the ledger. The 300 came from a letter written to impress a lender. Use the evidence you are labeling.',
            },
            {
              do: 'Look at the mill photograph',
              ask: 'The photo came from a website with no credit. What do you do?',
              replies: [
                'Use it; it is online',
                'Find the owner and ask about rights before using it',
                'Crop the credit off',
              ],
              right: 1,
              why: 'Being online does not make it free to use. Tracing the owner, and asking, protects the museum and credits the maker.',
            },
            {
              do: 'Check the wording',
              see: 'A quoted letter calls a laborer by a slur common in 1880. You flag it. The curator may add a short context note, or leave out the word and say so, rather than put it on a wall without comment.',
            },
          ],
          record: 'In your own words: what are the three things you checked before this label could be printed?',
          after: 'Facts, rights and respect. Visitors never see those checks, which is how it should be.',
        },
      },
      {
        solve: {
          title: 'Planning the cases',
          prompt: 'An exhibit has 28 objects, one label each. A display case holds 5 objects. How many cases are needed?',
          answer: 6,
          tolerance: 0,
          unit: 'cases',
          hints: [
            'Divide 28 by 5.',
            'You cannot have part of a case, so round up.',
          ],
          solution: '28 ÷ 5 = 5.6, so five cases are not enough. You need 6 cases, and the last has only 3 objects.',
          after: 'Rounding up is part of exhibit planning too.',
        },
      },
      { say: 'Access matters: large type, strong contrast, and text readable from a wheelchair or a stroller. Many museums also post a text version online.' },
      {
        code: {
          title: 'Write the label',
          kind: 'write',
          prompt: 'Write a 45 to 75 word label for the Riverton mill ledger of 1880, which records 240 barrels in 12 shipments. Say what visitors see and what it shows. End with a line beginning “Courtesy of”.',
          starter: 'This ledger is a primary source.',
          tests: [
            { name: 'Forty-five to seventy-five words', words: [45, 75] },
            { name: 'Names the ledger', uses: 'ledger' },
            { name: 'Uses the correct figure', uses: '240' },
            { name: 'Ends with a credit line', uses: 'Courtesy of' },
            { name: 'Avoids puffery', lacks: '\\b(amazing|incredible|fascinating|unique)\\b' },
          ],
          hints: [
            'Open with something concrete the visitor sees in the case.',
            'Say what the ledger shows about people’s work, using 240 barrels.',
            'Finish with “Courtesy of” and the lender.',
          ],
          solution: 'Twelve shipments, written in a clerk’s neat hand. This ledger from the Riverton mill counted every barrel of flour that left the dock in 1880: 240 in all. Businesses kept pages like these so they could be paid, and today they show how much a small town made and sold. Courtesy of the Riverton Historical Society.',
          after: 'A visitor can read that in half a minute and learn something true.',
        },
      },
      { say: 'Last, tell the curator what you used. A source note lists each fact, its source and every image with its rights status, so someone can check you.' },
      {
        note: {
          prompt: 'Choose an object you own. Write the first sentence of a label for it that starts with what a visitor would see.',
          example: 'A dented tin lunchbox, its paint worn off at the corners, carried to work every day for twenty years.',
        },
      },
      { pause: PAUSE },
      { say: 'One more job to go: the research memo, the document a manager or client will read. It uses everything so far in one clear page.' },
    ],
    recap: [
      'A good label is 50–75 words: what you see, what it shows, why it matters.',
      'Check every fact against the source you are labeling, not a convenient one.',
      'Find the owner of every image and ask about rights; online does not mean free.',
      'Hand the curator a source note, and flag sensitive wording for a decision.',
    ],
    words: [
      { term: 'exhibit label', means: 'A short text beside an object telling visitors what it is' },
      { term: 'curator', means: 'The person who plans a museum collection or exhibit' },
      { term: 'credit line', means: 'A line naming who owns or lent an object or image' },
      { term: 'public domain', means: 'Works anyone may use because no copyright applies' },
      { term: 'rights statement', means: 'A note saying how an item may be used or copied' },
    ],
    homework: {
      deed: 'Write a 50–75 word label and a source note for one object',
      how: '1. Pick an object at home with a story: an heirloom, a tool, a photo.\n2. Write a 50–75 word label: what a visitor sees, what it shows, why it matters.\n3. Add a credit line naming the owner.\n4. Write a short source note: where each fact came from.\n5. Ask a friend to read the label; note one thing they were unsure of.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hist301-12',
    title: 'On the job: the one-page research memo',
    minutes: 13,
    goals: [
      'Plan research for a real question from a manager or client',
      'Bracket a date from evidence and say how sure you are',
      'Write a memo that leads with the answer',
    ],
    steps: [
      {
        say: 'Here is a task people get paid for. A city staffer asks: when was the old Riverton mill built? She needs one page by Friday, for a permit.',
        board: {
          title: 'HIST 301 · Lesson 12: The research memo',
          lines: [
            'Case: when was the old mill built?',
            'Task: find evidence, bracket the date',
            'Result: a one-page memo, answer first',
            'Tools: maps, directories, deeds, permits',
          ],
        },
      },
      { say: 'Start by sharpening the question. Ask her what the answer is for. A permit may need a year, or only “before 1900.” That decides how hard you dig.' },
      {
        say: 'Next, a plan. List the records that could show when a building went up, and where each lives. A short plan beats hours of wandering.',
        board: {
          title: 'Where a building leaves traces',
          lines: [
            'Fire insurance maps (Sanborn), by year',
            'City directories: who was at that address',
            'County deeds and tax records',
            'Building permits; local newspapers',
          ],
        },
      },
      {
        check: {
          ask: 'What is the first thing to do with the staffer’s request?',
          replies: [
            'Start searching at once',
            'Clarify what she needs the date for and by when',
            'Tell her it cannot be known',
          ],
          right: 1,
          why: 'The purpose sets how precise you must be. Asking in a minute can save a day of the wrong research.',
        },
      },
      { say: 'Be honest about limits at the start. Say what you can find by Friday and what would take longer, like a visit to the county office for deeds.' },
      { say: 'Sanborn maps were made for fire insurers. They show buildings, materials and uses block by block. The Library of Congress has many online, free.' },
      { say: 'City directories list people and businesses by address, often yearly. A mill missing in one year and present in a later one is bracketed.' },
      {
        say: 'Bracketing is the key skill: the building is absent from one record and present in another. The truth lies between, and you say so.',
        board: {
          title: 'Bracketing a date',
          lines: [
            '1885 map: no mill on the lot',
            '1895 map: the mill is there',
            'So built between 1885 and 1895',
            'Another source may narrow it',
          ],
        },
      },
      {
        lab: {
          title: 'Narrowing the date',
          at: 0,
          intro: 'Come to the demonstration table. Two pretend maps and a directory are laid out. Bracket the date the mill was built.',
          steps: [
            {
              do: 'Read the 1885 map',
              see: 'The lot beside the river is empty, marked only “vacant.” Nothing stands where the mill now does.',
            },
            {
              do: 'Read the 1895 map',
              ask: 'The 1895 map shows a three-story mill on the lot. What can you say?',
              replies: [
                'It was built in 1895',
                'It was built between 1885 and 1895',
                'It was built before 1885',
              ],
              right: 1,
              why: 'It was missing in 1885 and present in 1895, so it went up in between. A map does not say the day, only when it was drawn.',
            },
            {
              do: 'Open the 1890 city directory',
              ask: 'The directory lists “Dunn & Co., flour mill” at the address in 1890. What does that do to your bracket?',
              replies: [
                'Narrows it to 1885–1890',
                'Moves it to after 1895',
                'Changes nothing',
              ],
              right: 0,
              why: 'A business was running there in 1890, so the mill existed by then. The window is now five years, not ten.',
            },
            {
              do: 'Check a newspaper hint',
              see: 'An 1887 Riverton Courier notice says Dunn & Co. “will raise a new mill this spring.” That points to 1887 or 1888. Your bracket is now narrower and better supported.',
            },
          ],
          record: 'In your own words: which source narrowed the date most, and what would settle it for good?',
          after: 'Layers of evidence, each narrowing the window. That is the work.',
        },
      },
      {
        solve: {
          title: 'The size of the window',
          prompt: 'The mill is missing from the 1885 map and present in the 1895 map. The 1890 directory lists it. How many years wide is the window after you use the directory?',
          answer: 5,
          tolerance: 0,
          unit: 'years',
          hints: [
            'After the directory, the mill existed by 1890.',
            'Count from 1885 to 1890.',
          ],
          solution: 'The mill was absent in 1885 and running by 1890. 1890 − 1885 = 5 years. The map alone gave a 10-year window; the directory halved it.',
          after: 'Say the window out loud: between 1885 and 1890.',
        },
      },
      { say: 'You also keep a research log, as in lesson six. If the staffer asks how you know, you can show her the maps and pages in a minute.' },
      { say: 'Now the memo. Put the answer at the top. A busy reader may only read the first three lines, so they should be the three that matter most.' },
      {
        say: 'Then the evidence, in short bullets with notes, how sure you are, and what is still unknown. End with one clear next step.',
        board: {
          title: 'A one-page memo',
          lines: [
            'Question, in one line',
            'Short answer, with your confidence',
            'Evidence: the sources, briefly noted',
            'Gaps and a next step (a deed or permit)',
          ],
        },
      },
      { say: 'Standards: be accurate, say what you do not know, and handle private details in records with care. You inform; you do not give legal advice.' },
      {
        check: {
          ask: 'Your evidence supports “built between 1885 and 1890.” What does the memo say?',
          replies: [
            'The mill was built in 1887, for certain',
            'Most likely built between 1885 and 1890; a permit or deed would confirm',
            'It is impossible to know',
          ],
          right: 1,
          why: 'It states what the evidence supports, how sure you are and what would settle it. Overclaiming a year you cannot prove is the worst mistake a researcher makes.',
        },
      },
      {
        code: {
          title: 'Write the short answer',
          kind: 'write',
          prompt: 'The mill is missing from the 1885 Sanborn map, present on the 1895 map, and the 1890 directory lists Dunn & Co. there. Write the memo’s 2 to 4 sentence short answer for the staffer.',
          starter: 'The mill is old.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Gives the window', uses: '1885' },
            { name: 'Uses the directory', uses: '1890' },
            { name: 'Says between', uses: 'between' },
            { name: 'Says how sure you are', uses: 'likely|probably|confiden|moderate|certain|evidence' },
          ],
          hints: [
            'Lead with the answer: built between two years.',
            'Name the maps and the directory in a clause.',
            'End with how sure you are and what would confirm it.',
          ],
          solution: 'The mill was most likely built between 1885 and 1890. It is missing from the 1885 Sanborn map and appears on the 1895 map, and the 1890 city directory lists Dunn & Co. at its address. My confidence is moderate: a building permit or deed would pin down the year.',
          after: 'Answer first, then the reason, then the doubt. A staffer can use that today.',
        },
      },
      {
        note: {
          prompt: 'Think of a building you know. Write the question you would ask about its history and two records that might answer it.',
          example: 'When was my school built? The county deed record and an old city directory might show it.',
        },
      },
      { pause: PAUSE },
      { say: 'In the last unit you stop practicing for others and run a project of your own, start to finish. Begin thinking about a family or neighborhood story.' },
    ],
    recap: [
      'Clarify what the answer is for before you research.',
      'Bracket a date: absent in one record, present in a later one, and say where the truth lies.',
      'Lead the memo with the answer, then evidence, confidence, gaps and next step.',
      'Never claim more certainty than the evidence gives, and name what would settle it.',
    ],
    words: [
      { term: 'research memo', means: 'A short written answer to a question, with evidence' },
      { term: 'Sanborn map', means: 'A detailed fire insurance map showing each building in a town' },
      { term: 'city directory', means: 'A yearly list of residents and businesses by address' },
      { term: 'bracketing', means: 'Fixing a date between an earlier record and a later one' },
      { term: 'confidence', means: 'How sure the evidence lets you be' },
    ],
    homework: {
      deed: 'Write a one-page memo on a local building or place',
      how: '1. Choose a nearby building or place and write the question (for example, when was it built?).\n2. Find three sources: a map or photo, a directory or record, and a newspaper or local history.\n3. Bracket your answer and write down where each source places it.\n4. Write a one-page memo: question, short answer, evidence, confidence, gaps, next step.\n5. Save it as a document with your notes.',
      link: 'https://www.loc.gov/collections/sanborn-maps/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hist301-13',
    title: 'Your project: choose a question and plan it',
    minutes: 13,
    goals: [
      'Pick a question small enough to answer in four sittings',
      'Plan which sources you will use and where each lives',
      'Set up your project folder and your ground rules',
    ],
    steps: [
      {
        say: 'Now the project. For four lessons you will build one real thing: a case file on a story from your own family or neighborhood. It is yours to keep.',
        board: {
          title: 'HIST 301 · Lesson 13: Plan your project',
          lines: [
            'The project: a case file on one local story',
            'Lesson 13: question and plan',
            'Lesson 14: gather, interview and log',
            'Lessons 15 and 16: analyze, draft, finish',
          ],
        },
      },
      { say: 'The finished file holds a question, a source log, a short write-up with notes, and a bibliography. Four sittings of homework build it.' },
      {
        say: 'Everything starts with a question. A topic like “my family” is too big. A question like “why did my grandfather’s family move here?” can be answered.',
        board: {
          title: 'A good project question',
          lines: [
            'Specific: one person, place, object or event',
            'Answerable: sources exist and you can reach them',
            'Small: four short sittings, not four years',
            'Yours: you will want to know the answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which question fits a four-sitting project best?',
          replies: [
            'What is the history of my country?',
            'Why did my great-aunt open her shop on Main Street in 1962?',
            'Everything about my family',
          ],
          right: 1,
          why: 'It names one person, one place and one year, and people and records can answer it. The other two are far too big for four short sittings.',
        },
      },
      { say: 'A good question can change as you learn. That is fine. Write the first version now, and note any change and why, so your log tells the true story.' },
      { say: 'Some ideas: how a house or street changed. How a relative came to town. What a school building was used for. The story behind one object you own.' },
      { say: 'Then test it. Ask: who might remember this, and what records might exist? If you cannot name both, shrink the question or change it.' },
      {
        say: 'Now plan your sources. Aim for at least four, of at least three kinds, including one person to interview and one record, photo or object.',
        board: {
          title: 'The source plan',
          lines: [
            'A person: a relative or neighbor to interview',
            'A record: a deed, letter, certificate, map',
            'A picture or object: photo, tool, heirloom',
            'A secondary source: a local history or article',
          ],
        },
      },
      { say: 'Write each one down with where it lives and who to ask. For a person, ask a real date and time. For records, note which archive or website holds them.' },
      {
        say: 'Now ground rules, which matter as much as the research. The stories are about real people. Some are alive, and some details are private.',
        board: {
          title: 'Ground rules',
          lines: [
            'Ask permission before you interview or record',
            'Tell people how you will use what they say',
            'Leave out private health or money details',
            'You may share only what you have a right to share',
          ],
        },
      },
      {
        check: {
          ask: 'A relative mentions a neighbor’s illness during your interview. What do you do with it?',
          replies: [
            'Put it in the write-up; it is interesting',
            'Leave it out unless the neighbor’s family agrees',
            'Post it online at once',
          ],
          right: 1,
          why: 'Private health details are not yours to publish, and the neighbor cannot agree or object. Leaving it out costs your project little and protects a person.',
        },
      },
      {
        lab: {
          title: 'Scoping three questions',
          at: 0,
          intro: 'Come to the demonstration table. Three student questions are laid out. Decide which can become a project, and how to fix the others.',
          steps: [
            {
              do: 'Read the first question',
              ask: 'A student asks: “What was life like in the 1800s?” What is the fix?',
              replies: [
                'Keep it; it is interesting',
                'Shrink it to one place, year and group of people',
                'Add more years to cover everything',
              ],
              right: 1,
              why: 'It is far too wide. A single place, year and group, such as millers’ families in Riverton in 1880, gives sources you can actually find.',
            },
            {
              do: 'Read the second question',
              see: 'A student asks: “Did my grandmother like her job?” Nobody wrote that down, and she has passed away. The student rewrites it: “What did her pay stub and a coworker’s letter show about her job?”',
            },
            {
              do: 'Read the third question',
              ask: 'A student asks: “Why did the Riverton mill close in 1931?” Sources: a ledger, a letter and the town paper. Is it a good project question?',
              replies: [
                'Yes; it is specific and the sources exist',
                'No; mills are boring',
                'No; it needs ten more sources',
              ],
              right: 0,
              why: 'It names a place, an event and a year, and evidence is within reach. The student should still check that each source can really be reached.',
            },
          ],
          record: 'In your own words: which question will you aim at, and what is one source you can reach this week?',
          after: 'A narrow question you can answer beats a grand one you cannot.',
        },
      },
      {
        solve: {
          title: 'Budget your four sittings',
          prompt: 'You have 4 sittings of 40 minutes: 160 minutes. You plan 45 for the interview, 40 for records and 20 for logging. How many minutes are left for analysis and writing?',
          answer: 55,
          tolerance: 0,
          unit: 'minutes',
          hints: [
            'Add what you have planned: 45 + 40 + 20.',
            'Subtract that total from 160.',
          ],
          solution: '45 + 40 + 20 = 105 minutes planned. 160 − 105 = 55 minutes left for analysis and writing. That is tight, so keep the question small.',
          after: 'Plans always run long. Leave some slack.',
        },
      },
      { say: 'Name your files so you can find them in a year: project name, source number, date. “Pell_S3_letter_1880” beats “scan0042.”' },
      { say: 'Finally, set up a folder with a clear name, and put in it a notes page, a source log and a copy of your question. A tidy folder saves hours later.' },
      {
        code: {
          title: 'Write your question and plan',
          kind: 'write',
          prompt: 'Write your project question as one sentence ending in a question mark. Then write 1 to 4 sentences planning your sources: name at least three, including a person to interview.',
          starter: 'My family history.',
          tests: [
            { name: 'Contains a question', uses: '\\?' },
            { name: 'Plans an interview', uses: 'interview' },
            { name: 'Names a record, photo, letter or map', uses: 'record|document|photo|letter|map|certificate|deed|newspaper|object' },
            { name: 'Two to six sentences in all', sentences: [2, 6] },
            { name: 'Between thirty and one hundred twenty words', words: [30, 120] },
          ],
          hints: [
            'Start with your question: specific and answerable, ending with a question mark.',
            'Name the person you will interview and where you will find a record.',
            'Add a photo, object or local history as your third source.',
          ],
          solution: 'Why did my grandfather’s family move to Riverton in 1951? I will interview my grandfather about his memories of the move. I will look for his family’s deed or lease at the county office, and a photo of the first house. I will read a local history of the town to learn what jobs were open then.',
          after: 'That plan is small and doable. Keep a copy in your folder; it is your map for the next three lessons.',
        },
      },
      {
        note: {
          prompt: 'Write the three people or places you will ask for sources, and the day you will ask each.',
          example: 'Grandpa, Saturday. County office website, Sunday. Library local history shelf, Tuesday.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself. Next time we gather evidence and run the interview. Choose your question tonight while it is fresh.' },
    ],
    recap: [
      'A project question is specific, answerable, small and yours.',
      'Plan at least four sources of at least three kinds, including an interview and a record.',
      'Ground rules come first: permission, honest use and respect for private details.',
      'Budget your time and leave slack; set up a clearly named folder.',
    ],
    words: [
      { term: 'case file', means: 'A folder of questions, sources, notes and findings on one topic' },
      { term: 'scope', means: 'How big or small a question or project is' },
      { term: 'source plan', means: 'A list of the sources you will use and where each lives' },
      { term: 'consent', means: 'A person’s clear agreement to be interviewed or recorded' },
      { term: 'slack', means: 'Spare time left in a plan for things to run long' },
    ],
    homework: {
      deed: 'Write your project question, source plan and folder',
      how: '1. Choose a story from your family or neighborhood you can really research.\n2. Write your question in one sentence.\n3. List at least four sources of three kinds; for each, where it lives and who to ask.\n4. Ask one person for an interview and set a day and time.\n5. Make a project folder with a notes page and a source log, and save the plan in it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hist301-14',
    title: 'Your project: gather, interview and log',
    minutes: 14,
    goals: [
      'Run a short, respectful interview with an open question and a follow-up',
      'Log each source the moment you collect it',
      'Gather records and photos without damaging or misusing them',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You will interview a person, collect records and log every source. The log is your safety net, so we start with it.',
        board: {
          title: 'HIST 301 · Lesson 14: Gather and log',
          lines: [
            'Interview one person with their permission',
            'Collect a record, a picture or an object',
            'Log every source the moment you get it',
            'Copy, never cut or mark an original',
          ],
        },
      },
      {
        say: 'A source log is a table with one row per source. It takes a minute a source, and it feeds your notes, your bibliography and your honesty.',
        board: {
          title: 'Source log columns',
          lines: [
            'ID: S1, S2, S3',
            'What it is, and who made it',
            'Date made, and date you got it',
            'Where it is kept, and its kind (primary or not)',
            'Notes: caution, permissions, page',
          ],
        },
      },
      {
        say: 'Now the interview, which many students dread. Be calm. You are a curious listener, and most people enjoy being asked about their lives.',
        board: {
          title: 'Before the interview',
          lines: [
            'Ask permission; say what it is for',
            'They may skip any question or stop',
            'Pick a calm place; bring paper and a pen',
            'Record only if they agree',
          ],
        },
      },
      { say: 'Before you start, ask permission to take notes or record, and explain what the project is for. Say they may skip any question or stop at any time.' },
      {
        say: 'Ask open questions, which cannot be answered yes or no. Start with “tell me,” “how” or “what do you remember.” Then follow up on a detail they offer.',
        board: {
          title: 'Good interview questions',
          lines: [
            'Open: “What do you remember about the house?”',
            'Follow-up: “You said it smelled of bread. Why?”',
            'Not: “Was it a nice house?” (yes or no)',
            'Then listen; silence invites more',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the better interview question?',
          replies: [
            'Did you like living there?',
            'What was a normal day like in that house?',
            'It was crowded, wasn’t it?',
          ],
          right: 1,
          why: 'It cannot be answered with one word and does not put words in the person’s mouth. The third question leads the witness.',
        },
      },
      { say: 'After the interview, write the date, place and name at the top of your notes right away. Thank the person, and keep any promise you made.' },
      {
        check: {
          ask: 'Your relative says the shop opened “in the spring of ’62.” How do you log it?',
          replies: [
            'As proven fact',
            'As what they remember, to be checked against a record',
            'Leave it out, since memory is unreliable',
          ],
          right: 1,
          why: 'A memory is real evidence of what the person recalls and a lead to check. Do not call it proven, and do not throw it away either.',
        },
      },
      { say: 'Memory is not a recording. Treat what you hear as a lead, not a proven fact. Later you will check dates and names against records.' },
      {
        lab: {
          title: 'Logging three sources',
          at: 1,
          intro: 'Come to the source cases. Pilar has three new items from the Pell box for you to log: a letter, a photograph and an interview note.',
          steps: [
            {
              do: 'Log the letter',
              ask: 'The letter is signed “H. Pell” and dated March 3, 1880. Which row is best for your log?',
              replies: [
                'S1: letter, 1880, Pell',
                'S1: letter, Hannah Pell to Ruth Pell, March 3, 1880; Pell Papers, box 2, folder 5; primary',
                'S1: old paper',
              ],
              right: 1,
              why: 'It names the maker and the reader, the exact date, the address in the archive and the kind. That is what you need for a note later.',
            },
            {
              do: 'Log the photograph',
              see: 'A photo of the mill with the back marked in pencil: “mill, spring.” No year. Your log row says: S2: photograph, undated, pencil note on back “mill, spring”; maker unknown. Caution: date a guess.',
            },
            {
              do: 'Log the interview note',
              ask: 'Your notes from an interview with Ruth Hale give a year of 1952 for the move, but a record says 1953. What do you write?',
              replies: [
                'Fix the interview to match the record',
                'Log both as they are, flag the conflict and check later',
                'Delete the interview note',
              ],
              right: 1,
              why: 'Never change a source to make it agree. The conflict is a clue. Log both, mark it and look for a third source.',
            },
            {
              do: 'Check the habit',
              see: 'Pilar points to the pencil: “I log it on the table, before I leave the room. If I wait until tonight, I forget which was which.” The best moment to log is right away.',
            },
          ],
          record: 'In your own words: what is the one habit that saves a project, and why?',
          after: 'A minute of logging now saves an afternoon of guessing later.',
        },
      },
      { say: 'If you record, save the file at once and back it up. Name it with the person, the date and the project, and write down the length and what it covers.' },
      { say: 'Handling originals: copy, never cut, mark or glue. Photograph or scan a record. If it belongs to someone else, ask before you take it home.' },
      { say: 'If a photo shows people, note who they are and who owns the picture. Do not share photos of living people online without asking them first.' },
      { say: 'Many records are free or cheap: deeds, old maps, and birth, marriage and death records are often online. A public librarian can show you where.' },
      {
        solve: {
          title: 'Reading your log',
          prompt: 'Your source log has 8 entries, and 5 are primary sources. What percent of your sources are not primary?',
          answer: 37.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'First find how many are not primary: 8 − 5.',
            'Divide that number by 8, then multiply by 100.',
          ],
          solution: '8 − 5 = 3 sources are not primary. 3 ÷ 8 = 0.375, which is 37.5 percent. A mix of both kinds is healthy.',
          after: 'The log lets you check the balance of your own evidence.',
        },
      },
      {
        code: {
          title: 'Write interview questions',
          kind: 'write',
          prompt: 'Write three open interview questions for the person you will interview, one per line, each ending in a question mark. Do not start any with a yes-or-no word such as Did, Was, Is, Were, Do, Are, Have or Would.',
          starter: 'Was it a nice place?',
          tests: [
            { name: 'Three questions', count: '\\?', min: 3 },
            { name: 'Between fifteen and eighty words', words: [15, 80] },
            { name: 'None begins with a yes-or-no word', lacks: '(^|\\n)\\s*(Did|Was|Is|Were|Do|Does|Are|Have|Had|Would|Could)\\b' },
            { name: 'Asks about memory or detail', uses: 'remember|tell me|describe|like|how|what' },
          ],
          hints: [
            'Begin with What, How or Tell me about.',
            'Ask about one memory, one person and one place.',
            'Do not offer an answer in the question.',
          ],
          solution: 'What do you remember about the house you grew up in?\nHow did your family decide to move to Riverton?\nWhat was an ordinary Saturday like when you were ten?',
          after: 'Those will get you stories, not just yes and no.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you log a source the moment you get it, and why a conflict between two sources is not a problem.',
          look: ['log', 'forget', 'conflict', 'clue', 'check'],
          model: 'If I wait, I forget which source said what or where I found it. A conflict between sources is a clue, not an error: I log both and look for a third source to help me decide.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the real thing: run the interview and log at least four sources. Next lesson you will make sense of what you collected.' },
    ],
    recap: [
      'Log every source right away: ID, what, who, date, where, kind, notes.',
      'Ask permission, ask open questions, follow up on details and note the date and place.',
      'Treat memory as a lead; never change a source to match another.',
      'Copy, do not cut or mark originals, and ask before you take what is not yours.',
    ],
    words: [
      { term: 'source log', means: 'A table with one row for each source you collect' },
      { term: 'open question', means: 'A question that cannot be answered with yes or no' },
      { term: 'follow-up', means: 'A question that builds on something the person just said' },
      { term: 'leading question', means: 'A question that suggests the answer you want' },
      { term: 'transcript', means: 'A written copy of what was said in a recording' },
    ],
    homework: {
      deed: 'Interview one person and log four sources',
      how: '1. Ask permission, explain your project and set a short time (20–30 minutes) in a public or familiar place, or by phone.\n2. Ask your open questions; record only if they agree; take notes either way.\n3. Write the date, place and name at the top of your notes.\n4. Log at least four sources, with the interview as one: ID, what, who, date, where, kind, notes.\n5. Thank the person, and save everything in your project folder.',
      link: 'https://storycorps.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hist301-15',
    title: 'Your project: check, compare and draft',
    minutes: 14,
    goals: [
      'Compare your sources in a table and mark gaps and conflicts',
      'Draft paragraphs that give a claim, evidence and a note',
      'Check your own draft for unnoted claims and overreach',
    ],
    steps: [
      {
        say: 'You have a pile of evidence. Today you make sense of it and start the write-up, using the practice unit’s tools on your own sources.',
        board: {
          title: 'HIST 301 · Lesson 15: Check, compare, draft',
          lines: [
            'Table: claims against sources',
            'Mark agree, differ and only one',
            'Fill the gaps or say they are gaps',
            'Draft: claim, evidence, note',
          ],
        },
      },
      { say: 'Start with the comparison table from lesson seven. List each fact your question needs, such as the year, the place and the reason. One row each.' },
      {
        say: 'Then fill in what each source says. Leave a cell blank if a source is silent. Mark each row: agree, differ, or only one source.',
        board: {
          title: 'Your own table',
          lines: [
            'Fact: year of the move | Interview: 1952',
            'Record: 1953 | Photo: none',
            'Mark: differ, so check a third source',
            'Fact: why they moved | interview only',
          ],
        },
      },
      {
        check: {
          ask: 'Your interview says 1952 and a deed says 1953. What is the best next step?',
          replies: [
            'Trust the interview; the person was there',
            'Look for a third source and think about why they might differ',
            'Pick whichever is more convenient',
          ],
          right: 1,
          why: 'Both could be right: a move can span a year, or memory can slip. A third source and a reason for the difference are better than picking a side.',
        },
      },
      { say: 'Do not be discouraged by conflict. Almost every real project turns one up. It means you are looking closely, and it is often the best part.' },
      { say: 'Ask the sourcing questions of each source: who made it, how close, when, why. Your relative’s memory is warm and close. A deed is official and dry.' },
      { say: 'Ask whether any two sources are not independent. If your relative’s memory came from a family story, and so did another source, they count as one.' },
      { say: 'Look at the gaps too. If only one source supports an important claim, say so in the write-up, or look for another before you rely on it.' },
      {
        say: 'Now draft. Write one paragraph for each part of your answer. Each paragraph makes a claim, gives the evidence and puts a note after it.',
        board: {
          title: 'A paragraph that earns its claim',
          lines: [
            'Claim: the family moved in 1953 [1]',
            'Evidence: the deed is dated June 1953 [2]',
            'Caution: grandfather remembers 1952 [3]',
            'Hedge words: probably, suggests, appears',
          ],
        },
      },
      { say: 'Keep your notes as you write, not afterward. Put the number in as you type each claim, so you never have to hunt for where a fact came from.' },
      { say: 'Hedging is honesty, not weakness. “Probably” and “the deed suggests” tell the reader how sure you are. Overclaiming is the real weakness.' },
      {
        check: {
          ask: 'Which sentence overclaims, given one interview and one deed?',
          replies: [
            'The family probably moved in 1953, since the deed is dated then.',
            'The family definitely moved in 1953 and everyone agrees.',
            'The deed suggests 1953, though Grandpa remembers 1952.',
          ],
          right: 1,
          why: 'Two sources disagree, so “definitely” and “everyone agrees” claim more than the evidence gives. The other two sentences are honest about what is known.',
        },
      },
      {
        lab: {
          title: 'Checking a student draft',
          at: 0,
          intro: 'Come to the demonstration table. A student’s draft paragraph is laid out with its notes. Check it as your own work will be checked.',
          steps: [
            {
              do: 'Read the draft',
              see: 'It reads: “The Hales came to Riverton in 1953 because the mill was hiring. Many families did the same. The mill closed in 1931.” Only the first sentence has a note.',
            },
            {
              do: 'Find the contradiction',
              ask: 'What is wrong with the paragraph’s dates?',
              replies: [
                'Nothing is wrong',
                'The mill is said to hire in 1953 but closed in 1931',
                'The word “families” is too long',
              ],
              right: 1,
              why: 'A mill that closed in 1931 could not be hiring in 1953. Either the closing date or the reason is wrong, and a careful draft check catches it.',
            },
            {
              do: 'Check the notes',
              ask: 'The second sentence says “Many families did the same.” What does it need?',
              replies: [
                'A source for the claim, or it should be dropped',
                'Nothing; it is common knowledge',
                'A longer sentence',
              ],
              right: 0,
              why: '“Many families” is a claim about the town that someone must have counted or recorded. It needs a source or should be cut.',
            },
          ],
          record: 'In your own words: what are two checks you will run on your own draft?',
          after: 'Reading your draft as a stranger would is the fastest way to improve it.',
        },
      },
      {
        solve: {
          title: 'Count the missing notes',
          prompt: 'A draft has 14 factual claims. Three are common knowledge and need no note. Eight already have notes. How many claims still need a note?',
          answer: 3,
          tolerance: 0,
          unit: 'claims',
          hints: [
            'Take away the common-knowledge claims first.',
            '14 − 3 = 11 need notes. Subtract the 8 that have them.',
          ],
          solution: '14 − 3 = 11 claims need notes. 11 − 8 = 3 still need a note. Count them by hand before you hand any draft in.',
          after: 'A tally like this takes two minutes and prevents a plagiarism worry.',
        },
      },
      {
        code: {
          title: 'Draft a paragraph with notes',
          kind: 'write',
          prompt: 'Write one paragraph of 45 to 110 words about your project, or about a made-up move to Riverton in 1953. Give a claim, evidence and a hedge word, and put note markers [1] and [2] after your claims.',
          starter: 'The family moved in 1953.',
          tests: [
            { name: 'Forty-five to one hundred ten words', words: [45, 110] },
            { name: 'Uses note marker [1]', uses: '\\[1\\]' },
            { name: 'Uses note marker [2]', uses: '\\[2\\]' },
            { name: 'Uses a hedge word', uses: 'probably|likely|suggests|appears|seems|may|might' },
            { name: 'Names a source kind', uses: 'deed|interview|letter|photo|record|map|newspaper' },
          ],
          hints: [
            'State the claim, then name the source that supports it, with [1].',
            'Add a second piece of evidence or a caution with [2].',
            'Use probably or suggests where you are not certain.',
          ],
          solution: 'The Hale family probably moved to Riverton in the summer of 1953. A deed recorded that June names Ruth Hale’s father as the buyer of the house on Mill Street [1]. Her memory, recorded in an interview, places the move a year earlier, which suggests she may have remembered the family’s first visit, not the purchase [2]. A third record, such as a school roll, could settle it.',
          after: 'Claim, evidence, caution, next step. That is a historian’s paragraph.',
        },
      },
      {
        note: {
          prompt: 'List the one claim in your draft you are least sure of, and the source that would make you surer.',
          example: 'Least sure: the reason for the move. A letter or the employer’s record would help.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Before you hand in a draft, run a checklist. Pass it only when every line holds true.',
        board: {
          title: 'Draft checklist',
          lines: [
            'Every claim has a note, or is common knowledge',
            'No claim rests on one weak source alone',
            'Dates agree with each other',
            'Hedge words match the evidence',
          ],
        },
      },
      { say: 'Homework: build your table, write your paragraphs and note every claim. Next time we finish, show it and turn it into something for a résumé.' },
    ],
    recap: [
      'Build a table of facts against sources; mark agree, differ and only one.',
      'A conflict between sources calls for a third source and a reason, not a pick.',
      'Draft in claims, evidence and notes; hedge honestly and never overclaim.',
      'Check your draft for unnoted claims, contradictions and claims backed by one source.',
    ],
    words: [
      { term: 'claim', means: 'A statement you ask the reader to accept' },
      { term: 'hedge', means: 'A word that shows how sure you are, such as probably' },
      { term: 'overclaim', means: 'Saying more than your evidence supports' },
      { term: 'draft', means: 'A first version of writing, made to be improved' },
      { term: 'contradiction', means: 'Two statements that cannot both be true' },
    ],
    homework: {
      deed: 'Build your comparison table and draft 500 words with notes',
      how: '1. Make a table: each fact your question needs against each source; mark agree, differ or only one.\n2. For each conflict, write one possible reason and one source that could settle it.\n3. Draft 500–700 words answering your question, one claim per paragraph.\n4. Put a numbered note after every claim that is not common knowledge.\n5. Count your claims and notes; fix any gap. Save the table and draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hist301-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the file with a bibliography, summary and honest limits',
      'Share your work respectfully with the people who helped',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project, and of Historical Methods. You have a draft and a log. Now you finish it and learn how to show it.',
        board: {
          title: 'HIST 301 · Lesson 16: Finish and show',
          lines: [
            'Revise: read aloud, cut, fix notes',
            'Add: bibliography and a one-page summary',
            'Share: thank and give a copy to helpers',
            'Show: a résumé line and a 30-second story',
          ],
        },
      },
      { say: 'Revise in two passes. First for sense: read it aloud and fix anything that stumbles. Then for evidence: check each note against your log.' },
      { say: 'Say honestly what you could not find. A short limits paragraph, such as “the 1953 school roll was not available,” earns trust.' },
      {
        say: 'Add the bibliography. List each source once, in order by last name. Put the interview and archive items in too, drawn from your log.',
        board: {
          title: 'Finish the file',
          lines: [
            'Write-up: 500 to 700 words, with notes',
            'Bibliography: every source, by last name',
            'Source log: your table, cleaned up',
            'Summary: one page for a quick reader',
          ],
        },
      },
      {
        check: {
          ask: 'Your file mentions a source in a note but not in the bibliography. What is the fix?',
          replies: [
            'Nothing; notes are enough',
            'Add it to the bibliography, using your log',
            'Delete the note',
          ],
          right: 1,
          why: 'Every source you used belongs in both. The log makes it easy to fill in the details you need.',
        },
      },
      { say: 'Now the one-page summary: your question, a short answer with your confidence, three pieces of evidence and one limit. A busy reader reads this.' },
      {
        say: 'Sharing comes next. Thank the people you interviewed and give them a copy. Ask before you share their words more widely, such as online.',
        board: {
          title: 'Sharing with care',
          lines: [
            'Thank each person; offer them a copy',
            'Ask before posting names or quotes online',
            'Leave out private health and money details',
            'Credit every source and photo',
          ],
        },
      },
      {
        check: {
          ask: 'You want to post your project online with your aunt’s interview quotes. What first?',
          replies: [
            'Post it; she agreed to be interviewed',
            'Ask her whether she is comfortable with the quotes going online',
            'Change her name and post it',
          ],
          right: 1,
          why: 'Agreeing to be interviewed is not the same as agreeing to be published. Ask, and honor the answer.',
        },
      },
      { say: 'Keep the raw material too: your notes, scans and the recording, if they agreed. A project is stronger when its evidence can be shown on request.' },
      { say: 'Where does a project like this live? In a folder or a single PDF, with the summary on top. Keep a copy somewhere safe and name the files clearly.' },
      {
        say: 'On a résumé, a project becomes one or two lines. Start with a strong verb, say what you did, and give a number. Honest beats grand.',
        board: {
          title: 'A résumé line',
          lines: [
            'Researched a 1950s local move using 6 sources',
            'Interviewed a relative; logged all in a source log',
            'Wrote a 600-word case file with 8 cited notes',
            'Verb + what + number or result',
          ],
        },
      },
      {
        code: {
          title: 'Write a résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 12 to 35 words about your project. Begin with a strong verb, say what you did, and include at least one number.',
          starter: 'Responsible for family history.',
          tests: [
            { name: 'Between twelve and thirty-five words', words: [12, 35] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Begins with a strong verb', uses: '^\\s*(Researched|Interviewed|Wrote|Analyzed|Compiled|Built|Traced|Documented|Investigated|Cited|Created|Produced)\\b' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for' },
            { name: 'Mentions sources or evidence', uses: 'source|record|interview|archive|document|evidence' },
          ],
          hints: [
            'Start with a verb like Researched, Interviewed or Wrote.',
            'Say what you did: sources, interview, notes.',
            'Add a number: how many sources, notes or words.',
          ],
          solution: 'Researched a family’s 1953 move to Riverton using six sources, including an interview and a county deed, and wrote a 600-word case file with eight cited notes.',
          after: 'Specific, honest and checkable. A reader can picture the work.',
        },
      },
      { say: 'In an interview you may be asked, “Tell me about a project.” Use four beats: the situation, your task, what you did, and the result.' },
      {
        explain: {
          ask: 'Tell the story of your project in your own words, in about four sentences: the question, what you did, what you found and what you would do next.',
          look: ['question', 'sources', 'interview', 'found', 'next'],
          model: 'I wanted to know why my grandfather’s family moved here in 1953. I interviewed him, found a deed and a photo, and logged every source. The evidence suggests they moved for mill work, though one date conflicts. Next I would find a school roll to settle it.',
        },
      },
      {
        check: {
          ask: 'Which closing line in an interview story is strongest?',
          replies: [
            'It was fine, I guess.',
            'I found the move was in 1953, and I would check a school roll next to be sure.',
            'It taught me everything about history.',
          ],
          right: 1,
          why: 'It gives a result, shows honest limits and names a next step. The other two say nothing a listener can use.',
        },
      },
      { say: 'What next? HIST 302 takes these skills into a research paper. Local historical societies often need volunteers, and StoryCorps keeps oral histories.' },
      { pause: PAUSE },
      { say: 'You now do what historians, reporters and archivists do: check a source, weigh evidence, say how sure you are, and credit others. Well done.' },
    ],
    recap: [
      'Revise for sense, then for evidence; list every source in the bibliography.',
      'State your limits; honesty about gaps earns trust.',
      'Thank helpers, and ask before sharing their words or details more widely.',
      'Show the work as a clear summary, a résumé line with a number and a four-beat story.',
    ],
    words: [
      { term: 'bibliography', means: 'A list of every source used, in order by last name' },
      { term: 'limits', means: 'An honest account of what your evidence could not show' },
      { term: 'case file', means: 'The folder holding your question, log, write-up and sources' },
      { term: 'portfolio', means: 'A collection of your work to show others' },
      { term: 'résumé bullet', means: 'One short line describing something you did, with a result' },
    ],
    homework: {
      deed: 'Finish your case file, share it, and write your résumé line',
      how: '1. Revise your draft aloud, then check every note against your source log.\n2. Add a bibliography and a one-page summary: question, answer, three pieces of evidence, one limit.\n3. Give your interviewee a copy; ask before sharing it more widely.\n4. Write a résumé bullet and a four-sentence story of the project.\n5. Save it all as one PDF or folder and put it where you can find it.',
      link: 'https://storycorps.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A soldier’s letter home from 1944 and a 2015 biography of that soldier. For a question about what soldiers wrote to families, which is primary?',
    replies: [
      'The letter, written then by the soldier',
      'The biography, since it is newer and more complete',
      'Both are primary because both mention the war',
      'Neither, since letters are not evidence',
    ],
    right: 0,
    why: 'The letter was made at the time by someone living it. The biography is a later interpretation, however well researched.',
  },
  {
    ask: 'A 1950 magazine article describes 1850s farm life. You study how people in 1950 pictured the past. For that question the article is…',
    replies: [
      'Secondary, always, since it describes the past',
      'Tertiary, since it is in a magazine',
      'Primary, as evidence of 1950’s views',
      'Useless, since it is about another time',
    ],
    right: 2,
    why: 'A source’s kind depends on the question. For how 1950 pictured the past, the article is first-hand evidence.',
  },
  {
    ask: 'A finding aid reads “Series 3, Box 9, Folder 2: diaries, 1901–1905.” What do you do next?',
    replies: [
      'Assume it holds exactly one diary',
      'Request Box 9 and open Folder 2, noting the address for your citation',
      'Skip it, since it is not online',
      'Cite it without opening it',
    ],
    right: 1,
    why: 'It is an address. You request the box, read the folder, and keep the collection, box and folder for your note.',
  },
  {
    ask: 'A newspaper search for “fire” returns 40,000 hits. You study one city in 1871. What is the best next step?',
    replies: [
      'Add the city and a date limit, and try alternate spellings',
      'Read all 40,000',
      'Search again with “the”',
      'Give up on the database',
    ],
    right: 0,
    why: 'Limits for place and time, plus variant spellings, narrow toward your question. Reading everything is impossible, and “the” narrows nothing.',
  },
  {
    ask: 'A database finds nothing about a minor town. What may a careful historian conclude?',
    replies: [
      'Nothing was ever written about it',
      'Only that nothing digitized matched; archives may still hold records',
      'The town did not exist',
      'The search tool is broken',
    ],
    right: 1,
    why: 'Digitized collections are only part of what survives. An empty search is not proof of absence, so check archives and ask a librarian.',
  },
  {
    ask: 'A politician’s 1900 speech praises a new law. How should you read it?',
    replies: [
      'As the plain truth, since a speech is public',
      'As worthless, since politicians exaggerate',
      'As evidence of what he wanted voters to believe, checked against other sources',
      'As a secondary source',
    ],
    right: 2,
    why: 'Check author, audience and purpose. His bias shows what he was selling, which is evidence, and his claims need corroboration.',
  },
  {
    ask: 'Two independent sources, a diary and a tax record, agree that a village lost a third of its people in one winter. What does this give you?',
    replies: [
      'Proof that no other cause matters',
      'Nothing, since they are different kinds',
      'A guess only',
      'A stronger basis for the claim, since the two sources do not depend on each other',
    ],
    right: 3,
    why: 'Independent sources that agree support a claim more than either alone. That is corroboration, though you still ask what each might miss.',
  },
  {
    ask: 'Which is the correct Chicago first note for a book?',
    replies: [
      'Marlowe, Ada. Harvest Towns. Chicago: Prairie Press, 2010.',
      'Ada Marlowe, Harvest Towns (Chicago: Prairie Press, 2010), 45.',
      '“Ada Marlowe,” Harvest Towns, Prairie Press 2010 p. 45',
      'Harvest Towns, 45.',
    ],
    right: 1,
    why: 'A first note gives the author as First Last, the title, then (place: publisher, year) and the page. The first option is a bibliography entry.',
  },
  {
    ask: 'A student changes six words in an author’s sentence but keeps its structure and adds no note. This is…',
    replies: [
      'Fine, because the words are different',
      'Common knowledge',
      'Only a problem if someone notices',
      'Plagiarism by close paraphrase, because the idea and shape are the author’s',
    ],
    right: 3,
    why: 'Swapping words is not paraphrase. Quote with a note, or restate in your own structure and still cite the idea.',
  },
  {
    ask: 'Which statement most likely needs a footnote?',
    replies: [
      'The Declaration of Independence was signed in 1776.',
      'Many people use calendars.',
      'In 1880, 62 percent of the county’s farms had a mortgage.',
      'The United States has fifty states.',
    ],
    right: 2,
    why: 'A specific figure is someone’s finding, and the reader needs to check it. The others are common knowledge.',
  },
  {
    ask: 'An archive’s photo of a street has a card typed decades later: “about 1890.” How should you treat the card?',
    replies: [
      'As a primary source from 1890',
      'As a later layer that may be a guess; ask how the date was known',
      'As always correct, since archivists wrote it',
      'As proof the photo is fake',
    ],
    right: 1,
    why: 'The picture is primary, but a caption added later is a separate layer made by someone who was not there. Ask what the date rests on.',
  },
  {
    ask: 'A newspaper search for “strike” returns 6,000 hits. You study one town in 1919. Which change narrows it best?',
    replies: [
      'Add the word “the”',
      'Search “strike” again in capital letters',
      'Give up on the database',
      'Add the town, a 1919 date range and a quoted phrase',
    ],
    right: 3,
    why: 'Place, date and an exact phrase each cut away results that cannot answer your question. “The” and capital letters narrow nothing.',
  },
  {
    ask: 'Two papers print nearly the same story about a robbery. A student says they corroborate each other. What is the catch?',
    replies: [
      'They may have copied one wire report, so they are one source',
      'Papers can never corroborate each other',
      'Two papers always count as two sources',
      'Only the longer story counts',
    ],
    right: 0,
    why: 'Corroboration needs independent sources. If both trace back to the same report, you have one voice heard twice.',
  },
  {
    ask: 'A letter says a mill shipped 300 barrels. The ledger shows 12 shipments of 20 barrels. How should you report it?',
    replies: [
      'Trust the letter; the writer was there',
      'Throw out both sources',
      'About 240 by the ledger, noting the letter’s higher claim and its purpose',
      'Average them, about 270',
    ],
    right: 2,
    why: 'The ledger is a business record with no reason to boast, so 240 is the better figure. The letter was written to impress a lender, so say why it differs.',
  },
  {
    ask: 'You are choosing a question for four short sittings of research on your own family. Which is the best fit?',
    replies: [
      'What is the story of everyone in my family?',
      'Why did my great-aunt open her shop on Main Street in 1962?',
      'What is the history of immigration?',
      'Was my family good?',
    ],
    right: 1,
    why: 'It is specific, answerable and small, and people and records exist to answer it. The others are too wide or cannot be answered from evidence.',
  },
  {
    ask: 'A fact-checker finds a shared photo’s earliest source is a 1913 newspaper that places it in a different city than the post claims. The best rating is…',
    replies: [
      'Confirmed, since it is a real 1913 photo',
      'Fake, so delete everything',
      'Not worth rating',
      'Caption wrong: year supported, city contradicted, with the evidence shown',
    ],
    right: 3,
    why: 'Honest ratings have shades. The year holds up and the place fails, so say exactly that and show the trail.',
  },
  {
    ask: 'A family donates letters tied in bundles by year, with receipts mixed in. What does the archive assistant do?',
    replies: [
      'Keep the original order and describe it in the finding aid',
      'Sort everything by topic',
      'Untie the bundles and file by date',
      'Discard the receipts',
    ],
    right: 0,
    why: 'The order the creator kept is evidence of how they lived and thought. A finding aid can help researchers without rearranging anything.',
  },
  {
    ask: 'A museum draft uses a photo copied from a website with no credit. What should the assistant do?',
    replies: [
      'Use it, since it is online',
      'Crop off the website’s name',
      'Trace the owner and ask about rights before using it',
      'Credit it as “from the internet”',
    ],
    right: 2,
    why: 'Being online does not make a picture free to use. Finding the owner and asking protects the museum and credits the maker.',
  },
  {
    ask: 'A mill is missing from an 1885 map and present on an 1895 map; an 1890 directory lists the business at its address. What does the memo say?',
    replies: [
      'Built in 1890, for certain',
      'Most likely built between 1885 and 1890; a permit or deed would confirm',
      'Built in 1895',
      'The date cannot be known',
    ],
    right: 1,
    why: 'The evidence brackets the date, and a memo says what it supports, how sure you are and what would settle it. Claiming a certain year overclaims.',
  },
  {
    ask: 'Before you interview a relative and record the talk for your project, what should you do?',
    replies: [
      'Ask permission and explain how you will use the recording',
      'Record quietly so the talk stays natural',
      'Skip permission, since it is family',
      'Promise to post it online',
    ],
    right: 0,
    why: 'Consent comes first, and people may skip questions or stop at any time. Say how you will use it, and ask again before sharing it more widely.',
  },
];
