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
  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'eng103-6',
    title: 'Hard Texts: Find the Claim and the Evidence',
    minutes: 12,
    goals: [
      'Find the claim, the evidence and the turn in an argued text',
      'Spot a concession and an unstated assumption',
      'Write a short reading note that gets the writer right',
    ],
    steps: [
      {
        say: 'Welcome back to the Quill Room. Unit one gave you the pencil. Today we point it at writing that argues, and fights back.',
        board: {
          title: 'Lesson 6 · Hard Texts',
          lines: ['Find the claim', 'Find the evidence', 'Find the turn', 'Find what is assumed'],
        },
      },
      { say: 'Hard texts are usually hard for one reason: you cannot see their shape. Once you can, the difficulty drops by half.' },
      {
        say: 'An argued text has five parts. Not every writer uses all five, but good ones use most.',
        board: {
          title: 'The shape of an argument',
          lines: [
            'CLAIM: what the writer wants you to believe',
            'EVIDENCE: the reasons, examples and facts',
            'CONCESSION: what the writer grants the other side',
            'TURN: but, yet, however, still',
            'ASSUMPTION: the belief nobody says out loud',
          ],
        },
      },
      { say: 'Here is a short passage I wrote for this class. I have numbered the sentences so we can point at them.' },
      {
        say: 'Read it once for sense, then once with your pencil.',
        board: {
          title: 'A short argument',
          lines: [
            '1. Some drivers say bike lanes steal road space.',
            '2. Yet a street has more than one job.',
            '3. It also moves walkers, cyclists and bus riders to shops.',
            '4. A few lanes are badly placed, and that is a real problem.',
            '5. But the fix for a bad lane is a better lane, not no lane.',
          ],
        },
      },
      { say: 'Look at the turn words. Sentence 2 starts with Yet. Sentence 5 starts with But. Each one pivots, and the writer’s real position lives after the pivot.' },
      { say: 'Sentence 1 states the other side. Sentence 4 is different: the writer admits the critics are partly right. That is a concession.' },
      { say: 'Strong writers concede on purpose. It earns your trust. It also protects you: quote only sentence 1, and you make the writer say the opposite.' },
      {
        check: {
          ask: 'Which sentence is the concession, where the writer admits the critics have a point?',
          replies: ['Sentence 1', 'Sentence 3', 'Sentence 4', 'Sentence 5'],
          right: 2,
          why: 'Sentence 4 grants that some lanes are badly placed. Sentence 1 only states the critics’ view without agreeing with it.',
        },
      },
      { say: 'Now the evidence. Sentence 3 is the support: a street carries more than cars, and the people it carries shop along it. A reason, not a statistic.' },
      {
        say: 'Reasons can be fair or shaky. To test one, ask what has to be true for it to work.',
        board: {
          title: 'The hidden step',
          lines: [
            'Stated: streets also serve walkers, cyclists, riders',
            'Assumed: serving them matters as much as serving drivers',
            'A reader who disagrees with that is unmoved',
            'Ask: what must be true for this to work?',
          ],
        },
      },
      { say: 'An assumption is not a flaw. Everyone has them. But finding one tells you exactly where a disagreement would begin.' },
      {
        check: {
          ask: 'Which belief does the passage assume without saying it?',
          replies: [
            'Walkers and riders matter as much as drivers',
            'Bike lanes are always well placed',
            'Drivers never shop at stores',
            'Streets should have no cars',
          ],
          right: 0,
          why: 'The argument only works if people on foot and on bikes count as much as people in cars. The passage never says so; it just relies on it.',
        },
      },
      {
        solve: {
          title: 'Find the main claim',
          prompt: 'Look at the five sentences on the board. Which one states the writer’s main claim, the sentence the others exist to support? Type its number.',
          answer: 5,
          hints: ['Sentences 1 and 4 give the critics’ side. They are not the writer’s claim.', 'Look after the last pivot. The writer’s position lives after the turn word.'],
          solution: 'Sentence 5. After conceding in 4, the writer pivots with But and says what to do: fix bad lanes, do not scrap lanes. Sentences 2 and 3 support it.',
          after: 'Sentence 5, the claim after the last turn. In many hard texts, that is where to look first.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'A Reading Note',
          prompt: 'Write a reading note of two to four sentences on the passage. Say what the writer argues, what the writer admits, and why the writer thinks the claim holds.\n\nUse a signal verb (argues, claims, admits, concedes).',
          starter: 'The passage is about bike lanes.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'names the claim: a better lane, not no lanes', uses: 'better lane|bad lane|fix', flags: 'i' },
            { name: 'a signal verb: argues, claims, admits, concedes', uses: '\\b(argues?|claims?|admits?|concedes?|acknowledges?|says|maintains)\\b', flags: 'i' },
            { name: 'says what the writer admits', uses: 'badly placed|bad lanes?|some lanes|real problem|critics', flags: 'i' },
            { name: 'gives a reason: because, since, or the street’s other uses', uses: 'because|since|more than one|walkers|cyclists|bus riders|shops?', flags: 'i' },
            { name: 'neutral: no "I think" or "I feel"', lacks: '\\bI (think|feel|believe)\\b|in my opinion', flags: 'i' },
          ],
          hints: [
            'Start with the claim: the writer argues that a bad bike lane should be fixed, not removed.',
            'Add the concession: the writer admits some lanes are badly placed.',
            'End with the reason: a street also serves walkers, cyclists and bus riders who shop nearby.',
          ],
          solution: 'The writer argues that a bad bike lane should be fixed, not removed. The writer admits that some lanes are badly placed. The reason given is that a street serves walkers, cyclists and bus riders as well as drivers, and those people shop nearby.',
          review: 'A strong note states the claim (fix bad lanes, keep lanes), the concession (some lanes are badly placed) and the reason (streets serve more people than drivers), in neutral words with signal verbs and without the reader’s own opinion.',
          after: 'Claim, concession, reason. That is a fair note, and it is exactly what you will want on a hard reading a week later.',
        },
      },
      { say: 'This works far beyond bike lanes. An editorial, a report, a memo asking for money: find the claim, then the reasons, then the turn.' },
      {
        note: {
          prompt: 'Think of a text you must read this week. Where will you look first for its claim, and what turn words will you hunt for?',
          example: 'The last paragraph of the introduction, and any sentence starting with but, yet or however.',
        },
      },
      { say: 'Next time we shrink a long text to its heart: summaries that are short, fair and still true.' },
    ],
    recap: [
      'An argued text has a claim, evidence, often a concession, a turn and an unstated assumption.',
      'The writer’s real position usually lives after the last turn word (but, yet, however).',
      'A concession is the writer admitting the other side has a point. Never quote it as the writer’s view.',
      'To test a reason, ask what must be true for it to work. That is the assumption.',
    ],
    words: [
      { term: 'claim', means: 'What a writer wants you to believe.' },
      { term: 'evidence', means: 'The facts, examples and reasons a writer offers in support of a claim.' },
      { term: 'concession', means: 'A point where the writer admits the other side is partly right.' },
      { term: 'assumption', means: 'A belief an argument relies on without stating it.' },
      { term: 'signpost word', means: 'A word like but, yet, however or therefore that shows where an argument turns.' },
    ],
    homework: {
      deed: 'Mark the claim, evidence, concession and turn in one editorial',
      how: [
        '1. Pick one newspaper or magazine editorial, or an opinion piece. A library website or a printed paper works.',
        '2. Print it or copy it into a document.',
        '3. Mark the claim with a star, the evidence with a line, the concession with a C, and each turn word with a circle.',
        '4. Write the writer’s hidden assumption in one sentence in the margin.',
        '5. Write a two- to four-sentence reading note: what the writer argues, admits and relies on.',
        '6. Keep the marked page and the note.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'eng103-7',
    title: 'Cutting a Summary Down to Size',
    minutes: 12,
    goals: [
      'Cut a short text to a fair summary, then to one sentence',
      'Keep the point and the trade-offs, and drop the rest',
      'Tell a real paraphrase from patchwriting',
    ],
    steps: [
      {
        say: 'You know what a summary is. Today you practice the hard part: cutting, without cutting the wrong thing.',
        board: {
          title: 'Lesson 7 · Cutting a Summary',
          lines: ['Keep the point and the trade-offs', 'Drop examples, repeats and color', 'Your own words, your own sentences', 'Then cut again: one sentence'],
        },
      },
      { say: 'Most bad summaries fail in one of two ways. They are too long, a plot retelling. Or they are short and quietly leave out the part that matters.' },
      { say: 'The second failure is worse, because the summary looks fine. Here is a small news item. Watch what a careless summary does to it.' },
      {
        say: 'Read it twice. Look for the catch.',
        board: {
          title: 'A short news item',
          lines: [
            'The Fairview Library will open on Sunday afternoons starting',
            'in March. The board approved the change after a survey found',
            'many residents work weekdays. Two staff will move from the',
            'weekday evening shift, so weekday closing moves from 8 to 7.',
          ],
        },
      },
      { say: 'A careless summary says: Fairview Library adds Sunday hours. True, and cheerful. But it hides that weekday evenings get shorter.' },
      {
        say: 'The catch is a trade-off: something gained and something lost. If a text has a trade-off, a fair summary carries both sides.',
        board: { title: 'A trade-off', lines: ['Gain: Sunday afternoon hours', 'Cost: weekday closing moves from 8 to 7', 'A fair summary names both'] },
      },
      {
        say: 'Here is a cutting routine that works on almost anything.',
        board: {
          title: 'How to cut',
          lines: [
            '1. Find the point: what changes, who decides, why',
            '2. Find the cost, the catch or the other side',
            '3. Drop examples, quotes and repeated details',
            '4. Write it from memory, in your own sentences',
            '5. Compare with the original: is anything false?',
          ],
        },
      },
      { say: 'Step 4 matters most. Close the page and write. If you summarize with the text in front of you, you will copy its sentences with new words.' },
      { say: 'That copying has a name: patchwriting. Same sentence skeleton, a few synonyms swapped in. It is not a real paraphrase, and teachers notice it.' },
      {
        check: {
          ask: 'Original: "Residents work weekdays." Which is a real paraphrase?',
          replies: [
            'Many people in town have jobs on Monday through Friday',
            'Residents are working on weekdays',
            'Citizens work during the weekdays',
            'Residents do work weekdays',
          ],
          right: 0,
          why: 'It changes the sentence’s shape as well as its words. The other three keep the skeleton and swap a word or two. That is patchwriting.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Summarize the News Item',
          prompt: 'Summarize the library item in one or two sentences, 15 to 45 words, in your own words.\n\nInclude both the gain and the cost. Do not copy long runs of the original.',
          starter: 'The library is making a change.',
          tests: [
            { name: 'one to three sentences', sentences: [1, 3] },
            { name: '15 to 45 words', words: [15, 45] },
            { name: 'names the gain: Sunday hours', uses: 'Sunday', flags: 'i' },
            { name: 'names the cost: earlier weekday closing', uses: 'earlier|close[sd]?|closing|7|seven|shorter|fewer evening', flags: 'i' },
            { name: 'in your own words: no long copied runs', lacks: 'Sunday afternoons starting in March|many residents work weekdays|weekday closing moves from 8 to 7', flags: 'i' },
            { name: 'neutral: no "I think"', lacks: '\\bI (think|feel|believe)\\b', flags: 'i' },
          ],
          hints: [
            'Say what is added: Sunday hours. Then say what is lost: weekday evenings will end earlier.',
            'Use your own sentence shape. For example: "…is adding… but will close an hour earlier…"',
            'Add the reason if it fits: many residents work weekdays.',
          ],
          solution: 'Fairview Library is adding Sunday afternoon hours in March, after a survey of residents. To staff them, it will close an hour earlier on weekday evenings, at 7 instead of 8.',
          review: 'A fair summary carries both the gain (Sunday afternoon hours, after a survey of working residents) and the cost (weekday closing an hour earlier), in new sentences rather than the original’s wording.',
          after: 'Gain and cost, both there. That is what makes a summary trustworthy.',
        },
      },
      { say: 'Now cut again. Summaries come in sizes, and a busy reader often wants only the smallest one: a single sentence.' },
      {
        say: 'A one-sentence summary has a strict job: the point and the catch, nothing else. Twenty words is a good ceiling.',
        board: { title: 'One-sentence summary', lines: ['The point + the catch', 'About 20 words', 'Nothing false, nothing hidden'] },
      },
      {
        code: {
          kind: 'write',
          title: 'One Sentence, Twenty Words',
          prompt: 'Cut your summary to one sentence of 22 words or fewer. It must still carry the gain and the cost.',
          starter: 'Fairview Library is adding Sunday afternoon hours in March because many residents work weekdays, and to staff those hours it will close an hour earlier on weekday evenings.',
          tests: [
            { name: 'exactly one sentence', sentences: [1, 1] },
            { name: '8 to 22 words', words: [8, 22] },
            { name: 'names the gain: Sunday', uses: 'Sunday', flags: 'i' },
            { name: 'names the cost: earlier or closing', uses: 'earlier|close[sd]?|closing|7|seven|shorter', flags: 'i' },
          ],
          hints: [
            'Cut the reason and the month. Keep what is gained and what is lost.',
            'Try the shape: "X will add Sunday hours but close earlier on weekdays."',
          ],
          solution: 'Fairview Library will add Sunday afternoon hours but close an hour earlier on weekdays.',
          review: 'The one-sentence version keeps the point (Sunday hours added) and the catch (earlier weekday closing) and drops the reason, the month and the staffing detail.',
          after: 'Fourteen words, nothing false, nothing hidden. That is a summary you could say in an elevator.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'You cut a report to one sentence and the main risk fell out. What should you do?',
          replies: [
            'Put the risk back and cut something smaller',
            'Leave it out; the sentence reads better',
            'Add it only if the boss asks',
            'Cut the sentence entirely',
          ],
          right: 0,
          why: 'A summary may drop color and detail, never the point or the catch. If the risk matters to the reader, it belongs in the sentence.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a short summary can still be unfair, and how to prevent that.',
          look: ['leaves out', 'cost', 'catch', 'both', 'compare'],
          model: 'A short summary can look fine and still leave out the catch, like a cost or a risk. To prevent that, find the point and the catch first, write from memory, then compare with the original.',
        },
      },
      { say: 'Next time we read for something quieter than facts: tone, loaded words and slant.' },
    ],
    recap: [
      'A fair summary carries the point and the catch: the gain and the cost.',
      'Cut by finding the point, dropping examples and repeats, then writing from memory in new sentences.',
      'Swapping synonyms into the original sentence is patchwriting, not paraphrase.',
      'Compare the summary with the original: nothing false, nothing important missing.',
    ],
    words: [
      { term: 'trade-off', means: 'Something gained at the price of something lost.' },
      { term: 'paraphrase', means: 'Saying the same idea in new words and a new sentence shape.' },
      { term: 'patchwriting', means: 'Copying a source’s sentence skeleton with a few words swapped. Not a real paraphrase.' },
      { term: 'omission', means: 'Something left out. A summary can mislead by what it omits.' },
    ],
    homework: {
      deed: 'Summarize a real article three ways: paragraph, sentence, tweet',
      how: [
        '1. Pick a news article of about 400 to 800 words from a news site or library database.',
        '2. Find the point and the catch, such as a cost, a risk or the other side.',
        '3. Close the article. Write a 3-sentence summary from memory.',
        '4. Cut it to one sentence of 25 words or fewer.',
        '5. Reopen the article. Check that nothing is false and the catch is still in.',
        '6. Save the article’s link with your two summaries.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'eng103-8',
    title: 'Tone, Loaded Words and Slant',
    minutes: 12,
    goals: [
      'Hear the tone in a writer’s word choices',
      'Spot loaded words and slant by selection',
      'Rewrite a loaded sentence in neutral words',
    ],
    steps: [
      {
        say: 'Two reporters can describe the same event without one false sentence, and leave you with opposite feelings. Today, how.',
        board: {
          title: 'Lesson 8 · Tone and Slant',
          lines: ['Tone: the attitude in the words', 'Loaded words carry a judgment', 'Slant: what is chosen and left out', 'Neutral does not mean empty'],
        },
      },
      { say: 'Every word has two layers. Denotation is its dictionary meaning. Connotation is what it makes you feel.' },
      {
        say: 'Look at these four words. They all point at the same thing: someone who spends little.',
        board: {
          title: 'Same fact, different feeling',
          lines: ['thrifty: a compliment', 'frugal: a quiet compliment', 'cheap: a mild insult', 'stingy: a clear insult'],
        },
      },
      { say: 'Nobody had to lie. The writer only had to choose. Choosing is what we mean by diction, and diction is where tone lives.' },
      { say: 'Tone is the writer’s attitude toward the subject: admiring, weary, angry, playful, cold. You hear it in the words that were picked.' },
      {
        say: 'Here is a short passage. Read it for its tone.',
        board: {
          title: 'What is the tone?',
          lines: [
            '"Of course the meeting ran two hours. It always does.',
            'Nobody mentioned it, because nobody expects anything else.',
            'We filed out, as usual, with nothing decided."'],
        },
      },
      { say: 'Hear it? Of course, always, as usual, nothing decided. The words say: this is a habit, and everyone has given up. The tone is weary, a little dry.' },
      {
        check: {
          ask: 'Which word choice in the passage most signals the weary tone?',
          replies: ['"as usual"', '"meeting"', '"two hours"', '"filed"'],
          right: 0,
          why: '"As usual" says this has happened many times before. Together with "of course" and "always," it tells us the speaker expects nothing to change.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Name the Tone, Quote the Proof',
          prompt: 'In two to four sentences, name the tone of the meeting passage and quote at least two words or phrases that show it.\n\nPut each quote in double quotation marks.',
          starter: 'The tone of this passage is negative.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'names a tone', uses: 'weary|resigned|tired|dry|sarcastic|ironic|bored|frustrated|fed up|exasperated', flags: 'i' },
            { name: 'quotes at least two phrases', count: '["“][^"”]{3,}["”]', min: 2 },
            { name: 'explains with a verb: suggests, shows, signals', uses: '\\b(suggests?|shows?|signals?|reveals?|tells?|implies|conveys?)\\b', flags: 'i' },
          ],
          hints: [
            'Name the tone first: weary, resigned, frustrated, dry.',
            'Quote two short pieces, such as "Of course" and "as usual", in double quotation marks.',
            'Then say what those words signal: that this happens every time.',
          ],
          solution: 'The tone is weary and a little dry. Phrases like "Of course" and "as usual" suggest the speaker has seen this meeting go nowhere many times. "Nothing decided" shows that no one expects a different result.',
          review: 'A strong answer names a precise tone (weary, resigned, dry), quotes at least two short phrases from the passage ("Of course," "as usual," "always," "nothing decided") and explains what those word choices signal about the speaker’s attitude.',
          after: 'A tone word, two quotes, one explanation. That is how you prove a feeling from the page.',
        },
      },
      { say: 'Now slant, which goes beyond single words. Slant is built from what a writer includes, what is left out, and what comes first.' },
      {
        say: 'A headline is the strongest slant of all. Same event, two headlines.',
        board: {
          title: 'Same event, two headlines',
          lines: ['"Council Slashes Library Funding"', '"Council Trims Library Funding, Adds Evening Staff"', 'Both can be true. Which words do the work?', 'Which details did each one leave out?'],
        },
      },
      { say: 'Slashes is violent and total. Trims is gentle and small. The second headline also adds a detail that softens the news. Neither lies, and both lean.' },
      { say: 'Does this mean no writing is fair? No. A fair writer chooses plain words and includes the facts a reasonable reader would want, even the awkward ones.' },
      { say: 'A loaded word usually sits where a plain word would do. Reckless, scheme, regime, slammed, claims: ask what a plain word would be.' },
      {
        check: {
          ask: '"The mayor admitted the plan costs more." What does admitted do?',
          replies: [
            'It hints the mayor was hiding something',
            'It states a neutral fact',
            'It praises the mayor',
            'It means the plan is cheap',
          ],
          right: 0,
          why: '"Admitted" suggests something unwelcome was pulled out of the mayor. A plain verb like "said" or "reported" would carry only the fact.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Rewrite It Neutrally',
          prompt: 'Rewrite the sentence in neutral words: same facts, no loaded language. One or two sentences.\n\nKeep the mayor and the plan in it.',
          starter: 'The mayor’s reckless scheme will blow millions on a pet project.',
          tests: [
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'names the mayor', uses: 'mayor', flags: 'i' },
            { name: 'says plan or proposal instead of scheme', uses: '\\b(plan|proposal|project)\\b', flags: 'i' },
            { name: 'no loaded words: reckless, scheme, blow, pet', lacks: 'reckless|scheme|\\bblow|pet project|waste', flags: 'i' },
            { name: '8 to 40 words', words: [8, 40] },
          ],
          hints: [
            'Replace each loaded word with the plain one: scheme becomes plan, blow becomes spend.',
            'Drop "reckless" and "pet." They are judgments, not facts.',
          ],
          solution: 'The mayor’s plan would spend millions on one project.',
          review: 'A neutral rewrite keeps the facts (the mayor, the plan, the spending, the project) and replaces each judgment word (reckless, scheme, blow, pet) with a plain one such as plan, spend or project.',
          after: 'Same facts, no verdict. A reader can now make up their own mind.',
        },
      },
      {
        note: {
          prompt: 'Find one loaded word in something you read today, in a headline or a post. What plain word would replace it?',
          example: '"Slammed" in a headline about a vote. Plain version: "criticized."',
        },
      },
      { say: 'Next time we test a reading against the text itself, and learn to tell a claim that is earned from one that only sounds good.' },
    ],
    recap: [
      'Words carry connotation as well as meaning; word choice (diction) is where tone lives.',
      'Tone is the writer’s attitude. Prove it by quoting the words that show it.',
      'Slant comes from word choice, what is included, what is left out, and what comes first.',
      'To neutralize a sentence, swap each judgment word for a plain one and keep the facts.',
    ],
    words: [
      { term: 'connotation', means: 'The feeling a word carries beyond its dictionary meaning.' },
      { term: 'diction', means: 'A writer’s choice of words.' },
      { term: 'tone', means: 'The attitude a writer shows toward the subject.' },
      { term: 'loaded word', means: 'A word that carries a judgment where a plain word would do.' },
      { term: 'slant', means: 'A lean given by what is chosen, left out and put first, even if every sentence is true.' },
    ],
    homework: {
      deed: 'Compare two headlines about one story and neutralize the loaded words',
      how: [
        '1. Search for one current news story and find two different outlets covering it.',
        '2. Copy both headlines and the first paragraph of each.',
        '3. Underline every word that carries a judgment: verbs, adjectives, labels.',
        '4. Note one detail that one article includes and the other leaves out.',
        '5. Rewrite one headline in neutral words that keep every fact.',
        '6. Write two sentences on which version leaned and how.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'eng103-9',
    title: 'Testing a Reading Against the Text',
    minutes: 13,
    goals: [
      'Test a claim about a text against the whole text',
      'Spot cherry-picking and overclaiming',
      'Write a paragraph that weighs evidence on both sides',
    ],
    steps: [
      {
        say: 'Anyone can say what a poem means. A close reader can show it. Today we learn to test a reading, ours or anyone else’s.',
        board: {
          title: 'Lesson 9 · Testing a Reading',
          lines: ['Does the quote really prove the claim?', 'Does the whole text agree?', 'What would a rival reader point to?', 'Say only as much as you can prove'],
        },
      },
      { say: 'Our text is Sonnet 18 by Shakespeare, published in 1609. It begins with a famous question. The first words are in front of you.' },
      {
        say: 'You have probably met these first lines.',
        board: {
          title: 'Sonnet 18, the opening',
          lines: ['"Shall I compare thee to a summer’s day?', 'Thou art more lovely and more temperate:', 'Rough winds do shake the darling buds of May,', 'And summer’s lease hath all too short a date;"'],
        },
      },
      { say: 'Here is a reading you might hear: this poem says summer is perfect, and the person is even better. Let’s test it.' },
      { say: 'Test one: does the quote prove the claim? Lines one and two do compare the person to summer. So the claim has some support.' },
      { say: 'But reading only the first two lines is cherry-picking. We pick the evidence that fits and skip the rest.' },
      { say: 'Test two: read the stretch. Line three says rough winds shake the buds. Line four says summer’s lease has too short a date. Summer is rough and brief.' },
      {
        check: {
          ask: 'What do lines 3 and 4 do to the claim that summer is perfect?',
          replies: [
            'They count against it: summer is rough and short',
            'They prove it',
            'They have nothing to do with it',
            'They compare summer to winter',
          ],
          right: 0,
          why: 'Rough winds and a lease that runs out are flaws. The speaker praises the person by showing summer’s faults. The claim has to change.',
        },
      },
      {
        say: 'Now look at where the poem ends up.',
        board: {
          title: 'Sonnet 18, the ending',
          lines: ['"But thy eternal summer shall not fade, [lines cut]', '"So long as men can breathe or eyes can see,', 'So long lives this, and this gives life to thee."', 'What is "this"? Think about what the speaker is making.'],
        },
      },
      { say: 'The speaker says this will live as long as people can read, and gives life to you. What is this? The poem itself.' },
      { say: 'So a better reading: the poem argues that the person’s beauty lasts, not because they beat summer, but because the poem keeps them alive.' },
      {
        say: 'That is a claim, and notice how careful it is. A good claim says only as much as the evidence can carry.',
        board: {
          title: 'How strong is your verb?',
          lines: ['Overclaim: proves, clearly shows, obviously', 'Careful: suggests, implies, can be read as', 'Test each claim: what else could the words mean?', 'Name the rival reading and answer it'],
        },
      },
      {
        check: {
          ask: 'Which claim is best qualified for a poem’s meaning?',
          replies: [
            'The ending suggests the poem itself will keep the person alive',
            'The poem proves poetry beats nature',
            'Obviously, the poem is only about summer',
            'Shakespeare definitely meant this and nothing else',
          ],
          right: 0,
          why: '"Suggests" says as much as the lines can carry. "Proves," "obviously" and "definitely" claim certainty about what no one can know.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Test and Revise the Claim',
          prompt: 'Someone claims: "Sonnet 18 is mainly about how perfect summer is." Write a paragraph of three to six sentences that tests the claim against the poem and replaces it with a better one.\n\nQuote at least two short pieces of the poem in double quotation marks, one against the claim, and use a word like but or however.',
          starter: 'Sonnet 18 is mainly about how perfect summer is.',
          tests: [
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: 'quotes at least two phrases', count: '["“][^"”]{3,}["”]', min: 2 },
            { name: 'quotes evidence against the claim: rough winds or a short date', uses: 'rough winds|short a date|too short', flags: 'i' },
            { name: 'uses the ending: eternal summer, so long lives, gives life', uses: 'eternal|so long|gives life', flags: 'i' },
            { name: 'a turn word: but, however, yet, although', uses: '\\b(but|however|yet|although|instead)\\b', flags: 'i' },
          ],
          hints: [
            'Say the claim is too simple, then quote line 3 or 4: "Rough winds" or "all too short a date."',
            'Then quote the ending: "eternal summer" or "this gives life to thee."',
            'State your better claim: the poem is about how verse can make a person last.',
          ],
          solution: 'The claim that the poem is mainly about summer’s perfection is too simple. The speaker says "Rough winds do shake the darling buds of May" and that summer’s lease has "all too short a date," so summer has faults. But the person’s "eternal summer shall not fade," because "this gives life to thee." The poem suggests that its own words, not the season, keep the person alive.',
          review: 'A strong paragraph shows that the claim fails against lines 3 and 4 (summer is rough and brief), then uses the ending (eternal summer; this gives life) to propose a better claim about the poem keeping the person alive, quoting short phrases accurately and using careful verbs such as suggests.',
          after: 'You tested a reading and rebuilt it from the evidence. That is real literary analysis.',
        },
      },
      { say: 'One more skill: the same sentence can be right, or overclaimed, depending on its verb.' },
      {
        code: {
          kind: 'write',
          title: 'Qualify an Overclaim',
          prompt: 'Rewrite this overclaim as one careful sentence (or two): "The poem proves Shakespeare thought poetry is better than love."\n\nUse a careful verb like suggests or implies, and mention the poem or the speaker.',
          starter: 'The poem proves Shakespeare thought poetry is better than love.',
          tests: [
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'a careful verb: suggests, implies, seems, can be read as', uses: '\\b(suggests?|implies|implied|seems?|can be read|may|might)\\b', flags: 'i' },
            { name: 'no overclaiming: proves, obviously, definitely', lacks: '\\b(proves?|proved|obviously|definitely|clearly shows?|undoubtedly)\\b', flags: 'i' },
            { name: 'mentions the poem or its speaker', uses: 'poem|speaker|sonnet', flags: 'i' },
          ],
          hints: [
            'Swap "proves" for "suggests."',
            'Talk about the speaker, not Shakespeare’s secret thoughts: the speaker implies the poem outlasts the person’s beauty.',
          ],
          solution: 'The poem suggests that the speaker values poetry because it can keep a person’s beauty alive.',
          review: 'A good revision swaps the certainty verb for a careful one (suggests, implies), attributes the idea to the poem or its speaker rather than to Shakespeare’s private mind, and says only what the lines support.',
          after: 'Smaller claim, safer claim, and every word of it can be backed up.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would test a friend’s claim about a poem before you agree.',
          look: ['whole', 'quote', 'against', 'evidence', 'rival'],
          model: 'I would ask what words support the claim, then read the whole poem for lines that go against it. If something does, the claim has to change. I would also think about a rival reading.',
        },
      },
      { say: 'That ends our practice unit. Next comes the working world: real documents, and the people who are paid to read them closely.' },
    ],
    recap: [
      'Test a reading twice: does the quote prove it, and does the whole text agree?',
      'Cherry-picking means using only the lines that fit. Read the lines that do not.',
      'Say only as much as the evidence supports: suggests and implies, not proves.',
      'A better claim is often what is left when the evidence has had its say.',
    ],
    words: [
      { term: 'cherry-picking', means: 'Choosing only the evidence that fits your claim and ignoring the rest.' },
      { term: 'overclaim', means: 'A claim stronger than its evidence can carry.' },
      { term: 'qualify', means: 'To limit a claim with careful words so it says only what you can prove.' },
      { term: 'counterevidence', means: 'Evidence that points against a claim.' },
      { term: 'rival reading', means: 'A different, reasonable interpretation of the same text.' },
    ],
    homework: {
      deed: 'Test one reading of a poem against the whole poem',
      how: [
        '1. Pick a short poem you have not studied. The Poetry Foundation has hundreds.',
        '2. Write a one-sentence claim about what it is about.',
        '3. List two lines that support the claim.',
        '4. Read the whole poem again, looking for one line that goes against it.',
        '5. Revise the claim with a careful verb such as suggests.',
        '6. Write a paragraph that quotes both kinds of lines and states the revised claim.',
      ].join('\n'),
      link: 'https://www.poetryfoundation.org/',
    },
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'eng103-10',
    title: 'On the Job: Reading a Lease',
    minutes: 13,
    goals: [
      'Read a lease for duties, permissions, dates and dollars',
      'Tell shall, may and will apart',
      'Write a polite email that asks about a clause',
    ],
    steps: [
      {
        say: 'Welcome to the working world. Today a case: Maya is about to sign her first apartment lease, and she has the paper in front of her.',
        board: {
          title: 'Lesson 10 · Reading a Lease',
          lines: ['Who must do what, by when?', 'Who may do what?', 'Dollars, dates, deadlines', 'What is missing? Ask before you sign'],
        },
      },
      { say: 'People who read contracts for a living, like property managers and paralegals, do not read them like novels. They read them like maps.' },
      {
        say: 'Start with the small words that carry the weight. Modal verbs say who owes what.',
        board: {
          title: 'The verbs that matter',
          lines: ['shall, must, agrees to: a duty', 'may: a permission, not a duty', 'will: usually a promise, check who makes it', 'may not, shall not: a ban'],
        },
      },
      { say: 'Here is a clause I wrote in the style of a real lease. Read the verbs first.' },
      {
        say: 'Maya’s lease, clause 4 and clause 9.',
        board: {
          title: 'Two clauses',
          lines: [
            '4. Tenant shall pay $1,200 on or before the 1st of each month.',
            'A late fee of $60 applies if rent is not received by the 5th.',
            '9. Either party may end this lease at the end of its term by',
            'written notice at least 60 days before it ends. Without notice,',
            'the lease continues month to month.',
          ],
        },
      },
      { say: 'In clause 4, shall is a duty: Maya must pay. Also notice the deadline in two parts: due on the 1st, fee if it has not arrived by the 5th.' },
      { say: 'In clause 9, may is a permission: either side can end the lease. But the permission comes with a condition: written notice, 60 days ahead.' },
      {
        check: {
          ask: 'Clause 4 says Tenant "shall pay" rent. Clause 9 says either party "may end" the lease. Which is a duty?',
          replies: [
            'Paying rent: shall is a duty',
            'Ending the lease: may is a duty',
            'Both are duties',
            'Neither: both are only suggestions',
          ],
          right: 0,
          why: 'Shall creates a duty, so paying is required. May only gives a permission: ending the lease is allowed, not required.',
        },
      },
      {
        check: {
          ask: 'In clause 9, what happens if nobody gives notice before the term ends?',
          replies: [
            'The lease continues month to month',
            'The lease ends automatically',
            'The rent doubles',
            'The landlord must return the deposit',
          ],
          right: 0,
          why: 'The last sentence says that without notice the lease continues month to month. A silent renewal like this is one of the most commonly missed clauses.',
        },
      },
      { say: 'Next, do the arithmetic. People who read leases for work make a short table: what is due, how much, by when, and what happens if it is late.' },
      {
        solve: {
          title: 'The late fee',
          prompt: 'Under clause 4, Maya pays her rent on the 8th. How much does she pay in total for that month, rent plus fee? Type the dollar amount.',
          answer: 1260,
          unit: 'dollars',
          accept: ['$1,260', '1260.00'],
          hints: ['Rent is $1,200. Was it received by the 5th?', 'It was late, so the fee applies: 1,200 + 60.'],
          solution: 'Rent was $1,200 and it was not received by the 5th, so the $60 late fee applies. 1,200 + 60 = $1,260.',
          after: 'Sixty dollars for three days. Now you know why the table is worth making.',
        },
      },
      { say: 'Now the quiet part: what is not there. A reader who is paid to read leases asks what the document is silent about.' },
      {
        say: 'Maya makes a short list. Silence is where surprises hide.',
        board: {
          title: 'What is the lease silent on?',
          lines: ['Pets: allowed, or fee?', 'Guests and subletting', 'Who fixes what, and how fast', 'How the deposit is returned', 'Renewal: what happens, what does rent become?'],
        },
      },
      { say: 'Each gap becomes a question. And a question asked by email leaves a record. A promise made over the phone does not.' },
      {
        check: {
          ask: 'The lease says nothing about pets. Your landlord says on the phone, "Sure, a cat is fine." What is the smart next step?',
          replies: [
            'Email to confirm it, so there is a written record',
            'Trust the phone call; it is the same thing',
            'Bring the cat and see what happens',
            'Ask a neighbor what they think',
          ],
          right: 0,
          why: 'A spoken promise is hard to prove later. A short email, "Just confirming a cat is allowed," turns it into a record.',
        },
      },
      { say: 'One honest limit. Landlord and tenant rules differ by state and city, and a lease cannot override the law. This is reading practice, not legal advice.' },
      { say: 'If something looks wrong, or the stakes are high, a local tenants’ rights group, a legal aid office or a lawyer is the right person to ask.' },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Ask About a Clause',
          prompt: 'Write a polite email of four to eight sentences to the landlord. Ask two specific questions about the lease, one about clause 4 and one about something it does not say (pets, for example). Ask for the answers in writing, and thank them.\n\nOpen with a greeting.',
          starter: 'Hi, I have some questions about the lease.',
          tests: [
            { name: 'four to eight sentences', sentences: [4, 8] },
            { name: 'starts with a greeting', uses: '^\\s*(Dear|Hello|Hi)\\b', flags: 'i' },
            { name: 'asks at least two questions', count: '\\?', min: 2 },
            { name: 'points to the lease: clause, section or late fee', uses: 'clause|section|late fee', flags: 'i' },
            { name: 'asks for the answer in writing', uses: 'in writing|by email|written|email me|reply', flags: 'i' },
            { name: 'thanks them', uses: 'thank', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Greet them, then say you are reading the lease before signing and have two questions.',
            'Question one: in clause 4, is the 5th the last day for rent to arrive, or to be mailed? Question two: are pets allowed?',
            'Ask them to reply in writing, and end with thanks.',
          ],
          solution: 'Hello Ms. Alvarez,\n\nI am reading the lease carefully before I sign. I have two questions. In clause 4, does rent need to arrive by the 5th to avoid the late fee, or only be sent by then? The lease also does not mention pets, so are they allowed, and is there a fee?\n\nCould you please answer by email so I have it in writing? Thank you for your time.\n\nMaya Chen',
          review: 'A strong email is polite and specific: it points to clause 4 and asks exactly what "received by the 5th" means, asks about one gap (pets), requests a written answer and thanks the landlord. It does not accuse or demand.',
          after: 'Specific, polite, and in writing. A property manager would answer that email quickly.',
        },
      },
      {
        explain: {
          ask: 'Explain why shall and may mean different things in a contract.',
          look: ['duty', 'must', 'permission', 'option', 'allowed'],
          model: 'Shall means a duty: the person must do it. May means a permission: the person is allowed to, but does not have to. Mixing them up changes who owes what.',
        },
      },
      { say: 'Next time another document that changes someone’s year: a job offer, and the benefits papers that come with it.' },
    ],
    recap: [
      'Read a lease like a map: who must, who may, how much, by when, and what happens if late.',
      'Shall and must are duties; may is a permission; check any promise that says will.',
      'Make a short table of dates and dollars, and a list of what the lease is silent about.',
      'Ask by email so there is a record. For disputes, go to a tenants’ rights group or a lawyer.',
    ],
    words: [
      { term: 'lease', means: 'A contract that lets someone live in or use property for a set period in return for rent.' },
      { term: 'tenant', means: 'The person who rents the property.' },
      { term: 'landlord', means: 'The person or company that owns the property and rents it out.' },
      { term: 'security deposit', means: 'Money held against damage, returned when the tenant leaves, less any lawful deductions.' },
      { term: 'month to month', means: 'A rental with no fixed end date, renewed each month until someone gives notice.' },
    ],
    homework: {
      deed: 'Make a dates-and-dollars table from a real lease or sample lease',
      how: [
        '1. Get a lease: your own, or a free sample residential lease from a state or city housing agency website.',
        '2. Highlight every shall, must and may, in two different colors.',
        '3. Make a table with columns: item, amount, due date, what happens if late.',
        '4. List three things the lease does not say.',
        '5. Write one polite email asking about one of them. Do not send it unless it is your own lease.',
        '6. Keep the table and the draft email.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'eng103-11',
    title: 'On the Job: Reading an Offer Letter',
    minutes: 13,
    goals: [
      'Read an offer letter for what is promised and what is not',
      'Tell base pay from target bonus, and a match from a salary',
      'Explain an offer in plain words to someone else',
    ],
    steps: [
      {
        say: 'Case two: Sam has just been offered a first full-time job. The email says congratulations. The attached letter is where the real information lives.',
        board: {
          title: 'Lesson 11 · The Offer Letter',
          lines: ['Promised, or only hoped for?', 'Conditions and deadlines', 'The numbers, in plain terms', 'What the letter does not say'],
        },
      },
      { say: 'Recruiters and hiring managers write these letters to be friendly and exact. Your job is to read the exact part.' },
      {
        say: 'Here is Sam’s letter, shortened. Read it once for the news, then again for the conditions.',
        board: {
          title: 'Offer letter, shortened',
          lines: [
            'Position: Operations Coordinator. Base salary $52,000 a year,',
            'paid biweekly. Eligible for an annual bonus with a target of',
            '5% of base, at the company’s discretion. This offer is',
            'contingent on a satisfactory background check. Employment is',
            'at will. Start date: June 3. Please sign and return by May 10.',
          ],
        },
      },
      { say: 'Start with the money words. Base salary is promised: $52,000 a year before taxes. That before-taxes figure is called gross pay.' },
      { say: 'The bonus is different. Target means a goal, not a guarantee, and at the company’s discretion means the company decides whether to pay it.' },
      { say: 'Reading closely, the bonus is a possibility, not part of the salary. Do not budget rent on it.' },
      {
        check: {
          ask: 'What does "target of 5% of base, at the company’s discretion" mean?',
          replies: [
            'A bonus is possible, but the company decides',
            'Sam is guaranteed an extra 5%',
            'Sam’s salary rises 5% every year',
            'The bonus is paid every month',
          ],
          right: 0,
          why: '"Target" is a goal and "discretion" means the company chooses. Nothing in the sentence guarantees payment.',
        },
      },
      { say: 'Next, the conditions. Contingent means the offer depends on something. Here it is a background check. If it fails, the offer can be withdrawn.' },
      { say: 'At will is a common term in the U.S. Broadly, it means either side can end the job at any time, with some legal exceptions that vary by state.' },
      {
        check: {
          ask: 'The letter says the offer is "contingent on a satisfactory background check." What does contingent mean here?',
          replies: [
            'The offer depends on the check coming out fine',
            'The offer is final and cannot change',
            'Sam must pay for the check',
            'Sam starts work before the check',
          ],
          right: 0,
          why: 'Contingent means dependent on something else happening. If the condition is not met, the offer can be withdrawn.',
        },
      },
      {
        solve: {
          title: 'Each paycheck',
          prompt: 'Sam’s base salary is $52,000 a year, paid biweekly, which is 26 paychecks a year. What is each paycheck before taxes? Type the dollar amount.',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000', '2000.00'],
          hints: ['Biweekly means every two weeks: 26 checks a year.', 'Divide 52,000 by 26.'],
          solution: '52,000 ÷ 26 = $2,000 per paycheck before taxes. Take-home pay will be lower, after tax and other deductions.',
          after: 'Two thousand before taxes. Take-home is what you actually spend.',
        },
      },
      { say: 'Now the benefits sheet that came with the letter. It says: 401(k) match of 50% of what you contribute, up to 6% of pay.' },
      {
        say: 'A match is free money, but only if you contribute. Watch how the words stack.',
        board: {
          title: 'A 401(k) match, step by step',
          lines: ['You contribute 6% of your pay', 'The company adds 50% of that', 'Contribute less, and you get less match', 'Contribute nothing, and you get no match'],
        },
      },
      {
        solve: {
          title: 'The match',
          prompt: 'Sam earns $52,000 and contributes 6% of pay. The company matches 50% of what Sam contributes. How much does the company add in a year? Type the dollar amount.',
          answer: 1560,
          unit: 'dollars',
          accept: ['$1,560', '1560.00'],
          hints: ['Sam contributes 6% of 52,000.', '6% of 52,000 is $3,120. The company adds half of that.'],
          solution: 'Sam contributes 0.06 × 52,000 = $3,120. The company adds 50% of that: $1,560 a year.',
          after: 'Fifteen hundred and sixty dollars for choosing to save. Details like this are why people read the benefits sheet.',
        },
      },
      { say: 'Last, the silence. The letter does not mention paid time off, remote work, or when the first review happens. If those matter, ask.' },
      { say: 'And get promises in writing. If a manager says something at the interview, ask for it in an email. A spoken promise is easy to forget.' },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Explain the Offer',
          prompt: 'Sam’s parent asks, "So what did they actually offer you?" Write three to six sentences in plain words.\n\nInclude the salary, the bonus (and that it is not guaranteed), and one condition on the offer.',
          starter: 'They offered me a job and said I will get a bonus.',
          tests: [
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: 'gives the salary', uses: '52,000|52 thousand|\\$52', flags: 'i' },
            { name: 'mentions the bonus', uses: 'bonus', flags: 'i' },
            { name: 'says the bonus is not guaranteed', uses: 'not guaranteed|not promised|may not|might not|up to|decid|discretion|target|possible', flags: 'i' },
            { name: 'names a condition: the background check or at-will', uses: 'background check|contingent|at.will|condition', flags: 'i' },
            { name: 'plain: no "guaranteed bonus"', lacks: 'guaranteed (a )?bonus|bonus is guaranteed|will get (a|the) bonus', flags: 'i' },
          ],
          hints: [
            'Open with the base salary: $52,000 a year before taxes.',
            'Say the bonus is only a target and the company decides.',
            'Mention the background check and the date to sign.',
          ],
          solution: 'They offered me the Operations Coordinator job at $52,000 a year before taxes. There is a possible bonus, with a target of 5%, but the company decides whether to pay it, so it is not guaranteed. The offer depends on a background check, and I have to sign by May 10. I start June 3.',
          review: 'A good plain-language summary gives the base salary accurately, treats the bonus as a possibility the company decides (not a promise), names at least one condition (the background check, at-will employment) and mentions a date, in words a parent could follow.',
          after: 'Accurate and plain. That is the difference between reading an offer and hearing it.',
        },
      },
      {
        note: {
          prompt: 'List two questions you would ask before signing an offer like Sam’s.',
          example: 'How many days of paid time off in the first year? When is the first review, and is a raise possible then?',
        },
      },
      {
        say: 'One last document: the W-4, which every new employee fills out. It tells your employer how much tax to withhold.',
        board: { title: 'The W-4', lines: ['An IRS form every new employee fills out', 'It sets how much tax comes out of each check', 'Read each line; the form has instructions', 'Unsure? Ask HR, the IRS or a tax professional'] },
      },
      { say: 'Next time we read for truth: how professionals check a story before they share it.' },
    ],
    recap: [
      'In an offer, base salary is promised. A target bonus at the company’s discretion is only a possibility.',
      'Contingent means the offer depends on something, such as a background check.',
      'Gross pay is before taxes. Divide by the number of paychecks to see each check.',
      'Read what is missing, ask your questions in writing, and get promises in writing.',
    ],
    words: [
      { term: 'base salary', means: 'The fixed yearly pay, before bonuses and before taxes.' },
      { term: 'contingent', means: 'Dependent on something happening, such as a background check.' },
      { term: 'at will', means: 'Employment that either side may end at any time (with legal exceptions that vary by state).' },
      { term: 'gross pay', means: 'Pay before taxes and other deductions.' },
      { term: '401(k) match', means: 'Money an employer adds to an employee’s retirement account in proportion to what the employee contributes.' },
    ],
    homework: {
      deed: 'Annotate a real or sample offer letter and list your questions',
      how: [
        '1. Find an offer letter: your own, or a free sample from a career center or a job-search site.',
        '2. Underline every number and every date.',
        '3. Circle words like target, discretion, contingent, eligible and at will.',
        '4. Write one sentence for each: what it means for the person receiving it.',
        '5. List three questions you would ask before signing.',
        '6. Write a three-sentence plain summary for a relative. Keep the annotated page.',
      ].join('\n'),
      link: 'https://www.irs.gov/forms-pubs/about-form-w-4',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'eng103-12',
    title: 'On the Job: Checking a Story Before You Share It',
    minutes: 13,
    goals: [
      'Check a claim by leaving the page and reading sideways',
      'Tell association from cause in a study report',
      'Write a kind reply that corrects without a fight',
    ],
    steps: [
      {
        say: 'Case three: a coworker drops a link in the team chat. The headline is bold. Before anyone shares it, you do what editors and fact-checkers do.',
        board: {
          title: 'Lesson 12 · Check Before You Share',
          lines: ['Leave the page first', 'Find the original source', 'Headline versus what was found', 'Reply kindly, with what you checked'],
        },
      },
      { say: 'Professional fact-checkers have found something surprising. Reading the page harder does not help much.' },
      { say: 'A polished page can look trustworthy and be wrong. So professionals use lateral reading: they leave the page and see what others say about it.' },
      {
        say: 'Here is the routine, in order.',
        board: {
          title: 'Lateral reading',
          lines: [
            '1. Who is behind this site? Search its name',
            '2. What do other sources say about the claim?',
            '3. Find the original: the study, the report, the record',
            '4. Is the headline what the original found?',
            '5. Is it current? Check the date',
          ],
        },
      },
      { say: 'Step one: search the name of the site and read what others say about it. Thirty seconds can save you a bad share.' },
      { say: 'Fact-checking sites such as FactCheck.org, Snopes and AP Fact Check exist for just this. Searching a claim often turns up an answer in a minute.' },
      {
        check: {
          ask: 'A page looks professional. What does a fact-checker do first?',
          replies: [
            'Opens a new tab and searches who is behind it',
            'Reads the page more slowly',
            'Checks how many comments it has',
            'Trusts it, since it looks professional',
          ],
          right: 0,
          why: 'Professionals leave the page and look sideways. Design tells you little; what other sources say about the site tells you a lot.',
        },
      },
      { say: 'Step three is the key one: find the original. Many articles report on a study. Go to the study. Often a short abstract is free to read.' },
      { say: 'Real sources for research: PubMed for health research, Google Scholar for scholarly papers, and a press release’s own link to the paper.' },
      {
        say: 'Now step four, comparing headline to finding. A classic problem is the gap between association and cause.',
        board: {
          title: 'Association is not cause',
          lines: ['Found: people who walk daily report less anxiety', 'Association: the two go together', 'Cause: walking makes the anxiety go down', 'A survey shows the first. It cannot show the second.'],
        },
      },
      { say: 'Maybe walking helps. Or maybe people who feel well walk more. Or something else drives both. A good report says which it can show.' },
      { say: 'Headlines love the strong version. So read the verbs in the body: found, linked, associated, may suggest. Those are the real claims.' },
      {
        check: {
          ask: 'A survey finds that people who own dogs report better health. Which sentence does the survey support?',
          replies: [
            'Dog owners report better health than others',
            'Owning a dog makes people healthier',
            'Dogs cure illness',
            'Everyone should get a dog',
          ],
          right: 0,
          why: 'A survey can show that two things go together. Whether the dog causes the health is a different question, which the survey cannot answer.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Fix the Headline',
          prompt: 'The article body says: "Researchers surveyed 200 adults and found that those who walked daily reported lower anxiety scores. They noted the survey cannot show that walking caused the difference."\n\nRewrite the headline "Walking Cures Anxiety, Study Proves" so it matches what was found. One sentence, 6 to 18 words.',
          starter: 'Walking Cures Anxiety, Study Proves',
          tests: [
            { name: 'one sentence', sentences: [1, 1] },
            { name: '6 to 18 words', words: [6, 18] },
            { name: 'mentions walking and anxiety', uses: 'walk[a-z]*[^]*anxi|anxi[^]*walk', flags: 'i' },
            { name: 'says what was found: linked, lower, associated, survey, reported', uses: 'linked|lower|associated|survey|reported|less|fewer', flags: 'i' },
            { name: 'no overclaim: cures, proves, prevents', lacks: '\\b(cures?|cured|proves?|proved|prevents?|eliminates?)\\b', flags: 'i' },
          ],
          hints: [
            'The body says people who walked reported lower anxiety. Say that, not that walking cures it.',
            'Use a word like linked, associated or reported.',
          ],
          solution: 'Survey finds adults who walk daily report lower anxiety',
          review: 'A good headline matches the body: it reports an association found in a survey (people who walk daily reported lower anxiety) and does not say walking cures or causes the result.',
          after: 'Now the headline says what the researchers actually found, and nothing more.',
        },
      },
      { say: 'Last, the human part. Your coworker meant well. A public correction can feel like an attack, and people dig in when they are embarrassed.' },
      {
        say: 'A kind reply names what you checked and what you found, and invites the other person to look too. A short private message is often best.',
        board: { title: 'A kind correction', lines: ['Thank them for sharing', 'Say what you checked', 'Say what the original found', 'Suggest a next step, not a verdict'] },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'A Kind Reply',
          prompt: 'A coworker shared "Walking Cures Anxiety, Study Proves." Write a reply of 3 to 5 sentences to them in a chat. Say what you checked, what you found (the study only found a link), and suggest waiting before sharing it.\n\nStay friendly.',
          starter: 'That is wrong, you should not have posted that.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'says what you checked', uses: 'checked|looked|read|searched|found the (study|original)|original', flags: 'i' },
            { name: 'says what the study found: a link, not proof', uses: 'link|association|associated|survey|cannot show|can.t show|does not show|doesn.t show|not (prove|cause)', flags: 'i' },
            { name: 'suggests a next step', uses: 'maybe|might|could|suggest|hold off|wait|how about|let.s', flags: 'i' },
            { name: 'friendly: no "you should not have" or "wrong"', lacks: 'you should not have|you shouldn.t have|you.re wrong|you are wrong|\\bwrong\\b|stupid|fake', flags: 'i' },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Start friendly: "Thanks for sharing this, I looked up the original."',
            'Say what you found: the survey found a link between walking and lower anxiety, but it cannot show that walking causes it.',
            'Offer a next step: maybe we hold off sharing it, or share it with that note.',
          ],
          solution: 'Thanks for sharing this, I was curious so I looked up the original. It is a survey of 200 adults, and it found that people who walk daily report lower anxiety. The researchers say it cannot show that walking causes the difference. Maybe we could share it with that note, or hold off until there is stronger research?',
          review: 'A good reply is friendly and specific: it says the writer found the original study, reports exactly what it found (a link in a survey, not proof of cause) and suggests a next step without calling the coworker wrong.',
          after: 'Friendly, specific, no fight. That reply keeps both the facts and the relationship.',
        },
      },
      {
        explain: {
          ask: 'Explain lateral reading to a coworker in your own words.',
          look: ['leave', 'search', 'source', 'original', 'other'],
          model: 'Instead of reading the page harder, you leave it and search for who runs the site, what others say about it, and what the original study or record actually says.',
        },
      },
      { say: 'Next, a different kind of job reading: a long report on your desk, and a boss who wants the point in a minute.' },
    ],
    recap: [
      'Lateral reading: leave the page, search who is behind it, and see what other sources say.',
      'Find the original study or record and compare it with the headline.',
      'Association (two things go together) is not cause (one makes the other happen).',
      'Correct kindly: say what you checked and found, and suggest a next step.',
    ],
    words: [
      { term: 'lateral reading', means: 'Checking a source by leaving it and finding what other sources say about it.' },
      { term: 'primary source', means: 'The original study, record, document or data a report is about.' },
      { term: 'association', means: 'Two things that tend to occur together, without showing one causes the other.' },
      { term: 'abstract', means: 'A short summary at the top of a research paper.' },
      { term: 'fact-check', means: 'To test a claim against reliable evidence before accepting or sharing it.' },
    ],
    homework: {
      deed: 'Fact-check one viral or surprising claim using lateral reading',
      how: [
        '1. Find one surprising claim you have seen online or heard from a friend.',
        '2. Open a new tab. Search who is behind the page and what others say about it.',
        '3. Search the claim itself, with one of FactCheck.org, Snopes or AP Fact Check.',
        '4. Find the original study, report or record if there is one, and read its summary.',
        '5. Write five sentences: the claim, what you checked, what you found, and your verdict.',
        '6. Do not share anything you have not checked. Keep your notes.',
      ].join('\n'),
      link: 'https://www.factcheck.org/',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'eng103-13',
    title: 'On the Job: Briefing Your Boss on a Long Report',
    minutes: 13,
    goals: [
      'Read a long report in the right order, fast',
      'Separate what the report found from what it recommends',
      'Brief someone in a few honest sentences',
    ],
    steps: [
      {
        say: 'Case four: your manager drops a 14-page quarterly report on your desk. The meeting is at two. "Give me the short version," she says.',
        board: {
          title: 'Lesson 13 · Briefing the Boss',
          lines: ['Read in the order a professional does', 'Numbers, then what they mean', 'Bottom line first', 'Say what you did not check'],
        },
      },
      { say: 'This happens every day in offices, clinics and agencies. The people who handle it well do not read faster. They read in a smarter order.' },
      {
        say: 'Here is a professional’s order.',
        board: {
          title: 'The order to read a report',
          lines: ['1. Title, date, who wrote it, who it is for', '2. Executive summary or conclusion', '3. Headings and recommendations', '4. Charts and tables: titles, units, axes', '5. Methods, footnotes, caveats'],
        },
      },
      { say: 'Why the summary first? A report is not a mystery. Its authors give the answer up front, in the executive summary. You read the rest to check it.' },
      { say: 'Charts and tables come before the long prose. Read their titles and units first. A number without a unit, like dollars or percent, tells you nothing.' },
      {
        say: 'Here are the main figures from a customer-support report, simplified.',
        board: {
          title: 'Support report, quarter over quarter',
          lines: ['Average first reply: 9 hours → 6 hours', 'Customer satisfaction: 88% → 86%', 'Tickets received: 4,100 → 4,600', 'Recommendation: hire two more agents'],
        },
      },
      { say: 'Reading closely, the story has two sides. Replies got faster, which is good. But satisfaction dipped and tickets rose. A good brief carries both.' },
      {
        check: {
          ask: 'Your boss has two minutes. Which brief is best?',
          replies: [
            'Replies are faster, satisfaction dipped, volume is up; the report asks for two hires',
            'Replies got faster, so the team is doing great',
            'The report is long and has many tables',
            'Satisfaction fell, so the team is failing',
          ],
          right: 0,
          why: 'It gives the bottom line with both the good and bad numbers and the recommendation. The others tell half the story or none of it.',
        },
      },
      {
        solve: {
          title: 'How much more?',
          prompt: 'Tickets rose from 4,100 to 4,600. By what percent did they increase? Round to one decimal place and type the number.',
          answer: 12.2,
          tolerance: 0.3,
          unit: 'percent',
          accept: ['12.2%', '12%'],
          hints: ['Find the change: 4,600 − 4,100.', 'Divide the change (500) by the starting number (4,100), then multiply by 100.'],
          solution: 'Change = 4,600 − 4,100 = 500. 500 ÷ 4,100 = 0.122, so about 12.2% more tickets.',
          after: 'About 12 percent. That is a number a manager can use in the meeting.',
        },
      },
      {
        check: {
          ask: 'The report says "tickets are up 12%" and "we recommend hiring two agents." Which is the finding?',
          replies: [
            'Tickets are up 12%',
            'Hire two agents',
            'Both are findings',
            'Neither is a finding',
          ],
          right: 0,
          why: 'A finding is what the data shows. A recommendation is what the authors think should be done about it. A good brief labels each.',
        },
      },
      { say: 'Always keep facts and interpretations apart. The report found: tickets are up. The report recommends: hire two. A brief should never blur those two.' },
      { say: 'Be honest about what you skipped. If you did not read the methods, say so. "I did not check how satisfaction was measured" is a useful sentence.' },
      { say: 'Reports are often private. Do not forward them or share their numbers outside the people they are meant for.' },
      {
        say: 'The shape of a good brief is short and fixed.',
        board: {
          title: 'The brief',
          lines: ['Bottom line first, in one sentence', 'The two or three numbers that matter', 'What the report recommends', 'What you have not checked'],
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Brief Your Boss',
          prompt: 'Write a spoken-style brief of 3 to 6 sentences for your manager, using the report figures on the board.\n\nLead with the bottom line, give at least two numbers, say what the report recommends, and mention one thing you did not check.',
          starter: 'The report is long.',
          tests: [
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'gives the reply-time numbers', uses: '\\b(9|nine)\\b[^]*\\b(6|six)\\b|faster|six hours', flags: 'i' },
            { name: 'gives the satisfaction number', uses: '86|88|satisfaction', flags: 'i' },
            { name: 'says what the report recommends', uses: 'recommend|hire|two more|ask(s|ed)? for', flags: 'i' },
            { name: 'says what was not checked', uses: 'did not (check|read)|didn.t (check|read)|have not (checked|read)|haven.t (checked|read)|not (yet )?(checked|verified)|skipped', flags: 'i' },
          ],
          hints: [
            'Lead with the bottom line: replies are faster but satisfaction slipped and volume is up.',
            'Add two numbers (9 to 6 hours; 88% to 86%) and the recommendation: hire two more agents.',
            'End with one honest limit: you did not check how satisfaction was measured.',
          ],
          solution: 'The short version: replies are faster, but satisfaction slipped and volume is up. First reply time dropped from 9 hours to 6, and satisfaction fell from 88 to 86 percent, while tickets rose about 12 percent. The report recommends hiring two more agents. I did not check how satisfaction was measured.',
          review: 'A strong brief leads with the bottom line, gives the key numbers fairly (faster replies, lower satisfaction, more tickets), keeps the recommendation separate from the findings and admits one thing that was not checked.',
          after: 'Bottom line, numbers, recommendation, honest limit. Your boss walks into that meeting prepared.',
        },
      },
      {
        note: {
          prompt: 'Think of a long document you might have to brief someone on. Which part would you read first, and why?',
          example: 'The executive summary and the recommendation, then the charts, because they tell me the answer I should check.',
        },
      },
      { say: 'That is the working world of reading. Now you will take a document from your own life and do all of this on it, start to finish.' },
    ],
    recap: [
      'Read a report in a professional’s order: summary and conclusions first, then charts, then the details.',
      'Report numbers with their units, and compute changes, like percent increase, carefully.',
      'Keep findings (what is true) apart from recommendations (what to do).',
      'Brief with the bottom line first, and say what you did not check.',
    ],
    words: [
      { term: 'executive summary', means: 'A short opening section of a report that gives its main findings and recommendations.' },
      { term: 'bottom line', means: 'The single most important point, stated first.' },
      { term: 'finding', means: 'Something a report discovered: a fact or a result.' },
      { term: 'recommendation', means: 'What a report advises doing.' },
      { term: 'caveat', means: 'A limit or warning about how far a result can be trusted.' },
    ],
    homework: {
      deed: 'Write a five-sentence brief of one real report or long article',
      how: [
        '1. Pick a real report: a city or school budget summary, an annual report from a nonprofit, or a free report from a library or government site.',
        '2. Read in order: title and date, summary, headings, charts, then one page of the body.',
        '3. Write down the three numbers that matter, with units.',
        '4. Write a five-sentence brief: bottom line, two numbers, the recommendation, one thing you did not check.',
        '5. Read it aloud. Is it under one minute?',
        '6. Keep the brief and the link to the report.',
      ].join('\n'),
    },
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'eng103-14',
    title: 'Project: Choose Your Document and Plan the Brief',
    minutes: 13,
    goals: [
      'Choose a real document that matters in your own life',
      'Write a purpose and three questions before you read',
      'Plan your reading and the shape of your brief',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will carry one piece of real work from start to finish, and keep it. Today, we plan.',
        board: {
          title: 'Lesson 14 · Your Project',
          lines: ['The project: a plain-English brief', 'of one document that governs your life', '14 plan · 15 read · 16 check · 17 finish', 'You keep it, and you can show it'],
        },
      },
      { say: 'A brief is one or two pages that tell a busy person, you, what a long document says, what it asks of you, and what to watch out for.' },
      { say: 'First, choose the document. The best one is real, matters to you and is yours to read: three to fifteen pages, with a decision or deadline attached.' },
      {
        say: 'Here are good choices. Pick one you actually have.',
        board: {
          title: 'Choose a document of your own',
          lines: ['A lease or a rental agreement', 'A job offer or an employee handbook', 'A phone, internet or gym contract', 'A school policy or a financial aid letter', 'An insurance summary of benefits'],
        },
      },
      { say: 'Use only documents that are yours, or ones you have permission to use. Never put an account or Social Security number in anything you share.' },
      { say: 'A word of care. This brief is to help you understand your own paperwork. It is not legal advice, and it does not replace a lawyer or HR.' },
      {
        check: {
          ask: 'Which document is the best choice for this project?',
          replies: [
            'A neighbor’s private contract you found',
            'A famous novel of 400 pages',
            'The two-page cover sheet of nothing important',
            'Your own phone contract, with an upgrade decision coming',
          ],
          right: 3,
          why: 'It is yours, it is a manageable length, and a real decision is attached. A document with no stakes will not teach you much, and other people’s papers are not yours to use.',
        },
      },
      { say: 'Second, purpose. Before reading, say why. Good readers never start a hard document without a purpose.' },
      {
        say: 'Fill in this sentence. It becomes the top of your brief.',
        board: {
          title: 'The purpose statement',
          lines: ['I am reading ____ because I need to ____ by ____.', 'Example: my phone contract, because I need to decide', 'whether to switch plans by the end of the month.', 'Then write three questions the reading must answer.'],
        },
      },
      { say: 'The three questions are your hunt, just like the heading questions in lesson one. What does it cost? What can I do? What happens if I leave?' },
      {
        code: {
          kind: 'write',
          title: 'Purpose and Three Questions',
          prompt: 'Write your purpose statement, then three questions the document must answer. Use a real document of your own, or the phone contract as an example.\n\nStart with "I am reading", use the word because, and write three questions with question marks.',
          starter: 'I am reading a contract.',
          tests: [
            { name: 'starts with "I am reading"', uses: '^\\s*I am reading', flags: 'i' },
            { name: 'says why: because', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'gives a deadline or date: by …', uses: '\\bby\\b|before|until|deadline', flags: 'i' },
            { name: 'three questions', count: '\\?', min: 3 },
            { name: 'sentences: four to eight', sentences: [4, 8] },
          ],
          hints: [
            'One sentence of purpose: "I am reading my phone contract because I need to decide whether to switch plans by the end of the month."',
            'Then three questions on separate lines: cost, what I can do, what happens if I leave.',
          ],
          solution: 'I am reading my phone contract because I need to decide whether to switch plans by the end of the month.\n\nWhat does it cost each month, including fees?\nWhat happens if I cancel early?\nCan the company change the price during the term?',
          review: 'A strong answer has a real purpose with a reason and a deadline, and three specific questions the document could actually answer, such as cost, early-cancellation terms and price changes.',
          after: 'Purpose and questions. Now you are reading to find something, not just reading.',
        },
      },
      { pause: PAUSE },
      { say: 'Third, plan your reading. Hard documents take more than one sitting, and a plan keeps you from skipping the boring parts that hide the surprises.' },
      {
        say: 'You already know the order from lesson thirteen.',
        board: {
          title: 'Your reading plan',
          lines: ['Sitting 1: preview, then read headings and definitions', 'Sitting 2: read the numbers, dates and duties slowly', 'Mark: star duties, C for money, ? for questions', 'Sitting 3: write the brief from memory'],
        },
      },
      { say: 'Fourth, the shape of the brief itself. Decide it now, so your notes have somewhere to land as you read.' },
      {
        say: 'This is the shape. Copy it into a blank document today.',
        board: {
          title: 'The brief, in six parts',
          lines: ['1. Purpose (your sentence)', '2. The gist, in three sentences', '3. What it asks of me: duties, dates, dollars', '4. Words that matter', '5. Gaps and risks, then 6. Questions and next step'],
        },
      },
      {
        check: {
          ask: 'Why do you set up the brief’s six parts before you read?',
          replies: [
            'To make the document shorter',
            'So notes have a place to land while you read',
            'Because the document asks for it',
            'To avoid reading the details',
          ],
          right: 1,
          why: 'With the parts ready, every duty, date or gap you find goes straight into its place. Reading becomes sorting, which keeps your attention on the page.',
        },
      },
      {
        note: {
          prompt: 'Which document will you choose, and what decision or deadline is attached to it?',
          example: 'My apartment lease. I need to decide by June 30 whether to renew.',
        },
      },
      { say: 'In the next lesson, you read it and take it apart. Come with your document, a pencil, and your three questions.' },
    ],
    recap: [
      'Choose a real document of your own, three to fifteen pages, with a decision or deadline attached.',
      'Write a purpose (I am reading ___ because I need to ___ by ___) and three questions before you read.',
      'Plan your sittings and a marking code so you do not skip the dull parts.',
      'Set up the brief’s six parts first, so your notes have a place to land.',
    ],
    words: [
      { term: 'brief', means: 'A short document that tells a busy reader what a long one says and asks.' },
      { term: 'purpose statement', means: 'One sentence saying why you are reading and what you need to do with it.' },
      { term: 'reading plan', means: 'A schedule for reading a hard text in sittings, with a marking code.' },
      { term: 'redact', means: 'To black out or remove private details before sharing a document.' },
    ],
    homework: {
      deed: 'Project step 1: choose your document, write the purpose and plan',
      how: [
        '1. Choose a document of your own with a decision or deadline: a lease, an offer, a phone contract, a school policy.',
        '2. Make a copy to mark up, and put it in a folder with your brief.',
        '3. Write your purpose: I am reading ___ because I need to ___ by ___.',
        '4. Write three questions the document must answer.',
        '5. Write a reading plan with two or three sittings and a marking code.',
        '6. Open a blank document with the six parts of the brief as headings.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'eng103-15',
    title: 'Project: Read It and Take It Apart',
    minutes: 13,
    goals: [
      'Read your document in order and mark it with a code',
      'Turn each duty into who, what, when and what if',
      'Write the gist from memory, then fill the brief’s parts',
    ],
    steps: [
      {
        say: 'Today is the doing lesson. You read your document the way a professional does, and take it apart into the six parts of your brief.',
        board: {
          title: 'Lesson 15 · Take It Apart',
          lines: ['Read in the professional’s order', 'Mark it with a code', 'Turn each duty into a table row', 'Write the gist from memory'],
        },
      },
      { say: 'Start with the preview you know: title, date, who wrote it and for whom, then any summary and the headings. Two minutes. Then your three questions.' },
      { say: 'That preview is your map. Skip it, and every clause arrives with nowhere to land. Take the two minutes.' },
      {
        say: 'Now read with your marking code. Use the same marks every time, so you can find things later.',
        board: {
          title: 'The marking code',
          lines: ['★ a duty: you must, you shall', '$ money: an amount, a fee, a deadline to pay', '◯ a date or a number of days', '? something unclear, or missing', 'Underline a defined term the first time it appears'],
        },
      },
      { say: 'Defined terms deserve special care. When a document puts a word in capitals or quotes, like "Services" or "Term," it gives the word a special meaning.' },
      { say: 'Next, the table. Every duty becomes a row: who must do what, by when, and what happens if it is not done. This is where the document becomes usable.' },
      {
        say: 'Here is a clause from a phone contract, written for this class.',
        board: {
          title: 'A clause to take apart',
          lines: [
            'Early termination. If you cancel before the end of your',
            '24-month term, you will owe a fee of $10 for each month',
            'remaining, up to $240. Promotional credits end on cancellation.',
          ],
        },
      },
      {
        check: {
          ask: 'Which row of the duty table does this clause fill?',
          replies: [
            'Who: you. What: pay $10 per month left. When: if you cancel early. Cap: $240',
            'Who: the company. What: refund the fee. When: never',
            'Who: you. What: stay forever. When: always',
            'Who: nobody. What: nothing. When: nothing',
          ],
          right: 0,
          why: 'The clause makes you owe $10 for each remaining month if you cancel before the term ends, up to a limit of $240. The credits ending is a second consequence.',
        },
      },
      {
        solve: {
          title: 'The cost of leaving early',
          prompt: 'Under this clause, you cancel with 9 months left in the 24-month term. What fee do you owe? Type the dollar amount.',
          answer: 90,
          unit: 'dollars',
          accept: ['$90', '90.00'],
          hints: ['The fee is $10 for each month remaining.', 'Nine months remaining: 9 × 10. The cap of $240 is not reached.'],
          solution: '9 months × $10 = $90. The cap is $240, and 90 is below it, so the fee is $90 (and the promotional credits end).',
          after: 'Ninety dollars, and the credits end too. That is the kind of line your brief should carry.',
        },
      },
      { say: 'Notice the cap: it is the most this fee can ever reach. When a document sets a limit, a ceiling or a floor, put that number in your brief too.' },
      { say: 'Now turn a clause into a plain sentence for your brief. Short, true and specific. No legal words you cannot explain.' },
      {
        code: {
          kind: 'write',
          title: 'A Clause in Plain English',
          prompt: 'Here is another clause: "Autopay discount. A $10 monthly discount applies while you stay enrolled in autopay with a bank account. If a payment fails, the discount is removed for that month."\n\nWrite one or two plain sentences for your brief that say what it means for you.',
          starter: 'There is a discount for autopay under some conditions.',
          tests: [
            { name: 'one to three sentences', sentences: [1, 3] },
            { name: '15 to 50 words', words: [15, 50] },
            { name: 'mentions autopay', uses: 'autopay|automatic payment', flags: 'i' },
            { name: 'gives the $10 amount', uses: '\\$?10\\b', flags: 'i' },
            { name: 'says what happens if a payment fails', uses: 'fail|declin|miss|bounce|does not go through|doesn.t go through', flags: 'i' },
            { name: 'plain: no "hereinafter", "pursuant", "notwithstanding"', lacks: 'hereinafter|pursuant|notwithstanding|aforementioned', flags: 'i' },
          ],
          hints: [
            'Start with the benefit: you save $10 a month while you use autopay with a bank account.',
            'Then the catch: if a payment fails in a month, you lose the discount that month.',
          ],
          solution: 'I save $10 a month as long as I pay by autopay from a bank account. If a payment fails in a month, I lose the discount for that month.',
          review: 'A strong plain-English line gives the amount ($10 a month), the condition (autopay from a bank account) and the catch (a failed payment removes the discount for that month), in simple words.',
          after: 'Amount, condition, catch. Do that for every clause that matters, and the brief writes itself.',
        },
      },
      { pause: PAUSE },
      { say: 'When you finish, do the step from lesson one that people skip: close the document and recall. Say what it asks of you, aloud, in three sentences.' },
      {
        say: 'This is the gist test.',
        board: {
          title: 'The gist test',
          lines: ['Close the document', 'Three sentences: what it is, what it asks, what to watch for', 'Open it. What did you get wrong or miss?', 'Fix the brief, not just your memory'],
        },
      },
      {
        check: {
          ask: 'You cannot say the gist from memory. What does that tell you?',
          replies: [
            'You are a poor reader',
            'The document is probably wrong',
            'The reading is not finished: go back to the parts you missed',
            'You should skip the gist',
          ],
          right: 2,
          why: 'Recall shows exactly what has not stuck. Go back to those parts. This is not a failure; it is the test doing its job.',
        },
      },
      {
        explain: {
          ask: 'Explain why you turn each duty into a who-what-when-what-if row.',
          look: ['duty', 'when', 'deadline', 'what happens', 'usable'],
          model: 'It turns long legal sentences into something usable: who has to do what, by when, and what happens if it is not done. Then I can check my deadlines and costs at a glance.',
        },
      },
      { say: 'Next lesson, you check your reading against the document, and make the brief better. Bring your marked pages and your first draft.' },
    ],
    recap: [
      'Read in order, mark with a consistent code, and watch the defined terms.',
      'Turn each duty into who, what, when and what happens if not.',
      'Write each important clause as a plain sentence: amount, condition, catch.',
      'Do the gist test from memory, then fix what you missed.',
    ],
    words: [
      { term: 'defined term', means: 'A word a document gives a special meaning, often marked with capitals or quotation marks.' },
      { term: 'clause', means: 'One numbered or titled section of a contract.' },
      { term: 'cap', means: 'A limit on how much an amount can grow.' },
      { term: 'gist', means: 'The main point of something, in a few plain sentences.' },
    ],
    homework: {
      deed: 'Project step 2: mark your document and fill in the brief’s parts',
      how: [
        '1. Read your document in order: preview, headings, definitions, then the body.',
        '2. Mark it with your code: ★ duties, $ money, ◯ dates, ? unclear.',
        '3. Make a table with columns: who, what, when, what if.',
        '4. Write one plain sentence for each of your three most important clauses: amount, condition, catch.',
        '5. Do the gist test: close it and write three sentences from memory, then check.',
        '6. Put the pieces into your brief’s six parts.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'eng103-16',
    title: 'Project: Check Your Reading and Improve the Brief',
    minutes: 13,
    goals: [
      'Check every number and date in your brief against the source',
      'Catch overclaiming, slant and loose words in your own writing',
      'Turn an open gap into a clear question to ask',
    ],
    steps: [
      {
        say: 'You have a draft. Today you test it, the way you learned to test a reading of a poem, but with your own writing in the dock.',
        board: {
          title: 'Lesson 16 · Check and Improve',
          lines: ['Facts: every number and date', 'Meaning: could it be read another way?', 'Fairness: any slant or overclaim?', 'Gaps: turn them into questions'],
        },
      },
      { say: 'Professionals call this a proof check. Editors, auditors and paralegals all do it, and none of them trust their own first draft.' },
      {
        say: 'Four passes, each looking for one kind of mistake.',
        board: {
          title: 'Four passes',
          lines: ['1. Facts: tick each number against the source', '2. Meaning: shall, may, will, unless, except', '3. Fairness: loaded words, overclaims, what is left out', '4. Plain: read aloud, cut by one fifth'],
        },
      },
      { say: 'Pass one is simple and it matters most. Put your finger on every number, date and name in your brief and find it in the document. One by one.' },
      { say: 'Typos in numbers happen to everyone. A 6 becomes a 9, and the brief now says something false that you will believe because you wrote it.' },
      { say: 'Pass two is meaning. Check every may and shall in your own words. If the document says may and you wrote must, you changed a permission into a duty.' },
      {
        check: {
          ask: 'The document says "You may cancel with 30 days’ notice." Which line in your brief is accurate?',
          replies: [
            'You must cancel with 30 days’ notice',
            'You can cancel with 30 days’ notice',
            'You will be charged for 30 days',
            'You cannot cancel at all',
          ],
          right: 1,
          why: '"May" is a permission, so "can" keeps the meaning. "Must" turns a choice into a duty. The other two say something the document does not.',
        },
      },
      {
        say: 'Pass three is fairness, and it is about you. Your feelings about a contract leak into your words: terrible, ripoff, huge. Replace them with the facts.',
        board: { title: 'Mood words to facts', lines: ['"terrible" → what the clause actually says', '"a ton" → the amount, and the cap', '"or something" → look it up', '"probably" → check, or say you are unsure'] },
      },
      { say: 'Also look for overclaims. "They will charge me a ton" is a guess. "Canceling early costs $10 for each month left, up to $240" is a fact.' },
      {
        code: {
          kind: 'write',
          title: 'Fix a Weak Entry',
          prompt: 'Here is a weak entry from a draft brief: "The contract is terrible and they will charge me a ton if I leave. Autopay discount is $10 or something."\n\nRewrite it in two or three precise sentences. Use the facts: early cancellation costs $10 for each month left on the 24-month term, up to $240 (Section 7); the autopay discount is $10 a month (Section 9).',
          starter: 'The contract is terrible and they will charge me a ton if I leave. Autopay discount is $10 or something.',
          tests: [
            { name: 'two to three sentences', sentences: [2, 3] },
            { name: 'no loaded or vague words', lacks: 'terrible|a ton|or something|probably|ripoff|huge|awful', flags: 'i' },
            { name: 'gives the cancellation fee: $10 per month left, up to $240', uses: '240', flags: 'i' },
            { name: 'gives the autopay discount of $10', uses: '\\$10 (a|per|each) month|\\$10 monthly|\\$10 off|10 dollars', flags: 'i' },
            { name: 'cites where: section, clause or page', uses: 'section|clause|page', flags: 'i' },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Replace "terrible" and "a ton" with the fee: $10 for each month left, up to $240.',
            'Cite the places: Section 7 for the fee and Section 9 for the discount.',
          ],
          solution: 'Section 7 says canceling early costs $10 for each month left on the 24-month term, up to $240. Section 9 gives a discount of $10 a month while I use autopay.',
          review: 'A good revision replaces feelings and guesses (terrible, a ton, or something) with exact facts: the early-cancellation fee of $10 per remaining month capped at $240, and the $10 monthly autopay discount, each with its section number.',
          after: 'Exact numbers, exact places, no mood. Anyone could check that against the source.',
        },
      },
      { say: 'Pass four is reading aloud. Where you stumble, a reader will too. Mark those spots and rewrite them shorter. Aim to cut one fifth.' },
      { say: 'Then the gaps. In your first reading you put a question mark wherever something was unclear or missing. Each of those is now a question to ask.' },
      {
        say: 'A good question names the place and asks for one thing.',
        board: {
          title: 'A good question',
          lines: ['Names the section or page', 'Asks for one thing', 'Is polite and specific', 'Asks for the answer in writing'],
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Turn a Gap into a Question',
          prompt: 'The contract’s Section 12 says "prices may change." Write a short message of two to four sentences to the company asking exactly what that means. Name the section, ask one clear question, and be polite.\n\nIt must contain a question mark and ask for a written answer.',
          starter: 'Why can you change my price? That is not fair.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'names the section', uses: 'section 12|section twelve|clause 12', flags: 'i' },
            { name: 'asks a question', uses: '\\?' },
            { name: 'polite: please or thank you', uses: 'please|thank', flags: 'i' },
            { name: 'asks for a written answer', uses: 'in writing|by email|written|email|reply', flags: 'i' },
            { name: 'not hostile', lacks: 'not fair|unfair|ridiculous|scam|rip.?off', flags: 'i' },
          ],
          hints: [
            'Name the place: "Section 12 says prices may change."',
            'Ask one thing: how much notice do I get, and is there a limit on the increase?',
            'Please send the answer by email. Then thank them.',
          ],
          solution: 'Hello, I am reading my service agreement, and Section 12 says prices may change. How much notice would I get before a change, and is there a limit on how much the price can go up? Could you please answer by email? Thank you.',
          review: 'A good message names the section, asks one precise question (notice and any limit on the increase), requests a written reply, and stays polite and non-accusing.',
          after: 'Specific, polite and in writing. That question will get an answer.',
        },
      },
      {
        check: {
          ask: 'Your brief says the fee is $120, but the document says $210. Whose mistake is likely?',
          replies: [
            'The document’s, so keep $120',
            'Nobody’s; both can be right',
            'The company’s, so ask them',
            'Yours: a typo you must fix after rechecking the source',
          ],
          right: 3,
          why: 'When your copy and the source disagree, the source wins until proven otherwise. Recheck it, correct your brief, and only then ask someone if it is truly unclear.',
        },
      },
      {
        note: {
          prompt: 'Which of the four passes do you think will catch the most mistakes in your own draft, and why?',
          example: 'The facts pass, because I know I mix up numbers when I copy them quickly.',
        },
      },
      { say: 'Next time, the last step: finish your brief, redact it, and learn how to show it to the people who matter.' },
    ],
    recap: [
      'Check in four passes: facts, meaning, fairness, and plain reading aloud.',
      'Tick every number, date and name against the source; the source wins when copies disagree.',
      'Replace mood words and guesses with exact facts and the section they come from.',
      'Turn each gap into a polite, specific question that names the place and asks for an answer in writing.',
    ],
    words: [
      { term: 'proof check', means: 'Checking a finished draft against its source for errors before it is used.' },
      { term: 'overclaim', means: 'A claim stronger than the evidence supports.' },
      { term: 'precise', means: 'Exact, with the right number, name and place.' },
      { term: 'source', means: 'The original document or record a claim comes from.' },
    ],
    homework: {
      deed: 'Project step 3: check your brief in four passes and fix it',
      how: [
        '1. Pass 1, facts: tick every number, date and name in your brief against the document.',
        '2. Pass 2, meaning: check each shall, may and unless in your own words.',
        '3. Pass 3, fairness: replace each mood word with a fact, and cite the section.',
        '4. Pass 4, plain: read the brief aloud, mark every stumble, and cut one fifth.',
        '5. Turn every ? from your first reading into one polite question, with the section named.',
        '6. Save the corrected brief. Send a question only if the document is yours to ask about.',
      ].join('\n'),
    },
  },

  // ───────────────────────── 17 ─────────────────────────
  {
    id: 'eng103-17',
    title: 'Project: Finish, Show and Keep It',
    minutes: 13,
    goals: [
      'Finish the brief on one clean, redacted page',
      'Name the skill honestly on a résumé or in a portfolio',
      'Tell the story of your project in an interview',
    ],
    steps: [
      {
        say: 'This is the last lesson of ENG 103. You have a checked brief. Today you finish it, protect it and learn to show what you can do.',
        board: {
          title: 'Lesson 17 · Finish and Show',
          lines: ['Finish: one clean page', 'Protect: redact private details', 'Show: résumé, portfolio, interview', 'Keep: save it and look ahead'],
        },
      },
      { say: 'Finishing means trimming. The best brief fits on one page, because its reader has little time.' },
      {
        say: 'A finished page looks like this.',
        board: {
          title: 'The finished page',
          lines: ['A title and a date, and the document’s name', 'The purpose in a sentence, then the gist in three', 'A small table: duty, amount, date, what if', 'Gaps and questions; then your next step'],
        },
      },
      { say: 'Before you show it to anyone, redact. Remove your full name if you wish, addresses, account and phone numbers, and anything about other people.' },
      { say: 'Redact a copy, never the original. Replace each private detail with [REDACTED], save it as a new file, and keep the original private.' },
      {
        check: {
          ask: 'You want to put your brief in a portfolio. What do you do first?',
          replies: [
            'Post it as it is, so it looks real',
            'Redact private details and save a separate copy',
            'Delete the original document',
            'Add your account number as proof',
          ],
          right: 1,
          why: 'Account numbers, addresses and other people’s details do not belong in public. Redact a copy, deleting the words rather than boxing them in black, since a box can be copied out from under.',
        },
      },
      { say: 'Now, how to name the skill. Employers do not search for "read a lease." They search for what the skill does: analyze, summarize, clarify.' },
      {
        say: 'A résumé line has a simple formula, and it must be true.',
        board: {
          title: 'The résumé line',
          lines: ['Action verb + what you did + the result', 'Analyzed a 12-page lease and wrote a one-page brief', 'listing four deadlines and two open questions', 'Only claim what you really did'],
        },
      },
      { say: 'Never invent a number. If you read a six-page contract and wrote a one-page brief, say exactly that. Real and modest beats impressive and false.' },
      {
        code: {
          kind: 'write',
          title: 'Your Résumé Line',
          prompt: 'Write one résumé bullet, 15 to 40 words, about your brief. Start with a past-tense action verb (Analyzed, Summarized, Reviewed, Wrote, Compared…).\n\nName what the document was and one concrete result. Do not use "I" or "my".',
          starter: 'Did a project about a contract.',
          tests: [
            { name: 'starts with an action verb', uses: '^\\s*[-•*]?\\s*(Analyzed|Summarized|Reviewed|Wrote|Compared|Distilled|Translated|Produced|Created|Read|Condensed|Examined)\\b', flags: 'i' },
            { name: 'one sentence', sentences: [1, 1] },
            { name: '15 to 40 words', words: [15, 40] },
            { name: 'names the document: contract, lease, offer, policy, agreement, report', uses: 'contract|lease|offer|policy|agreement|report|handbook|letter', flags: 'i' },
            { name: 'a concrete result: page, deadlines, questions, clauses', uses: 'page|deadlines?|questions?|clauses?|costs?|fees?', flags: 'i' },
            { name: 'no "I" or "my"', lacks: '\\b(I|my|me)\\b' },
          ],
          hints: [
            'Start with a verb: "Analyzed a 12-page phone contract and wrote a one-page brief…"',
            'End with something concrete: "…that listed the fees, three deadlines and two questions for the company."',
          ],
          solution: 'Analyzed a 12-page service agreement and wrote a one-page plain-English brief listing its fees, three deadlines and two open questions.',
          review: 'A strong bullet begins with an action verb, names the real document, and ends in a concrete, true result (fees, deadlines, questions), without "I" or inflated claims.',
          after: 'Verb, document, result. Put it on your résumé, and mean it.',
        },
      },
      { pause: PAUSE },
      { say: 'In an interview, someone will ask: tell me about a time you had to understand something complicated. Your brief is your answer.' },
      {
        say: 'Answer in four beats, about a minute. This is called STAR.',
        board: {
          title: 'The STAR answer',
          lines: ['Situation: what document, and why it mattered', 'Task: what you had to find out', 'Action: what you did, step by step', 'Result: what you found, and what you did with it'],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Tell the Story in Your Own Words',
          prompt: 'Write your interview answer to "Tell me about a time you had to understand something complicated." Use your brief. Write 5 to 9 sentences in first person: the situation, what you needed to learn, what you did (at least two actions), and the result.',
          starter: 'I read a contract once.',
          tests: [
            { name: 'five to nine sentences', sentences: [5, 9] },
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'first person', uses: '\\bI\\b' },
            { name: 'at least two actions: read, marked, checked, wrote, asked, made', count: '\\bI (read|marked|checked|wrote|asked|made|compared|tested|listed|redacted|summarized|highlighted|sent|looked|found|turned)\\b', min: 2, flags: 'i' },
            { name: 'says the result', uses: 'result|as a result|ended up|so I|which (let|helped|meant)|learned|decided', flags: 'i' },
            { name: 'names the document', uses: 'contract|lease|offer|policy|agreement|report|handbook|letter', flags: 'i' },
          ],
          hints: [
            'Situation: "I had to decide whether to renew my lease, and it was twelve pages long."',
            'Action: "I read it in order, marked duties and dates, made a table, and checked every number against the source."',
            'Result: "As a result I found a renewal deadline I would have missed, and I asked the landlord two questions in writing."',
          ],
          solution: 'I had to decide whether to renew my lease, and the paperwork was twelve pages of dense language. I needed to know my costs, my deadlines and what I could change. I read it in order, marked every duty and date, and made a table of who owes what and when. I wrote a one-page brief, checked every number against the lease, and turned the unclear parts into two questions. As a result, I found a renewal deadline I would have missed, and I asked the landlord to clarify in writing. I still use the brief when I have to decide.',
          review: 'A strong STAR answer is specific and in first person: a real situation, a clear task, at least two concrete actions (reading in order, marking, a table, checking numbers, writing questions) and an honest result, in under two minutes.',
          after: 'Situation, task, action, result. Now you can say it in under a minute, and it is true.',
        },
      },
      {
        check: {
          ask: 'In the interview, which line best shows what you learned?',
          replies: [
            'I read it fast and trusted it',
            'Documents are boring, but I managed',
            'I now check every number against the source before I rely on a summary',
            'I will never sign anything again',
          ],
          right: 2,
          why: 'It names a habit you now have and shows you can transfer it. Employers hire people who can take what they learned and use it again.',
        },
      },
      { say: 'Where next? ENG 201 teaches research and argument, building claims like the ones you tested. ENG 202, Writing for Work, covers emails and reports.' },
      {
        explain: {
          ask: 'Explain in your own words how your project shows a skill an employer wants.',
          look: ['read', 'summary', 'accurate', 'deadline', 'questions'],
          model: 'It shows I can take a long, dense document, find what matters, check it for accuracy and explain it clearly to someone short on time, including the deadlines, the costs and the open questions.',
        },
      },
      { say: 'That is ENG 103. You read with a pencil, tested your readings, did it on real documents, and finished a piece of work you can keep. Well done.' },
    ],
    recap: [
      'Finish on one page: title, purpose, gist, a small table, gaps and questions, next step.',
      'Redact a copy before sharing, and keep the original private.',
      'A résumé line is action verb, document, true result. Never invent a number.',
      'Tell the project as STAR: situation, task, action, result, in about a minute.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your work that shows what you can do.' },
      { term: 'redact', means: 'To remove private details from a copy before sharing it.' },
      { term: 'action verb', means: 'A strong verb that starts a résumé line: analyzed, wrote, reviewed.' },
      { term: 'STAR', means: 'An interview method: Situation, Task, Action, Result.' },
    ],
    homework: {
      deed: 'Project step 4: finish, redact and show your brief',
      how: [
        '1. Cut the brief to one page: title, purpose, gist, table, gaps and questions, next step.',
        '2. Make a redacted copy: remove names, addresses and account numbers. Keep the original private.',
        '3. Read the finished page aloud once more, and fix any stumble.',
        '4. Write one résumé bullet: action verb, document, true result.',
        '5. Write your STAR answer in 5 to 9 sentences and say it aloud in under a minute.',
        '6. Show the redacted brief to one real person and ask what was unclear. Save everything in one folder.',
      ].join('\n'),
    },
  },
];

