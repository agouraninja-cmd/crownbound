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
          intro: 'Come to the demonstration table. I will play the committee. Pilar will take notes. Answer each question the way you would for real.',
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
];
