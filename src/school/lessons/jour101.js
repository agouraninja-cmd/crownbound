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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jour101-5',
    title: 'Sharpening the lead on messy notes',
    minutes: 12,
    goals: [
      'Find the news in a pile of messy notes with the so-what test',
      'Spot a buried, empty or crowded lead in about five seconds',
      'Rewrite a weak lead so it says who did what, in plain words',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one taught what a lead is. Now we practice on messy notes, like the ones you will really get, because that is where leads go wrong.',
        board: {
          title: 'JOUR 101 · Lesson 5: Sharpen the lead',
          lines: [
            'Real notes are messy, and the news hides in them',
            'Ask "so what?" of every fact',
            'Who did what comes first, in plain verbs',
            'Trim it, then read it aloud',
          ],
        },
      },
      { say: 'Notes never arrive sorted. A press conference gives you twenty facts in the speaker’s order. Your job is to find the one that matters most.' },
      {
        say: 'Here is the tool. Put every fact through one question: so what? The fact that changes something for your reader is the one that wins.',
        board: {
          title: 'The so-what test',
          lines: [
            'List the facts in your notes',
            'Ask of each one: so what?',
            'The fact that changes readers’ lives wins',
            'That fact goes in the lead',
          ],
        },
      },
      { say: 'Take a boil-water notice. The pipe is forty years old. So what? Nothing changes. My tap water is unsafe. So what? Everything. That one leads.' },
      { say: 'Most weak leads fail in one of three ways. Learn to see each in about five seconds, and you will fix them in about thirty.' },
      {
        say: 'Buried means the news waits in the back half. Empty means the sentence says nothing. Crowded means seven facts are fighting in one sentence.',
        board: {
          title: 'Three faults of a weak lead',
          lines: [
            'Buried: the news waits in the second half',
            'Empty: "Officials met to discuss the plan"',
            'Crowded: seven facts in one sentence',
            'Fix: so-what, then who did what, then trim',
          ],
        },
      },
      { say: 'Empty leads lean on verbs like met, discussed and talked about. A meeting is not news. What the meeting decided is news. Go and find the decision.' },
      {
        say: 'A fix you can use anywhere is a five-step routine. Run it every time until it is a habit, then you will run it without noticing.',
        board: {
          title: 'The lead routine',
          lines: [
            '1. List the facts',
            '2. Pick the news with so-what',
            '3. Write who did what, in an active verb',
            '4. Trim to about 30 words',
            '5. Read it aloud and check it against the notes',
          ],
        },
      },
      { say: 'Names matter too. A famous name can lead a story. An unknown name should wait for paragraph two. In the lead, say what happened and to whom.' },
      {
        check: {
          ask: 'The parks board met two hours Tuesday and voted 3-2 to close the dog park for winter reseeding. Which lead is best?',
          replies: [
            'The Cedar Park parks board met Tuesday to discuss the dog park.',
            'After two hours of talk Tuesday night, a board made a choice.',
            'The Cedar Park parks board voted 3-2 Tuesday to close the dog park for the winter.',
          ],
          right: 2,
          why: 'It names who, uses an action verb and gives the decision and its effect. The first is empty and the second hides everything in vague words.',
        },
      },
      {
        lab: {
          title: 'Rosalind’s lead clinic',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has a stack of Jun’s leads and a rule: nothing leaves this desk until it passes the clinic.',
          steps: [
            {
              do: 'Read lead one aloud',
              see: 'It reads: "Water department director Ray Pruitt, a 15-year employee, spoke Wednesday about aging pipes and a main break." You wait for the news and it never comes.',
            },
            {
              do: 'Run the so-what test on the notes',
              ask: 'The notes say: 3,200 homes must boil water; the main broke Tuesday; the notice lasts until Friday. Which fact is the news?',
              replies: [
                'That Pruitt has worked there 15 years',
                'That 3,200 homes must boil their water',
                'That pipes get old',
              ],
              right: 1,
              why: 'The notice changes what thousands of readers do tonight. Pruitt’s years of service and the age of pipes are background.',
            },
            {
              do: 'Write the new lead: who did what',
              see: 'Rosalind’s version: "Riverton officials told 3,200 homes to boil their drinking water after a main broke Tuesday night." Pruitt moves to paragraph two.',
            },
            {
              do: 'Read the new lead aloud in one breath',
              see: 'It takes about six seconds and holds the who, the what, the cause and the day. Rosalind taps the desk: "That one I can use."',
            },
          ],
          record: 'In your own words: which of the three faults, buried, empty or crowded, do you think you make most?',
          after: 'Same facts, same notes. The only difference is which one you chose to say first.',
        },
      },
      { say: 'Notice that the fixes were swaps and cuts, never fancy writing. A strong lead is plain. Save the flourishes for the day you have earned them.' },
      { say: 'Do not wait for inspiration. Write a plain lead first, even a dull one. You can polish a dull true lead, but you cannot polish a blank page.' },
      { say: 'One more habit: test the lead against your notes. Is every word true, every claim attributed? A sharp wrong lead is worse than a dull right one.' },
      {
        check: {
          ask: 'The mayor says the new signal plan will "end traffic jams downtown." Which lead is safest?',
          replies: [
            'The new signal plan will end traffic jams downtown.',
            'Downtown traffic jams are finished, thanks to the mayor.',
            'The mayor said a new signal plan will end traffic jams downtown.',
          ],
          right: 2,
          why: 'A promise is a claim, so it needs a source. The first two state it as fact, and no reporter can know that jams will end.',
        },
      },
      {
        note: {
          prompt: 'Find a news lead online that is empty or buried. Write the one fact you would put first and why it passes the so-what test.',
          example: 'The story opens with a meeting. The news is that the pool fee goes up $2 in June, which changes what every swimmer pays.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite a buried lead',
          kind: 'write',
          prompt: 'Facts: Riverton’s water department told 3,200 homes east of Route 12 to boil drinking water after a main broke Tuesday night. The notice lasts until at least Friday. Free bottled water is at the Cedar Lane fire station Thursday. Write a lead sentence, then one sentence of help.',
          starter: 'At a press conference Wednesday morning in the town hall, water department director Ray Pruitt, who has run the department for 15 years, talked about the town’s aging pipes.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'About 30 to 60 words in all', words: [30, 60] },
            { name: 'The first sentence is the boil notice', uses: '^[^.!?]*\\bboil', flags: 'i' },
            { name: 'Does not open with There, On, At or After', lacks: '^(There|On|At|After)\\b' },
            { name: 'Says when it lasts, Friday', uses: '\\bFriday\\b' },
            { name: 'Says where to get water, Cedar Lane', uses: 'Cedar Lane' },
          ],
          hints: [
            'Ask so what? Thousands of homes must boil their water. That is sentence one, with who told them and why.',
            'Sentence two is what readers need next: how long it lasts and where to get bottled water.',
          ],
          solution: 'Riverton officials ordered 3,200 homes east of Route 12 to boil their drinking water after a main broke Tuesday night. The notice lasts until at least Friday, and free bottled water is available Thursday at the Cedar Lane fire station.',
          review: 'The first sentence should lead with the boil notice, not the press conference or the director. The second should give the duration and where to get water. Every fact should come straight from the notes.',
          after: 'That is a lead a stranger can act on. Pruitt can have his quote in paragraph three.',
        },
      },
    ],
    recap: [
      'Messy notes hide the news. Put each fact through the so-what test and lead with the one that changes something for readers.',
      'A weak lead is buried, empty or crowded. Name the fault, then fix it with a swap or a cut.',
      'Lead with what happened and to whom. A name that readers do not know can wait for paragraph two.',
      'Check the finished lead against your notes: every word true, every claim attributed.',
    ],
    words: [
      { term: 'so-what test', means: 'asking of each fact what changes for the reader, to find the news' },
      { term: 'buried lead', means: 'a lead that holds the news in its back half instead of the front' },
      { term: 'empty lead', means: 'a lead that names an event, such as a meeting, but not what was decided' },
      { term: 'crowded lead', means: 'a lead that packs too many facts into one sentence' },
      { term: 'attribution', means: 'naming the source of a claim or quote' },
    ],
    homework: {
      deed: 'Rewrite 3 weak leads from real local news stories',
      how: '1. Open a local news site and find three stories whose first sentence is empty, buried or crowded. 2. For each, copy the lead and name the fault. 3. Skim the story for its news and write your own lead of 30 words or fewer. 4. Read each aloud in one breath. Keep the page. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jour101-6',
    title: 'Choosing quotes and keeping a story fair',
    minutes: 12,
    goals: [
      'Pick the quote worth keeping and the fact worth paraphrasing',
      'Use part of a quote cleanly, with attribution in the right place',
      'Give each side of a dispute a fair and accurate turn',
    ],
    steps: [
      {
        say: 'You know the rules for quotes and attribution. Today you practice using them on a real pile of interview notes, where the hard part is choosing.',
        board: {
          title: 'JOUR 101 · Lesson 6: Quotes and fairness',
          lines: [
            'Quote the voice, paraphrase the facts',
            'A quote should add, not repeat the lead',
            'A partial quote can be the cleanest quote',
            'A dispute needs both sides, in their own words',
          ],
        },
      },
      { say: 'Interview notes are long. You may have four pages for a story that has room for two quotes. The skill is choosing the two that earn the space.' },
      { say: 'Write down what people say as exactly as you can while they say it. Mark the strong lines with a star so you can find them when the clock is running.' },
      {
        say: 'A quote earns its place when it shows what a paraphrase cannot: a feeling, a picture, a surprise. A plain fact in quotation marks wastes the marks.',
        board: {
          title: 'Which quote earns its place?',
          lines: [
            'Weak: "The budget fell by $90,000," Bell said.',
            'Better: The budget fell $90,000, Bell said.',
            'Strong: "Saturday is my day," said Rosa Diaz.',
            'Fact goes in your words, feeling in theirs',
          ],
        },
      },
      { say: 'The second test: does the quote repeat the lead? If your lead says the library cuts hours and the quote says "we are cutting hours," drop the quote.' },
      { say: 'A partial quote is a quote of just the strong phrase, with your words around it. It lets you keep the vivid part and skip the rambling part.' },
      {
        say: 'Say a speaker rambles: "Well, you know, I think, uh, it is, it is a real loss for this town." Quote the clean part only, and write the rest yourself.',
        board: {
          title: 'The partial quote',
          lines: [
            'Notes: "Well, uh, I think it is a real loss."',
            'Print: Diaz called the cut "a real loss."',
            'Marks cover only her exact words',
            'Never trim a word out of the middle of a quote',
          ],
        },
      },
      { say: 'Never drop a word from the middle of a quote and close the gap. That changes what was said. Cut at a sentence break, or use a partial quote.' },
      {
        check: {
          ask: 'Which belongs in quotation marks? The board chair said the vote was 4-1 and added that the room "went silent."',
          replies: [
            'The vote count, 4-1',
            'The phrase "went silent"',
            'The word "vote"',
          ],
          right: 1,
          why: 'A vote count is a plain fact you can state yourself. The chair’s picture of the room is the voice worth keeping.',
        },
      },
      {
        lab: {
          title: 'Jun’s interview notes',
          at: 0,
          intro: 'Come to the demonstration table. Jun has spread the transcript of his library interviews across it, and he needs help choosing.',
          steps: [
            {
              do: 'Read the director’s answer',
              see: 'Bell says: "We lost $90,000 this year, and so we are cutting Saturday hours starting in March, and that is the only place we could cut without laying anyone off."',
            },
            {
              do: 'Pick how to use it',
              ask: 'This answer is long and mostly facts. What is the best use?',
              replies: [
                'Quote all of it so nothing is lost',
                'Paraphrase the facts and attribute them to Bell',
                'Leave Bell out of the story',
              ],
              right: 1,
              why: 'The answer is facts, and facts belong in your words, with Bell named as the source. A long quote of figures slows the story down.',
            },
            {
              do: 'Read the retiree’s answer',
              see: 'Rosa Diaz says: "I come every Saturday. It is the only place I can use a computer. Well, that is about all I have to say."',
            },
            {
              do: 'Choose the quote',
              ask: 'Which of Diaz’s sentences earns the quote marks?',
              replies: [
                '"I come every Saturday."',
                '"It is the only place I can use a computer."',
                '"Well, that is about all I have to say."',
              ],
              right: 1,
              why: 'It tells readers exactly what is at stake for her, in a way a paraphrase would flatten. The first is a plain fact you can state yourself, and the last is filler.',
            },
          ],
          record: 'In your own words: what are the two questions you ask before you put words in quotation marks?',
          after: 'Quote what only the speaker can say. Say the rest yourself.',
        },
      },
      {
        say: 'Fairness is part of accuracy. When people disagree, the story gives each side its strongest, most accurate say, in the side’s own words.',
        board: {
          title: 'Fairness in a dispute',
          lines: [
            'Name each side and what it wants',
            'Each side speaks for itself',
            'Give comparable space and the same care',
            'Keep your own opinion out of the story',
          ],
        },
      },
      { say: 'If the director cannot be reached, say you tried: "Bell did not return two calls." Never print a charge without giving the person a chance to answer.' },
      { say: 'Fairness does not mean both sides are always equally right. It means you report what each says, check what you can, and let the facts speak.' },
      { say: 'Put the second side high enough that readers do not stop before they find it. Burying a side in the last paragraph is not balance.' },
      {
        check: {
          ask: 'A story quotes a neighbor accusing a business of dumping, and the business is not called. What is the minimum fair step before you publish?',
          replies: [
            'Print the accusation and add "no comment" if the owner is silent',
            'Reach the business, let it answer, and report its reply or that it could not be reached',
            'Skip the business since it is the target of the story',
          ],
          right: 1,
          why: 'A person accused deserves a fair chance to respond before publication. A made-up "no comment" is not a response, and skipping the business is not fair.',
        },
      },
      {
        note: {
          prompt: 'Think of a recent local disagreement. In your own words, what does each side want, and what is the fairest way to give both a voice?',
          example: 'Neighbors want fewer apartments. The builder wants to add housing. I would quote one resident and one builder and name what each wants.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Use one quote and one paraphrase',
          kind: 'write',
          prompt: 'Facts: Hartley Library will close Saturdays starting in March. Director Marcus Bell says the budget fell by $90,000. Retiree Rosa Diaz says: "The library is the only place I can use a computer. Saturday is my day." Write two paragraphs: the cut with Bell as the source, then Diaz’s quote.',
          starter: 'Marcus Bell stated, "We cut Saturday hours because the budget dropped by $90,000." Rosa Diaz is upset.',
          tests: [
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'About 35 to 110 words', words: [35, 110] },
            { name: 'The budget figure is not inside quotation marks', lacks: '["“][^"”]*90,000[^"”]*["”]' },
            { name: 'Has the $90,000 figure', uses: '90,000' },
            { name: 'Has a direct quote of at least 15 letters', uses: '["“][^"”]{15,}["”]' },
            { name: 'Attributes with said', uses: '\\bsaid\\b' },
            { name: 'Uses no loaded verb', lacks: '\\b(stated|claimed|admitted|declared|exclaimed)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one is facts in your words: the library closes Saturdays starting in March because the budget fell $90,000, Bell said.',
            'Paragraph two is the voice. Quote Diaz’s first sentence, put "said Rosa Diaz, a retiree" after it, then quote her second.',
          ],
          solution: 'Hartley Library will close on Saturdays starting in March because its budget fell by $90,000, Director Marcus Bell said.\n\nFor some patrons, the loss will hurt. "The library is the only place I can use a computer," said Rosa Diaz, a retiree. "Saturday is my day."',
          review: 'The budget figure should be in the writer’s words with Bell as the source, not in quotation marks. Diaz’s quote should be exact, attributed with said and placed after its first sentence.',
          after: 'Facts in your words, feeling in hers. That is the balance a reader trusts.',
        },
      },
    ],
    recap: [
      'Quote what only the speaker can say, such as a feeling or a picture. Put plain facts in your own words and name the source.',
      'Drop a quote that repeats the lead. Use a partial quote to keep the vivid phrase and skip the rambling.',
      'Never cut a word out of the middle of a quote. Cut at a sentence break or paraphrase.',
      'Be fair: each side speaks for itself, an accused person gets a real chance to answer, and neither side is buried.',
    ],
    words: [
      { term: 'partial quote', means: 'quotation marks around only the strong phrase, with your own words around it' },
      { term: 'paraphrase', means: 'a speaker’s idea in your own words, still credited to the speaker' },
      { term: 'balance', means: 'giving each side of a dispute a fair and accurate say' },
      { term: 'no comment', means: 'a refusal to answer, which you report only if the person really said it' },
      { term: 'transcript', means: 'a written copy of what was said in an interview or meeting' },
    ],
    homework: {
      deed: 'Mark up a transcript: choose 2 quotes and 3 paraphrases',
      how: '1. Find a short public speech, news conference or council clip online with a transcript, or record a friend answering three questions with permission. 2. Pick the two sentences that deserve quotation marks and say why. 3. Paraphrase three facts with attribution. 4. Write one partial quote. Keep the marked page. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jour101-7',
    title: 'Numbers that hold up',
    minutes: 13,
    goals: [
      'Work out a percent change and say it correctly',
      'Tell percent from percentage points, and mean from median',
      'Check a number against its source before it goes in a story',
    ],
    steps: [
      {
        say: 'Numbers make a story feel solid, and they are where reporters get caught. In unit one you checked a percent. Now you use numbers as a reporter must.',
        board: {
          title: 'JOUR 101 · Lesson 7: Numbers',
          lines: [
            'Percent change = change ÷ the OLD number',
            'Percent and percentage points are different',
            'Mean and median can tell different stories',
            'Always check a number against its source',
          ],
        },
      },
      { say: 'Most number mistakes are not hard math. They are the wrong comparison, or the right math said in the wrong words. We will practice both.' },
      { say: 'Always carry a calculator or your phone. Reporters check arithmetic twice, because a wrong number looks exactly like a right one in print.' },
      {
        say: 'First, percent change. Subtract the old number from the new one, divide by the old number, and multiply by 100. The old number is always the base.',
        board: {
          title: 'Percent change',
          lines: [
            'Budget: $4.0 million to $4.6 million',
            'Change: 4.6 − 4.0 = 0.6 million',
            'Divide by the old number: 0.6 ÷ 4.0 = 0.15',
            'Times 100: a 15 percent increase',
          ],
        },
      },
      { say: 'The common slip is dividing by the new number. That gives 13 percent here, which sounds close and is wrong. Say it aloud: change over old.' },
      { say: 'A drop works the same way. If a budget falls from $5.0 million to $4.0 million, the change is 1.0, the old number is 5.0, and it fell 20 percent.' },
      {
        solve: {
          title: 'Your first percent change',
          prompt: 'The city’s snow-removal budget rose from $2.0 million to $2.3 million. By what percent did it rise?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'Subtract the old number from the new one: how many dollars did it rise?',
            'The rise is $0.3 million. Divide it by the old number, $2.0 million, then multiply by 100.',
          ],
          solution: 'Change = 2.3 − 2.0 = 0.3 million. Divide by the old number: 0.3 ÷ 2.0 = 0.15. Times 100 is 15 percent.',
          after: 'Right. Change over the old number, every time.',
        },
      },
      {
        say: 'Next, percentage points. When one percent moves to another, the gap between them is in points, not percent. Mixing them up is a famous error.',
        board: {
          title: 'Percent vs percentage points',
          lines: [
            'Support rose from 40 percent to 46 percent',
            'The gap is 6 percentage points',
            'The relative rise is 6 ÷ 40 = 15 percent',
            'Both true, but they are different claims',
          ],
        },
      },
      { say: 'A headline saying support "rose 6 percent" is wrong if it rose six points. Say points for the gap; say percent for a change over the old number.' },
      {
        check: {
          ask: 'A poll shows 50 percent of voters back a measure in May and 55 percent in June. Which sentence is correct?',
          replies: [
            'Support rose 5 percent',
            'Support rose 5 percentage points',
            'Support rose 55 percent',
          ],
          right: 1,
          why: 'The gap between two percents is in percentage points. The relative rise would be 5 ÷ 50, or 10 percent, so "5 percent" is wrong either way.',
        },
      },
      {
        solve: {
          title: 'Points, not percent',
          prompt: 'Turnout at the school board election was 22 percent last year and 29 percent this year. By how many percentage points did it rise?',
          answer: 7,
          unit: 'percentage points',
          accept: ['7 points', '7 percentage points', '7%'],
          hints: [
            'Both numbers are already percents. Subtract the old from the new.',
            '29 minus 22 is the gap in points.',
          ],
          solution: '29 − 22 = 7 percentage points. The relative rise would be 7 ÷ 22, about 32 percent, which is a different claim.',
          after: 'Good. Seven points. If you need the relative rise, say that separately.',
        },
      },
      {
        say: 'Now averages. The mean adds everything, then divides by the count. The median is the middle value. One huge number drags the mean, not the median.',
        board: {
          title: 'Mean vs median',
          lines: [
            'Five home sales: $200K, $210K, $220K, $230K, $1.14M',
            'Mean: add them, divide by 5 = $400K',
            'Median: the middle one = $220K',
            'One mansion pulls the mean far from a typical sale',
          ],
        },
      },
      { say: 'For home prices and pay, reporters usually use the median, since a few huge numbers do not distort it. If you use the mean, call it the average.' },
      {
        solve: {
          title: 'Find the typical sale',
          prompt: 'Five houses sold for $180,000, $190,000, $200,000, $210,000 and $900,000. What is the median sale price?',
          answer: 200000,
          unit: 'dollars',
          accept: ['$200,000', '200K', '$200K'],
          hints: [
            'Line the prices up from smallest to largest, as they already are.',
            'With five numbers, the median is the third one.',
          ],
          solution: 'Sorted: 180K, 190K, 200K, 210K, 900K. The middle, third, value is $200,000. The mean would be $336,000, pulled up by the $900,000 sale.',
          after: 'Yes, $200,000. That is what a typical house cost. The mean would have misled readers.',
        },
      },
      { say: 'Last, check the source. Read the number in the original document, not a summary. Check its unit, year and group. Then write it once, plainly.' },
      { say: 'Small numbers need care too. "Doubled" and "twice as many" mean the same thing. "Twice as much more" is a muddle, so write the actual numbers instead.' },
      {
        check: {
          ask: 'A press release says "crime fell 20 percent." What do you check first?',
          replies: [
            'Which crimes, what years and what the counts were, in the police data itself',
            'Whether 20 is a round number',
            'Whether the release has a good photo',
          ],
          right: 0,
          why: 'A percent without its base is easy to spin. Twenty percent could mean from 5 to 4. Go to the data, then report the counts and the period.',
        },
      },
      {
        note: {
          prompt: 'Find a number in a recent news story. Write what it is, what it is compared to, and the one thing you would check about it.',
          example: 'Gas prices rose 12 percent. Compared to when, and in which state? I would check the date range.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Percent change is the change divided by the old number, times 100. Dividing by the new number is the classic slip.',
      'Subtracting two percents gives percentage points. Do not call a six-point rise a six percent rise.',
      'The median is the middle value and resists a few huge numbers. Home prices and pay are usually told by median.',
      'Go to the source for every number and check the unit, the period and the group, then state it once, plainly.',
    ],
    words: [
      { term: 'percent change', means: 'the change between two numbers divided by the old number, times 100' },
      { term: 'percentage point', means: 'the unit for the gap between two percents' },
      { term: 'mean', means: 'the average: all the values added, divided by how many there are' },
      { term: 'median', means: 'the middle value when all the values are lined up in order' },
      { term: 'base', means: 'the number a percent is measured against, such as the old figure' },
    ],
    homework: {
      deed: 'Check 3 numbers in real news stories against their sources',
      how: '1. Find three news stories with a number, a percent or an average in them. 2. For each, find the source named, such as a government site or a report, and read the number there. 3. Note whether the story said it correctly, and recompute one percent change by hand. 4. Keep a one-page list. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jour101-8',
    title: 'Cutting your own copy and the style book',
    minutes: 12,
    goals: [
      'Cut a wordy sentence to its fewest true words',
      'Apply basic AP style for numbers, titles and ages',
      'Read your own draft the way an editor would',
    ],
    steps: [
      {
        say: 'Reporters are their own first editors. You will not have a copy desk for every email or report you write. Today you learn to polish your own copy.',
        board: {
          title: 'JOUR 101 · Lesson 8: Self-editing and style',
          lines: [
            'Cut words that carry nothing',
            'Prefer a short, plain word to a long one',
            'Follow the style book so the page looks consistent',
            'Read it as a stranger would',
          ],
        },
      },
      { say: 'Most first drafts are about a fifth too long. The extra words are usually the same few habits. Learn the habits and you will see them everywhere.' },
      {
        say: 'Here are the habits. Throat-clearing, doubled meaning, and a long phrase where a short word works. Each has a standard cure.',
        board: {
          title: 'Wordy habits and cures',
          lines: [
            '"at this point in time" becomes "now"',
            '"in attendance" becomes "attended"',
            '"a total of twelve" becomes "twelve"',
            '"in the evening" after "7 p.m." is doubled',
            'Cut "very", "really", "quite", "currently"',
          ],
        },
      },
      { say: 'Every word should do a job. Ask of each one: if I cut you, does the meaning change? If not, cut. The sentence gets stronger as it gets shorter.' },
      { say: 'Prefer active verbs. "The council approved the plan" beats "The plan was approved by the council." Active names who acted and uses fewer words.' },
      {
        say: 'Here is a quick pass to run on any draft. It takes about two minutes, and it catches most of what an editor would circle.',
        board: {
          title: 'The two-minute self-edit',
          lines: [
            'Circle every "was", "were" and "there is"',
            'Strike padding words and doubled meanings',
            'Check every number, name and title',
            'Read it aloud and fix what you stumble on',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is tighter and still true? "A total of 40 people were in attendance at the meeting on Tuesday."',
          replies: [
            'About 40 people attended Tuesday’s meeting.',
            'A group of 40 people attended at the Tuesday meeting.',
            'There were 40 in attendance at the meeting.',
          ],
          right: 0,
          why: 'It drops "a total of," swaps "were in attendance" for the verb attended and says where in fewer words. The others keep the padding.',
        },
      },
      {
        say: 'Newsrooms follow a style book, usually the AP Stylebook, so numbers, titles and names look alike. It changes yearly, so check the current one.',
        board: {
          title: 'A few AP style rules',
          lines: [
            'Spell out one through nine; use figures for 10 and up',
            'Ages are always figures: a 7-year-old girl',
            'Capitalize a title before a name: Mayor Dana Ortiz',
            'Lowercase after a name: Dana Ortiz, the mayor',
            '"percent" is spelled out, with a figure: 15 percent',
          ],
        },
      },
      { say: 'Why have rules at all? Consistency tells readers the paper is careful, and it saves editors from re-deciding the same thing a hundred times a day.' },
      { say: 'You will not remember every rule. Keep a one-page cheat sheet for the five you use most, and look up the rest. Editors look things up all day.' },
      {
        lab: {
          title: 'The copy desk’s red pencil',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has laid a draft paragraph under her lamp, and she will show you how the pencil works.',
          steps: [
            {
              do: 'Read the draft as it stands',
              see: 'It says: "The mayor, Dana Ortiz, announced that 4 new buses will be currently put into service for a total of 12 routes at this point in time."',
            },
            {
              do: 'Mark what is wrong',
              ask: 'Rosalind circles "4," "currently," "a total of" and "at this point in time." What are the right fixes?',
              replies: [
                'Spell out four, and cut currently, a total of and at this point in time',
                'Change 4 to 4.0 and keep the rest',
                'Cut "buses" and keep the rest',
              ],
              right: 0,
              why: 'AP style spells out numbers below 10, so four. The other three phrases carry no meaning, so they go.',
            },
            {
              do: 'Switch the title to AP style',
              see: 'Rosalind cuts "The mayor," and puts the title in front of the name, capitalized: "Mayor Dana Ortiz." The name now reads like the rest of the paper.',
            },
            {
              do: 'Read the edited line aloud',
              see: 'It now reads: "Mayor Dana Ortiz said four new buses will serve 12 routes." Eleven words instead of twenty-six. Nothing true was lost.',
            },
          ],
          record: 'In your own words: which wordy habit do you think shows up most in your own writing?',
          after: 'The pencil is not about taste. It is about asking whether each word is earning its place.',
        },
      },
      { say: 'Your own draft needs a cooling-off. Read it aloud after a short break, even five minutes. Fresh ears catch the extra word your eyes skipped.' },
      { say: 'Then make one more pass for three things only: names spelled right, numbers correct, and attribution on every claim. Style comes after accuracy.' },
      { say: 'Do not edit while you write the first draft. Write first, cut second. Mixing the two slows you down and loses the good sentences.' },
      {
        check: {
          ask: 'Which follows AP style? Facts: Dana Ortiz is the mayor, and three new crossings open in 12 weeks.',
          replies: [
            'Mayor Dana Ortiz said 3 new crossings open in twelve weeks.',
            'Mayor Dana Ortiz said three new crossings will open in 12 weeks.',
            'Dana Ortiz, Mayor, said three new crossings will open in twelve weeks.',
          ],
          right: 1,
          why: 'Numbers below 10 are spelled out (three) and 10 and up are figures (12), and the title goes before the name. The others break one or both.',
        },
      },
      {
        note: {
          prompt: 'Take two sentences you wrote recently. Cut each by a quarter and write down which words you removed.',
          example: '"I am writing in order to ask" became "I am writing to ask." Cut "in order."',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tighten the streetlight sentence',
          kind: 'write',
          prompt: 'The meeting was Tuesday. Twelve members of the Maple Grove neighborhood association voted, and all agreed to put eight new streetlights on Maple Street. Rewrite the sentence in 14 to 30 words, in AP style, with no padding.',
          starter: 'Last night at approximately seven in the evening, a total of 12 members of the Maple Grove neighborhood association were in attendance at a meeting, at which time they voted unanimously to approve a plan that will install 8 new streetlights on Maple Street.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: '14 to 30 words', words: [14, 30] },
            { name: 'Says the vote was unanimous', uses: 'unanimous' },
            { name: 'Spells out eight, not 8', uses: '\\beight\\b', flags: 'i' },
            { name: 'Has no figure 8', lacks: '\\b8\\b' },
            { name: 'Names Maple Street', uses: 'Maple Street' },
            { name: 'No padding phrases', lacks: '\\b(at which time|in attendance|a total of|last night|at this point)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who: the Maple Grove neighborhood association. Then an action verb, voted.',
            'Use Tuesday, not last night. Spell out eight, since it is below 10, and drop "a total of" and "in attendance."',
          ],
          solution: 'The Maple Grove neighborhood association voted unanimously Tuesday to install eight new streetlights on Maple Street.',
          review: 'The sentence should start with the association and an active verb, use Tuesday instead of last night, spell out eight, and drop every padding phrase while keeping the vote, the number of lights and the street.',
          after: 'Forty-four words down to sixteen, and every fact is still there. That is the red pencil.',
        },
      },
    ],
    recap: [
      'Most first drafts run about a fifth long. Cut any word whose removal does not change the meaning.',
      'Prefer active verbs, short words and plain phrases. "Attended" beats "were in attendance."',
      'Follow the style book: spell out one through nine, use figures for 10 and up, and put a title before a name in capitals.',
      'Write first, cut second. Read the draft aloud after a break, then check names, numbers and attribution.',
    ],
    words: [
      { term: 'style book', means: 'a newsroom’s set of rules for numbers, titles, names and punctuation' },
      { term: 'AP style', means: 'the style of the Associated Press Stylebook, the standard in American news' },
      { term: 'active voice', means: 'a sentence in which the doer acts, as in "the council approved the plan"' },
      { term: 'padding', means: 'words that fill a sentence but carry no meaning' },
      { term: 'copy edit', means: 'a close read to fix errors, style and wordiness before publication' },
    ],
    homework: {
      deed: 'Self-edit a page of your own writing, cutting 20 percent',
      how: '1. Take a page of something you wrote, such as an email, an essay or a post. 2. Count the words. 3. Cut at least 20 percent by removing padding and swapping long phrases for short ones. 4. Check any numbers and titles against AP style. 5. Keep the before and after side by side. 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jour101-9',
    title: 'The beat: covering a public meeting',
    minutes: 13,
    goals: [
      'Prepare for a public meeting by reading the agenda packet',
      'Take notes that capture the vote, the names and the best quote',
      'Send an editor a clear plan for the story',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now we work the way paid reporters do. Most reporters start on a beat, and the first job on a beat is the public meeting.',
        board: {
          title: 'JOUR 101 · Lesson 9: Covering a meeting',
          lines: [
            'Councils, boards and committees decide real things',
            'Their meetings are open to the public',
            'Prepare before, record the votes, follow up after',
            'Tell your editor your plan first',
          ],
        },
      },
      { say: 'Today’s case. The Elmwood City Council meets Thursday at seven. Your editor says: cover it. Your editor wants the story by 9:30 that night.' },
      { say: 'Councils and school boards vote in public. In the U.S., every state has an open-meetings law, so you may attend. Check your state’s rules.' },
      {
        say: 'Preparation starts with the agenda packet. Councils post it online days ahead. It lists every item, often with the staff’s report attached.',
        board: {
          title: 'Reading an agenda packet',
          lines: [
            'Find it on the city or district website',
            'Scan the titles, then read the staff reports',
            'Look for money, land, rules and people affected',
            'Mark the two items most likely to be news',
          ],
        },
      },
      { say: 'Items are not equal. The consent agenda is a batch of routine votes. A public hearing on a rezoning, a budget or a tax is where the news usually is.' },
      { say: 'Read the staff report, not just the title. A line like "approve contract amendment" may hide an extra $200,000. The number is the story.' },
      {
        check: {
          ask: 'The agenda: approve minutes; accept a $1.2 million grant for a fire station; set the spring cleanup date. Which is likeliest to be news?',
          replies: [
            'Approve the minutes',
            'Accept the $1.2 million fire station grant',
            'Set the date for the spring cleanup',
          ],
          right: 1,
          why: 'Money for a public building that affects safety and taxes is a change that matters to many. Minutes and a date are routine unless something unusual is attached.',
        },
      },
      {
        lab: {
          title: 'Jun’s agenda packet',
          at: 0,
          intro: 'Come to the demonstration table. Jun has Thursday’s packet open and a red pen. Let’s pick the stories before the meeting begins.',
          steps: [
            {
              do: 'Read the five agenda titles',
              see: 'One: approve minutes. Two: rezone the Old Mill site for 120 apartments. Three: raise parking fines from $25 to $40. Four: proclaim Library Week. Five: adjourn.',
            },
            {
              do: 'Choose the lead item',
              ask: 'Which item is likeliest to lead tomorrow’s story, and why?',
              replies: [
                'Library Week, because it is cheerful',
                'The rezoning, because it affects land, neighbors and 120 homes',
                'The minutes, because they come first',
              ],
              right: 1,
              why: 'Rezoning changes land use and touches neighbors and housing. Proclamations and minutes are routine, so they rarely lead.',
            },
            {
              do: 'Plan the people to reach',
              see: 'Jun writes: the city planner for the facts, a neighbor who opposes it, the developer for the other side. Two names and a phone number are already on his page.',
            },
            {
              do: 'Plan the second item',
              see: 'The parking fine hike gets a short brief. Jun notes the change, $25 to $40, and the date it takes effect. He will not give it more room than that.',
            },
          ],
          record: 'In your own words: how do you decide which agenda item is the lead and which is a brief?',
          after: 'By Wednesday night Jun already has a plan. That is what preparing means.',
        },
      },
      { say: 'Arrive early and sit where you can see and hear. Get the printed agenda and the public-comment sign-up sheet. It holds names you will need.' },
      {
        say: 'Your notes need a few things on every vote. Get these right, and the story is almost written.',
        board: {
          title: 'Notes on every vote',
          lines: [
            'The motion, in the words the chair reads',
            'Who made it and who seconded it',
            'The count, and how each member voted',
            'The best quote from each side',
            'Spelling and title of every person you name',
          ],
        },
      },
      { say: 'Record each member’s vote on a roll call, not just the total. "Passed 4-1" is a start. Readers will want to know who voted no.' },
      { say: 'Bring two pens and a notebook, and charge your phone if you will use it. Ask permission before you record, since recording rules vary by place.' },
      { say: 'Ask for spellings in person. Public speakers give their names for the record, but the clerk may spell them wrong. Always check.' },
      {
        say: 'After the vote, do your follow-up. Reach one person on each side before you file. Ask what happens next, and when. Then write the story.',
        board: {
          title: 'After the meeting',
          lines: [
            'Catch the chair, the lead dissenter and a speaker',
            'Ask: what happens next, and when?',
            'Ask the clerk for the official count',
            'Write the top while it is fresh',
          ],
        },
      },
      {
        check: {
          ask: 'A neighbor spoke against the rezoning, but you did not get his name. What now?',
          replies: [
            'Call him "an angry resident" and move on',
            'Find the sign-up sheet or ask the clerk, and confirm the spelling with him',
            'Guess the name from the minutes',
          ],
          right: 1,
          why: 'A named source is believable. A guess can be wrong, and an anonymous "angry resident" tells readers nothing. The sign-up sheet or the clerk can give you the name.',
        },
      },
      {
        note: {
          prompt: 'Find the agenda for a real local council or school board meeting. Which two items would you cover, and which would you lead with?',
          example: 'A rezoning near my street leads. A fee increase on parking gets a brief. The rest is routine.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the plan email to your editor',
          kind: 'write',
          prompt: 'Write a short email body to your editor: you will cover Thursday’s Elmwood council meeting, lead with the Old Mill rezoning for 120 apartments, reach neighbors who oppose it, add a brief on parking fines rising from $25 to $40, and file about 450 words by 9:30 tonight.',
          starter: 'Hi, I am going to the meeting tomorrow night. I will try to write something about it.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'About 45 to 110 words', words: [45, 110] },
            { name: 'Names the rezoning', uses: '\\brezoning\\b', flags: 'i' },
            { name: 'Mentions the parking brief', uses: '\\bparking\\b', flags: 'i' },
            { name: 'Says the day, Thursday', uses: '\\bThursday\\b' },
            { name: 'Gives a length in words', uses: '\\bwords\\b' },
            { name: 'Gives a filing time, 9:30', uses: '9:30' },
          ],
          hints: [
            'Sentence one: you are covering the council Thursday and will lead with the Old Mill rezoning, with its number of apartments.',
            'Then who you will reach, the parking brief, and the length and filing time so the editor can plan the page.',
          ],
          solution: 'I am covering the Elmwood City Council on Thursday and will lead with the vote on rezoning the Old Mill site for 120 apartments. Neighbors plan to speak against it, so I will reach the opposing side before the meeting starts. I will also file a short brief on raising parking fines from $25 to $40. Expect about 450 words by 9:30 tonight.',
          review: 'The email should be brief and specific: the lead item, who will be reached, the second item, the length and the filing time. An editor should be able to plan a page from it.',
          after: 'An editor can plan a page from that. Reporters who send notes like that get the good assignments.',
        },
      },
    ],
    recap: [
      'Prepare for a meeting by reading the agenda packet and staff reports, and mark the two items most likely to be news.',
      'Money, land, rules and people affected make an item newsworthy. Routine votes make a brief or nothing.',
      'For every vote, record the motion, the maker, the count, each member’s vote and a quote from each side.',
      'Follow up with one person on each side, then tell your editor your plan in a short, specific note.',
    ],
    words: [
      { term: 'beat', means: 'a reporter’s regular subject or place to cover, such as city hall or schools' },
      { term: 'agenda packet', means: 'the list of items a public body will take up, with its supporting reports' },
      { term: 'consent agenda', means: 'a batch of routine items voted on together without discussion' },
      { term: 'roll call', means: 'a vote taken member by member, so each vote is recorded by name' },
      { term: 'open meetings law', means: 'a state law that requires public bodies to meet in public' },
      { term: 'public comment', means: 'the time at a meeting when members of the public may speak' },
    ],
    homework: {
      deed: 'Read a real agenda packet and write a story plan',
      how: '1. Find the agenda for a city council, school board or county meeting near you on its website. 2. Read the titles and one staff report. 3. Pick the two items most likely to be news and say why. 4. Write the email you would send an editor: lead item, who you would reach, length and deadline. Keep it. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jour101-10',
    title: 'Tips, public records and a records request',
    minutes: 13,
    goals: [
      'Treat a tip as a lead to check, not a fact to print',
      'Say where public records come from in the U.S.',
      'Draft a clear, polite public records request',
    ],
    steps: [
      {
        say: 'Today’s case. A reader emails the paper: "The town raised pool fees without a vote." Is that a story, or a rumor? A reporter finds out with records.',
        board: {
          title: 'JOUR 101 · Lesson 10: Tips and records',
          lines: [
            'A tip is a lead, not a fact',
            'Records let you check it without taking sides',
            'U.S. states have public records laws',
            'A request is a short, polite letter',
          ],
        },
      },
      { say: 'Tips come by email, phone and chance. Most are worth ten minutes. A few are the best stories you will ever do. Never print one on trust.' },
      {
        say: 'Start by asking the tipster three things: what do you know firsthand, how do you know it, and what documents exist? Then write down the answers.',
        board: {
          title: 'Questions for a tipster',
          lines: [
            'What do you know yourself, and what did you hear?',
            'How do you know it, and since when?',
            'What paper or record would show it?',
            'Who else would know?',
          ],
        },
      },
      { say: 'Be wary of motives. A tipster may be right and still have a grudge. That does not change the facts. It changes how carefully you check them.' },
      { say: 'Never promise a tipster secrecy on your own. Whether to protect a source is an editor’s decision. We will take that up in the ethics class.' },
      { say: 'Then look for what is already public. Minutes, budgets, fee schedules and court files are often online. Search before you ask anyone for anything.' },
      {
        check: {
          ask: 'A reader says the mayor’s brother got a city contract. What is your first step?',
          replies: [
            'Print it and ask the mayor for a reaction',
            'Search the city’s posted contracts and minutes to see if there is any record',
            'Call the brother and accuse him',
          ],
          right: 1,
          why: 'Check what is public before you accuse anyone. Records can confirm or end the tip without hurting a person who may be innocent.',
        },
      },
      {
        say: 'Government records belong to the public, with exceptions. The federal Freedom of Information Act covers federal agencies. Each state has its own law.',
        board: {
          title: 'Public records, in the U.S.',
          lines: [
            'Federal FOIA: federal agencies only',
            'Each state: its own law for state and local records',
            'Local records: ask the clerk of the city or county',
            'Some records are exempt, like medical files',
          ],
        },
      },
      { say: 'Names, deadlines and fees differ by state. Always look up your own state’s law. Some call it an open records act, others a right-to-know law.' },
      {
        lab: {
          title: 'Following a tip about pool fees',
          at: 0,
          intro: 'Come to the demonstration table. Jun’s pool tip has just come in. Let’s turn it into a records plan.',
          steps: [
            {
              do: 'Read the tipster’s email',
              see: 'It reads: "Pool fees went from $4 to $6 and nobody voted. My neighbor on the council told me. Look into it." There is no name for the neighbor.',
            },
            {
              do: 'Sort what is known from what is claimed',
              ask: 'What is a claim, not yet a fact?',
              replies: [
                'That fees went up and nobody voted',
                'That the email arrived on Tuesday',
                'That the pool is in town',
              ],
              right: 0,
              why: 'The email is only a claim that the fees rose without a vote. Jun does not know either part yet. The other two items are facts Jun can see.',
            },
            {
              do: 'List the records that would show it',
              see: 'Jun writes: the fee schedules for last year and this, and the council minutes where fees were discussed. Both should exist in the clerk’s office.',
            },
            {
              do: 'Decide what to ask for',
              see: 'Jun asks for the schedules and the minutes, not for "everything about the pool." A narrow request gets answered faster and costs less.',
            },
          ],
          record: 'In your own words: why is a narrow records request usually better than a broad one?',
          after: 'The tip is only the start. The record is what lets you write the story with confidence.',
        },
      },
      {
        say: 'A good request names the records, the dates and the format. It is polite and specific. A clerk who can find the records fast usually does.',
        board: {
          title: 'A records request',
          lines: [
            'Cite the law, or just say "public records request"',
            'Name the records and the dates you want',
            'Ask for electronic copies, by email or PDF',
            'Ask for a fee estimate above a small amount',
            'Say where to send the answer',
          ],
        },
      },
      { say: 'Keep your tone calm. Do not accuse. "I am requesting" works better than "you are hiding." A clerk is a person doing a job.' },
      { say: 'Expect a reply within the time your state sets, which varies. If the answer is no, ask which exemption applies, then narrow the request and try again.' },
      { say: 'When you get the records, read them closely. Check the dates. Check who signed. Then you can call the council with real questions, not guesses.' },
      {
        check: {
          ask: 'Which request line is best?',
          replies: [
            'Give me all your documents about the pool, since I know you are hiding something.',
            'Please send, by email, the pool admission fee schedules for 2023 and 2024.',
            'I want to see everything the city has ever said about money.',
          ],
          right: 1,
          why: 'It names the record and the years, asks for a format and stays polite. The others accuse, or ask for so much the request will be refused or delayed.',
        },
      },
      {
        note: {
          prompt: 'Think of a record about your town or school that you could ask for. What is it, what dates, and why would it help a story?',
          example: 'The school district’s budget for 2024, to see how much goes to buses. It would show if the cut is real.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the records request',
          kind: 'write',
          prompt: 'Write a records request to the Brookfield city clerk: the pool admission fee schedules for 2023 and 2024, and council minutes from January through June 2024 that record any discussion of the fees. Ask for email copies and a cost estimate over $20.',
          starter: 'Give me all your documents about the pool. I know you are hiding something.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says public records', uses: 'public records', flags: 'i' },
            { name: 'Names the fees', uses: '\\bfees?\\b', flags: 'i' },
            { name: 'Names the year 2024', uses: '\\b2024\\b' },
            { name: 'Asks for electronic copies', uses: '\\b(electronic|email|PDF)', flags: 'i' },
            { name: 'Asks about cost', uses: '\\b(cost|fee estimate)\\b', flags: 'i' },
            { name: 'Stays polite and calm', lacks: '\\b(demand|corrupt|cover.?up|hiding)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the law or "public records request," then name the fee schedules and the two years.',
            'Then the minutes with their dates, the format you want and a request for a cost estimate over $20.',
          ],
          solution: 'Under the state’s public records law, I am requesting copies of the Brookfield pool admission fee schedules for 2023 and 2024. I am also requesting the council minutes from January through June 2024 that record any discussion or vote on those fees. Please send the records electronically, by email or as PDFs. If any part is withheld, please tell me which law allows it. If the cost will be more than $20, please tell me before you start. I would appreciate a response within the time the law allows.',
          review: 'The request should name the records and dates, ask for electronic copies and an estimate of cost, and stay calm and specific. It should not accuse anyone or ask for everything.',
          after: 'That letter gets answered. Clear, narrow and polite is the whole recipe.',
        },
      },
    ],
    recap: [
      'A tip is a lead to check, not a fact to print. Ask what the tipster knows firsthand, how, and what record would show it.',
      'Federal FOIA covers federal agencies. Each state has its own law for state and local records, so look up yours.',
      'Search what is already public first. Then ask the clerk for specific records, dates and a format.',
      'A request is calm, narrow and polite. If it is denied, ask which exemption applies and try again.',
    ],
    words: [
      { term: 'tip', means: 'information from a reader or source that may lead to a story but must be checked' },
      { term: 'public record', means: 'a government document the public has a legal right to see' },
      { term: 'FOIA', means: 'the Freedom of Information Act, the federal law on records of federal agencies' },
      { term: 'records request', means: 'a written ask to a government office for specific public records' },
      { term: 'exemption', means: 'a legal reason a record may be withheld, such as a private medical file' },
      { term: 'clerk', means: 'the official who keeps a city’s or county’s records' },
    ],
    homework: {
      deed: 'Draft a public records request for something real in your town',
      how: '1. Pick a harmless record about your town, school or county, such as last year’s budget or council minutes. 2. Look up your state’s public records law and note the response time. 3. Write a calm, specific request that names the records, dates and a format. 4. You may send it to the clerk if you like. Keep the draft. 30 minutes.',
      link: 'https://www.foia.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jour101-11',
    title: 'Breaking news, headlines and corrections online',
    minutes: 13,
    goals: [
      'Post a first report of breaking news that says what is known and not known',
      'Write a clear, specific headline',
      'Update a story and correct an error in the open',
    ],
    steps: [
      {
        say: 'Your readers are on their phones. When something happens, they want to know now. Today’s case is a flood that closes a main road on a Tuesday evening.',
        board: {
          title: 'JOUR 101 · Lesson 11: Breaking news online',
          lines: [
            'Post the first short version fast, then update',
            'Say what is known and what is not',
            'A headline is a promise to the reader',
            'Fix errors in the open',
          ],
        },
      },
      { say: 'Speed matters, but accuracy matters more. A wrong post that spreads is much harder to fix than a late one. Newsrooms balance both every day.' },
      {
        say: 'Your first post is short. It gives the news, attributes it, says what you do not yet know, and promises an update. Then you keep your promise.',
        board: {
          title: 'The first post',
          lines: [
            'The news in the first sentence',
            'Attribute it: police said, officials said',
            'What is not yet known: cause, damage, reopening',
            'Add: "This story will be updated."',
          ],
        },
      },
      { say: 'Attribute every claim to a named official or a witness. "Police said" is a source. "I heard" is not. If one source says it, say who.' },
      { say: 'Stay out of guessing. Do not say what caused it, who is at fault, or how long it will last unless an official says so. Report, do not speculate.' },
      {
        check: {
          ask: 'Police tell you Route 9 is closed for flooding. They have not said when it reopens. What does your first post say?',
          replies: [
            'Route 9 is closed for flooding, police said. They have not said when it will reopen.',
            'Route 9 will reopen by morning, officials say.',
            'Route 9 is closed, and it is probably the city’s fault.',
          ],
          right: 0,
          why: 'It reports what is known, names the source and says honestly what is not known. The others guess a reopening time or assign blame with no evidence.',
        },
      },
      {
        say: 'Care with names. Most newsrooms do not name people hurt or killed until police say their families have been told. It is a matter of human decency.',
        board: {
          title: 'Care in a breaking story',
          lines: [
            'Do not name victims until police say families know',
            'Do not post a rumor from social media as fact',
            'Check photos and video before you share them',
            'Label what is confirmed and what is not',
          ],
        },
      },
      { say: 'Social media is full of claims and photos. Treat them as tips. Find the poster, check the place and time, and ask permission before you use a picture.' },
      {
        lab: {
          title: 'Updating a developing story',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has the flood story open on her screen, and the minutes are ticking by.',
          steps: [
            {
              do: 'Read the first post',
              see: 'It says: Route 9 is closed between Mill Street and Dunn Road after flooding, police said Tuesday. No injuries were reported. This story will be updated.',
            },
            {
              do: 'Add the new fact',
              ask: 'At 7:40 police say the road will reopen Wednesday morning. Where does the update go?',
              replies: [
                'At the very bottom, so the story keeps its shape',
                'At the top, marked with the time, as the news now',
                'In a new story, deleting the old one',
              ],
              right: 1,
              why: 'The newest important fact belongs at the top of a developing story, with the time, so readers see it first. Deleting the first post would hide what changed.',
            },
            {
              do: 'Change the headline to match',
              see: 'Rosalind swaps "Flooding closes Route 9" for "Route 9 to reopen Wednesday after flooding." The headline now says what readers most want to know.',
            },
            {
              do: 'Check what is still unknown',
              see: 'She trims "not yet known: when it reopens" from the story, and adds "the cause of the flooding has not been announced." The unknown list changed with the news.',
            },
          ],
          record: 'In your own words: why does the newest news go at the top of a developing story?',
          after: 'The story grows from the top. Readers who come back always find what changed.',
        },
      },
      {
        say: 'Headlines. A headline is the promise your story keeps. Make it specific, in the present tense, with a strong verb, and short enough for a phone.',
        board: {
          title: 'A good headline',
          lines: [
            'Specific: names the place and the action',
            'Active verb, present tense',
            'No more than about 60 to 70 characters',
            'No hype: no "shocking" or "you won’t believe"',
          ],
        },
      },
      { say: 'Do not oversell. A headline that promises more than the story delivers loses trust. Match the headline to the lead, word for word where you can.' },
      { say: 'Count characters. Search results cut a headline off at about 60 to 70 characters, so put the key words first and the extra detail last.' },
      { say: 'A headline also needs a verb. "Route 9 flooding" is a label. "Flooding closes Route 9" is news. Ask whether yours says what happened.' },
      {
        say: 'Corrections. Everyone makes mistakes. The rule is: fix it where it appears, and say that you fixed it. Quiet edits look like hiding.',
        board: {
          title: 'Corrections online',
          lines: [
            'Fix the error in the story itself',
            'Add a note: what was wrong, what is right, and when',
            'Tell your editor and any reader who raised it',
            'Never delete a story to erase an error',
          ],
        },
      },
      {
        check: {
          ask: 'You find that a posted story gave the wrong date for the road reopening. What do you do?',
          replies: [
            'Change the date quietly so nobody notices',
            'Fix the date and add a note saying what was wrong and what is right',
            'Leave it, since the road is open anyway',
          ],
          right: 1,
          why: 'An open correction tells readers who saw the error what is right and shows the paper is honest. A quiet fix hides it, and leaving it spreads a falsehood.',
        },
      },
      {
        note: {
          prompt: 'Think of a news story you saw today on a phone. Write a headline you would give it in about 60 characters, and what you would put in the first post.',
          example: 'City closes pool for a year of repairs. First post: what is closing, when and why, attributed.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Post the first report',
          kind: 'write',
          prompt: 'Facts: Alder Falls police said Tuesday evening that Route 9 is closed between Mill Street and Dunn Road because of flooding. No injuries were reported. Drivers should use Hill Road. Police did not say when it will reopen. Write a headline (20 to 70 characters), a blank line, then a short post.',
          starter: 'BREAKING!!! Massive flooding chaos on Route 9!!!',
          tests: [
            { name: 'A headline paragraph and a post paragraph', paragraphs: [2, 2] },
            { name: 'The headline is 20 to 70 characters', uses: '^[^\\n]{20,70}\\n\\s*\\n' },
            { name: 'About 30 to 80 words in all', words: [30, 80] },
            { name: 'Names Route 9', uses: 'Route 9' },
            { name: 'Says no injuries', uses: 'no injuries', flags: 'i' },
            { name: 'Gives the detour, Hill Road', uses: 'Hill Road' },
            { name: 'Attributes to police', uses: '\\bpolice\\b', flags: 'i' },
            { name: 'Promises an update', uses: '\\bupdate', flags: 'i' },
            { name: 'No hype words', lacks: '\\b(massive|devastating|chaos|nightmare|breaking)\\b', flags: 'i' },
          ],
          hints: [
            'Headline: a short, specific line with a verb, such as flooding closing Route 9. Then a blank line.',
            'Post: the closure with police as the source, no injuries, the detour, what is not known and that the story will be updated.',
          ],
          solution: 'Flooding closes Route 9 in Alder Falls\n\nRoute 9 is closed between Mill Street and Dunn Road after flooding, Alder Falls police said Tuesday. No injuries were reported, and police said drivers should use Hill Road. Police did not say when the road will reopen. This story will be updated.',
          review: 'The headline should be specific with a present-tense verb and no hype. The post should lead with the closure, attribute it to police, include the detour, state what is not known and promise an update.',
          after: 'Short, sourced, honest about what is unknown. That is a first post readers can trust.',
        },
      },
    ],
    recap: [
      'A first post for breaking news is short: the news, a named source, what is not yet known, and a promise to update.',
      'Do not guess or blame. Do not name victims until police say families are told. Treat social media as a tip.',
      'Put the newest important fact at the top of a developing story, with the time, and change the headline to match.',
      'A headline is specific, in the present tense, about 60 to 70 characters, and no hype. Correct errors in the open.',
    ],
    words: [
      { term: 'breaking news', means: 'an event that is happening now and is reported while it develops' },
      { term: 'developing story', means: 'a story that is updated as new facts arrive' },
      { term: 'headline', means: 'the short title that tells readers what a story is about' },
      { term: 'correction', means: 'a public note that fixes an error and says what was wrong' },
      { term: 'speculation', means: 'guessing about causes or outcomes without evidence' },
    ],
    homework: {
      deed: 'Write a first post and a headline for a real event today',
      how: '1. Pick something real that happened near you today, such as a closed road, a school event or a game. 2. Write a headline of no more than 70 characters. 3. Write a 60-word first post with the news, a source and what you do not know. 4. Compare it to how a local news site covered it. Keep the page. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jour101-12',
    title: 'The other side of the desk: news releases and pitches',
    minutes: 13,
    goals: [
      'Write a news release in the inverted pyramid',
      'Pitch a story to a reporter in a short, useful email',
      'Explain how honest PR differs from spin',
    ],
    steps: [
      {
        say: 'Not everyone who writes news works in a newsroom. Businesses, nonprofits and cities need people who write like reporters. That is public relations.',
        board: {
          title: 'JOUR 101 · Lesson 12: News releases and pitches',
          lines: [
            'PR writers send news to reporters, not ads',
            'A news release uses the inverted pyramid',
            'A pitch is a short email that says why it matters',
            'Honest PR sticks to facts you can back up',
          ],
        },
      },
      { say: 'Today’s case. The Riverside Food Bank is holding a food drive Saturday. Its director asks you to get the newspaper to cover it. How do you start?' },
      { say: 'Reporters get hundreds of emails a day, and most are deleted in seconds. Yours must show, in the first line, a change that matters to their readers.' },
      {
        say: 'A news release is a short document written like a news story, so a reporter can lift the facts. It follows the inverted pyramid you already know.',
        board: {
          title: 'Parts of a news release',
          lines: [
            'Headline: the news in one specific line',
            'Dateline and lead: where, when and the news',
            'A quote from the person in charge',
            'Details, then a short "about us" paragraph',
            'Contact: a name, an email and a phone number',
          ],
        },
      },
      { say: 'Write it so an editor could print it with few changes. That means plain facts, correct names and a quote that sounds like a person, not a brochure.' },
      { say: 'The quote matters. "We are thrilled" is filler. "Last year we ran out of food by noon" is a person talking. Ask the director for the second kind.' },
      { say: 'A release is not the story. A reporter still checks the facts and asks questions. Give them the numbers, the names and the people to call.' },
      {
        check: {
          ask: 'Which release lead is best?',
          replies: [
            'We are thrilled to announce an amazing community event for a wonderful cause.',
            'Riverside Food Bank will collect 5,000 pounds of food Saturday at Lincoln Park.',
            'The food bank was founded to help people and has done so for many years.',
          ],
          right: 1,
          why: 'It gives who, what, when and where with a number a reporter can use. The others are praise or history, which carry no news.',
        },
      },
      {
        lab: {
          title: 'Rosalind sorts the inbox',
          at: 1,
          intro: 'Come to the copy desk. Rosalind’s inbox holds six news releases. She decides about each in under ten seconds. Watch what she keeps.',
          steps: [
            {
              do: 'Read the first line of each release',
              see: 'One opens: "We are excited to announce..." Another: "City to close Elm Street bridge for six weeks." A third: "Our company is a leader in innovation."',
            },
            {
              do: 'Pick which to keep',
              ask: 'Which of the three does Rosalind keep, and why?',
              replies: [
                'The bridge closing, because it is news for readers',
                'The leader in innovation, because it is confident',
                'The excited announcement, because it is cheerful',
              ],
              right: 0,
              why: 'A bridge closing is a change that affects readers. The others are self-praise with no fact in the first line, so they are deleted.',
            },
            {
              do: 'Check what the keeper offers',
              see: 'The bridge release gives dates, a detour, a contact name and a phone number. Rosalind can write a story, or call the contact, in two minutes.',
            },
            {
              do: 'See what the others lack',
              see: 'The "innovation" release has no date, no person, and no number. Rosalind drops it in the trash folder without finishing the second sentence.',
            },
          ],
          record: 'In your own words: what must the first line of a release or pitch show to survive a reporter’s inbox?',
          after: 'Reporters do not delete you for being dull. They delete you for being empty.',
        },
      },
      {
        say: 'A pitch is a short email that goes with a release or stands alone. Keep it brief: why it matters to this reporter’s readers, and what you offer.',
        board: {
          title: 'A short pitch',
          lines: [
            'Subject line: the news, not "Press release"',
            'First sentence: what, when and where',
            'Why it matters to this reporter’s readers',
            'What you offer: an interview, photos, numbers',
            'How to reach you, and thanks',
          ],
        },
      },
      { say: 'Know who you are writing to. Read what the reporter covers. A pitch about a food drive belongs with the community reporter, not the sports desk.' },
      { say: 'Timing counts. Send the pitch several days ahead, then wait. One polite follow-up is fine. Calling again and again gets you ignored.' },
      {
        say: 'Honest PR differs from spin. Spin hides or twists facts to make an organization look good. Honest PR tells the true story as well as it can be told.',
        board: {
          title: 'Honest PR',
          lines: [
            'Every claim can be backed up with a source',
            'Do not hide bad news; get your side out early',
            'Do not give a reporter false numbers',
            'Say who you work for',
          ],
        },
      },
      { say: 'If you work for an organization, say so. A reporter will find out anyway, and trust is what you are selling. One caught lie ends the relationship.' },
      {
        check: {
          ask: 'Your boss wants the release to say the food drive has "fed thousands" but you only have a count of 800 meals. What do you write?',
          replies: [
            'Fed thousands, since it sounds better',
            'Provided about 800 meals, with the source of the count',
            'Say nothing about numbers at all',
          ],
          right: 1,
          why: 'Honest PR uses the number you can support and says where it comes from. "Thousands" is false, and dropping the number helps nobody.',
        },
      },
      {
        note: {
          prompt: 'Think of a club, team or event you know. What is its news this month in one sentence, and which local reporter might care?',
          example: 'The robotics club hosts a free build day Saturday. The community reporter at the local paper might want it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the pitch email',
          kind: 'write',
          prompt: 'Write a pitch to a local reporter: the Riverside Food Bank holds a drive Saturday at Lincoln Park, with a goal of 5,000 pounds, up from 3,800 pounds last year. Director Maya Chen can do an interview, and volunteers will sort food all morning. Write three to five sentences.',
          starter: 'Dear Editor, we are a wonderful charity that does amazing things and we would love for you to cover our event. Thanks!',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'About 40 to 100 words', words: [40, 100] },
            { name: 'Names the food bank', uses: 'food bank', flags: 'i' },
            { name: 'Says the day, Saturday', uses: '\\bSaturday\\b' },
            { name: 'Gives the goal, 5,000 pounds', uses: '5,000' },
            { name: 'Offers an interview or photos', uses: '\\b(interview|photos?)\\b', flags: 'i' },
            { name: 'Names the director', uses: 'Maya Chen' },
            { name: 'No empty praise', lacks: '\\b(thrilled|amazing|wonderful|excited)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the news: the food bank, the day, the place and the goal in pounds.',
            'Then offer what a reporter can use: Maya Chen for an interview and volunteers at work for photos.',
          ],
          solution: 'Riverside Food Bank will collect 5,000 pounds of food Saturday at Lincoln Park, up from the 3,800 pounds it collected last year. Director Maya Chen is available for an interview before the drive. Volunteers will be sorting donations all morning if you would like photos. You can reach me by email or phone.',
          review: 'The pitch should lead with the news and a number, offer an interview and photos, name the director and avoid empty praise. It should be short and easy for a reporter to act on.',
          after: 'A reporter could say yes to that in thirty seconds. That is the whole art of the pitch.',
        },
      },
    ],
    recap: [
      'Public relations writers use reporters’ skills: a news release is a short inverted-pyramid story a reporter can use.',
      'A release has a headline, a lead with who, what, when and where, a quote, details, an about paragraph and a contact.',
      'A pitch is a few sentences: the news, why it matters to this reporter’s readers, and what you offer.',
      'Honest PR backs every claim with a source and says who it works for. Spin loses a reporter’s trust.',
    ],
    words: [
      { term: 'news release', means: 'a short announcement written like a news story and sent to reporters' },
      { term: 'pitch', means: 'a brief message that offers a reporter a story idea' },
      { term: 'public relations', means: 'the work of telling an organization’s story to the public and the press' },
      { term: 'dateline', means: 'the place and date at the start of a story or release' },
      { term: 'spin', means: 'twisting or hiding facts to make an organization look better' },
    ],
    homework: {
      deed: 'Write a one-page news release for a real club or event',
      how: '1. Pick a real club, team, shop or event you know and ask a person there for the facts. 2. Write a headline, a lead with who, what, when and where, one quote you have permission to use, details, and a contact line. 3. Keep it to one page. 4. Read it as a reporter would and cut anything empty. Keep the page. 35 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jour101-13',
    title: 'Your project: plan a three-story news package',
    minutes: 13,
    goals: [
      'Choose a beat you can really reach this week',
      'Write a story budget for three stories',
      'Plan the work backward from a finish date, with ethics built in',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your project. In four lessons you will report, write, check and publish a three-story news package about a place you can reach.',
        board: {
          title: 'JOUR 101 · Lesson 13: Plan your package',
          lines: [
            'One beat, three stories, one page',
            'Story 1: a meeting or event, about 300 words',
            'Story 2: a people story with quotes, about 200',
            'Story 3: a news brief, about 80 words',
            'Plus a source list and a corrections log',
          ],
        },
      },
      { say: 'Everything from this class goes in: leads, the pyramid, quotes, checking, deadlines. The four lessons are plan, report and write, check, then finish.' },
      { say: 'Each lesson’s homework is that step of the project, done in real life. At the end you will have work to show and a story about how you made it.' },
      {
        say: 'Step one is the beat. Choose a small world you can visit this week: a club, a class, a building, a local shop, a team, a council.',
        board: {
          title: 'Choosing a beat',
          lines: [
            'Close: you can visit it within a week',
            'Active: it has meetings, events or decisions',
            'People there will talk to you',
            'Nothing private: no one’s health or family troubles',
          ],
        },
      },
      { say: 'If you belong to the group you cover, say so in your stories. That is called disclosure. A reader who knows can judge for themselves.' },
      { say: 'Newsrooms tell an editor about any tie to a story. Here you are your own editor, so be strict: write down every tie, and tell readers.' },
      {
        check: {
          ask: 'You want to cover your robotics club. Which is the best reason to pick it as a beat?',
          replies: [
            'It has a build day and a competition coming, and you can attend both',
            'Your friends are in it, so no one will say no',
            'It is the only club you have heard of',
          ],
          right: 0,
          why: 'A good beat has real events you can attend and people who will talk. Having friends in it can help, but it is not a reason, and you must disclose your tie.',
        },
      },
      {
        lab: {
          title: 'Jun builds a story budget',
          at: 0,
          intro: 'Come to the demonstration table. Jun has picked his beat, the library, and he is writing a story budget on a card for each story.',
          steps: [
            {
              do: 'Read Jun’s first card',
              see: 'Slug: library-hours. News: Library cuts Saturday hours in March. Sources: the director, two patrons, the board agenda. Length: 300 words. Due: Friday.',
            },
            {
              do: 'Judge the sources',
              ask: 'Why does Jun list two patrons and a document, not just the director?',
              replies: [
                'To make the card look full',
                'To hear from people affected and have a record to check against',
                'Because directors cannot be quoted',
              ],
              right: 1,
              why: 'Affected people give the human side and a document gives something to check. One official alone gives only one version of the story.',
            },
            {
              do: 'Read Jun’s second card',
              see: 'Slug: robotics-coach. News: A coach starts a free build day for teens. Sources: the coach, one student, the club’s page. Length: 200 words. Due: Sunday.',
            },
            {
              do: 'Count the dates',
              see: 'Jun has put dates on all three cards, with a buffer day before his final deadline. Without a date, he says, a story is just a wish.',
            },
          ],
          record: 'In your own words: what are the five things on one line of a story budget?',
          after: 'Slug, news, sources, length and date. A budget is a promise you make to your editor, and to yourself.',
        },
      },
      {
        say: 'A story budget is a short plan for each story. It names the news, the sources you will use, how long it will be and when it will be done.',
        board: {
          title: 'A story budget line',
          lines: [
            'Slug: a short label for the story',
            'News: the one sentence the story will say',
            'Sources: at least two people and one document',
            'Length: about how many words',
            'Due: a real date',
          ],
        },
      },
      { say: 'Work backward from your finish date as you did on deadline. Leave one day for checking and one day of slack. Everything takes longer than you think.' },
      { say: 'A plan that is too big fails. Three short stories done and checked beat six half-done ones. If you doubt it, cut a story, not the checking.' },
      { say: 'Write the plan where you will see it. Put every date on a calendar and set a reminder two days before each one. Reporters live by calendars.' },
      {
        say: 'Ethics are part of the plan. Decide now how you will treat people. These are rules to carry into every interview you do.',
        board: {
          title: 'Ground rules for your project',
          lines: [
            'Say you are a student reporter and what the story is',
            'Ask before you record; recording laws vary by state',
            'Get a parent’s or guardian’s OK to interview a minor',
            'Never print private details like addresses or health',
          ],
        },
      },
      { say: 'People may say no. That is their right. Move to another source. If a person who is central to the story declines, you may say so, if it is true.' },
      {
        check: {
          ask: 'A 15-year-old on the team would make a great quote. What must you do first?',
          replies: [
            'Quote the teen and ask later',
            'Ask a parent or guardian for permission before you interview',
            'Skip the interview and use the coach’s version',
          ],
          right: 1,
          why: 'Interviewing a minor should have a parent’s or guardian’s okay. Quoting first and asking later is how reporters lose people’s trust.',
        },
      },
      {
        note: {
          prompt: 'Write the beat you will cover and two real things happening there in the next ten days that could be stories.',
          example: 'The student garden club. A planting day Saturday, and a vote on a new plot budget Tuesday.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your story budget',
          kind: 'write',
          prompt: 'Write three numbered entries, each a blank line apart: the story, who you will interview or read, and a day it will be done. Use your own beat, or the practice beat: the Lakeview Library and its robotics club.',
          starter: '1. Library story.\n\n2. Robotics story.',
          tests: [
            { name: 'Three paragraphs', paragraphs: [3, 3] },
            { name: 'About 45 to 170 words', words: [45, 170] },
            { name: 'Starts entry 1', uses: '^1[.)]\\s' },
            { name: 'Has entry 2', uses: '\\n\\s*2[.)]\\s' },
            { name: 'Has entry 3', uses: '\\n\\s*3[.)]\\s' },
            { name: 'Names real work: interview, attend, read, call or email, at least three times', count: '\\b(interview|attend|read|call|email|ask)\\w*', min: 3, flags: 'i' },
            { name: 'Gives a day or a date', uses: '\\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\\b|\\b\\d{1,2}/\\d{1,2}\\b' },
          ],
          hints: [
            'Entry 1 is the meeting or event story: what you will attend, who you will interview, a length and a day.',
            'Entry 2 is the people story, entry 3 is the brief. Each names a source or document and a day.',
          ],
          solution: '1. Meeting story: attend the library board Thursday and write 300 words on the vote on Saturday hours, with the director and one patron interviewed.\n\n2. People story: interview the robotics club coach Saturday and write 200 words on what the team builds, after I read the club’s page.\n\n3. News brief: email the library for the summer reading numbers and write 80 words by Sunday.',
          review: 'Each entry should name a story, the people or documents it relies on, an action such as attending or interviewing, and a real day. Three entries, one per story.',
          after: 'Three stories, three dates, real sources. That is a plan an editor would approve.',
        },
      },
    ],
    recap: [
      'Choose a beat you can reach this week, with real events, willing people and nothing private. Disclose any tie you have to it.',
      'A story budget names, for each story, the slug, the news, at least two people and one document, the length and a date.',
      'Work backward from your finish date. Leave a day for checking and a day of slack.',
      'Set ground rules now: say who you are, ask before recording, get a parent’s okay for a minor, and protect private details.',
    ],
    words: [
      { term: 'story budget', means: 'a short plan for each story: its news, sources, length and due date' },
      { term: 'slug', means: 'a short label that names a story in the newsroom' },
      { term: 'disclosure', means: 'telling readers about a tie you have to the people or group you cover' },
      { term: 'source', means: 'a person or document that gives a reporter information' },
      { term: 'package', means: 'a group of related stories published together' },
    ],
    homework: {
      deed: 'Plan your package: beat, three story cards, and a schedule',
      how: '1. Choose a beat you can visit within a week. 2. Write a story budget card for three stories with slug, news, sources, length and due date. 3. Work back from a finish date 14 days away and put every date on a calendar. 4. Write your ground rules on the page. 5. Send one polite request to a person you want to interview. Keep the plan. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jour101-14',
    title: 'Your project: report and write the stories',
    minutes: 13,
    goals: [
      'Prepare, run and record an interview that gets usable quotes',
      'Draft each story top first, marking gaps as you go',
      'Keep a source list while you work',
    ],
    steps: [
      {
        say: 'This is the middle of your project: getting the facts and getting them on the page. Good reporting makes the writing almost easy.',
        board: {
          title: 'JOUR 101 · Lesson 14: Report and write',
          lines: [
            'Ask for interviews early and plainly',
            'Prepare five questions, listen more than you talk',
            'Write each story top first',
            'Keep a source list as you go',
          ],
        },
      },
      { say: 'Start with the request. Message people early. Say who you are, what the story is, how long you need and your deadline. An easy request gets a yes.' },
      {
        say: 'Before the interview, prepare. Five questions, the most important first. Then add the basics you must always get right: spelling, title and the like.',
        board: {
          title: 'Interview preparation',
          lines: [
            'Five questions, most important first',
            'Get spelling of full name, and the exact title',
            'One open question: "What should readers know?"',
            'End with: "Who else should I talk to?"',
          ],
        },
      },
      { say: 'Ask open questions that begin with how, why or what. A yes-or-no question gives you one word. "Tell me about the build day" gives you a story.' },
      { say: 'Then listen. The best quote often comes from a follow-up such as "Can you give me an example?" Do not rush to the next question on your list.' },
      { say: 'Be on time and be kind. People are doing you a favor. Thank them, and tell them when your story will run. Many will help you again.' },
      { say: 'Take notes by hand, or record if the person agrees. Read your notes within the hour and star the best lines. Warm notes make sense; cold ones do not.' },
      {
        check: {
          ask: 'Which question is most likely to get a usable quote?',
          replies: [
            'Do you like the build days?',
            'Is the club growing?',
            'What was the hardest moment at last year’s competition?',
          ],
          right: 2,
          why: 'An open question about a specific moment invites a story. The first two can be answered with a single word and give you nothing to quote.',
        },
      },
      {
        lab: {
          title: 'Jun’s first interview',
          at: 0,
          intro: 'Come to the demonstration table. Jun is rehearsing with Rosalind playing the coach. Watch what a good question does.',
          steps: [
            {
              do: 'Hear Jun’s first try',
              see: 'Jun asks: "Is the club popular?" Rosalind says: "Yes." Jun writes "yes" and stares at the page. There is nothing else to write.',
            },
            {
              do: 'Choose a better question',
              ask: 'What should Jun ask instead?',
              replies: [
                'Is it very popular?',
                'How did the club grow from 6 members to 30 in two years?',
                'Do kids like it?',
              ],
              right: 1,
              why: 'It uses a fact Jun already knows, asks how, and cannot be answered with one word. The others are yes-or-no questions.',
            },
            {
              do: 'Hear the answer',
              see: 'Rosalind says: "We started in a garage with one broken robot. Then a student posted a video and fifteen kids showed up." Jun’s pen is moving at last.',
            },
            {
              do: 'Ask the follow-up',
              see: 'Jun asks: "What was the first thing you built together?" Rosalind smiles: "A claw that picked up a rubber duck." Jun stars the line. It will be his quote.',
            },
          ],
          record: 'In your own words: what makes a good interview question, and what is a good follow-up?',
          after: 'A specific question gets a story. A follow-up gets the detail that makes it live.',
        },
      },
      {
        say: 'Now the writing. Draft top first. Say the news in one sentence before you write anything else, then build down the pyramid.',
        board: {
          title: 'Drafting a story',
          lines: [
            '1. Say the news in one sentence',
            '2. Write the lead from it',
            '3. Next most important fact, then a quote',
            '4. The other side or another voice',
            '5. Background last',
          ],
        },
      },
      { say: 'Mark gaps with brackets, like [age?] or [check spelling], and keep moving. Fill them later. Never guess a fact to avoid stopping.' },
      { say: 'The three stories differ in shape but not in rules. Put the news or the person’s point first, attribute every claim and keep your opinions out.' },
      { say: 'Write the brief last. It is the shortest, and you will already have the facts. Eighty words is a lead, one detail and a line on what happens next.' },
      {
        say: 'Keep a source list as you work. Write each person’s name, title, how to reach them and when you spoke. It is the first thing the check will need.',
        board: {
          title: 'A source list line',
          lines: [
            'Name, spelled the way they spell it',
            'Title and what they have to do with the story',
            'Email or phone, and the date you spoke',
            'Yes or no: OK to share the finished piece?',
          ],
        },
      },
      {
        check: {
          ask: 'You are writing at midnight and cannot remember a coach’s exact title. What do you do?',
          replies: [
            'Guess "head coach" and fix it if someone complains',
            'Write [title?] in brackets, keep drafting and confirm it in the morning',
            'Delete the coach from the story',
          ],
          right: 1,
          why: 'A marked gap keeps you writing and keeps a wrong guess out of print. Guessing risks an error, and deleting the coach loses your best source.',
        },
      },
      {
        note: {
          prompt: 'Write your five interview questions for your first source, most important first, and the one follow-up you hope to ask.',
          example: '1. How did the build day start? 2. Who comes? ... Follow-up: Can you give me an example?',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an interview request',
          kind: 'write',
          prompt: 'Write a short message to Ms. Bell, director of Hartley Library, asking for an interview for a student news story on the new Saturday hours. Say how long you need and when you must finish. Use three to five sentences.',
          starter: 'Hey, I need an interview. You must answer my questions today.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'About 40 to 100 words', words: [40, 100] },
            { name: 'Says who you are, a student reporter', uses: 'student', flags: 'i' },
            { name: 'Says how long, in minutes', uses: '\\bminutes\\b' },
            { name: 'Gives a finish day, by or before a weekday', uses: '\\b(by|before) (Mon|Tues|Wednes|Thurs|Fri)day\\b' },
            { name: 'Is polite, with no demands', lacks: '\\b(demand|must|need you to)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a greeting and who you are: a student reporter writing about the library’s new Saturday hours.',
            'Ask for a time limit like 15 minutes, give a weekday you must finish by, and promise to confirm name and title.',
          ],
          solution: 'Hello Ms. Bell, I am a student reporter writing a short news story about the library’s new Saturday hours. Could I ask you three or four questions by phone or in person for about 15 minutes? I am working to finish by Friday, so any time before Thursday would help. I will check your name, title and the spelling of anything technical with you.',
          review: 'The message should say who the reporter is and what the story is, ask for a short, specific amount of time and give a real finish day. The tone should be polite and easy to say yes to.',
          after: 'Clear, short and easy to answer. People say yes to that kind of message.',
        },
      },
    ],
    recap: [
      'Ask early and plainly: who you are, the story, how long and by when. Prepare five open questions, most important first.',
      'Listen and follow up. "Can you give me an example?" often yields the quote. Read and star your notes within the hour.',
      'Draft top first: say the news in a sentence, write the lead, then quotes, the other side and background. Mark gaps instead of guessing.',
      'Keep a source list as you work, with names, titles, contacts and dates, so you can check every fact later.',
    ],
    words: [
      { term: 'open question', means: 'a question that cannot be answered with yes or no and invites a story' },
      { term: 'follow-up', means: 'a question that digs deeper into what the person has just said' },
      { term: 'source list', means: 'your record of every person and document you used, with contact details' },
      { term: 'draft', means: 'a first version of a story, written to be improved' },
      { term: 'gap', means: 'a marked blank in a draft where a fact still has to be confirmed' },
    ],
    homework: {
      deed: 'Interview two real people and draft your first story',
      how: '1. Message two people from your plan and set times. 2. Prepare five questions each, and ask permission before you record. 3. Interview them (adults, or a minor only with a parent’s OK), getting full names, titles and one strong quote. 4. Within an hour, star the best lines in your notes. 5. Draft your first story top first, with brackets for gaps. Keep the notes and draft. 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jour101-15',
    title: 'Your project: check, test and improve it',
    minutes: 13,
    goals: [
      'Fact-check a story line by line against notes and documents',
      'Get a stranger’s read and use it to sharpen the lead',
      'Trim the story and keep a log of every fix',
    ],
    steps: [
      {
        say: 'You have drafts. Now comes the most important work: making them right. A story that reads well and is wrong is the worst kind of story.',
        board: {
          title: 'JOUR 101 · Lesson 15: Check and improve',
          lines: [
            'Check every fact against a source',
            'Ask a stranger to read it cold',
            'Trim about ten percent',
            'Log every fix you make',
          ],
        },
      },
      { say: 'Use the checklist from unit one. Go line by line with a pen and put a tick beside each fact only when you have matched it to your notes or a document.' },
      {
        say: 'Here is the pass. It takes about twenty minutes for a story of this size, and it is the best twenty minutes of the project.',
        board: {
          title: 'The fact-check pass',
          lines: [
            'Names: spelling and title, as the person gave them',
            'Numbers: redo the math from the source',
            'Quotes: match your notes or recording word for word',
            'Claims: tied to a named person or a document',
            'Dates and places: the right day, the right street',
          ],
        },
      },
      { say: 'Where do people stumble? An old number that was true last year. Two people with similar names mixed up. A quote that was tidied in the writer’s head.' },
      {
        check: {
          ask: 'Your draft says the club has "30 members." Your notes say the coach said "about thirty, but it changes." What do you do?',
          replies: [
            'Leave 30 as it is, since it is close',
            'Write that the club has about 30 members, the coach said',
            'Change it to 35 to be safe',
          ],
          right: 1,
          why: 'The coach gave an approximate number, so the story must say about and credit the coach. Changing it to 35 invents a number.',
        },
      },
      {
        lab: {
          title: 'Rosalind runs the checklist',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has a student’s draft and her red pencil. Watch her work down the page.',
          steps: [
            {
              do: 'Read the draft’s first paragraph',
              see: 'It says: "Library Director Mark Bell said the budget fell by $9,000, so Sunday hours end in April." Rosalind reaches for her notes before she reaches for her pencil.',
            },
            {
              do: 'Compare it to the notes',
              ask: 'The notes say Marcus Bell, $90,000, Saturday and March. How many facts in the sentence are wrong?',
              replies: [
                'Two of the four',
                'Four of the four',
                'None',
              ],
              right: 1,
              why: 'The first name, the amount, the day and the month all differ from the notes. Each looks small, and each would be an error in print.',
            },
            {
              do: 'Fix each one',
              see: 'Rosalind writes Marcus, $90,000, Saturday and March in the margin, and ticks each one against the notes. She smiles: "That one sentence would have cost four corrections."',
            },
            {
              do: 'Read the corrected line aloud',
              see: '"Library Director Marcus Bell said the budget fell by $90,000, so Saturday hours end in March." It sounds the same and now it is true.',
            },
          ],
          record: 'In your own words: which of the five parts of the fact-check pass do you think you are most likely to skip, and why?',
          after: 'Facts that look small are the ones that get through. Check them all.',
        },
      },
      {
        say: 'Next, a cold read. Give your draft to someone who knows nothing about it, and ask two questions. What is this story about? What is still unclear?',
        board: {
          title: 'The cold read',
          lines: [
            'Ask: what is this about, in one sentence?',
            'Ask: what is still unclear to you?',
            'If their answer differs from your lead, fix the lead',
            'Do not argue; say thank you',
          ],
        },
      },
      { say: 'Do not defend your draft. If a reader is confused, you are the one who can fix it. Their confusion is a gift, even when it stings.' },
      { say: 'Check the tone as well as the facts. Cut any word that gives your opinion, like "sadly" or "clearly," and let facts and sources carry the story.' },
      { say: 'Read each story top to bottom as a reader will. Does each lead stand alone? Would a stranger know who, what, when and where by the second sentence?' },
      { say: 'Then trim. Cut about ten percent: padding, repeated points and your weakest quote. A tighter story is a better story. Read it aloud once more.' },
      { say: 'If a fact cannot be confirmed in time, take it out, or attribute it. A shorter true story is always better than a longer one with a doubt in it.' },
      {
        say: 'Keep a log of your fixes: what was wrong, what is right and where you found the answer. It proves your process and shows you your habits.',
        board: {
          title: 'A fix log',
          lines: [
            'Date and story',
            'What was wrong',
            'What is right, and the source that shows it',
            'A note: what habit would have caught it?',
          ],
        },
      },
      { say: 'Look at your log after a week. Most people find the same two or three habits. Those become your personal checklist for everything you write.' },
      {
        check: {
          ask: 'Your reader says your story "is about the library but I cannot tell what changed." What do you fix?',
          replies: [
            'Add background about the library’s history',
            'Tell her she will understand when she reads it again',
            'Rewrite the lead so the change, the cut in Saturday hours, comes first',
          ],
          right: 2,
          why: 'If a fresh reader cannot find the news, the lead is not doing its job. More background buries it further, and blaming the reader fixes nothing.',
        },
      },
      {
        note: {
          prompt: 'After you check a draft, list the three kinds of error you found, and the one habit that would have prevented each.',
          example: 'A wrong first name: copy it from the person’s own message, not from memory.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the four errors',
          kind: 'write',
          prompt: 'Your notes say: Director Marcus Bell, the budget fell by $90,000, Saturday hours end, in March. The draft has four errors. Rewrite it as one or two sentences that match your notes.',
          starter: 'Library Director Mark Bell said the budget fell by $9,000, so Sunday hours end in April.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Has the right name, Marcus Bell', uses: 'Marcus Bell' },
            { name: 'Has the right amount, $90,000', uses: '\\$90,000' },
            { name: 'Has the right day, Saturday', uses: '\\bSaturday\\b' },
            { name: 'Has the right month, March', uses: '\\bMarch\\b' },
            { name: 'No wrong name', lacks: '\\bMark\\b' },
            { name: 'No wrong amount', lacks: '\\$9,000\\b' },
            { name: 'No wrong day or month', lacks: '\\b(April|Sunday)\\b' },
          ],
          hints: [
            'Compare each fact in the draft to your notes: the first name, the amount, the day and the month.',
            'Fix all four and keep the sentence plain. The structure can stay the same.',
          ],
          solution: 'Library Director Marcus Bell said the budget fell by $90,000, so Saturday hours will end in March.',
          review: 'All four facts should match the notes: Marcus, $90,000, Saturday and March. The writer should not add facts that are not in the notes.',
          after: 'Four small fixes, one honest sentence. That is what checking is for.',
        },
      },
    ],
    recap: [
      'Check every fact against a source: names, numbers, quotes, claims, dates. Tick a fact only after you match it to notes or a document.',
      'An approximate number from a source stays approximate, with credit. Never round or tidy a fact to make it neater.',
      'Ask a stranger what the story is about and what is unclear. If their answer differs from your lead, fix the lead.',
      'Trim about ten percent, read aloud, and keep a fix log to learn your own habits.',
    ],
    words: [
      { term: 'fact-check', means: 'matching each fact in a story to a reliable source before publishing' },
      { term: 'cold read', means: 'having someone unfamiliar with a story read it and say what they understood' },
      { term: 'trim', means: 'to cut padding and weak material from a draft' },
      { term: 'fix log', means: 'a written list of the errors you found and how you corrected them' },
      { term: 'primary source', means: 'an original document or a person who saw the event firsthand' },
    ],
    homework: {
      deed: 'Fact-check all three stories and get one stranger’s read',
      how: '1. Print or open your drafts and tick each fact against your notes or a document. 2. Redo any math. 3. Ask someone who knows nothing about your beat to read one story and tell you what it is about and what is unclear. 4. Fix the lead if needed and cut about ten percent. 5. Keep a fix log of every change. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jour101-16',
    title: 'Your project: finish, show it and name it',
    minutes: 13,
    goals: [
      'Assemble and publish your package as one clear page',
      'Describe the project on a résumé in one strong line',
      'Tell its story in a minute and choose what to learn next',
    ],
    steps: [
      {
        say: 'Your stories are checked. The last step is finishing the package so people can see it, and so you can say what you did. Unseen work does not help you.',
        board: {
          title: 'JOUR 101 · Lesson 16: Finish and show',
          lines: [
            'Assemble one clear page',
            'Publish it where it can be read',
            'Name it on a résumé in one line',
            'Tell it in a minute in an interview',
          ],
        },
      },
      { say: 'Build one page: a title and date, three stories with headlines and your byline, a list of sources, and a line telling readers how to report an error.' },
      {
        say: 'Keep the page simple. A clean layout in a word processor, saved as a PDF, looks professional. A free blog or school site also works.',
        board: {
          title: 'The finished page',
          lines: [
            'A name for the page and the date',
            'Three stories, each with a headline and byline',
            'A list of the people and documents you used',
            '"Spot an error? Email me and I will fix it."',
            'Saved as a PDF or posted on a free page',
          ],
        },
      },
      { say: 'Before you share, proof it once more. Read every headline and name aloud, and check that no private detail slipped in. Ask sources if they mind.' },
      { say: 'Tell the people you quoted where to find it. It is a courtesy, and it builds the trust that lets you ask them again next time.' },
      { say: 'Do not offer a source the right to change your story. They can correct a fact, and you will gladly fix it. What the story says is still your call.' },
      {
        check: {
          ask: 'You are about to post your package. Which step still has to happen?',
          replies: [
            'Add each source’s home address for completeness',
            'A last proof for names and headlines, and a check that nothing private slipped in',
            'Delete the source list so people cannot argue with you',
          ],
          right: 1,
          why: 'A last proof catches the typo that survived checking, and privacy matters. Addresses do not belong in a story, and a source list shows you did your work.',
        },
      },
      {
        lab: {
          title: 'Pulling the final proof',
          at: 2,
          intro: 'Come to the hand press. Jun is about to print his package, and Rosalind says nothing leaves the press without a final proof.',
          steps: [
            {
              do: 'Set the headline in type',
              see: 'Jun sets "Library cuts Saturday hours in March" letter by letter, backward in the tray. One letter is upside down. It looks fine until you pull a proof.',
            },
            {
              do: 'Pull the proof and read it',
              ask: 'Why does Rosalind read the proof and not the tray?',
              replies: [
                'The tray is too heavy to read',
                'Errors that hide in the tray show up on the printed page',
                'She prefers paper',
              ],
              right: 1,
              why: 'The printed proof shows exactly what readers will see. Errors you cannot see in the tray, or on a screen you wrote on, show up on the page.',
            },
            {
              do: 'Fix the letter and pull again',
              see: 'Jun turns the letter and pulls a second proof. The headline reads clean. Rosalind initials the corner: "Good to go."',
            },
            {
              do: 'Print the run',
              see: 'The press clatters. Fifty clean copies drop into the tray. Jun’s name is on the byline, and every fact on the page has a tick beside it in his log.',
            },
          ],
          record: 'In your own words: what would a final proof of your own page look like, and who could read it for you?',
          after: 'One last look, with fresh eyes, is the cheapest insurance in the business.',
        },
      },
      {
        say: 'A portfolio is a small set of your best work, with a line on each piece. Jobs in communications, marketing and law value clear, checked writing.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Weak: Helped with news writing',
            'Strong: Reported and wrote 3 local news stories',
            'from 2 interviews and a public meeting',
            'Pattern: strong verb + what you did + a number',
            'Claim only what is true',
          ],
        },
      },
      { say: 'Use a strong verb at the start: reported, wrote, interviewed, researched, published. Give a number or two. Do not claim anything you did not do.' },
      { say: 'Keep a copy of your package and your notes. If someone asks how you made it, you can show the plan, the log and the sources. That is proof.' },
      { say: 'In an interview you will be asked: tell me about a time you met a deadline, or checked your work. This project is your answer, in a minute or less.' },
      {
        say: 'A simple shape for the answer is situation, task, action, result and what you learned. Practice it aloud until it sounds like you.',
        board: {
          title: 'Telling it in a minute',
          lines: [
            'Situation: I wanted to cover my club’s news',
            'Task: three checked stories in two weeks',
            'Action: planned, interviewed, wrote, checked',
            'Result: a one-page package, one error caught',
            'Learned: check names before anything else',
          ],
        },
      },
      { say: 'What comes next? JOUR 201 teaches interviewing and features, 202 law and ethics, 203 editing. JOUR 301 and 302 go digital and investigative.' },
      {
        check: {
          ask: 'Which résumé line is the strongest and honest?',
          replies: [
            'Responsible for helping with various news projects',
            'Reported and wrote 3 local news stories from 2 interviews and a public meeting',
            'Famous student reporter',
          ],
          right: 1,
          why: 'It starts with strong verbs, says what was done and gives numbers a reader can picture. The others are vague or unproven.',
        },
      },
      {
        note: {
          prompt: 'Write your one-minute answer to "Tell me about a time you worked on a deadline." Use situation, task, action, result and what you learned.',
          example: 'I covered my club for two weeks. I planned three stories, interviewed two people and checked every fact. One check caught a wrong name.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your news package. Start with a strong verb, say what you did, and include a number. Use your own project, or the practice one: three stories from two interviews and one public meeting.',
          starter: 'Responsible for helping with some news writing stuff.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: '12 to 35 words', words: [12, 35] },
            { name: 'Begins with a strong verb', uses: '^(Wrote|Reported|Researched|Interviewed|Produced|Published|Covered|Edited|Fact-checked)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No vague words', lacks: '\\b(helped|responsible|assisted|stuff|various)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Reported or Wrote, then say what you made.',
            'Add numbers: how many stories, how many interviews, how many words, or where you published.',
          ],
          solution: 'Reported and wrote three local news stories, about 580 words in all, from two interviews and one public meeting, and published them as a one-page PDF.',
          review: 'The line should open with a strong verb, say clearly what was made, give at least one number and make no claim that was not true. It should be one sentence.',
          after: 'That line tells an employer what you can do. Now go make it true.',
        },
      },
    ],
    recap: [
      'Assemble one clean page: a title and date, three stories with headlines and bylines, a source list and a line on reporting errors.',
      'Do a last proof for names, headlines and privacy before you share, and tell your sources where to find it.',
      'A résumé line uses a strong verb, says what you did and gives a number. Claim only what is true.',
      'Tell the project in a minute: situation, task, action, result, what you learned. JOUR 201 to 302 are what to learn next.',
    ],
    words: [
      { term: 'byline', means: 'the line that names the writer of a story' },
      { term: 'portfolio', means: 'a small collection of your best work, shown to employers or schools' },
      { term: 'proof', means: 'a trial copy printed to check for errors before the final run' },
      { term: 'résumé', means: 'a one-page summary of your work, skills and experience' },
      { term: 'STAR answer', means: 'an interview answer built from situation, task, action and result' },
    ],
    homework: {
      deed: 'Publish your package, write your résumé line and tell it aloud',
      how: '1. Assemble your page with a title, date, three stories, bylines, a source list and an error line. 2. Do a last proof aloud. 3. Save it as a PDF. Post it publicly only if everyone you quoted agrees (a parent, for a minor), and send them the link. 4. Write your résumé line. 5. Record yourself telling the project in one minute and listen back. Keep all of it. 40 minutes.',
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
  {
    ask: 'Notes: the school board met three hours, heard about lunch prices, voted to raise lunch prices 25 cents in September, and thanked a retiring janitor. What leads?',
    replies: [
      'The board thanked a retiring janitor',
      'The board met for three hours',
      'The board voted to raise lunch prices 25 cents starting in September',
      'The board heard a report about lunch prices',
    ],
    right: 2,
    why: 'The so-what test picks the decision that changes what families pay. The meeting’s length, a report and a thank-you do not change anything for readers.',
  },
  {
    ask: 'A neighbor accuses a business of dumping, and you cannot reach the owner by Monday’s deadline. What is the fair way to write it?',
    replies: [
      'Print the charge and write "no comment" next to the owner’s name',
      'Report the charge, say you tried to reach the owner and give the owner a chance to answer',
      'Leave the owner out entirely',
      'Hold the story forever',
    ],
    right: 1,
    why: 'A person accused deserves a real chance to respond. Saying what you tried is honest, and a made-up "no comment" is not.',
  },
  {
    ask: 'Enrollment fell from 800 to 680 students. What is the percent decrease?',
    replies: [
      '15 percent',
      '18 percent',
      '12 percent',
      '120 percent',
    ],
    right: 0,
    why: 'The drop is 120. Divide by the old number, 800, to get 0.15, or 15 percent. Dividing by 680 gives about 18 percent, the common slip.',
  },
  {
    ask: 'Salaries at a firm are $40,000, $45,000, $50,000, $55,000 and $200,000. Which figure best shows the typical salary?',
    replies: [
      'The mean, $78,000',
      'The highest, $200,000',
      'The lowest, $40,000',
      'The median, $50,000',
    ],
    right: 3,
    why: 'The $200,000 pulls the mean far above what most people earn. The median is the middle value and describes the typical pay.',
  },
  {
    ask: 'A poll shows support at 30 percent in May and 36 percent in June. What is the correct way to say it?',
    replies: [
      'Support rose 6 percent',
      'Support rose 6 percentage points',
      'Support rose 36 percent',
      'Support doubled',
    ],
    right: 1,
    why: 'The gap between two percents is in percentage points. The relative rise would be 6 divided by 30, or 20 percent, so "6 percent" is wrong either way.',
  },
  {
    ask: 'You are to cover Thursday’s council meeting. What should you do the day before?',
    replies: [
      'Nothing, since the meeting will tell you what happened',
      'Wait until the meeting and ask whoever is there',
      'Read the agenda packet and staff reports, and mark the two likeliest news items',
      'Call the mayor and ask what will happen',
    ],
    right: 2,
    why: 'The packet is posted ahead and shows what will be decided. Reading it lets you plan sources and questions before you are in the room.',
  },
  {
    ask: 'A reader emails: "The town hid a fee increase." What is your first move?',
    replies: [
      'Publish it and ask the town to respond',
      'Accuse the mayor to see how she reacts',
      'Promise the reader you will keep the source secret',
      'Look for fee schedules and minutes that are already public, then request what is missing',
    ],
    right: 3,
    why: 'A tip is a lead, not a fact. Public records can confirm or end it without harming anyone who may be innocent.',
  },
  {
    ask: 'Police tell you a bridge is closed but not when it reopens. What does your first online post say?',
    replies: [
      'The bridge is closed, police said. They did not say when it will reopen. This story will be updated.',
      'The bridge will probably reopen tonight.',
      'The bridge is closed because of city neglect.',
      'The bridge is closed, a source said, and it may have been a crash.',
    ],
    right: 0,
    why: 'It reports the known fact with a named source, admits what is unknown and promises an update. The others guess, blame or rely on a vague source.',
  },
  {
    ask: 'Your boss wants a release to say a clinic "served thousands," but your record shows 800 visits. What do you write?',
    replies: [
      'Served thousands, because it sounds stronger',
      'Held about 800 visits, with the clinic’s record as the source',
      'Said nothing about numbers at all',
      'Rounded to 1,000 so it is simpler',
    ],
    right: 1,
    why: 'Honest PR uses the number it can support and says where it comes from. Inflating or rounding up is spin, and it costs you a reporter’s trust.',
  },
  {
    ask: 'Your package is drafted and you have two days left. Which plan best protects its accuracy?',
    replies: [
      'Publish at once, then fix any errors people notice',
      'Ask your friends to say it looks good',
      'Match every fact to your notes, get a stranger’s cold read, trim and keep a fix log',
      'Add more quotes to make it longer',
    ],
    right: 2,
    why: 'Checking each fact, testing it with a fresh reader and keeping a log catches errors before readers do. Publishing first or collecting praise does not.',
  },
];
