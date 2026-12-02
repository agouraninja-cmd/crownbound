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
];