// The final test: twenty questions of its own, never asked by a lesson's check (the first ten on unit 1, the rest on units 2–4).
export const EXAM = [
  {
    "ask": "Before reading a chapter, what does it mean to preview it?",
    "replies": [
      "Read the last page first to learn the ending",
      "Skim headings, summaries and images to see its shape",
      "Underline every sentence that seems important",
      "Copy the chapter title into your notes"
    ],
    "right": 1,
    "why": "Previewing shows how the chapter is built, so you read with questions and know where each part fits."
  },
  {
    "ask": "Which annotation follows the lesson's advice?",
    "replies": [
      "Highlighting nearly every line in yellow",
      "Underlining whole paragraphs",
      "Writing '!!' beside key lines",
      "A short margin note in your own words: 'cost rises with rates'"
    ],
    "right": 3,
    "why": "Mark less and write more. A note in your own words shows you understood the point, which highlighting alone does not."
  },
  {
    "ask": "Which plan uses spaced review?",
    "replies": [
      "Ten minutes of self-testing on Monday, Wednesday and Thursday",
      "Rereading the chapter three times on Thursday night",
      "Highlighting the chapter once, very carefully",
      "Reading the chapter aloud the morning of the quiz"
    ],
    "right": 0,
    "why": "Spreading short self-tests over several days helps memory far more than cramming or rereading."
  },
  {
    "ask": "Which sentence is analysis?",
    "replies": [
      "The story follows a girl who moves to a new town.",
      "The narrator describes her first day at school.",
      "The repeated image of locked doors shows how shut out she feels.",
      "At the end of the story, she makes a friend."
    ],
    "right": 2,
    "why": "Analysis makes an arguable claim about how the text works and why. The others only report what happens."
  },
  {
    "ask": "Which sentence about a novel follows the convention for writing about literature?",
    "replies": [
      "The narrator was angry when his brother left.",
      "The narrator will be angry when his brother leaves.",
      "The narrator resents his brother for leaving.",
      "The narrator had been resenting his brother."
    ],
    "right": 2,
    "why": "Write about literature in the present tense, with a precise signal verb: the narrator resents."
  },
  {
    "ask": "A student writes, 'The theme of the story is loneliness.' What is the problem?",
    "replies": [
      "It names a topic, not a statement about people",
      "It is too specific to one character",
      "It is written as a full sentence",
      "It uses a quote from the story"
    ],
    "right": 0,
    "why": "Loneliness is a topic. A theme says something about it, such as: Loneliness can make people cling to the wrong friends."
  },
  {
    "ask": "'My backpack weighs a ton' is an example of…",
    "replies": [
      "simile",
      "personification",
      "symbol",
      "hyperbole"
    ],
    "right": 3,
    "why": "Hyperbole is exaggeration on purpose. No one believes the backpack weighs a ton; it stresses how heavy it feels."
  },
  {
    "ask": "Which line uses personification?",
    "replies": [
      "The rain fell like gravel on the roof.",
      "The old house groaned as the wind pushed at it.",
      "Her voice was a knife.",
      "I've told you a million times."
    ],
    "right": 1,
    "why": "Groaning is a human act given to the house. The first line is a simile, the third a metaphor, the fourth hyperbole."
  },
  {
    "ask": "In close reading, what comes after you notice a pattern in the words?",
    "replies": [
      "Ask what is odd and turn it into a claim",
      "Look up the author's life story",
      "Summarize the plot in order",
      "Count the lines of the poem"
    ],
    "right": 0,
    "why": "Close reading moves from noticing to a pattern, to what is strange about it, to a claim you can argue with quotes."
  },
  {
    "ask": "Why does the lesson say close reading also helps with leases and job offers?",
    "replies": [
      "Leases are often written as poems",
      "Offer letters rely on metaphors",
      "Small word choices in them can change what you agree to",
      "They are always shorter than poems"
    ],
    "right": 2,
    "why": "The same habit of noticing exact words catches a 'may' that should be a 'shall,' or a clause that quietly changes the deal."
  },
  {
    "ask": "In an argued text, where does the writer's real position usually appear?",
    "replies": [
      "In the first sentence, always",
      "In the title only",
      "Inside the concession",
      "After the last turn word, such as but or however"
    ],
    "right": 3,
    "why": "Writers often grant the other side first, then turn. What follows the last 'but' or 'however' is usually the writer's own view."
  },
  {
    "ask": "A writer argues, 'We should add a bus route, because more riders will come.' What does the argument assume?",
    "replies": [
      "Buses cost less than trains",
      "People will ride if a route exists",
      "The city has no buses now",
      "Riders would rather drive"
    ],
    "right": 1,
    "why": "The reason only works if a new route draws riders. Asking what must be true for a reason to work finds the assumption."
  },
  {
    "ask": "A report says a new schedule saves money but lengthens wait times. Which one-sentence summary is fair?",
    "replies": [
      "The new schedule saves money.",
      "The new schedule makes waits longer.",
      "The new schedule saves money at the cost of longer waits.",
      "The report studies a new schedule."
    ],
    "right": 2,
    "why": "A fair summary keeps the point and the catch: the gain and the cost. The others drop half, or say nothing."
  },
  {
    "ask": "Which word gives 'The council ___ the plan' the most negative slant?",
    "replies": [
      "rammed through",
      "approved",
      "passed",
      "adopted"
    ],
    "right": 0,
    "why": "'Rammed through' suggests force and unfairness. The other verbs are neutral words for the same vote."
  },
  {
    "ask": "A story about a new factory reports the jobs it adds but never its pollution. What kind of slant is this?",
    "replies": [
      "Loaded words",
      "Slant by what is included and left out",
      "Neutral reporting",
      "A fair concession"
    ],
    "right": 1,
    "why": "Slant can come from selection, not just word choice: the facts left out shape the reader's view."
  },
  {
    "ask": "Which wording best fits a reading that the evidence only partly supports?",
    "replies": [
      "The poem proves love is pointless.",
      "The poem clearly shows love always fails.",
      "The poem says nothing at all about love.",
      "The poem suggests love can fade over time."
    ],
    "right": 3,
    "why": "Say only as much as the evidence supports. 'Suggests' and 'can' qualify the claim; 'proves' and 'always' overclaim."
  },
  {
    "ask": "A lease says the landlord 'will repaint the unit.' What is the wise step?",
    "replies": [
      "Get the details, such as when, in writing",
      "Treat it as a permission, not a duty",
      "Ignore it; a lease cannot hold promises",
      "Assume the tenant must do the painting"
    ],
    "right": 0,
    "why": "A promise with 'will' needs checking. Ask by email for the details, so there is a record of what was agreed."
  },
  {
    "ask": "An offer gives a base salary of $52,000, paid in 26 paychecks. What is the gross pay on each check?",
    "replies": [
      "$1,000",
      "$4,333",
      "$2,000",
      "$5,200"
    ],
    "right": 2,
    "why": "Gross pay is before taxes: $52,000 ÷ 26 = $2,000 a check. Taxes and deductions come out after that."
  },
  {
    "ask": "A study finds that students who eat breakfast earn higher grades. Which claim goes too far?",
    "replies": [
      "Breakfast and higher grades go together in this group.",
      "The study found a link between the two.",
      "Other factors may explain part of the link.",
      "Eating breakfast causes students to earn higher grades."
    ],
    "right": 3,
    "why": "The study shows an association. Claiming cause needs more, since other factors, like sleep or income, could explain both."
  },
  {
    "ask": "When you must read a long report quickly, which part does the lesson say to read first?",
    "replies": [
      "The appendix of raw data",
      "The summary and conclusions",
      "The footnotes",
      "The methods section"
    ],
    "right": 1,
    "why": "Professionals read the summary and conclusions first, then the charts, then the details where they need them."
  }
];
