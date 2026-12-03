// JOUR 101 — News Writing & Reporting. Professor Walter Szymanski, the Newsroom (the
// Herald House). What makes news and the inverted pyramid, leads, quotes and
// attribution, getting it right, and writing on deadline. Its stations: 0 the
// demonstration table, 1 the copy desk, 2 the hand press. The people: Jun, the cub
// reporter with a school board vote at seven, and Rosalind, the copy editor. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jour101-1',
    title: 'What is news, and the inverted pyramid',
    minutes: 12,
    goals: [
      'Tell news from information using the standard news values',
      'Answer who, what, when, where, why and how for a story',
      'Arrange a story in the inverted pyramid, most important first',
    ],
    steps: [
      {
        say: "Welcome to the Newsroom. I'm Professor Szymanski. Thirty years on a daily paper taught me one thing: readers give you ten seconds. Today we earn them.",
        board: {
          title: 'JOUR 101 · Lesson 1: What is news?',
          lines: [
            'News is new, matters to readers, and is true',
            'Seven news values help you judge a story',
            'Answer the five Ws and the H',
            'Put the most important facts first',
          ],
        },
      },
      { say: 'Start here. A bridge that stays open all week is not news. A bridge that closes on Monday for six weeks is. News is a change that readers care about.' },
      {
        say: 'Editors use a short list of news values to decide if a change is worth a story. You will use the same list every day, usually without noticing.',
        board: {
          title: 'The news values',
          lines: [
            'Timeliness: it just happened or is about to',
            'Proximity: it happened close to your readers',
            'Impact: it affects many people’s lives or money',
            'Prominence: well-known people or places',
            'Conflict, the unusual and human interest',
          ],
        },
      },
      { say: 'Timeliness means now. Proximity means near: a pothole on your street beats a bigger one three states away. Impact means how many people it touches.' },
      { say: 'Prominence is why a mayor’s news counts for more. Conflict is a fight or a split vote. The unusual is a surprise. Human interest is a person.' },
      {
        check: {
          ask: 'The school board votes 5-2 to end Friday bus service for 400 high school students. Which news values are strongest?',
          replies: [
            'Prominence, because school boards are famous',
            'Only the unusual, because buses are rare',
            'Impact, proximity and conflict, because it touches 400 local students and the board split',
          ],
          right: 2,
          why: 'Four hundred local families are affected, it is close to home, and a 5-2 split shows disagreement. A school board is not famous, and bus service is not unusual.',
        },
      },
      {
        say: 'Once you have a story, you gather its facts with six questions. Every reporter learns them in the first week, and uses them for life.',
        board: {
          title: 'The five Ws and the H',
          lines: [
            'Who did it, or who is affected?',
            'What happened?',
            'When did it happen, or when will it?',
            'Where did it happen?',
            'Why did it happen? How did it happen?',
          ],
        },
      },
      { say: 'Not every story answers equally. Sometimes the what is the news, sometimes the who or the why. Part of the job is choosing which one leads.' },
      {
        say: 'Now the shape. A news story is built like a pyramid standing on its point. The widest part, the most important facts, goes at the top.',
        board: {
          title: 'The inverted pyramid',
          lines: [
            'Top: the news itself, in the first paragraph',
            'Middle: important detail, quotes, reasons',
            'Bottom: background and the least important facts',
            'Cut from the bottom, never the top',
          ],
        },
      },
      { say: 'Many link it to the telegraph era, when a line could fail mid-message. It survives because it serves readers: they stop whenever they have enough.' },
      { say: 'It also serves editors. If the page is short by three lines at midnight, the last paragraph goes. In a good pyramid, nothing important goes with it.' },
      {
        lab: {
          title: 'Cutting a story from the bottom',
          at: 0,
          intro: "Come to the demonstration table. Jun has cut a bridge story into six paragraph cards. Let's see why the order matters.",
          steps: [
            {
              do: 'Read the cards in the order Jun wrote them',
              see: 'Card one is the bridge’s history in 1952. Card two is the mayor’s opinion. The news, that it closes Monday, hides on card five.',
            },
            {
              do: 'Cut two cards to fit the page',
              ask: 'The editor needs two paragraphs gone. Jun’s order is history first, news fifth. What happens if you cut from the bottom?',
              replies: [
                'You cut the news and the detour, so the story no longer says anything useful',
                'You cut only the history, so nothing is lost',
                'Nothing changes, because the order does not matter',
              ],
              right: 0,
              why: 'In a story written in time order, the bottom holds the news. Cutting from the bottom here removes the closing date and the detour, which readers need most.',
            },
            {
              do: 'Move the closing news to the top card',
              see: 'Card one now says the bridge closes Monday for six weeks. The detour moves to card two. The 1952 history drops to the bottom card.',
            },
            {
              do: 'Cut the bottom two cards again',
              see: 'Now the story still tells readers when, how long and where to drive instead. Only the history and a spare quote are gone. Jun nods: nobody misses them.',
            },
          ],
          record: 'In your own words: why is it safe to cut the bottom of an inverted pyramid but not of a story told in time order?',
          after: 'That is the whole point of the pyramid. The order is a promise: everything below this line can be cut.',
        },
      },
      { say: 'Most of us tell stories in time order: first this, then this, then the big thing. In news that buries the one thing the reader came for.' },
      { say: 'Here is a test for the top. Imagine you meet a friend on the street. In one sentence, what do you tell her? That sentence is your first paragraph.' },
      {
        check: {
          ask: 'A draft reads: "The meeting began at 7. Several people spoke. Late in the evening, the council voted to ban fireworks." What is wrong?',
          replies: [
            'The story is too short to be news',
            'The news, the ban, is at the bottom instead of the top',
            'It should name the library in the first word',
          ],
          right: 1,
          why: 'The council banned fireworks. That is the news, and it belongs in the first sentence. A story in time order forces the reader to dig for it.',
        },
      },
      {
        note: {
          prompt: 'Pick a headline you read today. In your own words, what is the one-sentence news, and which news values make it a story?',
          example: 'The city is closing the pool for a year. Impact (many swimmers) and proximity (my town).',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a news brief in the inverted pyramid',
          kind: 'write',
          prompt: 'Facts: the Mill Street Bridge in Alder Falls closes Monday for six weeks of repairs. Detour: Route 9. About 9,000 cars cross it daily. Cost: $2.4 million. It was built in 1952. Write four sentences, news first.',
          starter: 'The Mill Street Bridge was built in 1952. Mayor Dana Ortiz said it needed work. The bridge will close Monday for six weeks.',
          tests: [
            { name: 'Four sentences', sentences: [4, 4] },
            { name: 'First sentence has the bridge and the closing day', uses: '^[^.!?]*\\bbridge\\b[^.!?]*\\bMonday\\b|^[^.!?]*\\bMonday\\b[^.!?]*\\bbridge\\b', flags: 'i' },
            { name: 'Gives the detour, Route 9', uses: 'Route 9' },
            { name: 'History (1952) is not in the first sentence', lacks: '^[^.!?]*1952' },
          ],
          hints: [
            'The first sentence is what a friend on the street needs: the bridge closes Monday for six weeks.',
            'Detour and daily traffic next, since drivers need them. History, the 1952 build date, goes last.',
          ],
          solution: 'The Mill Street Bridge in Alder Falls will close Monday for six weeks of repairs. Drivers should detour by Route 9. About 9,000 cars cross the bridge each day, and the work will cost $2.4 million. The bridge was built in 1952.',
          review: 'The closing, the day and the length of time should be in the first sentence. The detour should follow. The 1952 history belongs at the bottom, where an editor can cut it.',
          after: 'Look at that. Cut any sentence from the bottom and the story still works. That is a pyramid.',
        },
      },
    ],
    recap: [
      'News is a change readers care about. Judge it by the news values: timeliness, proximity, impact, prominence, conflict, the unusual, human interest.',
      'The five Ws and the H are the questions every story has to answer: who, what, when, where, why, how.',
      'The inverted pyramid puts the most important facts first and the least important last, so a story can be cut from the bottom.',
      'Do not write in time order. Ask what you would tell a friend in one sentence, and lead with that.',
    ],
    words: [
      { term: 'news values', means: 'the qualities, such as timeliness or impact, that make an event worth a story' },
      { term: 'inverted pyramid', means: 'a story shape with the most important facts at the top and the least at the bottom' },
      { term: 'five Ws and the H', means: 'who, what, when, where, why and how' },
      { term: 'proximity', means: 'how close an event is to the readers it is written for' },
      { term: 'lead', means: 'the first sentence or paragraph of a news story, which holds its main news' },
      { term: 'time order', means: 'telling events in the order they happened, which buries news in a story' },
    ],
    homework: {
      deed: 'Pick 3 news stories and find the news values in each',
      how: 'Open a local news site. For each of three stories, write one sentence that says the news, name the news values at work, and check whether the first paragraph answers who, what, when and where. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jour101-2',
    title: 'Leads, quotes and attribution',
    minutes: 13,
    goals: [
      'Write a clear summary lead in about 30 words',
      'Choose between a direct quote and a paraphrase',
      'Attribute what people say with "said", placed correctly',
    ],
    steps: [
      {
        say: 'Last time we built the pyramid. Its top is the lead, the first thing your reader sees. Get it right and they stay. Get it wrong and they scroll on.',
        board: {
          title: 'JOUR 101 · Lesson 2: Leads and quotes',
          lines: [
            'A lead answers the biggest of the five Ws',
            'About 30 words, one idea, active verbs',
            'Quotes give voice. Paraphrase gives facts.',
            'Attribute with "said"',
          ],
        },
      },
      {
        say: 'The usual lead is the summary lead: one sentence with the news, who did what and the one or two Ws that matter most. Most stories start this way.',
        board: {
          title: 'A summary lead',
          lines: [
            'Weak: There was a meeting on Tuesday where the school',
            'board talked about bus service and then voted.',
            'Strong: The Oak Valley school board voted 5-2 Tuesday to',
            'end Friday bus service for high school students in January.',
          ],
        },
      },
      { say: 'The strong lead starts with who, uses an action verb, voted, and gives the effect. The weak one starts with there was and buries the vote.' },
      { say: 'Keep it near 30 words and one idea. Write the lead, then cut every word that carries no weight. Need two sentences? You have two ideas. Pick one.' },
      { say: 'Do not start with the time. Put the day after the verb: voted Tuesday, not "On Tuesday night, at 9:40, the board voted." Skip yesterday and today.' },
      {
        check: {
          ask: 'Which lead is best? Facts: a fire at 3 a.m. Sunday destroyed Lou’s Diner on Pine Street. No one was hurt.',
          replies: [
            'There was a fire early on Sunday at a diner and, luckily, no one was injured.',
            'A fire destroyed Lou’s Diner on Pine Street early Sunday. No one was hurt.',
            'On Sunday, at 3 a.m., firefighters were called to Pine Street, where they saw a fire.',
          ],
          right: 1,
          why: 'The second leads with the news, the fire and what it destroyed, then adds where and when. The others start with there was or the time and bury the diner.',
        },
      },
      {
        lab: {
          title: 'Rosalind marks three leads',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has three leads from Jun’s drafts, and her red pencil is out.',
          steps: [
            {
              do: 'Read Jun’s first lead aloud',
              see: 'It runs forty-six words: a calendar date, the time, a name, a place, the room number and the vote, with the news last. You run out of breath before you reach it.',
            },
            {
              do: 'Choose the cut Rosalind makes',
              ask: 'Rosalind strikes the room number, the time and the calendar date. Why those?',
              replies: [
                'They are details a reader can find lower down. They do not carry the news.',
                'Every number in a lead must go, always.',
                'She dislikes long sentences and nothing else.',
              ],
              right: 0,
              why: 'A lead holds the news and the one or two Ws that matter most. Room numbers and exact times can come in the second paragraph, where readers who want them will look.',
            },
            {
              do: 'Read the cut lead aloud',
              see: 'Now it is twenty-eight words and the vote is in the first line. Rosalind says, "You can say that in one breath. That is the test."',
            },
            {
              do: 'Count the ideas in the lead',
              see: 'One: the board voted to end Friday buses. The second idea, the savings, moves to paragraph two. Rosalind writes "2" in the margin with an arrow.',
            },
          ],
          record: 'In your own words: what test does Rosalind use to know a lead is the right length?',
          after: 'One breath, one idea. A lead you can say aloud is a lead a reader can take in.',
        },
      },
      { say: 'Notice what Rosalind did: she cut. Reporters rewrite the lead more than any paragraph. Say it aloud and trim it until it is one breath.' },
      {
        say: 'Now quotes. A quote is someone’s exact words, in quotation marks. Use one when the words matter: a feeling, an opinion, a striking turn of phrase.',
        board: {
          title: 'Quote or paraphrase?',
          lines: [
            'Quote: feeling, opinion, a vivid way of saying it',
            'Paraphrase: facts, numbers, long or messy answers',
            '"We feel betrayed," said parent Lee Wu.',
            'The district saves $310,000 a year, officials said.',
          ],
        },
      },
      { say: 'A paraphrase puts someone’s idea in your own words and still names the source. It is perfect for facts. Do not quote a number you can state plainly.' },
      {
        say: 'Never change a quote. If a speaker slips on grammar, paraphrase the idea or quote only the clean part. Never put invented words in a mouth.',
        board: {
          title: 'Quote rules',
          lines: [
            'Quotes are exact, in quotation marks',
            'Never fix or invent words inside the marks',
            'Quote only the clean part, or paraphrase',
            'When in doubt about the words, paraphrase',
          ],
        },
      },
      {
        say: 'Every quote and every paraphrase needs a source, called attribution. Use said. It is plain, neutral and nearly invisible. It gets out of the way.',
        board: {
          title: 'Attribution',
          lines: [
            'Use "said": neutral, almost invisible',
            '"We feel betrayed," said Lee Wu, a parent.',
            'Name and job first time, last name after',
            'Skip exclaimed, declared, stated, claimed',
            'Put it after the first sentence of a quote',
          ],
        },
      },
      { say: 'Why not stronger verbs? They carry a tone you cannot prove. Claimed hints someone is lying. Admitted hints guilt. Said just reports.' },
      { say: 'Placement: put the attribution after the first sentence or at a natural break, not at the end of a long quote. Readers need to know who is speaking.' },
      {
        check: {
          ask: 'Which attribution is best? The mayor said, "The budget is balanced."',
          replies: [
            'The mayor exclaimed, "The budget is balanced."',
            'The mayor claimed, "The budget is balanced."',
            'The mayor said, "The budget is balanced."',
            'The mayor declared, "The budget is balanced."',
          ],
          right: 2,
          why: 'Said is neutral and accurate. Exclaimed and declared add drama you did not witness, and claimed suggests the budget is not balanced, which you cannot know.',
        },
      },
      {
        check: {
          ask: 'Your notes read: Lee Wu said "we is gonna lose all the kids who ride that bus." What do you do?',
          replies: [
            'Quote the whole sentence but fix the grammar silently',
            'Paraphrase it: Lee Wu said many students will have no ride to school',
            'Skip the parent since the words are messy',
          ],
          right: 1,
          why: 'Silent fixes put words in a person’s mouth. Paraphrasing keeps the idea honest. You could also quote only the clean part, but you may not repair the words inside the marks.',
        },
      },
      {
        note: {
          prompt: 'Write one direct quote and one paraphrase that you heard this week, each with a source. Note why you quoted one and not the other.',
          example: '"I am so tired of this parking," said Jo, a junior. Parking permits will cost $60 next year, campus police said.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the lead for the bus vote',
          kind: 'write',
          prompt: 'Facts: the Oak Valley school board voted 5-2 Tuesday night to end Friday bus service for high schoolers starting in January. It saves $310,000 a year. About 400 students ride. Write ONE lead of 15 to 35 words.',
          starter: 'There was a meeting at Oak Valley High School on Tuesday night where lots of people talked about buses, and later the school board voted on something about Fridays.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'About 30 words (15 to 35)', words: [15, 35] },
            { name: 'Has the vote, 5-2', uses: '5\\s*[-–]\\s*2|\\b5 to 2\\b' },
            { name: 'Has the day, Tuesday', uses: '\\bTuesday\\b' },
            { name: 'Does not start with There, On, At or After', lacks: '^(There|On|At|After)\\b' },
          ],
          hints: [
            'Start with who did it: "The Oak Valley school board voted..." Use an action verb.',
            'Give the vote, the day after the verb, and the effect. Leave the savings for paragraph two.',
          ],
          solution: 'The Oak Valley school board voted 5-2 Tuesday to end Friday bus service for high school students in January, a change that affects about 400 riders.',
          review: 'It should be one sentence of about 30 words that starts with the board, uses a strong verb, and gives the vote, the day and the effect. No there-was start, no clock time up front.',
          after: 'That is a real lead. One breath, one idea, and it leads with the news.',
        },
      },
    ],
    recap: [
      'A summary lead is one sentence of about 30 words with one idea. Start with who, use an action verb, and put the day after the verb.',
      'Never start with there was. Do not clutter the lead with room numbers and exact times.',
      'Quote feelings and vivid words; paraphrase facts and numbers. Never change the words inside quotation marks.',
      'Attribute with said, name the source with a job on first mention, and put the attribution after the first sentence of a quote.',
    ],
    words: [
      { term: 'summary lead', means: 'a one-sentence opening that tells the main news of a story' },
      { term: 'direct quote', means: 'a person’s exact words, in quotation marks' },
      { term: 'paraphrase', means: 'a person’s idea put in the reporter’s own words, still attributed' },
      { term: 'attribution', means: 'telling readers who said or knows something' },
      { term: 'partial quote', means: 'quoting only a few exact words inside your own sentence' },
      { term: 'first reference', means: 'the first time a person is named, with full name and title or role' },
    ],
    homework: {
      deed: 'Rewrite a news lead in 30 words or fewer',
      how: 'Find a story whose first paragraph is long. Write your own one-sentence lead of 30 words or fewer: who, did what, and the effect. Read it aloud in one breath. Compare it with the original and note what you cut. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jour101-3',
    title: 'Getting it right: facts and checking',
    minutes: 13,
    goals: [
      'Verify names, numbers and claims against a second source',
      'Tell a fact from an opinion or a claim that needs attribution',
      'Check a percentage and know how to correct an error',
    ],
    steps: [
      {
        say: 'Speed matters in news. Accuracy matters more. A wrong name or a wrong number does not wash out. People remember it, and they stop believing you.',
        board: {
          title: 'JOUR 101 · Lesson 3: Getting it right',
          lines: [
            'Check names, titles, numbers, dates, places',
            'Use a second source for anything important',
            'Attribute what you cannot confirm yourself',
            'Check the math. Fix errors in the open.',
          ],
        },
      },
      { say: 'My first editor had a saying: if your mother says she loves you, check it. It sounds like a joke. It is the whole job.' },
      {
        say: 'Start with the things that go wrong most. Names, because a misspelled name ends friendships. Titles. Numbers. Dates. Ages. Places.',
        board: {
          title: 'What goes wrong most',
          lines: [
            'Names: Katherine, Catherine, Kathryn',
            'Titles: the job a person holds today',
            'Numbers: totals, percentages, ages',
            'Dates and places: exact day, exact street',
          ],
        },
      },
      { say: 'Ask people to spell their names, even Smith. Get their title from them, then check it against their employer’s website. Ask their age. Never guess.' },
      { say: 'Do a gut check on numbers too. If a town of 5,000 people spends $50 million on a park, stop and recheck the zeros. Odd numbers are often typos.' },
      {
        say: 'Now sources. A primary source is the thing itself: the document, the court filing, the person who saw it. A secondary source tells you about it.',
        board: {
          title: 'Sources, from best to weakest',
          lines: [
            'Primary: the document, the data, the eyewitness',
            'Secondary: a news story or summary about it',
            'Hearsay: "somebody told me what he said"',
            'Go to the primary source whenever you can',
          ],
        },
      },
      { say: 'A press release is somebody’s own account of themselves. It is useful, but it is not proof. Treat it as a claim and check it against a primary source.' },
      {
        check: {
          ask: 'A company’s press release says it created 300 new jobs. What do you do?',
          replies: [
            'Print it, since the company knows its own numbers',
            'Attribute it to the company and check it against a state filing or a second source',
            'Skip the number since press releases are never true',
          ],
          right: 1,
          why: 'A press release is a claim. Attribute it, and check it against a primary source such as a filing, or ask an outside source. Never ignore it, and never print it as fact on its say-so.',
        },
      },
      { say: 'Two sources means two independent ones. Two stories that both copied one press release are a single source, not two.' },
      {
        say: 'Next, fact, claim and opinion. A fact can be checked: the bridge closes Monday. An opinion is a judgment: the closing is a mistake.',
        board: {
          title: 'Fact, claim, opinion',
          lines: [
            'Fact: you can verify it. State it plainly.',
            'Claim: someone says it. Attribute it.',
            'Opinion: a judgment. Quote it, attribute it.',
            'If you cannot verify it, say who said it',
          ],
        },
      },
      { say: 'If you saw it or checked it yourself, state it plainly. If someone told you and you could not confirm it, say who said it. That protects you both.' },
      {
        lab: {
          title: 'Rosalind checks a draft',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has Jun’s draft and a red pencil. Help her find what she would call wrong.',
          steps: [
            {
              do: 'Read the first line of the draft',
              see: 'It says: "Cathy Ortiz, the city’s police chief, announced new patrols." Jun’s notes say Catherine Ortiz. Her business card says Kathryn. The city website says Catherine.',
            },
            {
              do: 'Settle the spelling',
              ask: 'Three spellings, three sources. What does Rosalind do?',
              replies: [
                'Calls the chief’s office and asks how she spells her name',
                'Picks the spelling that appears most often',
                'Uses the spelling Jun likes best',
              ],
              right: 0,
              why: 'Only the person can settle her own name. Websites and cards can be wrong. Ask, and write down the answer with the date.',
            },
            {
              do: 'Check the number in the second paragraph',
              see: 'The draft says patrols rose "25%," from four a week to five. Rosalind squints. Four to five is one more patrol. She wants to be sure that really is 25%.',
            },
            {
              do: 'Work out the real percentage',
              ask: 'Patrols rise from four a week to five. What is the percent increase?',
              replies: ['1%', '25%', '20%'],
              right: 1,
              why: 'The increase is 1. Divided by the old number, 4, it is 0.25, or 25%. Jun was right, and Rosalind keeps the number.',
            },
          ],
          record: 'In your own words: which fact in a story would you always check twice, and with whom?',
          after: 'Even when the reporter is right, you check. That is why a copy editor’s word is worth something.',
        },
      },
      { say: 'Percent change is a trap that catches careful people. Take the change, divide by the OLD number, multiply by 100. Not the new number. The old.' },
      {
        solve: {
          title: 'Check the press release',
          prompt: 'A city press release says the library budget "rose 25%," from $4.0 million to $4.6 million. What is the real percentage increase?',
          answer: 15,
          unit: '%',
          accept: ['15%', '15 percent'],
          hints: [
            'The change is $4.6 million minus $4.0 million.',
            'Divide that change by the OLD number, $4.0 million, then multiply by 100.',
          ],
          solution: 'Change = 4.6 − 4.0 = 0.6 million. Divide by the old amount: 0.6 ÷ 4.0 = 0.15. Multiply by 100: 15%. The release was wrong.',
          after: 'Fifteen percent, not 25. The release was off by ten points. You would have caught it.',
        },
      },
      {
        say: 'Last, when you get it wrong. You will. Correct it fast and say plainly what was wrong. Readers forgive errors. They do not forgive cover-ups.',
        board: {
          title: 'Fixing an error',
          lines: [
            'Tell your editor right away',
            'Correct it, online and in print',
            'Say what was wrong and what is right',
            'Do not quietly delete it',
          ],
        },
      },
      {
        check: {
          ask: 'You find a wrong age in a story you published yesterday. What is the right move?',
          replies: [
            'Quietly change it and hope nobody noticed',
            'Leave it, since it is a small detail',
            'Tell your editor, and publish a correction saying what was wrong and what is right',
          ],
          right: 2,
          why: 'Small errors still mislead readers and still hurt the subject. A correction that says plainly what changed keeps readers’ trust. A quiet edit looks like hiding.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do reporters check even a number that looks right, and what do they do with a claim they cannot check?',
          look: ['check', 'second source', 'attribute', 'claim'],
          model: 'A number that looks right can still be wrong, so a reporter checks it against a primary source or a second source. A claim that cannot be checked is not stated as fact. It is attributed to the person who said it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Attribute the claims',
          kind: 'write',
          prompt: 'Notes: Parks Director Lena Ruiz says Riverside Park, opened Saturday, is the largest in the county at 42 acres. A city survey of 300 residents found 71% approve. You have not checked either. Write 2 sentences, attributed.',
          starter: 'The new Riverside Park is the biggest in the county, and everyone loves it. It is amazing.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'Two attributions: said, says, according to or found', count: '\\b(said|says|according to|found)\\b', min: 2, flags: 'i' },
            { name: 'Names the source, Lena Ruiz', uses: 'Ruiz' },
            { name: 'No cheering words', lacks: '\\b(everyone|amazing|best|beautiful|loves?)\\b', flags: 'i' },
          ],
          hints: [
            'Each sentence needs a source: Ruiz said, and a city survey found. Use said or according to.',
            'Drop everyone loves it and amazing. Those are opinions with no source.',
          ],
          solution: 'Parks Director Lena Ruiz said Riverside Park, which opened Saturday, is the largest in the county at 42 acres. According to a city survey of 300 residents, 71% approve of the park.',
          review: 'Each claim should name its source. The student should drop the unsupported opinions (everyone loves it, amazing) and attribute with said or according to.',
          after: 'Every claim has a name beside it. If it turns out wrong, the reader knows where it came from.',
        },
      },
    ],
    recap: [
      'Check names, titles, numbers, dates and places. Ask people to spell their names, and use a second source for anything important.',
      'Prefer primary sources, the document or the eyewitness. A press release is a claim, not proof.',
      'State what you can verify. Attribute claims and opinions to the person who said them.',
      'Percent change is the change divided by the OLD number. When you are wrong, correct it openly.',
    ],
    words: [
      { term: 'primary source', means: 'the thing itself, such as a document, a dataset or an eyewitness' },
      { term: 'second source', means: 'another independent person or record that confirms a fact' },
      { term: 'claim', means: 'something a person says that you have not confirmed' },
      { term: 'correction', means: 'a published statement fixing an error and saying what was wrong' },
      { term: 'percent change', means: 'the change divided by the old number, times 100' },
    ],
    homework: {
      deed: 'Check 5 facts in one news story against a primary source',
      how: 'Pick a short local story. Find five checkable facts (names, numbers, dates). Check each against a primary source, such as a government site, a company page or a document. Write down the source for each and any mismatch. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jour101-4',
    title: 'Writing a story on deadline',
    minutes: 13,
    goals: [
      'Plan a story in one sentence and budget the time before a deadline',
      'Write the top first and build down the pyramid',
      'Finish with a read-through and a clean file',
    ],
    steps: [
      {
        say: 'Last lesson. A deadline is a promise. The paper goes to press whether your story is done or not, so you learn to finish. Jun has a vote at seven.',
        board: {
          title: 'JOUR 101 · Lesson 4: On deadline',
          lines: [
            'Know your story in one sentence before you write',
            'Write the top first, then build down',
            'Budget time for checking and a read-through',
            'File on time. A late perfect story is a miss.',
          ],
        },
      },
      { say: 'First rule of deadlines: the story is a sentence before it is a page. Say it in one sentence before you type. If you cannot, you are not ready.' },
      {
        say: 'Here is the order I teach. Five steps, and they work for a 300-word brief or a 3,000-word piece.',
        board: {
          title: 'The deadline method',
          lines: [
            '1. Focus: the story in one sentence',
            '2. Gather: facts, two or three quotes, a check',
            '3. Write the lead, then the pyramid',
            '4. Fill: context, background, any holes',
            '5. Check, read aloud, trim, file',
          ],
        },
      },
      { say: 'Gather less than you think you need and write sooner than you want to. A lead and three good facts are enough to start. Perfection misses deadlines.' },
      { say: 'After the lead, a simple order works: why it matters, the best quote, the other side, then background. Keep your two best quotes.' },
      { say: 'Write the top first: the lead, then the paragraph with the next most important detail. If time runs out, the part that matters most is done.' },
      { say: 'If a fact is missing, do not stop. Write the sentence with a marked blank, like [VOTE COUNT], and move on. A story with a gap beats a blank page.' },
      {
        check: {
          ask: 'Jun has 30 minutes left. He is stuck on the vote count. What should he do?',
          replies: [
            'Stop writing until he finds it',
            'Write the story with a marked blank for the vote count, and fill it when he has it',
            'Guess a plausible number so he can keep moving',
          ],
          right: 1,
          why: 'Marking the gap keeps him writing and keeps the story honest. Guessing a number is how errors reach print. Stopping wastes the time he has left.',
        },
      },
      {
        check: {
          ask: 'Jun has a lead on the vote. Which order should the rest of his story follow?',
          replies: [
            'Why it matters and a quote, the other side, then background',
            'Background first, then the other side, then the vote',
            'The history of the school board, then the vote last',
          ],
          right: 0,
          why: 'After the lead, readers want why it matters, the people involved and the other side. Background is what an editor can cut, so it goes last, never first.',
        },
      },
      { say: 'Whatever the clock says, the pyramid keeps you safe. If you have to file in ten minutes, the top is written and the rest is detail.' },
      {
        say: 'Time math matters. Say you must file 450 words by 10:30. Writing runs about 30 words a minute, and you need time to check. Work backward.',
        board: {
          title: 'Work backward from the deadline',
          lines: [
            'Deadline: 10:30 p.m.',
            'Write 450 words at 30 words a minute: 15 minutes',
            'Read aloud and trim: 10 minutes',
            'Check names and numbers: 5 minutes',
            'Latest start: 10:00 p.m.',
          ],
        },
      },
      {
        solve: {
          title: 'The latest start',
          prompt: 'A story must be filed by 10:30 p.m. It is 600 words, and you write 30 words a minute. You need 10 minutes to read and trim and 5 to check. How many minutes before the deadline must you begin writing?',
          answer: 35,
          unit: 'minutes',
          accept: ['35 minutes'],
          hints: [
            '600 words at 30 words a minute is 600 ÷ 30 minutes of writing.',
            'Add the read-through and the checking: writing + 10 + 5.',
          ],
          solution: 'Writing: 600 ÷ 30 = 20 minutes. Add 10 to read and trim and 5 to check: 20 + 10 + 5 = 35 minutes before the deadline, so you start by 9:55 p.m.',
          after: 'Thirty-five minutes. Real reporters do this sum in their heads, every night.',
        },
      },
      {
        lab: {
          title: 'Setting a brief in type',
          at: 2,
          intro: 'Come to the hand press. The type tray holds only so many letters. This is a room where every word has to earn its place.',
          steps: [
            {
              do: 'Set the first draft of the brief in type',
              see: 'The line will not fit the tray. The draft says "the council decided to vote in favor of approving the plan," and the last words spill over.',
            },
            {
              do: 'Choose the shorter phrase',
              ask: 'Which version says the same thing in fewer letters?',
              replies: ['voted to approve', 'decided to vote in favor of approving', 'made the decision to approve'],
              right: 0,
              why: 'Voted to approve says it in three words. The others add words that carry nothing. Tight writing is easier to fit and easier to read.',
            },
            {
              do: 'Ink the type and pull a proof',
              see: 'The proof comes out crisp. Each line is short and clear. Jun holds it up: "It reads faster than my draft."',
            },
            {
              do: 'Strike one more word and pull again',
              see: 'You cut the "very" from "a very large crowd." The sentence is shorter and no weaker. The second proof is cleaner, and Jun grins.',
            },
          ],
          record: 'In your own words: what is one phrase you often write that could be shorter?',
          after: 'The press makes you pay for each letter. A deadline does the same with time.',
        },
      },
      {
        say: 'Deadline is when sloppiness creeps in. Never skip the second source on anything that could hurt someone. Time pressure is no excuse.',
        board: {
          title: 'When time is short, still do',
          lines: [
            'Check every name and title',
            'Check every number once more',
            'Attribute whatever you cannot confirm',
            'Read it aloud before you file',
          ],
        },
      },
      { say: 'The read-aloud is the cheapest edit there is. Your ear catches missing words and long sentences your eye slides past. It takes two minutes.' },
      { say: 'A clean file helps. Put your name, the date and a slug, a short label for the story, on top so the editor can find it. The desk will thank you.' },
      {
        note: {
          prompt: 'Think of something with a deadline in your own life. Write the steps of the deadline method that apply and how long each will take.',
          example: 'Paper due Friday 5 p.m.: focus Wed, gather Wed, write top Thu, fill Thu night, read aloud Fri morning.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'File the pool story',
          kind: 'write',
          prompt: 'Notes: Lakeview council voted 4-1 Monday to rebuild the Elm Street pool, closed since 2023. Cost: $1.8 million. It will reopen next summer. Ana Torres, council member: "Kids in this town have nowhere to swim, and that ends now." Pete Hale voted no and said the money should fix roads. Write a 3-paragraph story of 70 to 140 words.',
          starter: 'Last night was a long night at the meeting. People spoke for an hour about the pool. The board finally voted at 9:40.',
          tests: [
            { name: 'Three paragraphs', paragraphs: [3, 3] },
            { name: 'About 70 to 140 words', words: [70, 140] },
            { name: 'The first sentence leads with the vote', uses: '^[^.!?]*\\b(voted|approved)\\b' },
            { name: 'Has a direct quote', uses: '["“][^"”]{10,}["”]' },
            { name: 'Attributes with said', uses: '\\bsaid\\b' },
            { name: 'Does not use yesterday, today or last night', lacks: '\\b(yesterday|today|last night)\\b', flags: 'i' },
          ],
          hints: [
            'First paragraph: Lakeview council voted 4-1 Monday to rebuild the Elm Street pool. Then the cost and the reopening.',
            'Second paragraph: Torres’s quote with said. Third paragraph: Hale’s objection and the background (closed since 2023).',
          ],
          solution: 'The Lakeview City Council voted 4-1 Monday to rebuild the Elm Street pool, closed since 2023, at a cost of $1.8 million.\n\nThe pool is expected to reopen next summer. "Kids in this town have nowhere to swim, and that ends now," said council member Ana Torres.\n\nCouncil member Pete Hale, who cast the only no vote, said the money should go to fixing roads instead. The other four members voted to approve the rebuilding.',
          review: 'The first paragraph should lead with the vote. Torres’s quote should be exact and attributed with said. The no vote should be reported fairly. The story should have a pyramid shape, news first and background last.',
          after: 'That is a filed story: lead, quote, dissent, background. Now go read it aloud before you send it.',
        },
      },
    ],
    recap: [
      'On deadline, say the story in one sentence first, gather only what you need, and write the top before anything else.',
      'Mark gaps in the draft instead of stopping, and fill them later. Never guess a fact.',
      'Work backward from the deadline: writing time, a read-aloud and trim, and a check of names and numbers.',
      'Tight words fit the page and the reader. Read aloud before filing and file on time.',
    ],
    words: [
      { term: 'deadline', means: 'the time a story must be filed, whether or not it feels finished' },
      { term: 'file', means: 'to send a finished story to the editor' },
      { term: 'slug', means: 'a short label that names a story in the newsroom' },
      { term: 'brief', means: 'a very short news story, often a few sentences' },
      { term: 'read-aloud', means: 'reading a draft out loud to catch missing words and long sentences' },
    ],
    homework: {
      deed: 'Write a real 200-word news story in 60 minutes',
      how: 'Attend a real event, such as a club meeting, a talk or a game, or watch a recorded city council clip. Take notes, then write a 200-word inverted-pyramid story with a lead, one direct quote with said and background at the bottom. Time yourself and read it aloud before you stop.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which event is most clearly news for a town’s paper?',
    replies: [
      'The library will close for a month starting Monday for a roof repair',
      'The library has books',
      'The library opened in 1962',
      'The librarian likes tea',
    ],
    right: 0,
    why: 'A closing is a change that affects readers soon: timeliness, proximity and impact. Having books, an old date and a librarian’s tea are not news.',
  },
  {
    ask: 'A story tells the news in paragraph one, then detail, then background. An editor must cut two paragraphs. What goes?',
    replies: [
      'The first two paragraphs',
      'The last two paragraphs, which hold the least important facts',
      'Any two, since the order is random',
      'The middle two, so the ends survive',
    ],
    right: 1,
    why: 'In an inverted pyramid the least important facts are last, so cutting from the bottom costs the reader the least.',
  },
  {
    ask: 'Which is the strongest lead?',
    replies: [
      'There was a vote on Tuesday about the pool.',
      'On Tuesday evening at 9:40 p.m. in Room 2, the council voted.',
      'The council voted 4-1 Tuesday to rebuild the Elm Street pool.',
      'Pool news came to the council.',
    ],
    right: 2,
    why: 'It starts with who, uses an action verb and gives the vote, the day and the effect. The others start with there was or a clock time, or say nothing.',
  },
  {
    ask: 'Which attribution verb is the safest default for a quote?',
    replies: [
      'claimed',
      'admitted',
      'declared',
      'said',
    ],
    right: 3,
    why: 'Said is neutral. Claimed hints the speaker is lying and admitted hints guilt, and declared adds drama you cannot prove.',
  },
  {
    ask: 'A speaker says, "We was robbed." You want to use the idea. What is the best choice?',
    replies: [
      'Fix it to "We were robbed" and keep the quotation marks',
      'Paraphrase it, or quote only the clean part',
      'Skip the speaker entirely',
      'Quote it and add [sic] without checking anything',
    ],
    right: 1,
    why: 'Words inside quotation marks must be the speaker’s own. Paraphrase the idea, or quote only a clean part, rather than silently changing them.',
  },
  {
    ask: 'A business press release says it grew sales "40%." What is the best reporter move?',
    replies: [
      'Print it as fact because the company knows its sales',
      'Ignore it because releases are always false',
      'Attribute it to the company and check it against a filing or second source',
      'Round it to 50% to keep the story simple',
    ],
    right: 2,
    why: 'A release is a claim. Attribute it and check it against a primary source, such as a filing, rather than repeating it as fact.',
  },
  {
    ask: 'Rent rose from $1,000 to $1,150 a month. What is the percent increase?',
    replies: [
      '15%',
      '13%',
      '1.5%',
      '115%',
    ],
    right: 0,
    why: 'The change is $150. Divide by the old $1,000 to get 0.15, which is 15%. Dividing by the new number gives 13%, which is a common slip.',
  },
  {
    ask: 'You find a published error in a story. What should you do?',
    replies: [
      'Quietly edit it online and say nothing',
      'Wait to see if anyone complains',
      'Tell your editor and publish a correction that says what was wrong and what is right',
      'Delete the story',
    ],
    right: 2,
    why: 'Correct it openly. Quiet edits and deletions look like hiding, and readers lose trust in them.',
  },
  {
    ask: 'It is 9:00 and a 400-word story is due at 10:00. Writing runs 20 words a minute. Which plan works?',
    replies: [
      'Plan the sentence, write the top first by 9:15, finish by 9:35 and read aloud before 10:00',
      'Gather facts until 9:45, then start writing',
      'Begin writing at 9:40 with no time to check',
      'Wait until the last five minutes so the story is fresh',
    ],
    right: 0,
    why: 'Four hundred words at 20 a minute is 20 minutes. Starting early, writing the top first and keeping time to read aloud and check is the safe plan.',
  },
  {
    ask: 'A reporter is missing the vote count with 25 minutes to go. What is best?',
    replies: [
      'Guess a close number so he can keep moving',
      'Stop until he has it',
      'Cut the vote from the story',
      'Write the story with a clearly marked blank, then fill it in when he has the number',
    ],
    right: 3,
    why: 'A marked blank keeps him writing without risking a wrong fact. A guess can reach print, and stopping wastes the clock.',
  },
];
