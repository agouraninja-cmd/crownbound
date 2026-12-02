// ENG 103 — Reading Closely. Professor Elena Marsh, the Quill Room.
// Reading as something you do: preview, question and annotate; summary versus
// analysis; theme; figurative language; and close reading, from noticing to a
// claim. The literature is public domain and quoted exactly: Austen (1813),
// O. Henry (1905), Kate Chopin (1894), Sandburg (1916), Dickinson,
// Shakespeare, Wordsworth and Frost's "The Road Not Taken" (1916). Every
// exercise is a 'write' exercise (the shape is in ./index.js).

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const ENG103 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng103-1',
    title: 'Reading With a Pencil',
    minutes: 13,
    goals: [
      'Preview a reading before you start it',
      'Annotate: mark less, write more, in your own words',
      'Turn headings into questions, and test yourself after',
    ],
    steps: [
      {
        say: "Welcome to the Quill Room. I'm Professor Marsh, and this is Reading Closely. Bring a pencil — you'll want one in your hand all term.",
        board: {
          title: 'ENG 103 · Lesson 1: Reading With a Pencil',
          lines: [
            'Reading is something you DO, not something that happens to you',
            'Preview → question → read → recall → review',
            'Annotate: write, do not just highlight',
            'Test yourself after',
          ],
        },
      },
      { say: "Here's a feeling you know: you read ten pages, turn the last one, and can't remember a thing. Your eyes moved. Your mind left." },
      { say: "That isn't a character flaw. It's passive reading, and almost everyone does it. Today we fix it with a method and a pencil." },
      {
        say: 'The method has an odd name: SQ3R.',
        board: {
          title: 'SQ3R: a study method since 1946',
          lines: [
            'SURVEY: preview the whole thing first',
            'QUESTION: turn the headings into questions',
            'READ: read to answer them',
            'RECITE: say the answers without looking',
            'REVIEW: come back later and test yourself',
          ],
        },
      },
      { say: "A psychologist named Francis Robinson taught it in 1946. It's still taught today, and for good reason: every step makes you do something." },
      { say: 'Survey first. Before reading a word, look at the title, the headings, the first and last paragraphs, anything in bold.' },
      { say: 'It takes two minutes. Now your brain has a map, so every paragraph has a place to land.' },
      { say: "Then question. Turn each heading into a question. 'The Causes of Inflation' becomes 'What causes inflation?'" },
      { say: "Now you aren't just reading. You're hunting for an answer. If your mind likes to wander, a hunt gives it a job." },
      {
        check: {
          ask: "Your chapter heading is 'How Interest Rates Affect Home Prices.' What's your question?",
          replies: [
            'How do interest rates affect home prices?',
            'What page is this on?',
            'Is this going to be on the test?',
            'Why is this chapter so long?',
          ],
          right: 0,
          why: "Turn the heading into the question it promises to answer. Then read to find that answer — and you'll remember it.",
        },
      },
      {
        say: 'Now the pencil. Annotating means talking back to the text.',
        board: {
          title: 'How to annotate',
          lines: [
            'Underline little: a key sentence, not a whole page',
            'In the margin, write the point in your own words',
            '? where you are confused · ! where you are surprised',
            '* for what matters most · → to connect two ideas',
          ],
        },
      },
      { say: "The margin notes matter most. Writing a point in your own words forces you to understand it. Highlighting doesn't." },
      { say: 'Researchers who compared study methods rated highlighting low and testing yourself high. Highlighting feels busy. It teaches little.' },
      {
        say: 'Watch me annotate one famous sentence.',
        board: {
          title: 'Annotating Austen',
          lines: [
            '"It is a truth universally acknowledged, that a single man in',
            'possession of a good fortune, must be in want of a wife."',
            '— Jane Austen, Pride and Prejudice (1813)',
            'Margin: "universally"? Says who?  /  Who is really in want?',
          ],
        },
      },
      { say: "My margin says: 'universally'? Says who? And who is really in want here — the rich man, or the families hoping he'll marry their daughters?" },
      { say: "That question is the key to the novel's joke. The narrator says one thing and means another. You find that with a pencil, not a highlighter." },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Headings into Questions',
          prompt: 'Here are three headings from a real estate textbook chapter. Turn each into the question it promises to answer.\n\nOne question per line, each starting with a question word (what, how, why...) and ending with a question mark.',
          starter: `Cap Rates and Value
How Interest Rates Move Prices
Reading a Rent Roll`,
          tests: [
            { name: 'three questions, each with a question mark', count: '\\?', min: 3 },
            { name: 'each line starts with a question word', count: '^\\s*([-*•]|\\d+[.)])?\\s*(what|how|why|when|which|who|where|does|do|is|are|can)\\b', min: 3, flags: 'im' },
            { name: 'one about cap rates', uses: 'cap rates?', flags: 'i' },
            { name: 'one about interest rates', uses: 'interest rates?', flags: 'i' },
            { name: 'one about the rent roll', uses: 'rent roll', flags: 'i' },
          ],
          hints: [
            'Ask what each heading promises to teach you. "Cap Rates and Value" → "How do cap rates affect value?"',
            'Start each line with a question word — what, how, why — and end it with a question mark.',
            'For the last: "What is a rent roll, and how do I read one?"',
          ],
          solution: `How does a cap rate relate to a property's value?
How do interest rates move property prices?
What is a rent roll, and how do I read one?`,
          review: 'A strong answer turns each heading into a real question the chapter should answer — what, how or why, rather than a bare yes-or-no — so the reader has something specific to hunt for while reading.',
          after: 'Now you have three things to hunt for. That chapter will stick far better than one you simply read through.',
        },
      },
      {
        say: 'After reading come the two steps most people skip: recall, and review.',
        board: {
          title: 'After you read',
          lines: [
            'Close the book. Say or write the main points',
            'Check what you missed — that is what to reread',
            'Review tomorrow, and again in a few days',
            'Short and spaced beats long and crammed',
          ],
        },
      },
      { say: 'Recall is the step that works. Close the book: what did it say? The gaps show you exactly what to reread.' },
      { say: 'And spread it out. Ten minutes on three days beats thirty minutes the night before. Researchers call it spaced practice.' },
      {
        check: {
          ask: "You read a chapter last night. What's the best way to remember it for Friday's quiz?",
          replies: [
            'Close the book, write what you remember, then check',
            'Highlight it again in a second color',
            'Reread the whole chapter Thursday night',
            'Sleep with the book under your pillow',
          ],
          right: 0,
          why: 'Testing yourself — pulling it out of memory — is what makes it stick. Rereading feels easier, which is exactly why it teaches less.',
        },
      },
      {
        note: {
          prompt: "Pick a class you're taking. In your own words: how will you read its next chapter, step by step?",
          example: 'Two-minute preview of the headings. Each heading as a question. Read with a pencil, notes in my own words. Then close it and write what I remember.',
        },
      },
      {
        explain: {
          ask: 'Explain to a classmate why writing margin notes beats highlighting.',
          look: ['own words', 'understand', 'highlight', 'remember', 'think'],
          model: "Highlighting just marks words — it feels busy, but you don't have to understand anything. Writing the point in your own words forces you to think it through, and that's what you remember.",
        },
      },
      { say: "Lovely. Next time: the difference between saying what a text says and saying what it means. Summary, and analysis." },
    ],
    recap: [
      'Reading is active: preview, question, read, recall, review (SQ3R).',
      'Turn headings into questions, then read to answer them.',
      'Annotate: underline little, write the point in your own words.',
      'Test yourself after, and spread your review over days.',
    ],
    words: [
      { term: 'annotate', means: 'To write notes on a text as you read: questions, reactions, the point in your own words.' },
      { term: 'SQ3R', means: 'A study method: Survey, Question, Read, Recite, Review.' },
      { term: 'recall', means: 'Pulling what you read out of memory without looking — the step that makes it stick.' },
      { term: 'spaced practice', means: 'Studying in short sessions spread over days instead of one long cram.' },
      { term: 'cap rate', means: "Capitalization rate: a property's yearly net operating income divided by its price or value." },
      { term: 'rent roll', means: "A list of a building's units with each tenant, rent and lease dates." },
    ],
    homework: {
      deed: 'Preview, question and annotate one chapter for a class',
      how: [
        '1. Pick the next reading for one of your classes.',
        '2. Survey it for two minutes: title, headings, bold words, first and last paragraphs.',
        '3. Write each heading as a question.',
        '4. Read with a pencil: underline little, write the point in the margin in your own words.',
        '5. Close the book. Write down what you remember, then check what you missed.',
        '6. Tomorrow, test yourself again for five minutes.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng103-2',
    title: 'Summary Is Not Analysis',
    minutes: 14,
    goals: [
      'Write a short, neutral summary in your own words',
      'Tell summary (what it says) from analysis (how and why)',
      'Use signal verbs and the present tense when writing about a text',
    ],
    steps: [
      {
        say: "Welcome back. Today, the most common comment on college papers: 'Too much summary, not enough analysis.' Let's make sure you never get it.",
        board: {
          title: 'Lesson 2: Summary Is Not Analysis',
          lines: [
            'SUMMARY: what the text says',
            'ANALYSIS: how it works, and what it means',
            'Summary is short and neutral',
            'Analysis makes a claim someone could argue with',
          ],
        },
      },
      { say: 'Both are useful. A summary proves you understood. Analysis proves you thought. College grades mostly reward the second.' },
      { say: "Our text today is 'The Gift of the Magi,' a short story by O. Henry from 1905. Let me tell you what happens." },
      {
        say: "Della and Jim are young, married and nearly broke. It's Christmas Eve.",
        board: {
          title: '"The Gift of the Magi" (1905)',
          lines: [
            'Della and Jim are young, married and poor',
            'Della sells her long hair to buy Jim a chain for his watch',
            'Jim sells his watch to buy Della combs for her hair',
            'Each gift is now useless — and each shows great love',
          ],
        },
      },
      { say: "It opens: 'One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies.' You feel how tight things are at once." },
      {
        say: 'A summary tells what happens — in your own words, shorter, and without your opinion.',
        board: {
          title: 'A good summary',
          lines: [
            'Names the title and the author',
            'Gives the main idea and the key events or points',
            'In your own words, in the present tense',
            'Neutral: no "I think", no judging',
            'Short: a few sentences for a short story',
          ],
        },
      },
      { say: 'Notice: present tense. When you write about literature, the story is always happening. Della sells her hair. Not sold.' },
      { say: "And 'your own words' means your own sentences too. Swapping a few synonyms into the author's sentence is still too close to copying." },
      {
        say: 'And choose your verbs with care.',
        board: {
          title: 'Signal verbs',
          lines: [
            'argues · claims · explains · shows',
            'suggests · describes · reveals · admits',
            'The author argues... · The story shows...',
            '"Says" works — these say more',
          ],
        },
      },
      { say: "Signal verbs tell the reader what a writer is doing. 'Argues' is not 'describes'. Pick the one that's true." },
      {
        check: {
          ask: 'Which sentence is summary, not analysis?',
          replies: [
            'Della sells her hair to buy Jim a chain for his watch.',
            'The twist suggests love is measured by sacrifice, not by the gift.',
            'The irony makes the poor couple the richest people in the story.',
            'The pennies in the first line show how carefully Della counts.',
          ],
          right: 0,
          why: 'It only tells what happens. The others make a claim about meaning or method — that is analysis, because someone could argue with it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Summarize the Story',
          prompt: "Summarize 'The Gift of the Magi' in two to four sentences, using the story on the board.\n\nName the title, use Della's and Jim's names, write in the present tense (sells, not sold), and keep your opinion out of it.",
          starter: '',
          tests: [
            { name: 'two to four sentences (five at most, if you name O. Henry)', sentences: [2, 5] },
            { name: 'names the story', uses: 'Gift of the Magi', flags: 'i' },
            { name: 'names Della and Jim', uses: 'Della[^]*Jim|Jim[^]*Della' },
            { name: 'neutral: no "I think", "I feel" or "in my opinion"', lacks: '\\bI (think|feel|believe|liked?|loved?)\\b|in my opinion', flags: 'i' },
            { name: 'present tense: sells, not sold', lacks: '\\bsold\\b', flags: 'i' },
            { name: 'short: 30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'Start with who and what: "In \'The Gift of the Magi,\' Della and Jim are a young couple with almost no money."',
            'Then the key events, in the present tense: Della sells her hair; Jim sells his watch.',
            'End with the outcome, not your opinion: each gift is useless, but each shows their love.',
          ],
          solution: 'In "The Gift of the Magi," Della and Jim are a young couple with almost no money. For Christmas, Della sells her long hair to buy Jim a chain for his watch, while Jim sells his watch to buy her combs for her hair. Each gift is now useless, but each shows how much they love each other.',
          review: 'A strong summary names the story, gives the situation (a poor young couple), the two key events (Della sells her hair for a watch chain; Jim sells his watch for combs) and the outcome, in the present tense and in neutral words — no opinion and no analysis yet.',
          after: 'Short, neutral, complete. That is the sentence or two you put before your real argument in a literature paper.',
        },
      },
      {
        say: 'Now analysis. Summary asks what. Analysis asks how, and why.',
        board: {
          title: 'From summary to analysis',
          lines: [
            'WHAT happens? → summary',
            'HOW does the writer make it work? → analysis',
            'WHY does it matter? What does it mean? → analysis',
            'Analysis makes a claim, then proves it from the text',
          ],
        },
      },
      { say: 'The twist is situational irony: the opposite of what we expect happens. Each gift cancels the other one out.' },
      { say: "Yet at the end, the narrator calls the two of them the wisest of all who give gifts. Wisest? They've just wasted everything." },
      { say: "Why wisest? Maybe because each gave up the thing they valued most. The objects failed. The love didn't." },
      { say: "That's a claim. Someone could argue with it — perhaps it's a story about foolishness. Being arguable is what makes it analysis." },
      {
        check: {
          ask: 'Your paper retells the plot for two pages. What comment will you probably get?',
          replies: [
            'Too much summary — what does it mean?',
            'Great analysis!',
            'Too short.',
            'Needs more plot.',
          ],
          right: 0,
          why: 'Retelling shows you read it. Your professor already knows the plot. They want to know what you think it means — and why.',
        },
      },
      { say: 'A rule of thumb: in an analysis paper, summarize only what the reader needs to follow your claim. A sentence or two, then think.' },
      { say: 'Outside class, summary is gold on its own: a meeting recap, a client update, the top of a report. Short, neutral, accurate.' },
      {
        code: {
          kind: 'write',
          title: 'Now Analyze',
          prompt: "Now go beyond the plot. In two to four sentences, make a claim about what the story's twist means.\n\nName the irony, and use a verb like 'suggests', 'shows' or 'reveals' to say what it does.",
          starter: 'Della sells her hair and Jim sells his watch.',
          tests: [
            { name: 'names the irony', uses: '\\biron(y|ic|ically)\\b', flags: 'i' },
            { name: 'says what it does: suggests, shows, reveals, means', uses: '\\b(suggests?|shows?|reveals?|means|implies)\\b', flags: 'i' },
            { name: 'two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'Name it: the twist is situational irony — the opposite of what we expect happens.',
            'Then ask what it means: "The irony suggests that..." What mattered more than the gifts?',
            'Try: "The irony suggests that the gifts never mattered. What Della and Jim really gave was the thing each valued most."',
          ],
          solution: "The story's twist is situational irony: each gift cancels the other. Yet the irony suggests that the objects never mattered. What Della and Jim really gave was the thing each valued most, which is why the narrator calls them the wisest of all.",
          review: 'A strong analysis names the situational irony (each gift cancels the other), then makes an arguable claim about its meaning — for example, that the sacrifice, not the object, is the real gift — and ties it to the text, such as the narrator calling them the wisest givers.',
          after: 'That is analysis: a claim someone could argue with, drawn from the text. Your professors live for sentences like that.',
        },
      },
      {
        note: {
          prompt: "In your own words: the difference between summary and analysis, with one example of each from today's story.",
          example: 'Summary: Della sells her hair to buy Jim a chain. Analysis: the irony suggests that what the gifts cost matters more than the gifts themselves.',
        },
      },
      {
        explain: {
          ask: 'Explain to a classmate how to tell summary from analysis in their own paper.',
          look: ['what', 'how', 'why', 'claim', 'disagree'],
          model: 'Summary says what happens; analysis says how it works and why it matters. A quick test: could someone disagree with the sentence? If not, it is summary. Analysis makes a claim and proves it from the text.',
        },
      },
      { say: "Lovely. That test — could someone disagree? — will save you on every literature paper. Next time: theme." },
    ],
    recap: [
      'Summary says what a text says: short, neutral, in your own words.',
      'Analysis says how it works and why it matters — a claim you can argue.',
      'Write about literature in the present tense, with true signal verbs.',
      'Test a sentence: could someone disagree? If not, it is summary.',
    ],
    words: [
      { term: 'summary', means: "A short, neutral restatement of a text's main points, in your own words." },
      { term: 'analysis', means: 'Explaining how a text works and what it means, as an arguable claim backed by evidence.' },
      { term: 'signal verb', means: 'A verb that says what a writer is doing: argues, shows, suggests, admits.' },
      { term: 'literary present', means: 'Writing about literature in the present tense: Della sells her hair.' },
      { term: 'situational irony', means: 'When the opposite of what we expect happens.' },
    ],
    homework: {
      deed: 'Summarize one reading in 3 sentences, then analyze it in 1',
      how: [
        '1. Pick a reading from one of your classes, or a news article.',
        '2. Write a three-sentence summary: title and author, main idea, key points. Neutral, in your own words.',
        '3. Write one sentence of analysis: how it works or why it matters — a claim someone could argue with.',
        '4. Test both: could anyone disagree with your summary? They should not. With your analysis? They should be able to.',
      ].join('\n'),
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng103-3',
    title: 'Theme: What a Story Says',
    minutes: 14,
    goals: [
      'Tell a topic from a theme',
      "Find a theme in a story's conflict, changes, images and ending",
      'Write a theme as a full sentence about people, not a command',
    ],
    steps: [
      {
        say: 'Welcome back. Today: theme — the question every literature class asks. What is this story really about?',
        board: {
          title: 'Lesson 3: Theme',
          lines: [
            'A TOPIC is a word: love, freedom, money',
            'A THEME is a statement: what the story says about it',
            'Not a command: not "Don\'t lie"',
            'Found in the conflict, the change, the images, the ending',
          ],
        },
      },
      { say: "First, the mix-up. 'Freedom' is not a theme. It's a topic. A theme is what the story says ABOUT freedom." },
      {
        say: 'Here is the difference.',
        board: {
          title: 'Topic vs. theme',
          lines: [
            'TOPIC: freedom',
            'THEME: People can long for freedom even inside a kind life.',
            'TOPIC: money',
            'THEME: Sacrifice, not price, gives a gift its worth.',
          ],
        },
      },
      { say: "A theme is a full sentence about people in general, not just these characters. And it isn't a fortune-cookie moral." },
      { say: "Our story: Kate Chopin's 'The Story of an Hour,' from 1894. It's two pages long, and free to read online." },
      {
        say: 'Here is what happens.',
        board: {
          title: '"The Story of an Hour" (1894)',
          lines: [
            'Louise Mallard has heart trouble',
            'She is told, gently: her husband died in a railroad accident',
            'She weeps, then sits alone by an open window',
            'Slowly a feeling rises: she is free',
            'Then her husband walks in, alive. She dies.',
          ],
        },
      },
      { say: "Alone in her room she whispers it: 'free, free, free!' Her husband was kind to her. Yet she feels a life opening up that is her own." },
      { say: "Then the door opens. Her husband was nowhere near the accident. At the sight of him, she dies. The doctors call it 'joy that kills.'" },
      { say: 'The doctors think she died of happiness at seeing him. We know better. That gap between what they think and what we know is irony.' },
      {
        say: 'How do you find a theme? Look in five places.',
        board: {
          title: 'Where themes hide',
          lines: [
            'The CONFLICT: what does she want, and what stands in the way?',
            'The CHANGE: who is different at the end, and how?',
            'The TITLE: why "an hour"?',
            'The ENDING: what does the last line make you see?',
            'The REPEATS: images or words that come back',
          ],
        },
      },
      { say: 'Try the change. Louise goes from grief, to fear, to a joy she cannot help. In one hour she becomes someone who wants her own life.' },
      { say: 'Try the repeats. The open window, the spring air, blue sky breaking through clouds. All of it says: something opening up.' },
      { say: 'And the title. Why an hour? Perhaps because a whole life of freedom fits inside it — and then is taken back.' },
      {
        check: {
          ask: 'Which of these is a theme?',
          replies: [
            'Freedom',
            'Never give up on your dreams.',
            'Grief can hide feelings a person is afraid to admit.',
            'Louise Mallard hears her husband has died.',
          ],
          right: 2,
          why: "It's a full statement about people. 'Freedom' is a topic, 'never give up' is a command, and the last is just plot.",
        },
      },
      { say: 'A story can hold more than one theme. Good readers argue about which matters most. Your job is to argue yours, with evidence.' },
      { pause: PAUSE },
      {
        say: 'How to write a theme statement.',
        board: {
          title: 'Writing a theme statement',
          lines: [
            'A full sentence, about people in general',
            'No character names: say "a person", "people", "we"',
            'Not a command, not a cliché',
            'Specific enough to argue: what does the story SAY?',
          ],
        },
      },
      { say: "'Freedom is good' is technically a theme. It's just flat. 'Even a kind marriage can feel like a cage' actually says something." },
      {
        check: {
          ask: "Why is 'Always be honest with your spouse' a weak theme statement for this story?",
          replies: [
            "It's a command, not a statement of what the story shows",
            'It is too long',
            'It names a character',
            'Stories never have themes about marriage',
          ],
          right: 0,
          why: 'A theme states an insight; it does not give orders. Turn it into a statement: what does the story SHOW about honesty, or marriage?',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'From Topic to Theme',
          prompt: "Write a theme statement for 'The Story of an Hour' in one or two sentences.\n\nMake it about people in general — no character names — and make it a statement, not a command like 'Don't...' or 'Always...'.",
          starter: 'Freedom.',
          tests: [
            { name: 'a full statement: 5 to 40 words', words: [5, 40] },
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'about people in general: no character names', lacks: '\\b(Louise|Mallard|Brently|Josephine|Richards)\\b', flags: 'i' },
            { name: 'a statement, not a command', lacks: "^\\s*(don['’]?t|do not|never|always|you should)\\b", flags: 'i' },
          ],
          hints: [
            'Start from a topic: freedom, marriage or grief. Then ask: what does the story SAY about it?',
            'Use "people" or "a person", not Louise: "A person can grieve someone and still..."',
            'Try: "Even a kind marriage can feel like a cage when one person\'s life is bent to another\'s will."',
          ],
          solution: "Even a kind marriage can feel like a cage when one person's life is bent to another's will. Sometimes freedom arrives as a feeling we are afraid to admit.",
          review: "A strong theme statement is a complete, arguable sentence about people in general — not a single word, not a command, not a plot summary — and it fits the story's evidence: Louise's change from grief to a secret sense of freedom, and its loss.",
          after: 'That is a theme you could build a whole paper on. Now go and find the lines in the story that prove it.',
        },
      },
      { say: "Themes aren't only for stories. A business case, a speech, a pitch — each has one big idea underneath. Learn to name it." },
      { say: 'When you can say in one sentence what something is really about, you understand it. And you can explain it to anyone.' },
      {
        note: {
          prompt: 'Think of a movie or book you love. Write its topic in one word, then its theme as a full sentence.',
          example: 'Topic: ambition. Theme: Chasing success alone can cost you the people who made it worth chasing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend the difference between a topic and a theme, using any story you know.',
          look: ['topic', 'word', 'sentence', 'says', 'people'],
          model: "A topic is a single word, like freedom. A theme is a full sentence about what the story says about that topic, true of people in general — like 'Even a kind marriage can feel like a cage.'",
        },
      },
      { say: "Lovely. Read the story tonight — it's short. Next time: figurative language, where a writer says more than the words do." },
    ],
    recap: [
      'A topic is a word; a theme is a statement about it.',
      'A theme is about people in general — not a command, not plot.',
      'Find it in the conflict, the change, the title, the ending and the repeats.',
      'A story can hold several themes; argue for yours with evidence.',
    ],
    words: [
      { term: 'theme', means: 'What a work suggests about life or people, stated as a full sentence.' },
      { term: 'topic', means: 'The subject a work is about, often one word: love, money, freedom.' },
      { term: 'conflict', means: 'What a character wants, and what stands in the way.' },
      { term: 'dramatic irony', means: 'When the reader knows something the characters do not.' },
      { term: 'theme statement', means: 'A one-sentence claim about what a work says, with no character names.' },
    ],
    homework: {
      deed: 'Read "The Story of an Hour" and write its theme in a sentence',
      how: [
        "1. Find Kate Chopin's \"The Story of an Hour\" (1894). It is free online — search its title and her name. It takes about ten minutes.",
        '2. Read it with a pencil: mark the window, the sky, and the word "free".',
        '3. Answer: what does she want? What changes? Why "an hour"?',
        '4. Write a theme statement: one full sentence about people, with no character names.',
        '5. Underline one line in the story that proves it.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng103-4',
    title: 'Figurative Language',
    minutes: 15,
    goals: [
      'Name the common figures: simile, metaphor, personification, hyperbole, symbol',
      'Say what a figure does, not just what it is',
      'Write a fresh comparison of your own',
    ],
    steps: [
      {
        say: 'Welcome back. Today: figurative language, when words mean more than they say. Poets use it. So do ads, pitches and your group chat.',
        board: {
          title: 'Lesson 4: Figurative Language',
          lines: [
            'Figurative: not literally true, but true in another way',
            'Simile · metaphor · personification · hyperbole · symbol',
            'Naming it is step one',
            'Saying what it DOES is the point',
          ],
        },
      },
      { say: 'Literal language means exactly what it says. Figurative language bends the words to show something truer.' },
      {
        say: 'The two you will meet most.',
        board: {
          title: 'Simile and metaphor',
          lines: [
            'SIMILE: a comparison using like or as',
            '  "I wandered lonely as a cloud" — Wordsworth',
            'METAPHOR: says one thing IS another',
            '  "It is the east, and Juliet is the sun." — Shakespeare',
          ],
        },
      },
      { say: "Romeo doesn't think Juliet is a ball of burning gas. He means she's the center of his world — bright, warm, the start of his day." },
      { say: "A simile admits it's comparing: like, as. A metaphor skips the warning. That's often why a metaphor hits harder." },
      {
        say: 'Here is a whole poem built on one comparison.',
        board: {
          title: '"Fog" — Carl Sandburg (1916)',
          lines: [
            'The fog comes',
            'on little cat feet.',
            'It sits looking / over harbor and city',
            'on silent haunches / and then moves on.',
          ],
        },
      },
      { say: "No 'like' anywhere, yet the fog becomes a cat. Quiet, slow, watching, then gone. One metaphor carried through a whole poem." },
      {
        check: {
          ask: "'The fog comes on little cat feet' is...",
          replies: [
            'A metaphor: it treats the fog as a cat, without like or as',
            'A simile, because it compares two things',
            'Literal: fog has feet',
            'Hyperbole: a huge exaggeration',
          ],
          right: 0,
          why: 'There is no like or as — the fog simply has cat feet. A comparison without the warning word is a metaphor.',
        },
      },
      {
        say: 'Three more you should know.',
        board: {
          title: 'Three more',
          lines: [
            'PERSONIFICATION: human traits for a thing or an idea',
            '  "Because I could not stop for Death — / He kindly stopped for me"',
            'HYPERBOLE: exaggeration on purpose: "I\'ve told you a million times"',
            'SYMBOL: an object that stands for an idea: a ring, a flag',
          ],
        },
      },
      { say: 'Emily Dickinson makes Death a polite gentleman with a carriage. The scariest thing in life turns... courteous. Unsettling, on purpose.' },
      { say: 'A symbol is an object carrying an idea. A wedding ring is a piece of metal. It also means a promise. Writers load objects that way.' },
      { say: "In last lesson's story, many readers take the open window as a symbol: a life opening up beyond the house." },
      {
        say: 'Now the part that earns grades.',
        board: {
          title: 'Name it, then say what it does',
          lines: [
            'WEAK: "Sandburg uses a metaphor."',
            'STRONG: "By turning fog into a cat, Sandburg makes it',
            'silent, patient and alive — something that watches us."',
            'Ask: what does the comparison make us see or feel?',
          ],
        },
      },
      { say: 'Naming the device is like saying a building has a roof. True. So what? Say what the comparison does to the reader.' },
      {
        check: {
          ask: 'Which is the strongest sentence of analysis?',
          replies: [
            'Shakespeare uses a metaphor.',
            'There is a metaphor in this line.',
            "Calling Juliet the sun makes her the center Romeo's whole world turns on.",
            'Juliet is compared to something.',
          ],
          right: 2,
          why: 'It says what the metaphor does — makes her the center of his world. The others only point at the device and stop.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Name It, Then Say What It Does',
          prompt: "Read Sandburg's 'Fog' on the board. In two to four sentences: name the figure of speech, say what the fog is compared to, and say what the comparison makes us see or feel.",
          starter: '',
          tests: [
            { name: 'names the figure: a metaphor', uses: '\\bmetaphor', flags: 'i' },
            { name: 'says what the fog is compared to: a cat', uses: '\\bcats?\\b', flags: 'i' },
            { name: 'says what it does: makes, shows, suggests, feel', uses: '\\b(makes?|shows?|suggests?|feels?|gives?|turns?)\\b', flags: 'i' },
            { name: 'two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'There is no "like" or "as" in the poem. What kind of comparison is that?',
            'What does the fog do that a cat does? It comes on soft feet, it sits and looks, it moves on.',
            'End with what it makes you feel: "The comparison makes the fog feel..."',
          ],
          solution: 'Sandburg uses a metaphor: the fog is a cat. It comes on silent feet, sits watching the harbor, and leaves when it likes. The comparison makes the fog feel quiet, patient and alive, as if the city were being watched.',
          review: "A strong answer correctly names the figure as a metaphor (not a simile, since there is no like or as), identifies the cat, points to the cat-like details in the poem (little feet, sitting on its haunches, moving on), and says what the comparison makes the reader see or feel about the fog.",
          after: 'Named, explained, felt. That is how a literature paper turns one image into a paragraph.',
        },
      },
      { say: "Figurative language isn't only for poems. Business runs on metaphors: a sales pipeline, a cash runway, a bridge loan." },
      { say: "Some are so common they've died. Nobody sees the pipe in 'pipeline' anymore. Those are called dead metaphors." },
      { say: "Here's the useful part. A fresh comparison makes a pitch memorable. A tired one — 'a game changer' — makes eyes glaze." },
      { say: "But in a listing or a contract, take care. 'Sun-drenched' is figurative. 'South-facing windows' is a fact. Buyers trust facts." },
      {
        code: {
          kind: 'write',
          title: 'Your Own Comparison',
          prompt: "Describe a place you know — your room, a café, a street, a building — in two or three sentences.\n\nUse one simile (with 'like' or 'as') and at least one concrete detail: a sound, a smell, a light. Avoid tired phrases like 'hidden gem', 'game changer' and 'nice'.",
          starter: 'The café is a hidden gem. It is very nice.',
          tests: [
            { name: "one simile, with 'like' or 'as'", uses: '\\blike\\b|\\bas\\s+\\w+\\s+as\\b|\\bas\\s+(a|an|the)\\b', flags: 'i' },
            { name: "no tired phrases: hidden gem, game changer, nice", lacks: 'hidden gem|game[- ]changer|\\bnice\\b', flags: 'i' },
            { name: 'two or three sentences', sentences: [2, 3] },
            { name: 'enough detail: 20 to 70 words', words: [20, 70] },
          ],
          hints: [
            'Pick one real place and one true detail: a sound, a smell, a light.',
            'Build a simile from it: "The café hums like a beehive by nine."',
            'Cut "nice" and "hidden gem" — show what makes it good instead.',
          ],
          solution: 'The corner café hums like a beehive by nine, every table claimed by laptops and paper cups. Its front window catches the morning sun, and the smell of burnt sugar drifts out to the sidewalk.',
          review: 'A strong answer describes a real place with at least one fresh, fitting simile and concrete sensory details (a sound, a smell, a light) instead of vague praise or tired phrases. The comparison should make the reader see or feel the place, not just decorate it.',
          after: 'Now a reader can stand in that place. That is what a good comparison does — in a poem, or in a listing.',
        },
      },
      {
        note: {
          prompt: 'Find one figure of speech this week — a song, an ad, a speech. Write it down, name it, and say what it does.',
          example: "'A heart of gold' — a metaphor. It makes kindness sound rare and precious, like treasure.",
        },
      },
      {
        explain: {
          ask: 'Explain to a friend the difference between a simile and a metaphor, and why a metaphor can hit harder.',
          look: ['like', 'as', 'is', 'compar', 'direct'],
          model: "A simile compares with like or as — 'lonely as a cloud.' A metaphor says one thing is another — 'Juliet is the sun.' Without the warning word, a metaphor feels more direct, so it often hits harder.",
        },
      },
      { say: 'Lovely. Next time, our last lesson: putting it together. We close-read a whole poem and turn what we notice into a claim.' },
    ],
    recap: [
      'A simile compares with like or as; a metaphor says one thing is another.',
      'Personification gives human traits to things; hyperbole exaggerates on purpose.',
      'A symbol is an object that carries an idea.',
      'Name the figure, then say what it makes the reader see or feel.',
    ],
    words: [
      { term: 'figurative language', means: 'Words used beyond their literal meaning to show something more vividly.' },
      { term: 'simile', means: 'A comparison using like or as: "lonely as a cloud".' },
      { term: 'metaphor', means: 'A comparison that says one thing is another: "Juliet is the sun".' },
      { term: 'personification', means: 'Giving human traits to an object, an animal or an idea.' },
      { term: 'hyperbole', means: 'Deliberate exaggeration: "I\'ve told you a million times".' },
      { term: 'symbol', means: 'An object that stands for an idea, like a ring for a promise.' },
      { term: 'dead metaphor', means: 'A metaphor so common nobody notices it anymore: a pipeline of deals.' },
    ],
    homework: {
      deed: 'Find 3 figures of speech this week and say what each one does',
      how: [
        '1. Listen and read for them: a song, an ad, a speech, a poem, a pitch.',
        '2. Write down three you find, word for word.',
        '3. Name each: simile, metaphor, personification, hyperbole or symbol.',
        '4. For each, write one sentence on what it makes you see or feel.',
        '5. Bonus: write one fresh simile of your own about a place you know.',
      ].join('\n'),
      link: 'https://www.poetryfoundation.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng103-5',
    title: 'Close Reading: Notice, Then Claim',
    minutes: 15,
    goals: [
      'Close-read a short poem: notice words, patterns and turns',
      'Turn what you notice into an arguable claim',
      'Write a paragraph that quotes the text and explains it',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of Reading Closely. Today we put it all together on one famous poem — one most people misread.',
        board: {
          title: 'Lesson 5: Close Reading',
          lines: [
            'NOTICE: words, details, what repeats',
            'PATTERN: what connects them?',
            'QUESTION: what is odd or surprising?',
            'CLAIM: what does it all mean?',
            'Then prove it with short quotes',
          ],
        },
      },
      { say: "Close reading means reading slowly enough to notice what most readers skate past — and then asking why it's there." },
      { say: "Our poem: Robert Frost's 'The Road Not Taken,' from 1916. You may have seen its ending on a poster." },
      {
        say: 'Here is the famous ending.',
        board: {
          title: 'The famous ending',
          lines: [
            '"Two roads diverged in a wood, and I—',
            'I took the one less traveled by,',
            'And that has made all the difference."',
            '— Robert Frost, "The Road Not Taken" (1916)',
          ],
        },
      },
      { say: "Most people read it as: be bold, take the unusual path. It's on graduation cards. But now read the middle of the poem." },
      {
        say: 'Now the middle, where the speaker weighs the two roads.',
        board: {
          title: 'The middle of the poem',
          lines: [
            '"Then took the other, as just as fair, ..."',
            '"Though as for that the passing there',
            'Had worn them really about the same,"',
            '"And both that morning equally lay',
            'In leaves no step had trodden black."',
          ],
        },
      },
      { say: "Notice: just as fair. Really about the same. Equally. Three times, Frost tells us the roads were alike. No poster mentions that." },
      { say: "That was step one: notice. Step two: find the pattern. The roads were the same — yet the ending claims one was 'less traveled'." },
      {
        check: {
          ask: 'What do the middle lines tell us about the two roads?',
          replies: [
            'They were worn about the same',
            'One was clearly less traveled',
            'One led to a city',
            'One was dangerous',
          ],
          right: 0,
          why: "'Really about the same,' 'equally lay.' The poem itself says the roads were alike. Hold on to that — it changes everything.",
        },
      },
      { say: 'Step three: question. If the roads were alike, why will the speaker say he took the one less traveled?' },
      {
        say: 'Look at the line just before the ending.',
        board: {
          title: 'Look at the tense',
          lines: [
            '"I shall be telling this with a sigh',
            'Somewhere ages and ages hence:"',
            'The ending is a story he WILL tell, years from now',
            'He is imagining how he will explain his choice',
          ],
        },
      },
      { say: "Here's the key. The famous ending is in the future: 'I shall be telling this.' It's the story he expects to tell, years later." },
      { say: "So, step four, a claim: the poem isn't about bold choices. It's about how we give our choices meaning after we make them." },
      { say: "That's arguable — some readers disagree, and that's fine. But now you can prove your reading with the poem's own words." },
      { say: "And notice 'with a sigh'. A happy sigh, or a sad one? Frost doesn't say. Close readers notice what is left open, too." },
      { pause: PAUSE },
      {
        say: 'Now, turning what you noticed into a paragraph.',
        board: {
          title: 'A close-reading paragraph',
          lines: [
            'CLAIM: what you think the passage means',
            'QUOTE: the exact words, in quotation marks',
            'EXPLAIN: how those words prove the claim',
            'Quote short: a phrase is often enough',
          ],
        },
      },
      { say: "Quote short. You don't need the whole stanza. 'Really about the same' is four words, and it carries your whole argument." },
      {
        check: {
          ask: 'Which sentence uses a quote best?',
          replies: [
            'The roads were "really about the same," so "less traveled" is a story told later.',
            'Frost wrote a poem with a quote in it.',
            '"Two roads diverged in a yellow wood." This is the first line.',
            'The poem is about roads and choices.',
          ],
          right: 0,
          why: 'It weaves a short quote into a claim and explains what it proves. The others drop a quote and walk away, or never quote at all.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'A Close-Reading Paragraph',
          prompt: "Write a paragraph of three to six sentences making a claim about 'The Road Not Taken.'\n\nQuote at least one phrase from the middle of the poem that shows the roads were alike — in double quotation marks — and explain how it supports your claim.",
          starter: 'This poem is about taking the road less traveled and being different.',
          tests: [
            { name: 'quotes the poem: words in quotation marks', uses: '["“][^"”]{3,}["”]' },
            { name: 'quotes a phrase showing the roads were alike', uses: 'about the same|equally|just as fair', flags: 'i' },
            { name: 'explains it: suggests, shows, reveals, means', uses: '\\b(suggests?|shows?|reveals?|means|implies|proves?)\\b', flags: 'i' },
            { name: 'three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Start with your claim: is the poem really about bold choices, or about something else?',
            'Quote short: the paths were worn "really about the same" — put the words in quotation marks.',
            'Then explain: "This shows that..." How does that phrase change the famous ending?',
          ],
          solution: '"The Road Not Taken" is less about bold choices than about the stories we tell afterward. The speaker admits the two paths were worn "really about the same" and "equally lay" that morning. Yet he expects to say one day that he took the one "less traveled." This shows that the difference he describes is invented later, "with a sigh," to give his choice a meaning it did not have.',
          review: 'A strong paragraph opens with an arguable claim about the poem, quotes short phrases accurately (such as "really about the same" or "equally lay"), and explains how they undercut or complicate the famous "less traveled" ending — ideally noting that the ending is a story the speaker will tell in the future.',
          after: 'Claim, quote, explanation. You just wrote the kind of paragraph literature professors hope to see — and rarely do.',
        },
      },
      { say: "This skill reaches far beyond poems. Close-read a lease, a contract, a job offer. Notice the words. In a contract, 'may' is not 'shall'." },
      { say: 'Notice what repeats, what is missing, what surprises you. Then ask why. That is how lawyers, investors and editors read.' },
      {
        note: {
          prompt: 'In your own words: what are the four steps of close reading? Then write one thing you noticed today that you had missed before.',
          example: "Notice, pattern, question, claim. I never noticed the roads were 'really about the same' — the famous ending is a story he tells later.",
        },
      },
      {
        explain: {
          ask: "Explain to a friend why 'The Road Not Taken' might not be about taking the bold path.",
          look: ['same', 'equally', 'future', 'story', 'later'],
          model: "In the middle, Frost says the two roads were 'really about the same.' The famous ending is in the future — 'I shall be telling this' — so 'less traveled' is the story the speaker will tell later, not what actually happened.",
        },
      },
      { say: "That's ENG 103. Read with a pencil. Summarize, then analyze. Find the theme. Hear the figures. Notice, then claim." },
      { say: "You'll never read a poem — or a contract — quite the same way again. That's the point. Come back to the Quill Room anytime." },
    ],
    recap: [
      'Close reading: notice, find the pattern, ask what is odd, make a claim.',
      'Read the middle, not just the famous lines.',
      'Quote short, weave it into your sentence, then explain it.',
      'The same habit works on leases, contracts and job offers.',
    ],
    words: [
      { term: 'close reading', means: 'Reading slowly and carefully, noticing word choices and patterns, then explaining what they mean.' },
      { term: 'diction', means: "A writer's choice of words." },
      { term: 'tone', means: "The writer's or speaker's attitude, heard in the word choices: wry, bitter, tender." },
      { term: 'stanza', means: 'A group of lines in a poem, like a paragraph in prose.' },
      { term: 'ambiguity', means: 'When words can reasonably be read in more than one way.' },
    ],
    homework: {
      deed: 'Close-read one short poem: notice, pattern, question, claim',
      how: [
        '1. Choose a short poem — "The Road Not Taken" by Robert Frost, or any poem at the Poetry Foundation.',
        '2. Read it twice, once aloud.',
        '3. Notice: circle the words that repeat or surprise you.',
        '4. Find a pattern, and ask what is odd about it.',
        '5. Write one claim about what the poem means.',
        '6. Prove it with a short quote and a sentence of explanation.',
      ].join('\n'),
      link: 'https://www.poetryfoundation.org/',
    },
  },
];
