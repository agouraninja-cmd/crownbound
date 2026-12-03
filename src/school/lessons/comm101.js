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
];
