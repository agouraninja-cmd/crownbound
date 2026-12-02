// ENG 301 — Rhetoric & Persuasion. Professor Julian Thorne, the Bell Room
// (upstairs, in the bell tower). Once a speechwriter; theatrical, generous,
// precise about words. Five lessons from Aristotle's three appeals to a pitch
// said out loud: the appeals, the audience, the arguments that cheat, the
// shape of a speech, and the pitch delivered. Every exercise is written at the
// writing desk (kind 'write'), and the homework is persuasion done for real,
// on real people, in his own week. Shape: see ./index.js.

// Text is written as rows joined with newlines, so quotes need no escaping.
const lines = (...rows) => rows.join('\n');

const PAUSE = 'Questions? Ask me anything — hold V to talk, or type it. There are no foolish questions in the Bell Room.';

export const ENG301 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng301-1',
    title: 'Ethos, Pathos, Logos',
    minutes: 13,
    goals: [
      'Name the three appeals: ethos, pathos and logos',
      'Spot each one in an ad, a speech or a pitch',
      'Use all three in one short, persuasive paragraph',
    ],
    steps: [
      {
        say: "Welcome to the Bell Room. I'm Professor Thorne. Mind the rope by the door — it rings the bell above us, and the bell is very loud.",
        board: {
          title: 'ENG 301 · Lesson 1: Ethos, Pathos, Logos',
          lines: [
            'Rhetoric: the craft of persuading people',
            'Three appeals, named more than 2,000 years ago',
            'Ethos: trust in the speaker',
            'Pathos: the feelings of the audience',
            'Logos: the reasoning and the evidence',
          ],
        },
      },
      { say: 'For fifteen years I wrote speeches for other people. Mayors, merchants, one very nervous father of the bride. Now I teach you to write your own.' },
      { say: 'This class is rhetoric: how words move people. Not tricks. The honest craft of getting a fair hearing for a good idea.' },
      { say: "You'll use it everywhere. A class presentation. A job interview. A pitch to investors. An email asking your landlord to fix the heat." },
      {
        say: 'About 2,300 years ago, Aristotle noticed that persuasion leans on three things. He called them ethos, pathos and logos.',
        board: {
          title: "Aristotle's three appeals",
          lines: [
            'Ethos (EE-thos): why should they trust YOU?',
            'Pathos (PAY-thos): what will they FEEL?',
            'Logos (LOH-gos): what is the REASONING?',
            'Strong persuasion uses all three',
          ],
        },
      },
      { say: 'Ethos is character. Before people weigh your words, they weigh you. Are you honest? Do you know this subject? Are you on their side?' },
      { say: "You earn ethos with experience, with fairness and with doing your homework. \"I've managed this building for three years\" is ethos." },
      { say: "Pathos is feeling. People rarely act on facts alone. They act when they care. A story, a picture, one real person — that's pathos." },
      { say: "Logos is reasoning: facts, numbers, examples, cause and effect. It's the spine of your argument. Without it, the feeling fades by morning." },
      { say: 'And logos is not only numbers. A clear example counts. So does an honest "because."' },
      {
        say: "Here's one investor pitch for a warehouse, with all three appeals. Notice that each line does a different job.",
        board: {
          title: 'One pitch, three appeals',
          lines: [
            'Ethos: "My family has run warehouses in this town for 30 years."',
            'Pathos: "Picture a local bakery that finally has room to grow."',
            'Logos: "Nine of our ten units are leased, and rents are rising."',
            'Each alone is weak. Together they persuade.',
          ],
        },
      },
      { say: 'Ethos alone sounds like bragging. Pathos alone sounds like manipulation. Logos alone sounds like a spreadsheet. You need the blend.' },
      {
        check: {
          ask: '"Rents in this district rose 6% last year, and our vacancy is under 3%." Which appeal is that?',
          replies: [
            'Pathos — it makes the listener feel something',
            'Logos — it reasons from facts and numbers',
            'Ethos — it shows the speaker can be trusted',
          ],
          right: 1,
          why: 'Facts, numbers and cause and effect are logos. Good numbers can build trust too, but this line works by reasoning.',
        },
      },
      {
        check: {
          ask: 'A charity ad shows one shivering dog in the rain, then the words "She\'s waiting for you." Which appeal?',
          replies: [
            'Logos — it gives a reason to give',
            'Ethos — the charity seems trustworthy',
            'Pathos — it makes you feel for one animal',
          ],
          right: 2,
          why: 'One vivid creature, cold and alone, and a line aimed straight at your heart. That is pathos. Notice the ad gives no numbers at all.',
        },
      },
      {
        say: 'One more Greek word for your pocket: kairos. The right moment. The same words land differently at a different time.',
        board: {
          title: 'Kairos: the right moment',
          lines: [
            'Ask for a raise after a big win, not after a mistake',
            'Offer a bigger space when the tenant is growing',
            'Timing is an appeal too',
          ],
        },
      },
      { say: 'Asking for a raise the week you land a big client is kairos. The same request the day after you missed a deadline is not.' },
      { say: "A warning. Every appeal can be faked or abused. In lesson three we'll meet the fakes, and learn to spot them from across a room." },
      { pause: PAUSE },
      { say: "Your turn at the writing desk. Let's take a weak request and make it persuade." },
      {
        code: {
          kind: 'write',
          title: 'Three Appeals, One Paragraph',
          prompt: lines(
            "The front-door lock of your apartment building has been broken for weeks. Write a short message asking the landlord to fix it.",
            '',
            'Use all three appeals: who you are and why your word is good (ethos), at least one fact with a number (logos), and one person it affects (pathos). End with a clear, polite request.',
            '',
            'Aim for 3 to 7 sentences.',
          ),
          starter: 'Hi, the front door lock is broken. Can you fix it? Thanks.',
          tests: [
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: '40 to 140 words', words: [40, 140] },
            { name: 'a fact with a number (logos)', uses: '\\d|\\b(two|three|four|five|six|seven|eight|nine|ten|twelve|twenty|dozen|twice)\\b', flags: 'i' },
            { name: 'a clear request', uses: "\\?|\\b(please|could you|would you|can you|I['’]m asking|I ask|I['’]d appreciate|I would appreciate|I['’]d be grateful|I would be grateful)\\b", flags: 'i' },
          ],
          hints: [
            'Start with ethos: one sentence on who you are as a tenant, and why your word can be trusted.',
            'Add logos: how long has it been broken, and what has happened since? Use real numbers.',
            'Add pathos: one person this hurts. Then ask, clearly and politely, for what you want and by when.',
          ],
          solution: lines(
            "I've lived in 4B for two years and have paid rent on time every month, so I don't write lightly.",
            'The front-door lock has been broken for three weeks, and in that time two packages have been stolen from the lobby.',
            'My neighbor on the first floor, a nurse, told me she no longer feels safe coming home after her night shift.',
            'Could you have the lock repaired by Friday?',
            "I'm happy to let the locksmith in if that helps.",
          ),
          review: 'A strong answer opens with credibility (a reliable tenant, how long they have lived there), gives specific facts with numbers (how long the lock has been broken, what has gone wrong since), shows one real person affected, and ends with a clear, polite request with a deadline. It stays calm and fair: no threats, no exaggeration.',
          after: 'Read it again. Three limp lines became a case a landlord can act on. That is rhetoric doing honest work.',
        },
      },
      { say: 'Notice one good order: ethos first, so they listen. Logos, so they believe. Pathos, so they care. Then the ask. Not the only order — but a sturdy one.' },
      { say: 'And the blend shifts with the room. An investor wants numbers. A neighbor wants a story. A stranger wants to know who you are.' },
      {
        check: {
          ask: 'You pitch the same project to a bank and to the neighbors. Which appeal should lead with the bank?',
          replies: [
            'Logos — the numbers and the risk',
            'Pathos — a moving story about the street',
            'Neither — say exactly the same thing to both',
          ],
          right: 0,
          why: 'A bank decides on numbers and risk, so lead with logos. The neighbors care more about what they will see and hear. The facts stay the same; the lead changes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are ethos, pathos and logos? Give one example of each from your own life.',
          example: 'Ethos is trust in the speaker, like my coach, who played in college. Pathos is feeling, like a story about one real tenant. Logos is reasoning, like the numbers in a rent comparison.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a pitch that is all numbers and no story often fails.',
          look: ['logos', 'pathos', 'ethos', 'care', 'trust'],
          model: 'Numbers are logos, and they prove the idea works. But people act when they care, and a story is what makes them care: that is pathos. They also have to trust the person giving the numbers, which is ethos. A pitch with only numbers proves something nobody feels moved to act on.',
        },
      },
      { say: "Splendid. For homework, go hunting. Every ad, every speech, every listing uses these three. Once you see them, you can't unsee them." },
      { say: 'Next time: the audience. Who exactly are you talking to, and what do you want them to do? Until then.' },
    ],
    recap: [
      'Rhetoric is the honest craft of persuading people, and you use it every day.',
      'Ethos is trust in the speaker; pathos is the feeling of the audience; logos is the reasoning.',
      'Each appeal alone is weak. Strong persuasion blends all three.',
      'Kairos is timing: the same words land differently at a different moment.',
      'Lead with the appeal your audience weighs most — without changing the facts.',
    ],
    words: [
      { term: 'rhetoric', means: 'The craft of using words to inform, persuade or move an audience.' },
      { term: 'ethos', means: 'The appeal of the speaker’s character and credibility: why they should be trusted.' },
      { term: 'pathos', means: 'The appeal to the audience’s feelings: a story, a picture, a person.' },
      { term: 'logos', means: 'The appeal to reason: facts, numbers, examples, cause and effect.' },
      { term: 'kairos', means: 'The right moment: choosing when to say something so it lands.' },
      { term: 'appeal', means: 'One of the means a speaker uses to persuade.' },
    ],
    homework: {
      deed: 'Find ethos, pathos and logos in three real ads, speeches or listings',
      how: lines(
        '1. Pick three things meant to persuade you this week: a commercial, a property listing, a political speech, an email from a company.',
        '2. For each, write one line each for ethos, pathos and logos: where does it try to earn trust, make you feel, and give reasons?',
        '3. Mark which appeal it leans on most. Was that the right choice for its audience?',
        '4. Pick the weakest of the three and write one sentence that would make it stronger.',
        '5. Keep the page. You will use it again in lesson three.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng301-2',
    title: 'Audience and Purpose',
    minutes: 14,
    goals: [
      'Map the rhetorical situation: speaker, audience, purpose and context',
      'Ask four questions about any audience before you write',
      'Rewrite one message for a different audience, honestly',
    ],
    steps: [
      {
        say: 'Welcome back. Last time, three appeals. Today, the question that decides which ones to use: who is listening?',
        board: {
          title: 'Lesson 2: Audience and Purpose',
          lines: [
            'The rhetorical situation',
            'Four questions about any audience',
            'Purpose: what should they do afterward?',
            'One message, three audiences',
          ],
        },
      },
      { say: "In my speechwriting days, the first question was never \"What should we say?\" It was \"Who is in the room?\"" },
      {
        say: 'Every piece of persuasion sits inside a situation with four parts. Change any one, and the best words change too.',
        board: {
          title: 'The rhetorical situation',
          lines: [
            'Speaker: you, and how they see you',
            'Audience: who is listening or reading',
            'Purpose: what you want them to think or do',
            'Context: when, where, and what just happened',
          ],
        },
      },
      { say: 'Speaker means you — and how they see you. A student pitching investors starts with less ethos than a veteran. Plan for that.' },
      { say: 'Context is everything around the words. A rent increase announced the week after a fire in the building lands very differently.' },
      {
        say: 'Now the audience. Before you write a word, ask four questions.',
        board: {
          title: 'Four questions about your audience',
          lines: [
            '1. What do they already know?',
            '2. What do they care about?',
            '3. What are they worried about?',
            '4. What can they actually do for you?',
          ],
        },
      },
      { say: "What do they know? Don't explain cap rates to a banker. Don't say \"cap rate\" to your grandmother without explaining it." },
      { say: 'What do they care about? A tenant cares about rent and quiet. An investor cares about return and risk. A professor cares about your thinking.' },
      { say: 'What worries them? Name the worry before they do. "You may be wondering about the noise" calms a room faster than any promise.' },
      { say: 'What can they do? Ask the person who can say yes. Pitching to someone with no power to decide wastes everyone\'s hour.' },
      {
        check: {
          ask: 'You want your club to meet at a later time. Who is the best first audience for your pitch?',
          replies: [
            'Every member, in the group chat',
            'A friend who also hates mornings',
            'The adviser who approves the club’s schedule',
          ],
          right: 2,
          why: 'Persuade the person who can actually say yes. The members matter too, but the decision is the adviser’s, so start there.',
        },
      },
      {
        say: "Now purpose. Before you write, finish this sentence: \"After this, I want them to...\" If you can't finish it, you're not ready.",
        board: {
          title: 'Purpose',
          lines: [
            'To inform: they understand something',
            'To persuade: they believe or do something',
            'To inspire: they feel something, and act',
            'Finish it: "After this, I want them to..."',
          ],
        },
      },
      { say: 'Make the "do" concrete. Not "support the project." Instead: "Vote yes on Tuesday." Or: "Sign the renewal by the first."' },
      { say: 'And keep one main point. A speech with nine messages leaves the audience remembering none of them.' },
      {
        check: {
          ask: 'Which purpose is clearest?',
          replies: [
            'To talk about parking downtown',
            'To get the council to add two hours of free parking on Main Street',
            'To raise awareness of the parking issue',
          ],
          right: 1,
          why: 'It names who must act, what they must do and how much. The others are topics, not purposes. A purpose ends in something someone can do.',
        },
      },
      { pause: PAUSE },
      {
        say: "Now watch one message travel. A building's lobby is being renovated. Three audiences hear about it.",
        board: {
          title: 'One renovation, three audiences',
          lines: [
            'Investors: cost, return, how long it takes to pay back',
            'Tenants: dates, noise, access, what gets better',
            'The city: permits, safety, accessibility',
            'Same facts. Different order, different words.',
          ],
        },
      },
      { say: 'The investors want numbers first. The tenants want to know when, how loud, and what is in it for them. The city wants the permits right.' },
      { say: "Nothing false is said to anyone. Tailoring isn't lying. It's choosing what to put first, and which words to use." },
      { say: "Let's practice. Here's an update written for investors. Your job: rewrite it for the tenants." },
      {
        code: {
          kind: 'write',
          title: 'Rewrite It for the Tenants',
          prompt: lines(
            "This update was written for the building's investors. Rewrite it as a short email to the building's tenants.",
            '',
            'Tell them what is happening, when, and what it means for them. Drop the investor words (NOI, IRR, cap rate, basis points) and speak to them as "you".',
          ),
          starter: lines(
            'Investor update: The lobby renovation runs March 3 to March 21 on a $180,000 budget.',
            'We expect it to help leasing and lift NOI by about $60,000 a year.',
            'Projected IRR rises to 14%.',
          ),
          tests: [
            { name: 'no investor jargon (NOI, IRR, cap rate, basis points)', lacks: '\\b(NOI|IRR|cap rate|basis points?)\\b', flags: 'i' },
            { name: 'says when', uses: '\\d|March|Monday|Tuesday|Wednesday|Thursday|Friday|week', flags: 'i' },
            { name: 'speaks to them as "you" (at least twice)', count: '\\byou(r|rs)?\\b', min: 2, flags: 'i' },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Start with what tenants ask first: what is happening, and when?',
            'Then: what changes for them during the work, and what they get when it is done. Say "you".',
            'Cut every money word. Tenants need dates, access, noise and the benefit — and who to call with questions.',
          ],
          solution: lines(
            'Subject: Lobby work, March 3 to 21',
            '',
            'Hello, neighbors,',
            '',
            "We're renovating the lobby from March 3 to March 21. You'll be able to use the front door the whole time, but the mailboxes will move to the side hallway for those three weeks. Work will run from 9 to 4 on weekdays only, so your evenings and weekends stay quiet.",
            '',
            "When it's done, you'll have brighter lights, a new package room and a lobby that's easier to get through with a stroller or a wheelchair.",
            '',
            'Questions? Reply to this email or call the office.',
          ),
          review: 'A strong rewrite leads with the dates, tells tenants how the work affects them (access, mail, noise, hours), names what improves for them, invites questions with a way to reach someone, and uses a warm, plain tone. It drops the investor language and says nothing untrue.',
          after: 'Same project, same facts. And now a tenant can read it in twenty seconds and know exactly what to expect.',
        },
      },
      { say: 'One more tool: the one-sentence takeaway. If they remember only one sentence tomorrow, which one? Write it first. Build around it.' },
      {
        check: {
          ask: 'Your manager reads email on her phone between meetings. You need her approval. What goes first?',
          replies: [
            'The background, so she understands the context',
            'What you need from her, and your recommendation',
            'A summary of every option you considered',
          ],
          right: 1,
          why: 'Busy readers need the bottom line first. Put the ask and your recommendation at the top; the details can follow for anyone who wants them.',
        },
      },
      { say: 'Offices have a name for that: BLUF, bottom line up front. It came from the military. It works in every inbox on Earth.' },
      {
        note: {
          prompt: 'Think of something you need to ask for this week. Answer the four audience questions, then finish: "After this, I want them to..."',
          example: 'My professor. Knows the material; cares about fairness; worried I just want an easy pass; can give me an extension. After this, I want her to agree to Friday instead of Wednesday.',
        },
      },
      {
        explain: {
          ask: 'Explain why the same news should be written differently for investors and for tenants, without being dishonest.',
          look: ['audience', 'care', 'first', 'honest', 'words'],
          model: 'Each audience cares about different things and knows different words. Investors want the cost and the return; tenants want the dates, the noise and what improves for them. So I lead with what each one cares about, in words they know. The facts stay the same: tailoring is choosing the order and the words, not changing the truth.',
        },
      },
      { say: 'Beautiful. Homework: before you send one real message this week, stop and ask the four questions. Then rewrite it once.' },
      { say: "Next time we meet the counterfeit appeals: arguments that cheat. After that, you'll hear them everywhere." },
    ],
    recap: [
      'Every message lives in a rhetorical situation: speaker, audience, purpose and context.',
      'Ask four questions: what they know, what they care about, what worries them, what they can do.',
      'A purpose ends in an action: "After this, I want them to..."',
      'Tailoring changes the order and the words, never the facts.',
      'Bottom line up front: busy readers need the ask first.',
    ],
    words: [
      { term: 'rhetorical situation', means: 'The speaker, audience, purpose and context that shape what will persuade.' },
      { term: 'audience', means: 'The people you are speaking or writing to — and the ones who can act on it.' },
      { term: 'purpose', means: 'What you want the audience to think or do afterward.' },
      { term: 'context', means: 'When, where and after what the words arrive.' },
      { term: 'takeaway', means: 'The one sentence you want the audience to remember.' },
      { term: 'BLUF', means: 'Bottom line up front: the conclusion or ask comes first.' },
    ],
    homework: {
      deed: 'Rewrite one real message for its audience before I send it',
      how: lines(
        '1. Pick a real message you need to send this week: an email to a professor, a text to a landlord, a note to your boss, a post for a club.',
        '2. Write the four answers: what they know, what they care about, what worries them, what they can do.',
        '3. Finish the sentence: "After this, I want them to..."',
        '4. Rewrite the message so the ask or the bottom line comes first, in their words, not yours.',
        '5. Send it. Afterward, note what happened. Did you get the yes?',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng301-3',
    title: 'Fallacies: Arguments That Cheat',
    minutes: 14,
    goals: [
      'Name seven common fallacies and spot them in real arguments',
      'Answer a fallacy calmly, in plain words, without attacking back',
      'Rewrite an unfair argument into a fair and stronger one',
    ],
    steps: [
      {
        say: 'Welcome back. Today, the dark arts. Not so you can use them — so they can never be used on you.',
        board: {
          title: 'Lesson 3: Fallacies',
          lines: [
            'A fallacy is a flaw in reasoning',
            'It can sound convincing and still be wrong',
            'Many are counterfeit appeals',
            'Learn the moves, then answer them calmly',
          ],
        },
      },
      { say: 'A fallacy is a mistake in reasoning that makes an argument look stronger than it is. People use them by accident, and on purpose.' },
      { say: 'Many are counterfeit appeals. A fake ethos attacks the person. A fake pathos runs on fear. A fake logos skips steps. Seven to learn today.' },
      {
        say: "Ad hominem is Latin for \"to the person.\" Instead of answering the argument, you attack the one who made it.",
        board: {
          title: 'Attacking the wrong thing',
          lines: [
            'Ad hominem: attack the person, not the argument',
            '"Why trust her rent analysis? She\'s only 22."',
            'Straw man: twist their claim into a weaker one',
            'A: "Cut marketing by 10%." B: "So you want NO marketing?"',
          ],
        },
      },
      { say: "Her age tells you nothing about her numbers. Check the numbers. If they're right, they're right at 22 or at 62." },
      { say: 'The straw man swaps the real argument for a flimsy one, then knocks that down. Like beating a scarecrow and claiming you beat the farmer.' },
      {
        check: {
          ask: '"She wants to raise the parking fee by a dollar. Apparently she thinks students are made of money." What is this?',
          replies: [
            'Logos — it uses a number',
            'A fair point about cost',
            'A straw man — it twists a one-dollar raise into something absurd',
          ],
          right: 2,
          why: 'She never said students are made of money. A fair reply would argue about the dollar itself: what it pays for, and who it hurts.',
        },
      },
      {
        say: 'A false dilemma pretends there are only two doors. Sell or go broke? What about refinancing, cutting costs, finding a partner?',
        board: {
          title: 'Squeezing the choices',
          lines: [
            'False dilemma: only two options, when there are more',
            '"Either we sell the building or we go broke."',
            'Slippery slope: one step means disaster, with no proof',
            '"Let one tenant pay late and soon no one will pay."',
          ],
        },
      },
      { say: 'The slippery slope says one small step will slide all the way to disaster, without showing why each step must follow the last.' },
      { say: 'Careful, though. Some slopes really are slippery. The fallacy is skipping the evidence, not worrying about the future.' },
      {
        say: "Appeal to popularity says it's true because lots of people believe it. Crowds have been wrong about markets many, many times.",
        board: {
          title: 'Faking the proof',
          lines: [
            'Appeal to popularity: true because many believe it',
            'Hasty generalization: a big rule from a few cases',
            'Post hoc: it came after, so it must be the cause',
          ],
        },
      },
      { say: "A hasty generalization makes a big rule from a few cases. Two late payments from one street tell you nothing about the whole street." },
      { say: '"Post hoc" is Latin for "after this." We painted the lobby, then leasing picked up, so the paint did it? Maybe the market just turned.' },
      {
        check: {
          ask: '"Since we hired the new manager, sales went up. She must be the reason." Which fallacy might this be?',
          replies: [
            'Post hoc — one thing followed another, so it is called the cause',
            'Ad hominem — it is about a person',
            'False dilemma — it offers two choices',
          ],
          right: 0,
          why: 'She might be the reason. But "after" is not proof of "because." Check what else changed: the season, the prices, the market.',
        },
      },
      {
        check: {
          ask: '"You either support every new building downtown, or you are against progress." Which fallacy?',
          replies: ['Hasty generalization', 'False dilemma', 'Appeal to popularity'],
          right: 1,
          why: 'There are many positions between "every building" and "against progress" — like supporting some projects and not others.',
        },
      },
      { pause: PAUSE },
      {
        say: "One trap for clever students. A fallacy breaks the argument, not the conclusion. Bad reasoning can still land on a true claim.",
        board: {
          title: 'Two rules for the fallacy hunter',
          lines: [
            '1. A fallacy breaks the argument, not the conclusion',
            '2. Answer the move, never the person',
            'Say it plainly. Skip the Latin.',
          ],
        },
      },
      { say: "Rule two: when someone uses a fallacy on you, don't shout \"Ad hominem!\" Answer in plain words. Calm wins the room." },
      {
        say: "Here's how that sounds. Short, polite, and straight back to the real question.",
        board: {
          title: 'Answering a fallacy',
          lines: [
            'Straw man: "That\'s not what I said. I said..."',
            'False dilemma: "There\'s a third option..."',
            'Post hoc: "What else changed at the same time?"',
            'Ad hominem: "Let\'s look at the numbers themselves."',
          ],
        },
      },
      { say: 'And the best defense of all: argue against the strongest version of the other side. Some call that a steelman. It wins respect.' },
      { say: "Your turn. Here's an argument that cheats twice. Make it fair — and keep it persuasive." },
      {
        code: {
          kind: 'write',
          title: 'Make It Fair',
          prompt: lines(
            'This argument against renovating the office lobby cheats twice: it attacks a person (ad hominem) and it offers a false choice (false dilemma).',
            '',
            'Rewrite it as a fair argument against the renovation. Criticize the plan, not Jake. Give at least one real reason with a number. Instead of "either... or", offer another option.',
            '',
            'Aim for 3 to 6 sentences.',
          ),
          starter: "Jake's lobby plan is ridiculous — the man can't even keep his own desk clean. Either we leave the lobby exactly as it is, or we blow the whole budget on marble.",
          tests: [
            { name: "leaves Jake's desk out of it", lacks: "desk|can['’]?t even|ridiculous", flags: 'i' },
            { name: 'no "either... or" choice', lacks: '\\beither\\b', flags: 'i' },
            { name: 'a reason with a number', uses: '\\d' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
          ],
          hints: [
            'Delete the line about Jake. Ask yourself: what is actually wrong with the PLAN?',
            'Find a real reason: the cost, the timing, something more urgent. Put a number on it.',
            'Replace "either... or" with a third option: a smaller version, a later date, a cheaper fix.',
          ],
          solution: lines(
            "Jake's lobby plan would cost about $90,000, which is most of this year's repair budget.",
            'Our roof is 18 years old, and the last inspection warned it may need work within two years.',
            'Before we spend on looks, we should make sure we can pay for the roof.',
            'A middle path would be to repaint and replace the lighting now for about $15,000, and plan the full renovation for next year.',
          ),
          review: 'A strong answer criticizes the plan, not Jake; gives at least one concrete reason with a number (cost, budget, timing, a more urgent need); and offers a realistic alternative instead of a false choice. It stays respectful, so Jake could read it without feeling insulted — and might even agree.',
          after: 'Notice that it is MORE persuasive now. Fair arguments usually are, because the listener stops defending and starts thinking.',
        },
      },
      {
        note: {
          prompt: 'Which fallacy do you hear most — in class, online, at home? Write one real example you have heard, and a calm reply to it.',
          example: 'Appeal to popularity: "Everyone in our dorm uses this app, so it\'s the best." Reply: "Maybe. What does it do better than the others?"',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a straw man and a steelman, and why the steelman persuades better.',
          look: ['straw man', 'steelman', 'strongest', 'weaker', 'fair'],
          model: 'A straw man twists the other side into a weaker, sillier version that is easy to knock down. A steelman does the opposite: it states the other side at its strongest, then answers that. It persuades better because the other side feels heard, and because beating the strongest version actually proves something.',
        },
      },
      { say: 'Splendid. This week, collect fallacies the way a naturalist collects beetles. Ads, comment sections, group chats. They\'re everywhere.' },
      { say: 'Next time we build a speech from the ground up: the hook, the three points and the close. Bring your voice.' },
    ],
    recap: [
      'A fallacy is a flaw in reasoning that makes an argument look stronger than it is.',
      'Ad hominem and straw man attack the wrong thing: the person, or a twisted version of the claim.',
      'False dilemma and slippery slope squeeze the choices or skip the evidence.',
      'Appeal to popularity, hasty generalization and post hoc fake the proof.',
      'Answer the move in plain words, never the person — and argue against the strongest version.',
    ],
    words: [
      { term: 'fallacy', means: 'A flaw in reasoning that makes an argument seem stronger than it is.' },
      { term: 'ad hominem', means: 'Attacking the person making an argument instead of the argument.' },
      { term: 'straw man', means: 'Twisting someone’s claim into a weaker one, then attacking that.' },
      { term: 'false dilemma', means: 'Pretending there are only two options when there are more.' },
      { term: 'slippery slope', means: 'Claiming one step will lead to disaster, without showing why each step follows.' },
      { term: 'appeal to popularity', means: 'Claiming something is true or good because many people believe or do it.' },
      { term: 'hasty generalization', means: 'Drawing a broad rule from too few examples.' },
      { term: 'post hoc', means: 'Assuming that because one thing came after another, the first caused it.' },
      { term: 'steelman', means: 'Stating the other side’s argument at its strongest before answering it.' },
    ],
    homework: {
      deed: 'Spot three fallacies in real arguments and write a fair reply to each',
      how: lines(
        '1. This week, watch for fallacies: in ads, comment sections, group chats, debates, even your own arguments.',
        '2. Write down three, word for word if you can, and name each one.',
        '3. For each, write a calm, one-sentence reply in plain words: no Latin, no insults.',
        '4. For one of them, write the steelman: the strongest fair version of that side.',
        '5. Bonus: the Purdue OWL has a free page of logical fallacies with more examples.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng301-4',
    title: 'Building a Speech: Hook, Points, Close',
    minutes: 14,
    goals: [
      'Open with a hook instead of "Today I am going to talk about"',
      'Organize a talk around three clear points with signposts',
      'Close by calling back to your opening and asking for one action',
    ],
    steps: [
      {
        say: 'Welcome back! Today we build a speech the way a mason builds an arch. Each stone holds up the next.',
        board: {
          title: 'Lesson 4: Building a Speech',
          lines: [
            'The hook: the first fifteen seconds',
            'The roadmap: tell them where you are going',
            'Three points, each with a signpost',
            'The close: call back, sum up, ask',
          ],
        },
      },
      { say: 'Most speeches die in the first fifteen seconds. "Hi, my name is Sam, and today I\'m going to talk about..." The room is already checking phones.' },
      {
        say: 'A hook is your first sentence, and it has one job: make them want the second sentence.',
        board: {
          title: 'Five ways to hook',
          lines: [
            'A story: "Last March, a pipe burst at two in the morning."',
            'A surprising fact — a true one, with a source',
            'A question they actually want answered',
            'A picture: "Imagine..."',
            'A short quotation, if it truly fits',
          ],
        },
      },
      { say: 'Stories are the strongest hook. Start in the middle of the action. "Last March, a pipe burst at two in the morning." Now they\'re listening.' },
      { say: 'A surprising fact works if it is true and you can say where it came from. Never invent a statistic. One fake number poisons all the true ones.' },
      { say: 'Your name and your topic still matter. Just put them after the hook, not before it.' },
      {
        check: {
          ask: 'Which opening is the strongest hook for a talk about renters insurance?',
          replies: [
            '"Hi, I\'m Sam, and today I\'ll talk about renters insurance."',
            '"Renters insurance is a kind of insurance for renters."',
            '"Last winter my roommate came home to a flooded apartment — and no insurance."',
          ],
          right: 2,
          why: 'It starts with a real moment and a problem the audience can picture. The others announce or define the topic, and lose the room.',
        },
      },
      { say: 'After the hook, the roadmap. One sentence that tells them where you are going. "Three reasons: it\'s cheap, it\'s fast, and it saves you."' },
      {
        say: 'Why three points? Three is easy to hold in your head, and it feels complete. Speechwriters call it the rule of three.',
        board: {
          title: 'The rule of three',
          lines: [
            'Three is easy to remember, and it feels complete',
            '"of the people, by the people, for the people" — Lincoln',
            '"I came, I saw, I conquered" — Julius Caesar',
            'Two feels thin. Five gets lost.',
          ],
        },
      },
      { say: "Lincoln's Gettysburg Address is about 270 words. Two minutes. People have quoted its three-part close for more than 160 years." },
      { say: 'Each point gets a signpost: "First," "The second reason," "Finally." Readers can glance back to see where they are. Listeners can\'t.' },
      {
        say: 'Inside each point, the same pattern: the claim, the proof, and why it matters to these people.',
        board: {
          title: 'Inside each point',
          lines: [
            'Say the point in one sentence',
            'Prove it: a fact, an example or a story',
            'Say why it matters to THIS audience',
            'Signpost the move to the next one',
          ],
        },
      },
      {
        check: {
          ask: 'Why do signposts like "First" and "Finally" matter more in a speech than in an essay?',
          replies: [
            'Speeches are always longer than essays',
            'Listeners cannot glance back to see where they are',
            'Signposts make you sound more formal',
          ],
          right: 1,
          why: 'A reader can flip back a page. A listener hears each word once. Signposts are the page numbers of a speech.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the close. The last thing you say is the thing they remember. Do not waste it on "So, yeah, that\'s it."',
        board: {
          title: 'The close',
          lines: [
            'Sum up the three points in one sentence',
            'Call back to your hook: finish the story',
            'Ask for one clear action',
            'Take questions BEFORE your final line, not after',
          ],
        },
      },
      { say: 'A callback finishes the story you began. If you opened with the flooded apartment, close with what your roommate does now.' },
      { say: "A speechwriter's secret: take questions before your last line. Then end on your close, not on somebody's question about parking." },
      { say: "Let's write a hook. Here's a weak opening. Rebuild it." },
      {
        code: {
          kind: 'write',
          title: 'Rebuild the Opening',
          prompt: lines(
            'This opening announces its topic and loses the room. Rewrite it as the opening of a three-minute talk to your student government, asking for a weekend shuttle to the grocery store.',
            '',
            'Start with a story, a surprising true fact, a question or a picture — not your name. You may say who you are after the hook. Then give a one-sentence roadmap of your three points.',
            '',
            'Aim for 3 to 7 sentences.',
          ),
          starter: 'Hi, my name is Sam and today I am going to talk about why our campus needs a weekend grocery shuttle.',
          tests: [
            { name: 'no "today I am going to talk about"', lacks: "\\b(today|now)\\s+I(\\s+am|['’]m)\\s+(going to|gonna)\\s+(talk|speak|tell)", flags: 'i' },
            { name: 'does not open with your name', lacks: '^\\s*((hi|hello|hey)[,!.]?\\s*)?my name is', flags: 'i' },
            { name: 'a roadmap of your three points', uses: '\\b(three|3|first|third)\\b|\\w,\\s[^.!?]*\\b(and|or)\\s', flags: 'i' },
            { name: '3 to 7 sentences', sentences: [3, 7] },
          ],
          hints: [
            'Picture one real moment the shuttle would fix. Start there, in the middle of it.',
            'After the hook, one sentence on who you are, so they know why to trust you.',
            'End with the roadmap: "Three reasons: ..., ... and ...."',
          ],
          solution: lines(
            "It's Saturday at noon, and Maya is carrying four bags of groceries two miles back to campus, in the rain.",
            "She doesn't own a car, and neither do many of us.",
            "I'm Sam, and I sit on the housing committee.",
            'A weekend shuttle to the grocery store would do three things: save us money, keep us safe and help us eat better.',
          ),
          review: 'A strong opening starts in a vivid moment, a surprising true fact or a real question, not with a name or an announcement. It quickly says who the speaker is (ethos), then gives a clear one-sentence roadmap of three points. A listener should want to hear the next sentence.',
          after: 'Read your first sentence aloud. If a tired student in the back row would look up, you have a hook.',
        },
      },
      { say: 'Now the close for the same talk. This time, keep it short.' },
      {
        code: {
          kind: 'write',
          title: 'Write the Close',
          prompt: lines(
            'Write the last 2 to 4 sentences of the shuttle talk.',
            '',
            'Call back to your opening (the story or picture you began with), sum up your three points in one line, and ask the room for one clear action. Do not end with "That\'s it," "So yeah" or "Any questions?"',
          ),
          starter: "So yeah, that's basically it. Any questions?",
          tests: [
            { name: 'no weak ending ("so yeah", "that\'s it", "any questions")', lacks: "\\b(so yeah|that['’]?s it|any questions)\\b", flags: 'i' },
            { name: 'asks for an action', uses: "\\b(vote|approve|sign|fund|support|join|pass|say yes|ask you|asking you|please|let['’]s|will you|can we)\\b", flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
          ],
          hints: [
            'Go back to your opening. Where is that person now — or next Saturday?',
            'Sum up: one sentence with your three points.',
            'Ask for exactly one thing the room can do, and when.',
          ],
          solution: lines(
            'Next Saturday, Maya will be at that bus stop again, holding the same four bags.',
            'A weekend shuttle would save us money, keep us safe and help us eat better.',
            'Please vote yes on the shuttle pilot tonight, so that by spring, she rides.',
          ),
          review: 'A strong close finishes the story from the opening, restates the three points in one line, and asks for one specific action with a time. It ends on a strong, memorable sentence, not a trailing "so yeah" or a question.',
          after: 'Your opening and your close now hold the speech like two bookends. Everything in between stays standing.',
        },
      },
      {
        note: {
          prompt: 'Write the skeleton of a talk you might give this term: your hook in one line, your three points, and your close in one line.',
          example: 'Hook: Maya, four bags, two miles, rain. Points: cheaper, safer, healthier. Close: next Saturday Maya rides. Vote yes tonight.',
        },
      },
      {
        explain: {
          ask: 'Explain why a speech needs a roadmap and signposts when an essay can get by with fewer.',
          look: ['listener', 'once', 'back', 'roadmap', 'lost'],
          model: 'A listener hears each sentence once and cannot flip back. The roadmap tells them where the talk is going, and signposts like "first" and "finally" tell them where they are. Without them, a listener gets lost and stops trying.',
        },
      },
      { say: "Bravo. Homework: outline a three-minute talk, then say it out loud once, start to finish. Out loud. Your mouth knows things your head doesn't." },
      { say: 'Next time, our last class together: the pitch. And how to stand up and deliver it without your knees knocking.' },
    ],
    recap: [
      'The hook has one job: make them want the second sentence. Name and topic come after.',
      'A one-sentence roadmap tells listeners where you are going.',
      'Three points, each with a claim, proof and why it matters, joined by signposts.',
      'The close sums up, calls back to the hook and asks for one action.',
      'Take questions before your final line, so you end on your close.',
    ],
    words: [
      { term: 'hook', means: 'An opening line that makes the audience want to hear more.' },
      { term: 'roadmap', means: 'A sentence early in a talk that previews its main points.' },
      { term: 'rule of three', means: 'Grouping ideas in threes, which are easy to remember and feel complete.' },
      { term: 'signpost', means: 'A word or phrase that tells listeners where they are: first, next, finally.' },
      { term: 'callback', means: 'Returning at the end to an image or story from the opening.' },
      { term: 'call to action', means: 'A clear request for the one thing you want the audience to do.' },
    ],
    homework: {
      deed: 'Outline a three-minute talk and say it out loud once, start to finish',
      how: lines(
        '1. Pick a real topic: something you want changed at school, at work or in your town.',
        '2. Write a hook (a story, a true fact, a question or a picture) and a one-sentence roadmap.',
        '3. List three points. Under each: one claim, one proof, one reason it matters to this audience.',
        '4. Write a close that calls back to the hook and asks for one action.',
        '5. Stand up and say it aloud once, timing yourself with your phone. Aim for about three minutes.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng301-5',
    title: 'The Pitch, Delivered',
    minutes: 15,
    goals: [
      'Build a pitch in four parts: problem, solution, proof, ask',
      'Fit an elevator pitch into thirty to forty-five seconds',
      'Deliver it well: pace, pauses, eye contact and steady nerves',
    ],
    steps: [
      {
        say: 'Our last class together, and my favorite. Today you write a pitch — and then you say it like you mean it.',
        board: {
          title: 'Lesson 5: The Pitch, Delivered',
          lines: [
            'Problem: who has it, and what it costs them',
            'Solution: what you do, in plain words',
            'Proof: why they should believe it works',
            'Ask: one clear next step',
          ],
        },
      },
      { say: 'A pitch is a very short persuasive speech with a very specific goal: a next step. A meeting, a check, a yes.' },
      { say: "You'll pitch all your life. To investors, a boss, a tenant, a professor, a club. The same four parts, every time." },
      { say: 'Part one: the problem. Make it specific and felt. Not "leasing is inefficient." Instead: "Small landlords miss renewal dates and lose tenants."' },
      { say: "Part two: the solution. What you do, in words your grandmother would understand. If you need jargon to explain it, keep working on it." },
      { say: "Part three: proof. Why should they believe it works? Early customers, a pilot, real numbers, your track record. That's ethos and logos at work." },
      { say: 'Part four: the ask. Specific, and small enough to say yes to. "Could we meet for twenty minutes Tuesday?" beats "Let me know what you think."' },
      {
        say: 'Here is the skeleton, squeezed onto the board. Put a little flesh on each bone and you have a pitch of about thirty seconds.',
        board: {
          title: 'A thirty-second pitch',
          lines: [
            'Problem: "Small landlords lose tenants by missing renewals."',
            'Solution: "We text both sides 90 days before a lease ends."',
            'Proof: "Forty landlords tried it this spring; renewals rose."',
            'Ask: "Could we meet Tuesday so I can show you the numbers?"',
          ],
        },
      },
      { say: 'Thirty seconds is roughly seventy-five words. Most of us speak about 130 to 150 words a minute. So every word must earn its seat.' },
      {
        check: {
          ask: 'Which is the strongest ask to end a pitch to a possible investor?',
          replies: [
            '"Let me know if you\'re ever interested."',
            '"We need funding, so anything helps."',
            '"Could we meet for 20 minutes next Tuesday so I can show you the numbers?"',
          ],
          right: 2,
          why: 'It is specific, small and easy to say yes to: one meeting, a set length, a day and a reason. Vague asks get vague answers — usually none.',
        },
      },
      { say: 'And cut the hype. "Revolutionary." "Disruptive." "Game-changing." Investors hear those words all week long. Specifics are what impress them.' },
      { pause: PAUSE },
      { say: 'Your turn. Write a real elevator pitch: for a business idea, a club, or a job you want.' },
      {
        code: {
          kind: 'write',
          title: 'Your Elevator Pitch',
          prompt: lines(
            'Write a 30-to-45-second elevator pitch, about 60 to 110 words, for a business idea of your own — or use the lease-reminder idea from the board.',
            '',
            'Include all four parts: the problem, your solution, proof with at least one number, and a clear ask. No hype words: revolutionary, disruptive, game-changer, world-class.',
          ),
          starter: "Hi! So I have this revolutionary app idea that's going to totally disrupt real estate. It's basically like Uber but for leases. It's going to be huge.",
          tests: [
            { name: '30 to 45 seconds: 60 to 110 words', words: [60, 110] },
            { name: 'no hype words', lacks: '\\b(revolutionary|disrupt\\w*|game[- ]?chang\\w*|world[- ]class|next big thing)\\b', flags: 'i' },
            { name: 'proof with a number', uses: '\\d' },
            { name: 'a clear ask (a question or a request)', uses: "\\?|\\b(I['’]d like|I would like|I['’]d love|I would love|I['’]m asking|we['’]re asking|I['’]m looking for|we['’]re looking for|we['’]re raising|I['’]m raising|let['’]s|please|would you|could you|could we|can we|may I)\\b", flags: 'i' },
          ],
          hints: [
            'Problem first: who has it, and what does it cost them? One or two sentences.',
            'Solution in plain words. Then proof: a number from a pilot, early users or your own track record.',
            'End with one specific ask: "Could we meet for 20 minutes next week?"',
          ],
          solution: lines(
            'Small landlords lose good tenants because they miss lease renewal dates, and a missed renewal can mean a month or more of empty rent.',
            'Our service texts the landlord and the tenant ninety days before a lease ends, with one button to start the renewal.',
            'This spring, 40 landlords with 300 units tried it, and their renewal rate rose from 71% to 84%.',
            'Could we meet for twenty minutes next Tuesday so I can walk you through the numbers?',
          ),
          review: 'A strong pitch names a specific problem and who has it, explains the solution in plain words, gives believable proof with a real number, and ends with one specific, easy-to-accept ask. It fits in 30 to 45 seconds, avoids hype and jargon, and sounds like a person talking.',
          after: 'Now read it aloud with a timer. If it runs long, cut adjectives first. They are always the first to go.',
        },
      },
      {
        say: 'Now the second half of today: delivery. The same words can win or lose a room, depending on how you say them.',
        board: {
          title: 'Delivery',
          lines: [
            'Pace: slower than feels natural',
            'Pauses: before and after your key line',
            'Eyes: one person, one whole thought',
            'Nerves: breathe out longer than you breathe in',
          ],
        },
      },
      { say: 'Pace. Nerves make everyone speed up. Aim slower than feels comfortable. To you it feels slow. To them it sounds confident.' },
      { say: "Pauses. A pause before your key line makes them lean in. A pause after it lets it land. Silence is not a mistake. It's punctuation." },
      { say: 'And trade your "ums" for pauses. An "um" is just a pause that is afraid of silence. Practice stopping instead.' },
      {
        check: {
          ask: 'You reach the most important sentence of your pitch. What should you do?',
          replies: [
            'Say it quickly, so you seem confident',
            'Pause before it, say it slowly, and pause after it',
            'Say it louder and keep going without stopping',
          ],
          right: 1,
          why: 'The pause tells the room "this matters." Saying it slowly lets them hear every word, and the pause after gives it time to sink in.',
        },
      },
      { say: "Eye contact. Don't sweep the room like a lighthouse. Give one person one whole thought, then move to someone else. On video, look into the lens." },
      { say: "Nerves. Everyone has them. I still do, after crowds of thousands. Nerves mean you care. The trick is steering them, not killing them." },
      { say: 'Breathe in for four counts and out for six. The long breath out tells your body to settle. Do it three times before you stand.' },
      { say: 'And try this. In a Harvard study, people who said "I\'m excited" before giving a speech did better than people who said "I\'m calm."' },
      { say: 'Your racing heart feels the same either way. Calling it excitement turns it toward the room instead of away from it.' },
      { say: "Above all: practice out loud, standing up, at least three times. Practicing in your head doesn't count. Your mouth needs the reps." },
      { say: 'Last exercise: mark a pitch for delivery, the way I marked every script I ever handed to a speaker.' },
      {
        code: {
          kind: 'write',
          title: 'Mark It for Delivery',
          prompt: lines(
            'Here is a pitch with no marks. Mark it the way speakers mark a script.',
            '',
            'Put a slash / wherever you will pause: at least four. Then write the one line you most want them to remember in CAPITAL LETTERS, so you know to slow down and stress it. Change no other words.',
          ),
          starter: lines(
            'Small landlords lose good tenants because they miss renewal dates.',
            'Our service texts both sides ninety days before a lease ends.',
            'This spring forty landlords tried it and their renewals rose from 71 percent to 84 percent.',
            'Could we meet next Tuesday to walk you through the numbers?',
          ),
          tests: [
            { name: 'at least four pauses marked with /', count: '/', min: 4 },
            { name: 'one key line in CAPITALS (three words or more)', uses: '\\b[A-Z]{2,}(?:\\s+[A-Z0-9]+){2,}\\b' },
            { name: 'keeps the words of the pitch', uses: '(?=[\\s\\S]*landlords)(?=[\\s\\S]*ninety days)(?=[\\s\\S]*Tuesday)', flags: 'i' },
          ],
          hints: [
            'Pause at every full stop, and right before the line that matters most.',
            'Your key line is usually the proof: the number that makes them believe.',
            'Capitalize that line, put a / before and after it, and read it aloud slowly.',
          ],
          solution: lines(
            'Small landlords lose good tenants / because they miss renewal dates. /',
            'Our service texts both sides ninety days before a lease ends. /',
            'This spring forty landlords tried it / and THEIR RENEWALS ROSE FROM 71 PERCENT TO 84 PERCENT. /',
            'Could we meet next Tuesday / to walk you through the numbers?',
          ),
          review: 'A good marking pauses at natural breaks (the ends of sentences, before the ask) and right before and after the key line. The capitalized line should be the one that carries the pitch — usually the proof or the ask — not a minor detail. The words themselves are unchanged.',
          after: 'That is how professionals do it. The marks are for your eyes only. The audience just hears a speaker who knows exactly where to breathe.',
        },
      },
      {
        note: {
          prompt: 'Which part of delivery is hardest for you: pace, pauses, eye contact or nerves? Write one thing you will try the next time you speak.',
          example: 'Pace. I rush when I am nervous. At my next presentation I will mark a / after every sentence and breathe there.',
        },
      },
      {
        explain: {
          ask: 'Explain the four parts of a pitch, and why the ask must be specific.',
          look: ['problem', 'solution', 'proof', 'ask', 'specific'],
          model: 'A pitch names a problem someone really has, gives the solution in plain words, offers proof that it works, and ends with an ask. The ask must be specific — a meeting on a set day, a set amount — because a vague ask is easy to ignore, while a small, specific one is easy to say yes to.',
        },
      },
      { say: "You've learned the three appeals, your audience, the cheats, the shape of a speech and now the pitch. That's the whole toolbox." },
      { say: 'Homework: give your pitch to one real person this week. Out loud, standing, timed. Then ask them: what would make you say yes?' },
      { say: "It's been an honor. Go and persuade someone of something true. I'll be listening for good news from down the mountain." },
    ],
    recap: [
      'A pitch has four parts: problem, solution, proof, ask.',
      'The ask is specific and small enough to say yes to.',
      'Thirty seconds is about seventy-five words; cut the hype and the jargon.',
      'Deliver slower than feels natural, and pause before and after your key line.',
      'Breathe out longer than in, call nerves excitement, and practice out loud three times.',
    ],
    words: [
      { term: 'pitch', means: 'A short persuasive talk that asks for a specific next step.' },
      { term: 'elevator pitch', means: 'A pitch short enough to give in an elevator ride: about 30 to 60 seconds.' },
      { term: 'proof', means: 'Evidence that the solution works: numbers, early users, a pilot, a track record.' },
      { term: 'ask', means: 'The specific thing you request at the end of a pitch.' },
      { term: 'delivery', means: 'How words are spoken: pace, pauses, voice, eyes and body.' },
      { term: 'filler words', means: 'Sounds like "um", "uh" and "like" that fill silence. Replace them with pauses.' },
    ],
    homework: {
      deed: 'Deliver my 30-second pitch aloud to one real person and ask for feedback',
      how: lines(
        '1. Finish your pitch: problem, solution, proof, ask. About 75 words.',
        '2. Mark it: a / for each pause, your key line in capitals.',
        '3. Practice it out loud, standing, three times. Time it with your phone.',
        '4. Record one take on video and watch it once. Note one thing to fix — pace, eyes or ums.',
        '5. Pitch it to one real person: a friend, a parent, someone in the family business.',
        '6. Ask them two questions: "What was unclear?" and "What would make you say yes?" Revise one line.',
      ),
    },
  },
];
