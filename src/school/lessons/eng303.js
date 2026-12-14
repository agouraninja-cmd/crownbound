// ENG 303 — Capstone: Your Portfolio. Professor Julian Thorne, the Bell Room
// (upstairs, in the bell tower). Five lessons that leave him with a real
// portfolio: plan it (who it is for, what goes in), the personal essay, the
// op-ed, the workshop and the revision, and publishing — where to send it,
// how to pitch an editor, how to proofread so no typo follows his name out the
// door. Builds on ENG 201 and ENG 202. The homework IS the portfolio.
// Shape: see ./index.js.

// Text is written as rows joined with newlines, so quotes need no escaping.
const lines = (...rows) => rows.join('\n');

const PAUSE = 'Questions? Ask me anything — hold V to talk, or type it. There are no foolish questions in the Bell Room.';

export const ENG303 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng303-1',
    title: 'Plan Your Portfolio',
    minutes: 14,
    goals: [
      'Decide who your portfolio is for, and what it must prove',
      'Choose three to six pieces: your best, not your most',
      'Frame each piece with a short note, and write a short intro',
    ],
    steps: [
      {
        say: "Welcome to the capstone. By the end of these five classes you'll have a portfolio: your best writing, gathered and ready to show.",
        board: {
          title: 'ENG 303 · Lesson 1: Plan Your Portfolio',
          lines: [
            'A portfolio: your best writing, gathered to show',
            'Who is it for? What must it prove?',
            '3 to 6 pieces: your best, not your most',
            'A short note on each, and an intro at the top',
          ],
        },
      },
      { say: "When I asked to write my first speech, nobody asked for my grades. They said, \"Show me something you wrote.\" That's a portfolio." },
      { say: 'Employers, schools, clients, investors — in the end they all ask: can this person think clearly and say it well? A portfolio answers before they ask.' },
      {
        say: 'First question, as always in my classes: who is it for? A portfolio for a job looks different from one for a school, or for your own business.',
        board: {
          title: 'Who is it for?',
          lines: [
            'A job: memos, reports, posts, a pitch',
            'A school: a personal essay, an analysis, research',
            'A business: website copy, a pitch, a newsletter',
            'Same writer, different shelf',
          ],
        },
      },
      { say: "For a job in real estate, they'd want a clear market summary, a property description, a crisp email. Not a sonnet. Save the sonnet for a date." },
      { say: 'For graduate school: an analysis paper and a personal essay. For your own business: a pitch, your About page, a newsletter to customers.' },
      {
        say: 'Second question: what must it prove? Pick three things you want a reader to believe about you. Each piece should prove at least one.',
        board: {
          title: 'What must it prove?',
          lines: [
            '"I write clearly about money and numbers."',
            '"I can persuade."',
            '"I can tell a true story people remember."',
            'Each piece proves at least one of these',
          ],
        },
      },
      {
        check: {
          ask: 'You are applying for a marketing internship. Which piece belongs in your portfolio?',
          replies: [
            'Your whole 40-page lab report from chemistry',
            'A product description you wrote that helped a small shop sell more',
            'A group chat with your friends about the weekend',
          ],
          right: 1,
          why: 'It fits the reader and proves a skill they need: persuasive writing with a result. Length and effort are not the point. Relevance is.',
        },
      },
      { say: 'Now the hard part: cutting. Three to six pieces. Your best, not your most. One weak piece makes a reader doubt the strong ones.' },
      { say: 'Lead with your strongest piece. Many readers open only the first one. Make the first one count.' },
      { say: 'And show some range: something persuasive, something personal, something professional. A writer who can change voices is rare.' },
      { pause: PAUSE },
      {
        say: 'Every piece needs a frame: two short lines saying what it is, who it was for, and what it did. Results speak loudest.',
        board: {
          title: 'Frame each piece',
          lines: [
            'What: "Op-ed, 650 words."',
            'For: "My town\'s weekly paper."',
            'Did: "The council put the issue on its next agenda."',
            'Two lines. Facts, not adjectives.',
          ],
        },
      },
      { say: 'A warning, especially for anyone in a family business: never put private information in a portfolio. Tenant names, deal numbers, client emails — out.' },
      { say: 'You can rewrite a real memo with invented names and rounded numbers, and say so: "Details changed for privacy." Readers respect that.' },
      {
        check: {
          ask: "You wrote a great lease summary at your family's firm. How can it go in your portfolio?",
          replies: [
            'Change the names and numbers, and note that details were changed for privacy',
            'Include it exactly as written, since it is your work',
            'Leave it out: work writing never belongs in a portfolio',
          ],
          right: 0,
          why: 'The skill is yours to show, but the details belong to the client. Disguise them and say so. If you are unsure, ask the firm first.',
        },
      },
      { say: 'Where does it live? Keep it simple: a shared folder of PDFs, a one-page website, or the Featured section of your LinkedIn profile.' },
      { say: 'Last, a short intro at the top. Three to five sentences: who you are, what you write, and what the reader will find here.' },
      { say: 'Skip the empty words: "passionate," "hard-working," "detail-oriented." Everyone says them, so they mean nothing. Show it in the work instead.' },
      {
        code: {
          kind: 'write',
          title: 'Write Your Intro',
          prompt: lines(
            'Write the short intro for the top of your portfolio: 3 to 5 sentences, in the first person. Say who you are, what kind of writing is here, and what a reader will find.',
            '',
            'No empty words: passionate, hard-working, detail-oriented, motivated, go-getter. Use one real detail instead.',
          ),
          starter: 'I am a passionate, hard-working and detail-oriented student who loves writing. Please look at my work.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'in the first person', uses: "\\b(I|I['’]m|my)\\b" },
            { name: 'no empty words', lacks: '\\b(passionate|hard[- ]?working|detail[- ]oriented|motivated|go[- ]getter)\\b', flags: 'i' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Sentence one: who you are, in plain words — what you study, where you work, your world.',
            'Sentence two: one specific thing you have done that shows how you write.',
            'Then: what pieces are here, and what the reader will get from them.',
          ],
          solution: lines(
            "I'm a business student who writes about buildings, money and the people in between.",
            "I grew up around my family's commercial real estate firm, where I learned to turn a messy rent roll into a one-page summary anyone could read.",
            "Here you'll find a market report, an op-ed, a personal essay and an investor pitch.",
            'Each one comes with a short note on who it was for and what it did.',
          ),
          review: 'A strong intro is specific and concrete: who the writer is, one real detail that shows their experience, what kinds of pieces follow, and why a reader should look. It avoids clichés and claims of good qualities, letting facts and the work itself make the case.',
          after: 'Notice how one real detail does more than three adjectives ever could. That is the whole art of the portfolio, in a sentence.',
        },
      },
      { say: 'Now the plan itself: a short list of each piece, and what it proves.' },
      {
        code: {
          kind: 'write',
          title: 'Your Portfolio Plan',
          prompt: lines(
            'List the 4 to 6 pieces you plan to include — ones you have now, or ones you will write in this class. One per line, strongest first.',
            '',
            'On each line: the piece, a dash, and what it proves. Include at least one persuasive piece (an op-ed, a pitch, a proposal or a speech). For example:',
            'Market summary — I make numbers clear',
          ),
          starter: lines('my essays', 'some stuff from work'),
          tests: [
            { name: '4 to 6 lines', count: '^\\s*\\S.*$', min: 4, max: 6, flags: 'm' },
            { name: 'each line says what it proves (after a dash or colon)', count: '[—–:]|\\s-\\s', min: 4 },
            { name: 'at least one persuasive piece', uses: '\\b(op-?ed|pitch|proposal|argument|persuasive|speech|letter to)', flags: 'i' },
          ],
          hints: [
            'Start with the piece you are proudest of. It goes first.',
            'For each piece, finish the sentence "This proves I can..." in a few words.',
            'Check your range: something persuasive, something personal, something professional.',
          ],
          solution: lines(
            'Investor pitch — I can persuade with numbers',
            'Market summary — I make complex data clear',
            'Op-ed on downtown offices — I can argue in public, fairly',
            'Personal essay — I can tell a true story honestly',
            'Analysis of "The Story of an Hour" — I read closely and think hard',
          ),
          review: 'A strong plan lists four to six specific pieces in a deliberate order, strongest first, each tied to a distinct skill it proves, with a range of persuasive, personal and professional writing matched to the reader it is meant for.',
          after: 'That list is your map for the rest of this class. The next three lessons fill its gaps.',
        },
      },
      {
        note: {
          prompt: 'Who is your portfolio for, first? Name the reader, and the three things you want them to believe about you.',
          example: 'A commercial real estate firm hiring an analyst. I want them to believe I write clearly about numbers, I can persuade, and I finish what I start.',
        },
      },
      {
        explain: {
          ask: 'Explain why a portfolio of four strong pieces beats one of twelve mixed ones.',
          look: ['best', 'weak', 'doubt', 'reader', 'first'],
          model: 'Readers judge a portfolio by its weakest piece as much as its best, and many only open the first one or two. Four strong pieces, matched to the reader and led by the best, prove the skill. Twelve mixed ones bury it and make the reader doubt.',
        },
      },
      { say: "Excellent. Homework: gather everything you've written that you're proud of into one folder. Then choose your three to six." },
      { say: "Next time: the personal essay. One moment from your life, told so honestly that a stranger feels it. It's harder than it sounds, and better." },
    ],
    recap: [
      'A portfolio is your best writing, gathered for one reader: a job, a school or a business.',
      'Decide what it must prove, and make every piece prove something.',
      'Three to six pieces, strongest first, with range: persuasive, personal, professional.',
      'Frame each piece in two lines — what, for whom, what it did — and keep private details out.',
      'Open with a short, specific intro. No empty words.',
    ],
    words: [
      { term: 'portfolio', means: 'A small collection of your best work, chosen and framed for a particular reader.' },
      { term: 'writing sample', means: 'One piece of your writing shown to prove a skill.' },
      { term: 'frame', means: 'A short note on a portfolio piece: what it is, who it was for, what it did.' },
      { term: 'range', means: 'Showing you can write in more than one voice or form.' },
      { term: 'cliché', means: 'A phrase used so often it no longer means much: "passionate", "hard-working".' },
    ],
    homework: {
      deed: 'Gather my best writing in one folder and choose my portfolio pieces',
      how: lines(
        '1. Make one folder, on your computer or in the cloud, called Portfolio.',
        '2. Gather everything you have written that you are proud of: essays, reports, posts, emails, pitches.',
        '3. Write down your reader and the three things your portfolio must prove.',
        '4. Choose three to six pieces. Put the strongest first. Note any gaps — the next lessons will help fill them.',
        '5. Remove any private details from work pieces (names, numbers, clients), and note that you did.',
        '6. Write a two-line frame for each piece: what, for whom, what it did.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng303-2',
    title: 'The Personal Essay',
    minutes: 15,
    goals: [
      'Choose one small, true moment instead of your whole life story',
      'Open inside the scene, with real sensory detail',
      'Reflect honestly: what changed, and what you understand now',
    ],
    steps: [
      {
        say: 'Welcome back. Today, the bravest writing there is: the personal essay. A true moment, a change, and the honesty to show both.',
        board: {
          title: 'Lesson 2: The Personal Essay',
          lines: [
            'One moment, not your whole life',
            'Open in the scene: show it',
            'The change: what shifted in you',
            'Reflection: what you understand now',
          ],
        },
      },
      { say: "You'll need one for applications, scholarships and fellowships, and sometimes for jobs. The Common App's personal essay allows up to 650 words." },
      { say: 'The biggest mistake is size. People try to fit their whole life in. The best essays zoom in on one moment, sometimes only a few minutes long.' },
      { say: "Not the championship game. Maybe the bus ride home after it. Not \"my trip abroad.\" Maybe the morning you got lost and had to ask for help." },
      {
        say: "A good moment has three things: you can still see it, something changed in you, and it's true. Drama is optional. Honesty isn't.",
        board: {
          title: 'A moment worth writing',
          lines: [
            'Small and specific: an hour, an afternoon',
            'Something changed in you, even a little',
            'You can still picture it clearly',
            'It need not be dramatic, only true',
          ],
        },
      },
      {
        check: {
          ask: 'Which topic is most likely to make a strong personal essay?',
          replies: [
            '"My whole high school career"',
            '"Why hard work is important"',
            '"The afternoon I had to tell a tenant her lease would not be renewed"',
          ],
          right: 2,
          why: 'It is one specific moment with real stakes and room for the writer to change. The others are too big or too abstract to show.',
        },
      },
      {
        say: "Now the opening. Don't announce. Don't define. Drop us right into the scene, in the middle of it.",
        board: {
          title: 'Open in the scene',
          lines: [
            'Not: "Ever since I was young, I have loved..."',
            'Not: "The dictionary defines courage as..."',
            'Yes: "The tenant\'s coffee had gone cold by the time',
            '  I found the words."',
            'Start as close to the moment as you can',
          ],
        },
      },
      { say: "Use your senses. What did you see, hear, smell? Name real things. Not \"a car.\" \"My grandfather's dented green pickup.\"" },
      { say: "Specific details are how readers trust you. Anyone can write \"it was hard.\" Only someone who was there knows the coffee had gone cold." },
      { say: 'And write it in your own voice. Not the voice you think a college wants: the one you use when you tell a friend what happened.' },
      { say: "Let's write an opening. Pick your moment, and drop me into it." },
      {
        code: {
          kind: 'write',
          title: 'Open in the Scene',
          prompt: lines(
            'Write the first lines of a personal essay about one real moment: about 4 to 8 sentences. Start inside the scene, in the first person: what you saw, heard or felt.',
            '',
            'No "Ever since I was young," and no dictionary definitions. Include at least one specific, sensory detail. Stay in the moment; explaining what it meant comes later.',
          ),
          starter: 'Ever since I was young, I have always loved business. The dictionary defines business as buying and selling. My family taught me a lot about it.',
          tests: [
            { name: 'starts in the scene, not with a cliché', lacks: "\\bever since I was (young|little|a (kid|child))|\\b(dictionary|webster)\\S* defin", flags: 'i' },
            { name: 'in the first person', uses: "\\b(I|I['’]m|I['’]d|my|me)\\b" },
            { name: 'between 4 and 10 sentences', sentences: [4, 10] },
            { name: '60 to 200 words', words: [60, 200] },
          ],
          hints: [
            'Close your eyes and stand in the moment. What is right in front of you?',
            'Begin with one concrete detail: an object, a sound, a sentence someone said.',
            'Stay inside that minute. Do not explain what it meant yet.',
          ],
          solution: lines(
            "The tenant's coffee had gone cold by the time I found the words.",
            "She sat across from me in my father's office, under the buzzing light he never fixed, holding the mug with both hands.",
            'Her bakery had been in our building for nine years.',
            'I had practiced the sentence in the car: the lease would not be renewed.',
            "Out loud, it sounded like someone else's voice.",
            'She nodded before I finished, as if she had known for weeks.',
          ),
          review: 'A strong opening begins inside a specific moment, uses concrete sensory details only someone who was there would know, stays in the scene rather than explaining it, and creates a question or tension that makes the reader want to keep going. It is honest and unforced.',
          after: 'Read it back. If I could draw the room from your words, you have done it.',
        },
      },
      { pause: PAUSE },
      {
        say: "Next, the change. Something in you shifted that day, maybe only a little. You understood something, or someone, differently. That's the essay's spine.",
        board: {
          title: 'The change and the reflection',
          lines: [
            'Show the scene: then',
            'Name the shift: what did you see differently?',
            'Reflect: what do you understand NOW?',
            'Then + now = a personal essay',
          ],
        },
      },
      { say: "And here's what makes an essay more than a story: reflection. Stepping back to say what you understand now that you didn't then." },
      { say: 'Then-you lived it. Now-you understands it. The essay is a conversation between the two of you.' },
      { say: 'Most of the words go to the scene. The reflection can be short, a paragraph or less. But without it, all you have is an anecdote.' },
      {
        check: {
          ask: 'What makes a personal essay different from simply telling a story?',
          replies: [
            'Reflection: the writer says what the moment means to them now',
            'It has to be about something dramatic',
            'It is always written in the third person',
          ],
          right: 0,
          why: 'A story shows what happened. A personal essay also steps back and reflects on what it meant: the "now" looking back at the "then."',
        },
      },
      { say: "A word on honesty. Don't make the moment bigger than it was. Don't tie it up with a perfect moral. Real change is messy, and readers can tell." },
      { say: "It's all right to admit you were wrong, or scared, or still unsure." },
      { say: "Admissions readers and hiring managers aren't looking for a hero. They're looking for a person: someone who notices, and grows." },
      { say: 'Now write the reflection for the moment you opened with.' },
      {
        code: {
          kind: 'write',
          title: 'Then and Now',
          prompt: lines(
            'Write the reflection paragraph for your essay: 3 to 7 sentences on what changed in you, and what you understand now that you did not then.',
            '',
            'Be honest. You do not need a perfect lesson; a true one is better. Avoid "I learned a valuable lesson" and "Everything happens for a reason."',
          ),
          starter: 'In the end, I learned a valuable lesson. Everything happens for a reason.',
          tests: [
            { name: 'no tidy clichés', lacks: '\\b(valuable lesson|everything happens for a reason|made me who I am)\\b', flags: 'i' },
            { name: 'looks back from now', uses: "\\b(now|today|since then|these days|still|I see|I understand|I know|I realize)\\b", flags: 'i' },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: '40 to 160 words', words: [40, 160] },
          ],
          hints: [
            'Try starting with "At the time, I thought..." and then "Now I..."',
            'Name one thing you see differently: about yourself, someone else, or how things work.',
            'Leave in what is still unsure. Honest beats neat.',
          ],
          solution: lines(
            'At the time, I thought the hard part was saying the words.',
            'Now I think the hard part was that she had seen it coming, and nobody had told her.',
            'I had treated the lease as a line on a spreadsheet, and she had lived it as nine years of early mornings.',
            'I still believe we made the right business decision.',
            'But since then, I have never let a tenant hear bad news last, or from a letter.',
          ),
          review: 'A strong reflection contrasts then and now, names a specific shift in understanding rather than a slogan, admits complexity or doubt where it exists, and connects to how the writer thinks or acts today. It avoids clichés and morals that are too tidy.',
          after: 'Put that after your opening scene and you have the heart of a personal essay. The middle is just the story of how you got from one to the other.',
        },
      },
      {
        note: {
          prompt: 'List three small, true moments from your own life that changed how you saw something. Circle the one you can picture most clearly.',
          example: 'The first rent check I deposited for my dad. The day an essay came back covered in red ink. The night I drove a friend home from the hospital.',
        },
      },
      {
        explain: {
          ask: 'Explain how to turn a real moment into a personal essay, from the first line to the last.',
          look: ['scene', 'detail', 'change', 'reflection', 'honest'],
          model: 'Pick one small, true moment. Open inside the scene with specific details, so the reader is there. Show what shifted in you. Then reflect: step back and say what you understand now that you did not then. Keep it honest — no bigger than it was, and no neat moral.',
        },
      },
      { say: "Beautiful work today. Homework: draft the whole essay, 500 to 650 words. Write it badly first. Fix it later. That's what drafts are for." },
      { say: 'Next time we turn outward: the op-ed. One argument about something happening now, aimed at the people who can change it.' },
    ],
    recap: [
      'Write about one small, true moment, not your whole life.',
      'Open inside the scene, with specific sensory details only you would know.',
      'Name what changed in you, even a little.',
      'Reflection is what makes it an essay: what you understand now that you did not then.',
      'Honest beats neat. No moral bigger than the moment.',
    ],
    words: [
      { term: 'personal essay', means: 'A short true piece about the writer’s own experience and what it means to them.' },
      { term: 'scene', means: 'A moment shown as it happened, with details, rather than summed up.' },
      { term: 'sensory detail', means: 'What could be seen, heard, smelled, tasted or touched.' },
      { term: 'reflection', means: 'The writer stepping back to say what the moment means now.' },
      { term: 'draft', means: 'An early version of a piece, written to be revised.' },
    ],
    homework: {
      deed: 'Draft a 500 to 650 word personal essay about one true moment',
      how: lines(
        '1. Pick the moment you circled: small, true, and one you can still see.',
        '2. Write the scene first, as fast as you can, with every detail you remember. Do not stop to fix anything.',
        '3. Then write the change: what shifted in you, that day or after.',
        '4. Then the reflection: what you understand now that you did not then.',
        '5. Cut the opening sentences until the essay starts inside the moment.',
        '6. Count the words. Aim for 500 to 650. Save it in your Portfolio folder.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng303-3',
    title: 'The Op-Ed',
    minutes: 15,
    goals: [
      'Build an op-ed around one argument and a news peg',
      'Answer the other side fairly, then make your call to action',
      'Write an opening and a thesis an editor would publish',
    ],
    steps: [
      {
        say: 'Welcome back. Today, public persuasion: the op-ed. The word comes from "opposite the editorial page," where newspapers printed outside voices.',
        board: {
          title: 'Lesson 3: The Op-Ed',
          lines: [
            'One argument, about something happening now',
            'Usually about 600 to 800 words',
            'Lede, thesis, evidence, the other side, the ask',
            'Signed: one line on who you are',
          ],
        },
      },
      { say: 'Many people think "op-ed" means "opinion editorial." It doesn\'t. It\'s the page opposite the editors\' own. Now you know something most people don\'t.' },
      { say: 'An op-ed makes one argument, about something happening now, for readers who can do something about it. One. Not three causes in a trench coat.' },
      { say: 'Most papers want about 600 to 800 words, and some ask for less. Always read their guidelines before you write a word.' },
      {
        say: "Here's the shape. It's a speech on paper. You already know most of it.",
        board: {
          title: 'The shape of an op-ed',
          lines: [
            'Lede: a hook tied to the news',
            'Thesis: your argument, by the second or third paragraph',
            'Evidence: two or three points, with facts',
            'The other side: answered fairly ("To be sure...")',
            'The close: what readers should do',
          ],
        },
      },
      { say: 'The lede is journalism\'s word for the opening. Tie it to the news: a vote next week, a report just out, a building just sold. That\'s the news peg.' },
      { say: 'Editors ask one question first: why now? A news peg answers it. Without one, even a brilliant piece waits at the bottom of the pile.' },
      {
        check: {
          ask: 'What is a "news peg" in an op-ed?',
          replies: [
            'The headline the editor writes for you',
            'A current event that makes your argument timely',
            'A quotation from a famous person',
          ],
          right: 1,
          why: 'It hooks your piece to something happening now: a vote, a report, an anniversary. It answers the editor\'s first question: why run this today?',
        },
      },
      { say: 'Then the thesis, said plainly: "The council should let owners turn empty offices into apartments."' },
      { say: 'By the second or third paragraph at the latest, a reader must know exactly what you are arguing. Editors cut pieces that keep them guessing.' },
      { say: 'That will be our example: empty offices downtown, and a vote on letting their owners turn them into homes. Real cities are debating exactly this.' },
      { say: 'Evidence: two or three points, each with a fact a reader could check. Name your source: "According to the city\'s own housing report..."' },
      { say: 'And never, ever invent a number. Editors check. One false fact, and your name is worth less for years.' },
      { pause: PAUSE },
      {
        say: 'Now the move that separates an op-ed from a rant: the other side. Name the best objection, fairly. Then answer it.',
        board: {
          title: 'Answering the other side',
          lines: [
            '"To be sure, conversions are expensive, and',
            '  not every office building can become homes."',
            '"But the buildings that can..."',
            'Grant what is true. Then show why you still win.',
          ],
        },
      },
      { say: '"To be sure" is the classic phrase. It means: I hear you, and you\'re partly right. It earns trust. Then "But" brings it home.' },
      {
        check: {
          ask: 'Why should an op-ed answer the strongest objection to its own argument?',
          replies: [
            'It shows fairness, earns trust and clears the doubt already in readers\' minds',
            'Editors require at least one quotation from opponents',
            'It makes the piece longer, and length looks serious',
          ],
          right: 0,
          why: 'Readers already have the objection in their heads. Answer it fairly and you remove it, and show you are someone worth trusting.',
        },
      },
      { say: 'The close is a call to action, and a specific one. "Come to Tuesday\'s council meeting." "Write to your council member." Leave readers something to do.' },
      { say: 'Then sign it with one line on who you are and why you know this. "Sam Reyes is a student who works in his family\'s real estate firm." Ethos.' },
      { say: "Let's write the top of an op-ed: the lede and the thesis." },
      {
        code: {
          kind: 'write',
          title: 'Lede and Thesis',
          prompt: lines(
            'Write the first two paragraphs of an op-ed on a real issue in your town, your school or your industry. Or use ours: the council votes next week on letting owners turn empty offices into apartments.',
            '',
            'Paragraph one: a lede tied to the news. Paragraph two: your thesis, one clear argument. Leave a blank line between the two paragraphs. No "In this article I will..."',
          ),
          starter: 'In this article I will talk about housing. Housing is a very important topic that affects everyone in many ways.',
          tests: [
            { name: 'two paragraphs', paragraphs: [2, 2] },
            { name: 'no "In this article I will..."', lacks: '\\bin this (article|essay|piece|op-?ed)\\b|\\bI will (talk|write|argue|discuss)\\b', flags: 'i' },
            { name: 'tied to the news: says when', uses: '\\b(today|tonight|tomorrow|soon|upcoming|this (week|month|year|spring|summer|fall|winter)|next (week|month|year)|last (week|month|year)|recently|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\\b', flags: 'i' },
            { name: '60 to 180 words', words: [60, 180] },
          ],
          hints: [
            'Start with the news: what is happening, and when? Add one picture of why it matters.',
            'Paragraph two opens with your argument in one sentence: "The council should..."',
            'Then one sentence that previews your two or three reasons.',
          ],
          solution: lines(
            'Next Tuesday, the city council votes on whether owners may turn empty downtown offices into apartments. Walk down Main Street after six and you can see why the vote matters: floor after floor of dark windows, above a street that used to be busy until midnight.',
            '',
            'The council should vote yes. Letting owners convert the right buildings would bring people back downtown, fill empty floors with tenants who pay rent, and add homes without paving a single new field.',
          ),
          review: 'A strong opening ties the piece to a specific, current event (the news peg) with a concrete image, then states one clear, arguable thesis early in the second paragraph, ideally with a preview of the reasons. It sounds like a confident person, not a school essay, and never announces what it is about to do.',
          after: 'An editor reading that knows in ten seconds what you argue and why it matters now. That is what gets an op-ed read past its first line.',
        },
      },
      { say: 'Now the paragraph that wins over the doubters.' },
      {
        code: {
          kind: 'write',
          title: 'To Be Sure',
          prompt: lines(
            'Write the "other side" paragraph for your op-ed: 3 to 6 sentences.',
            '',
            'State the strongest objection fairly, the way someone who holds it would say it. Grant what is true in it. Then answer it, turning with "But," "Still" or "Yet."',
          ),
          starter: 'Some people disagree with this, but they are wrong.',
          tests: [
            { name: 'names the other side', uses: "\\b(to be sure|critics|opponents|skeptics|detractors|the other side|of course|granted|admittedly|it is true|it['’]s true|true enough|fair point|understandabl\\w*|(some|many|others)( \\w+)? (say|argue|worry|warn|fear|believe|think|object|point out))\\b", flags: 'i' },
            { name: 'answers it ("But", "Still", "Yet" or "However")', uses: '\\b(but|still|yet|however)\\b', flags: 'i' },
            { name: 'treats them fairly: no insults', lacks: '\\b(stupid|idiots?|ridiculous|clueless|foolish)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
          ],
          hints: [
            'Write the objection the way its smartest supporter would. Start with "To be sure," or "Critics argue that..."',
            'Grant the part that is true. It costs you nothing, and it earns trust.',
            'Then turn with "But..." and show why your argument still holds.',
          ],
          solution: lines(
            'To be sure, converting offices is not cheap, and not every building can do it.',
            'Some floors are too deep for windows to reach every bedroom, and plumbing a building made for desks costs real money.',
            'But the vote does not force any owner to convert.',
            'It only lets the owners of buildings that work make the choice.',
            'Where the numbers do not add up, nothing changes; where they do, downtown gets new neighbors.',
          ),
          review: 'A strong paragraph states the most serious objection fairly and specifically, concedes what is genuinely true in it, and then answers it with a concrete reason rather than dismissal. The tone stays respectful, so a reader who disagrees still feels heard.',
          after: 'A reader who disagrees will finish that paragraph thinking, "Fair enough." That is the most persuasive thought an opponent can have.',
        },
      },
      {
        note: {
          prompt: 'Pick an issue you care about that is in the news right now. Write the news peg, your thesis in one sentence, and the strongest objection.',
          example: 'Peg: the school board votes in March on later start times. Thesis: high schools should start at 8:30. Objection: buses and sports schedules would all have to change.',
        },
      },
      {
        explain: {
          ask: 'Explain the parts of an op-ed, from the first line to the signature.',
          look: ['peg', 'thesis', 'evidence', 'objection', 'action'],
          model: 'It opens with a lede tied to a news peg, so it is timely. The thesis comes early, in one clear sentence. Then two or three points of evidence with real facts, a fair answer to the strongest objection, and a call to action. It ends with a one-line bio saying why the writer knows the subject.',
        },
      },
      { say: "Bravo. Homework: draft a full op-ed, about 600 words, on something you care about that's in the news. Then read it aloud and cut whatever drags." },
      { say: "Next time: the workshop. You'll give feedback, take feedback, and learn the one secret of all good writing. It's revision. It's always revision." },
    ],
    recap: [
      'An op-ed makes one argument about something happening now, usually in 600 to 800 words.',
      'The lede ties it to a news peg; the thesis comes by the second or third paragraph.',
      'Two or three points of evidence, each with a fact a reader could check. Never invent one.',
      'Answer the strongest objection fairly — "To be sure..." — then turn with "But."',
      'Close with a specific call to action, and sign it with one line on who you are.',
    ],
    words: [
      { term: 'op-ed', means: 'An opinion piece by an outside writer; named for the page opposite the editorial page.' },
      { term: 'lede', means: 'Journalism’s word for the opening of a piece.' },
      { term: 'news peg', means: 'The current event that makes a piece timely.' },
      { term: 'thesis', means: 'The one main argument of a piece, stated plainly.' },
      { term: 'counterargument', means: 'The strongest objection to your argument, which you state fairly and answer.' },
      { term: 'call to action', means: 'The specific thing you ask readers to do.' },
    ],
    homework: {
      deed: 'Draft a 600-word op-ed on one issue in the news that I care about',
      how: lines(
        '1. Pick one issue that is in the news now, where you know something real: your town, your school, your industry.',
        '2. Find two or three facts you can source: a public report, a news article, the city\'s own numbers. Write down where each came from.',
        '3. Write the lede (tied to the news) and the thesis (one sentence) first.',
        '4. Add two or three paragraphs of evidence, the "to be sure" paragraph, and a close with one call to action.',
        '5. Add a one-line bio at the end. Read it all aloud and cut anything that drags. Aim for about 600 words.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng303-4',
    title: 'Workshop and Revise',
    minutes: 14,
    goals: [
      'Give feedback that is specific, kind and useful',
      'Take feedback without defending, and spot what matters',
      'Revise from big to small, with a written plan',
    ],
    steps: [
      {
        say: "Welcome back. Today's secret, and it is the only one: good writing isn't written. It's rewritten.",
        board: {
          title: 'Lesson 4: Workshop and Revise',
          lines: [
            'Giving feedback: specific, kind, useful',
            'Taking feedback: listen, thank, decide',
            'Revise from big to small',
            'Cut whatever does not earn its place',
          ],
        },
      },
      { say: "Every speech I ever wrote went through eight, ten, twelve drafts. The first was always bad. That isn't failure. That's the process." },
      { say: 'A workshop is where writers trade drafts and help each other see. Writing classes, writing groups and good offices all run some version of it.' },
      {
        say: "First, giving feedback. The goal isn't to judge. It's to show the writer what their words did to a reader.",
        board: {
          title: 'Giving feedback',
          lines: [
            'Start with what works, specifically',
            'Describe your experience: "I got lost here"',
            'Point to the exact spot',
            'Ask questions: "What do you want me to feel here?"',
            'Big issues before commas',
          ],
        },
      },
      { say: 'Start with what works, and be specific. Not "Good job." Instead: "Your first line made me want to keep reading."' },
      { say: 'Describe, don\'t prescribe. "I got confused in the second paragraph" is gold. "Rewrite it like this" takes the pen out of their hand.' },
      { say: 'Point to the exact spot: quote it, or name the paragraph. "Some parts drag" helps nobody. "The third paragraph repeats the first" helps a lot.' },
      { say: 'And big before small. Writing tutors call them higher-order concerns — the argument, the structure, clarity — and lower-order ones, like commas.' },
      {
        check: {
          ask: 'Which comment helps a writer most?',
          replies: [
            '"Nice job, I liked it!"',
            '"This needs work."',
            '"In the second paragraph I lost track of who was speaking. Could you name her?"',
          ],
          right: 2,
          why: 'It says where, it says honestly what happened to the reader, and it ends with a question the writer can act on. The others give the writer nothing to use.',
        },
      },
      { say: "Now try it. Here's a short draft. Write feedback the writer could actually use." },
      {
        code: {
          kind: 'write',
          title: 'Give Useful Feedback',
          prompt: lines(
            'A classmate wrote this opening for an op-ed:',
            '',
            '"Parking downtown is a big problem. There are many issues with it. The city should do something about parking because it is a problem for many people and businesses and it has been a problem for a long time."',
            '',
            'Write feedback in 3 to 6 sentences: one specific strength, one problem pointed at an exact spot (quote it, or name the sentence), and one question or suggestion. Skip the empty "good job."',
          ),
          starter: 'Good job! I liked it.',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'points to an exact spot (a quotation, or "the second sentence")', uses: '["“][^"”]{3,}["”]|\\b(first|second|third|last|opening|final|closing)( (two|three|few))? (sentences?|lines?|paragraphs?)\\b', flags: 'i' },
            { name: 'asks a question or suggests something', uses: '\\?|\\b(maybe|could|might|try|what if|consider)\\b', flags: 'i' },
            { name: 'no empty "good job"', lacks: '\\b(good|great|nice) job\\b', flags: 'i' },
          ],
          hints: [
            'Find one thing that truly works, even if it is small: the topic, the energy, the sense that it matters.',
            'Find where you lost interest or got confused. Quote those words, or name that sentence.',
            'Turn the problem into a question: "What is one moment that shows...?"',
          ],
          solution: lines(
            'You picked a topic almost everyone downtown cares about, which is a strong start.',
            'But the second and third sentences repeat the first without adding anything: "a big problem," "many issues" and "a problem for many people" all say the same thing.',
            'What is one specific moment that shows the problem — a delivery truck with nowhere to stop, or a shop losing customers?',
            'If you open with that picture and say what the city should do, readers will know right away why to keep going.',
          ),
          review: 'Strong feedback names a specific strength, pinpoints a real problem by quoting or locating it (here: vague, repeated wording, no concrete example and no clear ask), explains its effect on a reader, and offers a question or suggestion that leaves the writer in charge. It is kind in tone and useful in substance.',
          after: 'If you got that note, you would know exactly what to do tomorrow. That is the test of good feedback: the writer can act on it.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the harder half: taking feedback. Your draft feels like your child. Someone just told you your child is confusing in paragraph two.',
        board: {
          title: 'Taking feedback',
          lines: [
            'Listen. Do not explain or defend.',
            'Say "Thank you," and mean it',
            'Ask questions to understand',
            'Look for patterns: two readers, same spot = real',
            'Then YOU decide what to change',
          ],
        },
      },
      { say: "Rule one: don't defend. If you have to explain what you meant, the page didn't say it. That's useful news, not an insult." },
      { say: 'Rule two: look for patterns. If two readers stumble at the same sentence, the problem is real — even if their fixes are wrong.' },
      { say: "Rule three: you decide. Feedback is information, not orders. It's your name on the piece." },
      {
        check: {
          ask: 'A reader says your ending feels rushed. What is the best first response?',
          replies: [
            '"Well, I had a word limit, so..."',
            '"Thank you. Where did it start to feel rushed?"',
            '"Other people liked the ending."',
          ],
          right: 1,
          why: 'Thank them, then ask a question that helps you see what they saw. Explaining or defending shuts the door on the very information you need.',
        },
      },
      {
        say: "Now revision. Not proofreading: that comes last. Revision means seeing again. Big to small.",
        board: {
          title: 'Revise from big to small',
          lines: [
            '1. Ideas: is the argument or story clear?',
            '2. Structure: is everything in the best order?',
            '3. Paragraphs: does each one do one job?',
            '4. Sentences and words: cut and sharpen',
            '5. Last of all: proofread',
          ],
        },
      },
      { say: "Write a revision plan before you touch a word: three to five changes, biggest first. Otherwise you'll polish commas in a paragraph you later cut." },
      { say: "And be brave about cutting. Writers call it killing your darlings: a lovely sentence that doesn't serve the piece still has to go." },
      { say: 'Cut the padding too. "Due to the fact that" is "because." "In order to" is "to." "Very" and "really" rarely help. Let\'s practice.' },
      {
        code: {
          kind: 'write',
          title: 'Cut It Down',
          prompt: lines(
            'This announcement is padded. Revise it to under 50 words without losing a single fact: the park is messy, there is a cleanup, the date, the time, the place, and what to bring.',
            '',
            'Cut phrases like "due to the fact that", "in order to", "at this point in time", "very" and "really".',
          ),
          starter: 'At this point in time, we would really like to let everyone know that, due to the fact that the park has become very messy, we are going to be holding a cleanup event. It is going to take place on Saturday, April 12, at 9 a.m., at Riverside Park, and in order to help out you should really try to bring gloves.',
          tests: [
            { name: 'under 50 words', words: [10, 49] },
            { name: 'keeps the date and the time', uses: '(?=[\\s\\S]*April 12)(?=[\\s\\S]*\\b9\\b)', flags: 'i' },
            { name: 'keeps the place and the gloves', uses: '(?=[\\s\\S]*Riverside)(?=[\\s\\S]*gloves)', flags: 'i' },
            { name: 'no padding', lacks: '\\b(due to the fact that|in order to|at this point in time|very|really)\\b', flags: 'i' },
          ],
          hints: [
            'Find each padded phrase and replace it: "due to the fact that" becomes "because" or "so".',
            'Delete "very" and "really". Then delete "we would like to let everyone know that".',
            'Lead with the event: what, when, where, and what to bring. Two short sentences can carry it all.',
          ],
          solution: 'Riverside Park has gotten messy, so we are holding a cleanup on Saturday, April 12, at 9 a.m. Please bring gloves.',
          review: 'A strong revision keeps every fact (the messy park, the cleanup, Saturday April 12 at 9 a.m., Riverside Park, gloves), drops all the padding and leads with the event. It reads in a single breath and still sounds friendly, not curt.',
          after: 'Sixty-odd words became about twenty, and nothing was lost. Readers will thank you without knowing why.',
        },
      },
      {
        note: {
          prompt: 'Write a revision plan for your op-ed or personal essay: three to five changes, biggest first.',
          example: '1. Move my thesis up to paragraph two. 2. Cut the third reason; it is weak. 3. Add a real number to point two. 4. Make the close one clear ask. 5. Proofread aloud.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should revise from big to small, and not start by fixing commas.',
          look: ['big', 'structure', 'argument', 'cut', 'commas'],
          model: 'Big changes — the argument, the order, whole paragraphs — can wipe out sentences entirely. If I polish commas first, I may polish a paragraph I later cut. So I fix ideas and structure first, then paragraphs, then sentences and words, and proofread last.',
        },
      },
      { say: 'Splendid. Homework: trade drafts with one real person. Give them feedback, take theirs, and write your revision plan.' },
      { say: 'Next time, our last: publishing. Where your writing can go, how to send it, and how to proofread so no typo follows you there.' },
    ],
    recap: [
      'Good writing is rewritten: every strong piece went through many drafts.',
      'Give feedback that is specific: what works, where you got lost, and a question.',
      'Take feedback without defending; look for patterns; then you decide.',
      'Revise from big to small — ideas, structure, paragraphs, sentences — and proofread last.',
      'Cut padding: "because", not "due to the fact that".',
    ],
    words: [
      { term: 'workshop', means: 'A session where writers read each other’s drafts and give feedback.' },
      { term: 'feedback', means: 'A reader’s honest account of what a draft did to them, and what might help.' },
      { term: 'revision', means: 'Seeing a draft again and changing what matters: ideas, structure, paragraphs.' },
      { term: 'higher-order concerns', means: 'The big issues in a draft — argument, structure, clarity — fixed before the small ones.' },
      { term: 'padding', means: 'Words that take up space without adding meaning.' },
      { term: 'killing your darlings', means: 'Cutting a sentence you love because it does not serve the piece.' },
    ],
    homework: {
      deed: 'Trade drafts with one person, give and get feedback, write a revision plan',
      how: lines(
        '1. Choose one draft: your personal essay or your op-ed.',
        '2. Trade with one real person: a classmate, a friend, someone at work.',
        '3. Give them feedback: one strength, one exact spot where you got lost, one question.',
        '4. Take theirs: listen, say thank you, ask what you need to understand. Do not defend.',
        '5. Write a revision plan: three to five changes, biggest first. Then make the first one.',
        '6. The Purdue OWL (link below) has free guides to every stage of the writing process, revising included.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng303-5',
    title: 'Publish',
    minutes: 15,
    goals: [
      'Choose where a piece belongs: your own site, LinkedIn, an application or a publication',
      'Pitch a piece to an editor in a short, clear email',
      'Proofread so nothing embarrassing goes out with your name on it',
    ],
    steps: [
      {
        say: "Our last class. Today your writing leaves the room. A piece no one reads is a diary. Let's get yours read.",
        board: {
          title: 'Lesson 5: Publish',
          lines: [
            'Where: your own site, LinkedIn, an application, a publication',
            'How: follow the guidelines; pitch briefly',
            'Before you send: proofread like a hawk',
            'Then: send it. Really.',
          ],
        },
      },
      {
        say: "Where a piece belongs depends on who you want to reach. The same question as always: who's the audience?",
        board: {
          title: 'Where it can go',
          lines: [
            'Your own blog or site: full control, a small start',
            'LinkedIn: a post or article for people in your field',
            'Applications: your personal essay, tailored to each',
            "A publication: a campus or town paper, a trade magazine",
            'One piece can go more than one place, in the right order',
          ],
        },
      },
      { say: "Your own blog or site is fully yours. Free tools make one easy to start. The audience begins small, but it's a home for your portfolio." },
      { say: 'LinkedIn reaches people in your field. A short post on what you learned from a real deal can travel further than you would expect.' },
      { say: 'A publication — the campus paper, your town\'s paper, a magazine for your industry — brings readers and a stamp of credibility. Ethos, borrowed.' },
      { say: 'One catch. Most publications want work that has not appeared anywhere else, and your own blog counts. So pitch the paper first.' },
      {
        check: {
          ask: "You wrote an op-ed and want it in your town's paper and on your blog. In what order?",
          replies: [
            'Post it on your blog first, then send it to the paper',
            'Pitch the paper first; post it on your blog after it runs or is turned down',
            'Send it to five papers at once',
          ],
          right: 1,
          why: 'Most editors want pieces that have not run anywhere, and many expect to be the only paper considering it. Pitch one at a time; your blog can have it afterward.',
        },
      },
      { say: 'Now the pitch to an editor. Find the guidelines first; most opinion pages post them. Many want the text pasted into the email, not attached.' },
      {
        say: "The email itself is short. Editors are busy. Make every line answer a question they would ask.",
        board: {
          title: 'A pitch email',
          lines: [
            'Subject: the topic, and why it is timely',
            'What the piece argues, in one sentence',
            'Why now, and why you',
            'The word count; the piece pasted below',
            'Thank them. Keep it short.',
          ],
        },
      },
      { say: 'Use the editor\'s name if you can find it. "To whom it may concern" sounds like a form letter, and editors get hundreds of those.' },
      { pause: PAUSE },
      { say: 'Your turn. Write the pitch for the op-ed you drafted last time. Short, clear, and impossible to misunderstand.' },
      {
        code: {
          kind: 'write',
          title: 'Pitch an Editor',
          prompt: lines(
            'Write a pitch email to an opinion editor for the op-ed you drafted, or for the office-to-apartments piece.',
            '',
            'Start with a "Subject:" line. Greet the editor by name; say what the piece argues and why now; say who you are; give the word count. Keep it to 60 to 150 words, not counting the op-ed itself.',
          ),
          starter: lines('To whom it may concern,', '', 'I wrote an article. Please publish it.', '', 'Thanks'),
          tests: [
            { name: 'has a Subject: line', uses: '^\\s*Subject:', flags: 'im' },
            { name: 'greets a person, not a form letter', lacks: 'to whom it may concern|dear sir or madam|dear editor', flags: 'i' },
            { name: 'gives the word count', uses: '\\d+[\\s-]*words?\\b', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Subject line first: the topic, and why it is timely.',
            'Body: one sentence on what it argues and why now; one sentence on who you are.',
            'Close: the word count, that it has not been published anywhere and is pasted below, and thanks.',
          ],
          solution: lines(
            "Subject: Op-ed: Let downtown's empty offices become homes (council votes Tuesday)",
            '',
            'Dear Ms. Lin,',
            '',
            'On Tuesday, the city council votes on whether owners may turn empty downtown offices into apartments. My 640-word op-ed argues the council should say yes: it would bring people back to Main Street and add homes without new sprawl.',
            '',
            "I'm a business student who has worked in my family's commercial real estate firm, where I have seen those empty floors up close.",
            '',
            'The piece is pasted below and has not been published anywhere else. Thank you for considering it.',
            '',
            'Sam Reyes',
          ),
          review: 'A strong pitch is short and complete: a clear subject line with the topic and news peg, the editor greeted by name, the argument in one sentence, why it is timely, the writer\'s relevant credibility, the word count, a note that it is unpublished, and thanks. It is polite, confident and free of filler.',
          after: 'An editor can say yes to that in under a minute. That is exactly what you want them to be able to do.',
        },
      },
      {
        say: 'Before anything leaves your hands: proofread. Spell-check is a smoke alarm, not a firefighter. It misses mistakes that are real words.',
        board: {
          title: 'Proofread like a hawk',
          lines: [
            'Wait a day if you can: fresh eyes',
            'Read it ALOUD, or let your computer read it to you',
            'Change the font, or print it: it will look new',
            'Check every name, number, date and link',
            "Watch the twins: their/there, its/it's, your/you're",
          ],
        },
      },
      { say: 'Read it aloud. Your ear catches what your eye skips. Or let the computer read it to you: Word, and most phones, can do that.' },
      { say: 'Change how it looks: a new font, a bigger size, or a printout. Your brain stops filling in what it expects to see.' },
      { say: "Check names and numbers twice. A misspelled editor's name or a wrong vote date costs you more than any comma." },
      {
        check: {
          ask: 'Why does spell-check miss "Their are three reasons"?',
          replies: [
            'Spell-check never checks the first word of a sentence',
            '"Their" is a real word, just the wrong one here',
            'It is not actually a mistake',
          ],
          right: 1,
          why: 'Spell-check mostly asks, "Is this a word?" Their, there and they\'re are all words. Only a reader who understands the sentence catches the wrong one.',
        },
      },
      { say: "Let's prove it. Here's a paragraph with mistakes a spell-checker would mostly wave through. Find them." },
      {
        code: {
          kind: 'write',
          title: 'Catch the Twins',
          prompt: lines(
            'This paragraph has five mistakes: four wrong "twin" words (their/there, its/it\'s, your/you\'re) and one misspelled day of the week.',
            '',
            'Fix all five. Change nothing else.',
          ),
          starter: "Their are three reasons the council should vote yes. Its time to bring people back downtown, and your going to see the difference by spring. The empty floors could become homes, and there owners are ready. The vote is on Tuseday.",
          tests: [
            { name: '"There are three reasons"', uses: '^\\s*There are three reasons' },
            { name: '"It\'s time"', uses: "\\bIt['’]s time|\\bIt is time" },
            { name: '"you\'re going to see"', uses: "\\byou['’]re going|\\byou are going", flags: 'i' },
            { name: '"their owners"', uses: '\\btheir owners\\b' },
            { name: 'Tuesday spelled right', uses: '\\bTuesday\\b' },
          ],
          hints: [
            'Read it aloud slowly. For each their/there, ask: a place, an owner, or "they are"?',
            "Its means belonging to it; it's means it is. Your means belonging to you; you're means you are.",
            "The five: Their → There, Its → It's, your → you're, there owners → their owners, Tuseday → Tuesday.",
          ],
          solution: "There are three reasons the council should vote yes. It's time to bring people back downtown, and you're going to see the difference by spring. The empty floors could become homes, and their owners are ready. The vote is on Tuesday.",
          review: "A correct answer fixes all five errors — There are, It's time, you're going, their owners, Tuesday — and changes nothing else. A good proofreader can explain each fix by meaning: their shows ownership, there points to a place or opens a sentence, and it's and you're are short for it is and you are.",
          after: 'Five errors, and a spell-checker alone would likely have flagged only the misspelled day. Grammar checkers catch some of the rest, but not all, and not always. Your eyes and your ears are the last line of defense.',
        },
      },
      { say: 'A last check before you press Send: the right person, their name spelled right, the right attachment or link, and a subject line that says what it is.' },
      { say: "And then — this is the hard part — send it. Nervous is normal. Every published writer has a pile of no's taller than their pile of yeses." },
      { say: 'If an editor says no, or says nothing for a week or so, thank them and offer the piece elsewhere. Timely pieces cannot wait forever.' },
      {
        note: {
          prompt: 'Choose one piece from your portfolio and one place for it to go this week. Write the piece, the place, and the day you will send it.',
          example: 'My op-ed on downtown offices. The town paper\'s opinion editor. Sending Thursday morning, after one more read aloud.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would proofread an important piece before sending it, and why spell-check is not enough.',
          look: ['aloud', 'names', 'numbers', 'their', 'spell-check'],
          model: 'I would wait a day if I could, then read it aloud slowly, or have the computer read it to me. I would change the font or print it so it looks new, and check every name, number, date and link. Spell-check is not enough because it mostly checks that words exist — "their" and "there" are both words, so it misses the wrong one.',
        },
      },
      { say: "You came in with pieces. You leave with a portfolio, a plan for where it goes, and the habits of a real writer. I'm proud of you." },
      { say: "Homework: proofread one piece aloud, then publish it or send it to one real reader. Go on. I'll be listening for good news from down the mountain." },
    ],
    recap: [
      'Choose where a piece goes by who you want to reach: your site, LinkedIn, an application, a publication.',
      'Pitch a publication first; most want work that has not appeared anywhere else.',
      'A pitch email is short: subject, the argument, why now, who you are, the word count, thanks.',
      'Proofread aloud, in a new font, and check every name, number, date and link.',
      'Spell-check misses the twins: their/there, its/it\'s, your/you\'re. Then send it.',
    ],
    words: [
      { term: 'pitch email', means: 'A short email offering a piece to an editor.' },
      { term: 'guidelines', means: 'A publication’s posted rules for what it accepts and how to send it.' },
      { term: 'exclusive', means: 'Offering a piece to only one publication at a time.' },
      { term: 'proofreading', means: 'The last, careful check for errors in spelling, words, names and numbers.' },
      { term: 'homophones', means: 'Words that sound alike but differ in meaning and spelling: their, there, they’re.' },
    ],
    homework: {
      deed: 'Proofread one piece aloud and send it to an editor or one real reader',
      how: lines(
        '1. Choose one finished piece from your portfolio.',
        '2. Proofread it: read it aloud, change the font, and check every name, number, date and link.',
        '3. Pick the place: your own site, LinkedIn, an application, or a publication. If a publication, read its guidelines first.',
        '4. If you are pitching an editor, write the short pitch email and paste the piece below it.',
        '5. Send it — or post it, or hand it to one real reader and ask what they think.',
        '6. Write down where it went and when. Check back in a week.',
      ),
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng303-6',
    title: 'Practice: The Scene That Shows',
    minutes: 13,
    goals: [
      'Tell summary from scene in your own drafts',
      'Turn a flat summary into a short scene with concrete detail',
      'Choose the one moment in a story that deserves a scene',
    ],
    steps: [
      {
        say: `Unit one took you from plan to publish. Unit two is practice. Today we sharpen the personal essay: the scene that shows.`,
        board: {
          title: 'ENG 303 · Lesson 6: The Scene That Shows',
          lines: [
            'Summary tells: it covers time fast',
            'Scene shows: one moment, slowed down',
            'Strong essays use both, on purpose',
            'Today: turn summary into scene',
          ],
        },
      },
      { say: `Most first drafts of a personal essay are all summary. "I worked hard and learned a lot." True, and no reader feels a thing.` },
      {
        say: `A scene is one moment, slowed down, so the reader is there with you. It has a place, a time, a person, and something that happens.`,
        board: {
          title: 'What a scene has',
          lines: [
            'A place you can see',
            'A time: "the Tuesday before finals"',
            'People who act and speak',
            'A detail only you would know',
            'Something changes by the end',
          ],
        },
      },
      { say: `Summary still matters. It carries the reader across the boring parts. Use summary to move, and scene to land the moments that count.` },
      {
        check: {
          ask: 'Which line is scene, not summary?',
          replies: [
            'Work at the café taught me patience over that long summer.',
            'At 6:40 the espresso machine hissed, and a man in a gray suit said, "I said oat milk."',
            'I had many hard customers and grew a lot as a person.',
          ],
          right: 1,
          why: 'It has a time, a sound, a person and his exact words. You are in the café. The other two tell you about the summer from far away.',
        },
      },
      {
        say: `Here is the worked example. Watch how one summary sentence becomes a scene of four.`,
        board: {
          title: 'Summary → scene',
          lines: [
            'Summary: "My dad taught me to drive. It was stressful."',
            'Scene: the empty church lot, Sunday, 7 a.m.',
            'His hand flat on the dashboard. "Easy. Easy."',
            'I braked too hard; his coffee hit the floor.',
            'He laughed. That was the moment I stopped shaking.',
          ],
        },
      },
      { say: `Notice the detail only that writer would know: the coffee, the hand on the dashboard. Generic details make generic essays.` },
      { say: `The mistake people really make: a scene that never ends. If a scene runs past a page, ask what it is for, and cut to the moment that changes.` },
      { say: `Now you do one. Take the summary on your desk and make it a scene. Use your senses, and let someone speak.` },
      {
        code: {
          kind: 'write',
          title: 'Make the Summary a Scene',
          prompt: lines(
            'Turn this summary into a scene of 5 to 9 sentences: "My first day at the new job was overwhelming, but a coworker helped me."',
            '',
            'Put us in one place at one moment. Include at least one line of dialogue in quotation marks and one exact number or time. Do not use the word "overwhelming."',
          ),
          starter: 'My first day at the new job was overwhelming, but a coworker helped me.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'someone speaks (a line in quotation marks)', uses: '["“][^"”]{3,}["”]' },
            { name: 'an exact number or time', uses: '\\d' },
            { name: 'shows instead of saying "overwhelming"', lacks: 'overwhelm', flags: 'i' },
          ],
          hints: [
            'Pick one moment: the first hour, a register that froze, a phone ringing that nobody answered.',
            'Add one sense besides sight: a sound, a smell, the heat of a kitchen.',
            'Let the coworker say one short line, word for word, and end on what changed for you.',
          ],
          solution: lines(
            'At 9:15 on my first morning, the register froze with eleven people in line.',
            'I pressed the same gray button four times while the woman at the front tapped her card on the counter.',
            'My face went hot.',
            'Then Rosa slid in beside me, smelling of coffee grounds, and said, "Hold the two keys together. It hates everyone at first."',
            'The screen blinked back to life.',
            'I rang up the woman, and Rosa winked and went back to the grill.',
            'For the rest of that week, I watched how she moved, and I copied it.',
          ),
          review: 'A strong scene stays in one place and moment, uses concrete detail (a time, a number, a sound or smell), lets a person speak in their own words, shows the feeling through action rather than naming it, and ends on a change.',
          after: 'Now the reader was there with you. That is what a scene does that a summary cannot.',
        },
      },
      { say: `One more, on your own work. Which moment in your own essay deserves a scene? Usually it is the turn: the instant you saw something new.` },
      {
        check: {
          ask: 'Your essay covers four years of playing in a band. Where should the one big scene go?',
          replies: [
            'Spread evenly over all four years, a line for each month',
            'The night the band broke up, when you saw what you had really learned',
            'A list of every song you ever played',
          ],
          right: 1,
          why: 'Give the slowed-down scene to the turning point. Summary can carry the four years; the scene lands the meaning.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Find one summary sentence in a piece of your own. Write the moment it hides: where, when, who spoke, and one detail only you know.',
          example: '"I learned to lead." Hides: the parking lot after the lost game, 9 p.m., Jay crying, me handing him my jacket.',
        },
      },
      {
        say: `Check your own draft the way an editor would. Mark every line that is summary in one color and scene in another.`,
        board: {
          title: 'Check your own essay',
          lines: [
            'Highlight summary in one color, scene in another',
            'Is the turning point a scene?',
            'Does every scene end on a change?',
            'Is there a detail only you would know?',
          ],
        },
      },
      { say: `If the page is all one color, you have found your revision. All summary reads like a report; all scene reads like a diary with no point.` },
      { say: `And one honest warning: a true story still has people in it. Change a name, or ask first, before you put someone else's private moment in print.` },
      { say: `Good work. Next time we practice the op-ed against a real clock.` },
    ],
    recap: [
      'Summary covers time quickly; a scene slows one moment down so the reader is there.',
      'A scene has a place, a time, people who act and speak, and a detail only you know.',
      'Give your one big scene to the turning point, and let summary carry the rest.',
      'Check your draft by marking summary and scene in two colors.',
    ],
    words: [
      { term: 'scene', means: 'One moment told slowly, with place, action and speech, so the reader seems to be there.' },
      { term: 'summary', means: 'Telling that covers a stretch of time quickly, without slowing down.' },
      { term: 'concrete detail', means: 'A specific thing that can be seen, heard, smelled or counted.' },
      { term: 'turning point', means: 'The moment in a story when something changes for the writer.' },
    ],
    homework: {
      deed: 'Rewrite one summary in your essay as a scene of five or more sentences',
      how: lines(
        '1. Open the personal essay in your portfolio, or any true story you have written.',
        '2. Mark summary in one color and scene in another (a highlighter, or two text colors).',
        '3. Find the turning point. If it is only summary, rewrite it as a scene: place, time, a spoken line, a detail only you know.',
        '4. Cut one stretch of summary the essay does not need.',
        '5. Save both versions so you can see the difference.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng303-7',
    title: 'Practice: The Op-Ed on Deadline',
    minutes: 13,
    goals: [
      'Find a news peg that makes your op-ed timely',
      'Write an opening that ties the peg to your argument in two sentences',
      'Plan a full op-ed in under fifteen minutes',
    ],
    steps: [
      {
        say: `Today we practice the op-ed the way it is really written: fast, because the news will not wait for you.`,
        board: {
          title: 'ENG 303 · Lesson 7: The Op-Ed on Deadline',
          lines: [
            'Editors want op-eds while the topic is news',
            'The news peg: why this, why now',
            'A plan in fifteen minutes, a draft in an hour',
            'Today: peg, opening, outline',
          ],
        },
      },
      { say: `Speed is a skill, and it comes from habit, not talent. A plan you can make in fifteen minutes is what lets you write while it still matters.` },
      { say: `You wrote an op-ed in lesson three. Now the pressure. A story breaks on Monday; by Thursday the editors have moved on.` },
      {
        say: `The news peg is the thing in the news your piece hangs on. A vote, a report, a season, an anniversary. It answers "why now?"`,
        board: {
          title: 'Kinds of news peg',
          lines: [
            'A decision: a vote, a new law, a budget',
            'A report or new numbers',
            'An event: a storm, a closing, an opening',
            'A date: a season, an anniversary, a deadline',
          ],
        },
      },
      { say: `If you know a topic well, keep a short list of pegs coming up: budget hearings, the start of school, tax season. Then you are ready before the news.` },
      {
        check: {
          ask: 'You want to argue for more late buses at your college. Which is the strongest news peg?',
          replies: [
            'Buses have existed for more than a hundred years',
            'The board votes on next year’s transit budget next Tuesday',
            'You personally dislike waiting',
          ],
          right: 1,
          why: 'A vote next week makes the piece timely and gives readers something to do. The others are true, but they do not answer why now.',
        },
      },
      {
        say: `Here is a worked opening. Two sentences: the peg, then your argument. Nothing else until the reader knows both.`,
        board: {
          title: 'Peg, then argument',
          lines: [
            '"On Tuesday the board votes on next year\'s transit budget.',
            'It should fund buses after 9 p.m., because night-class',
            'students are walking two miles home in the dark."',
            'Peg + position + the reason, in two sentences',
          ],
        },
      },
      { say: `The mistake people really make: three paragraphs of background before the point. An editor reading on a phone stops after one.` },
      {
        say: `Then the outline, fast. Op-eds have a steady shape; most papers want about 600 to 800 words.`,
        board: {
          title: 'The fifteen-minute plan',
          lines: [
            '1. Peg and position (two sentences)',
            '2. Reason one, with a fact or number',
            '3. Reason two, with a person or story',
            '4. The best objection, answered fairly',
            '5. What readers should do, and by when',
          ],
        },
      },
      { say: `Your facts must be real and checkable. Note where each number comes from as you plan. An editor will ask, and a wrong number ends the piece.` },
      { say: `Your turn. Write the opening of an op-ed on deadline. Two or three sentences: the peg, your position, one reason.` },
      {
        code: {
          kind: 'write',
          title: 'Write the Opening on Deadline',
          prompt: lines(
            'The news: your city council votes this Thursday on closing the public library on Sundays to save money.',
            '',
            'Write the opening of an op-ed in 2 or 3 sentences. Name the peg (the vote and when it is), take a clear side with "should" or "must," and give one reason with a specific number.',
          ),
          starter: 'Libraries have a long and interesting history going back to ancient times.',
          tests: [
            { name: '2 or 3 sentences', sentences: [2, 3] },
            { name: 'names the vote', uses: '\\bvot', flags: 'i' },
            { name: 'names when (a day of the week)', uses: '\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tonight|tomorrow)\\b', flags: 'i' },
            { name: 'takes a side', uses: '\\b(should|must)\\b', flags: 'i' },
            { name: 'gives a number', uses: '\\d' },
            { name: 'no history lesson up front', lacks: 'ancient', flags: 'i' },
          ],
          hints: [
            'Start with the vote itself: who votes, on what, and when.',
            'Say plainly what the council should do.',
            'Give one reason with a number: how many people use the library on Sundays, or how little it saves.',
          ],
          solution: lines(
            'On Thursday the city council votes on closing the public library on Sundays to save money.',
            'It should vote no, because Sunday is the only day many working parents can bring their kids, and last year more than 300 people came through the doors each Sunday.',
            'The savings would cover less than one percent of the budget gap.',
          ),
          review: 'A strong opening names the peg (the Thursday vote) at once, takes a clear position, and backs it with a specific, checkable number, all before any background.',
          after: 'Peg, position, reason, in three sentences. An editor reading that on a phone knows exactly what she is getting.',
        },
      },
      {
        check: {
          ask: 'You find a great statistic but cannot find where it came from. What do you do?',
          replies: [
            'Use it anyway; it sounds right',
            'Leave it out, or find a source you can cite',
            'Round it up so it sounds stronger',
          ],
          right: 1,
          why: 'Every number in an op-ed must be checkable. If you cannot source it, it does not go in. Editors fact-check, and readers remember a wrong number.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is a news peg, and why does an editor care about it?',
          look: ['now', 'timely', 'news', 'reason'],
          model: 'A news peg is the current event a piece hangs on: a vote, a report, a date. Editors care because it answers "why should readers care about this now?" Without one, the piece can run any time, so it often runs never.',
        },
      },
      { say: `One more trap: a peg goes stale. If the vote was last month, your opening must change, or the piece will read as old news.` },
      { say: `Editors also ask what makes you the person to write it. One line works: you ride that bus, you work at that library, you studied that law.` },
      { say: `Practice tip: once a week, read the local news and write just a peg and a position for one story. Two sentences. It builds the reflex.` },
    ],
    recap: [
      'A news peg is the current event your op-ed hangs on; it answers "why now?"',
      'Open with the peg and your position in two sentences, before any background.',
      'Plan fast: peg, two reasons, the best objection answered, and a call to act.',
      'Every number must be real and sourced, or it stays out.',
    ],
    words: [
      { term: 'news peg', means: 'The current event that makes a piece timely.' },
      { term: 'on deadline', means: 'Written to be finished by a fixed, near time, usually set by an editor.' },
      { term: 'fact-check', means: 'To confirm that every name, number and claim in a piece is true and sourced.' },
      { term: 'call to action', means: 'The specific thing a piece asks readers to do.' },
    ],
    homework: {
      deed: 'Find a real news peg and write an op-ed opening and outline on it',
      how: lines(
        '1. Read one local news site or paper for ten minutes.',
        '2. Pick one story you have an opinion about. Write down the peg: what is happening, and when.',
        '3. Write a two-sentence opening: the peg, then your position and one reason.',
        '4. Write the five-line outline: two reasons, the best objection, and what readers should do.',
        '5. Next to each fact, write where it came from. Strike anything you cannot source.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng303-8',
    title: 'Practice: Cutting to the Word Count',
    minutes: 12,
    goals: [
      'Cut a draft to a strict word limit without losing its point',
      'Find the four kinds of words that can almost always go',
      'Check that a cut draft still says what you meant',
    ],
    steps: [
      {
        say: `Every place you send work has a limit. An op-ed page says 700 words. A scholarship says 500. Today you practice cutting to fit.`,
        board: {
          title: 'ENG 303 · Lesson 8: Cutting to the Word Count',
          lines: [
            'Limits are real: editors and forms enforce them',
            'Cut the words, keep the point',
            'Four kinds of words that can usually go',
            'Then check: does it still say what you meant?',
          ],
        },
      },
      { say: `Online application forms often stop you at the limit, mid-sentence. Some readers stop reading at it. Over the limit is never safe.` },
      {
        say: `Start big. Before you cut words, ask whether a whole paragraph can go. One cut paragraph saves more than fifty cut adverbs.`,
        board: {
          title: 'Cut from big to small',
          lines: [
            '1. A paragraph that repeats another',
            '2. A sentence that only warms up',
            '3. A phrase that says a word\'s job in five',
            '4. Single words that add nothing',
          ],
        },
      },
      {
        say: `Then the small cuts. These four kinds of words can almost always go.`,
        board: {
          title: 'Four kinds of words to cut',
          lines: [
            'Hedges: really, very, quite, somewhat, kind of',
            'Throat-clearing: "I think that", "It is important to note"',
            'Doubles: "each and every", "final outcome"',
            'Long phrases: "due to the fact that" → "because"',
          ],
        },
      },
      {
        check: {
          ask: 'Which version says the same thing in the fewest words?',
          replies: [
            'In my opinion, I really think that the plan is very good.',
            'The plan is good.',
            'It is important to note that the plan is a good plan.',
          ],
          right: 1,
          why: 'Your name is on it, so it is already your opinion. "Really," "very" and "It is important to note" add length, not meaning.',
        },
      },
      { say: `Worked example. "Due to the fact that we were in a situation where we had no money" is fifteen words. "Because we were broke" is four.` },
      { say: `The mistake people really make: cutting the specific detail and keeping the filler. Cut "very," never the name, the number or the place.` },
      { say: `Your turn. This paragraph is 80 words. Bring it to 45 or fewer, keeping every fact.` },
      {
        code: {
          kind: 'write',
          title: 'Cut It to 45 Words',
          prompt: lines(
            'Cut this paragraph to 45 words or fewer. Keep the facts: the food bank, the 120 families, Saturdays, the need for drivers.',
            '',
            'Cut the hedges, the throat-clearing and the long phrases.',
          ),
          starter: 'I think that it is really important to note that, due to the fact that the food bank on Elm Street is currently in a situation where it is serving more than 120 families each and every Saturday, there is a very real and quite urgent need at this point in time for more volunteers who are able and willing to drive, and I would personally like to kindly ask that you very seriously consider helping out if you can.',
          tests: [
            { name: '45 words or fewer', words: [null, 45] },
            { name: 'keeps the 120 families', uses: '\\b120\\b' },
            { name: 'keeps Saturdays', uses: 'saturday', flags: 'i' },
            { name: 'keeps the need for drivers', uses: '\\bdriv', flags: 'i' },
            { name: 'hedges cut ("really", "very", "quite")', lacks: '\\b(really|very|quite)\\b', flags: 'i' },
            { name: 'no "due to the fact that"', lacks: 'due to the fact', flags: 'i' },
          ],
          hints: [
            'Delete "I think that it is really important to note that" first. Nothing is lost.',
            '"Due to the fact that" becomes "because." "At this point in time" becomes "now."',
            'Try: The Elm Street food bank serves more than 120 families every Saturday, and it needs volunteer drivers...',
          ],
          solution: 'The Elm Street food bank now serves more than 120 families every Saturday, and it urgently needs volunteer drivers. If you can drive for even one Saturday a month, please sign up.',
          review: 'A strong cut keeps every fact (the food bank, 120 families, Saturdays, drivers) and the ask, and removes the hedges, throat-clearing, doubles and long phrases.',
          after: 'Under half the length and nothing lost. The ask is actually stronger now.',
        },
      },
      {
        check: {
          ask: 'You must cut 100 words from a 600-word scholarship essay. Where should you look first?',
          replies: [
            'Delete every adjective in the essay',
            'A paragraph or sentence that repeats a point already made',
            'Shrink the font so it looks shorter',
          ],
          right: 1,
          why: 'Cut from big to small. A repeated paragraph is often 80 words at once. Word counts are counted, not measured by how the page looks.',
        },
      },
      { say: `Now check your own work. Read the cut version cold, the next day if you can. Does it still say what you meant? Did any sentence lose its subject?` },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three words or phrases you lean on too often in your own writing. Next to each, write what you will use instead.',
          example: '"really" → cut it. "in order to" → "to". "I feel like" → say the thing.',
        },
      },
      { say: `Your word processor counts words for you: in Google Docs it is under Tools, Word count; in Word it shows at the bottom of the window.` },
      {
        say: `Before you send anything, run this quick check on the cut draft.`,
        board: {
          title: 'After the cut',
          lines: [
            'Under the limit, counted by the tool',
            'Every name, number and place still there',
            'Every sentence still has a subject and a verb',
            'The point is in the first paragraph',
          ],
        },
      },
      { say: `One last thing about limits: under is fine, but far under wastes your chance. Aim for ninety to a hundred percent of the limit.` },
      { say: `Keep your own list of habit words. Every writer has them, and searching for them takes two minutes before you send anything.` },
    ],
    recap: [
      'Cut from big to small: repeated paragraphs first, then sentences, phrases, words.',
      'Hedges, throat-clearing, doubles and long phrases can almost always go.',
      'Keep the specifics: names, numbers and places are what make writing worth reading.',
      'Reread the cut version cold to be sure it still says what you meant.',
    ],
    words: [
      { term: 'word limit', means: 'The most words a publication, form or editor will accept.' },
      { term: 'hedge', means: 'A word that softens a claim without adding meaning, like "really" or "somewhat".' },
      { term: 'throat-clearing', means: 'Opening words that delay the point, like "It is important to note that".' },
      { term: 'redundancy', means: 'Saying the same thing twice, as in "each and every" or "final outcome".' },
    ],
    homework: {
      deed: 'Cut one portfolio piece by 20 percent, keeping every fact',
      how: lines(
        '1. Pick a piece from your portfolio and note its word count.',
        '2. Work out a target 20 percent shorter (a 600-word piece becomes 480).',
        '3. Cut from big to small: a repeated paragraph, then warm-up sentences, then long phrases, then hedges.',
        '4. Search your draft for your habit words and cut or replace them.',
        '5. Read the new version aloud the next day. Save both versions with their word counts.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng303-9',
    title: 'Practice: The Proofreader’s Eye',
    minutes: 12,
    goals: [
      'Catch the errors spell-check misses',
      'Check names, numbers, dates and links against their sources',
      'Run a short proofreading checklist on your own work',
    ],
    steps: [
      {
        say: `Lesson five gave you the proofreading habits. Today you put them to work on a messy draft, the way a copy editor would.`,
        board: {
          title: 'ENG 303 · Lesson 9: The Proofreader’s Eye',
          lines: [
            'Spell-check catches misspellings, not wrong words',
            'Names, numbers, dates and links: check each one',
            'One pass per kind of error',
            'Today: a real proofread, and a checklist',
          ],
        },
      },
      { say: `Why it matters: a reader who finds one typo starts hunting for more, and stops trusting the rest. A hiring manager may stop reading.` },
      {
        say: `Spell-check is a good first pass, but it only knows if a word exists. These are real words in the wrong place, and it waves them through.`,
        board: {
          title: 'What spell-check misses',
          lines: [
            'their / there / they\'re · its / it\'s',
            'your / you\'re · then / than · affect / effect',
            'form / from · manger / manager · loose / lose',
            'A missing word: "I going to the meeting"',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: [
            'The company lost it’s best client, and then they’re profits fell.',
            'The company lost its best client, and then its profits fell.',
            'The company lost its best client, and than there profits fell.',
          ],
          right: 1,
          why: '"Its" with no apostrophe means belonging to it. "It\'s" means "it is." "Then" is about time; "than" compares. Spell-check passes all three versions.',
        },
      },
      {
        say: `Proofread in passes, one kind of error at a time. Your eye cannot hunt for everything at once.`,
        board: {
          title: 'Proofread in passes',
          lines: [
            '1. Read aloud, slowly, for missing and doubled words',
            '2. The twins: its, their, your, then',
            '3. Every name and title, spelled as its owner spells it',
            '4. Every number, date and link, against the source',
            '5. Headings, page numbers, the file name',
          ],
        },
      },
      { say: `Slow down. Proofreading is reading at a third of your normal speed. Point at each word with a pen or the cursor if it helps.` },
      { say: `Names are the error that hurts most. If you write to "Jon" and he spells it "John," he notices first. Copy names from their own email signature.` },
      { say: `Dates and days: does March 3 really fall on the Tuesday you wrote? Check a calendar. Links: click every one in the final version.` },
      { say: `Here is a short paragraph with six errors in it. Fix them all. Read it aloud first.` },
      {
        code: {
          kind: 'write',
          title: 'Proofread the Paragraph',
          prompt: lines(
            'Fix every error in this paragraph. There are six: five sound-alike words used wrongly and one doubled word. Keep everything else the same.',
          ),
          starter: 'Thank you for you\'re time on Tuesday. Their are three pieces in my portfolio, and each one shows it\'s own skill. I have attached the the essay you asked about. I am more confident in my editing then in my design, and I hope to here from you soon.',
          tests: [
            { name: '"your time", not "you\'re time"', lacks: "you['’]re time", flags: 'i' },
            { name: '"There are", not "Their are"', lacks: '\\btheir are\\b', flags: 'i' },
            { name: '"its own", not "it\'s own"', lacks: "it['’]s own", flags: 'i' },
            { name: 'no doubled word "the the"', lacks: '\\bthe the\\b', flags: 'i' },
            { name: '"than", not "then", when comparing', lacks: 'editing then', flags: 'i' },
            { name: '"hear from you", not "here"', lacks: 'here from', flags: 'i' },
            { name: 'the rest kept', uses: 'Thank you for your time on Tuesday' },
          ],
          hints: [
            'Read it aloud, slowly, pointing at each word. The doubled "the" is easy to hear.',
            'Check the twins one at a time: you\'re/your, their/there, it\'s/its, then/than.',
            'One sound-alike is "here" for "hear."',
          ],
          solution: 'Thank you for your time on Tuesday. There are three pieces in my portfolio, and each one shows its own skill. I have attached the essay you asked about. I am more confident in my editing than in my design, and I hope to hear from you soon.',
          review: 'A clean proofread fixes all six errors (your, There, its, the doubled "the", than, hear) and changes nothing else.',
          after: 'Six errors that spell-check would have passed. That is why we read aloud, in passes.',
        },
      },
      {
        check: {
          ask: 'You quote a report that says 42 percent. Your draft says 24 percent. How do you catch this?',
          replies: [
            'Run spell-check twice',
            'Check every number in your draft against its source, one by one',
            'Read the whole draft very fast',
          ],
          right: 1,
          why: 'Transposed digits are real numbers, so no tool flags them. Only a pass that compares each number with its source will catch it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own proofreading checklist: five lines, in the order you will check them, including the errors you make most.',
          example: '1. Read aloud. 2. its/it\'s, then/than. 3. Names from their own signature. 4. Numbers against source. 5. Click every link.',
        },
      },
      {
        say: `Three tricks copy editors use to see their own text fresh, because your brain reads what you meant, not what you typed.`,
        board: {
          title: 'See it fresh',
          lines: [
            'Change the font and size before the last pass',
            'Print it, or read it on a different screen',
            'Have your computer read it aloud to you',
          ],
        },
      },
      { say: `Most phones and computers can read text aloud in their accessibility settings. Hearing a missing word is far easier than seeing it.` },
      { say: `And when it matters most, a fresh pair of eyes beats all three. Ask a friend to read it once, only for errors.` },
      { say: `Tape that checklist where you write, or keep it at the top of a document. Professionals use checklists because memory fails under deadline.` },
      { say: `That ends unit two. Next unit: how working writers and editors use all of this on the job.` },
    ],
    recap: [
      'Spell-check misses real words in the wrong place: its, their, your, then, here.',
      'Proofread in passes, one kind of error at a time, reading aloud.',
      'Check every name, number, date and link against its source.',
      'Keep a written checklist of your own common errors and use it every time.',
    ],
    words: [
      { term: 'copy editor', means: 'An editor who checks a text for errors, consistency and style before it is published.' },
      { term: 'transposed', means: 'Swapped in order, as when 42 is typed as 24.' },
      { term: 'checklist', means: 'A written list of steps checked off in order so none is forgotten.' },
      { term: 'pass', means: 'One read-through of a text looking for one kind of problem.' },
    ],
    homework: {
      deed: 'Proofread one portfolio piece in five passes with your own checklist',
      how: lines(
        '1. Write your five-line proofreading checklist and save it where you write.',
        '2. Choose one finished piece from your portfolio.',
        '3. Do five passes, one per line of the checklist, reading aloud for the first.',
        '4. Check every name, number, date and link against its source; click every link.',
        '5. Keep a short list of what you found. Those are the errors to watch for next time.',
      ),
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng303-10',
    title: 'On the Job: The Writing Sample',
    minutes: 13,
    goals: [
      'Choose the right writing sample for a specific job posting',
      'Adapt a sample so it fits the request: length, format and privacy',
      'Send it with a short, clear cover email',
    ],
    steps: [
      {
        say: `Unit three is the work world. First case: a job posting says, "Please include a writing sample." What do you send, and how?`,
        board: {
          title: 'ENG 303 · Lesson 10: The Writing Sample',
          lines: [
            'Many jobs ask for a writing sample',
            'Read the request: length, topic, format',
            'Choose the piece that fits the job',
            'Send it with a short cover email',
          ],
        },
      },
      { say: `Writing samples are common for jobs in communications, policy, law, marketing, publishing and research, and for many grant and fellowship programs.` },
      { say: `Here is the case. Dana manages communications at a county health department. Her posting asks for a sample of no more than two pages.` },
      {
        say: `First, read the request like a contract. Most postings say exactly what they want, and many applicants ignore it.`,
        board: {
          title: 'Read the request',
          lines: [
            'Length: "no more than two pages"',
            'Kind: "for a general audience"',
            'Format: "PDF", "attached", "in the body"',
            'Sole author: your own writing, not a team\'s',
          ],
        },
      },
      { say: `If a sample must be short and yours is long, send an excerpt: a complete section, with one line at the top saying what it is from.` },
      {
        check: {
          ask: 'Dana wants a two-page sample for a general audience. Which do you send?',
          replies: [
            'A 30-page research paper full of medical terms',
            'Your two-page op-ed explaining a health issue in plain language',
            'A group report where you wrote one paragraph',
          ],
          right: 1,
          why: 'It meets the length, suits a general audience and is all your own work. The paper is too long and too technical; the group report is not your sample.',
        },
      },
      {
        say: `Privacy and ownership matter. A memo you wrote at work may belong to your employer and contain private facts. You cannot just send it.`,
        board: {
          title: 'Before you send work writing',
          lines: [
            'Is it confidential? Then do not send it',
            'Ask your manager or client for permission',
            'Or remove names, numbers and identifying details',
            'Say so: "Names and figures have been changed."',
          ],
        },
      },
      { say: `When in doubt, write a fresh sample on a public topic in the same style. It is safer, and it shows exactly what they asked to see.` },
      { say: `Then the format. Save it as a PDF unless they ask otherwise, so it looks the same on every screen. Name the file with your name and what it is.` },
      {
        say: `The cover email is short. It does not repeat your cover letter. It says what you attached and why it fits.`,
        board: {
          title: 'The sample cover email',
          lines: [
            'Subject: the job title, and "writing sample"',
            'What it is, in one sentence',
            'Why it fits the job, in one sentence',
            'Any note: an excerpt, or names changed',
            'Thanks, and your name',
          ],
        },
      },
      { say: `Your turn. Write the email to Dana, with the op-ed attached.` },
      {
        code: {
          kind: 'write',
          title: 'Send the Sample',
          prompt: lines(
            'Write the body of a short email to Dana Ruiz, Communications Manager, sending your writing sample for the Communications Assistant job.',
            '',
            'In 3 to 6 sentences: say what you attached, say why it fits a general audience, mention that it is a PDF, and thank her. Keep it under 100 words.',
          ),
          starter: 'Hey, here is some stuff I wrote. Hope you like it!!',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'under 100 words', words: [null, 99] },
            { name: 'greets her by name', uses: '\\b(Dear|Hello|Hi) (Ms\\. Ruiz|Dana)' },
            { name: 'says what is attached', uses: '\\battach', flags: 'i' },
            { name: 'mentions the PDF', uses: '\\bPDF\\b' },
            { name: 'thanks her', uses: '\\bthank', flags: 'i' },
            { name: 'no "stuff" and no double exclamation', lacks: '\\bstuff\\b|!!', flags: 'i' },
          ],
          hints: [
            'Open with "Dear Ms. Ruiz," then say in one sentence what you attached.',
            'Add one sentence on why it fits: written for a general audience, about a health topic, under two pages.',
            'Close with thanks and your name.',
          ],
          solution: lines(
            'Dear Ms. Ruiz,',
            '',
            'I have attached my writing sample for the Communications Assistant position as a PDF.',
            'It is a two-page op-ed I wrote explaining why our county should extend clinic hours, written for a general audience in plain language.',
            'I chose it because it shows how I turn health information into something any reader can act on.',
            'Thank you for considering my application.',
            '',
            'Jordan Lee',
          ),
          review: 'A strong email is brief and professional: a proper greeting, one sentence on what is attached and its format, one on why it fits the job, thanks, and a name. No slang, no repetition of the whole cover letter.',
          after: 'Short, specific and polite. Dana knows what she is opening and why before she clicks.',
        },
      },
      {
        check: {
          ask: 'Your best sample is a report you wrote for a client that names the client and its revenue. What do you do?',
          replies: [
            'Send it as it is; it is your work',
            'Ask the client’s permission, or remove the identifying details and say so',
            'Post it publicly so anyone can see it',
          ],
          right: 1,
          why: 'Client work is often confidential and may be covered by a contract. Get permission, or anonymize it and say you did. Sending private details shows poor judgment.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Find one real job or program posting that asks for a writing sample. Write down exactly what it asks for, and which piece you would send.',
          example: 'Policy intern, city council: "2–5 pages, single-authored, any topic." I would send my op-ed on bus routes, plus one page of my research paper.',
        },
      },
      { say: `One more practical point: send it from a plain, professional email address, and put the job title in the subject line so it is easy to find.` },
      { say: `Then keep a note of what you sent and when. If they call you in, you will want to reread exactly what they read.` },
      { say: `Keep two or three samples ready to go, each in a clean PDF: one persuasive, one explanatory, one short. Then a posting never catches you out.` },
    ],
    recap: [
      'Read a sample request like a contract: length, audience, format and sole authorship.',
      'Send an excerpt if needed, labeled; never send confidential work without permission.',
      'Save samples as clearly named PDFs.',
      'The cover email says what is attached and why it fits, in a few sentences.',
    ],
    words: [
      { term: 'writing sample', means: 'A piece of your own writing sent to show an employer or program how you write.' },
      { term: 'excerpt', means: 'A complete section taken from a longer piece.' },
      { term: 'confidential', means: 'Private information not meant to be shared outside an organization.' },
      { term: 'anonymize', means: 'To remove names and details that could identify a person or company.' },
      { term: 'sole author', means: 'The only writer of a piece.' },
    ],
    homework: {
      deed: 'Prepare one writing sample as a clean, named PDF with a cover email',
      how: lines(
        '1. Find one real posting (a job, internship, fellowship or program) that asks for a writing sample, or imagine the kind you want.',
        '2. Choose the piece from your portfolio that fits it best. Cut it to the length asked, or take a labeled excerpt.',
        '3. Remove anything confidential, or replace it with a fresh sample on a public topic.',
        '4. Save it as a PDF named like "Jordan-Lee-Writing-Sample.pdf".',
        '5. Draft the short cover email and save it with the file, ready to send.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng303-11',
    title: 'On the Job: Your Bio and About Page',
    minutes: 13,
    goals: [
      'Write a short professional bio in the third person',
      'Write a first-person About page that tells a reader why to read on',
      'Match the bio to the place it appears: a site, LinkedIn or an event',
    ],
    steps: [
      {
        say: `Case two. You are speaking on a panel, and the organizer writes: "Please send a 50-word bio by Friday." Every working writer gets this email.`,
        board: {
          title: 'ENG 303 · Lesson 11: Your Bio and About Page',
          lines: [
            'The short bio: third person, 50 words',
            'The About page: first person, a little longer',
            'Both answer: who are you, and why trust you?',
            'Today: write both',
          ],
        },
      },
      { say: `Bios go in programs, on websites, under articles, in grant applications and on conference pages. You will rewrite yours for years.` },
      {
        say: `The short bio has a standard order. Readers expect it, so follow it.`,
        board: {
          title: 'The short bio',
          lines: [
            'Name and what you do now',
            'One or two things you have done, with specifics',
            'What you care about or work on',
            'One human detail, if there is room',
            'Third person: "Maya Chen writes..."',
          ],
        },
      },
      { say: `Why third person? Because someone else usually introduces you with it, or prints it under your name. "I" reads oddly in a program.` },
      { say: `Specifics beat adjectives. "A passionate, dedicated writer" says nothing. "Her op-ed on transit ran in the Riverside Times" says plenty.` },
      {
        check: {
          ask: 'Which opening is best for a 50-word event bio?',
          replies: [
            'I am a very passionate and creative writer who loves words.',
            'Maya Chen is a student whose op-ed on night buses ran in the Riverside Times.',
            'Maya Chen has always loved books since she was a little girl.',
          ],
          right: 1,
          why: 'Third person, what she does now, and one specific, checkable achievement, all in one line. The others are vague or start too far back.',
        },
      },
      {
        say: `The About page on your own site is different. It is first person and a little longer, and it speaks to the reader directly.`,
        board: {
          title: 'The About page',
          lines: [
            'First person: "I write about money for beginners."',
            'Start with what the reader gets, not your childhood',
            'A short story of why you do this work',
            'Proof: where your work has appeared',
            'An invitation: read this piece, or contact me',
          ],
        },
      },
      { say: `The mistake people really make: an About page that is a résumé in paragraphs. Your résumé is a different page. Tell them why you write.` },
      { say: `And keep every version the same in its facts. If your site says one job title and LinkedIn says another, a careful reader wonders why.` },
      { say: `Your turn. Write the 50-word bio for the panel program.` },
      {
        code: {
          kind: 'write',
          title: 'Write a 50-Word Bio',
          prompt: lines(
            'Write a professional bio for an event program, 35 to 55 words, in the third person. Use your own name or "Jordan Lee."',
            '',
            'Say what you do now, one specific thing you have written or done, and what you care about. No "I," "my" or "passionate."',
          ),
          starter: 'I am a passionate writer and I love writing about many things.',
          tests: [
            { name: '35 to 55 words', words: [35, 55] },
            { name: 'third person: no "I" or "my"', lacks: "\\b(I|my|me|My|Me|I['’]m)\\b" },
            { name: 'no "passionate"', lacks: 'passionate', flags: 'i' },
            { name: 'uses he, she, they or their', uses: '\\b(he|she|they|his|her|their)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the name and what the person does now: "Jordan Lee is a writer and student at..."',
            'Add one specific achievement: a piece, where it appeared, or a project and its result.',
            'End with what Jordan works on or cares about, and maybe one human detail.',
          ],
          solution: 'Jordan Lee is a writer and student at Highstrand University who covers transit and housing for working families. Their op-ed on late-night buses helped push the county to fund two new routes. Jordan is building a portfolio of plain-language explainers and lives with a very loud cat.',
          review: 'A strong bio is in the third person, opens with name and current role, includes one specific and checkable achievement, says what the person works on, and stays within the word count. A light human detail is optional.',
          after: 'Fifty words, and a stranger knows who you are and why you are on that panel.',
        },
      },
      {
        check: {
          ask: 'Where should you use the first-person version?',
          replies: [
            'Printed in a conference program under your name',
            'On the About page of your own portfolio website',
            'In someone else’s news story about you',
          ],
          right: 1,
          why: 'Your own site speaks for you, so "I" is natural there. Programs and articles introduce you, so they use the third person.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first two sentences of your own first-person About page. Start with what a reader gets from your writing.',
          example: 'I write short, clear guides to money for people who were never taught it. Before that, I spent three years answering customer questions at a bank.',
        },
      },
      {
        say: `Keep a bio file with three lengths ready: one line, fifty words and a hundred and fifty. Then every request takes a minute.`,
        board: {
          title: 'Your bio file',
          lines: [
            'One line: for a byline or a profile',
            'Fifty words: for programs and articles',
            'A hundred and fifty: for your site or a grant',
            'Update it when something new happens',
          ],
        },
      },
      { say: `On LinkedIn, the headline and About section work the same way: what you do and for whom, then proof. Its Featured section can hold your best piece.` },
      { say: `Read your bio aloud before you send it. If it sounds like a stranger bragging, cut an adjective and add a fact.` },
      { say: `And a current photo, if the place asks for one: a plain background, your face clearly lit. That is all a program needs.` },
    ],
    recap: [
      'A short bio is third person: name and role, one specific achievement, what you work on.',
      'An About page is first person and tells the reader what they get and why you write.',
      'Specifics beat adjectives; keep the facts the same everywhere.',
      'Keep a bio file in three lengths: one line, fifty words, a hundred and fifty.',
    ],
    words: [
      { term: 'bio', means: 'A short professional description of a person, usually in the third person.' },
      { term: 'About page', means: 'The page on a website that says who is behind it and why.' },
      { term: 'third person', means: 'Writing about someone with he, she, they or their name, not I.' },
      { term: 'byline', means: 'The line naming the writer of a published piece.' },
    ],
    homework: {
      deed: 'Write your bio in three lengths and the opening of your About page',
      how: lines(
        '1. Write a one-line bio (under 20 words), a 50-word bio and a 150-word bio, all in the third person.',
        '2. Put one specific, true achievement in each longer version.',
        '3. Write the first paragraph of a first-person About page for your portfolio.',
        '4. Check that the facts match across all four, and match your LinkedIn if you have one.',
        '5. Save them in one document named "Bio".',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng303-12',
    title: 'On the Job: Walk Me Through This Piece',
    minutes: 13,
    goals: [
      'Answer "walk me through this piece" in about a minute',
      'Tell how you made a piece: the goal, the choices, the result',
      'Talk honestly about weaknesses and the help you had',
    ],
    steps: [
      {
        say: `Case three. In an interview, the manager holds up your sample and says, "Walk me through this piece." What do you say?`,
        board: {
          title: 'ENG 303 · Lesson 12: Walk Me Through This Piece',
          lines: [
            'Interviewers ask about your portfolio',
            'They want your thinking, not a summary',
            'Answer in about a minute',
            'Today: a structure, and practice',
          ],
        },
      },
      { say: `They have read it. They do not want it summarized. They want to know how you think: why you made it the way you made it.` },
      {
        say: `Use this four-part structure. It is close to the STAR method many interviewers already use: situation, task, action, result.`,
        board: {
          title: 'Walking through a piece',
          lines: [
            '1. The goal: who it was for, and what it had to do',
            '2. One hard choice you made, and why',
            '3. What you changed in revision',
            '4. The result: what happened, with a number if true',
          ],
        },
      },
      { say: `Worked example: "It was for parents who had never heard of the program. I had 600 words, so I cut the history and opened with a mother's story."` },
      { say: `"In revision, a reader said the third paragraph lost her, so I split it in two. It ran in the school newsletter, and sign-ups doubled that term."` },
      {
        check: {
          ask: 'Which answer best begins "walk me through this piece"?',
          replies: [
            'Well, it is about the library, and the library is important, and then...',
            'It was for council members with five minutes to read, so I put the cost first.',
            'I don’t really remember; I wrote it a while ago.',
          ],
          right: 1,
          why: 'It starts with the audience and a deliberate choice, which shows judgment. The first only summarizes; the last tells them you have not prepared.',
        },
      },
      {
        say: `Be honest about results and help. Say "it got 300 reads," not "it went viral," and name an editor or teammate who helped.`,
        board: {
          title: 'Honesty in the interview',
          lines: [
            'Real numbers only; "I don\'t know the numbers" is fine',
            'Name who helped: an editor, a teammate',
            'Say which parts were yours',
            'If AI tools helped, say how, plainly',
          ],
        },
      },
      { say: `Claiming a team's work as yours is the fastest way to lose an offer. References get called, and writing communities are small.` },
      {
        say: `Expect the follow-up: "What would you change now?" Have one real answer. It shows you keep learning, which is what they are hiring.`,
        board: {
          title: 'Follow-ups to prepare',
          lines: [
            'What would you change now?',
            'What was the hardest part?',
            'How did you handle the editor\'s notes?',
            'How long did it take?',
          ],
        },
      },
      { say: `Your turn. Write out a one-minute walk-through of a piece. About 130 to 170 words is a minute at a calm speaking pace.` },
      {
        code: {
          kind: 'write',
          title: 'Your One-Minute Walk-Through',
          prompt: lines(
            'Write what you would say, in 110 to 180 words, to walk an interviewer through one piece in your portfolio (real or imagined).',
            '',
            'Cover the four parts: who it was for and what it had to do, one choice you made and why ("because"), what you changed in revision, and the result. Use "I."',
          ),
          starter: 'This piece is about a lot of things and I think it is pretty good.',
          tests: [
            { name: '110 to 180 words', words: [110, 180] },
            { name: 'names the audience ("for")', uses: '\\b(for|readers?|audience)\\b', flags: 'i' },
            { name: 'gives a reason ("because")', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'mentions revision', uses: '\\b(revis|draft|rewr|changed|cut)', flags: 'i' },
            { name: 'speaks as "I"', uses: '\\bI\\b' },
          ],
          hints: [
            'Open with the goal: "It was for... and it had to..."',
            'Name one hard choice and give the reason with "because."',
            'Then what changed in revision, and what happened after it was published or sent.',
          ],
          solution: lines(
            'This was an explainer for first-year students who had never filed a tax return, and it had to fit on one page of the campus newsletter.',
            'The hardest choice was leaving out deductions entirely.',
            'I cut them because every reader I interviewed said the same thing: they did not know where to start, and the extra detail scared them off.',
            'So I opened with a three-step list instead.',
            'In my first draft I used terms like "W-2" without explaining them, and my editor caught it.',
            'I added a one-line definition for each term and cut a paragraph of history to make room.',
            'After it ran, the campus tax clinic told me forty students mentioned the article when they booked appointments.',
            'If I wrote it again, I would add a short example return, because two students asked for one.',
          ),
          review: 'A strong walk-through names the audience and purpose, explains one deliberate choice with its reason, says what changed in revision (crediting help honestly), gives a real result, and ideally names what the writer would change now. It should sound natural spoken aloud in about a minute.',
          after: 'Read that aloud with a timer. If it runs long, cut, just as you would on the page.',
        },
      },
      {
        check: {
          ask: 'The interviewer asks what you would change. Your honest answer is the ending. What do you say?',
          replies: [
            '"Nothing. It is perfect."',
            '"The ending rushes. I would give the last point its own paragraph and an example."',
            '"My teacher made me write it that way."',
          ],
          right: 1,
          why: 'A specific, calm answer shows you can judge your own work, which every editor needs. "Perfect" sounds untrue, and blaming someone sounds worse.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why does an interviewer ask you to walk through a piece instead of just reading it?',
          look: ['thinking', 'choices', 'judgment', 'why'],
          model: 'The page shows the result, but not the thinking. Walking through it shows how you understood the audience, why you made your choices, how you took feedback and whether you can judge your own work, which is what they will rely on.',
        },
      },
      { say: `Bring a clean copy of each sample to the interview, or have it open on your laptop, so you can point to the exact line you are talking about.` },
      { say: `And if you blank, it is fine to say, "Let me look at the opening again." A calm pause reads as care, not weakness.` },
      { say: `Practice aloud, with a timer, once for each piece in your portfolio. The first time is always too long. That is why we practice.` },
    ],
    recap: [
      'Walk through a piece in about a minute: the goal, one choice and why, the revision, the result.',
      'Interviewers want your thinking, not a summary of what they already read.',
      'Give real numbers, name who helped, and say plainly how any tools were used.',
      'Prepare one honest answer to "What would you change now?"',
    ],
    words: [
      { term: 'walk-through', means: 'A spoken account of how and why you made a piece of work.' },
      { term: 'STAR method', means: 'An interview answer in four parts: situation, task, action, result.' },
      { term: 'reference', means: 'A person an employer may contact to ask about your work.' },
      { term: 'follow-up question', means: 'A question asked after your answer, to go deeper.' },
    ],
    homework: {
      deed: 'Record yourself walking through one portfolio piece in one minute',
      how: lines(
        '1. Pick the piece you would most likely be asked about.',
        '2. Write the four parts in a line each: the goal, one choice and why, the revision, the result.',
        '3. Say it aloud with a timer, then cut until it fits in about a minute.',
        '4. Record it on your phone, and write one honest answer to "What would you change now?"',
        '5. Listen back once and note one thing to say more clearly.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng303-13',
    title: 'On the Job: Rights, Credit and Permission',
    minutes: 14,
    goals: [
      'Know who owns writing you do for yourself, for a job and for a client',
      'Ask permission before showing work or naming people',
      'Credit sources and help honestly, including AI tools',
    ],
    steps: [
      {
        say: `Last case of the unit, and the one that keeps you out of trouble: who owns your writing, and what you may show.`,
        board: {
          title: 'ENG 303 · Lesson 13: Rights, Credit and Permission',
          lines: [
            'Who owns it: you, your employer or a client?',
            'Permission before you show it',
            'Permission before you name someone',
            'Credit every source and every helper',
          ],
        },
      },
      { say: `This is general information about how things usually work in the U.S., not legal advice. For a real contract question, ask a lawyer.` },
      {
        say: `The basics of copyright. In the U.S., you own the copyright in your original writing the moment it is fixed on a page or a screen.`,
        board: {
          title: 'Who usually owns it (U.S.)',
          lines: [
            'Your own writing: you, from the moment it is written',
            'Writing done as part of your job: usually your employer',
            'Freelance work: whatever the contract says',
            'Read the contract before you sign it',
          ],
        },
      },
      { say: `Work you write as part of your job is usually a "work made for hire," owned by the employer. Freelance work depends on the contract.` },
      { say: `Owning it and being allowed to show it are different. A client may let you keep a copy but not publish it. Many contracts forbid sharing.` },
      {
        check: {
          ask: 'You wrote a press release at your job last summer. Can you post it on your portfolio site?',
          replies: [
            'Yes, always; you wrote it',
            'Only if it was public and your employer is fine with it, so ask',
            'Yes, if you change the font',
          ],
          right: 1,
          why: 'It is likely your employer’s work. A press release already published is usually fine to show, but ask. A private draft or internal memo is not yours to post.',
        },
      },
      {
        say: `Personal essays raise a different question: other people's privacy. Your story includes them, and they did not agree to be in print.`,
        board: {
          title: 'People in your writing',
          lines: [
            'Ask before naming someone in a private moment',
            'Or change names and identifying details',
            'Never publish someone\'s health, money or secrets',
            'Write what is true; do not invent and call it fact',
          ],
        },
      },
      { say: `Memoirists differ on how much to ask. A safe rule for a portfolio: if it would embarrass or harm someone you name, ask first or change the details.` },
      {
        say: `Credit is the last part. Quote and cite every source. Thank the editor in your walk-through. And be plain about AI tools.`,
        board: {
          title: 'Honest credit',
          lines: [
            'Quotes in quotation marks, with the source',
            'Ideas from others: say whose',
            'Images: your own, licensed, or credited by their terms',
            'AI: follow the rules of where you send it, and disclose',
          ],
        },
      },
      { say: `Many publications, schools and contests now have written AI policies. Read them. Some forbid AI-written text; most expect you to say how you used it.` },
      { say: `Your turn. You want to put a client newsletter in your portfolio. Write the email asking permission.` },
      {
        code: {
          kind: 'write',
          title: 'Ask Permission to Show It',
          prompt: lines(
            'Write an email body to Sam Ortiz, the owner of a bakery you wrote a newsletter for, asking permission to include it in your writing portfolio.',
            '',
            'In 4 to 7 sentences: say which piece, where it would appear, offer to remove anything private (such as sales numbers), and make it easy to say no. End with thanks.',
          ),
          starter: 'Hey Sam, I am putting your newsletter on my website.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'asks, rather than tells', uses: '\\?|\\bmay I\\b|\\bwould you\\b|\\bpermission\\b', flags: 'i' },
            { name: 'says where it would appear', uses: '\\b(portfolio|website|site)\\b', flags: 'i' },
            { name: 'offers to remove private details', uses: '\\b(remove|take out|leave out|change)\\b', flags: 'i' },
            { name: 'makes no easy to say', uses: '\\b(no problem|completely fine|understand|no pressure|either way|totally fine)\\b', flags: 'i' },
            { name: 'thanks him', uses: '\\bthank', flags: 'i' },
          ],
          hints: [
            'Name the exact piece: "the spring newsletter announcing your Sunday hours."',
            'Ask the question plainly, and say where it would go.',
            'Offer to remove the sales figures, and tell him a no is fine.',
          ],
          solution: lines(
            'Hi Sam,',
            '',
            'I am putting together a writing portfolio, and I would love to include the spring newsletter I wrote announcing your Sunday hours.',
            'It would appear on my portfolio website as an example of customer writing.',
            'Would that be all right with you?',
            'I am happy to remove the sales numbers or anything else you would rather keep private.',
            'If you would prefer I not use it, I completely understand.',
            'Thank you again for the chance to write for the bakery.',
            '',
            'Jordan',
          ),
          review: 'A strong request names the exact piece and where it would appear, asks a real question rather than announcing a decision, offers to remove private details, makes refusal easy, and thanks the client.',
          after: 'Clients almost always say yes to an email like that, and they remember that you asked.',
        },
      },
      {
        check: {
          ask: 'A contest says entries must be "the entrant’s own original work" and lists rules on AI use. What should you do?',
          replies: [
            'Ignore the rules; nobody can tell',
            'Read the AI rules, follow them, and disclose any use they ask about',
            'Submit someone else’s essay with your name on it',
          ],
          right: 1,
          why: 'The rules are part of the deal you accept by entering. Following them and disclosing honestly protects your name, which is worth more than any one prize.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List each piece in your portfolio and who owns it: you, an employer, or a client. Mark any that need permission or changed names.',
          example: 'Op-ed: mine. Bakery newsletter: ask Sam. Essay about my brother: ask him first. Work memo: replace with a fresh sample.',
        },
      },
      { say: `Keep the permissions you get. A short "Yes, use it" email is your record if anyone ever asks.` },
      { say: `And credit generously in the portfolio itself: "Edited by Lena Park" or "Photo by Sam Ortiz, used with permission." It costs nothing and builds trust.` },
      { say: `That ends unit three. Next time your own project begins: the portfolio itself, built in real life, from plan to showing it.` },
    ],
    recap: [
      'In the U.S. you own your own writing; job work is usually the employer’s; freelance follows the contract.',
      'Ask permission before showing work you do not fully control, and offer to remove private details.',
      'Ask before naming people in private moments, or change names and details.',
      'Credit every source and helper, and follow and disclose any AI rules.',
    ],
    words: [
      { term: 'copyright', means: 'The legal right to copy, publish and adapt an original work.' },
      { term: 'work made for hire', means: 'Work created as part of a job, usually owned by the employer under U.S. law.' },
      { term: 'confidentiality clause', means: 'A part of a contract that forbids sharing certain information.' },
      { term: 'permission', means: 'Clear agreement from an owner or a person to use their work or story.' },
      { term: 'disclose', means: 'To state openly, such as saying how a tool or helper was used.' },
    ],
    homework: {
      deed: 'Check who owns each portfolio piece and send one permission request',
      how: lines(
        '1. List every piece in your portfolio and who owns it: you, an employer, or a client.',
        '2. For each, note anything private: names, money, health, internal details.',
        '3. Send one real permission request, or change names and details in one piece and note that you did.',
        '4. Replace any piece you cannot get permission to show with a fresh sample on a public topic.',
        '5. Write one line for your portfolio on how you used any AI tools, or that you did not.',
      ),
      link: 'https://www.copyright.gov/what-is-copyright/',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng303-14',
    title: 'Your Project: Plan the Portfolio',
    minutes: 13,
    goals: [
      'Choose one real reader and one real purpose for your portfolio',
      'Pick three to five pieces and the order they go in',
      'Write a one-page plan with a platform and a date to finish',
    ],
    steps: [
      {
        say: `Unit four is your project: one real portfolio, built over four lessons, shown to a real reader at the end. It is yours to keep.`,
        board: {
          title: 'ENG 303 · Lesson 14: Plan the Portfolio',
          lines: [
            'The project: one real portfolio, finished and shown',
            '14 plan · 15 build',
            '16 check and improve · 17 finish and show',
            'Today: the plan, on one page',
          ],
        },
      },
      { say: `Everything so far was practice. Now you choose a real reader, real pieces and a real date, and at the end someone real opens it.` },
      {
        say: `Start with the reader. Not "anyone." One person or one kind of person, and the decision you want them to make.`,
        board: {
          title: 'The reader and the decision',
          lines: [
            'Who: a hiring manager, an admissions reader, a client',
            'The decision: interview me, admit me, hire me',
            'What they need to see to decide yes',
            'One real person you will send it to',
          ],
        },
      },
      { say: `For example: "Hiring managers for communications jobs at nonprofits. I want an interview. They need to see clear, warm writing for the public."` },
      {
        check: {
          ask: 'Which is the best target for this project?',
          replies: [
            'Everyone on the internet',
            'Editors at the campus paper, so they will let me write a column',
            'Some kind of job, someday',
          ],
          right: 1,
          why: 'A specific reader with a specific decision tells you which pieces to choose and how to frame them. "Everyone" and "someday" tell you nothing.',
        },
      },
      {
        say: `Then the pieces. Three to five is right for this project. Lead with your strongest, and make each one prove something the reader needs.`,
        board: {
          title: 'Choosing the pieces',
          lines: [
            'Three to five pieces',
            'Each proves one skill the reader needs',
            'Strongest first; the second-strongest last',
            'You own it, or have permission (lesson 13)',
          ],
        },
      },
      { say: `If you have a gap, say no persuasive piece at all, plan to write one fresh. That is allowed. A portfolio is built, not only collected.` },
      {
        say: `Then the platform. Keep it simple and free. A tidy shared folder or a single PDF is enough; a site is nice, not required.`,
        board: {
          title: 'Where it lives (free options)',
          lines: [
            'One PDF: an intro page, then each piece',
            'A shared folder with a clear index document',
            'A free site builder, such as Google Sites',
            'LinkedIn\'s Featured section, for one or two pieces',
          ],
        },
      },
      { say: `Choose the one your reader will find easiest to open. A hiring manager on a phone wants one link or one attachment, not twelve files.` },
      { say: `Last, a date. Pick a finish date about two weeks out, and the name of the person you will show it to. Write both down.` },
      { say: `The mistake people really make here: a plan so big it never ships. Five pieces done beats twelve pieces almost done.` },
      { say: `Now write your plan as a short paragraph: reader, decision, pieces, platform, date.` },
      {
        code: {
          kind: 'write',
          title: 'Your Portfolio Plan',
          prompt: lines(
            'Write your portfolio plan in 5 to 9 sentences. Name the reader and the decision you want, list three to five pieces in order and what each proves, name the platform, and give a finish date and the real person you will show it to.',
            '',
            'Use your own plan, or invent a realistic one.',
          ),
          starter: 'I will make a portfolio with all my writing in it for anyone who wants to see it.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'names the reader', uses: '\\b(for|reader|audience|hiring|editor|admissions|client)', flags: 'i' },
            { name: 'says what each piece proves', uses: '\\b(prove|proves|show|shows)\\b', flags: 'i' },
            { name: 'names a platform', uses: '\\b(PDF|site|website|folder|LinkedIn|Google)\\b', flags: 'i' },
            { name: 'gives a date', uses: '\\b(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weeks?)\\b|\\d', flags: 'i' },
            { name: 'not "anyone"', lacks: '\\banyone\\b', flags: 'i' },
          ],
          hints: [
            'Start with: "My portfolio is for... I want them to..."',
            'List the pieces in order, each with "which shows..."',
            'End with the platform, the date and the name of the person you will send it to.',
          ],
          solution: lines(
            'My portfolio is for hiring managers at nonprofits who need a communications assistant, and I want them to invite me to interview.',
            'It will hold four pieces.',
            'First comes my op-ed on night buses, which proves I can persuade the public with facts.',
            'Second is the bakery newsletter, which shows I can write warmly for customers.',
            'Third is my personal essay about my first job, which shows I can tell a true story.',
            'Last is a new one-page explainer on applying for food assistance, which I will write to prove I can make complex information plain.',
            'It will be one PDF with a short intro page.',
            'I will finish it by March 20 and send it to Ms. Ruiz at the county health department, who said she would look at it.',
          ),
          review: 'A strong plan names a specific reader and the decision wanted, lists three to five pieces in order with what each proves, picks a simple platform the reader can open, and commits to a date and a real person.',
          after: 'That is a plan you can actually finish. Keep it where you will see it every day.',
        },
      },
      {
        check: {
          ask: 'You have nine pieces you like. Your plan says three to five. What do you do?',
          replies: [
            'Include all nine; more shows effort',
            'Keep the ones that best prove what this reader needs, and save the rest',
            'Pick the five longest',
          ],
          right: 1,
          why: 'Selection is the skill a portfolio shows first. The rest can go in a different portfolio for a different reader.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the name of the real person you will show your finished portfolio to, and the date you will send it.',
          example: 'Ms. Dana Ruiz, county health department. Friday, March 20.',
        },
      },
      { say: `Next lesson, you build it. Bring your pieces, and your plan.` },
    ],
    recap: [
      'Plan for one real reader and the decision you want them to make.',
      'Choose three to five pieces, each proving something the reader needs; strongest first.',
      'Pick a simple, free platform the reader can open in one click.',
      'Commit to a finish date and a real person to show it to.',
    ],
    words: [
      { term: 'target reader', means: 'The specific person or kind of person a piece of work is made for.' },
      { term: 'selection', means: 'Choosing which pieces to include and which to leave out.' },
      { term: 'platform', means: 'Where your work lives and is read: a PDF, a site, a shared folder.' },
      { term: 'scope', means: 'How big a project is: what is in it and what is left out.' },
    ],
    homework: {
      deed: 'Write your one-page portfolio plan with a reader, pieces and a date',
      how: lines(
        '1. Write who the portfolio is for and the decision you want them to make.',
        '2. List three to five pieces in order, with one line on what each proves.',
        '3. Mark any piece that needs permission, cutting or writing fresh.',
        '4. Choose the platform: one PDF, a shared folder, or a free site.',
        '5. Write the finish date and the name of the real person you will show it to. Put the date on your calendar.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng303-15',
    title: 'Your Project: Build It',
    minutes: 14,
    goals: [
      'Write the portfolio’s short introduction',
      'Write a framing note for each piece',
      'Assemble the pieces in a clean, consistent format',
    ],
    steps: [
      {
        say: `Today you build it. Not perfect, but whole: every piece in place, with an introduction and a note on each.`,
        board: {
          title: 'ENG 303 · Lesson 15: Build It',
          lines: [
            'Whole before perfect',
            'The introduction: who you are and what is here',
            'A note on each piece',
            'One clean, consistent format',
          ],
        },
      },
      { say: `You learned framing in lesson one. Now you write the real ones, for your real reader.` },
      {
        say: `The introduction is short, about 100 to 150 words. It is the first thing the reader sees, and it tells them how to read the rest.`,
        board: {
          title: 'The introduction',
          lines: [
            'Who you are and what you write, in one line',
            'Who this portfolio is for',
            'What is here, and where to start',
            'How to reach you',
          ],
        },
      },
      { say: `Keep it in the first person and plain. "I write clear, warm public writing for nonprofits. Here are four pieces; start with the first."` },
      {
        check: {
          ask: 'What should the introduction do first?',
          replies: [
            'Tell the story of your childhood love of books',
            'Say in one line who you are and what kind of writing you do',
            'List every class you have taken',
          ],
          right: 1,
          why: 'The reader decides in seconds whether to keep going. One clear line about what you do earns the next one.',
        },
      },
      {
        say: `Each piece gets a framing note of two or three sentences, right above it. Context, your role, and the result.`,
        board: {
          title: 'A framing note',
          lines: [
            'What it is and who it was for',
            'Your role, if others helped',
            'What happened: published, used, a result',
            'Two or three sentences, above the piece',
          ],
        },
      },
      { say: `Example: "Op-ed for the Riverside Times, 650 words. I argued for late buses before a budget vote; the county funded two routes."` },
      {
        say: `Then the format. Consistency is what makes it look professional: the same font, the same headings, the same spacing on every page.`,
        board: {
          title: 'Format checklist',
          lines: [
            'One readable font, 11 or 12 point',
            'Each piece: title, framing note, then the piece',
            'Page numbers, and your name in the footer',
            'Working links, opening in a new tab',
            'A file name with your name in it',
          ],
        },
      },
      { say: `The mistake people really make: polishing piece one for a week while pieces two to five sit undone. Get every piece in place first.` },
      { say: `Accessibility matters too. Use real headings, describe any image in a line of text, and keep good contrast. Some readers use screen readers.` },
      { say: `Now write your introduction.` },
      {
        code: {
          kind: 'write',
          title: 'Write the Introduction',
          prompt: lines(
            'Write the introduction to your portfolio, 80 to 160 words, in the first person.',
            '',
            'Say who you are and what you write, who the portfolio is for, how many pieces are here and where to start, and how to reach you (an email address).',
          ),
          starter: 'Welcome to my portfolio!!! I have always loved writing ever since I was a little kid.',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: 'first person', uses: '\\bI\\b' },
            { name: 'says how many pieces', uses: '\\b(three|four|five|3|4|5) (pieces|samples|works)\\b', flags: 'i' },
            { name: 'says where to start', uses: '\\b(start|begin|first)\\b', flags: 'i' },
            { name: 'gives an email address', uses: '\\S+@\\S+\\.\\w+' },
            { name: 'no childhood opening, no "!!!"', lacks: 'little kid|!!!', flags: 'i' },
          ],
          hints: [
            'Open with one line on what you write and for whom.',
            'Say how many pieces are here, which to read first, and why.',
            'End with how to reach you: an email address.',
          ],
          solution: lines(
            'I write clear, warm public writing: the kind that helps people understand a service and use it.',
            'This portfolio is for nonprofit and public-sector teams hiring for communications roles.',
            'It holds four pieces.',
            'Start with the first, an op-ed on late-night buses that helped persuade my county to fund two new routes.',
            'The others show customer writing for a local bakery, a personal essay about my first job, and a plain-language guide to applying for food assistance.',
            'Each piece has a short note above it saying who it was for and what happened.',
            'If you would like to talk, write to me at jordan.lee@example.com.',
            'Thank you for reading.',
          ),
          review: 'A strong introduction opens with what the writer does and for whom, names the intended reader, says how many pieces there are and where to start, keeps it brief, and ends with a way to make contact.',
          after: 'That page does its job: in thirty seconds a stranger knows what you do and where to look first.',
        },
      },
      {
        check: {
          ask: 'One piece was a group project where you wrote the opening and edited the rest. What does its note say?',
          replies: [
            'Nothing; just present it as yours',
            'That it was a team project, and which parts were yours',
            'That you wrote all of it, to look stronger',
          ],
          right: 1,
          why: 'Honest credit, as in lesson 13. Readers respect clear roles, and an interviewer will ask anyway.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the framing note for your first piece: what it is, who it was for, your role, and what happened, in two or three sentences.',
          example: 'Op-ed, 650 words, Riverside Times. Written for county voters before a budget vote. The board funded two late-night routes a month later.',
        },
      },
      { say: `Save as you go, and keep a copy somewhere else too: a second drive or a cloud folder. Losing a finished portfolio to one broken laptop is avoidable.` },
      { say: `Before next lesson, put every piece in place, each with its note. Whole before perfect. Next time we test it on a real reader.` },
    ],
    recap: [
      'Build the whole portfolio before polishing any one piece.',
      'The introduction says what you do, who it is for, where to start and how to reach you.',
      'Each piece gets a two- or three-sentence framing note: context, role, result.',
      'Keep one consistent format, with working links and your name on every page.',
    ],
    words: [
      { term: 'framing note', means: 'A short note above a piece giving its context, your role and its result.' },
      { term: 'consistency', means: 'Using the same font, headings and layout throughout so a work looks unified.' },
      { term: 'accessibility', means: 'Making a document usable by everyone, including people who use screen readers.' },
      { term: 'alt text', means: 'A short written description of an image for readers who cannot see it.' },
    ],
    homework: {
      deed: 'Assemble your whole portfolio: intro, every piece and a note on each',
      how: lines(
        '1. Open a new document (or your site) and write the introduction, 100 to 150 words.',
        '2. Put every piece in, in the order from your plan.',
        '3. Above each piece, write its two- or three-sentence framing note.',
        '4. Make the format consistent: one font, the same headings, page numbers, your name in the footer.',
        '5. Write any missing piece now, or note the day you will. Save it with your name in the file name.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng303-16',
    title: 'Your Project: Test It and Improve It',
    minutes: 13,
    goals: [
      'Test your portfolio on a real reader with specific questions',
      'Run a final quality check on content, format and links',
      'Turn feedback into a short revision list and act on it',
    ],
    steps: [
      {
        say: `Your portfolio is whole. Now we find out whether it works, the way any product is tested: put it in front of a real person.`,
        board: {
          title: 'ENG 303 · Lesson 16: Test It and Improve It',
          lines: [
            'Test on one real reader',
            'Ask specific questions',
            'Run the final quality check',
            'Revise from a short list',
          ],
        },
      },
      { say: `Pick a tester who is close to your target reader: someone who hires, someone who edits, or a classmate who knows the field.` },
      {
        say: `Try the thirty-second test first. Let them look for thirty seconds, then take it away and ask what they remember.`,
        board: {
          title: 'The thirty-second test',
          lines: [
            'Let them look for thirty seconds',
            '"What kind of writer is this?"',
            '"Which piece would you read first?"',
            'If they cannot say, your intro needs work',
          ],
        },
      },
      { say: `Hiring readers often skim before they read. If your strongest piece is not what they notice first, change the order.` },
      {
        say: `Then ask for a full read with three specific questions. Vague requests get vague answers, as you learned in the workshop lesson.`,
        board: {
          title: 'Three questions for your tester',
          lines: [
            'Where did you lose interest or get confused?',
            'Which piece is weakest, and why?',
            'Would this make you want to talk to me? Why or why not?',
          ],
        },
      },
      {
        check: {
          ask: 'Which request will get you the most useful feedback?',
          replies: [
            '"Can you look at my portfolio and tell me if it is good?"',
            '"After a quick look, which piece would you read first? And where did you get lost?"',
            '"Please just say something nice."',
          ],
          right: 1,
          why: 'Specific questions get specific answers you can act on. "Is it good?" usually gets "Yes, nice!", which teaches you nothing.',
        },
      },
      { say: `When feedback comes, use lesson four: listen, thank, decide. You do not have to take every note, but notice when two people say the same thing.` },
      {
        say: `Then run the final check yourself, using your proofreading checklist from lesson nine.`,
        board: {
          title: 'Final quality check',
          lines: [
            'Every piece proofread in passes',
            'Every link clicked; every file opens',
            'Names, numbers, dates checked against sources',
            'Permissions in hand; private details removed',
            'Opens on a phone and on a laptop',
          ],
        },
      },
      { say: `Open the portfolio on your phone. Many readers will see it there first. If it is hard to read on a small screen, fix that before anything else.` },
      { say: `The mistake people really make: changing everything after one opinion. Make a short list, rank it, and fix the top three.` },
      { say: `Now write the feedback request you will send to your tester.` },
      {
        code: {
          kind: 'write',
          title: 'Ask a Real Reader to Test It',
          prompt: lines(
            'Write a short message (4 to 8 sentences) asking a real person to test your portfolio.',
            '',
            'Say what it is for, ask for a fixed, small amount of their time (say, 15 minutes), ask at least two specific questions, give a date you need it by, and thank them.',
          ),
          starter: 'Hey, can you look at my portfolio and tell me if it is good?',
          tests: [
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'asks two or more questions', count: '\\?', min: 2 },
            { name: 'a fixed amount of time', uses: '\\b\\d+ minutes\\b|\\b(ten|fifteen|twenty) minutes\\b', flags: 'i' },
            { name: 'a date or day it is needed by', uses: '\\b(by|before)\\b', flags: 'i' },
            { name: 'thanks them', uses: '\\bthank', flags: 'i' },
            { name: 'not "is it good"', lacks: 'if it is good|is it good', flags: 'i' },
          ],
          hints: [
            'Say what the portfolio is for: "It is for nonprofit communications jobs."',
            'Ask for a small, fixed slice of time, and give a day.',
            'Ask two specific questions: where they got lost, which piece is weakest, which they would read first.',
          ],
          solution: lines(
            'Hi Ms. Park,',
            '',
            'I have finished a draft of my writing portfolio for nonprofit communications jobs, and your eye would help me a great deal.',
            'Could you spend about 15 minutes with it before Friday?',
            'After a first quick look, which piece would you read first?',
            'Where did you get confused or lose interest?',
            'And would it make you want to talk to me, if you were hiring?',
            'The link is below. Thank you so much for your time.',
            '',
            'Jordan',
          ),
          review: 'A strong request says what the portfolio is for, asks for a small fixed amount of time with a deadline, poses specific questions the writer can act on, and thanks the reader. It respects the reader’s time.',
          after: 'Most people say yes to a request that small and that clear. Send it today.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Your tester says piece three is weak, and so did a classmate. What do you do, and why?',
          look: ['two', 'pattern', 'revise', 'replace', 'cut'],
          model: 'When two readers say the same thing, it is a pattern, not a taste. I would either revise piece three to fix what they named, or cut it and let the portfolio be shorter and stronger. One weak piece makes a reader doubt the rest.',
        },
      },
      {
        check: {
          ask: 'Your portfolio PDF looks fine on your laptop. What else must you check before sending it?',
          replies: [
            'Nothing; it looks fine',
            'That it is readable on a phone and every link opens',
            'That the file is as large as possible',
          ],
          right: 1,
          why: 'Many readers open a first link on a phone, and a dead link looks careless. The final check covers how a stranger will see it, not how you do.',
        },
      },
      { say: `Then make the fixes, and read the changed parts aloud once more. A fix can bring a new typo with it.` },
      { say: `Keep a revision log: the note, what you changed, and the date. It is also great material for "walk me through this piece."` },
    ],
    recap: [
      'Test on one real reader close to your target, with a thirty-second skim test first.',
      'Ask specific questions and a fixed small amount of time, with a date.',
      'Run the final check: proofreading, links, facts, permissions, and the phone view.',
      'Rank the feedback, fix the top three, and keep a revision log.',
    ],
    words: [
      { term: 'usability test', means: 'Watching a real person use something to see where it works and where it fails.' },
      { term: 'skim', means: 'To look over quickly for the main points before reading closely.' },
      { term: 'revision log', means: 'A record of each change made, why, and when.' },
      { term: 'pattern', means: 'The same note from more than one reader, a sign it is worth acting on.' },
    ],
    homework: {
      deed: 'Get one real reader to test your portfolio, then fix your top three notes',
      how: lines(
        '1. Choose a tester close to your target reader and send them your request: 15 minutes, two or three questions, a date.',
        '2. If you can, watch them skim for thirty seconds and ask what they remember.',
        '3. Run your final check: proofread, click every link, check facts and permissions, open it on a phone.',
        '4. List the notes, rank them, and fix the top three.',
        '5. Keep a revision log with each change and the date.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng303-17',
    title: 'Your Project: Finish It and Show It',
    minutes: 14,
    goals: [
      'Send or publish your finished portfolio to the real reader you chose',
      'Name the project on a résumé and in an interview',
      'Plan what to write and learn next',
    ],
    steps: [
      {
        say: `The last lesson of the capstone. Today the portfolio leaves your desk and goes to the reader you named in lesson fourteen.`,
        board: {
          title: 'ENG 303 · Lesson 17: Finish It and Show It',
          lines: [
            'Final file, final link',
            'Send it to your real reader',
            'Name it on your résumé',
            'Talk about it in an interview',
            'Decide what comes next',
          ],
        },
      },
      { say: `Finished means you stop. There will always be one more comma. Writers who ship are the ones who decide when it is done.` },
      {
        say: `First, the final version. Save it with a clear name, and check the link works from a private browser window, where you are not signed in.`,
        board: {
          title: 'Before you send',
          lines: [
            'File named: "Jordan-Lee-Portfolio.pdf"',
            'Shared link opens for someone not signed in',
            'Contact details correct on the first page',
            'One last proofread of the intro',
          ],
        },
      },
      { say: `Sharing settings trip people up. With a shared document or folder, check that it is set so anyone with the link can view it, but not edit.` },
      {
        check: {
          ask: 'Your portfolio is a shared folder. How do you know your reader can open it?',
          replies: [
            'It opens on your own computer, so it must work',
            'Open the link in a private window where you are not signed in',
            'Ask them to request access if it does not work',
          ],
          right: 1,
          why: 'Your own computer is signed in and sees everything. A private window shows what a stranger sees. Never make your reader ask for access.',
        },
      },
      { say: `Then send it, with a short email: what it is, why you are sending it to them, the link, and thanks. You wrote emails like this in lesson ten.` },
      {
        say: `Now name it on your résumé. A finished project is real experience. Write it like a job: what you made, for whom, with a result.`,
        board: {
          title: 'On your résumé',
          lines: [
            'Writing Portfolio, Highstrand University, 2026',
            'Curated 4 pieces for nonprofit communications roles',
            'Op-ed helped win funding for 2 late-night bus routes',
            'Start each line with a strong verb; use real numbers',
          ],
        },
      },
      { say: `Add the link to your résumé's contact line, your email signature and your LinkedIn profile. Make it one click from anywhere you appear.` },
      { say: `In an interview, use the walk-through from lesson twelve. "I built this portfolio for nonprofit roles. Here is the piece I am proudest of, and why."` },
      { say: `The mistake people really make: sending it once and forgetting it. A portfolio is a living document. Update it every few months.` },
      {
        say: `What next? A writer keeps writing. Pick one habit and one next step.`,
        board: {
          title: 'What to learn and do next',
          lines: [
            'Write one short piece a week, and publish one a month',
            'Pitch one real publication (lesson five)',
            'Join a writing group, or start one',
            'Learn an adjacent skill: editing, design, speaking',
            'Update this portfolio each season',
          ],
        },
      },
      { say: `Now write the two things you will use: your résumé lines and the message you send with the portfolio.` },
      {
        code: {
          kind: 'write',
          title: 'Résumé Lines and the Sending Note',
          prompt: lines(
            'Write two paragraphs, separated by a blank line.',
            '',
            'First: two or three résumé bullet lines for your portfolio project, each starting with a strong past-tense verb, with at least one real number.',
            '',
            'Second: a short note (3 to 5 sentences) sending the portfolio to your chosen reader, with "link" in it and thanks.',
          ),
          starter: 'Responsible for doing a portfolio. I made a portfolio.',
          tests: [
            { name: 'two paragraphs', paragraphs: [2, 2] },
            { name: 'a strong past-tense verb', uses: '\\b(Curated|Wrote|Built|Edited|Published|Designed|Revised|Created|Led|Compiled|Assembled)\\b' },
            { name: 'at least one number', uses: '\\d' },
            { name: 'no "responsible for"', lacks: 'responsible for', flags: 'i' },
            { name: 'mentions the link', uses: '\\blink\\b', flags: 'i' },
            { name: 'thanks the reader', uses: '\\bthank', flags: 'i' },
          ],
          hints: [
            'Résumé lines start with verbs like Curated, Wrote, Revised, and give a number: 4 pieces, 2 routes, 300 readers.',
            'Leave a blank line, then write the note: why you are sending it, the link, thanks.',
            'Keep the note under 80 words.',
          ],
          solution: lines(
            'Curated a 4-piece writing portfolio for nonprofit communications roles, tested with 2 readers and revised from their notes. Wrote an op-ed that helped win county funding for 2 late-night bus routes.',
            '',
            'Dear Ms. Ruiz, thank you again for offering to look at my work. Here is the link to my finished portfolio, built for communications roles like the one on your team. I would start with the first piece, the op-ed on late-night buses. Thank you for your time.',
          ),
          review: 'Strong résumé lines start with a strong past-tense verb, say what was made and for whom, and include a real, honest number. The sending note is brief, reminds the reader of the connection, gives the link, suggests where to start, and thanks them.',
          after: 'Now send it. That is the last step of the capstone, and the first of everything after.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Responsible for writing things for a portfolio',
            'Wrote and revised 4 pieces; one op-ed ran in the Riverside Times',
            'Passionate writer who loves words',
          ],
          right: 1,
          why: 'A strong verb, a number, and a checkable result. The others describe duties or feelings, not achievements.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the next writing step you will take in the next month, and the date you will take it.',
          example: 'Pitch my bus op-ed follow-up to the Riverside Times by April 15. Then write one 300-word piece every Sunday.',
        },
      },
      { say: `You came to the Bell Room with pieces of paper. You leave with a portfolio, a reader waiting for it, and the habits of a working writer. Go send it.` },
    ],
    recap: [
      'Finish means stop: save a clearly named final version and test the link as a stranger.',
      'Send it to your real reader with a short note: why them, the link, where to start, thanks.',
      'Put it on your résumé with a strong verb and a real number, and link it everywhere you appear.',
      'Keep it alive: update it each season and keep writing every week.',
    ],
    words: [
      { term: 'ship', means: 'To finish a piece of work and release it to the people it is for.' },
      { term: 'résumé bullet', means: 'One line on a résumé describing an achievement, starting with a verb.' },
      { term: 'sharing settings', means: 'The options that control who can view or edit a shared file or folder.' },
      { term: 'living document', means: 'A document kept up to date over time instead of finished once.' },
    ],
    homework: {
      deed: 'Send your finished portfolio to your real reader and add it to your résumé',
      how: lines(
        '1. Save the final version with your name in the file name; test the link in a private browser window.',
        '2. Send it to the reader you named in lesson 14, with a short note: why them, the link, where to start, thanks.',
        '3. Add two résumé lines about it, with strong verbs and real numbers, and put the link on your résumé and LinkedIn.',
        '4. Write your next step and its date on your calendar.',
        '5. Set a reminder three months from now to update the portfolio.',
      ),
    },
  },
];

export const EXAM = [
  {
    ask: 'You are building a writing portfolio. By the first lesson, what should you decide before you choose a single piece?',
    replies: [
      'Which fonts and colors the portfolio will use',
      'What it must prove to its one reader: a job, a school or a business',
      'How many pieces your classmates are including',
      'Which of your pieces are the longest',
    ],
    right: 1,
    why: 'A portfolio is your best writing gathered for one reader. Decide what it must prove to them, and then make every piece prove something.',
  },
  {
    ask: 'How many pieces do the lessons suggest for a portfolio, and in what order?',
    replies: [
      'Every piece you have written, newest first',
      'One long piece, so the reader is not overwhelmed',
      'Three to six, strongest first, with some range',
      'Ten or more, grouped by the year written',
    ],
    right: 2,
    why: 'Three to six pieces, the strongest first, with range: something persuasive, something personal, something professional.',
  },
  {
    ask: 'Each portfolio piece gets a short frame of two lines. What should those lines say?',
    replies: [
      'Your full résumé, shortened',
      'How long the piece took and what grade it got',
      'Why the reader should hire you right away',
      'What it is, who it was for, and what it did',
    ],
    right: 3,
    why: 'Framing tells the reader what they are looking at: what the piece is, its audience, and what it achieved. Keep private details out.',
  },
  {
    ask: 'A student plans a personal essay titled "My Whole High School Experience." What is the main problem?',
    replies: [
      'It is far too big; a strong essay is one small, true moment',
      'High school is not a serious enough subject',
      'It should be written in the third person instead',
      'Personal essays should never cover school',
    ],
    right: 0,
    why: 'Write about one small, true moment, not your whole life. Four years cannot be shown in a few pages; one afternoon can.',
  },
  {
    ask: 'Which opening best follows the lesson on the personal essay?',
    replies: [
      'Since the dawn of time, people have faced hard choices.',
      'This essay will be about a time I learned something.',
      'The radiator in Room 114 clanked twice before Ms. Ortiz called my name.',
      'Courage is one of the most important things in life.',
    ],
    right: 2,
    why: 'Open inside the scene, with specific sensory details only you would know. Big general openings and announcements tell the reader nothing.',
  },
  {
    ask: 'By the op-ed lesson, when should the thesis, your one main argument, appear?',
    replies: [
      'In the very last paragraph, as a surprise',
      'By the second or third paragraph, after the lede',
      'Only in the headline, never in the text',
      'Halfway through, once all the background is given',
    ],
    right: 1,
    why: 'The lede ties the piece to a news peg, and the thesis follows by the second or third paragraph, so the reader knows the argument early.',
  },
  {
    ask: 'An op-ed says: "To be sure, conversions are expensive. But the buildings that can be converted..." What is "To be sure" doing?',
    replies: [
      'Granting what is true in the other side before turning with "But"',
      'Showing that the writer is unsure of the argument',
      'Starting the call to action at the end',
      'Introducing the news peg for the piece',
    ],
    right: 0,
    why: '"To be sure" answers the strongest objection fairly: it grants what is right in it. Then "But" shows why the argument still holds. It earns trust.',
  },
  {
    ask: 'In what order does the workshop lesson tell you to revise?',
    replies: [
      'Proofread first, then fix the ideas',
      'Sentences first, then the structure, then the ideas',
      'Only proofread; the rest of a draft is done',
      'Ideas, structure, paragraphs, sentences, and proofreading last',
    ],
    right: 3,
    why: 'Revise from big to small. Polishing sentences in a paragraph you later cut is wasted work, so proofreading comes last.',
  },
  {
    ask: 'Which revision of "Due to the fact that the bus was late, I missed class" cuts the padding?',
    replies: [
      'In light of the fact that the bus was late, I missed class.',
      'Owing to the bus being late, I missed class.',
      'Because the bus was late, I missed class.',
      'Due to the lateness of the bus, I missed my class.',
    ],
    right: 2,
    why: 'Padding like "due to the fact that" says in five words what "because" says in one. Cut it and nothing is lost.',
  },
  {
    ask: 'Before a last proofread, the lesson suggests changing the font or printing the piece. Why?',
    replies: [
      'Editors require a particular font in all pitches',
      'A new look stops your brain filling in what it expects to see',
      'Printing removes spelling errors on its own',
      'A bigger font makes the piece seem longer',
    ],
    right: 1,
    why: 'After many drafts you see what you meant, not what is there. Changing how the page looks makes it fresh, so the errors show.',
  },
  {
    ask: 'Your essay covers a whole summer working at a café. How should it use scene and summary?',
    replies: [
      'Summary for the whole summer, with no scenes at all',
      'A full scene for every day you worked',
      'Only dialogue, with no summary or description',
      'One big scene at the turning point, with summary carrying the rest',
    ],
    right: 3,
    why: 'Summary covers time quickly; a scene slows one moment down. Give your one big scene to the turning point and let summary do the rest.',
  },
  {
    ask: 'Writing an op-ed on deadline, how should it open, by the lessons?',
    replies: [
      'With the news peg and your position, in two sentences',
      'With a page of background on the history of the issue',
      'With a list of the sources you will use',
      'With the strongest objection to your own view',
    ],
    right: 0,
    why: 'Open with the peg and your position in two sentences, before any background. The peg answers "why now?" and the position says what you argue.',
  },
  {
    ask: 'Cutting a piece to its word count, which of these should you usually keep?',
    replies: [
      'Hedges such as "kind of" and "sort of"',
      'Throat-clearing such as "I would like to say that"',
      'Names, numbers and places',
      'Doubles such as "each and every"',
    ],
    right: 2,
    why: 'Hedges, throat-clearing, doubles and long phrases can almost always go. The specifics are what make writing worth reading, so they stay.',
  },
  {
    ask: 'What does the lesson mean by proofreading "in passes"?',
    replies: [
      'Reading it once, quickly, then sending it',
      'Hunting one kind of error at a time, reading aloud',
      'Letting spell-check pass over it several times',
      'Passing it to three friends to fix for you',
    ],
    right: 1,
    why: 'Proofread in passes, one kind of error at a time, out loud. Hunting everything at once means missing things.',
  },
  {
    ask: 'Which sentence has an error that spell-check would miss?',
    replies: [
      'The team lost its last game in overtime.',
      'They\'re planning to fix the field next spring.',
      'Your coach called the game a good effort.',
      'The team lost it\'s last game in overtime.',
    ],
    right: 3,
    why: '"It\'s" means "it is." The possessive is "its," with no apostrophe. Both are real words, so spell-check lets the wrong one through.',
  },
  {
    ask: 'A firm asks for a writing sample that is solely your own work. Your best piece was written with a partner. What should you do?',
    replies: [
      'Send a piece you wrote alone, as the request asks',
      'Send the shared piece without mentioning the partner',
      'Send the shared piece and remove your partner\'s name',
      'Ask your partner to rewrite it in your style',
    ],
    right: 0,
    why: 'Read a sample request like a contract, including sole authorship. Sending shared work as your own breaks it; choose something you wrote alone.',
  },
  {
    ask: 'How is a short bio for an event program written, by the lessons?',
    replies: [
      'In the first person, with your hopes for the future',
      'As a list of adjectives about your character',
      'In the third person: name and role, one specific achievement, your work',
      'In the second person, speaking to the audience',
    ],
    right: 2,
    why: 'A short bio is third person: your name and role, one specific achievement, and what you work on. Specifics beat adjectives.',
  },
  {
    ask: 'An interviewer has read your op-ed and says, "Walk me through this piece." What do they most want to hear?',
    replies: [
      'A summary of what the op-ed says, paragraph by paragraph',
      'Your thinking: the goal, one choice and why, the revision, the result',
      'A list of every other piece you have written',
      'How long it took you to type the final draft',
    ],
    right: 1,
    why: 'They have read it already. They want your thinking: the goal, a choice you made and why, how you revised it and what happened, in about a minute.',
  },
  {
    ask: 'In the U.S., who usually owns writing you produced as part of your job?',
    replies: [
      'You, always, since you wrote it',
      'No one; it is in the public domain',
      'Whoever edited it last',
      'Usually your employer',
    ],
    right: 3,
    why: 'You own your own writing, but job work usually belongs to the employer, and freelance work follows the contract. Ask before showing it.',
  },
  {
    ask: 'Building your portfolio project, what does the lesson say to do before polishing any one piece?',
    replies: [
      'Build the whole portfolio first, start to finish',
      'Rewrite your strongest piece until it is perfect',
      'Choose a new platform for each piece',
      'Ask a reader to judge each piece as you go',
    ],
    right: 0,
    why: 'Build the whole thing before polishing any part. A finished, plain portfolio can be sent; one perfect piece and nothing else cannot.',
  },
];
