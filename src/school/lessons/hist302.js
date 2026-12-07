// HIST 302 — Senior Research Seminar. Professor Dov Pakulski, the Archive Room
// (the Atheneum). Choosing a question; building a literature review; argument
// and evidence in the draft; revising, presenting and defending a thesis. Its
// stations: 0 the demonstration table (sorting questions, sorting books into
// schools, claim / evidence / analysis, a mock defense), 1 the source cases.
// The skills it uses (sources, searching, bias, citing) are HIST 301's; the
// periods are HIST 101–203. Every author and book named in a lesson is invented
// for the exercise, and says so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hist302-1',
    title: 'Choosing a question you can answer',
    minutes: 13,
    goals: [
      'Turn a broad topic into a focused research question',
      'Test a question for size, evidence and significance',
      'Plan a project you can finish in the time you have',
    ],
    steps: [
      {
        say: 'Welcome to the seminar. For the next four lessons you build one piece of research, start to finish. It begins with the hardest part: the question.',
        board: {
          title: 'HIST 302 · Lesson 1: Choosing a question',
          lines: [
            'A topic is a subject. A question is a puzzle.',
            'Good questions are answerable, narrow and arguable',
            'They matter to someone beyond you',
            'Check the sources before you commit',
          ],
        },
      },
      { say: 'Students usually begin with a topic: the railroads, the Cold War, medieval cities. A topic tells you where to look. It does not tell you what to find.' },
      {
        say: 'A research question is a puzzle your evidence can solve. It usually asks “how” or “why.” A “what” or “did” question often gets only a list or a yes.',
        board: {
          title: 'From topic to question',
          lines: [
            'Topic: railroads',
            'Narrower: farmers and railroads in the Midwest, 1870s',
            'Question: why did Midwest farmers who relied on railroads',
            'organize against railroad rates in the 1870s?',
          ],
        },
      },
      { say: 'Notice what narrowed it: a group of people, a place and a span of years. Each limit makes the question smaller and the answer deeper.' },
      { say: 'Where do good questions come from? Often from surprise: a source that does not fit the usual story, or two books that disagree.' },
      {
        check: {
          ask: 'Which is the best research question?',
          replies: [
            'What was the Civil War?',
            'Did the Civil War end slavery?',
            'Why did some border-state farmers stay loyal to the Union in 1861?',
          ],
          right: 2,
          why: 'It has a group, a place and a time, and it asks why, so it needs an argument. The first is a whole subject and the second is nearly a yes or no.',
        },
      },
      {
        say: 'Questions grow out of reading. Keep a list of the things that puzzle you as you read.',
        board: {
          title: 'Where questions come from',
          lines: [
            'A source that does not fit the usual story',
            'Two scholars who disagree',
            'A group left out of the books',
            'A “why” nobody has answered',
          ],
        },
      },
      { say: 'Now test any question four ways. Can I reach the evidence? Is it narrow enough? Can people disagree about the answer? And does it matter?' },
      {
        say: 'That last test is called “so what?” A good answer to it need not change the world. It should shed light on something larger than the case itself.',
        board: {
          title: 'The four tests',
          lines: [
            'Evidence: can I reach sources that answer it?',
            'Size: narrow in time, place and group',
            'Arguable: reasonable people might differ',
            'So what? It shows something bigger than itself',
          ],
        },
      },
      { say: 'Evidence is the test beginners skip. A great question with no sources is a dead end. Before you commit, find three primary sources you can reach.' },
      {
        check: {
          ask: 'A student wants to study “women in medieval Europe.” What narrows it best?',
          replies: [
            'Add more topics, such as men and children',
            'Choose a group, place and years, like widows who ran workshops in one city, 1300–1400',
            'Make it about every century',
          ],
          right: 1,
          why: 'A group, a place and a span of years shrink the question to something you can finish. Adding topics or centuries makes it bigger, not better.',
        },
      },
      { say: 'Let us practice on sample student questions. Some are good, some need work. You will tell which is which.' },
      {
        lab: {
          title: 'The question clinic',
          at: 0,
          intro: 'Come to the demonstration table. Four student questions are laid out on cards. We test each one against the four tests.',
          steps: [
            {
              do: 'Card one: “What was the Black Death?”',
              ask: 'Which test does this question fail first?',
              replies: ['Evidence', 'Size: it is a whole subject you could answer from an encyclopedia', 'So what?'],
              right: 1,
              why: 'It is far too big and has a ready-made answer. A research question should need an argument that no encyclopedia entry already gives.',
            },
            {
              do: 'Card two: “Did Napoleon lose at Waterloo?”',
              see: 'It is a yes-or-no question with a settled answer. Nobody disputes the answer, so there is nothing to argue. It fails the “arguable” test.',
            },
            {
              do: 'Card three: a question with no sources',
              ask: 'A student asks why a village’s women organized in 1350. She finds no records of the village at all. What now?',
              replies: [
                'Keep the question and write it without evidence',
                'Change the village or the question to one the sources can answer',
                'Make up what the records likely said',
              ],
              right: 1,
              why: 'A question you cannot support with evidence has to change. Adjust the place, the time or the group to something with surviving records. Inventing evidence is never an option.',
            },
            {
              do: 'Card four: a strong question',
              see: 'Why did textile workers in one New England town strike in the 1830s while neighbors did not? It has a group, a place, a time and a puzzle, and mill records and newspapers survive.',
            },
          ],
          record: 'In your own words: which of the four tests do you find hardest to pass, and why?',
          after: 'You just did what an advisor does in the first meeting. Most projects are saved or sunk right here.',
        },
      },
      {
        solve: {
          title: 'How many boxes can you read?',
          prompt: 'You have 12 weeks and 5 hours a week to read primary sources. A box of letters takes about 4 hours (an estimate). How many whole boxes can you read?',
          answer: 15,
          hints: [
            'First find your total reading hours: 12 weeks times 5 hours.',
            '60 hours in all. Divide by 4 hours a box.',
          ],
          solution: '12 × 5 = 60 hours. 60 ÷ 4 = 15 boxes. If your question needs 40 boxes, narrow it. Scope is a time budget.',
          after: 'Realistic scope is not a retreat. It is how finished projects get finished.',
        },
      },
      {
        code: {
          title: 'Sharpen a topic',
          kind: 'write',
          prompt: 'Turn the topic “railroads” into one research question. Give it a group of people, a place and a span of years, and make it ask “how” or “why.” Write the question only.',
          starter: 'What were railroads?',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Asks how or why', uses: '^\\s*(How|Why)\\b', flags: 'i' },
            { name: 'Names a span of years', uses: '\\b1[5-9]\\d\\d\\b|\\b20\\d\\d\\b|\\b1[5-9]\\d0s\\b' },
            { name: 'Ends as a question', uses: '\\?\\s*$' },
            { name: 'Between 12 and 40 words', words: [12, 40] },
          ],
          hints: [
            'Begin with “How” or “Why,” then name who you are studying.',
            'Add a place and a time, such as a region and a decade.',
            'Make sure it asks for an explanation, not a fact.',
          ],
          solution: 'Why did farmers in the Midwest who depended on the railroads organize against their freight rates in the 1870s?',
          review: 'A good answer names a group, a place and years, asks how or why, and could be argued either way. It should not be answerable by a single fact.',
          after: 'That question can be researched. Notice how much smaller and richer it is than the topic.',
        },
      },
      {
        note: {
          prompt: 'Write a topic that interests you, then turn it into a how or why question with a group, a place and a time.',
          example: 'Topic: women in World War II. Question: how did women factory workers in Detroit reshape their jobs, 1942–1945?',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the tools: a puzzle, four tests and a time budget. Pick the question you can actually finish, not the one that sounds grandest.' },
      { say: 'Your question will change as you read. That is normal and healthy. Call it a working question, and keep a short log of how it shifts.' },
    ],
    recap: [
      'A topic is a subject; a research question is a puzzle that asks how or why.',
      'Narrow by group, place and time until you can finish the work.',
      'Test a question for evidence, size, arguability and “so what?”',
      'Treat your first question as a working question; it will change.',
    ],
    words: [
      { term: 'research question', means: 'A focused puzzle your evidence can help solve' },
      { term: 'topic', means: 'A broad subject area, not yet a question' },
      { term: 'scope', means: 'How much time, place and material your project covers' },
      { term: 'working question', means: 'A question you expect to refine as you read' },
      { term: 'significance', means: 'Why the answer matters beyond the single case' },
    ],
    homework: {
      deed: 'Write a research question and test it four ways',
      how: 'Choose a historical topic. Write three draft questions, pick the best, and test it for evidence, size, arguability and “so what?” Find three real sources you could reach for it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hist302-2',
    title: 'Building a literature review',
    minutes: 13,
    goals: [
      'Explain what a literature review is for',
      'Group scholars by their arguments, not one by one',
      'Find the gap your project can fill',
    ],
    steps: [
      {
        say: 'You have a question. Before you chase evidence, find out who has already asked it. This map of earlier scholarship is called a literature review.',
        board: {
          title: 'HIST 302 · Lesson 2: The literature review',
          lines: [
            'Literature: what scholars have already written',
            'Review: sort it by argument and find the gap',
            'Not a pile of summaries',
            'It shows where your project fits',
          ],
        },
      },
      { say: 'Historians call the body of writing on a subject its historiography: the history of the history. Every field has debates, and your project joins one.' },
      { say: 'Reading it does three jobs. It keeps you from reinventing an old argument. It teaches the terms others use. It shows where you can add something.' },
      {
        say: 'Start with the best recent book or article on your topic. Read its footnotes and bibliography. Then search for the authors that keep appearing.',
        board: {
          title: 'Where to look',
          lines: [
            'Library catalog: recent books on your topic',
            'JSTOR, Project MUSE: journal articles',
            'Google Scholar: “cited by” leads to newer work',
            'Footnotes of a good book: the shortcut',
          ],
        },
      },
      { say: 'You cannot read every page of every book. Read the introduction and conclusion first, then the table of contents, then only the chapters you need.' },
      {
        check: {
          ask: 'You have 30 minutes for a book you may need. What is the best first move?',
          replies: [
            'Read it cover to cover',
            'Read the introduction and conclusion to find its argument',
            'Skim only the index',
          ],
          right: 1,
          why: 'Historians state their argument early and sum it up at the end. Those pages tell you quickly whether to read more closely, and which chapters you need.',
        },
      },
      { say: 'Pay attention to the word “peer-reviewed.” It means other experts read the work before it was published. It is a good sign, not a guarantee.' },
      { say: 'Take notes with the citation attached the first time. Write the author’s main argument in one sentence, the evidence used, and one thing you doubt.' },
      {
        say: 'Now the key move. A weak review goes book by book: “Smith says this. Jones says that.” A strong one sorts scholars into groups by what they argue.',
        board: {
          title: 'Weak and strong reviews',
          lines: [
            'Weak: summary of each book in turn',
            'Strong: groups of scholars by argument',
            'Show where groups agree and disagree',
            'End by naming what is still missing',
          ],
        },
      },
      {
        say: 'A review has a simple shape: open with the debate, give each group of scholars a paragraph, and end by naming what is still missing.',
        board: {
          title: 'Shape of a review',
          lines: [
            'Opening: the question and the debate',
            'One paragraph per group of scholars',
            'Where the groups agree and clash',
            'Close: the gap your project fills',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence best opens a literature review?',
          replies: [
            'Historians disagree about why farmers organized, and offer three explanations.',
            'Smith’s book has 300 pages and was published in 1999.',
            'I read many books about farmers.',
          ],
          right: 0,
          why: 'It names the debate and promises a map of the positions. The others report on one book or on your reading, not on the argument.',
        },
      },
      { say: 'Let us practice on three books. Their authors are invented for the exercise, but the sorting is exactly what you will do.' },
      {
        lab: {
          title: 'Sorting three invented books',
          at: 0,
          intro: 'Come to the demonstration table. Three books on one invented question lie here. The authors are made up for this exercise.',
          steps: [
            {
              do: 'Read Marlowe’s summary',
              see: 'Ada Marlowe argues that farmers organized because freight rates were unfair. Her evidence is rate tables and farmers’ letters from the 1870s.',
            },
            {
              do: 'Read Hale’s summary',
              see: 'Tom Hale argues that rates mattered less than debt and falling crop prices. He says the railroads were a convenient target for a wider anger.',
            },
            {
              do: 'Read Okafor’s summary',
              see: 'Ngozi Okafor argues that farmers’ clubs offered social life and shared knowledge, and that organizing grew from community before it was about rates.',
            },
            {
              do: 'Sort the three',
              ask: 'How should a literature review group them?',
              replies: [
                'By the author’s last name, A to Z',
                'By argument: rates, debt and prices, community',
                'By page count, longest first',
              ],
              right: 1,
              why: 'A review shows the debate. Each book offers a different cause, so you group and compare by cause, not by author or length.',
            },
            {
              do: 'Look for the gap',
              ask: 'None of the three uses women’s letters or women’s clubs. What is that?',
              replies: [
                'A gap a new project could fill',
                'Proof women were not involved',
                'A flaw that ends the debate',
              ],
              right: 0,
              why: 'A gap is something the existing work does not address. It is not proof of absence, but it can justify a new question, if sources exist to answer it.',
            },
          ],
          record: 'In your own words: what did the three books disagree about?',
          after: 'You just built the skeleton of a literature review: groups, a debate and a gap.',
        },
      },
      {
        solve: {
          title: 'Triage the reading list',
          prompt: 'You find 40 articles. Reading abstracts rules out 3 of every 4. Of the articles left, 3/5 need a full careful read. How many articles do you read fully?',
          answer: 6,
          hints: [
            'If 3 of 4 are ruled out, 1 of 4 stays: 40 ÷ 4.',
            '10 stay. Now take 3/5 of 10.',
          ],
          solution: '40 ÷ 4 = 10 articles remain. 3/5 of 10 = 6 articles to read fully. Triage turns a mountain into a week’s work.',
          after: 'Abstracts are your friend. Use them to decide what to read.',
        },
      },
      {
        code: {
          title: 'Write a synthesis paragraph',
          kind: 'write',
          prompt: 'Using the three invented summaries (Marlowe: unfair rates; Hale: debt and prices; Okafor: community), write one paragraph of 3 to 6 sentences that compares them. Name all three authors.',
          starter: 'Marlowe says rates were unfair. Hale says debt mattered.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names Marlowe', uses: 'Marlowe' },
            { name: 'Names Hale', uses: 'Hale' },
            { name: 'Names Okafor', uses: 'Okafor' },
            { name: 'Shows contrast', uses: '\\b(while|whereas|however|but|in contrast|by contrast|unlike)\\b', flags: 'i' },
          ],
          hints: [
            'Group them by cause, not one summary after another.',
            'Use a contrast word such as while, whereas or however.',
            'End with what none of them explains, the gap.',
          ],
          solution: 'Historians disagree about why farmers organized. Marlowe stresses unfair freight rates, while Hale argues that debt and falling crop prices mattered more and that the railroads were a convenient target. Okafor, by contrast, finds the roots in community life, since farmers’ clubs came before the fight over rates. None of them looks closely at the women who joined, which leaves a gap for new work.',
          review: 'A strong paragraph groups the authors by argument and contrasts them, rather than summarizing each in turn. It ends by naming what is still unexplained.',
          after: 'That is a literature review in miniature. Grow it to three pages and you have the real thing.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why group a literature review by argument instead of summarizing book by book?',
          look: ['debate', 'argument', 'compare', 'gap', 'disagree'],
          model: 'Grouping by argument shows the debate: where scholars agree, where they disagree and what is missing. A book-by-book summary just lists. Sorting by argument also leads to the gap your own project can fill.',
        },
      },
      { pause: PAUSE },
      { say: 'Be fair to the scholars you review. Describe each argument the way its author would, before you say where you differ.' },
      { say: 'Keep a running bibliography as you read. It will become your list of works cited, and it saves you from a frantic night before the deadline.' },
    ],
    recap: [
      'A literature review maps what scholars have argued about your question.',
      'Find sources through recent books, their footnotes and scholarly databases.',
      'Group scholars by argument, show the debate and name the gap.',
      'Read strategically: introduction and conclusion first, with citations noted as you go.',
    ],
    words: [
      { term: 'literature review', means: 'A survey of earlier scholarship that shows the debate and the gap' },
      { term: 'historiography', means: 'The history of how historians have written about a topic' },
      { term: 'scholarly article', means: 'A journal piece, reviewed by experts, that argues from evidence' },
      { term: 'gap', means: 'Something earlier scholarship has not examined' },
      { term: 'synthesis', means: 'Combining sources into a view that shows how they relate' },
    ],
    homework: {
      deed: 'Find and sort five scholarly sources on your question',
      how: 'Search your library’s catalog and JSTOR or Google Scholar. Pick five books or articles. For each, write the argument in one sentence, then group the five by argument and name one gap.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hist302-3',
    title: 'Argument and evidence: drafting the paper',
    minutes: 14,
    goals: [
      'Write a thesis that makes an arguable claim',
      'Build paragraphs that move from claim to evidence to analysis',
      'Meet a counterargument instead of hiding it',
    ],
    steps: [
      {
        say: 'You have a question and a map of the debate. Now you need an answer. A history paper is an argument: a claim, backed by evidence, explained.',
        board: {
          title: 'HIST 302 · Lesson 3: Drafting',
          lines: [
            'Thesis: your answer, as an arguable claim',
            'Each paragraph: claim, evidence, analysis',
            'Meet the counterargument fairly',
            'Conclusion: say what it all shows',
          ],
        },
      },
      { say: 'A thesis is your answer to the question, in one or two sentences. It is not a topic and not a fact. It is a claim someone could reasonably doubt.' },
      {
        say: 'A strong thesis often has a “because.” It says what happened and why, so the paper has a path to follow.',
        board: {
          title: 'Thesis, weak and strong',
          lines: [
            'Weak: This paper is about farmers and railroads.',
            'Weak: Railroads were important to farmers.',
            'Strong: Midwest farmers organized in the 1870s because',
            'railroad rates tied their income to distant prices.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is a thesis?',
          replies: [
            'In 1874 Iowa passed a railroad law.',
            'This essay discusses railroad laws.',
            'State railroad laws of the 1870s mattered because they gave farmers a political voice.',
          ],
          right: 2,
          why: 'It makes a claim someone could dispute and says why it matters. The first is a fact and the second only announces a topic.',
        },
      },
      { say: 'Your thesis is a promise. Every paragraph that follows has to help keep it, or it does not belong in the paper.' },
      { say: 'Now the body. Each paragraph makes one point, and you can build it in three moves: the claim, the evidence and the analysis.' },
      {
        say: 'Claim: the point, in a topic sentence. Evidence: a quote, number or detail from a source. Analysis: what it shows, and why it supports the claim.',
        board: {
          title: 'The paragraph recipe',
          lines: [
            'Claim: the point, in the first sentence',
            'Evidence: a source, with its citation',
            'Analysis: what it shows and why it matters',
            'Link back to your thesis',
          ],
        },
      },
      {
        say: 'Evidence comes in kinds: a quotation, a number, a described event, a picture. Choose what best shows your point, and say where it came from.',
        board: {
          title: 'Using evidence',
          lines: [
            'Quote when the exact words matter',
            'Paraphrase when only the idea matters',
            'Always cite, quoted or not',
            'Introduce each source: who, when, why it counts',
          ],
        },
      },
      { say: 'Most weak drafts stop after the evidence. A quotation does not explain itself. Your reader needs you to say what to notice in it.' },
      {
        lab: {
          title: 'Claim, evidence, analysis',
          at: 0,
          intro: 'Come to the demonstration table. A student paragraph is cut into sentences on cards. Name the job of each. The sources are invented.',
          steps: [
            {
              do: 'Card one: “Farmers felt cheated by the railroads.”',
              ask: 'What is this sentence doing?',
              replies: ['Evidence', 'Claim: it states the paragraph’s point', 'Analysis'],
              right: 1,
              why: 'It states the point the paragraph will prove. It comes first, so the reader knows where the paragraph is going.',
            },
            {
              do: 'Card two: a farmer’s letter',
              see: 'A letter from 1874, written to a county newspaper, says it cost more to ship his wheat to market than he earned growing it.',
            },
            {
              do: 'Card three: “This shows rates could outweigh a year’s work.”',
              ask: 'What is this sentence doing?',
              replies: ['Evidence', 'Claim', 'Analysis: it explains what the letter shows'],
              right: 2,
              why: 'It interprets the evidence for the reader and ties it to the claim. Without it the letter just sits there.',
            },
            {
              do: 'Test the paragraph',
              ask: 'The student has one letter and a big claim about “all farmers.” What is the best fix?',
              replies: [
                'Add more evidence, and narrow the claim to what the evidence supports',
                'Delete the letter',
                'Say “everyone knows” in front of it',
              ],
              right: 0,
              why: 'One letter shows one farmer. Either bring more cases or shrink the claim to fit. Your confidence should match your evidence.',
            },
          ],
          record: 'In your own words: why is analysis the step students skip most often?',
          after: 'Claim, evidence, analysis. If you can label each paragraph that way, the paper stands up.',
        },
      },
      { say: 'The whole paper has a shape: an introduction with question and thesis, body paragraphs for your points, and a conclusion saying what it all shows.' },
      { say: 'Next, the counterargument. A skeptical reader will think of an objection. Name it, answer it with evidence, and your thesis grows stronger.' },
      {
        check: {
          ask: 'Your evidence shows mostly the farmers’ side. A source suggests railroads lost money on some lines. What do you do?',
          replies: [
            'Leave it out so your argument stays clean',
            'Mention it, say what it shows, and explain how your thesis still holds or changes',
            'Switch your whole thesis at once',
          ],
          right: 1,
          why: 'Honest historians report evidence that cuts against them. Dealing with it openly makes you more convincing, and sometimes it improves your thesis.',
        },
      },
      {
        code: {
          title: 'Draft a body paragraph',
          kind: 'write',
          prompt: 'Claim: freight rates hurt Midwest farmers. Evidence (invented): an 1874 letter says shipping wheat cost more than growing it. Write a 70–150 word paragraph: claim, evidence, analysis, and one limit.',
          starter: 'Farmers were upset about rates.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Mentions the letter as evidence', uses: '\\bletter\\b', flags: 'i' },
            { name: 'Explains with an analysis word', uses: '\\b(shows|suggests|indicates|reveals|demonstrates)\\b', flags: 'i' },
            { name: 'Names a limit or complication', uses: '\\b(however|although|but|yet|one letter|only one)\\b', flags: 'i' },
            { name: 'Argues from the source, not opinion', lacks: '\\bI think\\b', flags: 'i' },
          ],
          hints: [
            'Open with the claim, then bring in the letter and what it says.',
            'Use a word like “shows” or “suggests” to start the analysis.',
            'Close by admitting that one letter cannot speak for every farmer.',
          ],
          solution: 'Freight rates hurt farmers in the Midwest. In 1874 a farmer wrote to his county newspaper that it cost him more to ship his wheat to market than he earned from growing it. This letter shows how a single rate could erase a year’s labor, and it suggests why anger turned toward the railroads and not the weather or the soil. However, it is only one letter. To show that this was common, the paper must look for similar complaints in other counties and years.',
          review: 'Look for a clear claim, a specific piece of evidence, analysis that explains what the evidence shows, and honesty about its limits.',
          after: 'Claim, evidence, analysis, and a limit. That is the heart of historical writing.',
        },
      },
      {
        solve: {
          title: 'The word budget',
          prompt: 'Your paper is 15 pages at about 275 words a page (double-spaced; an estimate). The introduction and conclusion take 1 page each. How many words are left for the body?',
          answer: 3575,
          tolerance: 0,
          hints: [
            'First, how many pages are left for the body?',
            '15 − 2 = 13 pages. Multiply by 275.',
          ],
          solution: '15 − 2 = 13 body pages. 13 × 275 = 3,575 words. Divide that among your points: with five points, about 700 words each.',
          after: 'A word budget keeps you from spending 3,000 words on the first point.',
        },
      },
      {
        note: {
          prompt: 'Write your own thesis as one or two sentences, with a “because.” Then list the three points that will support it.',
          example: 'Thesis: Farmers organized because rates tied their income to distant prices. Points: rates, debt, clubs.',
        },
      },
      { pause: PAUSE },
      { say: 'One last habit: your conclusion should answer “so what?” Say what your case shows beyond itself, without claiming more than your evidence allows.' },
      { say: 'Write a rough draft fast. It will be bad, and that is its job. You cannot fix a blank page, but you can fix a page of bad sentences.' },
    ],
    recap: [
      'A thesis is an arguable answer to your question, ideally with a “because.”',
      'Build paragraphs as claim, evidence and analysis, and link back to the thesis.',
      'Match the size of your claim to the weight of your evidence.',
      'Face the counterargument openly; it strengthens your case.',
    ],
    words: [
      { term: 'thesis', means: 'Your arguable answer to the research question' },
      { term: 'topic sentence', means: 'The sentence that states a paragraph’s point, usually its first' },
      { term: 'evidence', means: 'A fact, quotation or detail drawn from a source' },
      { term: 'analysis', means: 'Your explanation of what the evidence shows' },
      { term: 'counterargument', means: 'An objection a reasonable reader might raise' },
    ],
    homework: {
      deed: 'Draft a thesis and one full body paragraph',
      how: 'Write your thesis as one or two sentences. Then write one paragraph for your first point: claim, a quoted or cited piece of evidence, and your analysis. Label the three parts in the margin.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hist302-4',
    title: 'Revising, presenting and defending your thesis',
    minutes: 13,
    goals: [
      'Revise a draft in layers, from argument to sentences',
      'Plan a short presentation of your findings',
      'Answer hard questions honestly about your thesis',
    ],
    steps: [
      {
        say: 'You have a draft, which is not yet a paper. Revision is where most quality comes from. Then you present it, and someone asks hard questions.',
        board: {
          title: 'HIST 302 · Lesson 4: Revise, present, defend',
          lines: [
            'Revise in layers: argument, structure, sentences',
            'Present: one thesis, three points, one good example',
            'Defend: listen, answer honestly, admit limits',
            'Hard questions are a compliment',
          ],
        },
      },
      { say: 'Revise from the top down. Fix commas first and you may polish a paragraph you later delete. Start with argument, then order, then sentences.' },
      {
        say: 'A reverse outline helps. After you finish a draft, write one line for what each paragraph actually says, then read the lines in order.',
        board: {
          title: 'The reverse outline',
          lines: [
            'Read each paragraph; write what it says in one line',
            'Read the lines: do they build your thesis?',
            'Move, merge or cut what does not',
            'Then fix sentences and citations',
          ],
        },
      },
      {
        check: {
          ask: 'Your reverse outline shows paragraph four argues something unrelated to the thesis. What is the best revision?',
          replies: [
            'Polish its sentences until they sound better',
            'Cut it, or rewrite it to support the thesis, or change the thesis',
            'Move it to the very end unchanged',
          ],
          right: 1,
          why: 'A paragraph that does not serve the argument cannot be saved by better sentences. Either connect it, remove it, or decide the thesis needs to grow.',
        },
      },
      { say: 'When others read your draft, ask a specific question: where did you get lost? Which paragraph felt weakest? Then listen without defending.' },
      { say: 'Reading aloud catches what the eye skips: clumsy sentences, repeated words, missing logic. Ask a friend to read it too, and listen where they stumble.' },
      {
        check: {
          ask: 'A friend says your third paragraph confused her. What is the most useful response?',
          replies: [
            'Explain why she should have understood it',
            'Ask where she got lost, then clarify that paragraph for any reader',
            'Ignore it, since one person is not enough',
          ],
          right: 1,
          why: 'A confused reader is information. Find the exact spot, then fix the writing. Your goal is to be understood by readers who are not in your head.',
        },
      },
      {
        say: 'Now the talk. Many research talks run ten minutes, then questions. You cannot say it all. Choose the question, answer, three points and an example.',
        board: {
          title: 'A ten-minute talk',
          lines: [
            '1 min: the question and why it matters',
            '1 min: the debate you join',
            '6 min: three points and one vivid example',
            '2 min: your answer and the “so what?”',
          ],
        },
      },
      { say: 'Slides should hold images, a map or a short quotation, not paragraphs. If the audience reads your slide, they stop listening to you.' },
      {
        say: 'Then comes the defense. It is not a trial. People ask because they took you seriously. Expect questions on evidence, method and meaning.',
        board: {
          title: 'Questions to expect',
          lines: [
            'Why this evidence and not other sources?',
            'What would change your mind?',
            'How do you know your case is typical?',
            'So what? Why does this matter?',
          ],
        },
      },
      { say: 'Before any defense, prepare. Know your three strongest pieces of evidence and your two weakest points. Better to find the weak spots yourself.' },
      { say: 'Let us rehearse. I will play the committee, and you answer. Take your time. A pause to think is better than a quick bluff.' },
      {
        lab: {
          title: 'A mock defense',
          at: 0,
          intro: 'Come to the demonstration table. I will play the committee. Pilar will take notes. Answer each question the way you would in real life.',
          steps: [
            {
              do: 'Face the first question',
              ask: 'A committee member asks, “Your whole case rests on letters from one county. Why believe it applies elsewhere?” Best reply?',
              replies: [
                'Everyone knows it does',
                'I cannot be sure; my claim is about this county, and I say where more evidence is needed',
                'That is not what I studied, so I will not answer',
              ],
              right: 1,
              why: 'Honest limits are strength. State exactly what your evidence supports, and say what you would look at next. Bluffing is the weakest answer.',
            },
            {
              do: 'Face the second question',
              ask: '“What evidence would change your mind?” What is the strongest approach?',
              replies: [
                'Nothing could',
                'Name evidence against it, such as farmers organizing as hard where rates were low',
                'Ask the committee what they think',
              ],
              right: 1,
              why: 'A good thesis can be tested. Naming what would count against it shows you understand your own argument, and that it is a real claim.',
            },
            {
              do: 'Take a hard objection',
              see: 'A committee member points out a letter that cuts against your thesis. You say: “That is a fair point. It suggests one more cause. Here is how it fits, and here is what it does not change.”',
            },
            {
              do: 'Close the defense',
              see: 'You thank the committee and name the next step: searching other counties. They nod. You answered, you did not bluff, and you showed you know your own limits.',
            },
          ],
          record: 'In your own words: how do you answer a question when you do not know the answer?',
          after: 'Defending is conversation between people who both care about the evidence. You handled it.',
        },
      },
      {
        solve: {
          title: 'Time the talk',
          prompt: 'You plan to speak at about 140 words a minute (a common pace; yours may differ). Your talk has an 8-minute limit. How many words should the script hold?',
          answer: 1120,
          tolerance: 0,
          hints: [
            'Words equal pace times minutes.',
            '140 × 8. Try 140 × 8 = 100 × 8 + 40 × 8.',
          ],
          solution: '140 × 8 = 1,120 words. If your script is 2,000 words, you are 880 over, so cut. Time yourself aloud once to check your own pace.',
          after: 'Cut to fit the time. Nobody ever complained that a talk ended early.',
        },
      },
      {
        code: {
          title: 'Answer a challenge',
          kind: 'write',
          prompt: 'A committee member says: “Your evidence is one letter. Why should I accept your thesis?” Write a reply of 3 to 6 sentences that admits the limit, says what the evidence does show, and names the next step.',
          starter: 'You are wrong, it is obvious.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Admits a limit', uses: '\\b(fair|limit|cannot|can’t|can\'t|not enough|one letter|only one)\\b', flags: 'i' },
            { name: 'Says what the evidence shows', uses: '\\b(shows|suggests|indicates|supports)\\b', flags: 'i' },
            { name: 'Names a next step', uses: '\\b(next|other|additional|further|search|look for|more (evidence|sources|letters|records|cases|counties))\\b', flags: 'i' },
            { name: 'Does not bluff', lacks: '\\b(obvious|everyone knows|trust me)\\b', flags: 'i' },
          ],
          hints: [
            'Begin by agreeing that one letter is limited evidence.',
            'Say what the letter does show, using “suggests” or “shows.”',
            'End by saying what more evidence you would look for.',
          ],
          solution: 'That is a fair challenge, and one letter is not enough to prove my thesis for every farmer. What the letter shows is that at least one farmer felt rates erased his income, and it suggests a pattern worth testing. My next step would be to search for similar complaints in other counties and years. If the pattern holds, the thesis is stronger. If not, I will need to narrow it.',
          review: 'A good answer concedes what is fair, states precisely what the evidence supports, and proposes a next step, without bluffing or defensiveness.',
          after: 'That is how researchers talk: honest about limits and clear about what they know.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is admitting the limits of your evidence a strength in a defense?',
          look: ['honest', 'limit', 'claim', 'evidence', 'credib', 'trust'],
          model: 'Admitting limits shows you know exactly what your evidence supports, so listeners trust the rest of your claims. It also keeps your thesis from claiming more than it can prove, and it points to the next piece of research.',
        },
      },
      { pause: PAUSE },
      { say: 'Between drafts, step away. A night of sleep lets you see your own paper like a stranger, and strangers spot problems the author cannot.' },
      { say: 'That is the seminar. You can pose a question, read the field, argue from evidence and stand behind it. That is real research, and employers value it.' },
    ],
    recap: [
      'Revise in layers: argument first, then structure, then sentences.',
      'A reverse outline shows what each paragraph actually does.',
      'A short talk needs one question, one answer, three points and one example.',
      'In a defense, answer honestly, admit limits and name what would change your mind.',
    ],
    words: [
      { term: 'revision', means: 'Rethinking a draft’s argument and structure, not just fixing typos' },
      { term: 'reverse outline', means: 'A one-line summary of each paragraph, written after drafting' },
      { term: 'defense', means: 'A discussion where you answer questions about your research' },
      { term: 'limitation', means: 'A point where your evidence cannot support a larger claim' },
      { term: 'peer review', means: 'Experts reading and commenting on work before it is accepted' },
    ],
    homework: {
      deed: 'Give a 3-minute talk on your question to a real person',
      how: 'Tell a friend or relative your question, your answer and one example, in three minutes. Then ask them to name the weakest point. Write down their question and your honest answer.',
    },
  },

  // ═══════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hist302-5',
    title: 'Practice: from topic to proposal',
    minutes: 13,
    goals: [
      'Fix a question that is too big, too small or has no sources',
      'Check that real records can answer a question before committing',
      'Write the question and sources lines of a one-page proposal',
    ],
    steps: [
      {
        say: 'Unit two is practice. You learned the four steps of research. Now you do each one on harder material, until it feels sure. We start with the question.',
        board: {
          title: 'HIST 302 · Lesson 5: From topic to proposal',
          lines: [
            'Unit 2: the same skills, on harder cases',
            'Today: a question, tested, written as a proposal',
            'A proposal is a one-page promise',
            'It names question, sources, debate and plan',
          ],
        },
      },
      { say: 'Real topics fight back. The first question is often too big, too small, or has no sources behind it. Today we fix each kind.' },
      {
        say: 'A worked example. Topic: the 1918 flu. First question: how did the flu affect America? Far too big. Watch it shrink.',
        board: {
          title: 'A worked example',
          lines: [
            'Topic: the 1918 influenza pandemic',
            'Too big: how did the flu affect America?',
            'Narrower: how did one city respond, fall 1918?',
            'Question: why did Philadelphia hold a huge parade',
            'on September 28, 1918, despite doctors’ warnings?',
          ],
        },
      },
      { say: 'That last question has a puzzle, a date and a place. City newspapers, health records and letters from 1918 survive. It passes the evidence test.' },
      { say: 'Questions can also be too small. “What did the mayor eat that day?” may be answerable, but nothing larger hangs on it. It fails “so what?”' },
      {
        check: {
          ask: 'A student asks what one enslaved woman privately thought in 1820. No letter, diary or interview of hers survives. What is the problem?',
          replies: [
            'The question is far too broad',
            'Her own words do not survive, so reframe it around records that do exist',
            'Nobody could disagree about the answer',
          ],
          right: 1,
          why: 'Historians do study enslaved people, through plantation records, court cases and later narratives. A question about one person’s private thoughts needs sources that speak to them.',
        },
      },
      {
        say: 'Once the question works, write a proposal. Advisors, grant panels and graduate programs all ask for one. Keep it to a page.',
        board: {
          title: 'The one-page proposal',
          lines: [
            'Question: one sentence, how or why',
            'Debate: two or three scholars, and the gap',
            'Sources: which primary sources, and where they are',
            'Method: how you will read them',
            'Plan: weeks, and what is done when',
          ],
        },
      },
      { say: 'The sources line is where most proposals fail. “Newspapers” is not enough. Name the papers, the years, and where you will read them.' },
      {
        say: 'Many U.S. sources are free online. Learn these names; you will use them all year.',
        board: {
          title: 'Free places to look (U.S.)',
          lines: [
            'Chronicling America: old newspapers (Library of Congress)',
            'National Archives catalog: federal records',
            'HathiTrust and Internet Archive: old books',
            'Your state archive and historical society',
          ],
        },
      },
      {
        check: {
          ask: 'Which sources line is strongest in a proposal?',
          replies: [
            'Old newspapers and other stuff',
            'Philadelphia newspapers, September–November 1918, in my library’s newspaper database',
            'Whatever I find on the internet',
          ],
          right: 1,
          why: 'It names the kind of source, the place, the months and where you will read them. A reader can judge at once whether the project can be done.',
        },
      },
      { say: 'Before writing the proposal, check that the records can really answer the question. Let us do that at the source cases.' },
      {
        lab: {
          title: 'Will the sources answer it?',
          at: 1,
          intro: 'Come to the source cases. A student asks why one port town’s trade fell in the 1850s. Let us see what these records can and cannot say.',
          steps: [
            {
              do: 'Open the ship’s ledger',
              see: 'Cargoes, dates and ports, voyage by voyage, for years. You could count how the trade rose and fell.',
            },
            {
              do: 'Read the census page',
              ask: 'The census page lists names, ages and jobs. What can it add to a question about trade?',
              replies: [
                'Who worked in shipping, and whether that changed between counts',
                'The exact price of every cargo',
                'What the mayor thought of the harbor',
              ],
              right: 0,
              why: 'A census counts people and their work. Compared across two counts, it can show whether shipping jobs grew or shrank. It gives no prices and no opinions.',
            },
            {
              do: 'Read the private letter',
              see: 'A merchant writes to his brother that the new railroad takes the cotton straight inland. One voice, but it offers a reason the ledger cannot.',
            },
            {
              do: 'Judge the question',
              ask: 'Can these three kinds of record answer the question?',
              replies: [
                'No, it would need a diary',
                'In part: they show the fall and suggest one cause to test',
                'Fully; nothing more is needed',
              ],
              right: 1,
              why: 'The ledger and census show what happened; the letter suggests why. More letters and newspapers would test that cause. That is a feasible project.',
            },
          ],
          record: 'In your own words: what can a count of people show that a letter cannot?',
          after: 'That is a feasibility check. Do it before you write a proposal, never after.',
        },
      },
      {
        solve: {
          title: 'How many weeks for revision?',
          prompt: 'A term has 14 weeks. You plan 2 weeks for the question and proposal, 3 for scholarship, 4 for primary sources and 3 for drafting. How many weeks are left for revising and the talk?',
          answer: 2,
          unit: 'weeks',
          hints: [
            'Add up the weeks already planned.',
            '2 + 3 + 4 + 3 = 12. Take that from 14.',
          ],
          solution: '2 + 3 + 4 + 3 = 12 weeks. 14 − 12 = 2 weeks for revising and presenting. If that feels tight, take a week from reading, not from revision.',
          after: 'Two weeks is the least revision a good paper needs. Protect it.',
        },
      },
      { say: 'A plan with dates is a plan you can keep. Without dates, the reading quietly swallows the writing.' },
      {
        code: {
          title: 'Write the question and sources lines',
          kind: 'write',
          prompt: 'Write the first two lines of a proposal, on the 1918 flu or a topic of your own: your how or why question, then the primary sources you will use and where you will read them.',
          starter: 'I want to write about the flu.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names a year', uses: '\\b1[5-9]\\d\\d\\b|\\b20\\d\\d\\b' },
            { name: 'Says where you will read the sources', uses: '\\b(Chronicling America|archives?|database|library|National Archives|HathiTrust|Internet Archive|collection)\\b', flags: 'i' },
            { name: 'Between 30 and 110 words', words: [30, 110] },
          ],
          hints: [
            'Start with “Question:” and a how or why question with a place and a date.',
            'Then “Sources:” and name the kind of record and the months or years.',
            'End by naming where you will read them: a database, an archive, a library.',
          ],
          solution: 'Question: why did Philadelphia hold a war bond parade on September 28, 1918, when doctors warned it could spread the flu? Sources: Philadelphia newspapers from September and October 1918, read in my library’s newspaper database, and city health reports held by the city archives.',
          review: 'Look for a narrow how or why question with a place and a date, and a sources line that names the records and where they will be read.',
          after: 'That is a proposal a committee can judge in one minute. Most never get that clear.',
        },
      },
      {
        note: {
          prompt: 'Write your own question in three versions: too big, too small, and just right. Say what changed each time.',
          example: 'Too big: women and work. Too small: one woman’s shoes. Right: why did Detroit women war workers stay on after 1945?',
        },
      },
      { pause: PAUSE },
      { say: 'Most good questions are rewritten three or four times before the proposal. Keep the old versions. They show how your thinking grew.' },
      { say: 'Next lesson we practice reading the field: an annotated bibliography, and a debate with more than two sides.' },
    ],
    recap: [
      'Fix a question that is too big, too small, or has no reachable sources.',
      'Check what the records can and cannot say before you commit.',
      'A one-page proposal names question, debate, sources, method and plan.',
      'Name sources exactly: which records, which years, and where you will read them.',
    ],
    words: [
      { term: 'research proposal', means: 'A short plan naming the question, debate, sources, method and timeline' },
      { term: 'feasibility', means: 'Whether a project can really be done with the time and sources at hand' },
      { term: 'method', means: 'How you will read and use your sources to answer the question' },
      { term: 'digitized', means: 'Scanned and put online, so it can be read from anywhere' },
      { term: 'timeline', means: 'The project’s steps, each with a date it should be done' },
    ],
    homework: {
      deed: 'Write a one-page proposal for your own research question',
      how: 'Write your question, two or three scholars and the gap, your primary sources and where they are, your method, and a week-by-week plan. Open at least two of the sources online to prove they exist.',
      link: 'https://www.loc.gov/collections/chronicling-america/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hist302-6',
    title: 'Practice: annotations and a harder debate',
    minutes: 13,
    goals: [
      'Write an annotated bibliography entry that does three jobs',
      'Trace how a long debate changed over time',
      'Sort a four-way debate and find its gap',
    ],
    steps: [
      {
        say: 'Today we practice reading the field on harder ground. Real debates have more than three positions, and scholars change their minds.',
        board: {
          title: 'HIST 302 · Lesson 6: Reading the field',
          lines: [
            'An annotated bibliography: one entry, three jobs',
            'Schools of thought, and how they change',
            'Sorting a real debate',
            'Mistakes: summary only, cherry-picking, old work only',
          ],
        },
      },
      { say: 'Many advisors ask for an annotated bibliography first. Each entry is a full citation, then a short paragraph about the work.' },
      {
        say: 'A good annotation does three jobs: it states the argument, names the evidence, and says how the work will serve your project.',
        board: {
          title: 'An annotation',
          lines: [
            'Citation, in your style (Chicago for history)',
            'Argument: one sentence',
            'Evidence: what sources the author used',
            'Use: how it helps or challenges your project',
          ],
        },
      },
      { say: 'Here is a worked example on a real debate: why the Roman Empire in the West fell. Historians have argued it for two and a half centuries.' },
      {
        say: 'The debate came in waves. Here are four, in brief. Learn the shape of the argument, not only the names.',
        board: {
          title: 'One debate, many schools',
          lines: [
            'Gibbon (1776–89): long decline; blamed Christianity in part',
            'Later: invasions and military pressure stressed',
            'Peter Brown and others: “transformation,” not fall',
            'Ward-Perkins (2005): a real collapse in living standards',
          ],
        },
      },
      { say: 'Notice that each school answers the last one. A review tells that story of argument. It is not a list of books in a row.' },
      {
        check: {
          ask: 'A view from 1950 was later rejected by most scholars. In your literature review you should…',
          replies: [
            'Leave it out entirely',
            'Include it and show how and why later scholars moved on',
            'Treat it as the final word because it is older',
          ],
          right: 1,
          why: 'Old views explain why the debate looks as it does today. Showing how the field moved proves you know it, and keeps you from repeating a rejected argument.',
        },
      },
      { say: 'Watch three common mistakes: a review that only summarizes, one that keeps only the authors who agree with you, and one built only on old work.' },
      {
        say: 'Before you call a review done, run these four checks on it.',
        board: {
          title: 'Checks on your review',
          lines: [
            'Is each paragraph about a position, not a book?',
            'Did I include work that disagrees with me?',
            'Is there work from the last ten years?',
            'Does it end with a gap my project fills?',
          ],
        },
      },
      { say: 'How do you find recent work fast? Look up an older classic in Google Scholar and click “cited by.” It lists newer work that answered it.' },
      {
        check: {
          ask: 'You want work newer than a classic book from 1990. What is the fastest tool?',
          replies: [
            'Its “cited by” list in Google Scholar',
            'The book’s own index',
            'A dictionary of history',
          ],
          right: 0,
          why: 'Newer work cites the classic it answers. “Cited by” walks you forward in time, the way footnotes walk you back.',
        },
      },
      { say: 'Now you sort one. Four short summaries wait at the demonstration table. The authors are invented; the history behind them is real.' },
      {
        lab: {
          title: 'Sorting a four-way debate',
          at: 0,
          intro: 'Come to the demonstration table. The question: why did so many Oklahoma families leave for California in the 1930s? Four invented authors answer.',
          steps: [
            {
              do: 'Read Ruiz’s summary',
              see: 'Ruiz (invented) argues the dust storms drove families out. Her evidence: weather records, crop reports and photographs of buried farms.',
            },
            {
              do: 'Read Brandt and Liang',
              see: 'Brandt (invented) stresses tractors replacing tenant farmers. Liang (invented) shows New Deal crop payments went to landowners, some of whom then evicted tenants.',
            },
            {
              do: 'Read Moss’s summary',
              see: 'Moss (invented) shows many migrants came from areas the dust hit lightly, so he argues the causes were mostly economic, not the weather.',
            },
            {
              do: 'Group the four',
              ask: 'How should a review group them?',
              replies: [
                'Four positions, one per author',
                'Two camps: the environment (Ruiz) against economics and policy (the other three)',
                'One position; they all agree',
              ],
              right: 1,
              why: 'Brandt, Liang and Moss differ in detail but share one claim: the push was economic. Ruiz stands for the environment. Grouping by claim shows the real debate.',
            },
            {
              do: 'Find the gap',
              ask: 'All four use government records and men’s accounts. What gap might a project fill?',
              replies: [
                'Families’ own letters and women’s accounts of the choice to leave',
                'Proof that the dust storms never happened',
                'None; four books are enough',
              ],
              right: 0,
              why: 'How families decided is barely heard in these four. If letters, diaries or oral histories survive, a new project could add those voices.',
            },
          ],
          record: 'In your own words: why did grouping Brandt, Liang and Moss together make the debate clearer?',
          after: 'Two camps and a gap. That is the skeleton of a strong review on a real question.',
        },
      },
      {
        code: {
          title: 'Write an annotation',
          kind: 'write',
          prompt: 'Write the annotation (not the citation) for Bryan Ward-Perkins, The Fall of Rome and the End of Civilization (2005). In 3 to 5 sentences: his argument, his evidence, and its use to your project.',
          starter: 'This is a good book about Rome.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names Ward-Perkins', uses: 'Ward-Perkins' },
            { name: 'States the argument', uses: '\\bargu', flags: 'i' },
            { name: 'Names the kind of evidence', uses: '\\b(archaeolog|pottery|coins|tiles|bones)', flags: 'i' },
            { name: 'Says its use to your project', uses: '\\b(my|this) (project|paper|research|essay)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence for the argument: a real fall in living standards, not a gentle change.',
            'One for the evidence: he relies on archaeology, such as pottery, roof tiles and coins.',
            'One for use: how the book helps or challenges your own project.',
          ],
          solution: 'Ward-Perkins argues that the end of Roman rule in the West brought a real and steep fall in living standards, not a gentle transformation. His evidence is mostly archaeological: pottery, roof tiles, coins and cattle bones, which point to simpler and poorer lives after Roman rule ended. He writes against scholars who prefer the word “transformation.” For my project, the book shows how material evidence can test a debate that written sources alone cannot settle.',
          review: 'A strong annotation states the argument in a sentence, names the evidence, places the book in the debate and says plainly how it serves the writer’s project.',
          after: 'Ten entries like that and your literature review is half written.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a literature review include scholars who disagree with your thesis?',
          look: ['disagree', 'fair', 'debate', 'credib', 'stronger', 'answer'],
          model: 'Including opposing scholars shows you know the whole debate and are not cherry-picking. It lets you answer their best points, which makes your own argument stronger and more believable.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your annotations in one file with their citations. Next lesson they become the evidence behind a thesis.' },
      { say: 'Read the field generously. Even the work you argue against has done you a service: it gave you something to push on.' },
    ],
    recap: [
      'An annotation states the argument, names the evidence and says how the work serves you.',
      'Long debates come in waves; each school answers the one before.',
      'Group scholars by claim, include those who disagree, and find recent work.',
      'Use “cited by” to walk forward in time from a classic.',
    ],
    words: [
      { term: 'annotated bibliography', means: 'A list of sources, each followed by a short paragraph on its argument, evidence and use' },
      { term: 'school of thought', means: 'A group of scholars who share an explanation' },
      { term: 'revisionist', means: 'Work that challenges an accepted interpretation' },
      { term: 'cherry-picking', means: 'Choosing only the evidence or scholars that agree with you' },
      { term: '“cited by”', means: 'A list of later works that cite a given work' },
    ],
    homework: {
      deed: 'Write annotated bibliography entries for four sources',
      how: 'Choose four scholarly works on your question, at least one from the last ten years and one that disagrees with you. For each, write the citation and a 3–5 sentence annotation: argument, evidence, use.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hist302-7',
    title: 'Practice: a thesis that holds under pressure',
    minutes: 14,
    goals: [
      'Fit the size of a claim to the evidence behind it',
      'Test a cause with sequence, mechanism, comparison and rivals',
      'Write a fair counterargument paragraph',
    ],
    steps: [
      {
        say: 'Last unit you built a thesis and a paragraph. Today the evidence is harder, and so are the readers. We test claims until they hold.',
        board: {
          title: 'HIST 302 · Lesson 7: A thesis under pressure',
          lines: [
            'Match the claim to the evidence',
            'Numbers: what they show and what they hide',
            'Cause, not just sequence',
            'Write the counterargument in',
          ],
        },
      },
      {
        say: 'Start with the size of a claim. Words like “all,” “always” and “proves” promise more than most evidence can give. Fit the words to the proof.',
        board: {
          title: 'Claim words',
          lines: [
            'Too strong: all, always, never, proves',
            'Fitted: many, most, in this county, suggests',
            'Hedging is precision, not weakness',
            'Say how many cases you saw',
          ],
        },
      },
      { say: 'A worked example. Twelve of forty surviving letters from one town complain about freight rates. Claim: “Farmers hated the railroads.” Too big.' },
      { say: 'Fitted: “Nearly a third of the town’s surviving letters complain about rates.” Now the claim says exactly what the evidence holds.' },
      {
        check: {
          ask: 'You have letters from three farmers in one county. Which claim fits?',
          replies: [
            'All Midwest farmers felt the same way',
            'These three farmers, in this county, blamed the rates',
            'Farmers never complained about debt',
          ],
          right: 1,
          why: 'Three letters show three people in one place. A bigger claim needs more cases, or a comparison with other counties.',
        },
      },
      {
        say: 'Next, cause. That one thing came after another does not mean it caused it. That mistake has a Latin name: post hoc reasoning.',
        board: {
          title: 'Testing a cause',
          lines: [
            'Sequence: did A come before B?',
            'Mechanism: how would A produce B?',
            'Comparison: where A was missing, was B missing?',
            'Rivals: what else could explain B?',
          ],
        },
      },
      { say: 'Comparison is the historian’s experiment. If farmers organized just as hard where rates were low, rates may not be the cause.' },
      { say: 'Numbers deserve the same care. Ask who counted, what they counted, and what was left out. A count is a source, with an author.' },
      {
        solve: {
          title: 'How fast did membership grow?',
          prompt: 'A farmers’ club in one county had 1,200 members in 1872 and 1,800 in 1874 (invented numbers). By what percent did membership grow?',
          answer: 50,
          unit: 'percent',
          hints: [
            'Find the increase first: 1,800 − 1,200.',
            'The increase is 600. Divide it by the starting number, 1,200, and multiply by 100.',
          ],
          solution: '1,800 − 1,200 = 600. 600 ÷ 1,200 = 0.5, or 50%. Always divide by the starting number.',
          after: 'Now ask the next question: fifty percent of what?',
        },
      },
      { say: 'Fifty percent sounds dramatic. But if the county’s farm families grew too, the share who joined may barely have moved. Always ask: a share of what?' },
      {
        check: {
          ask: 'Membership rose 50% while the number of farm families doubled. What happened to the share of families who joined?',
          replies: [
            'It rose',
            'It fell',
            'It stayed exactly the same',
          ],
          right: 1,
          why: 'Members grew by half, but families grew by all. 1,800 out of twice as many families is a smaller share than 1,200 out of the first number.',
        },
      },
      {
        say: 'Finally, write the counterargument into the paper. A good pattern: state the objection fairly, give its evidence, then answer it.',
        board: {
          title: 'A counterargument paragraph',
          lines: [
            'Some historians argue … (name them)',
            'Their evidence is … (be fair)',
            'But … (your evidence)',
            'So … (what survives of your thesis)',
          ],
        },
      },
      {
        code: {
          title: 'Write the counterargument',
          kind: 'write',
          prompt: 'Your thesis: high rates drove Midwest farmers to organize. Hale (invented) argues debt mattered more. In 4 to 7 sentences, state his view fairly, give its evidence, answer it and say what survives of your thesis.',
          starter: 'Hale is wrong about everything.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names Hale', uses: 'Hale' },
            { name: 'Turns to your answer', uses: '\\b(but|however|yet|although)\\b', flags: 'i' },
            { name: 'Uses evidence', uses: '\\b(evidence|letters|records|ledgers?)\\b', flags: 'i' },
            { name: 'No overclaiming', lacks: '\\b(all farmers|always|never|proves|everything)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with what Hale argues, in words he would accept.',
            'Give his best evidence, such as mortgage records.',
            'Then “However,” your evidence, and a fitted version of your thesis.',
          ],
          solution: 'Hale argues that debt and falling crop prices, not rates, drove farmers to organize. His evidence is strong: mortgage records show many farms deep in debt by 1873. However, debt and rates were linked, since high freight costs cut the price a farmer was paid for his crop. In the letters I read, farmers named the railroads far more often than the banks. So Hale is right that debt mattered, but rates were the cost farmers could see and fight. My thesis holds in a narrower form: rates gave a wider anger its target.',
          review: 'Look for a fair statement of the other view with its best evidence, a clear turn to the writer’s evidence, and a thesis that is adjusted rather than simply defended.',
          after: 'Notice the thesis came out smaller and stronger. That is what a real counterargument does.',
        },
      },
      { say: 'Notice the paragraph gave Hale his best evidence first. Answering a weak version of an opponent convinces nobody who has read him.' },
      {
        note: {
          prompt: 'Write your own thesis, then rewrite it once to fit your evidence exactly: how many cases, where and when.',
          example: 'Before: Farmers hated railroads. After: In two Iowa counties, 1872–74, most farmers’ letters blamed rates.',
        },
      },
      { pause: PAUSE },
      { say: 'A thesis that survives these tests is smaller than your first one, and far stronger. Readers trust a writer who knows exactly what she knows.' },
      { say: 'Next lesson ends the practice unit: revising a whole draft, from its argument down to its last footnote.' },
    ],
    recap: [
      'Fit the claim to the evidence: say how many cases, where and when.',
      'Test a cause by sequence, mechanism, comparison and rival explanations.',
      'Treat numbers as sources, and always ask “a share of what?”',
      'Give the counterargument its best evidence, then answer it.',
    ],
    words: [
      { term: 'hedging', means: 'Fitting a claim’s wording to the strength of its evidence' },
      { term: 'post hoc reasoning', means: 'Assuming that what came first must have caused what came after' },
      { term: 'causation', means: 'One thing actually producing another, shown by more than timing' },
      { term: 'comparison', means: 'Checking a case against others where the suspected cause was absent' },
      { term: 'percent change', means: 'The change divided by the starting value, times 100' },
    ],
    homework: {
      deed: 'Stress-test your thesis and write its counterargument',
      how: 'List your thesis’s cause and test it four ways: sequence, mechanism, comparison and rivals. Rewrite the thesis to fit. Then write one paragraph giving the strongest objection fairly and answering it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hist302-8',
    title: 'Practice: revising a real draft',
    minutes: 13,
    goals: [
      'Revise a draft in passes, from argument to sentences',
      'Write sentences that name who acted, in the past tense',
      'Check every quotation and fact against its note',
    ],
    steps: [
      {
        say: 'Unit two ends with revision. You will take a weak draft and make it good, in the order a professional editor would.',
        board: {
          title: 'HIST 302 · Lesson 8: Revising a real draft',
          lines: [
            'Big to small: argument, order, paragraphs, sentences',
            'The reverse outline, done in practice',
            'Sentences: who did what, in the past tense',
            'Last: every claim cited, every note checked',
          ],
        },
      },
      { say: 'First pass, the argument. Read the introduction and the conclusion alone. Do they make the same claim? Often the conclusion found the real thesis.' },
      {
        say: 'That happens because writing is thinking. You discover your argument while drafting. Then you move it to the top.',
        board: {
          title: 'The first pass',
          lines: [
            'Does the conclusion state a better thesis?',
            'If so, move it into the introduction',
            'Does every paragraph serve that thesis?',
            'Cut, merge or move what does not',
          ],
        },
      },
      { say: 'Now a reverse outline, at the table. An invented student draft on the 1877 railroad strike is cut into paragraphs. Judge it.' },
      {
        lab: {
          title: 'Reverse-outlining a draft',
          at: 0,
          intro: 'Come to the demonstration table. Here is a student draft, invented for practice, on the great railroad strike of 1877. Read it a paragraph at a time.',
          steps: [
            {
              do: 'Read paragraph one',
              see: 'It opens on the summer of 1877 and ends with a thesis: the strike spread because wage cuts hit many railroads at once.',
            },
            {
              do: 'Read paragraphs two to four',
              see: 'Two gives the wage cuts. Three tells how the strike spread from city to city. Four is a long life story of one railroad president.',
            },
            {
              do: 'Judge paragraph four',
              ask: 'What should happen to the biography?',
              replies: [
                'Keep it whole; it took a lot of work',
                'Cut it, or keep the one detail that serves the thesis',
                'Move it to the start of the paper',
              ],
              right: 1,
              why: 'Research you love is not always research the argument needs. Save the notes for another paper.',
            },
            {
              do: 'Read the conclusion',
              ask: 'The conclusion says news of the strike spread by telegraph and newspaper. What does that suggest?',
              replies: [
                'A sharper thesis appeared at the end; move it up and test it',
                'The conclusion should be deleted',
                'Nothing; conclusions always differ',
              ],
              right: 0,
              why: 'The writer found a better explanation while drafting. Bring it to the introduction and check that each paragraph supports it.',
            },
          ],
          record: 'In your own words: why do drafts often find their real thesis in the conclusion?',
          after: 'That is the first pass. Ten minutes of outlining saved hours of polishing the wrong paper.',
        },
      },
      {
        say: 'Second pass, sentences. Historians write past events in the past tense and name who acted. A passive verb can hide who did it.',
        board: {
          title: 'Sentence checks',
          lines: [
            '“Wages were cut”: by whom? Name the railroad',
            'Past tense for past events',
            'Quotes woven into your own sentence',
            'One idea per sentence when it is hard',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is clearest for a history paper?',
          replies: [
            'Wages were cut and a strike was started.',
            'In July 1877 the Baltimore and Ohio Railroad cut wages, and its workers struck.',
            'Wages get cut and workers strike.',
          ],
          right: 1,
          why: 'It names who acted, when, and what happened, in the past tense. The passive version hides the railroad; the present tense blurs when it happened.',
        },
      },
      { say: 'Weave quotations in. Do not drop one alone. Introduce the speaker, give the words, then say what they show.' },
      { say: 'Read the draft aloud once. Your ear catches the tangled sentence and the repeated word that your eye slides past.' },
      { say: 'Print the draft, or change its font, before the last read. A page that looks new shows its errors.' },
      {
        say: 'Last pass, citations. Every quotation and every fact a reader might doubt needs a note. Check each against the source, not your memory.',
        board: {
          title: 'Final citation check',
          lines: [
            'Every quotation has a note',
            'Every number has a note',
            'Page numbers checked against the source',
            'Bibliography matches the notes',
          ],
        },
      },
      {
        check: {
          ask: 'You paraphrased a scholar’s idea, entirely in your own words. Does it need a note?',
          replies: [
            'No, the words are yours',
            'Yes, the idea is hers',
          ],
          right: 1,
          why: 'Citation credits ideas as well as words. A paraphrase without a note presents someone else’s thinking as yours.',
        },
      },
      { say: 'If in doubt, cite. A note costs one line. A charge of plagiarism costs far more.' },
      {
        solve: {
          title: 'How much to cut?',
          prompt: 'Your draft is 4,600 words. The limit is 4,000. What percent of the draft must you cut? Round to the nearest whole percent.',
          answer: 13,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'First find how many words are over: 4,600 − 4,000.',
            '600 words over. Divide 600 by 4,600 and multiply by 100.',
          ],
          solution: '4,600 − 4,000 = 600 words. 600 ÷ 4,600 ≈ 0.130, about 13%. Roughly one sentence in eight goes.',
          after: 'Thirteen percent is very doable. Cutting nearly always improves a draft.',
        },
      },
      { say: 'Cut the throat-clearing first: sentences that announce what you are about to say. Then cut repeats. Then cut what does not serve the thesis.' },
      {
        code: {
          title: 'Revise a weak paragraph',
          kind: 'write',
          prompt: 'Revise this paragraph in 3 to 5 sentences. Name who cut wages and when (the Baltimore and Ohio Railroad, July 1877), cut the announcing, and weave in this invented quote: “We cannot feed our children on ninety cents a day.”',
          starter: 'In this paragraph I will talk about the strike. Wages were cut. It was really bad and everyone was angry and the strike happened everywhere.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'No announcing', lacks: '\\bIn this paragraph\\b|\\bI will\\b', flags: 'i' },
            { name: 'Names the railroad', uses: '\\b(Baltimore and Ohio|B&O)\\b' },
            { name: 'Gives the year', uses: '1877' },
            { name: 'Weaves in the quotation', uses: '“[^”]+”|"[^"]+"' },
            { name: 'No vague words', lacks: '\\b(really bad|everyone)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who did what: “In July 1877 the Baltimore and Ohio Railroad cut…”',
            'Introduce the speaker before the quote, then say what the words show.',
            'End with what happened next, in the past tense.',
          ],
          solution: 'In July 1877 the Baltimore and Ohio Railroad cut its workers’ wages by ten percent. One striker, in a quotation invented for this exercise, said, “We cannot feed our children on ninety cents a day.” His words show that the cut was not an abstract loss but a threat to his family’s food. Within days the strike spread to other railroads and cities.',
          review: 'Look for named actors, the past tense, a quotation introduced and then explained, and no announcing or vague words.',
          after: 'Same facts, half the fog. That is what revision does.',
        },
      },
      {
        note: {
          prompt: 'Think of a paper you wrote before. Name the three revisions that would most improve it, largest first.',
          example: 'Move my real thesis up from the conclusion; cut the background page; cite the two statistics.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit shows how people paid to do research use these same skills at work: museums, preservation, grants and public talks.' },
    ],
    recap: [
      'Revise in passes: argument, then order, then sentences, then citations.',
      'Look for the real thesis in the conclusion and move it up.',
      'Name who acted, in the past tense, and weave quotations into your sentences.',
      'Cite ideas as well as words, and check every note against its source.',
    ],
    words: [
      { term: 'passive voice', means: 'A sentence whose subject receives the action, which can hide who acted: “wages were cut”' },
      { term: 'throat-clearing', means: 'Sentences that announce what you will say instead of saying it' },
      { term: 'paraphrase', means: 'A source’s idea in your own words, still credited with a note' },
      { term: 'integrated quotation', means: 'A quotation introduced and explained within your own sentence' },
      { term: 'line edit', means: 'Revising sentence by sentence for clarity and economy' },
    ],
    homework: {
      deed: 'Revise one old paper in three passes and log the changes',
      how: 'Take any paper you wrote before. Do a reverse outline, then a sentence pass (named actors, past tense), then a citation check. Save both versions and list your five biggest changes.',
    },
  },

  // ═══════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hist302-9',
    title: 'On the job: the museum exhibit brief',
    minutes: 13,
    goals: [
      'Read a museum object file and its provenance',
      'Write an accurate object label within a word limit',
      'Send a curator a research brief with facts, gaps and sources',
    ],
    steps: [
      {
        say: 'Unit three takes your seminar skills to work. Each lesson is a real kind of job. Today you are a research assistant at a small history museum.',
        board: {
          title: 'HIST 302 · Lesson 9: The exhibit brief',
          lines: [
            'Unit 3: research as people are paid to do it',
            'Today: a curator needs research for an exhibit',
            'The tools: the object file, the label, the brief',
            'The standard: true, sourced and short',
          ],
        },
      },
      { say: 'The case. The curator emails: we open an exhibit on the town’s old harbor in six weeks. Ten objects. I need the story, checked, in two weeks.' },
      {
        say: 'The first document you meet is the object file. Each object has an accession number and a record of where it came from: its provenance.',
        board: {
          title: 'The object file',
          lines: [
            'Accession number: the object’s ID, such as 1962.4.1',
            'Provenance: who owned it, and how it came here',
            'Description, date, maker, condition',
            'Sources: what we know, and how we know it',
          ],
        },
      },
      { say: 'Provenance matters for truth and for ethics. An object with a gap in its history may be misdated, or may have been taken from its owners.' },
      { say: 'Researching provenance means reading the deed of gift, old sale records and letters, and saying plainly where the trail runs out.' },
      { say: 'In the U.S., NAGPRA, a 1990 federal law, covers Native American remains and sacred objects in museums that get federal funds. Some must go home.' },
      {
        check: {
          ask: 'An object’s file says only “gift, 1950s, donor unknown.” What should your research brief do?',
          replies: [
            'State the gap plainly and flag it for the curator',
            'Invent a likely donor to fill the gap',
            'Leave the object out of the brief without comment',
          ],
          right: 0,
          why: 'A gap is information. The curator decides what to display and what to research next; she can only do that if you report what is missing.',
        },
      },
      {
        say: 'Now the labels. Visitors read standing up, for seconds. Museums write labels in layers, each shorter and more specific than the last.',
        board: {
          title: 'Label layers',
          lines: [
            'Title: a few words that make people stop',
            'Section panel: the big idea, about 100–150 words',
            'Object label: often about 50 words or fewer',
            'One idea per label; no jargon; active verbs',
          ],
        },
      },
      { say: 'A label is still history. Every fact on it must sit in your research file with a source. The visitor never sees the footnote, but the curator does.' },
      { say: 'Let us work one object, from its file to its label.' },
      {
        lab: {
          title: 'From the cases to a label',
          at: 1,
          intro: 'Come to the source cases. The ship’s ledger is going into the exhibit. Read its file, check a family story, and draft its label.',
          steps: [
            {
              do: 'Read the ledger’s object file',
              see: 'Accession 1962.4.1. Ship’s ledger, 1851–1858. Gift of the captain’s granddaughter in 1962, with a signed deed of gift. A clean, documented provenance.',
            },
            {
              do: 'Check a family story',
              ask: 'The donor’s note says the ship carried gold from California. The ledger lists only timber and cotton. What goes on the label?',
              replies: [
                'That the ship carried gold',
                'What the ledger shows; the gold story stays off or is called family lore',
                'Nothing at all about cargo',
              ],
              right: 1,
              why: 'The label states what the evidence supports. A family story can be told as a story, clearly labeled, but never as a fact the record contradicts.',
            },
            {
              do: 'Draft the first line',
              see: 'You write: “For seven years, this ledger kept count of every cargo the schooner carried.” Active, specific and short.',
            },
            {
              do: 'Count the words',
              ask: 'Your draft label is 96 words. The museum’s limit is 50. What do you cut first?',
              replies: [
                'The one surprising fact',
                'Background the section panel already gives',
                'The dates',
              ],
              right: 1,
              why: 'The label should say what only this object can say. General background belongs on the section panel, where every object shares it.',
            },
          ],
          record: 'In your own words: why must a family story be checked before it goes on a museum wall?',
          after: 'Museums live on trust. A label that is wrong in public is hard to take back.',
        },
      },
      {
        code: {
          title: 'Write the object label',
          kind: 'write',
          prompt: 'Write the ledger’s object label: 25 to 50 words, two to four sentences. Say what it is, its dates and one thing it shows. Leave the unproven gold story out.',
          starter: 'This is a ledger. It is old. It is said that the ship carried gold from California, which is very interesting for visitors to know about.',
          tests: [
            { name: 'Between 25 and 50 words', words: [25, 50] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says what it is', uses: '\\bledger\\b', flags: 'i' },
            { name: 'Gives its dates', uses: '\\b185\\d\\b' },
            { name: 'Leaves out the gold story', lacks: '\\bgold\\b', flags: 'i' },
          ],
          hints: [
            'Open with what the ledger did, in an active verb.',
            'Give the years, 1851 to 1858, and what cargoes it lists.',
            'End with one thing it shows about the harbor.',
          ],
          solution: 'For seven years, this ledger kept count of every cargo a local schooner carried, from 1851 to 1858. Its pages list timber going out and cotton coming in. They show a harbor tied to distant markets long before the railroad came.',
          review: 'A good label is short, active and specific, states only what the evidence supports, and gives the visitor one thing to notice.',
          after: 'Forty words, every one of them sourced. That is museum writing.',
        },
      },
      {
        say: 'Then you send the brief. A curator is busy, so put the answer first: facts the labels can use, the gaps, and the sources, in that order.',
        board: {
          title: 'The research brief',
          lines: [
            'Subject line: what it is, and the date it is due',
            'Top: the story in three sentences',
            'Each object: facts, source, how sure you are',
            'Flags: gaps, disputes, ethics questions',
            'Sources: full citations at the end',
          ],
        },
      },
      {
        check: {
          ask: 'You found no evidence for a favorite town legend about the harbor. In the brief you…',
          replies: [
            'Leave it out quietly',
            'Report it as unsupported, and say what you searched',
            'Include it to keep the donors happy',
          ],
          right: 1,
          why: 'Saying what you searched lets the curator trust the negative result and decide how to handle the legend. Silence leaves her guessing.',
        },
      },
      { say: 'Notice the job used every seminar skill: a question, sources, a source checked against a story, and writing aimed at one reader.' },
      {
        explain: {
          ask: 'In your own words, why must a museum label meet the same standard of evidence as a research paper?',
          look: ['trust', 'public', 'evidence', 'source', 'accurate', 'visitors'],
          model: 'Visitors trust a museum label as fact and cannot check it themselves. So every claim on it must rest on evidence, even though the footnote stays in the file. A wrong label spreads an error to everyone who reads it.',
        },
      },
      { pause: PAUSE },
      { say: 'Jobs like this exist at museums, historical societies, national parks and archives. Titles vary: research assistant, curatorial assistant, historian.' },
    ],
    recap: [
      'An object file records an accession number, provenance and what is known.',
      'Report gaps and unsupported stories; never fill them with guesses.',
      'Labels come in layers; an object label is short, active and sourced.',
      'A research brief puts the answer first, then flags, then sources.',
    ],
    words: [
      { term: 'curator', means: 'The museum professional who plans exhibits and cares for a collection' },
      { term: 'accession number', means: 'The unique ID a museum gives each object it acquires' },
      { term: 'provenance', means: 'The history of an object’s ownership and how it reached the museum' },
      { term: 'deed of gift', means: 'The signed document that transfers an object to a museum' },
      { term: 'object label', means: 'The short text beside one object in an exhibit' },
      { term: 'NAGPRA', means: 'A 1990 U.S. law on returning Native American remains and sacred objects' },
    ],
    homework: {
      deed: 'Write a 50-word museum label for a real object',
      how: 'Pick an object in a museum’s online collection. Read its record: date, maker, provenance, sources. Write a label of 50 words or fewer, then list the record lines that support each fact.',
      link: 'https://collections.si.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hist302-10',
    title: 'On the job: researching a historic building',
    minutes: 13,
    goals: [
      'Name the four National Register criteria and the idea of integrity',
      'Trace a building through maps, directories and deeds',
      'Write a statement of significance for a preservation board',
    ],
    steps: [
      {
        say: 'Today you work for a city’s historic preservation office. A 1920s brick garage may be torn down. The board asks: does it have historic significance?',
        board: {
          title: 'HIST 302 · Lesson 10: A historic building',
          lines: [
            'The client: a city historic preservation office',
            'The question: is this building significant?',
            'The tools: maps, directories, deeds, permits',
            'The result: a statement of significance',
          ],
        },
      },
      {
        say: 'In the U.S., the national list is the National Register of Historic Places, kept by the National Park Service. It uses four criteria.',
        board: {
          title: 'National Register criteria',
          lines: [
            'A: tied to important events or broad patterns',
            'B: tied to the life of an important person',
            'C: notable design, type, builder or construction',
            'D: likely to yield important information',
            'Usually at least 50 years old',
          ],
        },
      },
      { say: 'A building must also keep its integrity: enough of its original form to show why it matters. A gutted shell may fail even with a grand story.' },
      {
        check: {
          ask: 'The garage was the town’s first car dealership, the start of car culture there. Which criterion fits best?',
          replies: [
            'A: events or broad patterns',
            'B: an important person',
            'D: information potential',
          ],
          right: 0,
          why: 'The building is tied to a broad pattern in the town’s history, the arrival of the car. Criterion B would need a specific important person tied to it.',
        },
      },
      {
        say: 'How do you research a building? Four kinds of source do most of the work, and many are free.',
        board: {
          title: 'Researching a building',
          lines: [
            'Deeds: who owned it, at the county recorder',
            'Sanborn maps: its outline, material and use',
            'City directories: who was there, year by year',
            'Permits and newspapers: when built and changed',
          ],
        },
      },
      { say: 'Sanborn maps were drawn for fire insurers from the 1860s on. They show each building’s outline, material and use. Many are online free.' },
      { say: 'City directories were the phone books before phones: names, addresses and jobs, every year or two. Line them up and a building’s life appears.' },
      { say: 'Let us work the garage from its records, at the cases. The maps and names are invented, but the method is exactly the real one.' },
      {
        lab: {
          title: 'A building’s life from its records',
          at: 1,
          intro: 'Come to the source cases. Today they hold the garage’s file: a map sheet, directory pages and two photographs.',
          steps: [
            {
              do: 'Read the 1925 map sheet',
              see: 'A Sanborn-style sheet shows a one-story brick building marked “Auto Sales and Garage,” with a showroom across the front.',
            },
            {
              do: 'Read the directories',
              see: '1926 to 1958: Hollis Motor Company (invented). 1959 to 1990: a tire shop. From 1991: no listing, so likely empty.',
            },
            {
              do: 'Compare the photographs',
              ask: 'A 1930 photo shows the same brick front and showroom windows as today. What does that support?',
              replies: [
                'Integrity of design and materials',
                'Criterion B',
                'Nothing useful',
              ],
              right: 0,
              why: 'Integrity means the building still shows its historic form. Matching windows and brick are strong evidence of design and materials surviving.',
            },
            {
              do: 'Weigh a rumor',
              ask: 'A neighbor says a famous racer once owned it. No deed or directory shows him. Your report says…',
              replies: [
                'He owned it',
                'The claim is unconfirmed in the deeds and directories, so it does not support criterion B',
                'Nothing at all about the claim',
              ],
              right: 1,
              why: 'Report what you checked and what you found. An unconfirmed story cannot carry a criterion, but saying you looked saves the board from chasing it.',
            },
          ],
          record: 'In your own words: what did the directories show that the map could not?',
          after: 'Map, directories, photos and a rumor checked. That is a building history.',
        },
      },
      {
        solve: {
          title: 'Old enough?',
          prompt: 'The garage was built in 1925. The board meets in 2026. How many years old is the building at that meeting?',
          answer: 101,
          unit: 'years',
          hints: [
            'Subtract the year built from the year of the meeting.',
            '2026 − 1925.',
          ],
          solution: '2026 − 1925 = 101 years. It is well past the usual 50-year line, but age alone proves nothing. It still has to meet a criterion and keep its integrity.',
          after: 'Age opens the door. The criteria decide whether it walks through.',
        },
      },
      { say: 'Age alone proves nothing. Many old buildings are not significant, and a few younger ones are. The criteria and the integrity decide.' },
      { say: 'The board will ask how sure you are. Two records that agree are worth more than one; a record and a photo together are better still.' },
      {
        say: 'The result is a statement of significance. It names the criterion, the period of significance and the evidence, with sources.',
        board: {
          title: 'Statement of significance',
          lines: [
            'Criterion: which one, and why',
            'Period of significance: such as 1925–1958',
            'Evidence: maps, directories, deeds, photos',
            'Integrity: what survives, and what has changed',
          ],
        },
      },
      {
        code: {
          title: 'Write the statement of significance',
          kind: 'write',
          prompt: 'Write a statement of significance for the garage in 4 to 7 sentences. Name the criterion and the period of significance (1925–1958), cite the map and directories, and judge its integrity.',
          starter: 'The garage is old and cool and should be saved.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names the criterion', uses: '\\bCriterion A\\b', flags: 'i' },
            { name: 'Gives the period of significance', uses: '1925[\\s\\S]{0,40}1958' },
            { name: 'Cites the records', uses: '\\b(Sanborn|map|directories|directory)\\b', flags: 'i' },
            { name: 'Judges integrity', uses: '\\bintegrity\\b', flags: 'i' },
          ],
          hints: [
            'Open: the garage is significant under Criterion A as the town’s first car dealership.',
            'Give the period, 1925 to 1958, and why it starts and ends there.',
            'Cite the map and the directories, then judge what survives.',
          ],
          solution: 'The garage is significant under Criterion A as the town’s first automobile dealership, a local mark of the rise of car culture. Its period of significance runs from 1925, when it was built, to 1958, when the dealership closed. A 1925 Sanborn map shows it as “Auto Sales and Garage,” and city directories list the Hollis Motor Company there from 1926 to 1958. The building keeps its integrity of design and materials: a 1930 photograph shows the same brick front and showroom windows seen today. A story that a famous racer owned it could not be confirmed in deeds or directories.',
          review: 'Look for the criterion, a period of significance with reasons, specific cited records and an honest judgment of integrity, without unconfirmed claims.',
          after: 'A board can act on that. Every sentence is checkable.',
        },
      },
      { say: 'One line of ethics. You report the history. You do not decide the building’s fate, or tell the owner his legal rights. The board and a lawyer do that.' },
      {
        check: {
          ask: 'The owner asks you whether he can legally tear the garage down. You…',
          replies: [
            'Tell him yes or no from what you have read',
            'Explain that you report the history, and point him to the board and a lawyer',
            'Refuse to speak to him',
          ],
          right: 1,
          why: 'Legal advice belongs to lawyers, and decisions to the board. A researcher who stays in her lane keeps her reports trusted by every side.',
        },
      },
      {
        note: {
          prompt: 'Name a building you pass often. Which criterion might it meet, and which record would you check first?',
          example: 'The old train station downtown: Criterion A, transportation. First check: a Sanborn map from the 1920s.',
        },
      },
      { pause: PAUSE },
      { say: 'This work is done at state historic preservation offices, consulting firms and city planning departments. It is history with a building at stake.' },
    ],
    recap: [
      'The National Register uses four criteria: events, persons, design and information.',
      'A significant building must also keep its integrity.',
      'Deeds, Sanborn maps, city directories and permits trace a building’s life.',
      'Report the history; leave legal advice to lawyers and decisions to the board.',
    ],
    words: [
      { term: 'National Register of Historic Places', means: 'The official U.S. list of places worth preserving, kept by the National Park Service' },
      { term: 'statement of significance', means: 'The part of a nomination that argues why a place matters, with evidence' },
      { term: 'period of significance', means: 'The span of years when a place gained its importance' },
      { term: 'integrity', means: 'How much of a place’s historic form survives to show its significance' },
      { term: 'Sanborn map', means: 'A detailed fire insurance map showing each building’s outline, material and use' },
      { term: 'city directory', means: 'A yearly book listing residents and businesses by name and address' },
    ],
    homework: {
      deed: 'Trace one building in your town through two historical records',
      how: 'Pick an old building you can see from a public street. Find it on a Sanborn map online and in one other record (a directory, an old photo, a newspaper). Write what each shows and which criterion might fit.',
      link: 'https://www.loc.gov/collections/sanborn-maps/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hist302-11',
    title: 'On the job: the grant proposal',
    minutes: 13,
    goals: [
      'Name the parts of a grant proposal and who funds history',
      'Build and explain a small project budget',
      'Read a proposal the way a review panel does',
    ],
    steps: [
      {
        say: 'Much history is paid for by grants. Today a small historical society hires you to write one: to scan 300 letters and share them online.',
        board: {
          title: 'HIST 302 · Lesson 11: The grant proposal',
          lines: [
            'The client: a historical society with a box of letters',
            'The goal: money to scan and share them',
            'The document: summary, plan, budget, outcomes',
            'The reader: a review panel with twenty others to read',
          ],
        },
      },
      { say: 'Who funds this? In the U.S.: the National Endowment for the Humanities, state humanities councils, private foundations and community funds.' },
      { say: 'Every state has a humanities council, and many give small grants to local history projects. Their websites post the rules and past winners.' },
      {
        say: 'Most proposals have the same parts. Read the funder’s guidelines first, and follow them exactly. Panels reject proposals that break the rules.',
        board: {
          title: 'Parts of a proposal',
          lines: [
            'Summary: the whole project in one short paragraph',
            'Significance: why it matters, and to whom',
            'Work plan: who does what, by when',
            'Budget: every cost, explained',
            'Outcomes: what will exist when it is done',
          ],
        },
      },
      {
        check: {
          ask: 'The guidelines allow a 10-page narrative. Yours is 12 pages. You…',
          replies: [
            'Send it; the extra pages show effort',
            'Cut it to 10; proposals that break the rules may not be read',
            'Shrink the font and margins until it fits',
          ],
          right: 1,
          why: 'Funders set limits so panels can compare proposals fairly. Breaking them, even with tiny fonts, signals that you do not follow instructions.',
        },
      },
      { say: 'Significance is your “so what?” from lesson 1. For a funder it also means who will use the result: teachers, students, families, researchers.' },
      { say: 'The work plan answers “can they do it?” Name who does each task, how long it takes, and the month it will be finished.' },
      {
        say: 'The budget is part of the argument. Every line needs a reason, so the panel sees that you have priced real work.',
        board: {
          title: 'A small budget (sample rates, invented)',
          lines: [
            'Scanning: 300 letters × $4 each = $1,200',
            'Transcribing: 120 hours × $20 = $2,400',
            'Website hosting, 2 years: $300',
            'Total: $3,900',
          ],
        },
      },
      {
        solve: {
          title: 'The matching share',
          prompt: 'This funder pays at most half of a project’s total cost; the society must match the rest in cash or in kind. The total is $3,900. How much must the society provide?',
          answer: 1950,
          unit: 'dollars',
          hints: [
            'If the funder pays half, the society pays the other half.',
            'Half of $3,900.',
          ],
          solution: '$3,900 ÷ 2 = $1,950. The funder gives up to $1,950 and the society matches $1,950, in money or in kind.',
          after: 'Now you know what the society must raise before it applies.',
        },
      },
      { say: 'In-kind gifts often count toward a match: volunteer hours, donated space, a lent scanner. Check the guidelines for what counts and how to value it.' },
      {
        say: 'Then the panel. Reviewers read many proposals in a few days. Clear headings and a plain first paragraph help them more than fine prose.',
        board: {
          title: 'How panels often score',
          lines: [
            'Is the project significant?',
            'Is the plan realistic?',
            'Is the budget reasonable and explained?',
            'Can this team do it?',
          ],
        },
      },
      { say: 'Let us sit on a panel ourselves and read two proposals, both invented.' },
      {
        lab: {
          title: 'Sitting on a review panel',
          at: 0,
          intro: 'Come to the demonstration table. Two invented proposals wait for scores. Read them the way a tired, fair reviewer would.',
          steps: [
            {
              do: 'Read proposal one',
              see: 'It names 300 letters by one mill worker’s family, a scanner, two trained volunteers, a timeline by month and a free website. Clear and small.',
            },
            {
              do: 'Read proposal two',
              see: 'It promises “a complete history of the region” in one year, with no list of sources and a one-line budget: “Research, $40,000.”',
            },
            {
              do: 'Score proposal two',
              ask: 'What is its main weakness?',
              replies: [
                'It is too modest',
                'Its scope is too big, its sources unnamed and its budget unexplained',
                'Its font is too small',
              ],
              right: 1,
              why: 'A panel cannot judge what it cannot see. Unnamed sources and an unexplained budget leave nothing to trust.',
            },
            {
              do: 'Write one helpful comment',
              ask: 'Which comment helps the applicants most?',
              replies: [
                'This is bad.',
                'Name your sources, narrow the scope to one collection, and explain each cost.',
                'Try a different funder.',
              ],
              right: 1,
              why: 'Good reviews are specific and fixable. The applicants can act on that comment and come back stronger.',
            },
          ],
          record: 'In your own words: what made proposal one easy to trust?',
          after: 'Now you know how panels read. Write every proposal for a tired, fair reader.',
        },
      },
      {
        code: {
          title: 'Write the project summary',
          kind: 'write',
          prompt: 'Write the summary for the letters project: 50 to 100 words, two to four sentences. Say what will be scanned, who will use it, and what will exist at the end.',
          starter: 'We want money for our project.',
          tests: [
            { name: 'Between 50 and 100 words', words: [50, 100] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says how many letters', uses: '\\b300\\b' },
            { name: 'Names who will use it', uses: '\\b(students|teachers|researchers|families|public)\\b', flags: 'i' },
            { name: 'Says where it will live', uses: '\\b(online|website)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: who will do what to how many letters.',
            'Sentence two: what the letters tell about.',
            'Then: where they will be, and who will use them.',
          ],
          solution: 'The Millbrook Historical Society, an invented society, will scan and transcribe 300 letters written by one mill worker’s family between 1880 and 1910. The letters tell of work, wages and family life in a textile town. Within one year, every letter will be free to read on a public website, searchable by name and date. Teachers, students, family historians and researchers will be able to use them for the first time.',
          review: 'Look for a concrete what, a who-benefits, a where and a when, in plain words a panel can grasp in one read.',
          after: 'A reviewer knows exactly what she is paying for. That is half the battle.',
        },
      },
      { say: 'Journals work the same way. An article goes to two or three reviewers, and the author answers their comments in a letter to the editor.' },
      {
        check: {
          ask: 'A reviewer’s comment on your work stings. What is the professional response?',
          replies: [
            'Argue with the reviewer in public',
            'Thank them, fix what is fair, and explain politely where you disagree',
            'Never submit anything again',
          ],
          right: 1,
          why: 'Reviewers are unpaid readers trying to help. Taking the fair points and answering the rest with reasons is how work gets published and funded.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a grant budget explain every line instead of giving one total?',
          look: ['trust', 'realistic', 'explain', 'cost', 'plan', 'panel'],
          model: 'An explained budget shows the panel exactly what work the money buys and that the costs are realistic. A single total hides the plan, so reviewers cannot judge it and are less likely to trust it.',
        },
      },
      { pause: PAUSE },
      { say: 'If a grant fails, ask for the reviewers’ comments; many funders share them. Revise and apply again. Many funded projects were turned down once.' },
    ],
    recap: [
      'Grants for history come from the NEH, state humanities councils and foundations.',
      'Follow the funder’s guidelines exactly; a proposal has summary, plan, budget and outcomes.',
      'Explain every budget line, and check what the funder requires as a match.',
      'Write for a tired, fair panel, and take reviewers’ comments as help.',
    ],
    words: [
      { term: 'grant', means: 'Money given for a project, usually after a written proposal is reviewed' },
      { term: 'guidelines', means: 'The funder’s rules for who may apply, what to send and how it is judged' },
      { term: 'cost share', means: 'The part of a project’s cost the applicant must provide, also called a match' },
      { term: 'in-kind', means: 'A contribution of time, space or goods instead of money' },
      { term: 'review panel', means: 'The group of experts who read and score proposals' },
      { term: 'humanities council', means: 'A state nonprofit that funds public history, literature and culture projects' },
    ],
    homework: {
      deed: 'Read a real grant guideline and draft a one-page proposal',
      how: 'Find your state humanities council’s website and read the guidelines for one grant. Then draft one page for a small history project: summary, significance, plan by month and a budget with every line explained.',
      link: 'https://www.neh.gov/grants',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hist302-12',
    title: 'On the job: history for the public',
    minutes: 13,
    goals: [
      'Turn a research paper into a talk for a general audience',
      'Use images and interviews within copyright and consent',
      'Answer a hard question from the audience kindly and honestly',
    ],
    steps: [
      {
        say: 'Your last job case. The town library asks you for a 20-minute evening talk on the harbor research. The audience: neighbors, students and retirees.',
        board: {
          title: 'HIST 302 · Lesson 12: History for the public',
          lines: [
            'The client: a public library’s lecture series',
            'The task: a 20-minute talk with images',
            'The rules: rights, credit lines, consent',
            'The audience: curious, but not experts',
          ],
        },
      },
      {
        say: 'A public talk is not your paper read aloud. Keep the argument, cut the debate among scholars, and add people, places and one good story.',
        board: {
          title: 'From paper to talk',
          lines: [
            'Keep: the question, the answer, the best evidence',
            'Cut: the literature review, most numbers',
            'Add: people, places, one strong story',
            'End: what it means for this town',
          ],
        },
      },
      {
        say: 'Images carry a public talk, but images have owners. In the U.S., copyright decides what you may show and print.',
        board: {
          title: 'Images and rights (U.S.)',
          lines: [
            'Published 1930 or earlier: public domain, as of 2026',
            'U.S. federal government works: public domain',
            'Archive scans: read the archive’s terms',
            'Always give a credit line: what, when, who holds it',
            'Unsure? Ask permission, or choose another image',
          ],
        },
      },
      { say: 'Even a free image needs a credit line: what it is, its date, and the archive that holds it. Your audience may want to find it.' },
      {
        solve: {
          title: 'When does it come free?',
          prompt: 'In the U.S., a work published in 1931 with its copyright properly kept up is protected for 95 years, through the end of 1931 + 95. In what year does it enter the public domain, on January 1?',
          answer: 2027,
          tolerance: 0,
          hints: [
            'Add 95 to 1931 to find the last protected year.',
            '1931 + 95 = 2026. Protection runs through the end of that year.',
          ],
          solution: '1931 + 95 = 2026. Protection runs to December 31, 2026, so the work enters the public domain on January 1, 2027.',
          after: 'Every January 1, another year of works comes free in the U.S.',
        },
      },
      { say: 'So the public domain line moves forward every year. Always check the current rule before you print or post an image.' },
      {
        check: {
          ask: 'You want a 1975 newspaper photo in your talk and on the library’s website. You…',
          replies: [
            'Use it; it is old enough',
            'Ask the paper or its archive for permission, or use a public domain image',
            'Crop off the photographer’s name and use it',
          ],
          right: 1,
          why: 'A 1975 photo is almost surely still under copyright. Posting it online needs permission. Removing a credit makes it worse, not better.',
        },
      },
      {
        say: 'Next, people. If you use an interview, the speaker must have agreed in writing to how it will be used. Oral historians call that a release form.',
        board: {
          title: 'Using oral history',
          lines: [
            'A signed release says how it may be used',
            'People may limit use or ask to stay anonymous',
            'Quote them accurately, and in context',
            'Respect what they asked you to leave out',
          ],
        },
      },
      { say: 'The Oral History Association publishes principles for this work. They ask for informed consent and respect for the speaker’s wishes.' },
      { say: 'If a speaker has died, the release still holds. Where it is unclear, ask the archive that keeps the recording before you use it.' },
      { say: 'Let us choose images and recordings for the talk, at the source cases.' },
      {
        lab: {
          title: 'Choosing images for the talk',
          at: 1,
          intro: 'Come to the source cases. Today they hold the pictures and recordings you might use. Decide what you may show, and how to credit it.',
          steps: [
            {
              do: 'Look at the 1855 harbor engraving',
              ask: 'It was published in a magazine in 1855. Can you show it?',
              replies: [
                'Yes; it is in the U.S. public domain. Credit the source.',
                'No; it is still under copyright',
                'Only if you pay a fee to the magazine',
              ],
              right: 0,
              why: 'Anything published in the U.S. in 1930 or earlier is in the public domain as of 2026. You may show it, and you still credit where the copy came from.',
            },
            {
              do: 'Look at a 1982 photograph',
              see: 'A local photographer’s 1982 picture of the harbor’s last pier is still under copyright. The library writes to her; she agrees, and asks for a credit line.',
            },
            {
              do: 'Read the oral history file',
              ask: 'A dockworker’s 1979 interview has a release for “research use only.” Can you play it in a public talk?',
              replies: [
                'Yes, any use is fine now',
                'Not without further permission; the release limits its use',
                'Yes, if you leave out his name',
              ],
              right: 1,
              why: 'A release sets the terms. A public talk goes beyond research use, so you ask the archive, and the family if needed, before playing it.',
            },
            {
              do: 'Write the credit line',
              see: 'You write: “The harbor from the north, 1855. Engraving. Courtesy of the town archive.” What it is, when, and who holds it.',
            },
          ],
          record: 'In your own words: why does even a public domain image need a credit line?',
          after: 'Every image cleared and credited. Now the talk can be posted online without trouble.',
        },
      },
      {
        code: {
          title: 'Open the talk',
          kind: 'write',
          prompt: 'Write the first 40 to 100 words of your library talk on the harbor: three to five sentences that open on a moment from a source, then ask the question you will answer.',
          starter: 'Today I am going to talk about the historiography of the harbor.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Asks the question', uses: '\\?' },
            { name: 'Opens on a dated moment', uses: '\\b1[89]\\d\\d\\b' },
            { name: 'No scholar’s jargon', lacks: '\\b(historiography|literature review)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with one person on one day, from the ledger or the letter.',
            'Then show the change: the harbor going quiet.',
            'Ask the question, and promise what you will show.',
          ],
          solution: 'On a cold morning in 1858, a clerk opened this ledger and wrote down his ship’s last cargo of cotton. Within a few years, the harbor below this library had gone quiet. What happened to a town that had lived by the sea? Tonight I will show you what the records say, and one family story they do not support.',
          review: 'Look for a concrete opening moment drawn from a source, a clear question, a promise of what the talk will show, and plain words a general audience can follow.',
          after: 'Nobody in that room will check their phone. That is how a public talk should open.',
        },
      },
      { say: 'Then the audience. Plan for one hard question: someone whose family story you contradict. Be kind. Let the evidence speak, and never mock it.' },
      {
        check: {
          ask: 'An audience member says your talk is wrong because her grandfather told her a different story. Best reply?',
          replies: [
            'Tell her family stories are worthless',
            'Thank her, say what the records show, and ask whether she has letters or photos',
            'Agree with her to avoid trouble',
          ],
          right: 1,
          why: 'Family memory is a source too, to be weighed, not dismissed. Asking for her papers may even add evidence. Agreeing falsely misleads the whole room.',
        },
      },
      {
        note: {
          prompt: 'Write the one story from your own research you would tell a room of neighbors, in three sentences.',
          example: 'A clerk wrote the last cotton cargo in 1858. Within years the harbor emptied. The railroad, not the sea, took its trade.',
        },
      },
      { pause: PAUSE },
      { say: 'Public history is a field of its own: library programs, podcasts, walking tours, documentaries. Each needs the same honesty as a paper.' },
      { say: 'That ends the job cases. Next unit, you carry one research project of your own from plan to finished essay.' },
    ],
    recap: [
      'A public talk keeps the argument and adds people, places and one story.',
      'In the U.S., works published in 1930 or earlier are public domain as of 2026; credit every image.',
      'Use interviews only as their signed release allows.',
      'Meet a hard audience question kindly, with the evidence.',
    ],
    words: [
      { term: 'public history', means: 'History made for general audiences: museums, talks, tours, podcasts' },
      { term: 'public domain', means: 'Works no longer under copyright, free for anyone to use' },
      { term: 'copyright', means: 'The legal right of a creator to control copies of a work' },
      { term: 'credit line', means: 'A short note saying what an image is, its date and who holds it' },
      { term: 'release form', means: 'A signed agreement saying how an interview may be used' },
      { term: 'oral history', means: 'A recorded interview about a person’s memories of the past' },
    ],
    homework: {
      deed: 'Plan a 5-minute public talk with three cleared images',
      how: 'Outline a five-minute talk on your question for a general audience. Find three images in a free archive such as the Library of Congress, check each one’s rights statement, and write a credit line for each.',
      link: 'https://www.loc.gov/free-to-use/',
    },
  },

  // ═══════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hist302-13',
    title: 'Your project: question, sources and plan',
    minutes: 13,
    goals: [
      'Choose a question small enough for a 1,000-word essay',
      'Find primary and scholarly sources you can reach this week',
      'Write a proposal with a dated four-week plan',
    ],
    steps: [
      {
        say: 'This is the last unit. For four lessons you carry one real piece of research from question to finished essay. It is yours to keep and to show.',
        board: {
          title: 'HIST 302 · Lesson 13: Plan your project',
          lines: [
            'The project: a 1,000-word research essay, yours',
            'Lesson 13: question, sources, plan',
            'Lesson 14: gather the evidence and draft',
            'Lesson 15: check and improve',
            'Lesson 16: finish, present and show',
          ],
        },
      },
      {
        say: 'The finished project has four parts. Each lesson’s homework builds one step of it, in real life.',
        board: {
          title: 'What you will finish',
          lines: [
            'A question and a one-page proposal',
            'An essay of about 1,000 words, with notes',
            'A bibliography in Chicago style',
            'A five-minute talk given to a real listener',
          ],
        },
      },
      { say: 'A thousand words is short. That is the point. A small question answered well beats a big one left half done.' },
      { say: 'Your question should be yours: something you actually want to know. Curiosity carries a project through the dull weeks.' },
      {
        check: {
          ask: 'Which question fits a 1,000-word essay built on online sources?',
          replies: [
            'What caused the Industrial Revolution?',
            'How did newspapers in one city report the 1918 flu in its first month?',
            'Everything about the Civil War',
          ],
          right: 1,
          why: 'It has one city, one month and one kind of source, which digitized newspapers can answer. The others are whole fields.',
        },
      },
      {
        say: 'Choose sources you can reach this week, from home. Free digitized collections make that possible.',
        board: {
          title: 'Sources you can reach',
          lines: [
            'Chronicling America: historic U.S. newspapers',
            'National Archives catalog, and DocsTeach',
            'Library of Congress digital collections',
            'Your library’s databases, with your library card',
          ],
        },
      },
      { say: 'Aim for at least three primary sources and three scholarly works. Before you commit, open each and read a page. A link is not yet a source.' },
      {
        say: 'Then the plan. Put dates on the four steps, and a small “done” for each, so you always know your next action.',
        board: {
          title: 'A four-week plan',
          lines: [
            'Week 1: proposal written; sources saved',
            'Week 2: notes taken; full rough draft',
            'Week 3: audit, one reader, revision',
            'Week 4: notes checked, talk given, work shared',
          ],
        },
      },
      {
        solve: {
          title: 'How many hours do you have?',
          prompt: 'You have 4 weeks and can give 3 sittings a week of 40 minutes each. How many hours is that in all?',
          answer: 8,
          unit: 'hours',
          hints: [
            'Count the sittings first: 4 weeks × 3.',
            '12 sittings × 40 minutes = 480 minutes. Divide by 60.',
          ],
          solution: '4 × 3 = 12 sittings. 12 × 40 = 480 minutes. 480 ÷ 60 = 8 hours.',
          after: 'Eight hours is enough for a thousand good words, if you spend it well.',
        },
      },
      { say: 'Reading can eat all eight hours. Cap it at about half, and start writing even while you still feel unready. Everyone does.' },
      { say: 'Let us test a few plans first, at the demonstration table.' },
      {
        lab: {
          title: 'Scoping your project',
          at: 0,
          intro: 'Come to the demonstration table. Two student plans are laid out, with the ground rules beside them. Judge each before you write your own.',
          steps: [
            {
              do: 'Read the first plan',
              ask: 'Plan: “Why did the 1919 Boston police strike fail? Sources: newspapers, September 1919.” Is it feasible?',
              replies: [
                'Yes: narrow and dated, and papers across the country covered it',
                'No: far too narrow to write about',
                'No: there was no such strike',
              ],
              right: 0,
              why: 'The Boston police struck in September 1919, and the story ran nationwide. A month of digitized newspapers can answer a question about it.',
            },
            {
              do: 'Read the second plan',
              ask: 'Plan: “How did women change America? Sources: books.” What is the fix?',
              replies: [
                'Add more topics',
                'Narrow it to a group, a place and years, and name the sources',
                'Keep it; big is bold',
              ],
              right: 1,
              why: 'A group, a place and a span of years make it answerable, and named sources make it checkable.',
            },
            {
              do: 'Read the ground rules',
              see: 'Every quotation and borrowed idea gets a note. If you use any AI tool, check everything it says against real sources, and follow your school’s rules.',
            },
            {
              do: 'Set the first deadline',
              see: 'You write: “Proposal done by Sunday. Three primary sources opened and saved by Wednesday.” Small, dated and easy to check.',
            },
          ],
          record: 'In your own words: what makes a project plan one you can actually finish?',
          after: 'A plan that names its sources and its dates is a plan that gets finished.',
        },
      },
      { say: 'Now write your proposal, on the desk, while the idea is fresh.' },
      {
        code: {
          title: 'Write your proposal',
          kind: 'write',
          prompt: 'Write a short proposal for your own project: your question, at least two named sources and where they are, and when each step will be done. 60 to 150 words.',
          starter: 'I will write about history.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Asks the question', uses: '\\?' },
            { name: 'Says where the sources are', uses: '\\b(Chronicling America|archives?|database|library|Library of Congress|National Archives|collections?)\\b', flags: 'i' },
            { name: 'Gives dates or weeks', uses: '\\b(by|week|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with “Question:” and a narrow how or why question.',
            'Then “Sources:” naming the records and where you will read them.',
            'End with “Plan:” and a date or week for each step.',
          ],
          solution: 'Question: how did newspapers in three U.S. cities report the 1919 Boston police strike in its first two weeks? Sources: articles from September 1919 in Chronicling America, and the National Archives catalog for any federal records. For scholarship, I will start with a recent book on the strike from my library and follow its footnotes. Plan: proposal done by Sunday; sources saved by the end of week one; a full draft by the end of week two; revision in week three; the talk in week four.',
          review: 'Look for a narrow, answerable question, named sources with where they live, and a plan with a date for each step.',
          after: 'That is your contract with yourself. Keep it where you will see it.',
        },
      },
      {
        check: {
          ask: 'You open your third source and it does not help your question at all. What now?',
          replies: [
            'Keep it on the list anyway',
            'Find a replacement, or adjust the question to the sources you have',
            'Give up the project',
          ],
          right: 1,
          why: 'Sources and questions shape each other. Swap the source, or bend the question toward the evidence that exists, and log the change.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a small question make a better 1,000-word essay than a big one?',
          look: ['narrow', 'evidence', 'depth', 'finish', 'specific', 'answer'],
          model: 'A small question can be answered fully with real evidence in a thousand words. A big one forces vague summary with no room for sources or analysis, so it never really gets answered.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a research log from today: each search, each source opened, each change to the question. It will save you in lesson 15.' },
      { say: 'The plan is your contract with yourself. When the week gets busy, it tells you the next small step.' },
    ],
    recap: [
      'The project: a 1,000-word research essay with notes, a bibliography and a talk.',
      'Pick a small question you care about and can answer from reachable sources.',
      'Open every source before you commit to it.',
      'Put a date on every step, and keep a research log.',
    ],
    words: [
      { term: 'research log', means: 'A dated record of searches, sources found and changes to the question' },
      { term: 'scope', means: 'How much time, place and material the project covers' },
      { term: 'milestone', means: 'A dated, checkable step on the way to the finished project' },
      { term: 'DocsTeach', means: 'The National Archives’ free site of primary sources for learning' },
      { term: 'digital collection', means: 'An archive’s or library’s scanned sources, free to read online' },
    ],
    homework: {
      deed: 'Write your project proposal and save three primary sources',
      how: 'Choose your question. Write a one-page proposal: question, sources and where they are, and a dated four-week plan. Find, open and save at least three primary sources, noting each one’s full citation.',
      link: 'https://www.loc.gov/collections/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hist302-14',
    title: 'Your project: gather the evidence and draft',
    minutes: 14,
    goals: [
      'Take notes that keep quotation, paraphrase and comment apart',
      'Build an evidence table and read a thesis out of it',
      'Write a complete rough draft quickly',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you do the work: take notes from your sources, find your answer, and draft the whole essay.',
        board: {
          title: 'HIST 302 · Lesson 14: Gather and draft',
          lines: [
            'Notes that carry their citations',
            'An evidence table: claim, source, evidence, page',
            'A thesis read out of the evidence',
            'A fast, complete rough draft',
          ],
        },
      },
      {
        say: 'Take every note with its source attached. One note, one idea, one citation. You will thank yourself the night before the deadline.',
        board: {
          title: 'A good research note',
          lines: [
            'Source: full citation, with page or link',
            'Quote: exact words, inside quotation marks',
            'Or paraphrase: clearly in your own words',
            'Comment: why it matters, marked as yours',
          ],
        },
      },
      { say: 'Keep your words and the source’s apart. Mixed-up notes are how honest people end up plagiarizing by accident.' },
      {
        check: {
          ask: 'You copied a sentence into your notes without quotation marks. Now you cannot tell it from your own words. The fix is…',
          replies: [
            'Use it as your own',
            'Recheck the source for that note, and mark quotations every time from now on',
            'Delete the whole source',
          ],
          right: 1,
          why: 'Go back to the source and mark the exact words. From then on, quotation marks go on the moment you copy.',
        },
      },
      {
        say: 'Then build an evidence table. Each row: a claim you might make, the source, the exact evidence and the page. Patterns show up fast.',
        board: {
          title: 'An evidence table',
          lines: [
            'Claim | Source | Evidence | Page',
            'Rows that agree: a pattern',
            'Rows that clash: a complication to explain',
            'Empty claims: cut them, or search more',
          ],
        },
      },
      { say: 'Now look down the table and ask: what is my answer? That answer, with a “because,” is your thesis. It may not be what you expected.' },
      { say: 'Good. A surprise means you are reading the evidence, not decorating a belief you brought with you.' },
      { say: 'If the table has a claim with only one row behind it, either search for more or make that claim smaller.' },
      { say: 'Let us practice on the harbor records, at the source cases.' },
      {
        lab: {
          title: 'Notes and an evidence table',
          at: 1,
          intro: 'Come to the source cases. Take notes from the letter, the ledger and the census page, and build three rows of an evidence table.',
          steps: [
            {
              do: 'Take a note from the letter',
              ask: 'Which note is safe to use later?',
              replies: [
                'Merchant says the railroad stole the trade (no quote marks, no source)',
                '“The railroad takes the cotton straight inland.” Merchant’s letter, 1856, folder 3',
                'Railroads were bad for harbors',
              ],
              right: 1,
              why: 'Exact words in quotation marks, with the source and where it is filed. You can quote it or paraphrase it later without going back.',
            },
            {
              do: 'Add a row from the ledger',
              see: 'Claim: cotton cargoes fell after the railroad came. Evidence: cotton on most voyages in 1852, on few by 1857. Source: ship’s ledger, 1851–1858.',
            },
            {
              do: 'Spot a clash',
              ask: 'The census shows more dockworkers in 1860 than in 1850. What do you do with it?',
              replies: [
                'Hide it so the pattern stays clean',
                'Add it to the table and explain it: other cargoes, or more people but less cotton',
                'Change the ledger’s dates to match',
              ],
              right: 1,
              why: 'A clashing row is a complication, and complications make good essays. Explaining it honestly sharpens the thesis.',
            },
            {
              do: 'Read the table',
              see: 'Two rows agree that cotton left the harbor; one complicates it. Your thesis: the railroad drew off the cotton, but the harbor’s work did not end at once.',
            },
          ],
          record: 'In your own words: how did the clashing census row change the thesis?',
          after: 'Three rows, one pattern, one complication. That is how a thesis is earned.',
        },
      },
      {
        say: 'Now draft. Fast and complete beats slow and perfect. Write every section, even badly, then stop.',
        board: {
          title: 'A 1,000-word draft',
          lines: [
            'Introduction: about 150 words, question and thesis',
            'Three body paragraphs: about 200 words each',
            'Counterargument: about 100 words',
            'Conclusion: about 150 words, the “so what?”',
          ],
        },
      },
      {
        solve: {
          title: 'Words still to write',
          prompt: 'You have written an introduction of 160 words and two body paragraphs of 210 and 190 words. Your target is 1,000 words. How many words remain to write?',
          answer: 440,
          unit: 'words',
          hints: [
            'Add what you have written: 160 + 210 + 190.',
            '560 written. Take it from 1,000.',
          ],
          solution: '160 + 210 + 190 = 560 words. 1,000 − 560 = 440 words: one more body paragraph, the counterargument and the conclusion.',
          after: 'Knowing what is left turns a vague worry into a short list.',
        },
      },
      { say: 'Put a note marker in as you draft, even a placeholder like [Ledger, p. 4]. Adding citations afterward is where errors creep in.' },
      {
        code: {
          title: 'Draft the introduction',
          kind: 'write',
          prompt: 'Using the harbor case or your own project, write an introduction of 70 to 160 words: open on a moment, ask the question, give the debate in a sentence, and state your thesis with “because.”',
          starter: 'In this essay I will talk about my topic.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Asks the question', uses: '\\?' },
            { name: 'States a thesis with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'No announcing', lacks: '\\bIn this essay\\b|\\bI will\\b', flags: 'i' },
          ],
          hints: [
            'Begin with one concrete moment from a source, with its year.',
            'Ask your question, then name what historians have said in one sentence.',
            'End with your thesis: what happened, “because” why.',
          ],
          solution: 'In 1852, cotton filled nearly every ship that left the harbor. By 1857, the ledgers show it on only a few. Why did a busy port lose the trade it had lived on? Historians have blamed falling prices and silted channels. The ledgers, a merchant’s letters and two census counts suggest another answer: the harbor lost its cotton because the new railroad carried it straight inland, though work at the docks did not vanish at once.',
          review: 'Look for a concrete opening, a clear question, the debate in brief and a thesis with a reason, with no announcing.',
          after: 'With that introduction, every paragraph after it knows its job.',
        },
      },
      {
        check: {
          ask: 'Halfway through drafting you see that your best source cuts against your thesis. Best move?',
          replies: [
            'Keep drafting the old thesis',
            'Stop, reread the evidence table, and revise the thesis to fit',
            'Drop the source from the essay',
          ],
          right: 1,
          why: 'The thesis serves the evidence, not the other way round. Ten minutes of rethinking now saves a paper that falls apart under questions.',
        },
      },
      {
        note: {
          prompt: 'Write your thesis as it stands after your notes, with a “because.” Then name the one piece of evidence that best supports it.',
          example: 'The harbor lost its cotton because the railroad took it inland. Best evidence: the 1851–1858 ledger.',
        },
      },
      { pause: PAUSE },
      { say: 'Save the draft in two places, on your computer and in the cloud or on a drive. Losing a draft is a lesson nobody wants.' },
      { say: 'Finish the draft before you fix anything. Next lesson we check it hard, and a rough draft is exactly what that work needs.' },
    ],
    recap: [
      'One note, one idea, one citation; keep quotation, paraphrase and comment apart.',
      'An evidence table shows patterns, complications and empty claims.',
      'Read your thesis out of the evidence, even when it surprises you.',
      'Draft fast and complete, with note markers as you go.',
    ],
    words: [
      { term: 'evidence table', means: 'A grid of claims, sources, evidence and pages used to see patterns' },
      { term: 'rough draft', means: 'A complete first version written to be revised' },
      { term: 'complication', means: 'Evidence that does not fit the pattern and must be explained' },
      { term: 'note marker', means: 'A placeholder in a draft showing where a citation goes' },
      { term: 'accidental plagiarism', means: 'Using a source’s words as your own because notes were not marked' },
    ],
    homework: {
      deed: 'Build an evidence table and write a full rough draft',
      how: 'From your saved sources, build an evidence table of at least six rows and write your thesis with a “because.” Then set a 30-minute timer and draft every section, even in a few rough sentences, with note markers. Save it in two places.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hist302-15',
    title: 'Your project: check and improve',
    minutes: 13,
    goals: [
      'Audit your own draft for argument and evidence',
      'Get useful feedback from a real reader',
      'Revise claims to fit the evidence exactly',
    ],
    steps: [
      {
        say: 'You have a rough draft. Today you check it like an editor and improve it like a professional, in passes, largest first.',
        board: {
          title: 'HIST 302 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: argument (a reverse outline)',
            'Pass 2: evidence (every claim, its source)',
            'Pass 3: a real reader',
            'Pass 4: sentences, notes and bibliography',
          ],
        },
      },
      { say: 'Pass one: a reverse outline of your own draft. One line a paragraph. Does each line build the thesis? Is the order the best one?' },
      {
        say: 'Pass two: test every claim. Mark each factual sentence. Is it in your evidence table? Is the source strong enough to carry it?',
        board: {
          title: 'The claim audit',
          lines: [
            'Each fact: in my notes, with a page?',
            'Each quotation: copied exactly, checked again',
            'Each big claim: more than one source?',
            'Each “all” or “always”: true, or hedge it',
          ],
        },
      },
      {
        check: {
          ask: 'A sentence says “Every merchant left by 1860.” Your notes show three merchants who left. Best fix?',
          replies: [
            'Keep it; it sounds strong',
            '“At least three of the town’s merchants left by 1860.”',
            'Delete the whole paragraph',
          ],
          right: 1,
          why: 'The fitted claim says exactly what the evidence shows. It is just as interesting, and nobody can knock it down.',
        },
      },
      { say: 'Let us audit a classmate’s draft first. It is invented, and it has the faults real drafts have.' },
      {
        lab: {
          title: 'Auditing a draft',
          at: 0,
          intro: 'Come to the demonstration table. An invented draft on the harbor is marked up in pencil. Audit it the way you will audit your own.',
          steps: [
            {
              do: 'Read the thesis',
              ask: 'The thesis says: “The harbor declined for many reasons.” What is wrong?',
              replies: [
                'Nothing at all',
                'It names no reason; it is a topic, not a claim',
                'It is too long',
              ],
              right: 1,
              why: 'A thesis must commit to an answer someone could dispute. “Many reasons” commits to nothing.',
            },
            {
              do: 'Audit paragraph two',
              see: 'Three sentences have notes. One, “sailors earned more than farmers,” has none and is not in the notes. You flag it: find a source or cut it.',
            },
            {
              do: 'Check a quotation',
              ask: 'The draft quotes the letter as “the railroad stole the cotton.” The letter says “takes the cotton straight inland.” What is this?',
              replies: [
                'A misquotation; fix it to the exact words',
                'Fine; it means the same',
                'An acceptable paraphrase',
              ],
              right: 0,
              why: 'Words inside quotation marks must be exact. Changing them, even to sound livelier, misrepresents the source.',
            },
            {
              do: 'Read the reader’s answers',
              see: 'The reader says the thesis was clear by the end, but not at the start. The fix: move the clear version up into the introduction.',
            },
          ],
          record: 'In your own words: which of these faults do you expect to find in your own draft?',
          after: 'Now do the same to your own draft. Be as strict with yourself as you were with this one.',
        },
      },
      {
        solve: {
          title: 'How much is unsupported?',
          prompt: 'Your audit marks 24 factual sentences. 18 have a source in your notes. What percent of the factual sentences are unsupported?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Unsupported sentences: 24 − 18.',
            '6 of 24. Divide and multiply by 100.',
          ],
          solution: '24 − 18 = 6 unsupported. 6 ÷ 24 = 0.25, or 25%.',
          after: 'A quarter unsupported is common in a rough draft. Now fix each one.',
        },
      },
      { say: 'Each unsupported sentence gets one of three treatments: a source, a softer claim, or the cut.' },
      { say: 'Do the audit on paper if you can. A pencil mark beside each fact is quick, and it shows you the gaps at a glance.' },
      {
        say: 'Pass three: a real reader. Ask a friend or relative to read it and answer three questions, in writing if you can.',
        board: {
          title: 'Three questions for a reader',
          lines: [
            'What is my answer, in one sentence?',
            'Where did you get lost or bored?',
            'What would you ask me about it?',
          ],
        },
      },
      { say: 'If your reader cannot state your thesis, the problem is the draft, not the reader. Make the thesis plainer, and say it again at the end.' },
      { say: 'Use writing tools with care. A grammar checker helps with commas. An AI tool can be wrong about facts and sources. Check all of it yourself.' },
      {
        say: 'Pass four comes last: sentences, then every note against its source, then the bibliography against the notes.',
        board: {
          title: 'Pass four',
          lines: [
            'Read aloud; fix what you stumble on',
            'Past tense, active verbs, name who acted',
            'Each note checked against its source',
            'Bibliography matches the notes',
          ],
        },
      },
      {
        code: {
          title: 'Fit the paragraph to the evidence',
          kind: 'write',
          prompt: 'Revise this paragraph to fit the evidence: three merchants’ letters, and a ledger showing cotton on most voyages in 1852 but few by 1857. Use 3 to 5 sentences, name the evidence, and hedge where needed.',
          starter: 'Every merchant in town left by 1860 because of the railroad. It was a disaster. Trade was destroyed.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'No overclaiming', lacks: '\\b(every merchant|disaster|destroyed)\\b', flags: 'i' },
            { name: 'Names the ledger', uses: '\\bledger\\b', flags: 'i' },
            { name: 'Names the letters', uses: '\\bletters?\\b', flags: 'i' },
            { name: 'Fits the claim to the evidence', uses: '\\b(suggests?|at least|some|most|many)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with what the letters actually show: at least three merchants.',
            'Add what the ledger shows, with its years.',
            'End with what the evidence suggests, and what it cannot show.',
          ],
          solution: 'At least three of the town’s merchants wrote that the railroad was drawing their trade away. The ship’s ledger supports them: cotton appears on most voyages in 1852 but on only a few by 1857. Together, the letters and the ledger suggest that the railroad cut deeply into the harbor’s cotton trade. They do not show how all of the town’s traders fared, so the claim stays with the cotton trade.',
          review: 'Look for claims sized to the evidence, the letters and ledger named, a hedge where the evidence thins, and an honest limit.',
          after: 'Smaller words, stronger paragraph. That is what an audit buys you.',
        },
      },
      {
        check: {
          ask: 'Which pass should come last?',
          replies: [
            'Rethinking the argument',
            'Sentences, the notes’ format and the bibliography',
            'Choosing a new question',
          ],
          right: 1,
          why: 'Small things last. Polishing sentences and notes before the argument is settled wastes work on paragraphs you may cut.',
        },
      },
      {
        note: {
          prompt: 'List the three changes your audit or your reader made you make, most important first.',
          example: 'Moved the clear thesis to the introduction; cut an unsourced claim; fixed one misquotation.',
        },
      },
      { pause: PAUSE },
      { say: 'Save the old draft beside the new one. In an interview, showing how a draft improved is one of the best stories you can tell.' },
      { say: 'Next lesson is the finish: the notes, the bibliography, the talk, and how to put this project on a résumé.' },
    ],
    recap: [
      'Check in passes: argument, evidence, a reader, then sentences and notes.',
      'Every factual sentence needs a source, a softer claim or the cut.',
      'Quotations must be exact; check each against the source.',
      'A reader who cannot state your thesis is telling you to make it plainer.',
    ],
    words: [
      { term: 'claim audit', means: 'Checking every factual sentence in a draft against its source' },
      { term: 'misquotation', means: 'Words in quotation marks that differ from the source' },
      { term: 'feedback', means: 'A reader’s response that shows how the draft lands' },
      { term: 'version history', means: 'Saved earlier drafts that show how the work changed' },
      { term: 'unsupported claim', means: 'A statement with no source in your notes behind it' },
    ],
    homework: {
      deed: 'Audit your draft, get one reader’s answers, and revise',
      how: 'Reverse-outline your draft and audit every factual sentence. Give it to one reader with the three questions. Revise in passes, then save the new version beside the old and list your changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hist302-16',
    title: 'Your project: finish, present and show',
    minutes: 13,
    goals: [
      'Finish a clean essay with a title, notes and a bibliography',
      'Give a five-minute talk and take questions',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'This is the last lesson. You finish the essay, present it to a real listener, and learn to show it to the people who hire and admit.',
        board: {
          title: 'HIST 302 · Lesson 16: Finish and show',
          lines: [
            'Finish: notes, bibliography, a clean copy',
            'Present: a five-minute talk',
            'Show: portfolio, résumé, interview',
            'Next: where research can take you',
          ],
        },
      },
      {
        say: 'First, the finish. A clean copy has a title that states the argument, page numbers, notes and a bibliography.',
        board: {
          title: 'The finishing checklist',
          lines: [
            'Title: says the argument, not just the topic',
            'Notes: Chicago style, numbered in order',
            'Bibliography: every work cited, A to Z by author',
            'One last read aloud, then save as a PDF',
          ],
        },
      },
      {
        check: {
          ask: 'Which title is best for the finished essay?',
          replies: [
            'History Essay',
            'The Harbor',
            'Cotton Goes Inland: How a Railroad Drew Off a Harbor’s Trade, 1852–1857',
          ],
          right: 2,
          why: 'A good history title names the subject, the argument and the years. A reader knows what you claim before page one.',
        },
      },
      {
        say: 'Then the talk: five minutes, one story, one answer. Here is a shape that works.',
        board: {
          title: 'A five-minute talk',
          lines: [
            '30 seconds: a moment from a source',
            '1 minute: the question, and why it matters',
            '3 minutes: your answer and two pieces of evidence',
            '30 seconds: the “so what?” Then take questions',
          ],
        },
      },
      {
        solve: {
          title: 'How long a script?',
          prompt: 'You speak at about 130 words a minute (time yourself; yours may differ). The talk is 5 minutes. About how many words should your script hold?',
          answer: 650,
          unit: 'words',
          hints: [
            'Words equal pace times minutes.',
            '130 × 5.',
          ],
          solution: '130 × 5 = 650 words. Your essay is about 1,000, so the talk keeps about two-thirds of the words and much less of the detail.',
          after: 'Six hundred fifty words. Keep the story, the answer and two strong pieces of evidence.',
        },
      },
      { say: 'Practice once aloud with a timer. Then give it to a real person and take one hard question. You already know how to answer honestly.' },
      { say: 'Share the PDF too. A teacher, a relative or a local historical society may be glad to read it, and to tell you what they know.' },
      {
        say: 'Now show it. Researchers, analysts, writers and many other jobs want exactly what you did. Name it in their language.',
        board: {
          title: 'On a résumé',
          lines: [
            'Research project: [title], [month year]',
            'Framed a research question; found 6+ sources',
            'Analyzed primary sources from online archives',
            'Wrote a 1,000-word argued essay with citations',
            'Presented findings and answered questions',
          ],
        },
      },
      { say: 'In an interview, use the STAR shape: the situation, your task, the actions you took, and the result. Add what you learned.' },
      { say: 'Keep the answer under two minutes. Interviewers remember one clear story far better than a long list of tasks.' },
      { say: 'Let us practice the interview here, at the table. I will ask; you answer.' },
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table. I will play the interviewer and Pilar will time you. Answer the way you would for a real job.',
          steps: [
            {
              do: 'Answer the first question',
              ask: '“Tell me about a long project you finished.” Which opening is strongest?',
              replies: [
                'I wrote a history paper.',
                'I had four weeks to answer one question about my town’s harbor, from the records.',
                'I do not really have one.',
              ],
              right: 1,
              why: 'It sets the situation and the task at once, specifically. The interviewer wants to hear the rest.',
            },
            {
              do: 'Answer the second question',
              ask: '“What went wrong, and what did you do?”',
              replies: [
                'Nothing went wrong',
                'My best source cut against my first thesis, so I rewrote the thesis to fit the evidence',
                'My professor was unfair to me',
              ],
              right: 1,
              why: 'A real problem, solved by a sound action, shows judgment. “Nothing went wrong” sounds untrue, and blaming others sounds worse.',
            },
            {
              do: 'Name the skill',
              see: 'You end: “I can find sources, judge them, and write a clear argument to a deadline.” Any office needs that.',
            },
            {
              do: 'Share the work',
              ask: 'Where should the finished essay live?',
              replies: [
                'Only in your downloads folder',
                'A portfolio page or a shared PDF you can link from your résumé',
                'Nowhere; it is finished',
              ],
              right: 1,
              why: 'Work that can be linked can be read. A writing sample is often asked for in job and graduate applications.',
            },
          ],
          record: 'In your own words: what is the one thing you want an interviewer to remember about your project?',
          after: 'Situation, task, action, result, and a lesson. You told it well.',
        },
      },
      {
        code: {
          title: 'Your STAR answer',
          kind: 'write',
          prompt: 'Write a STAR answer to “Tell me about a research project”: 3 to 5 sentences, 50 to 130 words, using your own project or the harbor case. Include what you learned.',
          starter: 'I did a project and it was basically fine and stuff.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says how you found evidence', uses: '\\b(sources?|archives?|records)\\b', flags: 'i' },
            { name: 'Gives a result or lesson', uses: '\\b(learned|result|finished|presented)\\b', flags: 'i' },
            { name: 'Professional words', lacks: '\\b(basically|stuff|I guess)\\b', flags: 'i' },
          ],
          hints: [
            'Situation and task: the time you had and the question.',
            'Action: the sources you found and one problem you solved.',
            'Result: what you finished, and what you learned.',
          ],
          solution: 'In my senior seminar I had four weeks to answer one question: why my town’s harbor lost its cotton trade in the 1850s. I found a ship’s ledger, merchants’ letters and census pages in online archives, and I read the scholars who had studied the decline. My best source cut against my first thesis, so I rewrote the thesis to fit the evidence. I finished a 1,000-word essay with full citations and presented it to a public audience. I learned to manage a long project and to follow the evidence even when it surprised me.',
          review: 'Look for a clear situation and task, specific actions with sources, a real problem handled, a concrete result and a lesson, in plain professional words.',
          after: 'Say that aloud a few times and it is ready for any interview.',
        },
      },
      { say: 'Where can this lead? Graduate school, archives, museums, public history, journalism, law, policy and business research all use these skills daily.' },
      { say: 'To keep going: the American Historical Association has career resources for history students, and several journals publish undergraduate papers.' },
      {
        check: {
          ask: 'A graduate program asks for a writing sample. Which is best to send?',
          replies: [
            'Your finished, revised and cited research essay',
            'Your first rough draft',
            'A list of books you have read',
          ],
          right: 0,
          why: 'A writing sample should show your best finished work: a clear argument, real evidence and clean citations.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what can you now do that you could not do before this seminar?',
          look: ['question', 'sources', 'evidence', 'argument', 'revise', 'present'],
          model: 'I can turn a topic into an answerable question, find and judge sources, map what scholars have argued, build a thesis from evidence, revise honestly and present and defend what I found.',
        },
      },
      { pause: PAUSE },
      { say: 'Thank you for this seminar. You asked a real question, read the field, argued from evidence and stood behind it. That is the work of a historian.' },
    ],
    recap: [
      'A finished essay has an arguing title, numbered notes and a matching bibliography.',
      'A five-minute talk: a moment, the question, the answer with evidence, the “so what?”',
      'Name the project on a résumé in skill words, and tell it in the STAR shape.',
      'Keep the essay as a writing sample you can link and send.',
    ],
    words: [
      { term: 'writing sample', means: 'A finished piece of your writing sent with a job or school application' },
      { term: 'portfolio', means: 'A collection of finished work you can show, often online' },
      { term: 'STAR answer', means: 'An interview story told as situation, task, action and result' },
      { term: 'bibliography', means: 'The list of every work cited, in alphabetical order by author' },
      { term: 'transferable skill', means: 'A skill from one setting, like research, that is useful in many jobs' },
    ],
    homework: {
      deed: 'Finish your essay, give a 5-minute talk, add it to your résumé',
      how: 'Check every note and the bibliography, give the essay an arguing title and save it as a PDF. Give a timed five-minute talk to a friend or relative (in person or on a call) and take one question. Add the project to your résumé in three lines.',
      link: 'https://www.historians.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which is the best research question?',
    replies: [
      'Why did textile workers in one New England town strike in the 1830s while their neighbors did not?',
      'What were the 1830s?',
      'Did a strike happen in the 1830s?',
      'Tell the history of American labor.',
    ],
    right: 0,
    why: 'It names a group, a place and a time, and asks why, so it needs an argument. The others are too broad or answerable with a fact.',
  },
  {
    ask: 'A student loves her question, but finds no surviving records for it. What should she do?',
    replies: [
      'Write it from imagination',
      'Change the place, time or group to something the sources can answer',
      'Use only modern opinions',
      'Pretend the sources exist',
    ],
    right: 1,
    why: 'A question must be answerable with evidence you can reach. Adjust its scope to fit real records; never invent them.',
  },
  {
    ask: 'What does a literature review do best?',
    replies: [
      'Summarizes every book on the topic in order',
      'Proves your thesis',
      'Maps the scholarly debate and shows where your project fits',
      'Lists your sources alphabetically',
    ],
    right: 2,
    why: 'It sorts earlier work into positions, shows where scholars agree and differ, and names the gap. A bibliography only lists.',
  },
  {
    ask: 'You have a book you might need and little time. Which approach is best?',
    replies: [
      'Read page one to the end',
      'Read only the index',
      'Skim the pictures',
      'Read the introduction and conclusion to find its argument first',
    ],
    right: 3,
    why: 'Historians state and sum up their arguments there. Those pages tell you whether and where to read further.',
  },
  {
    ask: 'Three scholars each give a different cause for the same event. How should a review treat them?',
    replies: [
      'Group them by argument and compare the causes',
      'List them by publication date only',
      'Pick the oldest as correct',
      'Ignore the ones you disagree with',
    ],
    right: 0,
    why: 'Grouping by argument shows the debate. That is the heart of a review, and it points toward the gap.',
  },
  {
    ask: 'Which sentence is a thesis?',
    replies: [
      'This paper is about canals.',
      'Canals were built in the 1820s.',
      'Many people used canals.',
      'Canals reshaped inland towns in the 1820s because they cut the cost of moving goods.',
    ],
    right: 3,
    why: 'It is arguable, specific and gives a reason. The others are a topic announcement, a fact and a vague statement.',
  },
  {
    ask: 'A paragraph quotes a letter and then moves on without comment. What is missing?',
    replies: [
      'A longer quotation',
      'Analysis: telling the reader what the letter shows',
      'A second letter of the same kind',
      'Nothing; the quotation speaks for itself',
    ],
    right: 1,
    why: 'Evidence needs analysis. The reader must know what to notice and how it supports your claim.',
  },
  {
    ask: 'A source contradicts part of your thesis. What is the best response?',
    replies: [
      'Leave it out',
      'Switch to a thesis nobody can test',
      'Address it openly and explain how your claim holds or changes',
      'Quote only the lines that help you',
    ],
    right: 2,
    why: 'Honest handling of contrary evidence makes you more credible and sometimes improves the thesis.',
  },
  {
    ask: 'You finish a draft and want to improve it. Which order of revision is best?',
    replies: [
      'Commas, then paragraphs, then the thesis',
      'Sentences, then structure, then argument',
      'Argument and structure first, then sentences and citations',
      'Only fix what a spellchecker marks',
    ],
    right: 2,
    why: 'Fix the large things first. Polishing sentences you later cut wastes effort.',
  },
  {
    ask: 'At your defense a professor asks what would change your mind. A strong answer is…',
    replies: [
      'Name the kind of evidence that would contradict your thesis',
      'Nothing could, my thesis is certain',
      'You will have to tell me',
      'I do not have a thesis',
    ],
    right: 0,
    why: 'A real claim can be tested. Naming what would count against it shows you understand your own argument.',
  },
  {
    ask: 'Which sources line is strongest in a research proposal?',
    replies: [
      'Old newspapers and some other things',
      'Two city newspapers, September–November 1918, read in my library’s newspaper database',
      'Whatever turns up online',
      'Books, probably',
    ],
    right: 1,
    why: 'It names the records, the dates and where they will be read, so a reader can judge at once whether the project can be done.',
  },
  {
    ask: 'What three jobs should an entry in an annotated bibliography do, after its citation?',
    replies: [
      'Give the page count, price and publisher',
      'Praise the book, quote its cover and rate it',
      'Summarize every chapter in order',
      'State the argument, name the evidence and say how it serves your project',
    ],
    right: 3,
    why: 'Argument, evidence and use. Those three let you sort sources into a review and decide which ones to read closely.',
  },
  {
    ask: 'A town’s strike began a week after a new mayor took office. A student concludes the mayor caused it. What mistake is this?',
    replies: [
      'Post hoc reasoning: assuming what came first caused what came after',
      'Cherry-picking scholars',
      'A misquotation',
      'Plagiarism',
    ],
    right: 0,
    why: 'Sequence is not cause. A cause also needs a mechanism, a comparison with other cases and a look at rival explanations.',
  },
  {
    ask: 'A club’s membership rose 50% while the number of farm families it drew from doubled. What happened to the share of families who joined?',
    replies: [
      'It doubled',
      'It rose by half',
      'It fell',
      'It cannot have changed',
    ],
    right: 2,
    why: 'Members grew by half but families grew by all, so a smaller share joined. Always ask: a share of what?',
  },
  {
    ask: 'Which revision of “Wages were cut” is best for a history paper?',
    replies: [
      'Wages get cut.',
      'It is said that wages were cut.',
      'Wages were cut by someone at some point.',
      'In July 1877 the Baltimore and Ohio Railroad cut its workers’ wages.',
    ],
    right: 3,
    why: 'It names who acted and when, in the past tense. The passive versions hide the railroad.',
  },
  {
    ask: 'A donor’s family says their ancestor’s ship carried gold, but its own ledger lists only timber and cotton. What goes on the museum label?',
    replies: [
      'That it carried gold, since the family says so',
      'What the ledger shows; the gold story is left off or clearly called family lore',
      'Both claims as equal facts',
      'Nothing about the ship at all',
    ],
    right: 1,
    why: 'A label states what the evidence supports. A family story may be told as a story, but never as a fact the record contradicts.',
  },
  {
    ask: 'A house is significant mainly for its rare construction by a notable local builder. Which National Register criterion fits best?',
    replies: [
      'A: important events or broad patterns',
      'B: the life of an important person',
      'C: notable design, type, builder or construction',
      'D: likely to yield important information',
    ],
    right: 2,
    why: 'Criterion C covers design, type, construction and the work of a master builder. It must also keep enough integrity to show it.',
  },
  {
    ask: 'Why should a grant budget explain every line instead of giving one total?',
    replies: [
      'So the panel can see what work the money buys and judge whether the costs are realistic',
      'Because longer budgets always win',
      'So the panel cannot follow it',
      'It should not; one total is best',
    ],
    right: 0,
    why: 'An explained budget shows the plan in numbers. A single total hides it, and reviewers cannot trust what they cannot check.',
  },
  {
    ask: 'An interview’s signed release allows “research use only.” You want to play it at a public library talk. What should you do?',
    replies: [
      'Play it; old recordings are free to use',
      'Play it but leave out the speaker’s name',
      'Play only the parts you like',
      'Ask the archive, and the family if needed, for permission first',
    ],
    right: 3,
    why: 'The release sets the terms of use. A public talk goes beyond research use, so permission comes first.',
  },
  {
    ask: 'Your draft says “Every merchant left by 1860,” but your notes show three merchants who left. What is the best revision?',
    replies: [
      'Keep it; strong claims are memorable',
      '“At least three of the town’s merchants left by 1860.”',
      '“Merchants always leave when railroads come.”',
      'Delete all mention of merchants',
    ],
    right: 1,
    why: 'Fit the claim to the evidence. The revised sentence is exactly as strong as the notes behind it.',
  },
];
