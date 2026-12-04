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
];
