// COMM 101 — Public Speaking. Professor Priya Venkataraman, the Speaking Hall (the
// Herald House). Nerves and breath, the listener and the one point, a talk's
// opening, body and close, and delivery: voice, body, slides. Its stations: 0 the
// demonstration table (openings, outlines, slides), 1 the lectern (breath, pace,
// voice), 2 the listeners' seats (what a talk sounds like from the audience).
// The people: Wen, the nervous first speaker, and Fatima, the timekeeper. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'comm101-1',
    title: 'Calming nerves and finding your voice',
    minutes: 12,
    goals: [
      'Explain what nerves are and why they are not a sign you will fail',
      'Steady your body with slow breathing and a planned first sentence',
      'Use out-loud practice and a pause instead of rushing',
    ],
    steps: [
      {
        say: "Welcome to the Speaking Hall. I'm Professor Venkataraman. I was terrified of speaking until I was twenty-five. Today I'll show you what changed.",
        board: {
          title: 'COMM 101 · Lesson 1: Nerves and voice',
          lines: [
            'Nerves are normal, and they can be used',
            'Breathe out long, then speak slowly',
            'Plan the first sentence word for word',
            'Practice out loud, never only in your head',
          ],
        },
      },
      { say: 'Start with the honest news. Nearly everyone is nervous before a talk, including people who speak for a living. The goal is not zero nerves.' },
      {
        say: 'Here is what nerves are. Your body decides this is a big moment and releases adrenaline. It is the same stuff that helps you run from a car.',
        board: {
          title: 'What nerves are',
          lines: [
            'Adrenaline: heart pounds, breath goes quick and shallow',
            'Hands shake, mouth goes dry, voice rises',
            'Same body feeling as excitement',
            'It is energy. Your job is to steer it.',
          ],
        },
      },
      { say: 'Notice the last line. Fear and excitement feel almost the same in the body. Telling yourself "I am excited" is easier to believe than "calm down".' },
      { say: 'Next, a comfort. Psychologists call it the illusion of transparency: we think our nerves show far more than they do. Listeners watch the message.' },
      {
        check: {
          ask: 'Wen says, "My hands shake, so the whole room can tell I am a mess." What is the most useful thing to tell him?',
          replies: [
            'Listeners notice far less of it than you feel, so keep going',
            'Shaking hands mean he is unprepared, so he should cancel',
            'He should hold perfectly still until the shaking stops',
          ],
          right: 0,
          why: 'Research on the illusion of transparency shows speakers feel their nerves much more than listeners see them. Shaking is not proof of poor preparation, and fighting it only adds stress.',
        },
      },
      {
        say: 'Now a tool for the next minute: slow breathing. Breathe in through your nose for about four counts, then out through your mouth for six to eight.',
        board: {
          title: 'The long exhale',
          lines: [
            'In through the nose: count of 4',
            'Out slowly through the mouth: count of 6 to 8',
            'Repeat 3 to 5 times before you stand up',
            'Longer out than in slows the heart',
          ],
        },
      },
      { say: 'Why does it work? A long exhale tells your body the emergency is over, and your heart rate drifts down. It is simple physiology, and it is free.' },
      { say: 'Try it with me once, right now. In for four. Out, slowly, for six. Feel your shoulders drop. That is the whole technique.' },
      {
        lab: {
          title: 'Breathe, plant, and say the first sentence',
          at: 1,
          intro: 'Come up to the lectern. Wen is standing here, hands shaking, and I want you to take his place and try the first thirty seconds.',
          steps: [
            {
              do: 'Plant both feet and breathe out long',
              see: 'You stand with feet shoulder-width apart, hands resting on the lectern. After three long exhales your shoulders drop and the room feels a little quieter.',
            },
            {
              do: 'Say your first sentence at a rushed pace',
              see: 'You blast through it in two seconds. It sounds breathless, your voice jumps higher, and Fatima winces. Listeners missed half the words.',
            },
            {
              do: 'Pause, then say it slowly',
              see: 'You look up, wait one full second, and say it at half the speed. The same sentence sounds sure of itself, and your own breath steadies as you hear it.',
            },
            {
              do: 'Check the pace against the timekeeper',
              ask: 'Fatima says the clear pace is roughly 130 words a minute. A rushed nervous speaker often hits 180 or more. Which is closer to your calm pace?',
              replies: ['About 130 words a minute', 'About 200 words a minute', 'About 60 words a minute'],
              right: 0,
              why: 'Conversational speech runs roughly 120 to 150 words a minute. Nervous speakers speed up without noticing, and 60 would sound like a slow reading. Aim for the calm middle.',
            },
          ],
          record: 'In your own words: what changed in your voice and body when you paused and slowed down?',
          after: 'Slow is not boring. Slow is what confidence sounds like to a listener.',
        },
      },
      { say: 'Second tool: know your first sentence cold. Memorize the first one or two sentences, word for word. The rest of the talk follows from that start.' },
      { say: 'Why? The first thirty seconds are when nerves peak. A sentence already in your mouth carries you past the hardest moment.' },
      {
        say: 'Third tool, and the one most beginners skip: practice out loud. Reading your notes silently feels like practice, but your mouth has not done a thing.',
        board: {
          title: 'How to practice',
          lines: [
            'Say it out loud, standing up',
            'Time it with a clock or your phone',
            'Do it at least three full times',
            'Record once. It is awkward, and it works.',
          ],
        },
      },
      { say: 'Wen learned this the hard way: reading it in his head did not help, saying it did. Saying it out loud shows you the places where the words trip you.' },
      {
        check: {
          ask: 'You have a talk tomorrow. Which preparation helps your nerves most?',
          replies: [
            'Reading your slides in your head five times tonight',
            'Saying the full talk out loud, standing, with a timer, three times',
            'Memorizing every word so you never need to think',
            'Skipping practice so that it sounds natural',
          ],
          right: 1,
          why: 'Out-loud, timed practice builds the speaking skill itself. Silent reading skips the mouth. A fully memorized script is brittle: one lost word and you panic.',
        },
      },
      {
        note: {
          prompt: 'Write your own plan for the minute before you speak: when you will breathe, what your first sentence is, and one thing you will tell yourself.',
          example: 'Three long exhales in the hallway. First line: "Last winter I learned something about sleep." Tell myself: this is just excitement.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a first sentence you can say',
          kind: 'write',
          prompt: 'Write the first sentence of a short talk about something you really know (a hobby, a skill, a place). It should name your subject, be short enough to say in one breath, and begin with no apology.',
          starter: 'Um, I guess I am sorry but I was asked to talk about some stuff I do on weekends and it is probably going to be boring.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Short enough for one breath (6 to 22 words)', words: [6, 22] },
            { name: 'No apology or hedge', lacks: "\\b(sorry|boring|I guess|probably|um|uh|just a)\\b", flags: 'i' },
          ],
          hints: [
            'Cut every apology: "sorry", "I guess", "probably going to be boring". They tell listeners to stop listening.',
            'Start with a fact or a picture from your subject, like "Every Saturday I wake up at five to go fishing."',
          ],
          solution: 'Every Saturday I wake up at five to go fishing.',
          review: 'Is it one clear sentence the student could say in a single breath? It should name the subject and sound confident, with no apology or filler such as "um" or "I guess".',
          after: 'Say that sentence out loud three times. That is the start of a talk you will not forget.',
        },
      },
    ],
    recap: [
      'Nerves are adrenaline. They feel like excitement, and listeners notice far less of them than you do.',
      'A long exhale (in for 4, out for 6 to 8) steadies your body before you speak.',
      'Know your first sentence cold, then pause and speak slowly: about 130 words a minute is calm.',
      'Practice out loud, standing up, with a timer. Silent reading does not count.',
    ],
    words: [
      { term: 'adrenaline', means: 'the hormone that speeds your heart and breathing when you feel a big moment coming' },
      { term: 'illusion of transparency', means: 'the habit of thinking your nerves show to others far more than they really do' },
      { term: 'long exhale', means: 'breathing out longer than you breathe in to slow your heart rate' },
      { term: 'pace', means: 'how fast you speak, usually counted in words per minute' },
      { term: 'pause', means: 'a deliberate silence that lets a point land and lets you breathe' },
      { term: 'filler words', means: 'sounds like "um", "uh" and "like" that fill silence' },
    ],
    homework: {
      deed: 'Record a 60-second talk on your phone, then listen to it',
      how: 'Pick any topic you know. Do three long exhales, then say a first sentence you planned, then talk for one minute, standing up. Record it on your phone. Play it back and write down how many ums you hear and whether you rushed. Do it again and see what changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'comm101-2',
    title: 'Knowing your listeners and your point',
    minutes: 12,
    goals: [
      'Describe an audience by who they are, what they know and what they care about',
      'Write a one-sentence point for a talk',
      'Cut a topic down to what fits the time you have',
    ],
    steps: [
      {
        say: "Last time we worked on the speaker. Today we turn around and look at the people in the seats. A talk is for them, not for you.",
        board: {
          title: 'COMM 101 · Lesson 2: Listeners and point',
          lines: [
            'Know who is listening and what they care about',
            'Decide your purpose: inform, persuade or celebrate',
            'Write your point in one sentence',
            'Cut everything that does not serve it',
          ],
        },
      },
      { say: 'Here is a mistake nearly every beginner makes. They start with a topic, like "sleep", and pour in everything they know. Listeners drown.' },
      {
        say: 'A topic is a subject area. A point is the one thing you want listeners to leave with. Compare these two.',
        board: {
          title: 'Topic versus point',
          lines: [
            'Topic: sleep',
            'Point: Going to bed at the same time each night',
            '   makes mornings easier to face.',
            'A topic is a shelf. A point is a single idea.',
          ],
        },
      },
      { say: 'To get from topic to point, ask what you want listeners to know, feel or do when you finish. Fill in the blank: "When I finish, they will ___."' },
      {
        check: {
          ask: 'Which is a point rather than a topic?',
          replies: [
            'The history of the bicycle',
            'Bike commuting',
            'You can cut your commute costs by riding a bike to work two days a week',
            'Things about bikes',
          ],
          right: 2,
          why: 'A point is a full claim a listener can agree with, disagree with or act on. The others are only subject areas: you still would not know what to say about them.',
        },
      },
      { say: 'Now your listeners. Before you write a word, ask three questions about them.' },
      {
        say: 'Audience analysis can be that simple. Three questions, and the answers shape every choice you make.',
        board: {
          title: 'Three questions about your listeners',
          lines: [
            'Who are they? Age, job, how many, why are they here?',
            'What do they already know about my topic?',
            'What do they care about? What is in it for them?',
          ],
        },
      },
      { say: 'Why it matters: I could explain compound interest to twelve-year-olds or to bankers with the same point. The two talks would sound nothing alike.' },
      { say: 'So before you write a word, picture one real person in the back row. Talk to that person, and the whole room will feel it.' },
      {
        lab: {
          title: 'One point, two audiences',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out two cards for the same talk. We will see how the audience changes it.',
          steps: [
            {
              do: 'Read the point card',
              see: 'The card reads: "Saving a little every month beats saving a lot once in a while." Two audience cards sit beside it: a group of high-school seniors, and a group of retirees.',
            },
            {
              do: 'Choose the best opening for the seniors',
              ask: 'Which opening would grab high-school seniors most?',
              replies: [
                'Imagine you save $50 a month from your summer job starting now',
                'Picture the pension you will draw at sixty-five',
                'Let me define the word "asset"',
              ],
              right: 0,
              why: 'Seniors care about their own next few years. A near-term picture they can see themselves in works. The retirement picture and the jargon definition do not connect to their situation.',
            },
            {
              do: 'Adapt the talk for the retirees',
              see: 'You swap the summer job for a pension and a fixed income. The point stays the same. The example, the vocabulary and the stakes all change to fit the room.',
            },
            {
              do: 'Note what stayed the same',
              ask: 'What did not change between the two talks?',
              replies: ['The one-sentence point', 'The examples', 'The opening story'],
              right: 0,
              why: 'The point is the core, and it stays put. The examples, stories and words are what you adapt to the audience.',
            },
          ],
          record: 'Think of a real audience you may face (a class, a team, a family dinner). Who are they and what do they care about?',
          after: 'Same point, different doors in. That is what it means to know your listeners.',
        },
      },
      { say: 'One more habit: write your listeners down. A sticky note that says "new hires, nervous, want to know what to do first" keeps you honest.' },
      { say: 'Next, your purpose. Most talks do one of three jobs: they inform, they persuade, or they celebrate or honor, like a toast or a eulogy.' },
      { say: 'Know which one you are doing. A talk that tries to inform and persuade and entertain all at once usually does none of them well.' },
      {
        say: 'Last piece: fit the point to the time. You cannot fit everything you know into a few minutes. Cutting is the skill.',
        board: {
          title: 'How much fits',
          lines: [
            'Calm speaking pace: about 130 words a minute',
            '5 minutes is about 650 words',
            'Fewer points, better supported, are remembered',
            'Aim for one point and two or three supports',
          ],
        },
      },
      {
        solve: {
          title: 'How many words fit',
          prompt: 'You will speak for 6 minutes at a calm pace of about 130 words a minute, including pauses built into that pace. About how many words should your finished talk hold?',
          answer: 780,
          tolerance: 5,
          unit: 'words',
          hints: [
            'Words = minutes × words per minute.',
            '6 × 130 = ? Remember this is the spoken length, not a page count.',
          ],
          solution: 'Words = 6 minutes × 130 words a minute = 780 words. Many beginners write twice that and then rush. Cutting to 780 lets you pause and breathe.',
          after: 'Fatima says most speakers run long and almost never short. Plan to fit.',
        },
      },
      {
        check: {
          ask: 'Fatima has a 5-minute slot and a talk with six points. Her best move?',
          replies: [
            'Talk faster so that all six fit',
            'Choose the two or three points that serve her main point and cut the rest',
            'Squeeze every point into a single long sentence',
          ],
          right: 1,
          why: 'Cutting protects clarity and the clock. Speeding up lowers understanding, and listeners remember a few well-supported points far better than a crowded list.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a topic and a point, and why does knowing your listeners help you choose a point?',
          look: ['topic', 'point', 'listeners', 'care', 'one'],
          model: 'A topic is a subject area, like sleep. A point is one claim about it that I want listeners to leave with. Knowing who they are and what they care about tells me which point matters to them and how to explain it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your point',
          kind: 'write',
          prompt: 'Write a one-sentence point for a talk. Name your audience in the sentence, and say what they will be able to do or understand after hearing you.',
          starter: 'Today I want to talk about nutrition.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 10 and 30 words', words: [10, 30] },
            { name: 'Says what listeners will do or understand', uses: "\\b(can|will|how to|learn|understand|choose|avoid|start|stop|use)\\b", flags: 'i' },
            { name: 'Not just a topic (no "talk about" or "going to cover")', lacks: "talk about|going to cover|today i want", flags: 'i' },
          ],
          hints: [
            'A topic says what you are covering. A point says what listeners will take away.',
            'Try: "After this talk, first-year students can pack three cheap, healthy lunches for the week."',
          ],
          solution: 'After this talk, first-year students can pack three cheap, healthy lunches for the whole week.',
          review: 'Does it make one claim or promise, aimed at a named audience, that someone could agree with or act on? A mere topic ("nutrition") should not pass.',
          after: 'If you cannot say your point in one sentence, you are not ready to say it in five minutes.',
        },
      },
    ],
    recap: [
      'A topic is a subject. A point is one claim the audience can leave with.',
      'Ask three things about listeners: who they are, what they know, what they care about.',
      'The point stays; the examples, words and stories change to fit the audience.',
      'Talks run about 130 words a minute, so cut to a few points that fit the time.',
    ],
    words: [
      { term: 'topic', means: 'the subject area of a talk, such as "sleep"' },
      { term: 'point', means: 'the one main message you want listeners to leave with, stated as a full sentence' },
      { term: 'audience analysis', means: 'learning who your listeners are, what they know and what they care about before you plan the talk' },
      { term: 'purpose', means: 'what a talk is for: to inform, to persuade or to celebrate' },
      { term: 'support', means: 'the examples, facts and stories that back up a point' },
    ],
    homework: {
      deed: 'Write a one-sentence point and list three audience facts',
      how: 'Pick a talk you could really give within the next month. Write its point in one sentence. Below it, list: who will be there, what they already know, and what they care about. Then check your point against those three answers and rewrite it if it does not fit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'comm101-3',
    title: 'Structure: opening, body and close',
    minutes: 13,
    goals: [
      'Build an opening that gets attention, states the point and previews the body',
      'Organize the body into two or three clear main points with signposts',
      'Close with a signal, a restatement and a memorable last line',
    ],
    steps: [
      {
        say: "You have a point. Now it needs a shape. A talk without structure is a pile of good ideas that the listener has to sort for you.",
        board: {
          title: 'COMM 101 · Lesson 3: Structure',
          lines: [
            'Opening: attention, point, preview',
            'Body: two or three main points, supported',
            'Close: signal, restate, last line',
            'Signposts tell listeners where they are',
          ],
        },
      },
      { say: 'Listeners cannot flip back a page. They hear each word once. Structure is how you make a talk easy to follow when there is no going back.' },
      {
        say: 'Start with the opening. It has three jobs, and they come in this order.',
        board: {
          title: 'The opening: three jobs',
          lines: [
            '1. Get attention: a story, a question, a vivid fact',
            '2. State your point in one sentence',
            '3. Preview the main points ("Three things...")',
            'Aim for about 10% of the talk',
          ],
        },
      },
      { say: 'The first job is attention. Good tools: a short true story, a question the audience can answer silently, or a striking fact.' },
      { say: 'Skip the joke you found online unless it truly fits. A forced joke that dies is a hard thing to recover from.' },
      { say: 'What about "Hi, my name is Sam and today I am going to talk about..."? That is the weakest start. It spends your best seconds on the dullest words.' },
      {
        lab: {
          title: 'Two openings, from the listeners’ seats',
          at: 2,
          intro: 'Take a seat in the audience. Wen and Fatima will each open the same talk about sleep, and you tell me what the room feels.',
          steps: [
            {
              do: 'Hear Wen’s opening',
              see: 'Wen says: "Um, hi, so today I am going to be talking about sleep, which is, you know, a pretty important topic." Heads dip toward phones. The clock is on green and nothing has happened.',
            },
            {
              do: 'Hear Fatima’s opening',
              see: 'Fatima waits a beat, then: "Last Tuesday I slept four hours and ran a red light I did not see. Tonight I will show you three habits that give you your sleep back." The room goes still and looks up.',
            },
            {
              do: 'Name what her opening did',
              ask: 'Which choice made Fatima’s opening work?',
              replies: [
                'It began with a short true story, stated the point and previewed three habits',
                'It was longer and more detailed than Wen’s',
                'It started with a famous quotation',
              ],
              right: 0,
              why: 'A story for attention, a clear promise for the point and a preview of "three habits" are the opening’s three jobs. Length and a quotation are not what made it work.',
            },
          ],
          record: 'In your own words: what would your own opening be if your talk were about something you love?',
          after: 'Listeners decide in the first few seconds whether the talk is worth their attention. Earn it.',
        },
      },
      {
        say: 'Now the body. Pick two or three main points. Three is easy to hold in the head, though two is fine and four is a stretch.',
        board: {
          title: 'The body',
          lines: [
            'Two or three main points, each one sentence',
            'Support each: example, story, fact or comparison',
            'Signpost: "First...", "Next...", "Finally..."',
            'Order: time, steps, topic, or problem then solution',
          ],
        },
      },
      { say: 'Signposts are spoken headings. "My second point is cost." Those few words let a listener who zoned out for ten seconds find the road again.' },
      {
        check: {
          ask: 'You are explaining how to change a bike tire. Which order of main points fits best?',
          replies: [
            'Types of bicycle, then the history of tires',
            'Remove the wheel, patch the tube, then reinstall the wheel',
            'Reinstall, then remove, then patch',
            'Why bikes are fun, then why tires matter',
          ],
          right: 1,
          why: 'A how-to follows time order: steps in the order you do them. The other lists drift off topic or put the steps backward.',
        },
      },
      { say: 'Now the close. A talk without a close just stops, and the audience is left waiting. The close has three small jobs.' },
      {
        say: 'First, signal that the end is coming: "To wrap up." Then restate the point and main points quickly. Last, a final line they will remember.',
        board: {
          title: 'The close',
          lines: [
            'Signal: "To close..." — listeners perk up',
            'Restate your point and your main points briefly',
            'Last line: a call to action, a callback or an image',
            'Stop. Do not add "so... yeah" or "that is all I have."',
          ],
        },
      },
      { say: 'Here is a classic. In the opening, tell them what you will say. In the body, say it. In the close, remind them what you said.' },
      { say: 'On paper that looks repetitive. Out loud, it is how people remember, because they hear each word only once.' },
      { say: 'And one more rule: end on purpose. A strong last line, then silence. Resist the urge to add one more fact or to say thank you three times.' },
      {
        solve: {
          title: 'Timing the parts',
          prompt: 'Your talk is 8 minutes. You plan a 1-minute opening and a 1-minute close, and three main points of equal length in the body. How many minutes does each main point get?',
          answer: 2,
          unit: 'minutes',
          hints: [
            'First take the opening and close out of the 8 minutes. What is left for the body?',
            '8 − 1 − 1 = 6 minutes for the body. Divide that among three points.',
          ],
          solution: 'Body time = 8 − 1 − 1 = 6 minutes. Three equal points: 6 ÷ 3 = 2 minutes each.',
          after: 'Two minutes is room for one claim, one example and one transition. Not a minute more.',
        },
      },
      {
        check: {
          ask: 'A speaker ends with "Well, I think that is about it. Um, thanks, I guess." What is the main problem?',
          replies: [
            'It is too long',
            'She never signaled, restated her point or gave a memorable last line',
            'She should have added more facts at the end',
          ],
          right: 1,
          why: 'The close needs a signal, a restatement and a strong last line. "That is about it" and "I guess" drain the energy and leave the audience with nothing to take away.',
        },
      },
      { note: { prompt: 'Write the outline for a 3-minute talk you could give: your point, your opening idea, your 2 or 3 main points and your last line.', example: 'Point: walking beats the snooze button. Open: a story of my 6 a.m. walk. Points: energy, mood, cost. Last line: "Tomorrow, walk instead."' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an opening',
          kind: 'write',
          prompt: 'Write a 3-to-4-sentence opening for a talk. Begin with a short story, question or fact. Then state your point. Then preview your main points with a number, like "three ways".',
          starter: 'Hi, my name is Chris and today I am going to talk about saving money.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Previews with a number (two, three, four, 2, 3 or 4)', uses: "\\b(two|three|four|2|3|4)\\b", flags: 'i' },
            { name: 'No "my name is" or "today I am going to talk"', lacks: "my name is|going to talk|going to be talking", flags: 'i' },
          ],
          hints: [
            'Sentence 1 grabs attention: a moment, a question or a surprising fact.',
            'Sentence 2 states your point. Sentence 3 previews: "I will show you three ways to ..."',
          ],
          solution: 'Last month I spent $140 on food I threw away. You can stop that waste without cutting a single meal you love. Today I will show you three habits that keep groceries from going to the trash. They take about ten minutes a week.',
          review: 'Does the opening start with something that grabs attention, state a clear point and preview the main points with a number? Avoid "my name is" starts and filler.',
          after: 'Read it aloud twice. If any sentence feels clumsy in your mouth, rewrite it until it does not.',
        },
      },
    ],
    recap: [
      'An opening has three jobs in order: get attention, state your point, preview the main points.',
      'The body is two or three main points, each supported and signposted so listeners can follow.',
      'The close signals the end, restates the point and finishes on a memorable last line.',
      'Plan time by parts: opening and close are short; the body gets the rest, split among the points.',
    ],
    words: [
      { term: 'opening', means: 'the start of a talk: attention, point and preview' },
      { term: 'body', means: 'the main part of a talk, built from two or three supported points' },
      { term: 'close', means: 'the end of a talk: a signal, a restatement and a last line' },
      { term: 'preview', means: 'a sentence in the opening that names the main points to come' },
      { term: 'signpost', means: 'a spoken marker such as "my second point" that tells listeners where you are' },
      { term: 'call to action', means: 'a closing request for listeners to do one specific thing' },
    ],
    homework: {
      deed: 'Outline a 3-minute talk on one index card',
      how: 'On a single index card or half sheet of paper, write: your one-sentence point; your opening (story, question or fact) in full; two or three main points with one support each; and your closing line in full. Then say the opening and the closing aloud five times each until you can do them without looking.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'comm101-4',
    title: 'Delivery: voice, body and slides',
    minutes: 13,
    goals: [
      'Use pace, pause, volume and pitch to keep listeners with you',
      'Use eye contact, posture and gesture to look natural and sure',
      'Design slides that support the speaker rather than replace the speaker',
    ],
    steps: [
      {
        say: "Delivery is how a talk reaches the ear and the eye. The best outline in the world falls flat if it is mumbled to the floor. Let's fix that.",
        board: {
          title: 'COMM 101 · Lesson 4: Delivery',
          lines: [
            'Voice: pace, pause, volume, pitch',
            'Body: eyes, stance, gesture',
            'Slides: help the listener, never replace you',
            'Practice with the clock and a mirror',
          ],
        },
      },
      {
        say: 'Start with the voice. It has four dials you can turn on purpose.',
        board: {
          title: 'The four dials of voice',
          lines: [
            'Pace: slow for key ideas, quicker for easy ones',
            'Volume: loud enough for the back row, softer to draw in',
            'Pitch: let it rise and fall; a flat voice sounds bored',
            'Pause: silence before and after a key point',
          ],
        },
      },
      { say: 'Variety is the secret. A voice that never changes is a hum. Change pace, drop your volume, pause before the big idea, and listeners lean in.' },
      { say: 'Practice each dial separately. Read one paragraph three times: once fast, once slow, once with a pause before every key word.' },
      { say: 'The pause is the most powerful and the least used. To you, a one-second pause feels like an hour. To a listener, it sounds thoughtful and sure.' },
      { say: 'Pauses also fix filler words. Fatima counts the ums and likes. They fill silence because silence scares us. Swap the um for a quiet breath.' },
      {
        lab: {
          title: 'Fix a flat voice at the lectern',
          at: 1,
          intro: 'Step up to the lectern. Fatima will read the same sentence three ways, and you hear what each dial does.',
          steps: [
            {
              do: 'Hear it in a flat, steady voice',
              see: 'Fatima reads: "This single change cut our costs in half." Same speed, same pitch, every word equal. The key word "half" does not stand out at all.',
            },
            {
              do: 'Hear it with a pause and stress',
              see: 'She reads: "This single change cut our costs... in HALF." A short pause before the last word, a little more volume on it. The room perks up on that word.',
            },
            {
              do: 'Choose where a speaker should pause',
              ask: 'In "We lost the game by one point, and I made the mistake that cost us," where would a pause work best?',
              replies: [
                'Before "the mistake that cost us"',
                'After the word "the" every time it appears',
                'Never; pausing loses the audience',
              ],
              right: 0,
              why: 'Pause before the idea you want to land. A pause after a small word like "the" only sounds like stumbling, and good speakers pause often.',
            },
            {
              do: 'Check the mirror',
              see: 'Along the back wall the mirror shows you standing straight, hands loose at your sides, then one open hand rising as you make a point. It looks natural, not stiff.',
            },
          ],
          record: 'In your own words: which dial of your voice do you most need to practice, and what one sentence will you use to try it?',
          after: 'Marking pauses on your notes with a slash is a trick professionals use. Try it.',
        },
      },
      { say: 'Your voice is only half of delivery. The other half is what the room sees, and it starts the moment you walk to the front.' },
      {
        say: 'Now your body. Listeners watch you as much as they hear you. The basics are plain: where you look, how you stand and what your hands do.',
        board: {
          title: 'The body',
          lines: [
            'Eyes: look at one person for a whole thought, then move',
            'Stand: feet shoulder-width, weight even, no pacing',
            'Hands: loose; gestures match what you say',
            'Face: let it show what you mean',
          ],
        },
      },
      { say: 'For eye contact, pick one person and finish a whole sentence to them, then move on. Do not sweep the room like a lighthouse and look at no one.' },
      { say: 'Watch for habits: rocking, jingling keys, hands clasped in front like a fig leaf. None is a sin. They only distract when you do them nonstop.' },
      {
        check: {
          ask: 'A speaker keeps looking at the screen behind her and reads from it. What is the best fix?',
          replies: [
            'Read faster so that it is over sooner',
            'Face the audience, know the slide, and glance back only to check',
            'Turn the screen off and put everything in handouts',
          ],
          right: 1,
          why: 'You should know your slides well enough to speak to people. A quick glance is fine. Turning your back and reading is the speaker handing the talk to the screen.',
        },
      },
      {
        say: 'Last: slides. Slides are for things that words alone do badly: a picture, a chart, a diagram. They are not your script.',
        board: {
          title: 'Slides that work',
          lines: [
            'One idea per slide, ideally as a headline sentence',
            'Few words; large type (a rule of thumb: 30 point or more)',
            'A picture or a simple chart beats a bullet list',
            'Never read your slides aloud word for word',
          ],
        },
      },
      { say: 'Why? Because a listener cannot read a crowded slide and listen to you at the same time. The slide wins, and you lose them.' },
      {
        check: {
          ask: 'Which slide would you rather show behind you while you tell a story about a rescue at sea?',
          replies: [
            'A full-screen photo of the sea and nothing else',
            'The whole story typed out in small text',
            'A bulleted list of every fact about the rescue',
          ],
          right: 0,
          why: 'A strong image supports your story and lets people listen. A typed story or a long list makes them read instead of hearing you.',
        },
      },
      {
        lab: {
          title: 'Rescue a crowded slide',
          at: 0,
          intro: 'Come to the demonstration table. I have a slide from a real student talk here, and it is packed. We will fix it together.',
          steps: [
            {
              do: 'Look at the original slide',
              see: 'It shows eleven bullet points in small type, a logo in each corner and a paragraph quoted from a website. Even from two feet away you cannot read it in a few seconds.',
            },
            {
              do: 'Pick the main idea',
              ask: 'The slide’s real message is "Most waste is food." What is the best new slide?',
              replies: [
                'A big headline: "Most waste is food." plus one simple chart',
                'The same bullets, but in smaller type',
                'The paragraph split into four columns',
              ],
              right: 0,
              why: 'One headline idea, large type and a single visual make a slide readable in seconds. Smaller type or more columns only crowd it further.',
            },
            {
              do: 'Move the detail into your voice',
              see: 'You cut the bullets. The numbers and the story go into what you say aloud. The slide just shows the chart. The audience listens to you again.',
            },
          ],
          record: 'In your own words: what should be on a slide, and what should stay in your voice?',
          after: 'If your slides could be handed out and read without you, you did not need to be there. Make yourself necessary.',
        },
      },
      {
        solve: {
          title: 'Counting filler words',
          prompt: 'Fatima counted 24 filler words (ums, likes, you-knows) in a 6-minute talk. How many fillers per minute is that?',
          answer: 4,
          unit: 'per minute',
          hints: [
            'Rate = count ÷ time.',
            '24 ÷ 6 = ?',
          ],
          solution: '24 fillers ÷ 6 minutes = 4 fillers per minute. That is one every 15 seconds, which is easy for a listener to notice.',
          after: 'Once you hear your own number, you start catching them. Ask a friend to count yours.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: name two things you will do with your voice and one thing with your body or slides to deliver a talk better.',
          look: ['pause', 'pace', 'eye', 'slide', 'practice'],
          model: 'I will pause before key ideas and vary my pace so I am not flat. I will look at one person at a time through a whole sentence. And my slides will have one idea and a big picture, not paragraphs.',
        },
      },
      {
        code: {
          title: 'Turn a bullet list into a headline',
          kind: 'write',
          prompt: 'Rewrite this crowded slide as one headline sentence of 10 words or fewer that states its main idea: "Sleep: 7 to 9 hours is the recommended amount for adults; caffeine late in the day; screens before bed; consistent schedule."',
          starter: 'Sleep: 7 to 9 hours is the recommended amount for adults; caffeine late in the day; screens before bed; consistent schedule.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Ten words or fewer', words: [1, 10] },
            { name: 'Mentions sleep', uses: "\\bsleep\\b", flags: 'i' },
            { name: 'No semicolons', lacks: ';' },
          ],
          hints: [
            'Ask: if listeners remembered one sentence, what should it be?',
            'Try something like "Adults need seven to nine hours of sleep." and put the rest in your voice.',
          ],
          solution: 'Adults need seven to nine hours of sleep.',
          review: 'Is it a single clear sentence of ten words or fewer that states the main idea and mentions sleep? No semicolons or lists.',
          after: 'That one line is the slide. Everything else, the caffeine and screens, comes out of your mouth.',
        },
      },
    ],
    recap: [
      'Four dials of voice: pace, volume, pitch and pause. Vary them, and pause before key ideas.',
      'Look at one person for a whole sentence; keep your stance steady and your hands loose.',
      'Slides carry pictures and headlines. You carry the explanation. Never read a slide aloud.',
      'Practice with a timer, record yourself and count your fillers. What you can measure, you can fix.',
    ],
    words: [
      { term: 'vocal variety', means: 'changing pace, volume and pitch so your voice does not go flat' },
      { term: 'eye contact', means: 'looking at individual listeners, one at a time, for a whole thought' },
      { term: 'gesture', means: 'a movement of the hands or body that matches what you are saying' },
      { term: 'headline slide', means: 'a slide built around one idea written as a short sentence, often with one picture' },
      { term: 'stress', means: 'extra volume or force on the one word in a sentence that matters most' },
      { term: 'rule of thumb', means: 'a handy guideline that is useful but not exact' },
    ],
    homework: {
      deed: 'Record a 2-minute talk and count your filler words',
      how: 'Give a 2-minute talk on any topic, standing, and record it on your phone video. Watch it once with the sound off to check your stance, eyes and hands. Then watch it with sound and count every um, uh and like. Divide by two to get fillers per minute, then record again and try to lower the number.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'comm101-5',
    title: 'Rehearsal that actually works',
    minutes: 13,
    goals: [
      'Run a three-pass rehearsal: rough, timed and real',
      'Trim a talk to finish about thirty seconds early',
      'Review a recording and pick one thing to fix',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you learned the pieces. Now we make them reliable. Today is rehearsal: the practice that turns a plan into a talk.',
        board: {
          title: 'COMM 101 · Lesson 5: Rehearsal',
          lines: [
            'Three passes: rough, timed, real',
            'Keep going when you stumble',
            'Notes are cues, not a script',
            'Record it and review it',
          ],
        },
      },
      { say: 'Most people rehearse once, stop at every mistake, and call it done. That builds the habit of stopping. On the day, you do not get to stop.' },
      {
        say: 'Pass one is rough. Stand up, say the talk out loud with your outline, and find where the words trip you.',
        board: {
          title: 'Pass 1: rough',
          lines: [
            'Standing, out loud, with your outline',
            'Goal: find where the words trip you',
            'Do not stop. Mark the rough spot and go on',
            'Expect it to run long the first time',
          ],
        },
      },
      { say: 'Why not stop? Because a speaker who can recover mid-sentence earns trust. Practice the recovery with the talk: a breath, a restart, onward.' },
      {
        say: 'Pass two is timed. Use a timer, speak at a calm pace, and trim until you finish about thirty seconds early.',
        board: {
          title: 'Pass 2: timed',
          lines: [
            'Timer running, calm pace of about 130 words a minute',
            'Trim until you finish 30 seconds early',
            'Cut the weakest example first',
            'Never cut the opening or the close',
          ],
        },
      },
      { say: 'Finishing early is on purpose. On the day you will pause, smile, or lose a second. That buffer keeps you inside the clock.' },
      {
        check: {
          ask: 'Your first full run takes 11 minutes for a 9-minute slot. What is the best next step?',
          replies: [
            'Speak faster in the next run',
            'Cut the weakest material until a timed run lands near 8 and a half minutes',
            'Ask the organizer for extra time on the day',
          ],
          right: 1,
          why: 'Cutting protects clarity and the clock. Speeding up makes you hard to follow, and asking for more time puts your problem on someone else.',
        },
      },
      {
        say: 'Pass three is the real thing. Stand where you will stand, in the clothes you will wear, and run the whole talk with no stops.',
        board: {
          title: 'Pass 3: the real thing',
          lines: [
            'Same room, or one like it',
            'Full run, notes only, no stopping',
            'Say it to a person, or even a chair',
            'Record it on your phone',
          ],
        },
      },
      { say: 'Now notes. Do not write out every word to read it. A script pulls your eyes down and flattens your voice. Use a few key words instead.' },
      {
        say: 'Here is what good notes look like. One card, big writing, key words, with the first and last lines written out in full.',
        board: {
          title: 'Notes that work',
          lines: [
            'One card or page, writing big enough to see',
            'Key words, not whole sentences',
            'First line and last line written in full',
            'The clock time beside each main point',
          ],
        },
      },
      {
        lab: {
          title: 'Rehearse with the clock',
          at: 1,
          intro: 'Come up to the lectern. The speaker’s clock is on. You have a nine-minute slot, and we will run the talk the way a coach would.',
          steps: [
            {
              do: 'Run the talk straight through',
              see: 'You stop twice to restart a sentence. The clock reads 10:40, and the red lamp glows before you finish your close.',
            },
            {
              do: 'Run it again without stopping',
              see: 'A stumble comes in your second point. You breathe, say the sentence again and move on. Fatima, in the seats, does not even look up.',
            },
            {
              do: 'Decide what to cut',
              ask: 'The clock says 10:40 for a 9-minute slot. What do you cut first?',
              replies: ['The weakest example in the body', 'Your first sentence', 'Your last line'],
              right: 0,
              why: 'The weakest example costs the talk least. The opening and the close are the parts listeners remember, so they stay.',
            },
            {
              do: 'Time the trimmed run',
              ask: 'Your trimmed run ends at 8:30. Is that a good result?',
              replies: [
                'Yes. Thirty seconds early leaves room for pauses',
                'No. You should add material to use every second',
                'No. Anything under nine minutes means failure',
              ],
              right: 0,
              why: 'Finishing a little early is the goal. A buffer absorbs pauses and surprises, and no one has ever complained that a talk ended on time.',
            },
          ],
          record: 'In your own words: what will you do the next time you stumble in the middle of a rehearsal?',
          after: 'Practice the recovery and the talk together. That is what a real rehearsal is.',
        },
      },
      { say: 'Now the review. Recording yourself is humbling, and it is the fastest way to improve. Watch it once for the big things, then again for details.' },
      {
        say: 'Here is a checklist for a recording. Keep it short enough to use every time.',
        board: {
          title: 'Review a recording',
          lines: [
            'Is the point clear in the first minute?',
            'How fast? Does it sound rushed?',
            'Count the filler words in one minute',
            'Where did your eyes go: notes, floor, listeners?',
            'Pick ONE thing to fix in the next run',
          ],
        },
      },
      { say: 'Choose one thing, not ten. Fix one habit per run and the change sticks. A list of ten fixes only makes you more nervous.' },
      {
        check: {
          ask: 'A recording shows 12 ums in two minutes and a rushed ending. What is the best next step?',
          replies: [
            'Fix both, plus your gestures, all in the very next run',
            'Memorize the talk word for word so there is nothing to say um to',
            'Pick the filler words, fix those in one run, then check pace after',
          ],
          right: 2,
          why: 'One focus at a time works. Fixing everything at once overloads you, and a memorized script is brittle: one lost word and you panic.',
        },
      },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'Your draft is 1,170 words. The slot is 7 minutes, and you want to finish 30 seconds early, so you plan for 6.5 minutes at 130 words a minute. How many words must you cut?',
          answer: 325,
          tolerance: 5,
          unit: 'words',
          hints: [
            'First find the target: 6.5 minutes × 130 words a minute.',
            '6.5 × 130 = 845 words. Now subtract that from the draft.',
          ],
          solution: 'Target = 6.5 × 130 = 845 words. Cut = 1,170 − 845 = 325 words, about a quarter of the draft. That is normal for a first draft.',
          after: 'A quarter of a first draft is often spare. Cutting is the skill.',
        },
      },
      {
        note: {
          prompt: 'Write your rehearsal plan for the next talk you will give: the three passes, when you will do each and where you will stand.',
          example: 'Tonight: rough pass at my desk. Tomorrow: timed pass in the living room. Day before: real pass standing by the door, recorded.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Turn a script into a notes card',
          kind: 'write',
          prompt: 'Turn this paragraph into a notes card: three short lines of key words, no full sentences, no more than 20 words in all. Start the card with a word such as Start, Point or Close.',
          starter: 'On Sunday my whole family drove out to the lake and I realized that we should all slow down a little more often, so at the end I want to ask everyone to take three deep breaths with me.',
          tests: [
            { name: 'Three lines', count: '\\n', min: 2, max: 3 },
            { name: 'Short enough to glance at (6 to 20 words)', words: [6, 20] },
            { name: 'Key words only, no full sentences', lacks: '[.!?]' },
          ],
          hints: [
            'Boil each part to a few key words: where it begins, the point, the ending.',
            'Try one line each, such as "Start: Sunday at the lake".',
          ],
          solution: 'Start: Sunday at the lake\nPoint: slow down\nClose: 3 deep breaths',
          review: 'Is it a notes card, not a script? Look for three short lines of key words that would jog the speaker’s memory, with no full sentences.',
          after: 'A card you can read in one glance leaves your eyes on the listeners.',
        },
      },
    ],
    recap: [
      'Rehearse in three passes: rough, timed, then the real thing, and keep going when you stumble.',
      'Trim until you finish about thirty seconds early, cutting the weakest example first.',
      'Notes are key words on one card, with the first and last lines written out in full.',
      'Review a recording, then fix ONE thing in the next run.',
    ],
    words: [
      { term: 'rehearsal', means: 'practice of a talk, out loud, as close to the real thing as you can make it' },
      { term: 'timed run', means: 'a full practice with a timer, used to trim the talk to its slot' },
      { term: 'notes card', means: 'a small card of key words that jogs your memory instead of being read' },
      { term: 'buffer', means: 'spare time you leave on purpose so pauses and surprises do not push you over' },
      { term: 'recovery', means: 'getting back on track after a stumble with a breath and a restart' },
    ],
    homework: {
      deed: 'Do a timed, recorded run of a 3-minute talk and fix one thing',
      how: '1. Pick a 3-minute talk you know (your outline from lesson 3 works). 2. Put a timer on your phone and run it standing up, without stopping. 3. Record the run. 4. Play it back and count the filler words in one minute and the total time. 5. Choose ONE thing to fix, write it on a sticky note, and run it again. Keep both recordings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'comm101-6',
    title: 'Speaking to a hard room',
    minutes: 13,
    goals: [
      'Spot three hard rooms: skeptical, tired and mixed',
      'Change your opening and examples to fit each one',
      'Write an opening that meets an objection instead of ignoring it',
    ],
    steps: [
      {
        say: 'In lesson two we asked who your listeners are. That is easy with a friendly room. Today we practice the hard ones.',
        board: {
          title: 'COMM 101 · Lesson 6: Hard rooms',
          lines: [
            'Skeptical room: meet the doubt first',
            'Tired room: be shorter, move more',
            'Mixed room: explain once, simply',
            'Same point, different door in',
          ],
        },
      },
      { say: 'Let us start with a skeptical room. These are listeners who do not want to agree with you. Pushing harder only makes them dig in.' },
      {
        say: 'What works is to name their doubt early, fairly, in their own terms. Then give your best reason. People listen to someone who understood them first.',
        board: {
          title: 'Meeting a skeptical room',
          lines: [
            'Name the worry in fair words',
            'Show you have looked at their side',
            'Give your strongest reason, not all of them',
            'Use evidence they can check',
          ],
        },
      },
      { say: 'Notice what to avoid: "obviously" and "everyone knows". Those words tell the doubter you think they are slow. They stop listening.' },
      { say: 'Evidence matters most here. A number they can check, such as a figure from their own records, beats any adjective you could use.' },
      { say: 'Be fair, too. They may be right about part of it. If so, say so. Conceding a fair point makes the rest of your case stronger.' },
      {
        check: {
          ask: 'You must tell a team that the deadline is moving up. They already complain about being rushed. Which opening is best?',
          replies: [
            'Obviously, we all knew this deadline was coming',
            'I know a faster deadline feels unfair. I will show you what we are cutting to make it fit',
            'Everyone knows deadlines move, so please stop complaining',
          ],
          right: 1,
          why: 'It names their worry fairly and promises something useful. The others dismiss them, which turns a doubtful room into an angry one.',
        },
      },
      { say: 'Next, a tired room. Think of the last slot before lunch or the end of a long day. Listeners are hungry, and their attention is thin.' },
      {
        say: 'For a tired room, your tools are length and energy. Keep it short, make the point early, and change something every few minutes.',
        board: {
          title: 'Meeting a tired room',
          lines: [
            'Point in the first minute',
            'Shorter than the slot, if you may',
            'A question or a quick story every few minutes',
            'More pace and volume variety than usual',
          ],
        },
      },
      { say: 'A good rule from coaches: if your slot is twenty minutes and the room is tired, aim to finish at fifteen. Listeners will thank you.' },
      {
        check: {
          ask: 'You speak last before lunch, with a twenty-minute slot and a hungry room. What is your best plan?',
          replies: [
            'Finish near fifteen minutes with the point in the first minute',
            'Use all twenty minutes and add more detail',
            'Speak louder for the whole talk to keep them awake',
          ],
          right: 0,
          why: 'A tired room rewards a shorter talk with the point up front. More detail adds load, and constant loudness tires listeners further.',
        },
      },
      {
        say: 'Third, a mixed room: some experts, some beginners. You cannot lose either group. Explain each key term once, in a few plain words.',
        board: {
          title: 'Meeting a mixed room',
          lines: [
            'Explain each key term once, in plain words',
            'Say it quickly so experts do not drift away',
            'Use one example anyone can picture',
            'Save the fine detail for questions',
          ],
        },
      },
      {
        lab: {
          title: 'Same point, three hard rooms',
          at: 2,
          intro: 'Take a seat among the listeners. Three groups are filing in, and I want you to hear the same talk from their side.',
          steps: [
            {
              do: 'Hear the talk as the skeptics',
              see: 'The speaker says "Obviously this plan works." Arms fold across the row. The second the speaker names their doubt about cost, the arms loosen.',
            },
            {
              do: 'Hear the talk as the tired room',
              see: 'It is 4:30 on a Friday. The speaker takes twenty-two minutes, and by minute twelve half the row is looking at the clock.',
            },
            {
              do: 'Choose the fix for the tired room',
              ask: 'What would help this Friday room most?',
              replies: [
                'A shorter talk with the point in the first minute',
                'More slides with more words on them',
                'A louder voice for the whole twenty-two minutes',
              ],
              right: 0,
              why: 'Tired listeners need the point early and the talk shorter. More slides adds load, and shouting all the way through only tires them more.',
            },
            {
              do: 'Hear the talk as the mixed room',
              ask: 'The speaker uses the word "ROI" without explaining it. A beginner leans over to ask. What should the speaker have done?',
              replies: [
                'Explained it once in a few plain words and moved on',
                'Spent five minutes teaching the term to everyone',
                'Left it out and hoped nobody asked',
              ],
              right: 0,
              why: 'One quick plain explanation serves beginners and does not bore experts. A long lecture loses the experts, and skipping it loses the beginners.',
            },
          ],
          record: 'In your own words: which hard room are you most likely to face soon, and what is the first change you would make for it?',
          after: 'The point never changes. You change the door you use to bring people in.',
        },
      },
      { say: 'One more tip: find out before you speak. Ask the organizer, "Who will be there, and what do they think about this?" Two minutes saves a bad talk.' },
      { say: 'And watch the room as you go. If faces glaze over, change something: ask a question, tell a short story or shorten what is left.' },
      {
        explain: {
          ask: 'In your own words: how would you open a talk differently for a skeptical room than for a friendly one, and why?',
          look: ['doubt', 'worry', 'name', 'evidence', 'listen'],
          model: 'For a skeptical room I would name their doubt first in fair words, show I understand their side, and then give my best reason with evidence they can check. Pushing or dismissing them makes them stop listening.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Open for a skeptical room',
          kind: 'write',
          prompt: 'You are asking a group to switch to a new schedule. Write a 2 or 3 sentence opening that names their likely worry fairly, shows you looked into it, and promises what you will show them.',
          starter: 'Obviously everyone knows we should switch to the new schedule. I will explain why you are wrong to resist.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Short enough to say (25 to 60 words)', words: [25, 60] },
            { name: 'Speaks to them with you, your or we', uses: '\\b(you|your|we|our)\\b', flags: 'i' },
            { name: 'No dismissing words', lacks: '\\b(obviously|everyone knows|wrong to|sorry)\\b', flags: 'i' },
          ],
          hints: [
            'Start with their worry: "Some of you are concerned that..." and call it fair.',
            'Then say what you checked and what you are about to show them.',
          ],
          solution: 'Some of you worry the new schedule will cost us customers, and that is a fair concern. I looked at the last three months of sales to see if it is true. Here is what I found.',
          review: 'Does the opening name the listeners’ worry in fair words, show the speaker has done homework and promise something? It should not talk down to them.',
          after: 'Listeners who feel understood will give you a fair hearing. That is all a skeptical room asks.',
        },
      },
    ],
    recap: [
      'A skeptical room needs its doubt named fairly first, then your best reason with evidence.',
      'A tired room needs the point early, a shorter talk and a change of energy every few minutes.',
      'A mixed room needs each key term explained once, in plain words, with one easy example.',
      'Ask the organizer who will be there. The point stays the same; the way in changes.',
    ],
    words: [
      { term: 'skeptical', means: 'doubtful, not ready to agree until given a reason' },
      { term: 'objection', means: 'a reason a listener may give for disagreeing with you' },
      { term: 'jargon', means: 'special words of a field that outsiders may not know' },
      { term: 'energy', means: 'the liveliness of your voice, face and pace that keeps a room awake' },
      { term: 'mixed audience', means: 'listeners with very different levels of knowledge about your topic' },
    ],
    homework: {
      deed: 'Write two openings for the same point, for two different groups',
      how: '1. Pick one point you could explain (for example, why a habit helps). 2. Choose two real groups you know, such as classmates and your grandparents, or coworkers and a neighbor. 3. For each, write a 2 or 3 sentence opening that uses words, an example and a worry that group would recognize. 4. Say both out loud and time them. 5. Keep the page. Notice what changed and what stayed the same.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'comm101-7',
    title: 'From a pile of notes to a talk',
    minutes: 14,
    goals: [
      'Sort a messy pile of material into one point and its supports',
      'Order the supports and join them with transitions',
      'Work out how many words each part of a talk gets',
    ],
    steps: [
      {
        say: 'Real talks start as a mess: bullet points, half a spreadsheet, three stories and a quotation. Today we turn the pile into a shape.',
        board: {
          title: 'COMM 101 · Lesson 7: Pile to talk',
          lines: [
            'Dump everything, then choose the point',
            'Keep only what serves the point',
            'Order the supports, join with transitions',
            'Count words for each part',
          ],
        },
      },
      { say: 'Step one is to dump. Write down every idea you have, every fact, every story. Do not edit yet. A bigger pile gives you better things to cut.' },
      { say: 'Step two is to choose your point. Remember lesson two: one sentence, a claim your listeners could agree with or act on.' },
      { say: 'Aim for two or three supports. One feels thin, and four or more becomes a list that nobody can hold in their head.' },
      {
        say: 'Step three is the hard one. Test each item against the point. If it does not help prove or explain it, it goes, however good it is.',
        board: {
          title: 'The cutting test',
          lines: [
            'Does it prove or explain the point?',
            'Would the listeners miss it if it were gone?',
            'Is it the best example, or just one I like?',
            'No? Cut it. Save it for another talk.',
          ],
        },
      },
      { say: 'It hurts to cut a good story. Cut it anyway. Speakers who keep every favorite idea give talks that wander. Speakers who cut give talks that land.' },
      {
        check: {
          ask: 'Your point is "A community garden would bring neighbors together." Which item should you cut?',
          replies: [
            'A story of two neighbors who met while weeding',
            'The cost of the garden compared with a park bench',
            'A long history of the tomato',
          ],
          right: 2,
          why: 'The history of the tomato is interesting but does not prove the point. The other two show how a garden connects people and what it costs.',
        },
      },
      {
        say: 'Next, pick your two or three supports and put them in an order. Choose the order that helps the listener, not the one you found first.',
        board: {
          title: 'Orders that work',
          lines: [
            'Time: what happened, then what happens next',
            'Steps: first this, then this, then this',
            'Problem, then solution, then how to start',
            'Strongest last, or strongest first for a doubting room',
          ],
        },
      },
      { say: 'Now the glue: transitions. A transition is a short sentence that closes one part and opens the next. Without it, listeners lose their place.' },
      { say: 'Say your transitions out loud when you rehearse. On paper they look obvious. Spoken, they are what lets a listener breathe.' },
      {
        say: 'A good transition does two jobs in one breath: it says where you have been and it says where you are going.',
        board: {
          title: 'Transitions',
          lines: [
            '"That covers the cost. Next: who will do the work?"',
            '"So the problem is clear. Now, the fix."',
            '"We have seen what happens. Here is why."',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the note cards',
          at: 0,
          intro: 'Come to the demonstration table. Nine note cards are spread out for a talk on a community garden. Let us build the talk from them.',
          steps: [
            {
              do: 'Read the nine cards',
              see: 'They hold: a story about two neighbors, the budget, a map of empty lots, a joke about zucchini, the history of tomatoes, who would water it, a quote from a mayor, a petition list, and a photo of weeds.',
            },
            {
              do: 'Choose the three strongest supports',
              ask: 'The point is "A community garden would bring neighbors together." Which three cards make the best supports?',
              replies: [
                'The neighbors story, the budget, who would water it',
                'The zucchini joke, the tomato history, the mayor quote',
                'The weeds photo, the petition list, the map of empty lots',
              ],
              right: 0,
              why: 'The story shows connection, the budget answers the cost worry and the watering plan shows it can work. The others are decoration or only tell where or how many.',
            },
            {
              do: 'Put them in order',
              ask: 'The listeners worry about cost. Which order works best?',
              replies: [
                'Story first for interest, then budget, then who waters',
                'Who waters first, then the story, then the budget',
                'Budget, budget again, then a brief story',
              ],
              right: 0,
              why: 'Opening with the human story earns attention, then the budget answers the worry while they are still listening, and the watering plan shows it will last.',
            },
            {
              do: 'Add the transitions',
              see: 'You add: "That is what a garden can do. But what will it cost?" and "So the money works. Who will keep it alive?" Each card now leans on the one before.',
            },
          ],
          record: 'In your own words: which card would you have been most tempted to keep, and why did it still have to go?',
          after: 'Three supports, one point, glue between them. That is a talk.',
        },
      },
      {
        say: 'Finally, count words. Once the parts are chosen, give each part its share of the time so nothing runs away. Remember the opening and close are short.',
        board: {
          title: 'Words by part',
          lines: [
            'Words = minutes × 130',
            'Opening and close: about 10% each',
            'Body: the rest, split among the main points',
            'Check the total against the slot',
          ],
        },
      },
      {
        solve: {
          title: 'Words for each main point',
          prompt: 'Your talk is 8 minutes at 130 words a minute. The opening and the close each take 10% of the time. The rest is the body, split equally among 3 main points. About how many words does each main point get?',
          answer: 277,
          tolerance: 3,
          unit: 'words',
          hints: [
            'The opening and close are 20% together, so the body is 80% of 8 minutes.',
            '80% of 8 minutes is 6.4 minutes. Divide by 3, then multiply by 130.',
          ],
          solution: 'Body = 0.8 × 8 = 6.4 minutes. Each point = 6.4 ÷ 3 ≈ 2.13 minutes. Words ≈ 2.13 × 130 ≈ 277.',
          after: 'Now you know how long to write each part before you start.',
        },
      },
      { say: 'Write the word counts beside your outline. In rehearsal, when a part runs long, you will see at once which one to trim.' },
      {
        check: {
          ask: 'One of your three supports keeps growing and is now twice as long as the others. What is the best move?',
          replies: [
            'Let it run, since it is the best material',
            'Trim it back to its share, or make it its own talk and keep the point tight',
            'Cut the other two so that it fits',
          ],
          right: 1,
          why: 'A support that eats the clock throws off the balance. Trim it to its share and save the extra for another talk, or the other points get squeezed.',
        },
      },
      {
        note: {
          prompt: 'Write your own cutting rule: what will you ask yourself about every story or fact before it goes into a talk?',
          example: 'Does it prove my point, or do I just like it? If I like it, I save it for later.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a transition',
          kind: 'write',
          prompt: 'Write two sentences that move from the first point of a garden talk (the cost) to the second point (who will water it). The first closes the cost point, the second opens the next with a word like Next or Now.',
          starter: 'Okay. Um. So that is the first thing. Now other stuff.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'Long enough to say clearly (15 to 45 words)', words: [15, 45] },
            { name: 'Signals the move with a signpost word', uses: '\\b(next|now|second|so)\\b', flags: 'i' },
            { name: 'No filler words', lacks: '\\b(um|uh|okay|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: close the cost point in a few words, with the number if you can.',
            'Second sentence: start with "Next," and name the new question.',
          ],
          solution: 'That covers the cost of the garden: about two hundred dollars a year. Next, the harder question is who will water it every week.',
          review: 'Does the first sentence close the first point and the second open the next? Listeners should know where the speaker has been and where the talk is going.',
          after: 'A good transition costs two sentences and saves your listeners from getting lost.',
        },
      },
    ],
    recap: [
      'Dump everything, choose one point, then cut anything that does not prove or explain it.',
      'Order your two or three supports to help the listener, not in the order you found them.',
      'Transitions close the last part and open the next, so listeners never lose their place.',
      'Words = minutes × 130. Opening and close take about 10% each; split the rest among the points.',
    ],
    words: [
      { term: 'support', means: 'an example, story, fact or comparison that backs up a main point' },
      { term: 'transition', means: 'a short sentence that joins one part of a talk to the next' },
      { term: 'signpost', means: 'a word or phrase such as "first" or "next" that shows where you are in the talk' },
      { term: 'brain dump', means: 'writing down every idea before choosing which to keep' },
      { term: 'word budget', means: 'the number of words each part of a talk is given so the whole fits the time' },
    ],
    homework: {
      deed: 'Turn a pile of notes into a one-page talk outline with word counts',
      how: '1. Pick a topic you know, and write every idea, fact and story about it on a page or in a document. 2. Write your one-sentence point at the top. 3. Cross out every item that does not prove or explain it. 4. Choose three supports and order them. 5. Write one transition sentence between each pair of parts. 6. Choose a time between 5 and 8 minutes and write the word budget beside the opening, each point and the close.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'comm101-8',
    title: 'When things go wrong',
    minutes: 13,
    goals: [
      'Recover calmly from a blank, a stumble or a broken slide',
      'Cut a talk on the fly when the time runs short',
      'Say a recovery line without apologizing',
    ],
    steps: [
      {
        say: 'Something will go wrong in a talk: your mind blanks, the projector dies, time runs out. Today we practice recovery, because trust is won there.',
        board: {
          title: 'COMM 101 · Lesson 8: When it goes wrong',
          lines: [
            'Your mind goes blank',
            'A stumble or a wrong word',
            'The slides or sound fail',
            'Time runs short',
          ],
        },
      },
      { say: 'First, the truth. Listeners do not know your script. They cannot tell a skipped sentence from one you meant to cut. Most mistakes are invisible.' },
      {
        say: 'When your mind goes blank, do the one thing that feels hardest: nothing. Pause, breathe, look at your notes, and say your last sentence again.',
        board: {
          title: 'If your mind goes blank',
          lines: [
            'Stop. Take one slow breath',
            'Glance at your notes card',
            'Say your last sentence again',
            'Go on. The pause felt long, but it was brief',
          ],
        },
      },
      { say: 'A pause that feels like a minute to you is two seconds to them. Silence looks confident. Rushing to fill it is what looks nervous.' },
      {
        check: {
          ask: 'Halfway through, you lose your place and your face goes hot. What is the best first move?',
          replies: [
            'Say "Sorry, I totally forgot where I was" and laugh',
            'Pause, breathe, check your notes and repeat your last sentence',
            'Skip to your close right away',
          ],
          right: 1,
          why: 'A calm pause with a glance at notes looks like thinking. Apologizing draws attention to the slip, and jumping to the close throws away the middle of your talk.',
        },
      },
      {
        say: 'Next, a stumble. You say the wrong word or tangle a sentence. Fix it only if it matters to the meaning. If not, keep going.',
        board: {
          title: 'A stumble',
          lines: [
            'Wrong word that changes the meaning: fix it, briefly',
            'Tangled sentence: pause, say it again more slowly',
            'Harmless slip: ignore it and go on',
            'A long apology draws more notice than the slip did',
          ],
        },
      },
      {
        say: 'Now failing technology. Projectors, clickers and files fail all the time. The fix is to know your talk well enough to give it without the slides.',
        board: {
          title: 'If the slides fail',
          lines: [
            'Say calmly, "Let me go on without the slides"',
            'Give the talk from your notes card',
            'Carry a backup: a printed copy or a file on your phone',
            'Fix the equipment after, not during',
          ],
        },
      },
      { say: 'Your slides are your support, not your talk. If a talk falls apart when the slides vanish, the slides were doing the speaker’s work.' },
      {
        say: 'Last, time. You look at the clock and you are behind. You need a plan to cut on the fly, and the best plan is made before you speak.',
        board: {
          title: 'If time runs short',
          lines: [
            'Before the talk, mark what can be cut: "cut here if short"',
            'Cut a support or an example, never the close',
            'Check the clock at each main point',
            'Finish on time, with the last line intact',
          ],
        },
      },
      { say: 'Ask for a clock, too. A phone timer propped in front of you, or a friend holding up cards, beats guessing how long you have been talking.' },
      {
        lab: {
          title: 'Three things go wrong at the lectern',
          at: 1,
          intro: 'Step up to the lectern. I am going to make things go wrong, one at a time. Your job is to recover calmly.',
          steps: [
            {
              do: 'Lose your place on purpose',
              ask: 'Your next line has vanished from your head. What do you do?',
              replies: [
                'Breathe, glance at the notes card, repeat your last sentence',
                'Start the talk over from the top',
                'Look at the floor until it comes back',
              ],
              right: 0,
              why: 'A breath and a glance gets you back in a few seconds, and repeating your last sentence gives your mind a run at the next one. Starting over loses the room.',
            },
            {
              do: 'Watch the projector go dark',
              see: 'The screen blinks off. You say, "Let me go on without the slides," and give the next point from your notes. The listeners hardly react.',
            },
            {
              do: 'Check the clock at the second main point',
              ask: 'The yellow lamp comes on while you are still at point two of three. What do you do?',
              replies: [
                'Speak faster so everything fits',
                'Shorten point three, skip the optional example and keep the close',
                'Ignore the lamp and run over',
              ],
              right: 1,
              why: 'Cutting the optional material you marked beforehand keeps the talk clear. Speeding up loses listeners, and running over disrespects everyone waiting.',
            },
          ],
          record: 'In your own words: which of these three problems worries you most, and what is your recovery plan?',
          after: 'You will remember how calm that felt. The plan, not luck, got you through.',
        },
      },
      { say: 'Notice the pattern. Pause, breathe, use your notes, and continue. That is the recovery for almost every problem. It is simple and it works.' },
      { say: 'Distractions are the same. A phone rings or a door slams. Pause, let it pass and pick up your last sentence. Do not shout over it.' },
      { say: 'And if something funny happens, a smile and "well, that happened" shows you are at ease. Then move on. Do not dwell on it.' },
      {
        check: {
          ask: 'A phone rings loudly in the middle of your sentence. What do you do?',
          replies: [
            'Talk louder to drown it out',
            'Stop and ask whose phone it is',
            'Pause until it stops, then repeat your last few words',
          ],
          right: 2,
          why: 'Waiting it out is calm and takes seconds. Talking over it loses everyone, and a scolding makes the room uneasy.',
        },
      },
      {
        solve: {
          title: 'Cut on the clock',
          prompt: 'Your slot ends at 9:00. At 5:00 on the clock you have finished only point 1. Points 2 and 3 are still to come, then a 1-minute close. If you give points 2 and 3 equal time, how many minutes does each get?',
          answer: 1.5,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'Time left = 9:00 − 5:00 = 4 minutes. Take off the 1-minute close.',
            'That leaves 3 minutes for two points. Split it equally.',
          ],
          solution: 'Time left = 9 − 5 = 4 minutes. Close = 1 minute, so 3 minutes remain for two points. Each gets 3 ÷ 2 = 1.5 minutes.',
          after: 'Short points, intact close. That is how you finish on time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what should you do when your mind goes blank in a talk, and why is that better than apologizing or rushing?',
          look: ['pause', 'breathe', 'notes', 'sentence', 'calm'],
          model: 'I pause, take one slow breath, glance at my notes and repeat my last sentence. A pause looks confident and listeners do not notice, while apologizing or rushing shows panic and makes the slip bigger.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a recovery line',
          kind: 'write',
          prompt: 'Write two sentences: one calm line to say when you lose your place, and one that gets you back to your point (about a small daily habit beating a big plan).',
          starter: 'Sorry, sorry, I totally lost my place, I am so bad at this, give me a second.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'Short enough to say (8 to 30 words)', words: [8, 30] },
            { name: 'No apologies or self-insults', lacks: '\\b(sorry|bad at|totally|forgot)\\b', flags: 'i' },
            { name: 'Returns to the point about habits', uses: '\\b(habit|daily|every day)\\b', flags: 'i' },
          ],
          hints: [
            'Try a calm opener such as "Let me pause for a second."',
            'Then restate the point in your own words: a small habit, kept daily, beats a big plan.',
          ],
          solution: 'Let me pause for a second. The point I was making is that a small habit, repeated daily, beats a big plan.',
          review: 'Is the recovery calm and short, with no apology? The second sentence should return to the point clearly.',
          after: 'Say it out loud once. Having a line ready takes most of the fear out of a blank.',
        },
      },
    ],
    recap: [
      'When your mind blanks: pause, breathe, glance at your notes and repeat your last sentence.',
      'Fix a stumble only if it changes the meaning. Skip the long apology; it draws more notice than the slip.',
      'Know your talk well enough to give it without slides, and carry a backup copy.',
      'Mark what can be cut before you speak, and cut an example, never the close.',
    ],
    words: [
      { term: 'recovery line', means: 'a calm sentence you say to get back on track after a slip' },
      { term: 'backup', means: 'a spare copy of your slides or notes in case the first one fails' },
      { term: 'cut on the fly', means: 'shortening a talk while you are giving it' },
      { term: 'stumble', means: 'a small slip such as a wrong word or a tangled sentence' },
      { term: 'blank', means: 'a moment when you cannot remember what comes next' },
    ],
    homework: {
      deed: 'Practice a recovery drill and mark a cut-here plan on your outline',
      how: '1. Take your outline or notes card from last lesson. 2. Mark two places with "cut here if short" and one with "skip if slides fail". 3. Run the talk aloud with a timer. At a point you choose, stop dead and count to three before you go on. 4. Run it again and, halfway, skip a marked part to practice shortening. 5. Write one calm recovery sentence on the top of your card in your own words.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'comm101-9',
    title: 'The job interview answer',
    minutes: 13,
    goals: [
      'Answer "Tell me about yourself" in about a minute',
      'Tell a true story in STAR order: situation, task, action, result',
      'Follow an interview with a short, specific thank-you email',
    ],
    steps: [
      {
        say: 'Welcome to unit three: speaking as it is done at work. We start with the talk almost everyone gives sooner or later: the job interview.',
        board: {
          title: 'COMM 101 · Lesson 9: The interview',
          lines: [
            '"Tell me about yourself": present, past, future',
            '"Tell me about a time...": STAR',
            'Stay honest and specific',
            'Thank-you email within a day',
          ],
        },
      },
      { say: 'Meet Sam, who is applying for a part-time job at a bike shop. The interviewer, Ms. Alvarez, will ask two questions that come up in most interviews.' },
      { say: 'Before any interview, read the job posting. Pick the three things it asks for most, and have one true story ready for each.' },
      {
        say: 'The first question is "Tell me about yourself." It is not an invitation to tell your life story. It is a request for a short, relevant summary.',
        board: {
          title: 'Tell me about yourself',
          lines: [
            'Present: what you do now',
            'Past: one or two things that prepared you',
            'Future: why this job fits what you want',
            'About one minute, about 130 words',
          ],
        },
      },
      { say: 'Aim for one minute. Pick facts that matter to this job. Nobody hiring a bike mechanic needs to know what you ate at the school fair.' },
      {
        check: {
          ask: 'Ms. Alvarez says, "Tell me about yourself." Which answer is the best start?',
          replies: [
            'I was born in March, I have two sisters, and I like movies',
            'I fix bikes for friends and ran a repair table at the school fair. I want real shop work',
            'Um, I am just a regular person, I guess',
          ],
          right: 1,
          why: 'The second answer tells what Sam does now, what prepared him and why this job fits. The first is a life story with nothing about the job, and the third gives the interviewer nothing.',
        },
      },
      {
        say: 'The second question is "Tell me about a time you solved a problem." Use STAR. It keeps a story short and shows what you did.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: the setting, in one sentence',
            'Task: what needed to be done',
            'Action: what YOU did, step by step',
            'Result: what changed, with a number if you have one',
          ],
        },
      },
      { say: 'Sam’s story: the bike club kept getting flat tires. Sam made a checklist and taught eight members to patch a tube. Flats fell to about one a month.' },
      { say: 'Notice the weight on Action and Result. Beginners spend all their time on the setting. Interviewers want to hear what you did and what came of it.' },
      {
        say: 'One rule above all: be honest. Never invent a result or claim a team’s work as yours alone. A small true story beats a big false one.',
        board: {
          title: 'Keep it honest and specific',
          lines: [
            'True stories only; small ones are fine',
            'Say "I" for your part, "we" for the team’s',
            'A real number beats an adjective',
            'About 90 seconds for a story',
          ],
        },
      },
      {
        lab: {
          title: 'Sam’s interview at the lectern',
          at: 1,
          intro: 'Come up to the lectern. You are Sam, and I am Ms. Alvarez. Answer as you would answer a real interviewer.',
          steps: [
            {
              do: 'Answer "Tell me about yourself"',
              ask: 'Which opening does the work best?',
              replies: [
                'I grew up in this town and I have always liked it a lot',
                'I fix bikes for friends and ran a repair table last summer. I want to do it in a real shop',
                'I do not know what to say about myself',
              ],
              right: 1,
              why: 'It names what you do, shows proof and ties it to the job. The others say nothing a shop owner can use.',
            },
            {
              do: 'Find the Result in your story',
              ask: 'Which sentence is the Result?',
              replies: [
                'The club’s bikes kept getting flat tires on rides',
                'I made a checklist and taught eight members to patch tubes',
                'Flats on club rides fell from nearly every ride to about one a month',
              ],
              right: 2,
              why: 'The Result tells what changed. The first sentence is the Situation and the second is the Action.',
            },
            {
              do: 'Answer a question about a tool you have never used',
              ask: 'Ms. Alvarez asks, "Have you used a torque wrench?" You have not. What is the best reply?',
              replies: [
                'Yes, many times',
                'No, but I have used a hand wrench and I am glad to learn it',
                'Change the subject',
              ],
              right: 1,
              why: 'Honesty with a willingness to learn builds trust. Claiming experience you lack gets caught on the first day.',
            },
            {
              do: 'Ask your own question at the end',
              see: 'You ask, "What does a good first month look like here?" Ms. Alvarez smiles and describes it. You write it down.',
            },
          ],
          record: 'In your own words: what would your STAR story be for a job you might want, and what is its Result?',
          after: 'Sam answered clearly and honestly. That is what interviewers remember.',
        },
      },
      { say: 'Always have one or two questions of your own ready: about the work, the team, what a good first month looks like. It shows you are serious.' },
      { say: 'Then practice out loud, as in lesson five. A friend asking the questions is best. Record it and watch for filler words and rushing.' },
      {
        say: 'After the interview, send a thank-you email within a day. Keep it short and refer to something you actually talked about.',
        board: {
          title: 'The thank-you email',
          lines: [
            'Use the person’s name, not "To whom it may concern"',
            'Thank them for their time',
            'Mention one real thing from the conversation',
            'Say you are still interested, and sign with your name',
          ],
        },
      },
      {
        check: {
          ask: 'Which line makes a thank-you email feel real rather than a form letter?',
          replies: [
            'I am a hard-working team player who loves a challenge',
            'You mentioned the shop is busiest on weekends, and I would be glad to cover Saturdays',
            'Please consider my application carefully',
          ],
          right: 1,
          why: 'A detail from your talk shows you listened. The other two are stock phrases that any applicant could send.',
        },
      },
      {
        solve: {
          title: 'How many words in a story',
          prompt: 'A STAR story should run about 90 seconds. At a calm pace of 130 words a minute, about how many words is that?',
          answer: 195,
          tolerance: 5,
          unit: 'words',
          hints: [
            '90 seconds is 1.5 minutes.',
            '1.5 × 130 = ? That is the story’s length.',
          ],
          solution: '90 seconds = 1.5 minutes. 1.5 × 130 = 195 words. That is shorter than most beginners expect, so cut hard.',
          after: 'Roughly 200 words is the whole story. Practice saying it in under a minute and a half.',
        },
      },
      {
        note: {
          prompt: 'Write your own "tell me about yourself" in three short lines: what you do now, what prepared you and what you want next.',
          example: 'Now: second-year student who fixes bikes. Before: ran a repair table. Next: a job in a real shop.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a thank-you email',
          kind: 'write',
          prompt: 'Sam writes to Ms. Alvarez after the interview. Write a short thank-you email (40 to 110 words) that thanks her and mentions one real thing she said, such as the shop being busiest on weekends.',
          starter: 'Dear Sir or Madam, To whom it may concern. Thanks for the interview.',
          tests: [
            { name: 'Short enough to send (40 to 110 words)', words: [40, 110] },
            { name: 'Says thank you', uses: '\\bthank', flags: 'i' },
            { name: 'Mentions something from the conversation', uses: '\\b(you mentioned|you said|we talked|we discussed|our conversation)\\b', flags: 'i' },
            { name: 'Uses her name, not a form-letter greeting', lacks: 'to whom it may concern|dear sir', flags: 'i' },
          ],
          hints: [
            'Greet her by name: "Hi Ms. Alvarez," then thank her for her time.',
            'Add one real detail: "You mentioned the shop is busiest on weekends, and I would be glad to cover Saturdays."',
          ],
          solution: 'Hi Ms. Alvarez,\n\nThank you for meeting with me today. You mentioned the shop is busiest on weekends, and I would be glad to cover Saturdays. I enjoyed hearing how the team handles repairs, and I would be excited to join it.\n\nBest regards,\nSam',
          review: 'Is the email short, warm and specific? It should address her by name, say thank you and refer to one real thing from the interview, with no form-letter phrases.',
          after: 'Send it the same day. Short and specific is what gets read.',
        },
      },
    ],
    recap: [
      '"Tell me about yourself" is present, past and future in about a minute, and it ties to the job.',
      'Use STAR for "tell me about a time": situation, task, action, result. Spend most of it on action and result.',
      'Be honest. Say "I" for your part and "we" for the team’s, and use a real number if you have one.',
      'Send a short, specific thank-you email within a day, naming one real thing from the conversation.',
    ],
    words: [
      { term: 'STAR', means: 'a way to tell a story: situation, task, action, result' },
      { term: 'job posting', means: 'the employer’s description of a job and what it asks for' },
      { term: 'behavioral question', means: 'an interview question that asks about a time you did something' },
      { term: 'follow-up', means: 'a message sent after a meeting to thank, confirm or add something' },
      { term: 'résumé', means: 'a one-page summary of your work, school and skills' },
    ],
    homework: {
      deed: 'Prepare three interview answers and say them to a friend',
      how: '1. Find a real job posting you could imagine applying for, even if you will not. 2. Write a one-minute "tell me about yourself" and one 90-second STAR story that is TRUE. 3. Write two questions you would ask the interviewer. 4. Ask a friend or family member to play the interviewer for ten minutes and record it on your phone. 5. Play it back, count filler words and note one thing to fix. 6. Write a short thank-you email to the "interviewer" as practice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'comm101-10',
    title: 'The team update and the meeting',
    minutes: 13,
    goals: [
      'Give a one-minute update that leads with the bottom line',
      'Name a blocker plainly and make a clear ask',
      'Follow a meeting with a short written summary',
    ],
    steps: [
      {
        say: 'Most speaking at work is not on a stage. It is the weekly meeting and the moment a manager says, "What is your update?" You get one minute.',
        board: {
          title: 'COMM 101 · Lesson 10: The update',
          lines: [
            'Lead with the bottom line',
            'Say what is done, next and blocked',
            'One number, one ask',
            'Follow up in writing',
          ],
        },
      },
      { say: 'Meet Dana, who works on a small team running an online store. Monday’s meeting has eight people, thirty minutes and a manager named Marcus.' },
      {
        say: 'The most useful habit is called BLUF, short for bottom line up front. Say the result first, then the reason, then what is next.',
        board: {
          title: 'Bottom line up front',
          lines: [
            '1. The result, in one sentence',
            '2. The key reason or number',
            '3. What happens next',
            '4. What you need, if anything',
          ],
        },
      },
      { say: 'Why? Busy listeners decide fast. If they hear the result first, they follow the details. If they wait for it, they spend the minute guessing.' },
      {
        check: {
          ask: 'Which update would Marcus find the most useful?',
          replies: [
            'Last week I read some logs, then the vendor called, then there was a thing with the form',
            'I have a lot of updates, and honestly it was a hard week',
            'The checkout fix is live; failed payments fell from 40 a day to 6. I need sign-off',
          ],
          right: 2,
          why: 'It leads with the result, gives a number and ends with a clear ask. The others tell the story in the order it happened or give no facts at all.',
        },
      },
      {
        say: 'Many teams run a daily stand-up, a very short meeting. The format is simple: what I finished, what I am doing today, what is blocking me.',
        board: {
          title: 'The stand-up',
          lines: [
            'Done: what I finished since last time',
            'Today: what I will do next',
            'Blocked: what is in my way',
            'Aim for under 30 seconds',
          ],
        },
      },
      { say: 'Name a blocker plainly: "I am blocked on the price list. I need it from Jo by Thursday." That is not complaining. It is a useful sentence.' },
      {
        say: 'Use numbers, but only one or two. A number should show a change, from what to what, and be rounded so it can be said aloud.',
        board: {
          title: 'Saying numbers',
          lines: [
            'One or two numbers, not five',
            'A change: from 40 a day to 6 a day',
            'Round it: "about 6", not "6.2"',
            'Say what the number means for the team',
          ],
        },
      },
      { say: 'Practice it out loud. A one-minute update is about 130 words, and most first drafts are twice that, so cut until each sentence earns its place.' },
      { say: 'Watch your tone, too. Report a problem as plainly as a success. A steady voice tells the team you have it in hand.' },
      {
        lab: {
          title: 'Rebuild Dana’s update',
          at: 0,
          intro: 'Come to the demonstration table. Dana’s draft update is laid out on cards. We will rebuild it so Marcus can use it.',
          steps: [
            {
              do: 'Read Dana’s first draft',
              see: 'It starts, "So last week I looked into the checkout problem, and there were a lot of things going on, and I talked to the vendor..." It runs ninety seconds before the result appears.',
            },
            {
              do: 'Move the bottom line to the front',
              ask: 'Which should be Dana’s first sentence?',
              replies: [
                'Let me start at the beginning, back on Monday',
                'The checkout fix is live, and failed payments are down',
                'There were a lot of factors at play',
              ],
              right: 1,
              why: 'It gives the result at once. The others make Marcus wait for it or give him nothing to hold.',
            },
            {
              do: 'Choose one number',
              ask: 'Which number belongs in the update?',
              replies: [
                'Failed payments fell from about 40 a day to about 6',
                'The vendor’s office is in a different time zone',
                'Fourteen emails were sent to the vendor',
              ],
              right: 0,
              why: 'It shows the result of the work. Time zones and email counts describe effort, not outcome.',
            },
            {
              do: 'State the ask',
              see: 'Dana adds, "I need your sign-off by Friday to do the same on mobile." Marcus nods and writes a date on the board.',
            },
          ],
          record: 'In your own words: write a one-sentence bottom line for something you did this week.',
          after: 'Thirty seconds, one number, one ask. That is a good update.',
        },
      },
      { say: 'Say "I" for your own work and "we" for the team’s. If you cannot answer a question, say, "I will check and reply by end of day." Then do it.' },
      {
        say: 'After the meeting, put it in writing. A short message in Slack, Teams or email means nothing is forgotten and nobody has to ask.',
        board: {
          title: 'The follow-up message',
          lines: [
            'First line: the bottom line',
            'Then: who does what, by when',
            'Keep it to three or four lines',
            'Send it the same day',
          ],
        },
      },
      {
        check: {
          ask: 'After a meeting, you agreed to send Jo a price list by Thursday. What belongs in your follow-up?',
          replies: [
            'A long account of everything said in the meeting',
            'The decision, who does what and the date: "I will send Jo the price list by Thursday"',
            'Nothing, since everyone was there and heard it',
          ],
          right: 1,
          why: 'A follow-up should carry the decision, the owner and the date. A long account hides them, and silence lets memories differ.',
        },
      },
      { say: 'If you run a meeting, send an agenda ahead, start on time and end with three things: what was decided, who does what, and by when.' },
      {
        solve: {
          title: 'The cost of a meeting',
          prompt: 'A weekly meeting has 8 people and lasts 30 minutes. How many person-hours of working time does it use?',
          answer: 4,
          unit: 'person-hours',
          hints: [
            '30 minutes is half an hour.',
            '8 people × 0.5 hours = ? That is why preparing is a kindness.',
          ],
          solution: '8 people × 0.5 hours = 4 person-hours, every week. If an unprepared speaker wastes ten minutes, the team loses more than an hour of work.',
          after: 'Four hours is half a working day. Respect it with a short, ready update.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does it mean to lead with the bottom line, and why does it help a busy listener?',
          look: ['result', 'first', 'bottom line', 'decide', 'details'],
          model: 'Leading with the bottom line means saying the result first, then the reason and what comes next. A busy listener can decide quickly and follows the details better when they already know where they are going.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a status message',
          kind: 'write',
          prompt: 'Write a 3 or 4 sentence status message to your manager. Start with the bottom line, include one number, and end with a clear ask. Invent the details.',
          starter: 'So, um, I have been working on lots of things this week and it is hard to say.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Short enough to read at a glance (30 to 80 words)', words: [30, 80] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Ends with an ask or a need', uses: '\\b(need|approve|approval|sign-off|decision|please|by Friday|by Thursday)\\b', flags: 'i' },
            { name: 'No fillers or apologies', lacks: '\\b(um|uh|sorry|lots of things)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one is the result, such as "The new order form is live."',
            'Add a before-and-after number, then end with what you need and by when.',
          ],
          solution: 'The new order form is finished and live as of Tuesday. Errors fell from 9 a day to 2 a day since it launched. I need your approval by Friday to roll it out to the second store.',
          review: 'Does it lead with the result, give one clear number and end with a specific ask? It should read well in ten seconds.',
          after: 'A manager can act on that in ten seconds. That is the whole point.',
        },
      },
    ],
    recap: [
      'BLUF: say the result first, then the reason or number, then what is next, then your ask.',
      'A stand-up is done, today, blocked. Name a blocker plainly with who, what and by when.',
      'Use one or two rounded numbers that show a change, and say what they mean.',
      'Follow up in writing the same day: the decision, who does what and the date.',
    ],
    words: [
      { term: 'BLUF', means: 'bottom line up front: giving the result before the details' },
      { term: 'stand-up', means: 'a short daily team meeting where each person says what is done, next and blocked' },
      { term: 'blocker', means: 'something that stops your work until someone else acts' },
      { term: 'agenda', means: 'a list of what a meeting will cover, sent ahead of time' },
      { term: 'sign-off', means: 'an approval that lets work go ahead' },
    ],
    homework: {
      deed: 'Record a 60-second update on something real, then write its follow-up',
      how: '1. Pick something real you did this week: a school project, a chore, a job task or a hobby. 2. Write one bottom-line sentence, one number and one ask. 3. Say a 60-second update out loud, standing, and record it on your phone. 4. Check that the result came in the first ten seconds. 5. Write a 3-line follow-up message (bottom line, who does what, by when) and send it to a friend, a teammate or yourself.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'comm101-11',
    title: 'The pitch and the questions',
    minutes: 14,
    goals: [
      'Shape a short pitch: problem, solution, proof, ask',
      'Answer a question calmly, including one you cannot answer',
      'Prepare for the hardest questions before you speak',
    ],
    steps: [
      {
        say: 'A pitch asks for a yes to an idea, a purchase or a project. The questions that follow are where listeners decide whether to trust you.',
        board: {
          title: 'COMM 101 · Lesson 11: Pitch and questions',
          lines: [
            'Problem, solution, proof, ask',
            'About two minutes, about 260 words',
            'Listen to the whole question first',
            'Never bluff an answer',
          ],
        },
      },
      { say: 'Meet Lena, who works at a small print shop. She wants the owner to buy a second label printer, because the only one jams.' },
      {
        say: 'A pitch has four parts. Start with the listener’s problem, not your idea. People say yes to solutions to problems they already feel.',
        board: {
          title: 'The pitch in four parts',
          lines: [
            'Problem: what is going wrong, for them',
            'Solution: your idea, in one sentence',
            'Proof: one number or one short story',
            'Ask: exactly what you want, and by when',
          ],
        },
      },
      { say: 'Proof makes it real. "Two orders went out late last month because the printer jammed" beats "the printer is really unreliable".' },
      {
        check: {
          ask: 'Lena starts her pitch. Which opening works best?',
          replies: [
            'I want to buy a new label printer because I like the newer model',
            'Our one label printer jams, and two orders went out late last month',
            'Printers are an important part of any modern business',
          ],
          right: 1,
          why: 'It begins with a problem the owner already cares about and backs it with a fact. The others start with Lena’s wish or with a general statement.',
        },
      },
      {
        say: 'End with a clear ask that is easy to say yes to. "Can we buy one this month? I have two quotes." A vague ending gets a vague answer.',
        board: {
          title: 'A good ask',
          lines: [
            'Specific: what, how much, by when',
            'Easy to say yes to: small, ready, backed by a plan',
            'Say it, then stop and let them answer',
            'Do not add "if that is okay, maybe, sorry"',
          ],
        },
      },
      { say: 'Say the pitch as if to one person. Look at the owner, not at your paper, and speak slowly enough that the numbers can be heard.' },
      { say: 'Keep the pitch short. Two minutes is about 260 words. A short pitch leaves room for the questions, and that is where you earn the yes.' },
      { say: 'Now the questions. Most speakers prepare the talk and nothing else. Prepared answers are the difference between sounding sure and sounding caught.' },
      {
        say: 'Here is a way to answer any question. Listen to the end, pause, check you understood, answer briefly, then check that it landed.',
        board: {
          title: 'Answering a question',
          lines: [
            '1. Listen to the whole question. No interrupting',
            '2. Pause. Repeat it if others could not hear',
            '3. Answer in about 30 seconds',
            '4. Ask, "Does that answer it?"',
          ],
        },
      },
      { say: 'When you do not know, say so: "I do not know yet. I will email you by Thursday." Then do it. Bluffing is the mistake that costs trust.' },
      {
        say: 'Some questions are hard: loaded, off-topic, long, or several at once. Each has a calm answer.',
        board: {
          title: 'Hard questions',
          lines: [
            'Loaded or hostile: stay calm, answer the fair part',
            'Off-topic: "Let us talk after, so I stay on time"',
            'Long: restate the main worry in one sentence',
            'Several at once: take them one at a time',
          ],
        },
      },
      {
        check: {
          ask: 'A listener asks a sharp question: "Isn’t this just a waste of money?" What is the best answer?',
          replies: [
            'That is a ridiculous thing to say',
            'Fair concern. Here is what the jams cost us last month, and what a second printer costs',
            'I will not answer that',
          ],
          right: 1,
          why: 'Treating the sharp question as fair and answering it with facts earns respect. Insulting or refusing makes you look defensive.',
        },
      },
      {
        lab: {
          title: 'Lena pitches and takes questions',
          at: 1,
          intro: 'Step up to the lectern. You are Lena. I will be the owner, and I will ask the kind of questions owners ask.',
          steps: [
            {
              do: 'Give the two-minute pitch',
              see: 'You state the problem, the idea, the proof and the ask. At the ask, the owner leans forward and says, "Tell me more."',
            },
            {
              do: 'Take the first question',
              ask: 'The owner asks, "Why not just fix the old printer?" What is the best answer?',
              replies: [
                'Good question. We repaired it three times this year, and orders slipped each time',
                'Because it is old',
                'That is not what I came to talk about',
              ],
              right: 0,
              why: 'It answers with facts that match the owner’s concern. The others are vague or avoid the question.',
            },
            {
              do: 'Take a question you cannot answer',
              ask: 'The owner asks, "What will ink cost each year?" You do not know. What do you say?',
              replies: [
                'About fifty dollars, probably',
                'I do not have that yet. I will get the supplier’s figure and email you by Thursday',
                'It will be cheap',
              ],
              right: 1,
              why: 'Admitting the gap and promising a date builds trust. A guess can be wrong, and a vague reply sounds like dodging.',
            },
            {
              do: 'Take a long, rambling question',
              ask: 'The owner talks for a minute about three worries. What do you do?',
              replies: [
                'Answer only the first and ignore the rest',
                'Restate the main worries in a sentence, then take them one at a time',
                'Say, "Please ask one at a time next time"',
              ],
              right: 1,
              why: 'Restating shows you heard everything and gives you a plan for answering. The other two leave worries unanswered or sound rude.',
            },
          ],
          record: 'In your own words: which question would worry you most in a pitch of your own, and what would you say?',
          after: 'Prepared answers made Lena sound sure. You can do the same before any pitch.',
        },
      },
      { say: 'The night before, write the three hardest questions you might get and a short answer to each. Most turn out to be ones you predicted.' },
      {
        note: {
          prompt: 'Write the three hardest questions someone could ask about a pitch you might give, and a one-line answer to each.',
          example: 'Why now? Because the jams are getting worse. What does it cost? About $200. What if it fails? We keep the old printer as a backup.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a short pitch',
          kind: 'write',
          prompt: 'Write a pitch of 4 or 5 sentences for Lena to say to the owner: the problem, the solution, one number as proof, and a clear ask. Invent the details.',
          starter: 'Um, I just had an idea, sorry, it is probably not important.',
          tests: [
            { name: 'Four or five sentences', sentences: [4, 5] },
            { name: 'Short enough for two minutes or less (50 to 120 words)', words: [50, 120] },
            { name: 'Includes a number as proof', uses: '\\d|\\b(two|three|four|five|ten)\\b', flags: 'i' },
            { name: 'Ends with a clear ask', uses: '\\b(can we|could we|would you|I am asking|I need|I would like)\\b', flags: 'i' },
            { name: 'No fillers or apologies', lacks: '\\b(um|uh|sorry|probably not)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the problem: what keeps going wrong and what it costs.',
            'Then one sentence for the idea, one for the proof with a number, and finish with "Can we ... this month?"',
          ],
          solution: 'Our only label printer jams a couple of times a week. Each jam holds up orders for most of a day, and two orders went out late last month. A second label printer costs about $200 and would keep orders moving even when one jams. I have two quotes ready to show you. Can we buy one this month?',
          review: 'Does the pitch open with the listener’s problem, offer one clear solution with proof and end with a specific ask? It should sound ready to be said aloud.',
          after: 'That is a pitch an owner can answer in one word: yes, no or not yet.',
        },
      },
    ],
    recap: [
      'A pitch has four parts: the listener’s problem, your solution, one proof, and a specific ask.',
      'Answer a question by listening, pausing, answering in about thirty seconds and checking it landed.',
      'Never bluff. Say, "I do not know yet. I will email you by Thursday," then do it.',
      'Write the three hardest questions the night before, with a short answer to each.',
    ],
    words: [
      { term: 'pitch', means: 'a short talk that asks for a yes to an idea, a purchase or a project' },
      { term: 'ask', means: 'the clear request at the end of a pitch' },
      { term: 'proof', means: 'a fact, number or short story that shows your point is real' },
      { term: 'Q&A', means: 'the question-and-answer time after a talk' },
      { term: 'bluff', means: 'to pretend to know something you do not' },
    ],
    homework: {
      deed: 'Pitch a small real request in two minutes and take three questions',
      how: '1. Pick a small real request you could make of someone you know: a change in a chore schedule, a shared purchase, a study group time. 2. Write a pitch with a problem, a solution, one number or fact as proof, and a specific ask. 3. Write the three hardest questions they might ask and a short answer to each. 4. Give the pitch aloud in about two minutes to a friend or family member, and ask them to throw those questions at you. 5. Note what they asked that you had not predicted.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'comm101-12',
    title: 'Speaking on a video call',
    minutes: 13,
    goals: [
      'Set up camera, light and sound before a video call',
      'Share a screen safely and open a call in twenty seconds',
      'Handle recording, backups and a follow-up properly',
    ],
    steps: [
      {
        say: 'A lot of speaking at work now happens on a screen: Zoom, Microsoft Teams, Google Meet. The skills are the same. The setup is different.',
        board: {
          title: 'COMM 101 · Lesson 12: The video call',
          lines: [
            'Set up: camera, light, sound',
            'Look at the lens, not the faces',
            'Share one window, not your desktop',
            'Open well, close with a follow-up',
          ],
        },
      },
      { say: 'Meet Omar, who will demo a new feature to a client on a video call. It starts in fifteen minutes, so he goes through a checklist.' },
      {
        say: 'Start with the setup. Four things matter most, and most of them are free.',
        board: {
          title: 'Set up before the call',
          lines: [
            'Camera at eye level: stack the laptop on books',
            'Light in front of you, window behind the screen',
            'Headset or a mic close to your mouth',
            'Test sound and screen ten minutes early',
          ],
        },
      },
      { say: 'Sound matters most. A grainy picture is easy to forgive, but poor audio tires listeners fast, and they stop following.' },
      {
        say: 'On camera, look at the lens when you make a point and glance at faces between points. Put your notes close to the lens, so your eyes do not wander.',
        board: {
          title: 'Looking and sounding good',
          lines: [
            'Look at the lens for key points',
            'Glance at faces between points',
            'Notes in a small window just under the camera',
            'A bit livelier and slower than in a room',
          ],
        },
      },
      {
        check: {
          ask: 'On a call, Omar’s eyes keep drifting down to his notes on the far side of his screen. What is the best fix?',
          replies: [
            'Read the notes faster',
            'Put the notes in a small window right under the camera lens',
            'Turn the camera off',
          ],
          right: 1,
          why: 'Notes near the lens keep his eyes close to where listeners think he is looking. Rushing makes it worse, and a switched-off camera loses connection with the client.',
        },
      },
      { say: 'A screen flattens you. Speak a little slower and warmer than in a room, and pause a bit longer, so the delay does not make people talk over you.' },
      {
        say: 'Now sharing a screen. Anything on it, including a notification, is seen by everyone. People have shown private messages to clients this way.',
        board: {
          title: 'Sharing your screen safely',
          lines: [
            'Close email, chat and private tabs first',
            'Turn on Do Not Disturb to silence alerts',
            'Share one window, not the whole desktop',
            'Zoom in so the text is easy to read',
          ],
        },
      },
      {
        say: 'The first twenty seconds set the tone. Say who you are, why everyone is there, how long it will take, and how to ask a question.',
        board: {
          title: 'The first twenty seconds',
          lines: [
            'Greet and say who you are',
            'Say the purpose and how long it will take',
            'Say how to ask: chat, hand, or at the end',
            'Then start. Do not ask "can you hear me?" five times',
          ],
        },
      },
      {
        lab: {
          title: 'Omar’s setup, step by step',
          at: 0,
          intro: 'Come to the demonstration table. Omar’s laptop is set out as it would be on a desk. Let us check his setup in order.',
          steps: [
            {
              do: 'Check the camera and light',
              see: 'The preview shows a bright window behind Omar and his face in shadow. He turns the desk so the window is in front, and his face lights up.',
            },
            {
              do: 'Test the sound',
              ask: 'Which setup gives the clearest sound?',
              replies: [
                'A headset with the mic near his mouth',
                'The laptop’s speakers and mic from across the room',
                'A speakerphone at the far end of the desk',
              ],
              right: 0,
              why: 'A mic near the mouth picks up the voice and little else. A mic across the room picks up echo and noise.',
            },
            {
              do: 'Prepare to share the screen',
              ask: 'Before sharing, what should Omar do?',
              replies: [
                'Share the whole desktop so he can switch freely',
                'Close email and chat, turn on Do Not Disturb and share one window',
                'Leave notifications on so he sees replies',
              ],
              right: 1,
              why: 'Sharing one window with alerts off keeps private things private. The others risk showing something the client should never see.',
            },
            {
              do: 'Open the call',
              see: 'Omar says who he is, what he will show, how long it will take and how to ask a question. The client says, "Great, we can see and hear you."',
            },
          ],
          record: 'In your own words: write the three things you would check before your next video call.',
          after: 'Ten minutes of checking saves ten minutes of apologizing.',
        },
      },
      { say: 'Recording: if you want to record a call, say so first and get everyone’s consent. Laws differ by state and country, and so do company rules.' },
      { say: 'Have a backup. Send your slides as a PDF ahead, and keep a phone number in case the link fails. If you drop off, rejoin and say where you were.' },
      { say: 'Afterward, send a follow-up: a short summary, who will do what by when, and the slides. Share a recording only if everyone agreed to it.' },
      { say: 'Practice your setup once alone. Start a call by yourself, record it, and watch how you look and sound. It is awkward, and it catches every problem.' },
      {
        check: {
          ask: 'You want to record a client call. What should you do first?',
          replies: [
            'Record it without saying anything, since it is just for your notes',
            'Tell everyone you want to record, get their agreement and follow your company’s rules',
            'Record only the client, since you already know what you said',
          ],
          right: 1,
          why: 'Rules on recording differ by place and by employer, and telling people first is courteous and often required. Recording in secret can break the law and trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are three things you would do to look and sound good on a video call?',
          look: ['camera', 'light', 'sound', 'lens', 'headset'],
          model: 'I would put the camera at eye level with light in front of me, use a headset so my voice is clear, and look at the lens when I make a point. I would also close private windows and test everything ten minutes early.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the first twenty seconds',
          kind: 'write',
          prompt: 'Write 3 or 4 sentences Omar can say to open a ten-minute client call: who he is, what he will show, how long it takes and how to ask questions (the chat).',
          starter: 'Can everyone hear me? Is my screen showing? Hold on, let me find the file.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Short enough to say in twenty seconds (30 to 70 words)', words: [30, 70] },
            { name: 'Says how long it will take', uses: '\\bminutes?\\b', flags: 'i' },
            { name: 'Says how to ask questions', uses: '\\b(chat|question)', flags: 'i' },
            { name: 'No tech-trouble opener', lacks: 'can everyone hear|hold on|can you hear', flags: 'i' },
          ],
          hints: [
            'Start with a greeting and your name, then thank them for joining.',
            'Say the purpose and the time, then tell them to put questions in the chat.',
          ],
          solution: 'Hi everyone, I am Omar, and thank you for joining. Today I will take ten minutes to show how the new order form works, and then we will have five minutes for questions. If a question comes up, put it in the chat and I will watch for it.',
          review: 'Does the opening say who is speaking, what the call is for, how long it will take and how to ask questions? It should be calm, with no tech-trouble opener.',
          after: 'In twenty seconds everyone knows the plan. That is a confident start.',
        },
      },
    ],
    recap: [
      'Set up first: camera at eye level, light in front of you, a headset, and a ten-minute test.',
      'Look at the lens when you make a point, keep notes near it, and speak a bit slower and warmer.',
      'Close private windows, silence alerts and share one window, never the whole desktop.',
      'Open in twenty seconds, ask consent before recording, have a backup, and send a follow-up.',
    ],
    words: [
      { term: 'lens', means: 'the part of a camera you look into so listeners feel you are looking at them' },
      { term: 'screen share', means: 'showing a window or your whole screen to everyone on a call' },
      { term: 'Do Not Disturb', means: 'a setting that silences notifications so none pop up on screen' },
      { term: 'consent', means: 'everyone’s agreement, here to being recorded' },
      { term: 'backup', means: 'a spare route, such as a PDF or phone number, if the first fails' },
    ],
    homework: {
      deed: 'Hold a 5-minute practice video call with a friend and share one window',
      how: '1. Set up a free call with a friend using Google Meet, Zoom or Teams. 2. Before it, check the camera height, light and sound, close private tabs and turn on Do Not Disturb. 3. Write and say a 20-second opening (who, why, how long, how to ask). 4. Share ONE window, such as a page you wrote, and talk for three minutes. 5. Ask your friend two things: could they hear you clearly, and where did your eyes seem to go? Only record if your friend agrees.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'comm101-13',
    title: 'Project: plan your talk',
    minutes: 13,
    goals: [
      'Choose a subject you know and name three real listeners',
      'Write a plan: point, purpose, supports, time and dates',
      'Decide in advance what a good result looks like',
    ],
    steps: [
      {
        say: 'Welcome to unit four: your project. Over four lessons you will plan, build, test and give one real talk. Today is the plan.',
        board: {
          title: 'COMM 101 · Lesson 13: Plan it',
          lines: [
            'A 5-minute talk to three real people',
            'Choose a subject you know first-hand',
            'Write the point, the supports, the time',
            'Put four dates on a calendar',
          ],
        },
      },
      { say: 'The project: a five-minute talk on something you know, given to three real people, recorded with their consent and kept as proof of what you can do.' },
      {
        say: 'Choose a subject you know well enough to teach. You will rehearse it many times, so pick something you do not mind hearing yourself say.',
        board: {
          title: 'Choosing a subject',
          lines: [
            'Something you know first-hand',
            'Something you can explain in five minutes',
            'Something a listener can use or enjoy',
            'Not a topic that needs weeks of research',
          ],
        },
      },
      {
        check: {
          ask: 'Maya is picking a subject for her first five-minute talk. Which is the best choice?',
          replies: [
            'How I learned to bake sourdough in six weeks, and what I would tell a beginner',
            'The entire history of food',
            'Everything I know about science',
          ],
          right: 0,
          why: 'It is first-hand, small enough for five minutes and useful to listeners. The other two are whole subject areas, with nothing to say in five minutes.',
        },
      },
      { say: 'Now name your listeners: three real people, by name. Family, friends, a club, a class. A real face makes a better talk than an imagined crowd.' },
      {
        say: 'Fill in a quick audience sheet for them, using the questions from lesson two.',
        board: {
          title: 'Your audience sheet',
          lines: [
            'Who: names and how you know them',
            'What do they already know about this?',
            'What do they care about?',
            'Where and when will you speak?',
          ],
        },
      },
      { say: 'Choose where, too. A living room, a club meeting, a video call: the place decides the chairs, the sound and whether you need slides at all.' },
      { say: 'Then your point and your purpose. Write the point as one sentence. If it needs the word "and", you probably have two talks.' },
      {
        say: 'Put it all on one page. This is your plan, and you will use it in every lesson that follows.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Point: one sentence. Purpose: inform, persuade or celebrate',
            'Three supports, in order',
            'Time: 5 minutes is about 650 words',
            'Success: how you will know it worked',
            'Four dates: plan, draft, review, give',
          ],
        },
      },
      { say: 'Decide now what a good result is. For example: it ends inside five minutes, and at least two of three listeners can say your point in their own words.' },
      { say: 'Then share the plan with one of the three listeners. Saying it aloud shows you at once whether the point makes sense to someone else.' },
      {
        lab: {
          title: 'Fill in Maya’s plan sheet',
          at: 0,
          intro: 'Come to the demonstration table. Maya’s plan sheet is half empty. Let us help her finish it.',
          steps: [
            {
              do: 'Read her draft',
              see: 'Maya has written "Subject: sourdough" and the names of three friends from her study group. The point, the success line and the dates are blank.',
            },
            {
              do: 'Choose her point',
              ask: 'Which is the best point sentence?',
              replies: [
                'Sourdough',
                'Anyone can bake a good loaf of sourdough with four tools and a calendar',
                'Things about bread, my aunt, and also the history of yeast',
              ],
              right: 1,
              why: 'It is a full claim, one idea, that listeners can agree with or try. The first is only a topic, and the third mixes several talks.',
            },
            {
              do: 'Write her success line',
              ask: 'Which measure of success can Maya actually check?',
              replies: [
                'The listeners like it a lot',
                'It ends inside five minutes, and two of three listeners can state my point',
                'It goes well',
              ],
              right: 1,
              why: 'Time and a point test can be checked afterward. "Like it a lot" and "goes well" are feelings, and she cannot prove either.',
            },
            {
              do: 'Set the dates',
              see: 'Maya writes four dates on her calendar: plan today, draft and rehearse by Thursday, review on Saturday, give the talk the Sunday after.',
            },
          ],
          record: 'In your own words: what is your subject, who are your three listeners and what counts as success?',
          after: 'A clear point, real listeners and a way to measure the result. That is a plan.',
        },
      },
      { say: 'Keep it modest. A good small talk that is given beats a perfect one that never is. Done and improved is the whole idea of this project.' },
      { say: 'Put four dates on a calendar: plan, draft and rehearse, review, and give the talk. A project without dates is only a wish.' },
      {
        check: {
          ask: 'You write the point "I want to talk about running and also about nutrition and sleep." What should you do?',
          replies: [
            'Keep it, since three topics make it richer',
            'Pick one point, like "A short morning run makes your day easier", and save the rest',
            'Make the talk ten minutes long instead',
          ],
          right: 1,
          why: 'One sentence with "and" usually hides several talks. One clear point is easier to plan, rehearse and for listeners to remember.',
        },
      },
      {
        solve: {
          title: 'The word budget for your talk',
          prompt: 'Your talk is 5 minutes at 130 words a minute. The opening and the close each take 10% of the words. The rest is split equally among 3 supports. About how many words does each support get?',
          answer: 173,
          tolerance: 2,
          unit: 'words',
          hints: [
            'Total words = 5 × 130 = 650. The body is 80% of that.',
            '80% of 650 is 520. Divide by 3.',
          ],
          solution: 'Total = 5 × 130 = 650 words. Body = 0.8 × 650 = 520 words. Each support = 520 ÷ 3 ≈ 173 words.',
          after: 'About 170 words a support. That is less than a page, so choose carefully.',
        },
      },
      {
        note: {
          prompt: 'Write your plan in your own words: the subject, your three listeners, your point sentence and how you will know the talk worked.',
          example: 'Sourdough for beginners. Listeners: Jo, Ana, Kim. Point: anyone can bake a good loaf with four tools and a calendar. Success: under five minutes, two of three can state it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your point and your listeners',
          kind: 'write',
          prompt: 'Write two sentences for your project plan: the point of your five-minute talk, and who will hear it (real people, such as friends, family or a club).',
          starter: 'My talk is about stuff and things about everything, for whoever.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'Short and clear (15 to 50 words)', words: [15, 50] },
            { name: 'Names real listeners', uses: '\\b(friends?|family|class|club|team|neighbors?|cousins?|roommates?|coworkers?|classmates?|parents?|group)\\b', flags: 'i' },
            { name: 'Not a vague topic', lacks: '\\b(stuff|things about|everything about|whoever)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one is the point: a claim a listener could agree with or try.',
            'Sentence two names who will hear it, such as "three friends from my study group".',
          ],
          solution: 'Anyone can bake a good loaf of sourdough with four tools and a simple calendar. My listeners will be three friends from my study group, none of whom has baked bread.',
          review: 'Is the first sentence a clear claim, not just a topic? Does the second name real listeners and say something about what they know?',
          after: 'Copy these two sentences to the top of your plan sheet. They steer everything else.',
        },
      },
    ],
    recap: [
      'Choose a subject you know first-hand, small enough for five minutes and useful to listeners.',
      'Name three real listeners and write what they know and care about.',
      'One page holds your point, purpose, three supports, word budget, success measure and four dates.',
      'Decide in advance what success looks like, in a form you can check.',
    ],
    words: [
      { term: 'project', means: 'a piece of work with a goal, a plan and dates, carried through to the end' },
      { term: 'plan sheet', means: 'a one-page summary of a talk’s point, supports, time and dates' },
      { term: 'success measure', means: 'a result you can check afterward to see if the talk worked' },
      { term: 'portfolio', means: 'a folder of your work that shows others what you can do' },
      { term: 'word budget', means: 'the number of words each part of a talk gets so the whole fits the time' },
    ],
    homework: {
      deed: 'Write a one-page plan for your 5-minute talk and set four dates',
      how: '1. Choose your subject and your three real listeners, by name. 2. On one page write: your point (one sentence), your purpose, three supports in order, where you will speak, and the word budget for the opening, each support and the close. 3. Write one success line you can check, such as a time limit and "two of three can state my point". 4. Put four dates on a calendar: plan (today), draft and rehearse, review, give the talk. 5. Tell your three listeners the date and ask if they are free.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'comm101-14',
    title: 'Project: write it and rehearse it',
    minutes: 14,
    goals: [
      'Write the talk as speech, with a full opening and close',
      'Boil it down to one notes card',
      'Rehearse in three passes and record one full run',
    ],
    steps: [
      {
        say: 'Today you build the talk and rehearse it. You have the plan. Now it has to become words in your mouth.',
        board: {
          title: 'COMM 101 · Lesson 14: Do it',
          lines: [
            'Write it the way you speak',
            'Make the notes card',
            'Three rehearsal passes',
            'Record one full run',
          ],
        },
      },
      { say: 'Write the talk the way you would tell it to a friend: short sentences, plain words. The test is to read it aloud. If you trip, rewrite the sentence.' },
      {
        say: 'Use lesson three’s structure. Open with attention, point and preview. Give three supports. Close with a signal, a restatement and a last line.',
        board: {
          title: 'Draft in order',
          lines: [
            'Opening: attention, point, preview',
            'Body: three supports with signposts',
            'Close: signal, restate, last line',
            'Write the first and last lines in full',
          ],
        },
      },
      { say: 'Once the draft reads well aloud, boil it down to one notes card, as in lesson five: key words, full first and last lines and the time at each part.' },
      {
        check: {
          ask: 'Your draft reads well on paper but you trip over a long sentence when you say it aloud. What do you do?',
          replies: [
            'Rewrite it shorter while saying it aloud',
            'Practice it until you can say it, however long it is',
            'Keep it and speak faster',
          ],
          right: 0,
          why: 'If a sentence is hard to say, listeners will find it hard to follow. Shorter, spoken wording fixes the cause. Practicing or rushing only hides it.',
        },
      },
      {
        say: 'Then rehearse in three passes. Keep a log of each: the date, the time it ran and one thing to fix.',
        board: {
          title: 'Your three passes',
          lines: [
            'Pass 1: rough, standing, no stopping',
            'Pass 2: timed. Aim for about 4:30 on a 5:00 talk',
            'Pass 3: standing in your real spot, recorded',
            'Log the date, time and one fix after each',
          ],
        },
      },
      { say: 'Set the card where you will really stand. Practice looking down at it, and then up at your listeners, so the glance becomes a habit.' },
      { say: 'Finishing near 4:30 in the timed pass leaves room for pauses, so the real talk lands at five. Cut the weakest example if you run over.' },
      {
        lab: {
          title: 'Rehearse Maya’s talk',
          at: 1,
          intro: 'Come up to the lectern. We will rehearse Maya’s sourdough talk the way you will rehearse yours.',
          steps: [
            {
              do: 'Say the draft aloud once',
              see: 'The second paragraph has a sentence that will not fit in one breath. Maya trips on it twice and loses her place.',
            },
            {
              do: 'Shorten the tripping sentence',
              ask: 'Which rewrite is the easiest to say?',
              replies: [
                'The starter, a flour and water mix left to ferment for days till it bubbles, makes it rise',
                'A starter is flour and water left to bubble for days. It is what makes the bread rise',
                'Starter, flour, water, days, bubbles, rise',
              ],
              right: 1,
              why: 'Two short sentences are easy to say and easy to follow. The long one runs out of breath, and the list of words is not a sentence a listener can use.',
            },
            {
              do: 'Run pass two against the clock',
              ask: 'Maya’s timed pass ends at 6:10 for a five-minute talk. What now?',
              replies: [
                'Cut her weakest example and run again',
                'Speak faster',
                'Ask her listeners for more time',
              ],
              right: 0,
              why: 'Cutting the weakest material gets the talk to length without hurting clarity. Speeding up loses listeners, and asking for time puts the problem on them.',
            },
            {
              do: 'Record a full run',
              see: 'Maya props her phone on a shelf and gives the whole talk. It ends at 4:35. She hears herself speed up before the close, and writes it on her log.',
            },
          ],
          record: 'In your own words: what did Maya learn from recording that rehearsing alone would not have shown her?',
          after: 'The recording tells the truth about pace and filler words. That is why it is part of the project.',
        },
      },
      { say: 'Say the draft to your phone’s voice recorder as you write. Hearing your own sentences is the fastest way to find the ones that are too long.' },
      { say: 'Slides are optional. For three listeners in a room you probably need none. If you use one, make it a headline and a picture, as in lesson four.' },
      {
        say: 'Set up the day before. Think of the room, the chairs and how you will record.',
        board: {
          title: 'Set up the recording',
          lines: [
            'Phone propped at chest height, held sideways (landscape)',
            'Test the sound with a ten-second clip first',
            'Ask your listeners if they agree to be recorded',
            'Pick a quiet time and room',
          ],
        },
      },
      { say: 'If you blank during practice, use your recovery line from lesson eight. Practicing the recovery is part of rehearsal.' },
      { say: 'Stop making big edits once you have done two rehearsals. Late changes undo the practice, so tidy words, but leave the structure alone.' },
      {
        check: {
          ask: 'After your recorded run you hear 14 filler words in 5 minutes. What is the useful way to think about it?',
          replies: [
            'It is a disaster, and you should give up recording',
            'Count it as your baseline, pause instead of saying um, and compare on the next run',
            'Memorize the talk so there is nothing to say um to',
          ],
          right: 1,
          why: 'A baseline lets you see progress. Pausing replaces a filler with silence, which sounds confident. Fear and memorizing both make fillers worse.',
        },
      },
      {
        solve: {
          title: 'Fillers per minute',
          prompt: 'You count 14 filler words in a recorded 5-minute talk. How many fillers per minute is that?',
          answer: 2.8,
          tolerance: 0.1,
          unit: 'a minute',
          hints: [
            'Divide the fillers by the minutes.',
            '14 ÷ 5 = ?',
          ],
          solution: '14 fillers ÷ 5 minutes = 2.8 fillers a minute. Next run, try to pause instead of filling, and see whether the rate drops.',
          after: 'Do not aim for zero. Aim for fewer than last time.',
        },
      },
      {
        note: {
          prompt: 'Write the first line and the last line of your talk exactly as you will say them.',
          example: 'First: "Every Saturday morning, my kitchen smells like bread." Last: "Try one loaf this month, and tell me how it goes."',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a close',
          kind: 'write',
          prompt: 'Write a 3 or 4 sentence close for a talk on a small daily habit: signal the end, restate the point, and finish on a last line listeners can act on.',
          starter: 'So yeah, I guess that is about it. Thanks, I guess.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Short enough to say (25 to 60 words)', words: [25, 60] },
            { name: 'Signals the end', uses: '\\b(to close|in closing|finally|to sum up|to wrap up)\\b', flags: 'i' },
            { name: 'No trailing off', lacks: '\\b(so yeah|that is all|that’s all|i guess)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a signal such as "To close," so listeners perk up.',
            'Restate the point in a sentence, then end with one thing they can do tonight.',
          ],
          solution: 'To close, remember my point: a small habit, kept daily, beats a big plan. Start tonight with one glass of water by your bed. Try it for a week and see how you feel.',
          review: 'Does the close signal the end, restate the point and finish with a clear action? It should end firmly, with no trailing off.',
          after: 'Say your own close out loud three times. A close you know cold finishes the talk strongly.',
        },
      },
    ],
    recap: [
      'Write the talk as speech, in short sentences, and rewrite anything you trip on aloud.',
      'Boil it down to one notes card, with the first and last lines in full.',
      'Rehearse in three passes with a log, aiming for about 4:30 on a five-minute talk.',
      'Record one full run, and count its time and filler words as your starting point.',
    ],
    words: [
      { term: 'draft', means: 'a first full version of the talk, to be rewritten' },
      { term: 'rehearsal log', means: 'a short record of each practice: date, time and one thing to fix' },
      { term: 'baseline', means: 'your starting measurement, used to see whether you improve' },
      { term: 'filler rate', means: 'the number of filler words per minute of speaking' },
      { term: 'last line', means: 'the final sentence of a talk, written out in full' },
    ],
    homework: {
      deed: 'Write your talk, make a notes card, rehearse three times and record one run',
      how: '1. Write your talk in short, spoken sentences using your plan sheet, with a full opening and close. 2. Read it aloud and rewrite any sentence you trip on. 3. Make one notes card with the first and last lines in full and key words for the rest. 4. Do three passes: rough, timed (aim for about 4:30), and standing in your real spot. Log each one. 5. Record the third pass on your phone, then write down its time and the number of filler words.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'comm101-15',
    title: 'Project: test it and improve it',
    minutes: 13,
    goals: [
      'Ask listeners specific questions that give useful feedback',
      'Measure your time, pace and filler rate from the recording',
      'Choose the one or two changes that matter most',
    ],
    steps: [
      {
        say: 'Today you test your talk on real listeners. Your own ear is not enough, because listeners tell you what you cannot hear from the lectern.',
        board: {
          title: 'COMM 101 · Lesson 15: Check it',
          lines: [
            'Give a practice run to one or two people',
            'Ask specific questions',
            'Measure your own numbers',
            'Choose one or two changes',
          ],
        },
      },
      { say: 'Choose one or two friendly people, and give them your talk. They tell you where they got lost and where they smiled. That is gold.' },
      {
        say: 'Ask questions that work. "Did you like it?" gets a polite yes. Better questions have answers you can use.',
        board: {
          title: 'Four useful questions',
          lines: [
            'What was my point, in your own words?',
            'Where did you get lost or bored?',
            'Was my pace too fast, too slow or about right?',
            'What one thing should I keep?',
          ],
        },
      },
      { say: 'If a listener cannot state your point in their own words, that is the key finding. Fix the point or the order first, not your voice.' },
      {
        check: {
          ask: 'After your talk, a friend says, "It was great, I loved it," but cannot say what the point was. What does that tell you?',
          replies: [
            'The talk worked perfectly',
            'The talk was pleasant, but the point has not landed yet, so check the structure',
            'Your friend was not listening',
          ],
          right: 1,
          why: 'Liking a talk is not the same as getting its point. If the point did not land, the opening, the order or the close needs work before anything else.',
        },
      },
      { say: 'Do the practice run standing, in your real spot, as if the listeners were the real audience. A seated run teaches you less.' },
      { say: 'Then your own numbers. From your recording, measure your total time, your pace in words per minute, and your filler rate.' },
      {
        say: 'Compare them to the targets from this course. They are guides, not grades.',
        board: {
          title: 'Your four checks',
          lines: [
            'Time: inside five minutes',
            'Pace: close to 130 words a minute',
            'Fillers: fewer than your last run',
            'Point test: listeners could state it',
          ],
        },
      },
      { say: 'Feedback can sting. Thank people, write it down and do not argue. You can decide later what to use. You do not have to act on all of it.' },
      {
        say: 'Then choose. Fix what several people noticed, fix what blocks the point first, and limit yourself to two changes per run.',
        board: {
          title: 'Choosing your changes',
          lines: [
            'Fix what several people noticed',
            'Point and order first, then pace, then fillers',
            'No more than two changes per run',
            'Record again to compare',
          ],
        },
      },
      {
        lab: {
          title: 'Listen as Maya’s audience',
          at: 2,
          intro: 'Take a seat among the listeners. Maya’s practice run is about to begin. Hear it from their side, and then we will sort what they say.',
          steps: [
            {
              do: 'Hear the talk as Jo',
              see: 'Jo smiles at the opening story and frowns in the middle. Afterward Jo says, "I loved the story, but I lost the thread when you listed the tools."',
            },
            {
              do: 'Sort the feedback',
              ask: 'Two listeners say "too many tools" and one says "great voice". What should Maya fix first?',
              replies: [
                'The voice',
                'The tool list in the middle',
                'Nothing, since two of three liked it',
              ],
              right: 1,
              why: 'Several people noticed the same problem, and it blocks the point. The voice is a strength to keep, and ignoring the common complaint wastes the feedback.',
            },
            {
              do: 'Test the point',
              ask: 'Asked to state Maya’s point, a listener says, "Bread is good." What does that tell her?',
              replies: [
                'The point is not clear enough yet',
                'The listener was not paying attention',
                'The point landed perfectly',
              ],
              right: 0,
              why: 'If a listener cannot restate the point, it has not landed. Maya should sharpen it and repeat it in the opening and the close.',
            },
            {
              do: 'Decide the changes',
              see: 'Maya writes two changes on a card: cut the tools to three, and pause before the close. Everything else waits for the next run.',
            },
          ],
          record: 'In your own words: what two changes would you make to your own talk, and why those two?',
          after: 'Two clear changes beat a list of ten. That is how a talk gets better in a week.',
        },
      },
      { say: 'If two listeners disagree, trust the one who matches what you saw on the recording, or ask a third person. Treat a lone opinion as a hint.' },
      { say: 'Be kind to yourself in this step. Every speaker you admire has watched a bad recording of themselves. It is where the improvement comes from.' },
      { say: 'Make your changes, then run the talk again and record it. Keep both recordings. The difference between them is your proof of progress.' },
      {
        solve: {
          title: 'Measure your pace',
          prompt: 'Your recorded talk is 780 words and lasts 4 minutes 20 seconds. What is your pace in words per minute?',
          answer: 180,
          tolerance: 2,
          unit: 'words a minute',
          hints: [
            '4 minutes 20 seconds is 260 seconds. Divide the words by the seconds.',
            '780 ÷ 260 = 3 words a second. Multiply by 60.',
          ],
          solution: '4:20 = 260 seconds. 780 ÷ 260 = 3 words a second. 3 × 60 = 180 words a minute, much faster than the calm 130. Slow down and cut some words.',
          after: '180 is a rush. Next run, pause more and trim to roughly 650 words.',
        },
      },
      {
        check: {
          ask: 'Your pace is 180 words a minute and you finish in 3 minutes 30 seconds of a 5-minute slot. What is the best fix?',
          replies: [
            'Cut the pauses to save time',
            'Slow to about 130 words a minute, and trim words so it still fits',
            'Add three more minutes of material at the same speed',
          ],
          right: 1,
          why: 'A rush hurts understanding. Slowing to a calm pace and trimming words fixes both the speed and the length. More material at the same speed makes it worse.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why ask listeners to state your point, and what do you do if they cannot?',
          look: ['point', 'listeners', 'state', 'structure', 'fix'],
          model: 'If listeners can state my point in their own words, it landed. If they cannot, the point or the order is unclear, so I fix the opening, the structure and the close before I work on my voice or pace.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Ask for feedback',
          kind: 'write',
          prompt: 'Write a short message (3 to 5 sentences) asking a friend to listen to your talk and give feedback. Ask at least two specific questions, such as what the point was and whether the pace was right.',
          starter: 'Hey, I made a talk. Tell me if you like it, I guess.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Short enough to read (30 to 80 words)', words: [30, 80] },
            { name: 'At least two questions', count: '\\?', min: 2 },
            { name: 'Asks them to listen or watch', uses: '\\b(listen|watch|hear|record)', flags: 'i' },
            { name: 'No yes-or-no "like it" question', lacks: 'did you like|was it good|tell me if you like', flags: 'i' },
          ],
          hints: [
            'Say what you are doing, in a sentence, and ask for their help.',
            'Ask two questions with useful answers: "What was my point?" and "Was my pace too fast, too slow or right?"',
          ],
          solution: 'Hi Jo, I am giving a five-minute talk to practice speaking, and I would love your help. Could you listen to it and tell me one thing that was clear and one thing that confused you? Was my pace too fast, too slow or about right?',
          review: 'Is the message friendly and specific? It should ask for help, and ask at least two questions that give usable answers, not just whether they liked it.',
          after: 'Send it to someone today. Specific questions get honest, useful answers.',
        },
      },
    ],
    recap: [
      'Ask listeners specific questions: your point in their words, where they got lost, the pace, what to keep.',
      'If listeners cannot state your point, fix the point or order before your voice.',
      'Measure time, pace (words ÷ minutes) and filler rate, and compare with your last run.',
      'Choose no more than two changes per run, and record again to compare.',
    ],
    words: [
      { term: 'feedback', means: 'what listeners tell you about how your talk worked for them' },
      { term: 'specific question', means: 'a question whose answer you can act on, unlike "did you like it?"' },
      { term: 'pace', means: 'how fast you speak, counted in words per minute' },
      { term: 'point test', means: 'asking a listener to state your point in their own words' },
      { term: 'revision', means: 'a second, improved version made from what you learned' },
    ],
    homework: {
      deed: 'Get feedback from two listeners and make two changes',
      how: '1. Give your talk to one or two real listeners. Ask them four questions: what was my point, where did you get lost, was my pace right, what should I keep. Write down their answers. 2. From your recording, work out your pace (words ÷ minutes) and your filler rate. 3. Choose two changes only and write them on a card. 4. Run the talk again with the changes and record it. 5. Keep both recordings and compare the numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'comm101-16',
    title: 'Project: give it and show it',
    minutes: 14,
    goals: [
      'Give the finished talk and keep the evidence',
      'Describe the project honestly on a résumé and in an interview',
      'Choose where to keep growing as a speaker',
    ],
    steps: [
      {
        say: 'This is the last lesson. You have a plan, a talk, a rehearsal and a revision. Now you give it in real life, keep it, and show what you did.',
        board: {
          title: 'COMM 101 · Lesson 16: Show it',
          lines: [
            'Give the talk to your listeners',
            'Keep the recording and notes',
            'Name it honestly: résumé, interview',
            'Plan what to learn next',
          ],
        },
      },
      { say: 'The day before, do one last run from your notes card and charge the phone. You have your recovery line and your breathing. The order is right.' },
      {
        say: 'On the day, set up early and test the recording. Then use what you practiced.',
        board: {
          title: 'The day',
          lines: [
            'Set up early and test the recording',
            'Three long exhales, then your planned first line',
            'Speak slowly, pause, look at your listeners',
            'Close, stop, and thank them',
          ],
        },
      },
      { say: 'Afterward, ask each listener one question: "What stayed with you?" Their own words are the best measure of how the talk landed.' },
      {
        say: 'Then keep the evidence. A portfolio is only a folder, and yours will hold a few simple things.',
        board: {
          title: 'Your project folder',
          lines: [
            'The recording, with everyone’s consent',
            'Your plan sheet and notes card',
            'Feedback notes and your before and after numbers',
            'A paragraph on what you learned',
          ],
        },
      },
      { say: 'The folder is proof you can show an employer or a school. A person who says "I can speak" is believed less than one who says "here is my recording".' },
      {
        say: 'Now name it on a résumé. A line should start with a verb, say what, how long and for whom, and give one result you really measured.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: delivered, presented, gave',
            'Say what, to whom, how long',
            'Add a result you really measured',
            'Only what is true',
          ],
        },
      },
      { say: 'Honesty matters most. "Gave a talk to three friends" is true and fine. "Keynote speaker" is false. A small true line beats a large false one.' },
      {
        check: {
          ask: 'You gave one five-minute talk to three friends. Which résumé line is honest and specific?',
          replies: [
            'Expert communicator with years of speaking experience',
            'Gave a five-minute talk to 3 listeners; cut my pace from 180 to 140 words a minute',
            'Keynote speaker at community events',
          ],
          right: 1,
          why: 'It says what you did, for whom and a measured result. The others claim experience you do not have, which an interviewer can test in one question.',
        },
      },
      {
        say: 'In an interview, tell the project as a STAR story from lesson nine: the situation, the task, what you did, and the result.',
        board: {
          title: 'The project as a STAR story',
          lines: [
            'Situation: I wanted to get better at speaking',
            'Task: give a five-minute talk to three people',
            'Action: planned, rehearsed, recorded, asked for feedback',
            'Result: pace fell from 180 to 140; two of three got my point',
          ],
        },
      },
      { say: 'Keep it to about ninety seconds, which is roughly two hundred words. Say it once out loud, and it will come out smoothly in the real thing.' },
      {
        lab: {
          title: 'Tell the story of your project',
          at: 1,
          intro: 'Come up to the lectern. I will play an interviewer. Tell me about your project in ninety seconds.',
          steps: [
            {
              do: 'Start with the situation',
              ask: 'Which is the best first sentence?',
              replies: [
                'I gave a five-minute talk to three friends, to get better at speaking',
                'I am a great public speaker',
                'So, um, this thing I did once',
              ],
              right: 0,
              why: 'It says what you did and why, in one clear sentence. The others claim a skill or begin with a filler and give the interviewer nothing.',
            },
            {
              do: 'Give the action',
              see: 'You say, "I planned it on one page, rehearsed three times, recorded a run and asked my friends four questions." The interviewer nods and writes something down.',
            },
            {
              do: 'Add the result',
              ask: 'Which result is true, specific and measured?',
              replies: [
                'My pace fell from 180 to 140 words a minute, and two of three friends got my point',
                'Everyone loved it',
                'I became a much better speaker',
              ],
              right: 0,
              why: 'It gives numbers you actually measured. "Everyone loved it" and "much better" cannot be checked.',
            },
            {
              do: 'Take the follow-up question',
              ask: 'The interviewer asks, "What would you do differently?" What is the best answer?',
              replies: [
                'Nothing. It was perfect',
                'I would cut the tool list sooner, because it lost listeners on my first run',
                'I would never give a talk again',
              ],
              right: 1,
              why: 'A specific lesson shows you can learn and improve. Claiming perfection sounds untrue, and quitting sounds like the opposite of growth.',
            },
          ],
          record: 'In your own words: tell your project as a STAR story in four sentences.',
          after: 'Ninety seconds, true and specific. That is a story an employer remembers.',
        },
      },
      { say: 'What next? Do it again, with a bigger group or a harder subject. Skill grows with each real talk. Aim to give one every month.' },
      { say: 'Join others who practice. Toastmasters International runs speaking clubs worldwide, and many welcome visitors. Check what is near you.' },
      { say: 'Or volunteer: introduce a speaker, give a toast, or present at a class or a team meeting. Each is practice and a line you can truthfully add.' },
      { say: 'Next in the series: COMM 201 on listening and hard conversations, COMM 202 on teams, and COMM 203 on persuasion. You are ready for all of them.' },
      {
        check: {
          ask: 'In an interview you are asked about your speaking project. Which approach is best?',
          replies: [
            'Say as little as possible, since it was only practice',
            'Use STAR: the situation, what you did, and a real result, in about ninety seconds',
            'Exaggerate the size of the audience so that it sounds impressive',
          ],
          right: 1,
          why: 'STAR is short, shows initiative and gives proof. Playing it down wastes it, and exaggerating is a risk if anyone asks a follow-up.',
        },
      },
      {
        explain: {
          ask: 'In your own words, in three sentences: what you did in your project, what you measured, and what you would change.',
          look: ['planned', 'rehearsed', 'recorded', 'feedback', 'change'],
          model: 'I planned a five-minute talk, rehearsed it three times and recorded it. I measured my pace, my fillers and whether listeners could state my point. Next time I would cut material sooner and slow down at the close.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one honest résumé line (one or two sentences) for a five-minute talk you gave to real listeners. Start with a verb, include a number, and claim only what is true.',
          starter: 'Excellent expert speaker with world-class skills.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Short enough for a résumé (12 to 40 words)', words: [12, 40] },
            { name: 'Uses an action verb', uses: '\\b(delivered|presented|gave|spoke|prepared|planned)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No inflated claims', lacks: '\\b(expert|world-class|award|keynote|best|excellent)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb like "Delivered" and say what, to how many and how long.',
            'Add a measured result, such as your pace before and after.',
          ],
          solution: 'Delivered a five-minute talk on sourdough baking to 3 listeners and cut my pace from 180 to 140 words per minute using recorded feedback.',
          review: 'Does the line start with a verb, say what and to whom, and give one measured, believable result? It should claim nothing that is not true.',
          after: 'Put that line on your résumé only after you have really done it. Then it is true, and it is yours.',
        },
      },
    ],
    recap: [
      'Give the talk, ask each listener "What stayed with you?" and keep the recording, plan, notes and numbers.',
      'A résumé line starts with a verb, says what, for whom and how long, and gives one measured result.',
      'In an interview, tell the project as a STAR story in about ninety seconds, and be honest.',
      'Keep growing: give another talk, join a speaking club, or volunteer to introduce or toast.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your work that shows what you can do' },
      { term: 'résumé line', means: 'one short bullet that describes something you did and its result' },
      { term: 'action verb', means: 'a strong first word such as "delivered" or "presented" that says what you did' },
      { term: 'Toastmasters', means: 'an international organization of clubs where members practice public speaking' },
      { term: 'evidence', means: 'something you can show, such as a recording, that proves you did the work' },
    ],
    homework: {
      deed: 'Give your talk to 3 listeners and build your project folder',
      how: '1. Give your finished talk to at least three real listeners. Record it only if they agree. 2. Ask each: "What stayed with you?" and write down their words. 3. Make a folder (on paper or on a computer) with your plan sheet, notes card, recording, feedback notes and your before and after numbers. 4. Write one honest résumé line and a 90-second STAR story about the project, and say the story aloud once. 5. Pick one next step: another talk, a speaking club to visit, or a chance to introduce or toast someone.',
      link: 'https://www.toastmasters.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Just before speaking, your heart is pounding and your voice feels shaky. What does the course suggest you do first?',
    replies: [
      'Take a few long exhales, longer out than in',
      'Skip your first sentence and improvise',
      'Speak as fast as you can to get it over with',
      'Tell the audience how nervous you are',
    ],
    right: 0,
    why: 'A long exhale slows the heart and steadies the body. Rushing makes nerves worse, and apologizing for them draws attention to something listeners mostly do not see.',
  },
  {
    ask: 'Why does practicing out loud help more than reading your notes silently?',
    replies: [
      'Silent reading is slower, so it uses more of your time',
      'Notes are always wrong when read aloud',
      'It exercises your mouth and shows where the words trip you',
      'It lets you skip memorizing the first sentence',
    ],
    right: 2,
    why: 'Speaking is a physical skill. Only saying the words aloud trains your mouth and reveals awkward spots. You should still know your first sentence cold.',
  },
  {
    ask: 'Which of these is a point, not just a topic?',
    replies: [
      'Cell phone use among teens',
      'Why teens should charge their phones outside the bedroom',
      'Cell phones: some facts',
      'Teens and technology',
    ],
    right: 1,
    why: 'A point is a full claim a listener can accept or act on. The other three only name a subject area.',
  },
  {
    ask: 'You must give a 5-minute talk to new hires. Before planning it, which question is the most useful to ask?',
    replies: [
      'What is the longest talk anyone ever gave here?',
      'Which slide template looks best?',
      'How many jokes can I fit in?',
      'What do these listeners already know and care about?',
    ],
    right: 3,
    why: 'Audience analysis comes first: who they are, what they know and what they care about. It shapes the point, examples and vocabulary.',
  },
  {
    ask: 'You speak at about 130 words a minute and have 4 minutes. About how long should your written talk be?',
    replies: ['520 words', '260 words', '1,040 words', '130 words'],
    right: 0,
    why: '4 minutes × 130 words a minute = 520 words. Writing far more and rushing is the most common beginner error.',
  },
  {
    ask: 'What are the three jobs of an opening, in order?',
    replies: [
      'State the point, thank the host, give a joke',
      'Get attention, state the point, preview the main points',
      'Preview, apologize, state the point',
      'Introduce yourself, define terms, give statistics',
    ],
    right: 1,
    why: 'Attention first so that people listen, then the point, then a preview so they know the road ahead. Thanks and apologies spend the best seconds on the least important words.',
  },
  {
    ask: 'A speaker says "My second point is cost." What is that phrase called, and what does it do?',
    replies: [
      'A preview; it announces the whole talk',
      'A signpost; it tells listeners where they are',
      'A callback; it repeats the opening story',
      'A filler; it fills silence',
    ],
    right: 1,
    why: 'Signposts are spoken headings. They help a listener who drifted for a moment find the road again.',
  },
  {
    ask: 'Your talk is 10 minutes with a 1-minute opening, a 1-minute close and four equal main points. How long is each main point?',
    replies: ['1.5 minutes', '2.5 minutes', '2 minutes', '3 minutes'],
    right: 2,
    why: 'Body time is 10 − 1 − 1 = 8 minutes. Divided by four points, that is 2 minutes each.',
  },
  {
    ask: 'Which is the strongest ending for a talk on recycling?',
    replies: [
      '"So, um, I think that is about all I have."',
      '"Thanks, thanks, thank you, thanks."',
      '"One more fact I forgot: aluminum can be recycled endlessly."',
      '"To wrap up: sort one bin a day, and tomorrow, start with your kitchen." Then stop.',
    ],
    right: 3,
    why: 'A strong close signals the end, restates the idea and gives a clear call to action, then stops. The others trail off or add new material after the signal.',
  },
  {
    ask: 'Which slide best follows the course’s advice?',
    replies: [
      'Fourteen bullets in small type with a logo in each corner',
      'A large headline stating one idea and a simple chart',
      'A full paragraph so that listeners can read along',
      'Your speaker notes copied onto the slide',
    ],
    right: 1,
    why: 'One idea, large type and a visual let listeners take it in at a glance and then listen to you. Crowded text makes them read and stop hearing.',
  },
  {
    ask: 'Your slot is 6 minutes, and your first full run took 8 minutes 20 seconds. What is the best next step?',
    replies: [
      'Speak faster so everything fits',
      'Ask the organizer for two more minutes',
      'Cut the weakest example and re-time until a run ends near 5 and a half minutes',
      'Stop practicing and trust that nerves will speed you up',
    ],
    right: 2,
    why: 'Cutting weak material gets the talk to length and leaves a buffer for pauses. Rushing hurts clarity, and asking for time puts the problem on the organizer.',
  },
  {
    ask: 'Halfway through a talk your mind goes blank. Which response does the course recommend?',
    replies: [
      'Apologize, laugh and say you have forgotten everything',
      'Start the whole talk over from the beginning',
      'Skip straight to your close',
      'Pause, take a breath, glance at your notes and repeat your last sentence',
    ],
    right: 3,
    why: 'A calm pause looks like thinking, and repeating your last sentence gives your mind a run at the next one. Apologizing, restarting or skipping all make the slip bigger.',
  },
  {
    ask: 'You must tell a group their ticket price is going up. Which opening suits a skeptical room best?',
    replies: [
      'I know a price rise is unwelcome, so first I will show you where the money goes',
      'Obviously everyone knows prices go up over time',
      'Sorry, but I have bad news, and you will probably be angry',
      'Please hold all questions until I have finished',
    ],
    right: 0,
    why: 'Naming their worry fairly and promising a reason shows respect. Dismissing them, apologizing or shutting down questions all push a doubtful room further away.',
  },
  {
    ask: 'A 10-minute talk gives the opening and the close 10% each, and the body is split among 4 equal points at 130 words a minute. About how many words per point?',
    replies: ['130 words', '195 words', '260 words', '325 words'],
    right: 2,
    why: 'The body is 80% of 10 minutes, which is 8 minutes. Four points get 2 minutes each, and 2 × 130 = 260 words.',
  },
  {
    ask: 'Which update to a manager follows "bottom line up front"?',
    replies: [
      'First, a bit about how the week went and what I was thinking',
      'The report is done, and sales rose about 8 percent. I need your approval to send it',
      'I think there might be some news, but I am not sure yet',
      'Many things happened this week, and they were all interesting',
    ],
    right: 1,
    why: 'It gives the result first, then a number and a clear ask. The other three make the listener wait for the point or never give one.',
  },
  {
    ask: 'In Q&A someone asks a question you cannot answer. What is the best reply?',
    replies: [
      'Give your best guess in a confident voice',
      'Say it is a bad question and move on',
      'Change the subject to something you know',
      'Say you do not know yet, promise a date to answer by email, and then do it',
    ],
    right: 3,
    why: 'Honesty with a promised date builds trust. Guessing can be wrong, and dodging looks like hiding something.',
  },
  {
    ask: 'A job candidate says: "Our weekly report was always late. I built a template and trained two coworkers. Reports now go out Mondays, not Thursdays." Which part is the Result in STAR?',
    replies: [
      'Our weekly report was always late',
      'I built a template and trained two coworkers',
      'Reports now go out Mondays, not Thursdays',
      'I was asked to speed up the report',
    ],
    right: 2,
    why: 'The Result tells what changed. The first sentence is the Situation, the second is the Action, and the last reply is the Task.',
  },
  {
    ask: 'You will share a spreadsheet on a client video call. Which setup is the safest?',
    replies: [
      'Close email and chat, turn on Do Not Disturb, and share only the spreadsheet window',
      'Share the whole desktop so you can switch freely',
      'Keep notifications on so that you see client replies at once',
      'Leave private tabs open but minimized',
    ],
    right: 0,
    why: 'Sharing one window with alerts off keeps private messages private. Sharing the desktop or leaving alerts on risks showing something the client should never see.',
  },
  {
    ask: 'You gave one five-minute talk to three friends. Which résumé line is honest and specific?',
    replies: [
      'Expert public speaker with years of experience',
      'Gave a five-minute talk to 3 listeners and cut my pace after reviewing a recording',
      'Keynote speaker for large audiences',
      'Natural-born leader and communicator',
    ],
    right: 1,
    why: 'It says what you did, for whom and a real change. The others claim experience or traits you cannot show, and an interviewer can test them with one question.',
  },
  {
    ask: 'After your practice talk, a listener says your point was "something about bread". What should you work on first?',
    replies: [
      'A louder voice',
      'Adding more slides',
      'Nothing, since one listener is not enough to matter',
      'Making the point clearer in the opening, the order and the close',
    ],
    right: 3,
    why: 'If a listener cannot state your point, it has not landed. Fix the point and the structure before pace, voice or slides.',
  },
];
