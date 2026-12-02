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
];
