// ENG 101 — Writing Clearly. Professor Elena Marsh, the Quill Room.
// The first writing class: clear sentences a busy reader understands on the
// first read — one idea per sentence, the point first, active voice, strong
// verbs, no clutter, and paragraphs with a point. Every exercise is a 'write'
// exercise: he writes on the slate (a writing desk today) and the tests judge
// his text as he types. The shape of a lesson, and of a write exercise, is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const ENG101 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng101-1',
    title: 'Clear Writing Is Clear Thinking',
    minutes: 13,
    goals: [
      'Write one idea per sentence',
      'Put the main point first, where a busy reader sees it',
      'Untangle a long sentence into clear, short ones',
    ],
    steps: [
      {
        say: "Welcome to the Quill Room, and to ENG 101. I'm Professor Marsh. Sit anywhere — the light is best by the east window.",
        board: {
          title: 'ENG 101 · Lesson 1: Clear Writing Is Clear Thinking',
          lines: [
            'If you cannot say it simply, you do not know it yet',
            'Rule 1: one idea per sentence',
            'Rule 2: the main point first',
            'Today: untangle a long sentence',
          ],
        },
      },
      { say: 'This class is about one thing: writing a busy person understands on the first read. Emails, papers, a pitch — all of it.' },
      { say: "Here's my motto, and you'll hear it often: clear writing is clear thinking. A muddy sentence usually means a muddy idea." },
      { say: "So when a sentence won't come out right, don't just polish the words. Stop and ask: what am I actually trying to say?" },
      {
        say: 'Start with the reader. Picture them: tired, busy, reading your email on a phone between two other things.',
        board: {
          title: 'Your reader',
          lines: [
            'Busy, tired, often on a phone',
            'Reads the first line, skims the rest',
            'Will not reread to decode you',
            'Your job: make the first read enough',
          ],
        },
      },
      { say: 'Studies of reading on screens keep finding the same thing: most people skim. The first lines, then a jump here and there.' },
      { say: 'That reader gives you a few seconds. Every extra word, every tangle, spends them.' },
      {
        say: 'So, rule one: one idea per sentence.',
        board: {
          title: 'Rule 1: One idea per sentence',
          lines: [
            'A sentence is one step of your thought',
            'Two ideas? Two sentences.',
            'Short is not childish. Short is kind.',
          ],
        },
      },
      {
        say: 'Here is a sentence a student sent me last term. Read it once, at the speed you would read an email.',
        board: {
          title: 'One sentence, five ideas',
          lines: [
            'The meeting that was supposed to be on Monday has been moved to',
            'Wednesday because the client is traveling, and also we still need',
            'the updated numbers from finance, which they said would be ready',
            'by Tuesday, so please send me your slides before then.',
          ],
        },
      },
      { say: "Count the ideas. The meeting moved. Why it moved. We need numbers. When they're coming. And a request. Five ideas, one breath." },
      {
        say: 'Now the same thing, one idea at a time.',
        board: {
          title: 'The same, untangled',
          lines: [
            'The meeting moved from Monday to Wednesday.',
            'The client is traveling.',
            'Finance will send the new numbers by Tuesday.',
            'Please send me your slides before then.',
          ],
        },
      },
      { say: 'Same facts. Nothing lost. But you could read it on a moving train and still know exactly what to do.' },
      {
        check: {
          ask: "How many ideas are in this sentence? 'The roof leaks, and the owner wants a quick sale, so the price may drop.'",
          replies: ['One', 'Two', 'Three', 'Four'],
          right: 2,
          why: 'The roof leaks. The owner wants a quick sale. The price may drop. Three ideas — and the most useful one, the price, comes last.',
        },
      },
      { say: 'Notice that? The idea a buyer cares about most — the price may drop — came last. Which brings us to rule two.' },
      {
        say: 'Rule two: put the main point first. The news, the answer or the ask goes at the top.',
        board: {
          title: 'Rule 2: The main point first',
          lines: [
            'Lead with the news, the answer or the ask',
            'Then the reasons and the details',
            'Newsrooms call it not burying the lede',
            'Business calls it BLUF: Bottom Line Up Front',
          ],
        },
      },
      { say: "My colleague Professor Abara ran a newspaper. He calls it not burying the lede. Business and the military call it BLUF." },
      { say: "A story builds to its ending. An email isn't a story. Tell the ending first, then explain how you got there." },
      {
        say: 'Look at the difference.',
        board: {
          title: 'Buried vs. first',
          lines: [
            'BURIED: The dishwasher made a strange noise last week, then it',
            'leaked on Sunday, and now there is water under it. Can you fix it?',
            'FIRST: Can someone fix our dishwasher this week?',
            'It has leaked since Sunday, and there is water under it now.',
          ],
        },
      },
      {
        check: {
          ask: "You're emailing a professor to ask for an extension. What should your first sentence be?",
          replies: [
            "The ask: 'Could I have until Monday to turn in my paper?'",
            'An apology for how busy this semester has been',
            'A summary of everything happening in your life this week',
            'A friendly line about the weather on the mountain',
          ],
          right: 0,
          why: 'Lead with the ask. Then give one honest reason. Your professor reads dozens of these, and the clear ones are the easiest to say yes to.',
        },
      },
      { pause: PAUSE },
      { say: 'Time to practice. The slate on your desk is a writing desk today: you write, and it checks your work as you go.' },
      {
        code: {
          kind: 'write',
          title: 'Untangle the Long Sentence',
          prompt: 'This message is one long sentence carrying five ideas. Rewrite it as short sentences, one idea each.\n\nLead with the news: the inspection moved to Thursday at 10:00. Keep every fact, including arriving by 9:45. Drop the "I wanted to reach out" opener.',
          starter: 'I wanted to reach out to let you know that the inspection at the Oak Street warehouse has been moved from Tuesday to Thursday at 10:00 because the inspector had a conflict, and the roofer can only come on Thursday anyway, so it made sense to do both on the same day, which means you should plan to get there by 9:45 if you can.',
          tests: [
            { name: 'at least four sentences', sentences: [4, null] },
            { name: 'no longer than the original', words: [15, 72] },
            { name: 'the first sentence gives the news: Thursday', uses: '^[^.!?]*Thursday' },
            { name: 'keeps the time: 10:00', uses: '\\b10\\b' },
            { name: 'keeps the arrival time: 9:45', uses: '9:45' },
            { name: 'drops "I wanted to reach out"', lacks: 'reach(ing)? out', flags: 'i' },
          ],
          hints: [
            'Count the ideas first: the move, the inspector, the roofer, doing both at once, and when to arrive.',
            'Start with the news: "The Oak Street inspection has moved from Tuesday to Thursday at 10:00." Then one sentence for each reason.',
            'End with the ask: "Please get there by 9:45." Every idea now has a sentence of its own.',
          ],
          solution: 'The Oak Street inspection has moved from Tuesday to Thursday at 10:00. The inspector had a conflict. The roofer can only come on Thursday, so we will do both that day. Please get there by 9:45.',
          review: 'A strong answer opens with the news (the inspection moved to Thursday at 10:00), gives each reason its own short sentence, and ends with the clear ask to arrive by 9:45. It keeps every fact, drops the "I wanted to reach out" opener, and reads smoothly rather than as a string of five-word fragments.',
          after: 'Read yours aloud. Same message — and now someone on a moving train can act on it.',
        },
      },
      { say: "How did that feel? Splitting sentences can feel like cheating at first. It isn't. It's respect for your reader's time." },
      {
        say: 'A few honest warnings, so you don\'t overdo it.',
        board: {
          title: 'Short, not choppy',
          lines: [
            'Mix lengths: short for punch, longer to connect ideas',
            'Join two ideas when one depends on the other',
            'Keep most sentences under 25 words or so',
            'Read it aloud: where you run out of breath, cut',
          ],
        },
      },
      { say: "One idea per sentence doesn't mean every sentence is five words. That reads like a robot. Mix short ones with medium ones." },
      { say: 'And read it aloud. Your ear catches what your eye skips. Where you run out of breath, the sentence is too long.' },
      {
        code: {
          kind: 'write',
          title: 'Point First',
          prompt: 'Sam asked which building we should buy. The answer is hiding in the last sentence.\n\nRewrite the email so its first sentence gives the decision: make an offer on 410. Then give the reason and the drawbacks. Cut the sentence about thinking it over all weekend — Sam needs the answer, not the journey.',
          starter: `Hi Sam,

Last week we toured the three buildings on Main Street. The one at 410 has the best loading dock. Its roof is older, and the price is a little higher. I thought about it all weekend. I think we should make an offer on 410.

Best,
Jordan`,
          tests: [
            { name: 'the first sentence gives the decision: an offer on 410', uses: '^[^.!?]*(offer[^.!?]*410|410[^.!?]*offer)', flags: 'i' },
            { name: 'keeps the reason: the loading dock', uses: 'dock', flags: 'i' },
            { name: 'cuts the weekend of thinking', lacks: 'all weekend', flags: 'i' },
            { name: 'at least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Find the decision. It is the last sentence: "I think we should make an offer on 410."',
            'Move it to the top, right after "Hi Sam," — and you can drop "I think".',
            'Then the reason: "Of the three buildings, it has the best loading dock." Then the drawbacks, honestly.',
          ],
          solution: `Hi Sam,

We should make an offer on 410 Main Street. Of the three buildings we toured, it has the best loading dock. Its roof is older and the price is a little higher, but the dock matters most for our tenants.

Best,
Jordan`,
          review: 'A strong answer states the decision (an offer on 410 Main) in its first sentence, follows with the reason (the loading dock) and the honest drawbacks (an older roof, a higher price), and cuts the story of thinking it over. Sam could read it in ten seconds and know what to do.',
          after: 'Sam knows the answer in one line now. Everything after it is there for when he wants the reasons.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the two rules from today, and where in your life will you use them first?',
          example: "One idea per sentence, and the main point first. I'll use them in emails to professors and clients — the ask first, the details after.",
        },
      },
      {
        explain: {
          ask: 'A friend says short sentences sound childish. How would you explain why clear, short sentences are better?',
          look: ['reader', 'skim', 'one idea', 'first', 'understand'],
          model: "Short isn't childish — it's clear. A busy reader skims, so one idea per sentence and the point up front let them understand it on the first read. Mix in some longer sentences so it doesn't sound robotic.",
        },
      },
      { say: 'Lovely. Remember: when a sentence won\'t behave, the problem is usually the thought. Find the idea, then write it plainly.' },
      { say: "Next time: active voice — who did what. It's the quickest way I know to make a sentence stronger." },
    ],
    recap: [
      'Clear writing is clear thinking: know your point before you polish words.',
      'One idea per sentence. Two ideas? Two sentences.',
      'Put the main point first — the news, the answer or the ask.',
      'Mix sentence lengths, and read your work aloud.',
    ],
    words: [
      { term: 'clarity', means: 'Writing a reader understands on the first read, without having to reread.' },
      { term: 'main point', means: 'The one thing you most need the reader to know or do.' },
      { term: 'lede', means: 'A newsroom word for the opening of a story. To bury the lede is to hide the main point late.' },
      { term: 'BLUF', means: 'Bottom Line Up Front: state your conclusion or request first, then the details.' },
      { term: 'skim', means: 'To read quickly, catching the start of lines and a few key words.' },
    ],
    homework: {
      deed: 'Rewrite one real email: one idea per sentence, the point first',
      how: [
        '1. Pick a real message you need to send this week: a professor, a boss, a client, a landlord.',
        '2. Write it the way you normally would.',
        '3. Find the main point — the news, the answer or the ask — and move it to the first sentence.',
        '4. Any sentence with two ideas: split it into two.',
        '5. Read it aloud once. Where you run out of breath, cut or split.',
        '6. Send it, and notice how quickly the reply comes.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng101-2',
    title: 'Who Did What: Active Voice',
    minutes: 14,
    goals: [
      'Tell active voice from passive voice',
      'Turn a passive sentence active by putting the doer first',
      'Know when passive voice is the right choice',
    ],
    steps: [
      {
        say: 'Welcome back. Last time: one idea per sentence, the point first. Today, one move that makes almost any sentence stronger.',
        board: {
          title: 'Lesson 2: Who Did What — Active Voice',
          lines: [
            'Active: the doer comes first',
            'Passive: the thing acted on comes first',
            'Find the doer; put it up front',
            'Passive still has a few honest uses',
          ],
        },
      },
      { say: 'Every sentence has a little story inside it: someone does something. Active voice tells that story in order.' },
      {
        say: 'Look at these two.',
        board: {
          title: 'Active and passive',
          lines: [
            'ACTIVE:  The tenant signed the lease.',
            'PASSIVE: The lease was signed by the tenant.',
            'Same facts. The active one is shorter and clearer.',
          ],
        },
      },
      { say: 'In the active sentence, the doer — the tenant — comes first. Then the action, then the thing it was done to. Doer, verb, object.' },
      { say: "In the passive one, the lease comes first and the tenant gets pushed to the back, after 'by'. The doer is a passenger." },
      {
        say: 'How do you spot passive voice? Look for two parts together.',
        board: {
          title: 'Spotting the passive',
          lines: [
            'A form of "to be": is, are, was, were, been, being',
            '+ a past participle: signed, made, taken, given',
            'Often "by" + the doer — or no doer at all',
            'The test: can you add "by zombies" after the verb?',
          ],
        },
      },
      { say: "Here's a trick students love. If you can add 'by zombies' after the verb and it still makes sense, it's passive." },
      { say: "The lease was signed — by zombies. Passive. The tenant signed — by zombies? Nonsense. Active." },
      {
        check: {
          ask: 'Which sentence is passive?',
          replies: [
            'The roof was replaced last spring.',
            'The owner replaced the roof last spring.',
            'The roof is old.',
            'The roofer was working on Monday.',
          ],
          right: 0,
          why: "'Was replaced' is a form of be plus a past participle, and 'by zombies' fits. 'Is old' just describes, and 'was working' is someone doing something.",
        },
      },
      { say: "That last one trips people. Not every 'was' is passive. 'The roofer was working' is active: the roofer is doing the work." },
      { say: "And passive isn't the same as past tense. 'The lease is signed by the tenant' is passive, in the present. Voice and time are separate." },
      {
        say: 'Why prefer active? Three reasons.',
        board: {
          title: 'Why active usually wins',
          lines: [
            'Shorter: no extra "was" or "by"',
            'Clearer: the reader sees who acted',
            'Honest: nobody hides behind the sentence',
          ],
        },
      },
      { say: "That last one matters. Passive can hide who's responsible. The most famous example of all: 'Mistakes were made.'" },
      { say: 'Made by whom? People say it so nobody has to answer that question. Your reader will notice the gap.' },
      { say: "In a resume or cover letter, active voice is your friend. 'I led a team of five' beats 'A team of five was led by me.'" },
      {
        say: 'To turn passive into active, ask one question: who did it? Then put them first.',
        board: {
          title: 'Passive to active, in three moves',
          lines: [
            '1. Find the action: was approved',
            '2. Ask who did it: the bank',
            '3. Doer first: The bank approved the loan.',
            'No doer named? Supply one — or decide passive fits.',
          ],
        },
      },
      {
        check: {
          ask: "Make it active: 'The rent increase was announced by the landlord.' Which is right?",
          replies: [
            'The landlord announced the rent increase.',
            'The rent increase announced the landlord.',
            'The rent increase was announced.',
            'Announced by the landlord was the rent increase.',
          ],
          right: 0,
          why: 'Doer first: the landlord. Then the verb, announced. Then what was announced. Shorter, and nobody has to hunt for who did it.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Five sentences, all passive. Wake them up.' },
      {
        code: {
          kind: 'write',
          title: 'Wake Up the Sentences',
          prompt: "All five sentences are passive. Rewrite each in active voice: find the doer and put it first. Keep the same verbs where you can, and keep one sentence per line.\n\nFor 'Mistakes were made in the budget', name who made them — 'We' is fine.",
          starter: `The lease was signed by the tenant on Monday.
A decision was made by the board to raise the rent.
The roof was inspected by Maria last week.
Mistakes were made in the budget.
The offer was accepted by the seller.`,
          tests: [
            { name: 'no "was … by" left', lacks: '\\b(was|were)\\s+\\w+\\s+by\\b', flags: 'i' },
            { name: 'says who made the mistakes', lacks: 'mistakes were made', flags: 'i' },
            { name: 'the tenant comes first: "The tenant signed…"', uses: 'tenant\\s+\\w+ed\\b', flags: 'i' },
            { name: 'Maria comes first: "Maria inspected…"', uses: 'Maria\\s+\\w+ed\\b', flags: 'i' },
            { name: 'the seller comes first: "The seller accepted…"', uses: 'seller\\s+\\w+ed\\b', flags: 'i' },
            { name: 'still five sentences', sentences: [5, null] },
          ],
          hints: [
            'For each sentence, find who did it — usually the word after "by". Move it to the front.',
            '"The lease was signed by the tenant" becomes "The tenant signed the lease." Drop "was" and "by".',
            'For the mistakes, name a doer: "We made mistakes in the budget." For the board, "The board decided to raise the rent" is even stronger.',
          ],
          solution: `The tenant signed the lease on Monday.
The board decided to raise the rent.
Maria inspected the roof last week.
We made mistakes in the budget.
The seller accepted the offer.`,
          review: 'A strong answer puts the doer first in every sentence — the tenant, the board, Maria, we, the seller — drops every "was ... by", and names who made the mistakes instead of hiding them. Five short, direct sentences, each saying exactly what the original said. "The board decided" is better still than "The board made a decision".',
          after: 'Five sentences, all shorter, all clear about who acted. Count the words — active voice saves them every time.',
        },
      },
      {
        say: "Now, passive voice isn't a crime. It has honest uses, and a good writer chooses it on purpose.",
        board: {
          title: 'When passive is right',
          lines: [
            'The doer is unknown: My car was stolen.',
            'The doer does not matter: The building was built in 1962.',
            'The one acted on is the point: The patient was rushed to surgery.',
            'Some fields write lab methods this way by tradition',
          ],
        },
      },
      { say: "My car was stolen. By whom? You don't know. Passive is perfect there. You'd be making up a doer otherwise." },
      { say: "In some sciences, methods sections are written in the passive by tradition: 'The samples were heated.' Follow your field's style." },
      {
        check: {
          ask: 'Which sentence is a GOOD use of passive voice?',
          replies: [
            'The window was broken sometime during the night.',
            'The report was written by me.',
            'The ball was thrown by Maya.',
            'A decision was made by our team to hire Sam.',
          ],
          right: 0,
          why: 'Nobody knows who broke the window, so passive is honest there. The others hide a doer we know: I wrote it, Maya threw it, our team decided.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you spot a passive sentence, and how do you make it active?',
          example: "Look for was or were plus a verb like signed — if 'by zombies' fits, it's passive. To fix it, ask who did it and put them first.",
        },
      },
      {
        explain: {
          ask: "Explain to a friend why 'Mistakes were made' is a weak sentence, and how you'd fix it.",
          look: ['who', 'doer', 'passive', 'active', 'responsib'],
          model: "It's passive, and it hides the doer — you can't tell who made the mistakes. Active voice names who did it: 'I made a mistake' or 'Our team missed the deadline.' It's clearer, and more honest.",
        },
      },
      { say: "A habit for your real writing: when you finish a draft, search it for 'was' and 'were'. Check each one." },
      { say: 'Most will be fine. A few will be passive by accident. Those are your easy wins.' },
      { say: 'Next time: strong verbs. Your sentences are about to get a lot more muscle.' },
    ],
    recap: [
      'Active voice: the doer comes first — The tenant signed the lease.',
      'Passive voice: a form of be + a past participle, often with "by". Try "by zombies".',
      'To make it active, ask who did it, and put them first.',
      'Use passive on purpose: when the doer is unknown or does not matter.',
    ],
    words: [
      { term: 'active voice', means: 'The subject does the action: The tenant signed the lease.' },
      { term: 'passive voice', means: 'The subject receives the action; the doer comes after "by" or vanishes: The lease was signed.' },
      { term: 'doer', means: 'Who or what performs the action in a sentence.' },
      { term: 'past participle', means: 'The verb form used after has or was: signed, made, taken, given.' },
      { term: 'voice', means: 'Whether the subject acts (active) or is acted on (passive). Not the same as tense.' },
    ],
    homework: {
      deed: 'Find and fix three passive sentences in my own writing',
      how: [
        '1. Open a paper, report or long email you wrote recently.',
        '2. Use Find (Ctrl+F, or Cmd+F on a Mac) to search for "was", then "were".',
        '3. For each one, ask: is something being done to something? Try the "by zombies" test.',
        '4. Rewrite three passive sentences with the doer first.',
        '5. Keep any passive you chose on purpose — an unknown doer, or one that does not matter.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng101-3',
    title: 'Strong Verbs',
    minutes: 14,
    goals: [
      'Find the verb hiding inside a noun and set it free',
      'Cut empty openers like "There is" and "It is"',
      'Choose one precise verb over a weak verb and an adverb',
    ],
    steps: [
      {
        say: "Welcome back. You've learned who did what. Today: what exactly did they do? The verb is the engine of a sentence.",
        board: {
          title: 'Lesson 3: Strong Verbs',
          lines: [
            'The verb is the engine of the sentence',
            'Free the verbs trapped in nouns',
            'Cut "There is" and "It is" openers',
            'One sharp verb beats a weak verb + an adverb',
          ],
        },
      },
      { say: 'A strong verb shows an action you can picture. A weak verb just sits there: is, has, makes, does, gets.' },
      { say: "Weak verbs aren't wrong. But when every sentence leans on them, the writing goes soft, and long." },
      {
        say: 'The first trap has a fancy name: nominalization. It means a verb dressed up as a noun.',
        board: {
          title: 'Verbs hiding in nouns',
          lines: [
            'make a decision  →  decide',
            'conduct an analysis  →  analyze',
            'give consideration to  →  consider',
            'is in agreement with  →  agrees with',
            'provide assistance  →  help',
          ],
        },
      },
      { say: "Business writing is full of these. 'We will conduct an analysis' sounds official. 'We will analyze' says the same in half the words." },
      { say: "Watch for endings like -tion, -sion, -ment and -ance. Decision, agreement, assistance. There's often a verb inside, waiting." },
      {
        check: {
          ask: 'Which is the strongest version?',
          replies: [
            'The committee will make a recommendation.',
            'The committee will recommend a plan.',
            'A recommendation will be made by the committee.',
            'There will be a recommendation from the committee.',
          ],
          right: 1,
          why: "'Recommend' is the verb that was trapped in 'make a recommendation'. The others hide it in a noun, go passive, or open with 'There will be'.",
        },
      },
      {
        say: 'Trap two: sentences that open with There is, There are, or It is.',
        board: {
          title: 'Cut the empty openers',
          lines: [
            'There are three tenants who pay late.',
            '  →  Three tenants pay late.',
            'It is important that we sign by Friday.',
            '  →  We must sign by Friday.',
          ],
        },
      },
      { say: "'There are' and 'It is' make the reader wait. The real subject turns up later, usually dragging a 'who' or 'that' behind it." },
      { say: 'Move the real subject to the front and give it a real verb. Three tenants pay late. Four words instead of seven.' },
      { say: "They're not banned. 'There is a fire in the lobby' is a fine sentence. Just don't start every sentence that way." },
      {
        say: 'Trap three: a weak verb propped up by an adverb.',
        board: {
          title: 'One sharp verb',
          lines: [
            'walked slowly  →  shuffled, strolled, trudged',
            'said loudly  →  shouted',
            'ate quickly  →  gulped, wolfed',
            'Keep an adverb only when it adds new information',
          ],
        },
      },
      { say: 'Each sharp verb paints a different picture. Shuffled is tired. Strolled is relaxed. Pick the one that is true.' },
      { say: "But don't go hunting for the fanciest word. 'Utilize' isn't stronger than 'use'. It's just longer." },
      {
        check: {
          ask: 'Which change is a real improvement?',
          replies: [
            "'utilize' → 'use'",
            "'use' → 'utilize'",
            "'help' → 'facilitate assistance'",
            "'start' → 'commence the initiation of'",
          ],
          right: 0,
          why: "Strong means precise and plain, not fancy. 'Use' does everything 'utilize' does, in half the letters.",
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Five sentences, each with its verb trapped or propped up. Set them free.' },
      {
        code: {
          kind: 'write',
          title: 'Set the Verbs Free',
          prompt: "Each sentence hides its real action. Rewrite each one with a strong verb: free the verb from its noun, cut 'There are', or swap the weak verb and adverb for one sharp verb. Keep one sentence per line.",
          starter: `We will make a decision about the lease on Friday.
The committee conducted an analysis of the rent data.
There are three tenants who are in agreement with the plan.
The manager gave consideration to our request.
She walked slowly up the stairs after the long tour.`,
          tests: [
            { name: '"make a decision" is one verb now', lacks: 'make a decision', flags: 'i' },
            { name: '"conducted an analysis" is one verb now', lacks: 'conducted an analysis', flags: 'i' },
            { name: 'no "There is" or "There are" opener', lacks: '\\bthere (is|are)\\b', flags: 'i' },
            { name: '"gave consideration to" is one verb now', lacks: 'gave consideration', flags: 'i' },
            { name: '"walked slowly" is one sharp verb now', lacks: 'walked slowly', flags: 'i' },
            { name: 'the freed verbs are there: decide, analyze, agree, consider', count: '\\b(decid|analy[sz]|agree|consider)', min: 3, flags: 'i' },
            { name: 'five sentences, one for each', sentences: [5, null] },
          ],
          hints: [
            'Look for nouns ending in -sion, -sis, -ment or -tion: decision, analysis, agreement, consideration. Each one hides a verb.',
            '"Make a decision" becomes "decide". "Conducted an analysis" becomes "analyzed". "Gave consideration to" becomes "considered".',
            'Start the third with its real subject: "Three tenants agree with the plan." For the stairs, try trudged, climbed or dragged herself.',
          ],
          solution: `We will decide on the lease on Friday.
The committee analyzed the rent data.
Three tenants agree with the plan.
The manager considered our request.
She trudged up the stairs after the long tour.`,
          review: 'A strong answer turns each trapped noun back into its verb (decide, analyzed, agree, considered), opens the third sentence with its real subject instead of "There are", and replaces "walked slowly" with one precise verb such as trudged. Every sentence gets shorter and still says the same thing.',
          after: 'Count the words: you probably cut a quarter of them and lost nothing. That is what strong verbs do.',
        },
      },
      {
        say: 'Strong verbs sell, too. Look at a property listing.',
        board: {
          title: 'Verbs in a listing',
          lines: [
            'WEAK: There is a large window in the office. It has a view.',
            'STRONG: A wide window frames the harbor.',
            'WEAK: The location is close to the highway.',
            'STRONG: The building sits just off the highway.',
          ],
        },
      },
      { say: 'Buyers skim listings like everyone else. Verbs that move — frames, overlooks, opens onto — make a place feel real.' },
      { say: "One caution: strong never means false. 'Overlooks the harbor' had better be true. In real estate, a misleading listing can get you sued." },
      {
        code: {
          kind: 'write',
          title: 'Rewrite the Listing',
          prompt: "This listing runs on nothing but 'is', 'has' and 'there is'. Rewrite it in two to four sentences with strong verbs that act.\n\nKeep every fact — 12,000 square feet, the loading dock on the north side, close to the highway, and it can split into two units — and add no new ones.",
          starter: 'This property is a warehouse of 12,000 square feet. There is a loading dock on the north side. The location is close to the highway. The building has the ability to be divided into two units.',
          tests: [
            { name: 'no "There is" or "There are"', lacks: '\\bthere (is|are)\\b', flags: 'i' },
            { name: 'no "has the ability to"', lacks: 'has the ability to', flags: 'i' },
            { name: 'at most one "is" or "are" left', count: '\\b(is|are)\\b', max: 1, flags: 'i' },
            { name: 'keeps the size: 12,000', uses: '12,?000' },
            { name: 'keeps the loading dock', uses: 'dock', flags: 'i' },
            { name: 'keeps the two units', uses: '\\b(two|2)\\b[^.!?]*\\bunits?\\b', flags: 'i' },
            { name: 'two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'Make the building the subject: "This 12,000-square-foot warehouse..." Then give it a verb that does something: sits, stands, offers.',
            'For the dock, try "A loading dock serves the north side." For the units, "An owner can split the space into two units."',
            'Hunt your draft for is, are, there is and has. Swap each for a verb that acts: sits, serves, splits, opens.',
          ],
          solution: 'This 12,000-square-foot warehouse sits close to the highway. A loading dock serves its north side. An owner can split the space into two units.',
          review: 'A strong answer keeps every fact (12,000 square feet, the north-side loading dock, close to the highway, two units), adds none that were not given, and builds each sentence on a concrete verb such as sits, serves or splits instead of is, has or there is.',
          after: 'Same facts, a livelier building. And nothing in it is untrue — strong verbs, honest claims.',
        },
      },
      {
        note: {
          prompt: 'Write down three weak phrases you use a lot, and the strong verb for each.',
          example: 'make a decision → decide · conduct research → research · ran really fast → sprinted',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend what a nominalization is, and why turning it back into a verb makes writing better.',
          look: ['noun', 'verb', 'shorter', 'decide', 'action'],
          model: "A nominalization is a verb turned into a noun, like 'make a decision' instead of 'decide'. Turning it back into a verb makes the sentence shorter and puts the action right where the reader looks for it.",
        },
      },
      { say: "Lovely. When you revise, circle your verbs. If most of them are is, has, makes and gets, you've found your next job." },
      { say: 'Next time we cut clutter — the very, really and in order to that pad every sentence. Bring a red pen.' },
    ],
    recap: [
      'The verb is the engine: pick one that shows an action.',
      'Free verbs trapped in nouns: make a decision → decide.',
      'Cut empty openers: There are three tenants who pay late → Three tenants pay late.',
      'One precise verb beats a weak verb + an adverb — and plain beats fancy.',
    ],
    words: [
      { term: 'strong verb', means: 'A precise verb that shows an action the reader can picture: trudged, frames, decided.' },
      { term: 'weak verb', means: 'A verb that carries little action on its own: is, has, makes, does, gets.' },
      { term: 'nominalization', means: 'A verb turned into a noun, often with a weak verb attached: make a decision instead of decide.' },
      { term: 'expletive opener', means: 'An empty opener like "There is" or "It is" that delays the real subject.' },
      { term: 'adverb', means: 'A word that describes a verb, often ending in -ly: slowly, loudly.' },
    ],
    homework: {
      deed: 'Swap five weak verbs for strong ones in something I wrote',
      how: [
        '1. Take a page you wrote: a paper, a cover letter, a post.',
        '2. Circle every verb. Look hard at is, are, has, makes, gets and does.',
        '3. Hunt for nouns ending in -tion, -ment and -ance: decision, agreement, assistance. Free the verb inside.',
        '4. Rewrite any sentence that opens with "There is" or "It is".',
        '5. Swap five weak verbs for strong ones. Keep every claim true.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng101-4',
    title: 'Cutting the Clutter',
    minutes: 15,
    goals: [
      'Spot the words that add length but no meaning',
      'Swap wordy phrases for short ones: in order to → to',
      'Cut a draft by a fifth without losing a single fact',
    ],
    steps: [
      {
        say: 'Welcome back. Red pens out — today we cut. Good writing is often less about what you add than about what you take away.',
        board: {
          title: 'Lesson 4: Cutting the Clutter',
          lines: [
            '"Omit needless words." — William Strunk Jr., 1918',
            'Clutter: words that add length, not meaning',
            'Fillers · wordy phrases · doubles · throat-clearing',
            'The goal: cut a fifth, lose nothing',
          ],
        },
      },
      { say: 'William Strunk, who taught English at Cornell, put it in three words over a century ago: omit needless words.' },
      { say: "He also wrote, 'Vigorous writing is concise.' Concise doesn't mean short. It means every word is doing a job." },
      { say: "Clutter comes in four kinds. Let's meet them one at a time." },
      {
        say: 'Kind one: fillers. Words we use the way we use a nervous laugh.',
        board: {
          title: '1. Fillers',
          lines: [
            'very, really, quite, just, actually, basically',
            'totally, literally (unless it is literal)',
            'kind of, sort of, I feel like',
            '"very big" → huge · "really tired" → exhausted',
          ],
        },
      },
      { say: "'Very' is usually a sign of a weak word. Very big is huge. Very tired is exhausted. Find the word that means it." },
      { say: "'Just' and 'actually' make an email sound like an apology. 'I just wanted to check' — you did check. Say so." },
      {
        say: 'Kind two: wordy phrases. Long ways of saying short things.',
        board: {
          title: '2. Wordy phrases',
          lines: [
            'in order to → to · due to the fact that → because',
            'at this point in time → now · prior to → before',
            'in the event that → if · has the ability to → can',
            'a large number of → many · with regard to → about',
          ],
        },
      },
      {
        check: {
          ask: "Which is the best cut of 'Due to the fact that the bank is closed, we are unable to close at this point in time'?",
          replies: [
            "Because the bank is closed, we can't close now.",
            'Due to the bank being closed, we are unable to close currently.',
            'The bank is closed, therefore at this time we are unable.',
            'Because of the fact the bank is closed, we cannot close at this time.',
          ],
          right: 0,
          why: "Because, can't, now: three short words replace three long phrases, and every fact survives.",
        },
      },
      {
        say: 'Kind three: doubles. Saying the same thing twice.',
        board: {
          title: '3. Doubles',
          lines: [
            'each and every → each · end result → result',
            'past history → history · future plans → plans',
            'free gift → gift · close proximity → near',
            'completely finished → finished · advance planning → planning',
          ],
        },
      },
      { say: 'A gift is free. History is past. When one word already says it, the second word just sits there taking up room.' },
      {
        say: 'Kind four: throat-clearing. The warm-up before you say anything at all.',
        board: {
          title: '4. Throat-clearing',
          lines: [
            'I am writing to let you know that...',
            'I just wanted to reach out to...',
            'It is important to note that...',
            "In today's society...",
            'Start where the point starts.',
          ],
        },
      },
      { say: "Throat-clearing feels polite. But your reader doesn't need to be told you're writing. They can see that. Start with the point." },
      {
        check: {
          ask: 'Which opening line gets straight to the point?',
          replies: [
            'I am writing to ask about the internship posting.',
            'I just wanted to reach out and see if maybe I could ask something.',
            'Is the summer analyst internship still open?',
            "I hope you don't mind me writing to you today.",
          ],
          right: 2,
          why: 'It asks the question in the first breath. The others warm up first. Warmth is lovely — put it after the point, in one short line.',
        },
      },
      { pause: PAUSE },
      { say: "Here's the method. Write first, cut later. Never try to write short — you'll freeze. Write it long, then cut a fifth." },
      {
        say: 'The cutting pass, in four steps.',
        board: {
          title: 'The cutting pass',
          lines: [
            '1. Circle fillers: very, really, just, actually',
            '2. Shrink wordy phrases: in order to → to',
            '3. Kill doubles and throat-clearing',
            '4. Read it aloud: does every word earn its place?',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Cut the Clutter',
          prompt: 'Cut this email down to its point. Remove the fillers (very, really, basically), the wordy phrases (due to the fact that, in order to, prior to, at this point in time), the double and the throat-clearing.\n\nKeep every fact: the low appraisal, renegotiating the price, and the Friday deadline. Keep it polite.',
          starter: `Hi Priya,

I am writing to let you know that, due to the fact that the appraisal came in very low, we will really need to renegotiate the price. In order to do that, I think that we should basically meet at some point in the near future, prior to the deadline on Friday. At this point in time, each and every option is on the table.

Thanks,
Jordan`,
          tests: [
            { name: 'no fillers: very, really, basically, just, actually', lacks: '\\b(very|really|basically|just|actually)\\b', flags: 'i' },
            { name: 'no wordy phrases: due to the fact, in order to, prior to, at this point in time', lacks: 'due to the fact|in order to|prior to|at this point in time', flags: 'i' },
            { name: 'no double: "each and every"', lacks: 'each and every', flags: 'i' },
            { name: 'no throat-clearing: "I am writing to let you know"', lacks: 'I am writing|let you know', flags: 'i' },
            { name: 'keeps the appraisal', uses: 'apprais', flags: 'i' },
            { name: 'keeps the Friday deadline', uses: 'Friday' },
            { name: '50 words or fewer', words: [10, 50] },
          ],
          hints: [
            'Go hunting: very, really, basically, "I am writing to let you know that", "due to the fact that", "in order to", "prior to", "at this point in time", "each and every".',
            'Swap each wordy phrase for its short twin: due to the fact that → because (or "so"), prior to → before, each and every → every.',
            'Start with the news: "The appraisal came in low, so we need to renegotiate the price." Then the ask: "Can we meet before Friday\'s deadline?"',
          ],
          solution: `Hi Priya,

The appraisal came in low, so we need to renegotiate the price. Can we meet before Friday's deadline? Every option is on the table.

Thanks,
Jordan`,
          review: 'A strong answer keeps every fact (a low appraisal, renegotiating the price, meeting before the Friday deadline) and cuts every filler, wordy phrase, double and warm-up. It opens with the news, makes the ask as a clear question, and stays polite — "Thanks" is not clutter.',
          after: 'From about seventy words to about thirty, and Priya loses nothing. She gains a minute of her day.',
        },
      },
      { say: 'Look at what you cut. Did anything important leave? Usually not. Clutter is the part nobody misses.' },
      { say: "One warning: don't cut the words that make you human. 'Thanks for your patience' isn't clutter. It's kindness, and it's short." },
      { say: "And don't cut so hard it turns rude. 'Send it.' is short. 'Could you send it by Friday?' is short and polite. Choose that." },
      {
        code: {
          kind: 'write',
          title: 'A Fifth Lighter',
          prompt: "Here's a paragraph from a student essay: 55 words. Cut it by at least a fifth — to 44 words or fewer — without losing its claim: social media may be hurting how well students focus.\n\nCut the throat-clearing, the doubles and the fillers.",
          starter: "In today's modern society, it is important to note that social media has a very large number of effects on the way that young people think. It is my personal opinion that the end result of all of this is that a lot of students are basically unable to focus for long periods of time.",
          tests: [
            { name: '44 words or fewer (a fifth cut)', words: [8, 44] },
            { name: "no throat-clearing: \"in today's society\", \"it is important to note\"", lacks: "today['’]s (modern )?society|important to note", flags: 'i' },
            { name: 'no doubles: "personal opinion", "end result"', lacks: 'personal opinion|end result', flags: 'i' },
            { name: 'no fillers: very, basically', lacks: '\\b(very|basically)\\b', flags: 'i' },
            { name: 'keeps the claim: social media and focus', uses: 'social media[^]*focus', flags: 'i' },
          ],
          hints: [
            'Cut the warm-up first: "In today\'s modern society, it is important to note that" can all go.',
            '"Has a very large number of effects on the way that young people think" → "shapes how young people think". "The end result of all of this is that" → "As a result,".',
            'Try: "Social media shapes how young people think. As a result, many students struggle to focus for long."',
          ],
          solution: 'Social media shapes how young people think. As a result, many students struggle to focus for long.',
          review: 'A strong answer keeps the claim (social media affects how students think and focus) in 44 words or fewer, removing "In today\'s modern society", "it is important to note", "personal opinion", "end result", "very" and "basically". It reads as firm, clean sentences, not a telegram.',
          after: 'Fifty-five words down to about twenty. Your professors read hundreds of pages a week. They will thank you without knowing why.',
        },
      },
      {
        note: {
          prompt: 'Make your personal clutter list: three words or phrases YOU overuse, and what you will use instead.',
          example: 'just → (cut it) · in order to → to · I feel like → I think, or nothing at all',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend the difference between concise and short, and why clutter hurts a message.',
          look: ['every word', 'meaning', 'cut', 'reader', 'concise'],
          model: 'Concise means every word does a job; short just means few words. Clutter adds length without adding meaning, so the reader has to dig for your point. Cut it, and the point stands out.',
        },
      },
      { say: 'Lovely. A tip for your phone: write the text, then delete one word before you send it. Just one. It becomes a habit.' },
      { say: 'Next time: paragraphs with a point — how to arrange all these clean sentences so the reader always knows where they are.' },
    ],
    recap: [
      '"Omit needless words": concise means every word does a job.',
      'Cut fillers: very, really, just, actually, basically.',
      'Shrink wordy phrases: in order to → to, due to the fact that → because.',
      'Kill doubles and throat-clearing; start where the point starts.',
      'Write long first, then cut a fifth — but keep the kindness.',
    ],
    words: [
      { term: 'clutter', means: 'Words that add length but no meaning.' },
      { term: 'concise', means: 'Using no more words than the meaning needs. Not the same as short.' },
      { term: 'filler', means: 'A word that pads a sentence without adding meaning: very, really, just, basically.' },
      { term: 'redundancy', means: 'Saying the same thing twice: free gift, end result, past history.' },
      { term: 'throat-clearing', means: 'A warm-up before the point: "I am writing to let you know that..."' },
    ],
    homework: {
      deed: 'Cut one thing I wrote by a fifth, losing no facts',
      how: [
        '1. Pick something you wrote: a paper, a cover letter, an email draft.',
        '2. Note its word count (in Google Docs, Ctrl+Shift+C; in Word, look at the bottom bar).',
        '3. Cut fillers: very, really, just, actually, basically.',
        '4. Shrink wordy phrases: in order to → to, due to the fact that → because.',
        '5. Cut doubles and throat-clearing.',
        '6. Check the count again. Aim for a fifth fewer words, with every fact still there.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng101-5',
    title: 'Paragraphs With a Point',
    minutes: 15,
    goals: [
      'Open a paragraph with a sentence that states its point',
      'Keep one idea per paragraph, and start a new one when the idea changes',
      'Shape an email: the point, the details, the ask',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of ENG 101. You can write a clear sentence now. Today we stack them into paragraphs with a point.',
        board: {
          title: 'Lesson 5: Paragraphs With a Point',
          lines: [
            'A paragraph is one idea, fully told',
            'The topic sentence states it — first',
            'New idea? New paragraph.',
            'Emails: the point, the details, the ask',
          ],
        },
      },
      { say: 'A sentence is one step of your thinking. A paragraph is one idea: the step, and everything that supports it.' },
      {
        say: "A paragraph's first sentence is its topic sentence. It tells the reader what this paragraph is about — and what you think.",
        board: {
          title: 'The topic sentence',
          lines: [
            "States the paragraph's one idea",
            'Comes first, in most business and college writing',
            'The rest explains, proves or gives examples',
            'Read only your topic sentences: is your argument there?',
          ],
        },
      },
      { say: 'Here is a test I love. Read only the first sentence of each paragraph. If you get the whole argument, the paragraphs work.' },
      { say: "Skimmers read exactly that way, by the way. First sentences carry the weight. So put the weight there." },
      {
        say: 'Here is a paragraph that works.',
        board: {
          title: 'One paragraph, one point',
          lines: [
            'The Elm Street office is the better lease.',
            'Its rent is $400 a month lower than Pine Street.',
            'It sits three blocks from the train.',
            'And the landlord will repaint before we move in.',
          ],
        },
      },
      { say: 'See it? Sentence one is the point. The other three prove it: the price, the location, a perk. Nothing wanders off.' },
      {
        check: {
          ask: 'In a paragraph arguing that the Elm Street office is the better lease, which sentence does NOT belong?',
          replies: [
            'Its rent is $400 a month lower.',
            'It is three blocks from the train.',
            'My cousin worked on Elm Street years ago.',
            'The landlord will repaint before we move in.',
          ],
          right: 2,
          why: "It may be true, but it doesn't support the point. A sentence that wanders off-topic belongs in another paragraph — or nowhere.",
        },
      },
      { say: 'When the idea changes, start a new paragraph. That blank line is a signal to the reader: something new is coming.' },
      {
        say: 'Four signals that it is time for a new paragraph.',
        board: {
          title: 'When to start a new paragraph',
          lines: [
            'A new idea, or a new step',
            'A turn: but, however, on the other hand',
            'A new speaker, in a story',
            'A block that looks like a wall on a phone screen',
          ],
        },
      },
      { say: 'On a screen, short paragraphs win. A wall of text on a phone gets skipped. Two to five sentences is a good range.' },
      { say: 'In a college essay, paragraphs run longer — often five to eight sentences. Same rule, though: one idea each.' },
      {
        say: 'To link paragraphs, use transitions: little signposts that say how the next idea relates to the last.',
        board: {
          title: 'Transitions: signposts for the reader',
          lines: [
            'Adding: also, in addition, second',
            'Contrasting: but, however, on the other hand',
            'Cause and effect: so, because, as a result',
            'Example: for example, for instance',
          ],
        },
      },
      { say: "A transition is a road sign. One at each turn is plenty. Five in a row is a traffic jam." },
      {
        check: {
          ask: "Your first paragraph praises a building's location. The next is about its old roof. Which transition fits?",
          replies: ['For example,', 'However,', 'In addition,', 'As a result,'],
          right: 1,
          why: "The second paragraph turns against the first — good location, bad roof. 'However' signals the turn. 'In addition' would promise more good news.",
        },
      },
      { pause: PAUSE },
      {
        say: "Now the paragraphs you'll write most in your life: an email. Here is a shape that works almost every time.",
        board: {
          title: 'The three-part email',
          lines: [
            '1. The point: the answer, the news or the request',
            '2. The details: only what they need to act',
            '3. The ask: what you want, and by when',
            'Subject line: the point, in a few words',
          ],
        },
      },
      { say: "A subject line like 'Question' tells me nothing. 'Can we move Thursday's tour to 3:00?' tells me everything before I open it." },
      { say: "And every ask needs a when. 'Let me know' could mean today or next month. 'Can you confirm by Wednesday?' can't be misread." },
      {
        code: {
          kind: 'write',
          title: 'The Renewal Email',
          prompt: 'Your client Dana asks whether she should renew the lease on her office, which ends in March. Write her a short email.\n\nFirst sentence: your answer — renew or not. Then two reasons. End with one clear ask and a day or date. Use a blank line between the parts.',
          starter: `Hi Dana,



Best,
Jordan`,
          tests: [
            { name: 'the first sentence answers: renew or not', uses: '^[^.!?]*\\brenew', flags: 'i' },
            { name: 'gives reasons: at least three sentences', sentences: [3, null] },
            { name: 'blank lines between the parts', paragraphs: [3, null] },
            { name: 'makes an ask: a question, or "please"', uses: '\\?|\\bplease\\b', flags: 'i' },
            { name: 'gives a day or date', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|June|July|August|September|October|November|December|[Tt]oday|[Tt]omorrow|[Tt]his week|[Nn]ext week|end of the (day|week|month)|\\d{1,2}/\\d{1,2}|\\d{1,2}(st|nd|rd|th))\\b' },
            { name: 'short: 40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Decide first: renew or not. Your first sentence says it: "I recommend you renew the lease on your office."',
            'Give two short reasons in the middle: the rent, the cost of moving, the space, the location.',
            'End with the ask and a when: "Could you let me know by Friday?"',
          ],
          solution: `Hi Dana,

I recommend you renew the lease on your office.

The rent is still below what similar offices nearby are asking, and moving would cost you time and money right before your busy season.

Could you let me know by Friday? Then I can ask the landlord for a renewal offer before March.

Best,
Jordan`,
          review: 'A strong answer gives a clear recommendation in its first sentence, supports it with two concrete reasons in their own short paragraph, and ends with one specific ask tied to a day or date. It is warm but brief, with no throat-clearing, and Dana could answer it in a minute.',
          after: 'That email gets answered. Point, reasons, ask — you will write that shape a thousand times, and it will work every time.',
        },
      },
      { say: 'Your professor, your boss, a client — all busy. All grateful for an email they can answer in one minute.' },
      {
        code: {
          kind: 'write',
          title: 'Break Up the Wall',
          prompt: 'This update is one block that mixes two ideas: the roof repair, and a new tenant. Sort it into two paragraphs, one idea each, with a blank line between them.\n\nStart each paragraph with a sentence that states its idea. You may reword and reorder.',
          starter: 'The crew replaced the flashing and sealed the vents. A woman who runs a bakery has applied for the empty unit. The roof repair at 22 Birch Lane is finished, and the bill came in under budget. She wants a three-year lease. Should I send her the application packet?',
          tests: [
            { name: 'two paragraphs, a blank line between', paragraphs: [2, 3] },
            { name: 'the first paragraph opens on the roof', uses: '^[^.!?]*\\broof\\b', flags: 'i' },
            { name: 'the second paragraph opens on the tenant', uses: '\\n\\s*\\n[^.!?]*\\b(tenant|appl(y|ied|ication|icant)|baker|unit|lease)', flags: 'i' },
            { name: 'keeps the question about the packet', uses: '\\?' },
          ],
          hints: [
            'Sort the sentences into two piles: the roof, and the tenant.',
            'Lead each pile with its point: "The roof repair at 22 Birch Lane is finished." and "A new tenant has applied for the empty unit."',
            'Put a blank line between the two. The question about the packet belongs at the end of the tenant paragraph.',
          ],
          solution: `The roof repair at 22 Birch Lane is finished. The crew replaced the flashing and sealed the vents, and the bill came in under budget.

A new tenant has applied for the empty unit. She runs a bakery and wants a three-year lease. Should I send her the application packet?`,
          review: 'A strong answer gives the roof and the tenant a paragraph each, opens each with a sentence that states its idea (the repair is finished; a new tenant has applied), keeps every detail in the right paragraph, and ends with the question about the application packet.',
          after: 'Two ideas, two paragraphs, each with its point first. A reader can skim the first lines and know everything.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a topic sentence do, and what are the three parts of a good email?',
          example: "A topic sentence states the paragraph's one idea, first. A good email: the point, only the details they need, then the ask with a date.",
        },
      },
      {
        explain: {
          ask: "A classmate's emails never get answers. Explain how to shape one so it gets a reply.",
          look: ['point', 'first', 'ask', 'date', 'short'],
          model: "Put the point or the question first, so they know right away what you want. Add only the details they need, then end with one clear ask and a date — 'Can you confirm by Friday?' Keep it short enough to answer in a minute.",
        },
      },
      { say: "That's ENG 101. One idea per sentence. The doer first. Strong verbs. No clutter. And paragraphs with a point." },
      { say: "You'll use these every day — in class, at work, in every email to a client. Clear writing is clear thinking. Go think clearly." },
      { say: 'If you want more, Professor Abara teaches The Essay in the Hearth Room, and I teach Reading Closely, right here.' },
    ],
    recap: [
      'A paragraph is one idea; its topic sentence states it, first.',
      'Read only your first sentences: the whole argument should be there.',
      'New idea, new paragraph. On screens, keep them short.',
      'Transitions are road signs: however, as a result, for example.',
      'An email: the point, the details, then one ask with a date.',
    ],
    words: [
      { term: 'paragraph', means: 'A group of sentences that develops one idea.' },
      { term: 'topic sentence', means: "A paragraph's first sentence, stating its one idea." },
      { term: 'transition', means: 'A word or phrase that shows how one idea relates to the next: however, as a result, for example.' },
      { term: 'subject line', means: "An email's title. The best ones state the point in a few words." },
      { term: 'the ask', means: 'What you want the reader to do, ideally with a day or date.' },
    ],
    homework: {
      deed: 'Send one email with the point first and an ask with a date',
      how: [
        '1. Choose an email you need to send this week.',
        "2. Write the subject line as the point in a few words: \"Can we move Thursday's tour to 3:00?\"",
        '3. First sentence: the answer, the news or the request.',
        '4. Middle: only the details they need to act.',
        '5. End with one clear ask and a day: "Could you confirm by Wednesday?"',
        '6. Send it, and notice how quickly the answer comes.',
      ].join('\n'),
    },
  },
  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'eng101-6',
    title: 'Revising in Passes',
    minutes: 13,
    goals: [
      'Revise a messy draft from big problems to small ones',
      'Find the point of a draft before touching its sentences',
      'Use the four passes on a real email',
    ],
    steps: [
      {
        say: 'Welcome to the second unit. Unit one gave you the tools. Now we use them on messy, real drafts until they become habit.',
        board: {
          title: 'Lesson 6: Revising in Passes',
          lines: [
            'Never fix everything at once',
            'Pass 1: find the point',
            'Pass 2: fix the order',
            'Pass 3: fix the sentences',
            'Pass 4: fix the words',
          ],
        },
      },
      { say: 'Most people revise by staring at the whole thing and fixing whatever catches the eye. That is slow, and you polish words you will later delete.' },
      { say: 'Professionals go from big to small. If the point is wrong, perfect words will not save the message.' },
      {
        say: 'Pass one: before you touch a sentence, write the point in one sentence on scrap paper. It is lesson one: the news, the answer or the ask.',
        board: {
          title: 'Passes 1 and 2',
          lines: [
            'Pass 1: say the point in one sentence',
            'Cannot say it? Stop and think first',
            'Pass 2: point first, reasons next, details last',
            'Move whole sentences, not single words',
          ],
        },
      },
      { say: 'Pass two is order. Does the draft open with that point? Move whole sentences around. Do not polish anything yet.' },
      {
        say: 'Passes three and four are the tools you already own. Notice they are in order of size.',
        board: {
          title: 'Passes 3 and 4',
          lines: [
            'Pass 3: one idea per sentence, doer first (lessons 1, 2)',
            'Pass 4: strong verbs, cut clutter (lessons 3, 4)',
            'Words last: words cut in pass 2 never needed polish',
          ],
        },
      },
      {
        say: 'Here is a real kind of draft: a tenant writing to a landlord. Read it once, fast.',
        board: {
          title: 'The draft',
          lines: [
            'Hi, I hope you are doing well. I was just wondering if there',
            'was any chance the heater in unit 4 could possibly be looked at,',
            'because it has not worked properly since the cold snap two weeks',
            'ago, and I have been using space heaters, which worries me with',
            'the wiring, and I am free most evenings after six.',
          ],
        },
      },
      { say: 'Pass one. What does the writer want? A repair. In one sentence: please send someone to fix the heater in unit 4.' },
      { say: 'Pass two. That ask is buried in the middle. Move it first. Then how long it has been broken, then the safety worry, then when she is home.' },
      { say: 'Passes three and four. Split the long sentence. Cut the warm-up, and cut the hedges: just wondering, any chance, possibly.' },
      {
        say: 'Here is the result.',
        board: {
          title: 'After four passes',
          lines: [
            'Please repair the heater in unit 4.',
            'It has not worked properly for two weeks, since the cold snap.',
            'I am using space heaters, and I worry about the wiring.',
            'I am home most evenings after six.',
          ],
        },
      },
      {
        check: {
          ask: 'You have a draft email you do not like. What do you do first?',
          replies: [
            'Hunt for weak verbs and cut filler words',
            'Fix the commas and spelling',
            'Write the point in one sentence, then see if the draft opens with it',
            'Shorten the longest sentence',
          ],
          right: 2,
          why: 'Start with the biggest question: what is the point, and is it first? Words and commas are small repairs, and they come last.',
        },
      },
      { say: 'Notice what we never touched: commas and spelling. Proofreading comes last. We will give it a whole lesson.' },
      {
        check: {
          ask: 'Pass two shows your key request sits in the third paragraph. What now?',
          replies: [
            'Make it bold and leave it there',
            'Move it to the opening and reorder what follows',
            'Add a closing line that repeats it',
            'Nothing: readers read every paragraph',
          ],
          right: 1,
          why: 'Readers skim. The ask belongs at the top, with reasons after it. Bold type on a buried request still leaves it buried.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. This is a student writing to a professor. Run the four passes, and the checks will tell you when you have it.' },
      {
        code: {
          kind: 'write',
          title: 'Four Passes on One Email',
          prompt: 'Revise this email. Open with the ask: can Jordan attend Thursday office hours instead of Wednesday? Then give the reason and the due date (the 14th). Cut the warm-up and every hedge. Aim for three or more short sentences.',
          starter: 'Hello Professor Kim, I hope this email finds you well. I was wondering, and I understand if this is not possible, but there might be a way that I could possibly attend the Thursday office hours instead of Wednesday, since my work schedule was changed by my manager and I will now be at the clinic on Wednesday afternoons, and I would really like to go over my draft before it is due on the 14th.',
          tests: [
            { name: 'the first sentence gives the ask: Thursday', uses: '^[^.!?]*Thursday' },
            { name: 'keeps the reason: the schedule or the clinic', uses: 'clinic|schedule', flags: 'i' },
            { name: 'keeps the due date: the 14th', uses: '14' },
            { name: 'cuts the warm-up and the hedges', lacks: 'finds you well|wondering|possibly|really|understand if', flags: 'i' },
            { name: 'at least three sentences', sentences: [3, null] },
            { name: 'shorter than the original', words: [20, 70] },
          ],
          hints: [
            'Pass one: what is the ask? Attend Thursday office hours instead of Wednesday.',
            'Pass two: start with it, as a question: "Could I attend your Thursday office hours instead of Wednesday?"',
            'Then one sentence for the reason, one for the due date. Cut "I hope this email finds you well" and "possibly".',
          ],
          solution: 'Hello Professor Kim,\n\nCould I attend your Thursday office hours instead of Wednesday? My manager changed my work schedule, so I will be at the clinic on Wednesday afternoons. I would like to go over my draft before it is due on the 14th.',
          review: 'A strong answer opens with the question about Thursday office hours, gives the schedule change as one short sentence and the due date as another, and drops the warm-up, the hedges (possibly, I was wondering, really) and the apology. Every fact survives: Thursday instead of Wednesday, the clinic, the draft, the 14th.',
          after: 'Same facts, a third shorter, and the professor can answer yes in five seconds.',
        },
      },
      { say: 'Notice what that felt like. You decided the point first, so every later choice was easy. That is the whole trick.' },
      { say: 'One more, and this time I will not demonstrate. A group message full of passive voice and filler. Run all four passes.' },
      {
        code: {
          kind: 'write',
          title: 'Four Passes on a Team Message',
          prompt: 'Revise this team message. Open with the ask: everyone enters survey results in the shared sheet by Thursday night. Keep that Priya makes the charts Friday morning, and that the group set Friday for the slides. Use active voice, and cut the filler.',
          starter: 'Hey everyone, just wanted to give a quick update. It was decided by the group on Tuesday that the slides would be finished by Friday, but a lot of the data has still not been collected by some of us, and it is really important that the survey results be entered into the shared sheet by Thursday night so that the charts can be made by Priya on Friday morning.',
          tests: [
            { name: 'the first sentence gives the ask: Thursday', uses: '^[^.!?]*Thursday' },
            { name: 'keeps Priya and the charts', uses: 'Priya[^.!?]*chart|chart[^.!?]*Priya', flags: 'i' },
            { name: 'keeps Friday', uses: 'Friday' },
            { name: 'no passive voice on the tasks', lacks: '\\b(was|were|been|be)\\s+(collected|decided|entered|made|finished)\\b', flags: 'i' },
            { name: 'cuts the filler', lacks: 'just wanted|quick update|really|a lot of', flags: 'i' },
            { name: 'at least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Pass one: the point is the Thursday deadline for the survey results.',
            'Start there with a command: "Please enter your survey results in the shared sheet by Thursday night."',
            'Then Priya and the charts, then the group decision about Friday. Make each doer the subject.',
          ],
          solution: 'Please enter your survey results into the shared sheet by Thursday night. Priya will make the charts on Friday morning. The group decided on Tuesday to finish the slides by Friday, but some of us have not collected our data yet.',
          review: 'A strong answer opens with the ask and its deadline (survey results in the shared sheet by Thursday night), says that Priya makes the charts Friday morning, and states the Friday slide deadline in active voice (the group decided). The filler (just wanted, quick update, really, a lot of) is gone, and no task hides behind a passive verb.',
          after: 'That is a message people act on. Run these four passes on anything you write and it will get better.',
        },
      },
      {
        note: {
          prompt: 'Write the four passes in your own words, in order, with a few words on what each one fixes.',
          example: 'Point (what do I need them to know or do?), order (point first), sentences (one idea, doer first), words (strong verbs, cut clutter).',
        },
      },
      { say: 'Keep that list near your desk. Next lesson we make the words themselves sharper: concrete beats vague, every time.' },
    ],
    recap: [
      'Revise from big to small: point, order, sentences, words.',
      'Write the point in one sentence before you touch the draft.',
      'Move the ask or the news to the top before you polish anything.',
      'Commas and spelling come last, after the draft says the right thing.',
    ],
    words: [
      { term: 'revision', means: 'Changing a draft to make it clearer. More than fixing typos: it can mean moving and cutting whole sentences.' },
      { term: 'draft', means: 'A version of your writing that is not finished.' },
      { term: 'pass', means: 'One trip through a draft looking for one kind of problem.' },
      { term: 'point statement', means: 'The point of a draft in one sentence, written on scrap paper before you revise.' },
      { term: 'proofreading', means: 'The last check for typos and small errors, done after the draft is finished.' },
    ],
    homework: {
      deed: 'Run four passes on a real message I need to send, then send it',
      how: [
        '1. Pick a real email or message you need to send this week: a professor, a boss, a landlord, a company.',
        '2. Write it quickly, the way you normally would. Save that version.',
        '3. Pass 1: write its point in one sentence on scrap paper.',
        '4. Pass 2: move the ask or the news to the first sentence.',
        '5. Pass 3: split any sentence with two ideas and put the doer first.',
        '6. Pass 4: cut filler and swap weak verbs for strong ones.',
        '7. Send it. Keep the before and after side by side as your proof.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'eng101-7',
    title: 'Concrete Words, Not Vague Ones',
    minutes: 12,
    goals: [
      'Replace vague words with names, numbers, dates and places',
      'Spot jargon your reader will not know, and swap it',
      'Be specific without inventing facts',
    ],
    steps: [
      {
        say: 'Last time you learned to revise in passes. Today we work on pass four at a deeper level: the words themselves.',
        board: {
          title: 'Lesson 7: Concrete Words, Not Vague Ones',
          lines: [
            'Vague words make the reader guess',
            'Concrete words can be pictured, counted or checked',
            'Names, numbers, dates, places',
            'Never invent a fact to sound specific',
          ],
        },
      },
      { say: 'Listen to this sentence: we have some issues and need to improve things soon. What exactly are you going to do on Monday?' },
      { say: 'You cannot tell. Issues, things, improve, soon: each one leaves the reader to guess. Different readers will guess differently.' },
      {
        say: 'Vague words feel safe to the writer, because nobody can prove them wrong. That is exactly why they are useless to the reader.',
        board: {
          title: 'Vague to concrete',
          lines: [
            'VAGUE: Sales were down.',
            'CONCRETE: Sales fell 12% in March.',
            'VAGUE: We will fix it soon.',
            'CONCRETE: I will fix it by Friday at noon.',
          ],
        },
      },
      { say: 'Concrete means the reader can picture it, count it or check it. Names, numbers, dates and places do that.' },
      {
        say: 'When a sentence feels fuzzy, ask four questions of it.',
        board: {
          title: 'The four questions',
          lines: [
            'Who, exactly?',
            'What, exactly?',
            'How many or how much?',
            'By when, or where?',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the most concrete?',
          replies: [
            'Wait times at the Saturday checkout average 25 minutes.',
            'Wait times need to get better.',
            'Customers are waiting a long time.',
            'We have a wait-time problem.',
          ],
          right: 0,
          why: 'It says where (Saturday checkout), what (wait times) and how much (25 minutes). The reader can check it with a clock.',
        },
      },
      {
        say: 'A warning. Concrete never means made up. If you do not know the number, say so: about 30, or I will find out by Friday.',
      },
      { say: 'Inventing a precise number to sound sure is lying. A reader who catches one invented number stops trusting all the others.' },
      {
        check: {
          ask: 'You are not sure how many people came. What is the honest, concrete thing to write?',
          replies: [
            'About 40 people came; I will confirm the count Friday.',
            'Exactly 47 people came.',
            'Lots of people came.',
            'People came.',
          ],
          right: 0,
          why: 'It gives a number, marks it as approximate, and says when you will know. Exactly 47 would be an invention if you counted nothing.',
        },
      },
      {
        say: 'Second kind of vagueness: words your reader does not know. Jargon is a shortcut between insiders. To an outsider, it is noise.',
        board: {
          title: 'Jargon check',
          lines: [
            'Would my reader know this word?',
            'Abbreviations: spell out on first use',
            'Swap the insider word for the plain one',
            'Customers and new hires need plain words most',
          ],
        },
      },
      { say: 'Write out an abbreviation the first time: service-level agreement, then SLA in parentheses. After that, the short form is fine.' },
      {
        say: 'Last: hedging. Words like probably, I think and seems are honest when you truly are not sure.',
        board: {
          title: 'Honest hedging',
          lines: [
            'Hedge once, where you really are unsure',
            'Not on every sentence',
            'Say what would settle it: I will know Monday',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Practice. Here are some notes from a store manager. Turn the vague sentences into concrete ones, using only the facts I give you.' },
      {
        code: {
          kind: 'write',
          title: 'Make It Concrete',
          prompt: 'Rewrite using these facts: customers wait an average of 25 minutes at the Saturday checkout; the goal is 10 minutes; the fix is two more cashiers on the Saturday shift by May 1. Use all of them, and none of the vague words.',
          starter: 'We have some issues with the schedule and need to improve things soon. A lot of people have been complaining about the long waits, so we should probably do something about it as soon as possible.',
          tests: [
            { name: 'says how long the wait is: 25 minutes', uses: '25 minutes' },
            { name: 'says the goal: 10 minutes', uses: '10 minutes' },
            { name: 'says what to do: two more cashiers', uses: '(two|2) more cashiers', flags: 'i' },
            { name: 'says by when: May 1', uses: 'May 1\\b' },
            { name: 'drops the vague words', lacks: 'issues|things|a lot|as soon as possible|something about', flags: 'i' },
            { name: 'two sentences or more', sentences: [2, null] },
          ],
          hints: [
            'Ask the four questions: who waits, where, how long, and what is the plan?',
            'Start with the fact: "Customers wait an average of 25 minutes at the Saturday checkout."',
            'Then the goal and the fix with its date: "We need two more cashiers on the Saturday shift by May 1."',
          ],
          solution: 'Customers wait an average of 25 minutes at the Saturday checkout, and our goal is 10 minutes. To get there, we need two more cashiers on the Saturday shift by May 1.',
          review: 'A strong answer states the 25-minute average wait and the 10-minute goal, names the fix (two more cashiers on the Saturday shift) and gives the date (May 1). It drops issues, things, a lot and as soon as possible, and invents no facts beyond those supplied.',
          after: 'Now a manager reading that can say yes or no. The vague version could only get a nod.',
        },
      },
      { say: 'Good. Now the jargon side. A support team wrote this for customers. A customer is not an insider.' },
      {
        code: {
          kind: 'write',
          title: 'Say It Without the Jargon',
          prompt: 'Rewrite for a customer in plain words. Say that someone will answer within two business days, and that if a specialist is needed, the customer will be told through the portal. Do not use any abbreviations.',
          starter: 'Per our SLA, the ETA for resolution of your ticket is 48 hrs post-triage, pending L2 escalation. Customers will be notified of status changes via the portal.',
          tests: [
            { name: 'says two business days', uses: '(two|2) (business|working) days', flags: 'i' },
            { name: 'mentions the portal', uses: 'portal', flags: 'i' },
            { name: 'mentions a specialist', uses: 'specialist', flags: 'i' },
            { name: 'no jargon or abbreviations', lacks: 'SLA|ETA|triage|L2|escalat|pending|hrs|post-', flags: '' },
            { name: 'two sentences or more', sentences: [2, null] },
            { name: 'plain and short', words: [15, 50] },
          ],
          hints: [
            'Who does what, and by when? Someone answers within two business days.',
            'Say it with a person as the doer: "We will answer your request within two business days."',
            'Then: "If a specialist needs to look at it, we will tell you through the portal."',
          ],
          solution: 'We will answer your request within two business days. If a specialist needs to look at it, we will tell you through the portal.',
          review: 'A strong answer uses we as the doer, gives the two-business-day promise, and explains the specialist step and the portal in plain words. It has no SLA, ETA, triage, L2 or escalation, and no words a customer would have to look up.',
          after: 'The customer now knows what happens next. The original told them only that the company knew its own acronyms.',
        },
      },
      {
        note: {
          prompt: 'List three vague words you have used this week, and a concrete replacement for each.',
          example: 'Soon becomes by Friday at noon. A lot becomes about 40. Issues becomes the broken heater and the late rent.',
        },
      },
      { say: 'Specific writing sounds confident because it is. Next lesson, how sentences connect so a reader never has to hunt for the link.' },
    ],
    recap: [
      'Vague words make readers guess. Use names, numbers, dates and places.',
      'Ask four questions: who, what, how many, by when or where?',
      'Never invent a number. Say about, or say when you will know.',
      'Swap jargon your reader would not know, and spell out abbreviations once.',
    ],
    words: [
      { term: 'concrete', means: 'Specific enough to picture, count or check: a name, a number, a date.' },
      { term: 'vague', means: 'Fuzzy; leaves the reader to guess: issues, things, soon, a lot.' },
      { term: 'jargon', means: 'Insider words that outsiders do not know.' },
      { term: 'abbreviation', means: 'A shortened form such as SLA. Spell it out the first time you use it.' },
      { term: 'hedge', means: 'A word that softens a claim: probably, seems, I think. Honest once, tiresome everywhere.' },
    ],
    homework: {
      deed: 'Make three vague sentences of my own concrete, with real facts',
      how: [
        '1. Look through your last week of emails, texts or notes. Find three sentences that use words like soon, a lot, issues or things.',
        '2. For each, ask the four questions: who, what, how many, by when or where?',
        '3. Find the real facts. Check a calendar, a receipt or your own notes. Do not guess.',
        '4. Rewrite each sentence with the facts in it.',
        '5. Keep the six sentences, before and after, in one document as your proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'eng101-8',
    title: 'Making Sentences Flow',
    minutes: 12,
    goals: [
      'Begin sentences with what the reader already knows',
      'Fix a vague This by naming what it points to',
      'Use the same word for the same thing',
    ],
    steps: [
      {
        say: 'You can write five clear sentences and still have a paragraph that feels choppy. Today is why, and how to fix it.',
        board: {
          title: 'Lesson 8: Making Sentences Flow',
          lines: [
            'Clear sentences can still feel disconnected',
            'Start with the familiar, end with the new',
            'Never leave a vague This hanging',
            'Same word, same thing',
          ],
        },
      },
      {
        say: 'Read this. Every sentence is clear. And yet it feels like five separate notes.',
        board: {
          title: 'Choppy',
          lines: [
            'The new scheduling app launched in March.',
            'Staff complaints about the login rose within weeks.',
            'The login takes four steps.',
            'Most people forget their passwords.',
            'A reset email takes about a minute.',
          ],
        },
      },
      { say: 'The problem is the joins. Each sentence starts somewhere new, so the reader has to rebuild the picture again and again.' },
      {
        say: 'A fix that works: begin a sentence with something the reader has just seen. Old information first, new information last.',
        board: {
          title: 'Old before new',
          lines: [
            'The new scheduling app launched in March, and staff complaints',
            'about its login rose within weeks. The login takes four steps,',
            'and most people forget their passwords. A reset email takes',
            'about a minute.',
          ],
        },
      },
      { say: 'See the chain? Each sentence starts with something we already met: the app, the login, the passwords. The new fact lands at the end.' },
      { say: 'The end of a sentence is where the reader pays the most attention. Put the new or important fact there, not the familiar one.' },
      {
        check: {
          ask: 'Which sentence follows best from: The clinic opened a new parking lot?',
          replies: [
            'Visitors had complained about parking for years.',
            'Forty cars fit in it, which is the lot size.',
            'Many people drive to appointments.',
            'The lot has room for forty cars.',
          ],
          right: 3,
          why: 'It begins with the lot, which the reader just met, and ends with the new fact: forty cars. The others start somewhere new.',
        },
      },
      {
        say: 'Second trap: the lonely This. It points at a whole idea, and the reader has to guess which part.',
        board: {
          title: 'The lonely This',
          lines: [
            'The deadline moved to May 15. This surprised everyone.',
            'This = the move? The date? May 15 itself?',
            'Fix: add a noun. The change surprised everyone.',
            'Same for it, that and which',
          ],
        },
      },
      { say: 'Add a noun after it: this change, this delay, this price. One extra word, and the reader never has to stop and decode.' },
      {
        check: {
          ask: 'Which version fixes it? Rent rose 8% and we lost two tenants. This worries me.',
          replies: [
            'Rent rose 8% and we lost two tenants. That worries me.',
            'Rent rose 8% and we lost two tenants. Which worries me.',
            'Rent rose 8% and we lost two tenants. The loss of tenants worries me.',
            'Rent rose 8% and we lost two tenants. It is worrying.',
          ],
          right: 2,
          why: 'It names what worries you. That, which and it all still point at something unclear. Only a noun settles it.',
        },
      },
      {
        say: 'Third habit: same word, same thing. Do not call a deadline a date, then a cutoff, then a limit, to avoid repeating yourself.',
        board: {
          title: 'Same word, same thing',
          lines: [
            'Variety makes readers wonder: are these different?',
            'Pick one word for each thing and keep it',
            'Repeat the noun where it or this would be unclear',
            'Repetition is fine. Confusion is not.',
          ],
        },
      },
      { say: 'In fiction you may vary words for music. In work writing, the reader is checking whether you changed your mind. Use one word.' },
      { pause: PAUSE },
      { say: 'Practice. Four sentences begin with This, and each sends the reader hunting. Name what each one points to.' },
      {
        code: {
          kind: 'write',
          title: 'Name What This Points To',
          prompt: 'Rewrite so no sentence begins with a bare This. Name the thing instead: the change, the extra time, the delay. Keep all four facts: May 1 to May 15, the team surprised, testing, extra rent for the storefront.',
          starter: 'The company moved the deadline from May 1 to May 15. This surprised the team. This meant more time for testing, but it also pushed the launch. This will cost extra rent for the storefront.',
          tests: [
            { name: 'no bare This starting a sentence', lacks: '(^|[.!?]\\s+)This\\s+(surprised|meant|means|will|caused|is|was|cost|costs|pushed|pushes|made|makes)\\b', flags: 'm' },
            { name: 'keeps the dates: May 1 and May 15', uses: 'May 1\\b[\\s\\S]*May 15' },
            { name: 'keeps testing', uses: 'testing', flags: 'i' },
            { name: 'keeps the extra rent', uses: 'rent', flags: 'i' },
            { name: 'at least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Ask of each This: this what? The first one is the move of the deadline.',
            '"The change surprised the team." Name the second: the extra time. Name the third: the delay.',
            'Keep the first sentence as it is. Your solution should have four sentences, none starting with This.',
          ],
          solution: 'The company moved the deadline from May 1 to May 15. The change surprised the team. The extra time means more testing, but it also pushes the launch. The delay will cost extra rent for the storefront.',
          review: 'A strong answer replaces each bare This with a noun (the change, the extra time, the delay) that matches what it points to. It keeps the dates, the team, the testing and the rent, and reads smoothly. Using the same noun for different things would be a fault.',
          after: 'Each sentence now says exactly what it refers to. Nobody has to reread.',
        },
      },
      { say: 'Now the other skill: joining choppy sentences so the old comes before the new. Four short sentences, about one fact each.' },
      {
        code: {
          kind: 'write',
          title: 'Join the Choppy Sentences',
          prompt: 'Rewrite these four short sentences as two or three that flow: start each with something already mentioned, and join them with a word like because, so, which or and. Keep delivery, drivers, two and Monday.',
          starter: 'Our store added a delivery option. Delivery needs drivers. We hired two drivers. The drivers start Monday.',
          tests: [
            { name: 'two or three sentences', sentences: [2, 3] },
            { name: 'keeps delivery and drivers', uses: 'delivery[\\s\\S]*driver|driver[\\s\\S]*delivery', flags: 'i' },
            { name: 'keeps two', uses: '\\btwo\\b', flags: 'i' },
            { name: 'keeps Monday', uses: 'Monday' },
            { name: 'joins with a connecting word', uses: '\\b(because|so|which|and|but)\\b', flags: 'i' },
          ],
          hints: [
            'Make the second sentence start with something from the first. Delivery needs drivers.',
            'Join them: "Our new delivery option needs drivers, so we hired two."',
            'Then a short second sentence for the start day: "Both start Monday."',
          ],
          solution: 'Our new delivery option needs drivers, so we hired two. Both start Monday.',
          review: 'A strong answer chains the ideas: the delivery option leads to the need for drivers, which leads to hiring two, then to Monday. It uses a connecting word, keeps every fact, and has two or three sentences, not four short ones.',
          after: 'Two sentences, no repeated words, and every one starts from what the reader already has.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why starting a sentence with something familiar makes a paragraph easier to read.',
          look: ['familiar', 'already', 'reader', 'new', 'end'],
          model: 'The reader holds a picture in mind. If each sentence begins with something they already met, they stay oriented, and the new fact lands at the end where attention is strongest.',
        },
      },
      { say: 'Next time: proofreading. How to catch the mistakes that your own brain hides from you.' },
    ],
    recap: [
      'Begin a sentence with what the reader already knows. End with the new fact.',
      'Never leave a bare This. Name it: this change, this delay.',
      'Use the same word for the same thing. Repeat the noun rather than confuse.',
      'Join short sentences with because, so or which when one leads to the next.',
    ],
    words: [
      { term: 'flow', means: 'How smoothly one sentence leads to the next.' },
      { term: 'old before new', means: 'Start a sentence with what the reader already knows; put the new fact at the end.' },
      { term: 'pronoun', means: 'A small word that stands for a noun: this, that, it, which, they.' },
      { term: 'referent', means: 'The thing a word like this or it points to.' },
    ],
    homework: {
      deed: 'Fix every bare This in one real page I wrote, and join choppy sentences',
      how: [
        '1. Find something you wrote that is at least a paragraph: an essay, a long email, a report.',
        '2. Highlight every sentence that begins with This, That or It.',
        '3. For each, ask: this what? Add the noun, or rewrite the sentence.',
        '4. Find two places where short sentences sit in a row. Join them so each starts from the last.',
        '5. Keep the before and after as proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: 'eng101-9',
    title: 'Proofreading: Catching What You Miss',
    minutes: 12,
    goals: [
      'Explain why you miss your own mistakes',
      'Use proofreading tricks that really work',
      'Check names, numbers and dates against their source',
    ],
    steps: [
      {
        say: 'You finished the draft. It says the right thing in the right order. Now the last job, and the one people skip: proofreading.',
        board: {
          title: 'Lesson 9: Proofreading',
          lines: [
            'Proofreading is its own job, done last',
            'Your brain reads what you meant, not what you typed',
            'Change how it looks, read it aloud',
            'Check names and numbers against the source',
          ],
        },
      },
      { say: 'Why do you miss your own mistakes? Because you know what you meant. Your brain fills in the right word and moves on.' },
      {
        say: 'This is not carelessness. It happens to professional editors with their own work.',
        board: {
          title: 'Why you miss them',
          lines: [
            'You know what it should say',
            'You have read it five times; it is too familiar',
            'You are tired, or in a hurry',
            'The eye skips small words: the the',
          ],
        },
      },
      { say: 'Spell-check helps, but only a little. It catches words that do not exist. It cannot catch the wrong word spelled correctly: form for from.' },
      {
        check: {
          ask: 'Which error will spell-check most likely miss? Please send the report form Friday.',
          replies: [
            'Report is spelled wrong',
            'Friday needs a capital',
            'Send should be sent',
            'Form should be from',
          ],
          right: 3,
          why: "Form is a real word, so spell-check passes it. Only a person reading for meaning notices that 'form Friday' makes no sense.",
        },
      },
      {
        say: 'Four tricks that work, because they break the way your brain autocorrects.',
        board: {
          title: 'Tricks that work',
          lines: [
            'Wait: an hour, or overnight if you can',
            'Change the look: print it, or make the font bigger',
            'Read it aloud, slowly, word by word',
            'Read the last sentence first, then back up',
          ],
        },
      },
      { say: 'Waiting makes the text unfamiliar. A bigger font or a printout makes your eye work again. Reading aloud makes you say every word, so you slow down.' },
      { say: 'Reading backward, one sentence at a time, pulls each sentence out of its story. You stop reading meaning and start seeing words.' },
      { say: 'And look for one kind of thing at a time. One trip for names, one for numbers, one for small slips. A single pass for everything catches little.' },
      {
        say: 'Some errors cost more than others. Check these every time, against the source, not from memory.',
        board: {
          title: 'The high-stakes list',
          lines: [
            'Names: spell them exactly as the person does',
            'Numbers, prices and dates',
            'Times and time zones',
            'Links and attachments (is it really attached?)',
          ],
        },
      },
      { say: 'Misspelling a name is the quickest way to tell someone you did not care. Copy it from their email signature.' },
      { say: 'Also look for contradictions. Two different numbers for the same thing, or two different times. Readers notice those instantly.' },
      {
        check: {
          ask: "It is 4:55 and you must send an email at 5:00. What is the best quick check?",
          replies: [
            'Run spell-check and send',
            'Read it silently once, fast',
            'Read it aloud once, and check names and numbers against the source',
            'Reread it three times the same way',
          ],
          right: 2,
          why: 'Reading aloud breaks the autocorrect, and the source check protects the details that cost the most when wrong. Rereading the same way finds nothing new.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Practice. Here is a short note with four errors. Only one is not a real word. The other three are real words, which spell-check usually passes.',
        board: {
          title: 'Find the errors',
          lines: [
            'The the meeting is on Thursday.',
            'Please confirm you can attend form 2:00 to 3:00.',
            'The budget is attached, wich totals $4,200.',
            'If you cannot come, let my know by Wednesday.',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Proofread the Note',
          prompt: 'Fix every error in the note. Change nothing else: keep the facts, the time, the amount and the days.',
          starter: 'Hi Dana,\n\nThe the meeting is on Thursday. Please confirm you can attend form 2:00 to 3:00. I have attached the budget, wich totals $4,200. If you cannot come, let my know by Wednesday.\n\nThanks,\nAlex',
          tests: [
            { name: 'fixes the doubled word', lacks: '\\bthe\\s+the\\b', flags: 'i' },
            { name: 'fixes form to from', uses: 'from 2:00 to 3:00' },
            { name: 'fixes wich to which', uses: 'which totals \\$4,200' },
            { name: 'fixes my to me', uses: 'let me know' },
            { name: 'keeps the days: Thursday and Wednesday', uses: 'Thursday[\\s\\S]*Wednesday' },
            { name: 'keeps the sign-off', uses: 'Alex' },
          ],
          hints: [
            'Read it aloud, word by word. The first sentence has a doubled word.',
            'In the second sentence, form should be from. One word in the third is misspelled. The fourth has the wrong small word.',
            'Four fixes: the the, form, wich, let my know. Nothing else should change.',
          ],
          solution: 'Hi Dana,\n\nThe meeting is on Thursday. Please confirm you can attend from 2:00 to 3:00. I have attached the budget, which totals $4,200. If you cannot come, let me know by Wednesday.\n\nThanks,\nAlex',
          review: 'A strong answer fixes exactly four errors: the doubled the, form to from, wich to which, and let my know to let me know. Everything else (Thursday, 2:00 to 3:00, $4,200, Wednesday, the sign-off) stays exactly as written.',
          after: 'Three of those four are real words that spell-check usually passes. Reading aloud found them.',
        },
      },
      { say: 'Now a different kind of mistake: a contradiction. No typo here, only two facts that cannot both be true.' },
      {
        code: {
          kind: 'write',
          title: 'Catch the Contradiction',
          prompt: 'This notice gives two closing times. The office closes at 5:00 PM Friday. Fix the contradiction by using 5:00 everywhere, and keep every other fact.',
          starter: 'The office will close at 5:00 PM on Friday for the holiday. Send your timesheets to payroll by noon on Thursday. Late sheets will be paid in the next cycle. Because the office closes at 6:00 PM Friday, you have until then to ask questions.',
          tests: [
            { name: 'no 6:00 left', lacks: '6:00' },
            { name: 'keeps 5:00 PM', uses: '5:00' },
            { name: 'keeps the Thursday noon deadline', uses: 'noon on Thursday', flags: 'i' },
            { name: 'keeps payroll', uses: 'payroll', flags: 'i' },
            { name: 'keeps the next cycle', uses: 'next cycle', flags: 'i' },
            { name: 'at least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Find every time in the notice. Which two disagree?',
            'The office closes at 5:00 PM Friday. The last sentence says 6:00.',
            'Change 6:00 to 5:00 and reword so the sentence still makes sense.',
          ],
          solution: 'The office will close at 5:00 PM on Friday for the holiday. Send your timesheets to payroll by noon on Thursday. Late sheets will be paid in the next cycle. Please ask any questions before the office closes at 5:00 PM Friday.',
          review: 'A strong answer removes the 6:00 PM contradiction by using the 5:00 PM closing time in the last sentence, while keeping the holiday, the Thursday noon deadline, payroll and the next cycle. Nothing else should change.',
          after: 'No typo to find, just two facts at odds. Always compare your numbers with each other as well as with the source.',
        },
      },
      {
        note: {
          prompt: 'Write your own proofreading routine in three or four steps, and name one mistake you often make.',
          example: 'Wait ten minutes, print it, read aloud, check names and numbers. I often type from as form.',
        },
      },
      { say: 'That closes unit two: you can now revise, make words concrete, link sentences and proofread. Next unit, we do it the way people do it for a paycheck.' },
    ],
    recap: [
      'You miss your own errors because your brain reads what you meant.',
      'Wait, change the look, read it aloud, or read backward to break the habit.',
      'Check names, numbers, dates, times, links and attachments against the source.',
      'Look for contradictions between your own facts, not only typos.',
    ],
    words: [
      { term: 'typo', means: 'A small typing mistake, such as teh for the.' },
      { term: 'spell-check', means: 'A tool that flags words that do not exist. It cannot tell the wrong real word from the right one.' },
      { term: 'read aloud', means: 'Reading your draft out loud to slow down and hear mistakes your eyes skip.' },
      { term: 'consistency', means: 'Each fact appearing the same way every time: one price, one date, one spelling of a name.' },
      { term: 'source', means: 'The original document a fact comes from: the receipt, the schedule, the email signature.' },
    ],
    homework: {
      deed: 'Proofread one real document with three tricks, and log what I caught',
      how: [
        '1. Pick something real you will send or hand in: a résumé, a paper, an important email.',
        '2. Wait at least ten minutes after you finish writing.',
        '3. Change its look: print it, or make the font two sizes bigger.',
        '4. Read it aloud, slowly, with a pen. Mark every slip.',
        '5. Check every name, number and date against its source.',
        '6. Write down every error you caught and what kind it was. Keep the list: it shows your own habits.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },
  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: 'eng101-10',
    title: 'The Status Update',
    minutes: 12,
    goals: [
      'Write a weekly status update a manager can read in a minute',
      'Use done, next and blocked to organize it',
      'Report a delay honestly, with a request and a date',
    ],
    steps: [
      {
        say: 'Welcome to the third unit. Now we write the way people do at work. First case: a weekly status update.',
        board: {
          title: 'Lesson 10: The Status Update',
          lines: [
            'Case: Dana, a junior marketer, and her manager Luis',
            'Luis asks for an update every Friday',
            'Format: Done, Next, Blocked',
            'The result: one short message he can act on',
          ],
        },
      },
      { say: 'Dana works at a small marketing firm. Her manager, Luis, has six people to keep track of. Every Friday he asks for a status update.' },
      { say: 'Luis is not reading for fun. He is deciding two things: is anything going to be late, and does anyone need my help?' },
      {
        say: 'A status update answers those two questions in a format people call done, next, blocked.',
        board: {
          title: 'Done, Next, Blocked',
          lines: [
            'DONE: what you finished, with the specifics',
            'NEXT: what you will do, with dates',
            'BLOCKED: what you need, from whom, by when',
            'Same format every week, so he can skim it',
          ],
        },
      },
      { say: 'Done is short and factual. Next says what you will do, with dates. Blocked is the most valuable part, so give it the most care.' },
      { say: 'Why? A manager can only help with problems he knows about. A blocker with no request, no person and no date is a complaint. With them, it is a task.' },
      {
        say: 'Here are Dana\'s raw notes for the week. Real notes are always a jumble like this.',
        board: {
          title: "Dana's notes",
          lines: [
            'Flyer design finished; printer proof arrives Tuesday',
            'Budget approval from finance: still waiting, asked Monday',
            'Newsletter draft about 60% done',
            'Need photo permissions from the venue by Thursday,',
            'or the newsletter ships Monday, not Friday',
          ],
        },
      },
      { say: 'Sort them. The flyer is done. The newsletter draft is next. The budget and the permissions are blocked, and one has a hard date.' },
      {
        say: 'Now a point about honesty. Under pressure, people drift into the passive voice to hide a delay.',
        board: {
          title: 'Honest delays',
          lines: [
            'HIDDEN: Some delays were encountered with the proof.',
            'HONEST: The printer sent the proof two days late.',
            'Say what happened, to what, and by how much',
            'Then what you are doing about it',
          ],
        },
      },
      { say: 'The honest version is not harsher. It is more useful. Luis can act on a proof that came two days late. He cannot act on some delays.' },
      { say: 'Format matters too. Send it as an email or a message in your team chat, such as Slack or Teams. Keep it short enough to read on a phone.' },
      { say: 'And keep every update. When review season comes, a folder of weekly updates is the best proof of what you did.' },
      {
        check: {
          ask: 'Which item belongs under BLOCKED?',
          replies: [
            'The flyer design is finished.',
            'I will finish the newsletter draft on Wednesday.',
            'The printer proof arrives Tuesday.',
            'I need finance to approve the budget; I asked Monday.',
          ],
          right: 3,
          why: 'Blocked is for what you cannot move without someone else. It names the person (finance), what you need, and when you asked.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the most useful to a manager?',
          replies: [
            'There have been some challenges with the venue.',
            'The venue has been slow to respond.',
            'The venue has not answered my two emails; I need photo permissions by Thursday.',
            'We are working through the venue situation.',
          ],
          right: 2,
          why: 'It says what happened (two emails, no answer), what you need and the deadline. The others describe a mood.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write Dana\'s update from her notes. Under blocked, give each blocker a request and a date, and say what happens if the date passes.' },
      {
        code: {
          kind: 'write',
          title: "Dana's Friday Update",
          prompt: 'Write the update with three labeled parts: Done, Next, Blocked. Use every fact in the notes. Under Blocked, say what you asked finance for and what happens if the photo permissions do not come by Thursday.',
          starter: 'Notes: flyer design finished; printer proof arrives Tuesday; budget approval from finance still waiting, I asked Monday; newsletter draft about 60% done; need photo permissions from the venue by Thursday, otherwise the newsletter ships Monday instead of Friday.',
          tests: [
            { name: 'a Done part', uses: '^\\s*Done\\b', flags: 'im' },
            { name: 'a Next part', uses: '^\\s*Next\\b', flags: 'im' },
            { name: 'a Blocked part', uses: '^\\s*Blocked\\b', flags: 'im' },
            { name: 'the flyer and the Tuesday proof', uses: 'flyer[\\s\\S]*Tuesday', flags: 'i' },
            { name: 'the budget blocker', uses: 'Blocked[\\s\\S]*budget', flags: 'i' },
            { name: 'the Thursday deadline under Blocked', uses: 'Blocked[\\s\\S]*Thursday', flags: 'i' },
            { name: 'the consequence: Monday instead of Friday', uses: 'Monday[\\s\\S]*Friday', flags: 'i' },
            { name: 'no hiding behind passive delays', lacks: '(delays?|issues?|challenges?)\\s+(were|was|have been|has been)\\s+(encountered|experienced)', flags: 'i' },
            { name: 'about the right length', words: [40, 120] },
          ],
          hints: [
            'Sort the notes: finished, coming up, and waiting on someone else.',
            'Start three lines with "Done:", "Next:" and "Blocked:". Put the flyer under Done and the newsletter draft under Next.',
            'Under Blocked, write two items: the budget (asked Monday) and the photo permissions (needed by Thursday, or the newsletter ships Monday, not Friday).',
          ],
          solution: 'Done: The flyer design is finished, and the printer proof arrives Tuesday.\nNext: I will finish the newsletter draft, which is about 60% done.\nBlocked: I need finance to approve the budget; I asked on Monday and have no answer yet. I also need the venue\'s photo permissions by Thursday. Without them, the newsletter ships Monday instead of Friday.',
          review: 'A strong update has three labeled parts. Done holds the finished flyer and the Tuesday proof. Next holds the newsletter draft at about 60%. Blocked holds the finance budget approval, asked on Monday, and the venue photo permissions needed by Thursday, with the consequence stated (newsletter ships Monday instead of Friday). It is short, specific and honest, with no passive hiding.',
          after: 'Luis can read that in thirty seconds and knows what to chase. That is a good week, even with two blockers.',
        },
      },
      {
        note: {
          prompt: 'Write your own Done, Next and Blocked for this week of your life (school, work or home).',
          example: 'Done: finished the lab report. Next: study for the Thursday quiz. Blocked: I need the professor to confirm the quiz covers chapter 6; I will email by tomorrow.',
        },
      },
      { say: 'Next lesson: instructions. The kind of writing a person follows with their hands full.' },
    ],
    recap: [
      'A status update answers two questions: is anything late, and do you need help?',
      'Use done, next and blocked, in the same order every week.',
      'A blocker needs a person, a request and a date.',
      'Report a delay plainly: what happened, how much, and what you are doing.',
    ],
    words: [
      { term: 'status update', means: 'A short regular report of what is finished, what is next and what is stuck.' },
      { term: 'blocker', means: 'Something you cannot get past without someone else: an approval, a file, a decision.' },
      { term: 'deliverable', means: 'A thing you owe someone: a flyer, a report, a draft.' },
      { term: 'escalate', means: 'To bring a problem to someone with more authority to solve it.' },
    ],
    homework: {
      deed: 'Write and send a done, next, blocked update about my own week',
      how: [
        '1. Choose someone who would like to know how your week went: a manager, a teammate, a study group, a mentor. If no one fits, write it to yourself.',
        '2. List what you finished, what you will do next week and what you are stuck on.',
        '3. Write three short parts: Done, Next, Blocked. Give each blocker a person, a request and a date.',
        '4. Cut any sentence that does not help the reader act.',
        '5. Send it, and keep a copy. A message sent or a saved file is your proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: 'eng101-11',
    title: 'Instructions Someone Can Follow',
    minutes: 13,
    goals: [
      'Write numbered steps with one action each',
      'Put warnings and conditions before the step they affect',
      'Know when instructions must point to a real expert',
    ],
    steps: [
      {
        say: 'Second case from work: writing instructions. A reader follows them with their hands busy and their attention split.',
        board: {
          title: 'Lesson 11: Instructions Someone Can Follow',
          lines: [
            'Case: Hana trains a new part-timer at her bakery counter',
            'Ben will close alone on Friday night',
            'Numbered steps, one action each',
            'The result: a sheet Ben can follow alone',
          ],
        },
      },
      { say: 'Hana runs a small bakery counter. On Friday, a new part-timer named Ben will close alone, so she is writing him the closing steps.' },
      { say: 'Ben will be standing, tired and a little nervous. He cannot reread a paragraph. He needs steps he can find his place in.' },
      {
        say: 'Five rules cover most good instructions.',
        board: {
          title: 'Five rules for instructions',
          lines: [
            '1. Number the steps',
            '2. One action per step; start with a verb',
            '3. Say what the reader will see',
            '4. Put the condition first: If X, do Y',
            '5. Put warnings BEFORE the step they affect',
          ],
        },
      },
      { say: 'Start every step with a verb, a command: press, count, lock. That is not rude in instructions. It is the clearest voice there is.' },
      { say: 'One action per step. If you wrote and, you probably wrote two steps. Press Report and print the total is two actions.' },
      { say: 'Say what Ben will see, so he knows it worked: the printer prints one page. If nothing happens, he knows to stop and ask.' },
      { say: 'Conditions go first. If the screen is frozen, hold the power button for five seconds. Not the other way around, where he has already done it.' },
      {
        say: 'Rule five, and it matters most: a warning goes before the step it protects.',
        board: {
          title: 'Warnings come first',
          lines: [
            'A reader acts as soon as they read the step',
            'WRONG: 4. Mop the aisle. 5. Put out the wet-floor sign.',
            'RIGHT: 4. Put out the wet-floor sign. 5. Mop the aisle.',
            'Put a clear Warning line before any risky step',
          ],
        },
      },
      { say: 'Some work is too risky for a sheet of paper. Electrical, gas, heights, strong chemicals: the sheet says call a trained person.' },
      { say: 'In the U.S., workplaces keep safety data sheets for hazardous chemicals. Your instructions should point to the sheet, not paraphrase it from memory.' },
      {
        say: 'The U.S. Plain Writing Act of 2010 requires federal agencies to write plainly for the public. Free guidelines: plainlanguage.gov.',
        board: {
          title: 'The real test',
          lines: [
            'Hand the steps to someone who has never done the task',
            'Say nothing. Watch.',
            'Where they stop, the steps are unclear',
            'Fix the steps, not the person',
          ],
        },
      },
      {
        check: {
          ask: 'Which step is written best?',
          replies: [
            'Count the cash in the drawer and write the total on the page.',
            'You should probably make sure the drawer is counted and the bag is sealed.',
            'The cash needs to be counted, and then the bag sealed and put away.',
            'Cash count, bag, safe.',
          ],
          right: 0,
          why: 'It starts with a verb, holds one action, and says what to write. The others bury the action, mix two or three steps, or leave out how.',
        },
      },
      {
        check: {
          ask: 'A step uses a very hot oven rack. Where does the warning go?',
          replies: [
            'In a note at the bottom of the page',
            'After the step, so it does not slow the reader',
            'Before the step, set apart so it cannot be missed',
            'Anywhere on the page, since people read all of it',
          ],
          right: 2,
          why: 'People act the moment they read a step. A warning that comes after has already come too late.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice. Hana\'s first draft is one long sentence. Turn it into numbered steps for Ben.' },
      {
        code: {
          kind: 'write',
          title: "Hana's Closing Steps",
          prompt: 'Rewrite as numbered steps, each one action beginning with a verb. Keep every fact: Report, Print Daily Total, count the cash, the bank bag, the safe, the alarm and the 60 seconds. Do not use the word should.',
          starter: 'At closing you should make sure to hit the Report button on the register and then print out the daily total, which you will need to count the cash drawer against, and once that is done the cash should go in the bank bag with the page and the bag goes in the safe, and then do not forget to set the alarm because you only have 60 seconds to get out and lock up before it calls the alarm company.',
          tests: [
            { name: 'at least six numbered steps', count: '^\\s*\\d+\\.', min: 6, flags: 'm' },
            { name: 'keeps the Report button', uses: 'Report' },
            { name: 'keeps Print Daily Total', uses: 'Print Daily Total', flags: 'i' },
            { name: 'keeps the bank bag and the safe', uses: 'bag[\\s\\S]*safe', flags: 'i' },
            { name: 'keeps the alarm and the 60 seconds', uses: 'alarm[\\s\\S]*60 seconds|60 seconds[\\s\\S]*alarm', flags: 'i' },
            { name: 'no should', lacks: '\\bshould\\b', flags: 'i' },
          ],
          hints: [
            'List the actions in order: report, print, count, bag, safe, alarm, leave.',
            'Number them, and start each with a verb: "1. Press Report on the register."',
            'Put the 60-second limit with the alarm step, since that is where Ben needs it.',
          ],
          solution: '1. Press Report on the register.\n2. Press Print Daily Total. The printer prints one page.\n3. Count the cash in the drawer and write the total on the page.\n4. Put the cash and the page in the bank bag.\n5. Lock the bag in the safe.\n6. Set the alarm. You have 60 seconds to leave and lock the door, or the alarm calls the alarm company.',
          review: 'A strong answer has at least six numbered steps, one action each, starting with a verb: press Report, press Print Daily Total, count the cash, bag it, lock the safe, set the alarm. It keeps the 60-second warning at the alarm step and never uses should. It says what Ben will see where it helps.',
          after: 'Ben can follow that half asleep. That is what instructions are for.',
        },
      },
      { say: 'One more. Here a warning has landed in the wrong place. Fix the order, and add a clear warning line.' },
      {
        code: {
          kind: 'write',
          title: 'Warning First',
          prompt: 'Rewrite so the wet-floor sign goes out before the mopping, and add a line that begins with Warning. Keep both numbered steps.',
          starter: '3. Mop the aisle from the back wall to the door.\n4. Put the yellow wet-floor sign at the end of the aisle.',
          tests: [
            { name: 'a line that begins with Warning or Caution', uses: '^\\s*(Warning|Caution)', flags: 'im' },
            { name: 'the sign comes before the mopping', uses: 'sign[\\s\\S]*mop', flags: 'i' },
            { name: 'keeps the back wall to the door', uses: 'back wall[\\s\\S]*door', flags: 'i' },
            { name: 'keeps the yellow sign', uses: 'yellow', flags: 'i' },
            { name: 'two numbered steps', count: '^\\s*\\d+\\.', min: 2, flags: 'm' },
          ],
          hints: [
            'The reader acts the moment they read a step. What must happen before mopping?',
            'Swap the steps, so step 3 puts out the sign and step 4 mops.',
            'Add a line above them: "Warning: wet floors cause falls. Put the sign out before you mop."',
          ],
          solution: 'Warning: wet floors cause falls. Put the sign out before you mop.\n3. Put the yellow wet-floor sign at the end of the aisle.\n4. Mop the aisle from the back wall to the door.',
          review: 'A strong answer puts a clear Warning line first, then swaps the steps so the yellow wet-floor sign goes out before the mopping. It keeps both numbered steps and the back-wall-to-door direction.',
          after: 'Nobody slips now. The facts did not change, only the order.',
        },
      },
      {
        note: {
          prompt: 'List the five rules for instructions in your own words, and mark the one you most often break.',
          example: 'Number the steps; one action each, verb first; say what they will see; conditions first; warnings first. I often put two actions in one step.',
        },
      },
      { say: 'Next: meeting notes. The most common writing job in an office, and the one most often done badly.' },
    ],
    recap: [
      'Number the steps. One action each, starting with a verb.',
      'Say what the reader will see, and put conditions before actions.',
      'Warnings go before the risky step, set apart so they cannot be missed.',
      'Risky work needs a trained person. Point to the safety data sheet, do not copy it from memory.',
    ],
    words: [
      { term: 'procedure', means: 'A set of steps for doing a task the same way every time.' },
      { term: 'imperative', means: 'The command form of a verb: press, count, lock.' },
      { term: 'warning', means: 'A line telling the reader what could go wrong, placed before the step it affects.' },
      { term: 'safety data sheet', means: 'A document that tells how to handle a hazardous chemical safely. In the U.S., workplaces must keep them.' },
      { term: 'plain language', means: 'Writing a reader can understand the first time they read it.' },
    ],
    homework: {
      deed: 'Write numbered steps for a simple routine, and watch someone use them',
      how: [
        '1. Choose a simple, safe routine you know well: restarting the Wi-Fi router, submitting a form online, setting up a shared printer.',
        '2. Write it as numbered steps: one action each, verb first, a warning before any risky step.',
        '3. Hand it to someone who has never done it. Do not explain anything.',
        '4. Watch where they hesitate. Do not help unless they ask.',
        '5. Rewrite every step where they stopped, and keep both versions as your proof.',
      ].join('\n'),
      link: 'https://www.plainlanguage.gov/',
    },
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: 'eng101-12',
    title: 'Meeting Notes and Action Items',
    minutes: 12,
    goals: [
      'Turn a messy meeting into a clear record of what was decided',
      'Write action items with an owner and a date',
      'Send notes within a day and keep them honest',
    ],
    steps: [
      {
        say: 'Third case from work: the notes after a meeting. Almost every job has them, and a good set saves everyone an hour.',
        board: {
          title: 'Lesson 12: Meeting Notes and Action Items',
          lines: [
            'Case: Marisol, a volunteer coordinator at a nonprofit',
            'Five people, a spring fundraiser, one hour',
            'Notes record decisions and who does what',
            'The result: a recap sent the next day',
          ],
        },
      },
      { say: 'Marisol coordinates volunteers at a community nonprofit. After the Tuesday meeting about the spring fundraiser, she is the one who writes it up.' },
      { say: 'Her first instinct is to write down everything said. Resist it. Notes are not a transcript. Nobody will read an hour of talk.' },
      {
        say: 'Good notes keep three things, and drop most of the rest.',
        board: {
          title: 'Three parts of good notes',
          lines: [
            'DECISIONS: what the group agreed',
            'ACTION ITEMS: who does what, by when',
            'OPEN QUESTIONS: what is still undecided',
            'Skip the discussion that led nowhere',
          ],
        },
      },
      { say: 'Decisions are short and plain: we will hold the fundraiser on April 12. Add how it was decided only if that matters, such as a vote.' },
      { say: 'An action item has three parts: an owner, a verb and a date. Someone will look into it means no one will.' },
      {
        say: 'Compare these two.',
        board: {
          title: 'Action items',
          lines: [
            'WEAK: We need to book the hall.',
            'WEAK: Someone should contact the bakery.',
            'STRONG: Maria: book the hall by Friday.',
            'STRONG: Sam: ask the bakery about cookies by Friday.',
          ],
        },
      },
      { say: 'If a meeting ends without a date on an item, ask. If you cannot ask, write a proposed date and mark it proposed, so people can correct it.' },
      { say: 'Send the notes within a day, while memory is fresh, to everyone invited, including people who missed it. Ask for corrections by a date.' },
      { say: 'Use what your team already uses: a shared Google Doc, an email, or a task board such as Trello. Name the meeting and the date in the subject line.' },
      {
        say: 'Last, the ethics. Notes become the official memory of what happened, so they carry responsibility.',
        board: {
          title: 'Honest notes',
          lines: [
            'Record what was said and decided, fairly',
            'Never change a decision to favor yourself',
            'Leave out gossip and private matters',
            'Ask before recording audio; rules vary by state',
          ],
        },
      },
      { say: 'Recording audio is a real issue. Laws about recording conversations vary by state, and many workplaces have their own rules, so ask everyone first.' },
      {
        check: {
          ask: 'Which is a complete action item?',
          replies: [
            'The flyers need to get designed.',
            'Priya will probably do the flyers at some point.',
            'Flyers: ongoing.',
            'Priya: send the flyer draft to the group on Tuesday.',
          ],
          right: 3,
          why: 'It has an owner (Priya), a verb (send), a thing (the flyer draft) and a date (Tuesday). Anyone can check whether it happened.',
        },
      },
      {
        check: {
          ask: 'In the meeting, two people argued for twenty minutes before agreeing on April 12. What goes in the notes?',
          replies: [
            'A full account of the argument, to be fair to both',
            'The decision: hold the fundraiser on April 12, with the vote if there was one',
            'Nothing, since they already know',
            'Only the name of the person who won',
          ],
          right: 1,
          why: 'The reader needs the outcome, not the argument. Keep the record short, fair and about what was decided.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Here are Marisol\'s raw jottings. Sam\'s item has no date, so propose one and mark it proposed. Tom\'s needs one too.' },
      {
        code: {
          kind: 'write',
          title: "Marisol's Recap",
          prompt: 'Write the recap with a Decisions part and an Action items part. Decision: fundraiser on Saturday, April 12, at the library hall (vote 4 to 1). Actions: Maria books the hall by Friday; Sam asks the bakery about cookies; Priya sends the flyer draft Tuesday; Tom checks last year\'s budget. Give Sam and Tom a proposed date.',
          starter: 'Talked about the spring fundraiser. Decided to hold it Saturday, April 12, at the library hall (vote 4 to 1). Maria will book the hall by Friday. Sam to ask the bakery about donating cookies, no date. Priya will send the flyer draft to the group Tuesday. Tom to check last year\'s budget numbers, no date.',
          tests: [
            { name: 'a Decisions part', uses: '^\\s*Decisions?\\b', flags: 'im' },
            { name: 'an Action items part', uses: '^\\s*Action items?\\b', flags: 'im' },
            { name: 'the decision: April 12 at the library hall', uses: 'April 12[\\s\\S]*library hall|library hall[\\s\\S]*April 12', flags: 'i' },
            { name: 'Maria books the hall by Friday', uses: 'Maria[^.\\n]*Friday', flags: 'i' },
            { name: 'Priya sends the flyer draft Tuesday', uses: 'Priya[^.\\n]*Tuesday', flags: 'i' },
            { name: 'Sam has a proposed date', uses: 'Sam[^.\\n]*((Mon|Tues|Wednes|Thurs|Fri)day|April \\d+)[^.\\n]*proposed|Sam[^.\\n]*proposed[^.\\n]*((Mon|Tues|Wednes|Thurs|Fri)day|April \\d+)', flags: 'i' },
            { name: 'Tom has a proposed date', uses: 'Tom[^.\\n]*((Mon|Tues|Wednes|Thurs|Fri)day|April \\d+)[^.\\n]*proposed|Tom[^.\\n]*proposed[^.\\n]*((Mon|Tues|Wednes|Thurs|Fri)day|April \\d+)', flags: 'i' },
            { name: 'about the right length', words: [50, 130] },
          ],
          hints: [
            'Two headings: Decisions, then Action items. The discussion itself does not go in.',
            'Write each action as owner, colon, verb, date: "Maria: book the hall by Friday."',
            'Sam and Tom have no date. Choose one and mark it: "Sam: ask the bakery about cookies by Friday (proposed)."',
          ],
          solution: 'Decisions\nWe will hold the spring fundraiser on Saturday, April 12, at the library hall. The vote was 4 to 1.\n\nAction items\n- Maria: book the hall by Friday.\n- Sam: ask the bakery about donating cookies by Friday (proposed date).\n- Priya: send the flyer draft to the group on Tuesday.\n- Tom: check last year\'s budget numbers by Monday (proposed date).',
          review: 'A strong recap has two headings. Under Decisions: the April 12 library hall fundraiser and the 4 to 1 vote. Under Action items: Maria and the hall by Friday, Sam and the bakery with a proposed date, Priya and the flyer draft Tuesday, Tom and last year\'s budget with a proposed date. Each action has an owner, a verb and a date, and proposed dates are marked as proposed.',
          after: 'Everyone in that meeting can see exactly what they owe. And a missing date has been caught, not left to chance.',
        },
      },
      {
        note: {
          prompt: 'Think of a meeting or group project you were in. Write one action item from it in the owner, verb, date form.',
          example: 'Jordan: email the TA about the project rubric by Wednesday.',
        },
      },
      { say: 'Next lesson: the hardest messages. Saying no, and complaining well.' },
    ],
    recap: [
      'Notes are not a transcript. Keep decisions, action items and open questions.',
      'An action item has an owner, a verb and a date.',
      'Send notes within a day to everyone, and ask for corrections.',
      'Keep notes fair and private matters out. Ask before recording audio.',
    ],
    words: [
      { term: 'minutes', means: 'The formal written record of a meeting.' },
      { term: 'action item', means: 'A task from a meeting, with an owner and a date.' },
      { term: 'owner', means: 'The one person responsible for an action item.' },
      { term: 'decision', means: 'Something the group agreed to do.' },
      { term: 'recap', means: 'A short written summary sent after a meeting.' },
    ],
    homework: {
      deed: 'Write and send a recap with decisions and dated action items',
      how: [
        '1. Pick a real conversation or meeting from this week: a study group, a club, a team, a family plan. Use real notes or your memory.',
        '2. Write two headings: Decisions and Action items.',
        '3. List what was decided in one line each.',
        '4. Write each action as owner, verb, date. If a date is missing, propose one and mark it proposed.',
        '5. Send it to everyone who was there, and ask for corrections by a date. Keep the message as your proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    id: 'eng101-13',
    title: 'Bad News and Complaints',
    minutes: 13,
    goals: [
      'Deliver a no or bad news plainly and kindly',
      'Write a complaint that gets fixed, with facts and a clear request',
      'Keep both honest: no passive hiding, no exaggeration',
    ],
    steps: [
      {
        say: 'Fourth case: the hardest messages. First you will say no to a customer. Then you will be the customer with a complaint.',
        board: {
          title: 'Lesson 13: Bad News and Complaints',
          lines: [
            'Case 1: you work at an online shop and must deny a refund',
            'Case 2: you are the customer with a broken blender',
            'Both need the answer first, and the facts',
            'The result: a message that settles things',
          ],
        },
      },
      { say: 'People read bad news very closely. They are not looking for style. They are looking for one thing: what is the answer?' },
      { say: 'The worst move is to circle. Three sentences of cushioning, then the no. Readers feel the dread build and trust you less.' },
      {
        say: 'A four-part order works well for bad news.',
        board: {
          title: 'Delivering bad news',
          lines: [
            '1. The decision, in the first sentence',
            '2. The real reason, in plain words',
            '3. What you CAN do, if anything',
            '4. The next step, with a date or a way to reach you',
          ],
        },
      },
      { say: 'Skip stock phrases: unfortunately, per our policy, we regret to inform you. They sound like a wall. Say it as a person would.' },
      { say: 'Be honest about who decided. Your refund was denied hides the person who denied it. We cannot refund it, because the window is 30 days is clear.' },
      { say: 'And promise only what you can deliver. If you offer store credit, make sure you can really give it. A broken offer is worse than a no.' },
      {
        say: 'Now the other side: you are the customer. Complaints work when they are easy to act on.',
        board: {
          title: 'Writing a complaint',
          lines: [
            'The request first: replace or refund, please',
            'Facts: order number, dates, amount, what happened',
            'Evidence: a photo or screenshot, attached',
            'A fair deadline for a reply',
          ],
        },
      },
      { say: 'Anger gets filed. Facts get fixed. Name the problem, never the person, and leave out words like worst and ripoff. They make you easier to ignore.' },
      { say: 'Use the company\'s contact form or email, so there is a written record. Keep your order number, receipt and photos.' },
      { say: 'If they never answer, the next step depends on the purchase and your state. Try your card issuer, your attorney general, or consumer.ftc.gov.' },
      {
        say: 'Both messages share the same ethics.',
        board: {
          title: 'Honest either way',
          lines: [
            'State only what happened, accurately',
            'Do not exaggerate, and never threaten',
            'Name the problem, not a person',
            'Keep copies of what you send',
          ],
        },
      },
      {
        check: {
          ask: 'You must refuse a refund. Which first sentence is best?',
          replies: [
            'We cannot refund the jacket, because you bought it 45 days ago and our window is 30.',
            'Unfortunately, per our policy, we regret to inform you of a situation.',
            'Thank you so much for being a valued customer of ours.',
            'Your request has been reviewed.',
          ],
          right: 0,
          why: 'It gives the decision and the reason at once, in plain words. The others delay the news or hide it.',
        },
      },
      {
        check: {
          ask: 'Which opening makes a complaint easiest to act on?',
          replies: [
            'This is the worst service I have ever had.',
            'I am furious about what happened to my order.',
            'I have some concerns about my recent purchase.',
            'Please replace or refund the blender from order #48213.',
          ],
          right: 3,
          why: 'It states the request and the order number. Anger and vague concerns give the reader nothing to do.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice both. First, you work at the shop. A customer wants to return a jacket after 45 days, and the window is 30. You can offer store credit.' },
      {
        code: {
          kind: 'write',
          title: 'Say No Kindly',
          prompt: 'Write the reply. First sentence: the decision and why. Then offer store credit for the full price, and say how to get it: reply with the order number. Do not use unfortunately or per our policy. Keep it plain.',
          starter: 'Unfortunately, per our policy, we regret to inform you that a refund cannot be processed at this time. Your return request was reviewed. The jacket was bought 45 days ago.',
          tests: [
            { name: 'the first sentence gives the decision', uses: '^[^.!?]*(cannot|can.t|can not|will not|won.t|unable|not able)[^.!?]*refund', flags: 'i' },
            { name: 'states the reason: 45 days and a 30-day window', uses: '45 days[\\s\\S]*30|30[\\s\\S]*45 days', flags: 'i' },
            { name: 'offers store credit', uses: 'store credit', flags: 'i' },
            { name: 'says how to get it: the order number', uses: 'order number', flags: 'i' },
            { name: 'no stock phrases', lacks: 'unfortunately|per our policy|regret to inform', flags: 'i' },
            { name: 'at least three sentences', sentences: [3, null] },
            { name: 'about the right length', words: [35, 100] },
          ],
          hints: [
            'First sentence: decision plus reason. We cannot refund the jacket, because...',
            'Then what you can do: "We can offer store credit for the full price instead."',
            'Then the next step: "Reply with your order number and I will set it up today." A kind closing line is fine.',
          ],
          solution: 'We cannot refund your jacket, because you bought it 45 days ago and our refund window is 30 days. We can offer you store credit for the full price instead. To use it, reply with your order number and I will set it up today. I am sorry this is not the answer you wanted.',
          review: 'A strong answer opens with the decision and its reason (cannot refund, bought 45 days ago, window is 30), offers store credit for the full price, and tells the customer exactly what to do next (reply with the order number). It avoids unfortunately and per our policy, and is plain and kind without cushioning.',
          after: 'The customer knows the answer, the reason and the next step by the end of the first line and a half.',
        },
      },
      { say: 'Now you are the customer. Your blender arrived with a cracked jar. Here are the facts. Write the complaint.' },
      {
        code: {
          kind: 'write',
          title: 'A Complaint That Gets Fixed',
          prompt: 'Facts: order #48213; you paid $59.99 on May 3; the blender arrived May 10 with a cracked jar; a photo is attached; you want a replacement or a refund, with an answer by May 24. Open with the request, give the facts, and stay calm.',
          starter: 'This is the worst service ever. I am furious that my blender showed up broken and nobody at this company cares about customers.',
          tests: [
            { name: 'the first sentence is the request', uses: '^[^.!?]*(replac|refund)', flags: 'i' },
            { name: 'the order number', uses: '48213' },
            { name: 'the price', uses: '59\\.99' },
            { name: 'what happened: a cracked jar', uses: 'cracked', flags: 'i' },
            { name: 'the photo', uses: 'photo', flags: 'i' },
            { name: 'the deadline: May 24', uses: 'May 24' },
            { name: 'no insults or anger words', lacks: 'furious|worst|ripoff|rip-off|outrage|never again|nobody', flags: 'i' },
            { name: 'at least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with what you want: "Please replace or refund the blender from order #48213."',
            'Then the facts in order: the date and amount you paid, the day it arrived, the crack.',
            'Mention the attached photo, and give the deadline: "Please reply by May 24."',
          ],
          solution: 'Please replace or refund the blender from order #48213. I paid $59.99 on May 3, and it arrived on May 10 with a cracked jar. I have attached a photo of the damage. Please tell me which you can do by May 24.',
          review: 'A strong complaint opens with the request (replace or refund), gives the order number, price, dates and the cracked jar, mentions the attached photo and sets the May 24 deadline. It is calm and specific, with no anger words, insults or exaggeration.',
          after: 'That message is easy to act on, and it is on record. Calm and specific gets results.',
        },
      },
      {
        note: {
          prompt: 'Think of a time you had to give or get bad news. How would the four-part order have changed it?',
          example: 'A landlord told me my deposit was staying put after three paragraphs of excuses. Decision first would have saved us both a week.',
        },
      },
      { say: 'That closes unit three. You can now write the messages that fill a working week. In unit four you build something of your own, and keep it.' },
    ],
    recap: [
      'Give bad news in the first sentence, then the reason, then what you can do, then the next step.',
      'Skip stock phrases. Be honest about who decided and why.',
      'A good complaint has the request first, the facts, the evidence and a fair deadline.',
      'Keep it calm and accurate: no exaggeration, no threats, no naming people as the problem.',
    ],
    words: [
      { term: 'decision first', means: 'Starting a message with the answer, especially when it is bad news.' },
      { term: 'cushioning', means: 'Padding before bad news, such as a string of thanks or apologies, that only delays the answer.' },
      { term: 'complaint', means: 'A written statement of a problem, with the facts and what you want done.' },
      { term: 'evidence', means: 'A photo, receipt, screenshot or order number that backs up what you say.' },
      { term: 'written record', means: 'Messages you send and keep, so there is proof of what was said and when.' },
    ],
    homework: {
      deed: 'Write a real complaint, request or refusal using the lesson, and send it',
      how: [
        '1. Pick a real thing: a bill that looks wrong, a damaged item, a late delivery, or a request you need to decline.',
        '2. Gather the facts: dates, amounts, order or account numbers, photos. Never put a full card number, a password or your Social Security number in a message.',
        '3. Write the request or decision in the first sentence.',
        '4. Give the facts in order, calmly, then a fair deadline or next step.',
        '5. Cut anything angry or vague. Send it by email or the company\'s form, and keep a copy.',
      ].join('\n'),
      link: 'https://consumer.ftc.gov/',
    },
  },
  // ───────────────────────────── 14 ─────────────────────────────
  {
    id: 'eng101-14',
    title: 'Project: Plan Your One-Page Guide',
    minutes: 12,
    goals: [
      'Choose a safe topic you really know and a real reader to write for',
      'Write a promise sentence your reader can check',
      'Outline the guide in three to six steps',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you will build one thing and keep it: a one-page guide that teaches a real person something you know.',
        board: {
          title: 'Unit 4 · Lesson 14: Plan Your Guide',
          lines: [
            'The project: a one-page guide for a real reader',
            'Lesson 14: plan it',
            'Lesson 15: draft it',
            'Lesson 16: test it and improve it',
            'Lesson 17: finish it and show it',
          ],
        },
      },
      { say: 'Why this project? It uses all you have learned: the point first, concrete words, clear steps. And it is a real writing sample you can show.' },
      { say: 'Schools and employers both ask for writing samples. Most people have none. After this unit, you will.' },
      {
        say: 'Step one is the plan. Three decisions: a topic, a reader and a promise.',
        board: {
          title: 'Three decisions',
          lines: [
            'TOPIC: something you can really do and explain',
            'READER: a real person, by name',
            'PROMISE: what they can do after reading',
            'Then a rough outline of three to six steps',
          ],
        },
      },
      { say: 'Pick a topic you truly know, one you can teach in five to eight steps. Cooking something, registering for classes, setting up a study schedule.' },
      {
        say: 'Here are good topics and topics to avoid. Be strict about the second list.',
        board: {
          title: 'Choosing a topic',
          lines: [
            'GOOD: register for classes at your school',
            'GOOD: cook a simple dish; set up a study plan',
            'AVOID: anything risky: electrical, gas lines, chemicals, heights',
            'AVOID: medical or legal advice; things you only half know',
          ],
        },
      },
      { say: 'Then choose a reader by name. Beginners is vague, and you learned in lesson seven what vague costs. My cousin Leo, who has never done it, is concrete.' },
      { say: 'Your reader is also your tester. In lesson sixteen, you will watch them use the guide. So pick someone who will actually do it.' },
      { say: 'Now the promise: one sentence that begins, after reading this guide, my reader can. It must be small and checkable.' },
      { say: 'Cook a pot of rice is checkable. Become a better cook is not. You will know if Leo succeeded, and that is the point.' },
      {
        say: 'Last, a rough outline: three to six main stages in order, a few words each. Steps may grow later. Do not write the guide yet.',
        board: {
          title: 'The plan page',
          lines: [
            'Reader: Leo, my cousin, who has never cooked rice',
            'Promise: After reading, my reader can cook a pot of rice',
            'Outline: 1. Measure. 2. Boil. 3. Simmer. 4. Rest.',
            'Test: Leo follows it while I watch silently',
          ],
        },
      },
      {
        check: {
          ask: 'Which promise is the best for a one-page guide?',
          replies: [
            'After reading, my reader can book a study room in five minutes.',
            'My reader will understand cooking better.',
            'My reader will feel more confident at school.',
            'After reading, my reader will know about the library.',
          ],
          right: 0,
          why: 'It is small, concrete and checkable: you can time someone booking a room. The others cannot be tested.',
        },
      },
      {
        check: {
          ask: 'Which topic is a good fit for this project?',
          replies: [
            'How to rewire a light switch',
            'How to treat a sprained ankle',
            'How to win at the stock market',
            'How to set up a weekly study schedule in a free calendar',
          ],
          right: 3,
          why: 'It is safe, you can really know it, and a reader can try it. The others are risky or call for a licensed professional.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write a plan page. Use the topic you have in mind. If you do not have one yet, borrow the rice example for practice.' },
      {
        code: {
          kind: 'write',
          title: 'Your Plan Page',
          prompt: 'Fill in the plan: a named reader, a promise that starts with the words shown, at least three outline steps, and how you will test it. Be concrete.',
          starter: 'Reader: \nPromise: After reading this guide, my reader can \nOutline:\n1. \n2. \n3. \nHow I will test it: ',
          tests: [
            { name: 'a named reader', uses: '^Reader:[ \\t]*\\S', flags: 'm' },
            { name: 'a promise that finishes the sentence', uses: 'After reading this guide, my reader can[ \\t]+\\w+' },
            { name: 'at least three outline steps', count: '^[ \\t]*\\d\\.[ \\t]*\\S', min: 3, flags: 'm' },
            { name: 'a plan for the test', uses: 'test it:[ \\t]*\\S', flags: 'i' },
            { name: 'about the right length', words: [30, 140] },
          ],
          hints: [
            'Reader: a real person and what they cannot do yet, like "my cousin Leo, who has never cooked rice".',
            'Finish the promise with a verb you can check: "…can cook a pot of rice without help."',
            'Number three steps in order, in a few words each, and say how you will watch someone try it.',
          ],
          solution: 'Reader: My cousin Leo, who has never cooked rice.\nPromise: After reading this guide, my reader can cook a pot of rice without help.\nOutline:\n1. Measure the rice and the water.\n2. Boil, then simmer with the lid on.\n3. Rest the pot, then fluff the rice.\nHow I will test it: Leo follows the guide on his own while I watch and say nothing.',
          review: 'A strong plan names a real reader and what they cannot do yet, makes a small checkable promise that finishes the sentence with a verb, outlines at least three steps in order, and says how the guide will be tested on a real person. It is specific and safe.',
          after: 'That is your map. Everything you write next has to serve that promise.',
        },
      },
      {
        note: {
          prompt: 'List three topics you could teach, safely. Circle the one you know best, and write the name of a real reader.',
          example: 'Register for classes; set up a study schedule; cook rice. Reader: my cousin Leo.',
        },
      },
      { say: 'Next: you draft the guide. Write it fast and rough, and trust the passes you learned to fix it.' },
    ],
    recap: [
      'Pick a safe topic you really know, and a real reader by name.',
      'Write a small, checkable promise: after reading, my reader can do one thing.',
      'Outline three to six steps in order before writing the guide.',
      'Decide now how you will test it on a real person.',
    ],
    words: [
      { term: 'writing sample', means: 'A piece of your writing you can show to a school or employer.' },
      { term: 'audience', means: 'The real people you are writing for.' },
      { term: 'promise', means: 'One sentence saying what the reader will be able to do after reading.' },
      { term: 'outline', means: 'A rough list of the main parts, in order, written before the draft.' },
    ],
    homework: {
      deed: 'Project step 1: choose my topic and reader, and write the plan page',
      how: [
        '1. Brainstorm three things you can do well and safely explain. Avoid anything risky or anything that needs a licensed professional.',
        '2. Choose one. Choose a real person who has never done it and will test your guide. Only ask them to try it if the task is safe for them, and stay in the room while they do.',
        '3. Write a plan page: Reader, Promise, Outline (three to six steps), How I will test it.',
        '4. Check the promise: could you tell, by watching, whether it came true?',
        '5. Save the page in a folder for your project. It is your proof for today.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    id: 'eng101-15',
    title: 'Project: Draft the Guide',
    minutes: 13,
    goals: [
      'Write a fast, honest first draft of the whole guide',
      'Lay out a one-page guide in its usual parts',
      'Write steps with the rules from lesson 11',
    ],
    steps: [
      {
        say: 'You have a plan. Today you write the draft of the whole guide. The rule for a first draft: write fast, and do not fix as you go.',
        board: {
          title: 'Lesson 15: Draft the Guide',
          lines: [
            'Write fast; do not edit as you go',
            'A blank page cannot be revised',
            'The passes from lesson 6 come after',
            'Today: the layout and the steps',
          ],
        },
      },
      { say: 'Why fast? A blank page cannot be revised. A rough page can. Quality comes from the passes in lesson six, not from the first try.' },
      { say: 'Set a timer for twenty-five minutes. Write the steps the way you would tell a friend, then clean them into the layout.' },
      {
        say: 'A one-page guide has a familiar shape. People trust a shape they recognize.',
        board: {
          title: 'The shape of a one-page guide',
          lines: [
            'Title: How to ___ (says what the reader can do)',
            'One line: the promise',
            'You need: everything to gather first',
            'Steps: numbered, one action each',
            'If something goes wrong: the usual mistake and the fix',
          ],
        },
      },
      { say: 'The title and the promise come first. That is lesson one: the point first, so the reader knows within five seconds whether this is for them.' },
      { say: 'The you-need list matters more than people think. Nothing is worse than discovering at step four that you need a tool you do not own.' },
      { say: 'The steps follow lesson eleven: numbered, one action each, a verb first, what the reader will see, conditions first, warnings first.' },
      { say: 'The last part, if something goes wrong, is where your real experience shows. Name the mistake that beginners always make, and how to fix it.' },
      {
        say: 'Three habits keep the draft honest.',
        board: {
          title: 'Keep the draft honest',
          lines: [
            'Use real numbers, times and amounts (lesson 7)',
            'Write only what you know is true',
            'Not sure? Look it up, or say check the package',
            'Leave out anything risky',
          ],
        },
      },
      { say: 'If you are not sure of a fact, find out. Do not guess in a guide. A reader will trust your numbers, so make them right.' },
      {
        say: 'For practice we will draft a guide you have not planned: cooking white rice on a stove. Here are the facts.',
        board: {
          title: 'The facts for the sample',
          lines: [
            '1 cup white long-grain rice, 2 cups water, a pot with a lid',
            'Bring to a boil on high, then turn to low and cover',
            'Cook 15 minutes without lifting the lid',
            'Off the heat, rest 5 minutes, covered; fluff with a fork',
            'Steam burns: lift the lid away from your face',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in a guide\'s "You need" list?',
          replies: [
            'Why rice is the most popular grain',
            'A story about the first time you cooked it',
            'Your opinion of other brands',
            'A pot with a tight lid',
          ],
          right: 3,
          why: 'The list is for things the reader must gather before starting. Background and stories belong elsewhere or nowhere.',
        },
      },
      {
        check: {
          ask: 'You cannot remember how long a step takes. What do you do in a guide?',
          replies: [
            'Guess a number that sounds right',
            'Write a few minutes',
            'Test it yourself or look it up, then write the real time',
            'Leave the step out',
          ],
          right: 2,
          why: 'A guide earns trust by being right. Check the number before you write it, or tell the reader where to confirm it.',
        },
      },
      { pause: PAUSE },
      { say: 'First the top of the guide: the title, the promise and the list.' },
      {
        code: {
          kind: 'write',
          title: 'The Top of the Guide',
          prompt: 'Write the top of the rice guide: a title that begins How to, one sentence promising what the reader can do, and a You need list of at least three items using the facts. Use dashes for the list.',
          starter: 'Rice guide\n\nRice is a grain that many people eat.',
          tests: [
            { name: 'a title that begins How to', uses: '^\\s*How to', flags: 'im' },
            { name: 'a promise: you can', uses: '\\byou can\\b', flags: 'i' },
            { name: 'a You need part', uses: 'You need', flags: 'i' },
            { name: 'at least three listed items', count: '^\\s*[-*•]', min: 3, flags: 'm' },
            { name: 'names the rice, the cups and the lid', uses: 'rice[\\s\\S]*cup[\\s\\S]*lid|cup[\\s\\S]*rice[\\s\\S]*lid', flags: 'i' },
            { name: 'about the right length', words: [20, 70] },
          ],
          hints: [
            'Title first, in the form How to Cook Rice on the Stove.',
            'Then one sentence, with a time: "In about 25 minutes, you can cook a pot of fluffy white rice."',
            'Then "You need:" and three dash lines: the rice, the water, a pot with a lid.',
          ],
          solution: 'How to Cook Rice on the Stove\n\nIn about 25 minutes, you can cook a pot of fluffy white rice.\n\nYou need:\n- 1 cup white long-grain rice\n- 2 cups water\n- A pot with a tight lid\n- A timer',
          review: 'A strong top has a title that begins How to and says the outcome, a one-sentence promise using you can, and a You need list of at least three dash items that includes the rice, the cups of water and the pot with a lid. It is short and concrete, and invents nothing beyond the facts.',
          after: 'A reader knows what they will get, and what to gather, in five seconds.',
        },
      },
      { say: 'Now the body: the numbered steps, a warning where it belongs, and the if-something-goes-wrong line.' },
      {
        code: {
          kind: 'write',
          title: 'The Steps and the Fix',
          prompt: 'Write five to eight numbered steps from the facts. Put a Warning line before the step where the lid comes off. End with a line that begins If something goes wrong: if the rice is still crunchy, add 1/4 cup of water and cook, covered, on low for 5 more minutes. Do not use should.',
          starter: '1. Cook the rice.',
          tests: [
            { name: 'five to eight numbered steps', count: '^\\s*\\d+\\.', min: 5, max: 8, flags: 'm' },
            { name: 'brings it to a boil', uses: 'boil', flags: 'i' },
            { name: 'turns it to low', uses: '\\blow\\b', flags: 'i' },
            { name: 'cooks 15 minutes', uses: '15 minutes' },
            { name: 'rests 5 minutes', uses: '5 minutes' },
            { name: 'a Warning before the fluffing', uses: 'Warning[\\s\\S]*fork', flags: 'i' },
            { name: 'an If something goes wrong line about crunchy rice', uses: '^\\s*If something goes wrong[\\s\\S]*crunchy', flags: 'im' },
            { name: 'no should', lacks: '\\bshould\\b', flags: 'i' },
            { name: 'about the right length', words: [60, 170] },
          ],
          hints: [
            'One action per step, starting with a verb: put, heat, turn, cook, turn off, fluff.',
            'The warning belongs just before the step that lifts the lid: "Warning: steam burns. Lift the lid away from your face."',
            'End with: If something goes wrong: if the rice is still crunchy, add 1/4 cup of water and cook, covered, on low for 5 more minutes.',
          ],
          solution: '1. Put 1 cup of rice and 2 cups of water in the pot.\n2. Heat on high until the water boils.\n3. Turn the heat to low and cover the pot with the lid.\n4. Cook for 15 minutes. Do not lift the lid.\n5. Turn off the heat. Let the pot sit, covered, for 5 minutes.\nWarning: steam burns. Lift the lid away from your face.\n6. Fluff the rice with a fork.\n\nIf something goes wrong: if the rice is still crunchy, add 1/4 cup of water and cook, covered, on low for 5 more minutes.',
          review: 'A strong answer has five to eight numbered steps in order (measure, boil, low and cover, 15 minutes, rest 5 minutes, fluff with a fork), each one action starting with a verb. A Warning about steam comes before the step that lifts the lid. It ends with an If something goes wrong line giving the crunchy-rice fix. It never uses should.',
          after: 'That is a complete draft: title, promise, list, steps, a warning and a fix. Yours will have the same bones.',
        },
      },
      {
        note: {
          prompt: 'What is the single mistake a beginner most often makes at your topic? Write it, and how to fix it.',
          example: 'Beginners lift the lid to check, and the steam escapes. Fix: set a timer and trust it.',
        },
      },
      { say: 'Next lesson is the one that turns a draft into a guide: you will watch a real person use it.' },
    ],
    recap: [
      'Write the first draft fast. Quality comes from the passes afterward.',
      'A one-page guide has a title, a promise, a You need list, steps and a fix.',
      'Use real numbers, write only what you know, and leave out anything risky.',
      'Follow the instruction rules: one action, a verb first, a warning before the risky step.',
    ],
    words: [
      { term: 'first draft', means: 'A rough first version written quickly, to be improved later.' },
      { term: 'layout', means: 'The usual order of parts in a document, so readers know where to look.' },
      { term: 'You need list', means: 'Everything a reader must gather before starting.' },
      { term: 'troubleshooting', means: 'Telling the reader what to do when something goes wrong.' },
    ],
    homework: {
      deed: 'Project step 2: write the full first draft of my one-page guide',
      how: [
        '1. Open your plan page. Set a timer for 25 minutes.',
        '2. Write the title (How to…), the one-line promise and the You need list.',
        '3. Write the numbered steps: one action each, verb first, with real times and amounts. Put a Warning before any risky step.',
        '4. Add If something goes wrong with the most common beginner mistake and its fix.',
        '5. Do not edit while you write. Stop at the timer, and save the draft. Check that it fits on one page.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    id: 'eng101-16',
    title: 'Project: Test and Improve the Guide',
    minutes: 13,
    goals: [
      'Watch a real person use your guide without helping',
      'Turn what you see into specific fixes',
      'Cut and polish with the passes you already know',
    ],
    steps: [
      {
        say: 'Your draft exists. Today is the step most people skip, and the one that makes the guide good: watching a real person use it.',
        board: {
          title: 'Lesson 16: Test and Improve',
          lines: [
            'You cannot see the gaps in your own guide',
            'Watch your reader use it, silently',
            'Turn what you see into fixes',
            'Then cut, proofread and finish',
          ],
        },
      },
      { say: 'Why can you not see the gaps? You know too much. As in proofreading, you read what you meant, not what is on the page.' },
      {
        say: 'Here is how a test works.',
        board: {
          title: 'How to test a guide',
          lines: [
            'Ask first: will they try it, and may you take notes?',
            'Hand it over. Say nothing. Do not help.',
            'Note where they stop, ask, guess or go wrong',
            'Afterward ask: what did you expect here?',
          ],
        },
      },
      { say: 'The hard part is staying quiet. When Leo stops, do not explain. Write down where and for how long. That stall is your data.' },
      { say: 'Afterward, ask what he expected at the places he stopped. Do not defend the guide. You are collecting, not arguing.' },
      { say: 'Safety and consent: your tester agrees first. If your topic has any risk, stay beside them. Keep their name out of the guide unless they say yes.' },
      {
        say: 'Then read your notes in three columns: what you saw, what it means, the fix.',
        board: {
          title: 'From notes to fixes',
          lines: [
            'SAW: Leo stopped at step 3 and asked how long',
            'MEANS: "until done" does not say how long',
            'FIX: write the time and the heat: low, 15 minutes',
            'Fix the guide, never the reader',
          ],
        },
      },
      { say: 'Notice that last line. If a reader fails, the guide failed. No one is bad at following a good guide.' },
      { say: 'The common fixes are always the same: add a missing number, say what the reader will see, split a double step, define a word, move a warning.' },
      {
        say: 'After you fix what the test showed, use the passes from lesson six on the whole guide.',
        board: {
          title: 'Then finish the revision',
          lines: [
            'Cut a fifth: clutter and filler (lesson 4)',
            'Check steps: one action, verb first (lesson 11)',
            'Proofread last, aloud, with names and numbers (lesson 9)',
            'One page, no more',
          ],
        },
      },
      {
        check: {
          ask: 'Your tester stalls at step 3 and says, "I must be bad at this." What does that tell you?',
          replies: [
            'Step 3 is unclear, so fix the guide',
            'The tester needs more practice',
            'The topic is too hard for beginners',
            'Nothing, because testers stall at random',
          ],
          right: 0,
          why: 'A stall is information about the guide. Find what the step failed to say, and fix it. The reader is the one thing you cannot change.',
        },
      },
      {
        check: {
          ask: 'During the test, your reader stops and looks at you. What do you do?',
          replies: [
            'Explain the step right away to keep things moving',
            'Say nothing, and note the stop and how long it lasts',
            'Tell them they are doing it wrong',
            'End the test and rewrite the guide',
          ],
          right: 1,
          why: 'The moment you help, you hide the problem. Silence shows where the guide fails, and a timer note says how badly.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice. Leo asked how long, lifted the lid after five minutes, and did not know how long to let it sit. Fix steps three and four.' },
      {
        code: {
          kind: 'write',
          title: "Fix Leo's Stops",
          prompt: 'Rewrite steps 3 and 4 so Leo would not stop. Say the heat and the time (low, 15 minutes), tell him not to lift the lid, and say how long to rest (5 minutes, lid on). Keep them numbered. Do not use should.',
          starter: '3. Cook until done.\n4. Let it sit.',
          tests: [
            { name: 'two numbered steps', count: '^\\s*\\d+\\.', min: 2, flags: 'm' },
            { name: 'gives the heat: low', uses: '\\blow\\b', flags: 'i' },
            { name: 'gives the time: 15 minutes', uses: '15 minutes' },
            { name: 'says not to lift the lid', uses: '(do not|don.t|never)[^.\\n]*lift[^.\\n]*lid', flags: 'i' },
            { name: 'gives the rest: 5 minutes', uses: '5 minutes' },
            { name: 'no vague until done', lacks: 'until done', flags: 'i' },
            { name: 'no should', lacks: '\\bshould\\b', flags: 'i' },
          ],
          hints: [
            'Step 3 needs the heat and the time. Leo asked how long, so say it: low, 15 minutes.',
            'Add the thing he did wrong: tell him not to lift the lid, and give the reason if you can.',
            'Step 4 needs a number too: turn off the heat, let it sit covered for 5 minutes.',
          ],
          solution: '3. Cook on low for 15 minutes. Do not lift the lid, because the steam cooks the rice.\n4. Turn off the heat and let the pot sit with the lid on for 5 minutes.',
          review: 'A strong answer fixes exactly what the test showed: step 3 gives the heat (low) and the time (15 minutes) and tells him not to lift the lid; step 4 gives the rest time (5 minutes, lid on). No vague until done, no should, and still two numbered steps.',
          after: 'Every stop Leo made is now answered on the page. That is what testing buys.',
        },
      },
      { say: 'Now the cut. The test is done, so tighten the guide by about a fifth. Here is a step that is too wordy.' },
      {
        code: {
          kind: 'write',
          title: 'Cut a Fifth',
          prompt: 'Rewrite this step about a fifth shorter, at most 37 words, keeping the numbered step and the facts: boil, low heat, the lid, 15 minutes. Cut the filler.',
          starter: '3. Once the water has really come to a boil, you will just want to turn the heat all the way down to low and then place the lid on the pot, and then, in order to cook it properly, basically leave it alone for 15 minutes.',
          tests: [
            { name: 'still a numbered step', uses: '^\\s*3\\.', flags: 'm' },
            { name: 'keeps the boil', uses: 'boil', flags: 'i' },
            { name: 'keeps low heat', uses: '\\blow\\b', flags: 'i' },
            { name: 'keeps the lid', uses: 'lid', flags: 'i' },
            { name: 'keeps 15 minutes', uses: '15 minutes' },
            { name: 'cuts the filler', lacks: 'really|\\bjust\\b|basically|in order to|all the way|properly', flags: 'i' },
            { name: 'at most 37 words', words: [15, 37] },
          ],
          hints: [
            'List the facts: boil, turn to low, lid on, 15 minutes. Everything else is clutter.',
            'Cut really, just, basically, in order to, all the way and properly.',
            'Try: "3. When the water boils, turn the heat to low and put the lid on the pot. Leave it alone for 15 minutes."',
          ],
          solution: '3. When the water boils, turn the heat to low and put the lid on the pot. Leave it alone for 15 minutes.',
          review: 'A strong answer keeps step 3 as a numbered step and every fact (boil, low heat, the lid, 15 minutes) in at most 37 words. It drops really, just, basically, in order to, all the way down and properly, and gives the reader two clear actions.',
          after: 'A fifth shorter and nothing lost. Do the same to every step in your guide.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you watch a reader silently instead of asking them if they liked your guide.',
          look: ['stall', 'stop', 'watch', 'honest', 'help', 'guide'],
          model: 'People are polite and often say they liked it. Watching shows what really happens: where they stop, guess or go wrong. If I help, I hide the problem. The stalls tell me exactly what to fix in the guide.',
        },
      },
      { say: 'Next, the last step: finish the guide and show it, so it works for you after this class.' },
    ],
    recap: [
      'You cannot see your own guide\'s gaps. Watch a real person use it, silently.',
      'Note where they stop, ask or go wrong. A stall means the guide failed.',
      'Turn notes into fixes: add missing numbers, split steps, move warnings.',
      'Then cut a fifth, check each step, and proofread last, aloud.',
    ],
    words: [
      { term: 'usability test', means: 'Watching a real person try something to see where it fails.' },
      { term: 'stall', means: 'A pause where the reader stops, which marks something unclear.' },
      { term: 'observation', means: 'What you actually saw, written down without judging.' },
      { term: 'revision round', means: 'One full cycle of testing and fixing.' },
    ],
    homework: {
      deed: 'Project step 3: test my guide on a real reader and fix it',
      how: [
        '1. Ask your reader if they will try the guide and if you may take notes. If your topic has any risk, stay beside them.',
        '2. Give them the guide and say nothing. Do not help. Write down every stop, question and mistake.',
        '3. Afterward ask where they were unsure and what they expected.',
        '4. Write a list: what you saw, what it means, the fix. Fix the guide.',
        '5. Cut about a fifth, check every step, and proofread aloud. Keep your notes and both versions as your proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── 17 ─────────────────────────────
  {
    id: 'eng101-17',
    title: 'Project: Finish It and Show It',
    minutes: 13,
    goals: [
      'Finish the guide so it looks right on any device',
      'Describe the project on a résumé, honestly and with a result',
      'Tell its story in a thirty-second interview answer',
    ],
    steps: [
      {
        say: 'You have a tested guide. A guide in a drawer helps no one. Today you finish it, and learn how to show it.',
        board: {
          title: 'Lesson 17: Finish It and Show It',
          lines: [
            'Finish: final proofread, one page, a PDF',
            'Show: a folder, a portfolio, a link',
            'Résumé: one honest line with a result',
            'Interview: a thirty-second story',
          ],
        },
      },
      {
        say: 'First the finishing checklist. Go through it in order.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Read it aloud one last time (lesson 9)',
            'Check every name, number and time',
            'It fits on one page',
            'Add your name and the date; save as a PDF',
          ],
        },
      },
      { say: 'Save as a PDF. A PDF looks the same on every phone and computer, and Google Docs and Word can both export one.' },
      { say: 'Name the file so a stranger would understand it: your name, then the topic. Rice-guide-final tells a reader less than Jordan-Lee-How-to-Cook-Rice.' },
      { say: 'Add a line at the bottom: your name, the date, and tested with three readers, but only if that is true. Never claim a test you did not run.' },
      { say: 'Keep it where you can find it: a project folder, and a copy in cloud storage. Before you share a link, ask your tester if their name may appear.' },
      {
        say: 'Now where it goes. A finished piece can work in three places.',
        board: {
          title: 'Where it works',
          lines: [
            'PORTFOLIO: a folder or page with your best samples',
            'RÉSUMÉ: one line naming the project and its result',
            'INTERVIEW: a short story about how you made it',
            'Always true: claim only what you did',
          ],
        },
      },
      { say: 'On a résumé, one line: a strong verb, what you made, and a number or result. Wrote and tested a one-page guide with three readers.' },
      { say: 'Do not inflate it. Led a team is false if you worked alone. A small true line beats a big false one, because interviewers ask follow-up questions.' },
      {
        say: 'For interviews, use a four-part story that people call STAR.',
        board: {
          title: 'The STAR story',
          lines: [
            'SITUATION: what was going on',
            'TASK: what you needed to do',
            'ACTION: what you did, in your own words',
            'RESULT: what happened, with a number if you can',
          ],
        },
      },
      { say: 'Thirty seconds of speaking is about seventy to ninety words. End on what you learned. Interviewers often value that as much as a perfect result.' },
      { say: 'And what next? ENG 102 teaches the essay, ENG 103 reading closely, and ENG 202 takes this same skill into full workplace writing.' },
      {
        check: {
          ask: 'Which résumé line is the strongest and honest?',
          replies: [
            'Responsible for a guide that many people read.',
            'Led a team that revolutionized how-to writing.',
            'Helped with writing a guide.',
            'Wrote and tested a one-page how-to guide with three first-time readers.',
          ],
          right: 3,
          why: 'It starts with a strong verb, says what and how many, and every word can be backed up. The others are vague or inflated.',
        },
      },
      {
        check: {
          ask: 'You have 30 seconds to tell an interviewer about your guide. Where does the lesson go?',
          replies: [
            'At the start, before anything else',
            'At the very end, after the result',
            'It is left out',
            'In the middle, between the task and the action',
          ],
          right: 1,
          why: 'End on what you learned. By then the listener knows the story, and the lesson shows you can grow.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice. Write the résumé line for the rice guide. Facts: one-page; three first-time readers; cut from 310 words to 240 after the tests.' },
      {
        code: {
          kind: 'write',
          title: 'The Résumé Line',
          prompt: 'Write one résumé line. Start with a strong verb such as Wrote or Created. Include one-page, three readers and the 310 to 240 words. No I or my.',
          starter: 'Responsible for helping with a guide about food that people read.',
          tests: [
            { name: 'starts with a strong verb', uses: '^\\s*(Wrote|Created|Designed|Authored|Tested|Revised)\\b', flags: 'im' },
            { name: 'says one-page', uses: 'one-page', flags: 'i' },
            { name: 'says three readers', uses: '(three|3) (first-time )?readers', flags: 'i' },
            { name: 'gives the result: 240 words', uses: '240' },
            { name: 'no I, my or responsible for', lacks: '\\b(I|my|responsible)\\b', flags: 'i' },
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'a single tight line', words: [10, 35] },
          ],
          hints: [
            'Start with a verb: Wrote, Created, Tested.',
            'Say what you made and how it was tested: a one-page guide, with three first-time readers.',
            'End with the result: cut from 310 to 240 words after seeing where readers got stuck.',
          ],
          solution: 'Wrote and tested a one-page how-to guide with three first-time readers, then cut it from 310 to 240 words after seeing where they got stuck.',
          review: 'A strong line begins with a strong verb (Wrote, Created), says what was made (a one-page how-to guide), how it was tested (three first-time readers) and the result (310 to 240 words). It avoids I, my and responsible for, and claims only what the facts support.',
          after: 'One honest line, with a verb and numbers. A reader can picture the work.',
        },
      },
      { say: 'Now the spoken version. The interviewer says: tell me about a time you improved something you wrote. Use STAR.' },
      {
        code: {
          kind: 'write',
          title: 'The Thirty-Second Answer',
          prompt: 'Write your answer as one paragraph of four to eight sentences, about 70 to 90 words, in the first person. Include: you wrote a guide for your cousin Leo; he lifted the lid because step 3 said only to cook until done; you rewrote it to say low for 15 minutes; end on what you learned.',
          starter: '',
          tests: [
            { name: 'one paragraph', paragraphs: [1, 1] },
            { name: 'four to eight sentences', sentences: [4, 8] },
            { name: 'about the right length', words: [55, 110] },
            { name: 'in the first person', uses: '\\bI\\b' },
            { name: 'names Leo', uses: 'Leo' },
            { name: 'the problem: the lid', uses: 'lid', flags: 'i' },
            { name: 'the fix: 15 minutes', uses: '15 minutes' },
            { name: 'ends on a lesson learned', uses: '(learn|taught|lesson|realiz|takeaway)[^.]*\\.?\\s*$', flags: 'i' },
          ],
          hints: [
            'Situation and task: you wrote a one-page guide to cooking rice for your cousin Leo.',
            'Action: Leo lifted the lid because step 3 said only until done. You rewrote it: cook on low for 15 minutes, do not lift the lid.',
            'Result and lesson: finish with what you learned about watching a real person use your writing.',
          ],
          solution: 'I wrote a one-page guide to cooking rice for my cousin Leo. When he tried it, he lifted the lid early, because step 3 only said to cook until done. I realized I knew what done meant, but the guide did not say. I rewrote the step to say cook on low for 15 minutes and do not lift the lid. When I tested it again, Leo made good rice on his own. The lesson I took away is to watch a real person use my writing before I call it finished.',
          review: 'A strong answer is one paragraph in the first person with the STAR parts in order: writing the guide for Leo, his lid mistake at the vague step 3, the rewrite (low, 15 minutes, do not lift the lid), a result, and a closing line on what was learned. It is about thirty seconds spoken, and every detail is something the writer did.',
          after: 'That is a real answer to a real interview question. With your own facts, every word of it will be true.',
        },
      },
      {
        note: {
          prompt: 'What did testing teach you about your own writing that you could not have learned alone?',
          example: 'I thought my steps were clear. Watching Leo, I saw I had skipped how long to cook. I know too much to see my own gaps.',
        },
      },
      { say: 'That is the whole course: clear sentences, clear paragraphs, a clear project. You have a sample to show and a method to use. Well done.' },
    ],
    recap: [
      'Finish with a last read-aloud, a fact check, one page and a PDF named so a stranger understands it.',
      'Keep it in a folder and a cloud copy, and ask before naming your tester.',
      'A résumé line: a strong verb, what you made and a result. Claim only what is true.',
      'Tell the story with STAR in about thirty seconds, and end on what you learned.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your best work to show others.' },
      { term: 'PDF', means: 'A file that looks the same on every device.' },
      { term: 'STAR', means: 'A way to tell a story: Situation, Task, Action, Result.' },
      { term: 'résumé bullet', means: 'One line on a résumé naming something you did and its result.' },
    ],
    homework: {
      deed: 'Project step 4: finish my guide, save a PDF and write my résumé line',
      how: [
        '1. Do your finishing checklist: read aloud, check names and numbers, make sure it fits on one page.',
        '2. Add your name and the date. Add tested with N readers only if true.',
        '3. Export it as a PDF named with your name and the topic. Save it in your project folder and a cloud copy.',
        '4. Write one résumé line: a strong verb, what you made, a result. Claim only what you did.',
        '5. Practice your STAR story aloud twice, for about thirty seconds. Keep the PDF and the line as your proof.',
      ].join('\n'),
    },
  },
];

// The final test: twenty questions of its own, never asked by a lesson's check (the first ten on unit 1, the rest on units 2–4).
export const EXAM = [
  {
    "ask": "A coworker's email gives two paragraphs of background before asking for a meeting. What is the most useful advice?",
    "replies": [
      "Add more background so the ask feels earned",
      "Move the request for a meeting to the first sentence",
      "Split the background into bullet points",
      "End with a stronger closing line"
    ],
    "right": 1,
    "why": "Put the main point first. A busy reader should learn the ask in the first sentence; the background can follow."
  },
  {
    "ask": "Which sentence holds only one idea?",
    "replies": [
      "The lease ends in May, and the owner may sell.",
      "The bus was late, so I missed the start of class.",
      "Rent rose, utilities rose, and parking costs extra.",
      "The new printer on the second floor is faster."
    ],
    "right": 3,
    "why": "The printer sentence makes one claim. Each of the others joins two or three ideas that could stand as sentences of their own."
  },
  {
    "ask": "Which sentence is in the active voice?",
    "replies": [
      "The manager approved the schedule on Monday.",
      "The schedule was approved on Monday.",
      "The schedule was approved by the manager.",
      "On Monday, the schedule was being approved."
    ],
    "right": 0,
    "why": "In the active voice the doer comes first: the manager approved. The others use a form of be plus a past participle, which is passive."
  },
  {
    "ask": "In 'The report was written by the interns,' who did the action?",
    "replies": [
      "The report",
      "The reader",
      "The interns",
      "No one is named"
    ],
    "right": 2,
    "why": "The doer hides after 'by': the interns. Made active, the sentence reads: The interns wrote the report."
  },
  {
    "ask": "Which revision frees the verb trapped in 'We will conduct an analysis of the costs'?",
    "replies": [
      "We will do an analysis of the costs.",
      "We will carry out a cost analysis.",
      "We will analyze the costs.",
      "An analysis of the costs will be conducted."
    ],
    "right": 2,
    "why": "The real action, analyze, was hiding in the noun 'analysis.' Turning it back into a verb makes the sentence shorter and stronger."
  },
  {
    "ask": "Which revision replaces a weak verb and an adverb with one precise verb? 'She walked slowly and tiredly to the door.'",
    "replies": [
      "She trudged to the door.",
      "She walked very slowly to the door.",
      "She was walking slowly to the door.",
      "She made her way slowly to the door."
    ],
    "right": 0,
    "why": "'Trudged' carries both the slowness and the tiredness in one verb, so the adverbs can go."
  },
  {
    "ask": "Which is the tightest version of 'There are many students who really just want to basically get better grades'?",
    "replies": [
      "There are many students who want better grades.",
      "Many students really want to get better grades.",
      "Students basically want better grades in many cases.",
      "Many students want better grades."
    ],
    "right": 3,
    "why": "It cuts the empty opener 'There are … who' and the fillers 'really,' 'just' and 'basically,' and keeps the meaning."
  },
  {
    "ask": "Which pair shows a wordy phrase becoming its concise form?",
    "replies": [
      "'because' → 'due to the fact that'",
      "'at this point in time' → 'now'",
      "'to' → 'in order to'",
      "'now' → 'at the present moment'"
    ],
    "right": 1,
    "why": "'At this point in time' shrinks to 'now.' The other three go the wrong way, from short to wordy."
  },
  {
    "ask": "What does a topic sentence do?",
    "replies": [
      "States the paragraph's one main idea, usually first",
      "Gives the most interesting example in the paragraph",
      "Links the paragraph to the last one with a transition",
      "Sums up the paragraph's evidence at its end"
    ],
    "right": 0,
    "why": "A paragraph is one idea, and its topic sentence states that idea, usually as the first sentence, so the reader knows where it is going."
  },
  {
    "ask": "You read only the first sentence of each paragraph in a report. What should those sentences give you?",
    "replies": [
      "A check of the spelling",
      "A sense of how long each paragraph is",
      "The whole argument of the report",
      "A list of the writer's sources"
    ],
    "right": 2,
    "why": "When each paragraph opens with its topic sentence, the first sentences read in a row carry the whole argument."
  },
  {
    "ask": "Which order of revision passes does the class recommend?",
    "replies": [
      "Commas, then words, then sentences, then the point",
      "Spelling first, then the order of the paragraphs",
      "Words, then the point, then commas, then the order",
      "The point, the order, the sentences, then words and commas"
    ],
    "right": 3,
    "why": "Revise from big to small. There is no sense polishing commas in a paragraph you may move or cut."
  },
  {
    "ask": "A draft says 'Sales went up a lot recently.' Which revision makes it concrete?",
    "replies": [
      "Sales went up a great deal in recent weeks.",
      "Sales rose 12% in March, from $40,000 to $44,800.",
      "Sales went up significantly and impressively.",
      "Sales are doing much better than they were."
    ],
    "right": 1,
    "why": "Concrete writing names numbers and dates, so the reader does not have to guess how much or when."
  },
  {
    "ask": "After 'Our team chose a new supplier,' which next sentence begins with what the reader knows and ends with the new fact?",
    "replies": [
      "Lower prices and faster shipping came with it.",
      "Prices dropped, which pleased the team.",
      "The supplier offers lower prices and faster shipping.",
      "Faster shipping is offered by them now."
    ],
    "right": 2,
    "why": "It opens with 'the supplier,' already known, and ends with the news: lower prices and faster shipping."
  },
  {
    "ask": "What is the trouble with beginning a sentence with a bare 'This'?",
    "replies": [
      "The reader may not know what 'this' refers to",
      "It always makes the sentence too long",
      "It is always a grammar error",
      "It turns the sentence into the passive voice"
    ],
    "right": 0,
    "why": "A bare 'This' can point to several things. Naming it (this delay, this change) tells the reader exactly what you mean."
  },
  {
    "ask": "Why do writers so often miss mistakes in their own drafts?",
    "replies": [
      "Spell-check hides most errors from view",
      "The brain reads what the writer meant to write",
      "Mistakes are rare in a first draft",
      "Reading aloud makes errors harder to hear"
    ],
    "right": 1,
    "why": "You know what you meant, so your brain fills it in. Waiting, changing the look of the page or reading aloud breaks that habit."
  },
  {
    "ask": "In a status update, what three things does a useful blocker include?",
    "replies": [
      "A reason, an apology and a promise",
      "The date, the project name and a summary",
      "A list of everyone who is running late",
      "A person, a request and a date"
    ],
    "right": 3,
    "why": "A blocker is something only someone else can clear, so name who, what you need from them and by when."
  },
  {
    "ask": "In a set of instructions, where should a condition such as 'If the light is red' go?",
    "replies": [
      "Before the action it applies to",
      "After the action, as a reminder",
      "In a note at the end of the guide",
      "In the title of the guide"
    ],
    "right": 0,
    "why": "Put the condition first. A reader who does the action before reading the 'if' may already have made the mistake."
  },
  {
    "ask": "Which of these belongs in meeting notes?",
    "replies": [
      "Every comment, word for word, in order",
      "Who arrived late and who left early",
      "Decisions, action items and open questions",
      "A private remark made after the meeting"
    ],
    "right": 2,
    "why": "Notes are not a transcript. They keep what people need later: what was decided, who will do what by when, and what is still open."
  },
  {
    "ask": "A shop cannot repair a customer's laptop. In what order should its email go?",
    "replies": [
      "A long apology, then the reason, then the news",
      "The reason, a stock phrase, then the bad news",
      "What the shop can do, then the news at the end",
      "The news, the reason, what can be done, then the next step"
    ],
    "right": 3,
    "why": "Give bad news in the first sentence, then the reason, then what you can offer and the next step, so the reader is not left guessing."
  },
  {
    "ask": "While someone tests your one-page guide, what tells you most clearly that the guide needs work?",
    "replies": [
      "The tester reads the title aloud",
      "The tester stops, unsure what to do next",
      "The tester finishes sooner than you expected",
      "The tester asks to keep a copy"
    ],
    "right": 1,
    "why": "A stall means the guide failed at that step. Note where it happened, and fix the guide rather than blame the reader."
  }
];
