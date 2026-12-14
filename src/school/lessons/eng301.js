// ENG 301 — Rhetoric & Persuasion. Professor Julian Thorne, the Bell Room
// (upstairs, in the bell tower). Once a speechwriter; theatrical, generous,
// precise about words. Five lessons from Aristotle's three appeals to a pitch
// said out loud: the appeals, the audience, the arguments that cheat, the
// shape of a speech, and the pitch delivered. Every exercise is written at the
// writing desk (kind 'write'), and the homework is persuasion done in real life,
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
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng301-6',
    title: 'Taking a Message Apart',
    minutes: 13,
    goals: [
      'Run a five-question teardown on any ad, email or speech',
      'Find the appeals in a real message and quote the words that carry them',
      'Notice what a message leaves out, and why that matters',
    ],
    steps: [
      {
        say: `Unit one gave you the tools. Unit two is practice, and the first skill is the one I use before every job: taking a message apart.`,
        board: {
          title: 'ENG 301 · Lesson 6: Taking a Message Apart',
          lines: [
            'You cannot improve what you cannot see',
            'You cannot resist what you cannot see',
            'Today: a teardown you can run on anything',
          ],
        },
      },
      { say: `Editors do it, lawyers do it, and good shoppers do it without knowing. Slow down, and ask what the words are actually doing.` },
      {
        say: `Here is the teardown. Five questions, in order. You can run them on a text message or on a presidential address.`,
        board: {
          title: 'The five-question teardown',
          lines: [
            '1. Who is speaking, and what do they gain?',
            '2. Who is the audience meant to be?',
            '3. What do they want me to DO?',
            '4. Which appeals carry it? Quote the words.',
            '5. What is left out?',
          ],
        },
      },
      { say: `Question one is not an accusation. A gym wants members. A charity wants donations. Everyone gains something, and that is fine. Just know what it is.` },
      {
        say: `Let's tear down a made-up ad. Read it slowly. I will show you what I see.`,
        board: {
          title: 'Maple Street Fitness (a made-up ad)',
          lines: [
            '"Join before Friday."',
            '"Over 4,000 members trust Maple Street."',
            '"Our advisor, Dr. Lena Ortiz, helped design every plan."',
            '"Don\'t be the one who waits another year."',
          ],
        },
      },
      { say: `The ask is clear: join. The audience is people who mean to get in shape but keep putting it off. Now the appeals, with the exact words.` },
      { say: `Ethos has two parts. "Over 4,000 members" is social proof. "Dr. Lena Ortiz" borrows a doctor's authority. Pathos is the last line: regret.` },
      { say: `Logos is thin. No price, no results, no proof the plan works. And "before Friday" is a deadline that pushes you to act before you compare.` },
      {
        say: `Notice how the logos is missing. The last question of the teardown is the most useful one: what is left out?`,
        board: {
          title: 'What is left out?',
          lines: [
            'Price. Contract length. How to cancel.',
            'Results: how many members got what they came for?',
            'Silence is information',
            'A strong case has nothing to hide',
          ],
        },
      },
      {
        check: {
          ask: `"Our advisor, Dr. Lena Ortiz, helped design every plan." Which appeal is this line mostly using?`,
          replies: [
            'Ethos — it borrows a doctor’s authority',
            'Pathos — it makes the reader afraid',
            'Logos — it proves the plan works',
          ],
          right: 0,
          why: 'A title and a name lend the gym credibility. That is ethos. Whether it is earned depends on what Dr. Ortiz actually did, and the ad does not say.',
        },
      },
      { say: `One careful note on numbers. "Over 4,000 members" sounds big. Ever? This year? Right now? A number needs a date and a denominator to mean anything.` },
      {
        check: {
          ask: 'Which question from the teardown would most help you decide whether to join?',
          replies: [
            'Who is the font designer?',
            'What does it cost, and how do I cancel?',
            'How many exclamation points does it use?',
          ],
          right: 1,
          why: 'The decision turns on what the ad leaves out. Price and cancellation are the facts a strong case would give you up front.',
        },
      },
      { pause: PAUSE },
      { say: `Your turn. Take the Maple Street ad apart in writing. Quote its own words, name the appeals, and say what is missing.` },
      {
        code: {
          kind: 'write',
          title: 'Take the Ad Apart',
          prompt: lines(
            `Here is the Maple Street Fitness ad: "Join before Friday. Over 4,000 members trust Maple Street. Our advisor, Dr. Lena Ortiz, helped design every plan. Don't be the one who waits another year."`,
            '',
            'Write a teardown in 5 to 9 sentences. Name ethos, pathos and logos, and quote at least two of the ad\'s own phrases in quotation marks. Say what the ad leaves out.',
          ),
          starter: 'It is a good ad.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'names ethos, pathos and logos', count: '\\b(ethos|pathos|logos)\\b', min: 3, flags: 'i' },
            { name: 'quotes the ad at least twice', count: '[“"][^”"]{3,}[”"]', min: 2 },
            { name: 'says what is left out', uses: "(left out|leaves out|leave out|missing|never says|doesn['’]t say|does not say|doesn['’]t tell|does not tell|no price|doesn['’]t mention|does not mention)", flags: 'i' },
          ],
          hints: [
            'Start with who is speaking and what they want, then take the appeals one at a time.',
            'Copy a few of the ad\'s own words inside quotation marks, and say which appeal each one carries.',
            'Finish with what is missing: the price, the contract, how to cancel, any proof the plan works.',
          ],
          solution: lines(
            'The speaker is a gym, and it wants a reader to join before Friday.',
            'Its ethos comes from "Over 4,000 members," which is social proof, and from "Dr. Lena Ortiz," whose title borrows a doctor\'s authority.',
            'Its pathos is the line "Don\'t be the one who waits another year," which plays on regret.',
            'Its logos is thin: the ad gives no results and no proof that the plan works.',
            'The Friday deadline pushes the reader to act before comparing.',
            'What it leaves out matters most. It never says what a membership costs or how to cancel.',
          ),
          review: 'A strong teardown names the speaker and the ask, identifies ethos, pathos and logos with the ad\'s own quoted words, notes that the logos is weak and the deadline creates urgency, and names specific missing facts (price, contract, cancellation, results). It stays fair and specific, not just "this ad is manipulative".',
          after: 'That is a real teardown. Notice how much easier it is to decide once you have named what is missing.',
        },
      },
      { say: `Now the other direction. A teardown shows the hole; a good writer fills it. Rewrite the ad so it earns the reader's yes.` },
      {
        code: {
          kind: 'write',
          title: 'Add the Missing Logos',
          prompt: lines(
            'Rewrite the Maple Street ad in 3 to 6 sentences. Keep the Friday deadline if you like, but give the reader reasons: invent a price, a plain cancellation rule, and one specific result.',
            '',
            'Drop the line about waiting another year. Persuade with facts, not guilt.',
          ),
          starter: `Join before Friday. Over 4,000 members trust Maple Street. Don't be the one who waits another year.`,
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'gives a price in dollars', uses: '\\$\\s?\\d' },
            { name: 'says how to cancel', uses: 'cancel', flags: 'i' },
            { name: 'drops the guilt line', lacks: "don['’]t be the one", flags: 'i' },
          ],
          hints: [
            'Say what it costs per month, with a dollar sign.',
            'Add one plain sentence about cancelling: when, how, and whether there is a fee.',
            'Give one believable result, like how many members came back every week of the first month.',
          ],
          solution: lines(
            'Membership at Maple Street is $29 a month, and the Friday sign-up price stays the same for your first year.',
            'There is no contract: you can cancel online at any time, with no fee.',
            'In our last survey, 7 in 10 new members still came at least once a week after three months.',
            'Come try a free class before you decide.',
          ),
          review: 'A strong rewrite gives a concrete price, a plain cancellation rule and one specific result, keeps a deadline only if it is honest, and replaces the guilt line with reasons and an invitation to try it first.',
          after: 'Same gym, same Friday, and now the reader has reasons instead of pressure. That is the honest version.',
        },
      },
      {
        note: {
          prompt: 'Run the five-question teardown on one real ad or email you got this week. Write your five answers in a line each.',
          example: 'Speaker: a phone company, gains a plan upgrade. Audience: current customers. Ask: upgrade by Sunday. Appeals: pathos in "don\'t lose your deal". Left out: the price after the first year.',
        },
      },
      { say: `Good. Last thing. Teardown is a habit, not a hobby. Do it for ten seconds on anything that asks for your money or your vote.` },
    ],
    recap: [
      'A teardown asks five questions: who speaks, who listens, what they want, which appeals carry it, and what is left out.',
      'Quote the exact words that carry each appeal so your analysis can be checked.',
      'What a message leaves out, like price and cancellation, often tells you most.',
      'You can use the same teardown to improve your own writing by filling the holes.',
    ],
    words: [
      { term: 'teardown', means: 'A close, step-by-step analysis of how a message is built and what it is trying to do.' },
      { term: 'social proof', means: 'Persuading by showing that many other people already chose something.' },
      { term: 'borrowed authority', means: 'Using someone else’s title or fame to make a claim seem stronger.' },
      { term: 'denominator', means: 'The total a number is a part of: "300 of 1,200", where 1,200 is the denominator.' },
      { term: 'manufactured urgency', means: 'A deadline or limit that exists mainly to rush the audience.' },
    ],
    homework: {
      deed: 'Tear down one real ad or email with the five questions, then fix a part',
      how: lines(
        '1. Pick one real message that wants something from you: an ad, a promo email, a flyer, a fundraising letter.',
        '2. Write the five answers: who speaks and what they gain, the audience, the ask, the appeals with the exact quoted words, and what is left out.',
        '3. Underline the one thing you would most want to know that it does not say.',
        '4. Rewrite one line of it so it gives that missing fact, in the same voice.',
        '5. Keep the page. You will use it in your project.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng301-7',
    title: 'Fallacies in the Wild',
    minutes: 14,
    goals: [
      'Spot six harder fallacies: false authority, circular reasoning, cherry-picking, loaded questions, tu quoque and red herrings',
      'Answer a fallacy in three calm beats',
      'Turn a cherry-picked claim into an honest, whole one',
    ],
    steps: [
      {
        say: `Unit one gave you seven fallacies. Real life uses subtler ones, usually at speed and in the middle of an argument. Today, six more, and practice.`,
        board: {
          title: 'ENG 301 · Lesson 7: Fallacies in the Wild',
          lines: [
            'Six harder moves',
            'Spot them in ordinary talk',
            'Answer them in three calm beats',
            'Fix your own cherry-picking',
          ],
        },
      },
      {
        say: `First, false authority. An expert is worth hearing on their own subject. Quoting a famous actor on cholesterol borrows a name that has not earned it.`,
        board: {
          title: 'Borrowed trust and going in circles',
          lines: [
            'False authority: a famous name, the wrong field',
            '"A star says this supplement works, so it does."',
            'Circular reasoning: the conclusion is the proof',
            '"Trust us. We would never mislead you, because we are honest."',
          ],
        },
      },
      { say: `Circular reasoning chases its own tail. "The report is reliable because it says it is." Nothing outside the claim ever backs it up.` },
      {
        check: {
          ask: `"You can trust our clinic because it is the most trustworthy clinic in town." Which fallacy?`,
          replies: [
            'False dilemma — it offers two choices',
            'Slippery slope — it predicts disaster',
            'Circular reasoning — the conclusion is also the proof',
          ],
          right: 2,
          why: 'The claim "trust us" is supported only by "we are trustworthy". Nothing outside it, like reviews or records, is offered as proof.',
        },
      },
      {
        say: `Cherry-picking shows only the facts that help. A loaded question smuggles in a charge. Both are quiet, and both work.`,
        board: {
          title: 'Hiding half the picture',
          lines: [
            'Cherry-picking: show only the favorable facts',
            '"Sales are up!" (Shown: 3 good months of 12)',
            'Loaded question: the question contains an accusation',
            '"Why did you hide the budget problem?"',
          ],
        },
      },
      { say: `Loaded questions trap you either way. Say "I didn't hide it," and you've still accepted a budget problem. Challenge the premise first.` },
      {
        check: {
          ask: `A manager asks you, "When did you stop caring about quality?" What is that?`,
          replies: [
            'A fair question about your habits',
            'A red herring about something else',
            'A loaded question — it assumes you stopped caring',
          ],
          right: 2,
          why: 'Any direct answer accepts the charge. A fair version asks, "Can we talk about the quality problems on the last two orders?"',
        },
      },
      {
        say: `Two last moves, both ways of changing the subject. Tu quoque says "you did it too." A red herring drags in something unrelated.`,
        board: {
          title: 'Changing the subject',
          lines: [
            'Tu quoque ("you too"): dodge by pointing at their flaw',
            '"You say I\'m late? You were late twice last week."',
            'Red herring: an unrelated topic to pull you off track',
            '"The lock? Do you know how high property taxes are?"',
          ],
        },
      },
      { say: `Tu quoque may be true and still beside the point. Maybe you were late twice. The question is whether the report was late. Pull it back.` },
      {
        say: `How do you answer? Not with Latin, and not with a fight. Three beats: acknowledge what is fair, say what is off plainly, return to the real question.`,
        board: {
          title: 'The three beats',
          lines: [
            '1. Acknowledge what is fair',
            '2. Name what is off, in plain words',
            '3. Return to the real question',
            'Calm wins the room',
          ],
        },
      },
      { say: `Here it is on the property tax dodge. "Taxes are a real cost. But my question is about the lock. When will it be fixed?" Fair, plain, back on track.` },
      {
        check: {
          ask: 'A landlord answers a repair request with "Do you know what property taxes cost?" Which reply uses the three beats best?',
          replies: [
            'That is a red herring, and you are being rude.',
            'Taxes are high, I know. My question is about the lock. When will it be fixed?',
            'Fine. Forget the lock.',
          ],
          right: 1,
          why: 'It grants what is fair, ignores no one, and returns to the question. The first reply starts a fight; the third gives up.',
        },
      },
      { pause: PAUSE },
      { say: `First practice: a meeting, and someone who is using two moves at once. Reply in the three beats, and skip every Latin word.` },
      {
        code: {
          kind: 'write',
          title: 'Answer the Move',
          prompt: lines(
            `At a team meeting a coworker says: "You only oppose the new 7 AM start because you hate mornings. Besides, everyone else already agreed."`,
            '',
            'Write your reply in 3 to 6 sentences. Grant something fair, say what is off in plain words, and return to the real question with a reason that includes a number. No insults, no Latin names for fallacies.',
          ),
          starter: `That is ad hominem and a fallacy. You idiot.`,
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'no Latin or fallacy labels', lacks: '\\b(ad hominem|straw man|fallacy|fallacious|bandwagon|post hoc)\\b', flags: 'i' },
            { name: 'no insults', lacks: '\\b(stupid|idiot|ridiculous|nonsense|dumb)\\b', flags: 'i' },
            { name: 'a reason with a number', uses: '\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten)\\b', flags: 'i' },
            { name: 'ends by returning to the question', uses: '\\?' },
          ],
          hints: [
            'Beat one: say what is true in what they said. Maybe you do like your mornings.',
            'Beat two: say, in plain words, that your preference is not the question.',
            'Beat three: give one reason with a number about the 7 AM start, and ask them to look at it with you.',
          ],
          solution: lines(
            `I do like my mornings, and that's fair to mention.`,
            `But my preference isn't the question. The question is whether a 7 AM start helps us.`,
            `Last month three of our five late deliveries happened on the early shift, so I'd like to look at those numbers together.`,
            `Could we do that before we decide?`,
          ),
          review: 'A strong reply grants one fair thing, says plainly that a person\'s preference or a crowd agreeing is not evidence, and returns to the real question with a specific number and a calm invitation. It uses no Latin labels and no insults.',
          after: 'Calm, plain and back on the question. Nobody was attacked, and the argument got better.',
        },
      },
      { say: `One more practice. Cherry-picking is the fallacy you are most likely to commit by accident, because you want your own case to look good.` },
      {
        code: {
          kind: 'write',
          title: 'Show the Whole Chart',
          prompt: lines(
            'A tutor wants to advertise: "Our tutoring raised grades! Three students went from a C to an A."',
            '',
            'The full record for this term: 12 students. 3 went from C to A. 6 improved by one letter grade. 2 stayed the same. 1 dropped a grade.',
            '',
            'Rewrite the claim honestly in 2 to 5 sentences, using the whole record.',
          ),
          starter: 'Our tutoring raised grades! Three students went from a C to an A.',
          tests: [
            { name: '2 to 5 sentences', sentences: [2, 5] },
            { name: 'gives the total of 12', uses: '\\b12\\b' },
            { name: 'mentions the 6 who improved', uses: '\\b(6|six)\\b', flags: 'i' },
            { name: 'admits the one who dropped', uses: '\\b(dropped|fell|went down|got worse|declined)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the total: of 12 students, how many improved in all?',
            'Count the improvers together: 3 plus 6.',
            'Say plainly that 2 stayed the same and 1 dropped. Honest claims still persuade.',
          ],
          solution: lines(
            'Of the 12 students we tutored this term, 3 went from a C to an A and 6 improved by one letter grade.',
            'Two stayed the same and one dropped.',
            'Overall, 9 of 12 improved, and we are working on the other three.',
          ),
          review: 'A strong rewrite uses the total (12), reports the improvers (3 and 6, so 9 of 12), and admits the 2 who stayed the same and the 1 who dropped. It stays persuasive by being specific and honest rather than hiding the unflattering part.',
          after: 'Nine of twelve is a good result, and now it is a believable one. Honest numbers are better ethos.',
        },
      },
      {
        note: {
          prompt: 'Write one example you heard recently of any of this lesson\'s six moves, and the three-beat answer you wish you had given.',
          example: 'My roommate said "You never do the dishes!" (cherry-picking). Beat answer: "I missed Tuesday, that\'s fair. Can we look at the whole week and make a chart?"',
        },
      },
      { say: `Good hunting. Remember the rule from unit one: a fallacy breaks the argument, not necessarily the conclusion. Be fair, even to people who are not.` },
    ],
    recap: [
      'False authority, circular reasoning, cherry-picking, loaded questions, tu quoque and red herrings are the subtler cheats.',
      'Challenge the premise of a loaded question before you answer it.',
      'Answer a fallacy in three beats: acknowledge, name it plainly, return to the real question.',
      'Cherry-picking is easy to commit by accident. Show the whole record, and your claim gets stronger.',
    ],
    words: [
      { term: 'false authority', means: 'Quoting someone as an expert on a subject that is outside their field.' },
      { term: 'circular reasoning', means: 'An argument whose conclusion is also its proof.' },
      { term: 'cherry-picking', means: 'Showing only the evidence that supports your side.' },
      { term: 'loaded question', means: 'A question that smuggles in an unproven accusation.' },
      { term: 'tu quoque', means: 'Latin for "you too": dodging a charge by pointing at the accuser’s faults.' },
      { term: 'red herring', means: 'An unrelated topic brought in to pull attention off the real one.' },
    ],
    homework: {
      deed: 'Find three real fallacies in the news or my own life and write calm answers',
      how: lines(
        '1. Over two days, collect three real examples of one of this unit\'s moves: from a comment thread, a commercial, a meeting, or your own habits.',
        '2. Write each one down word for word, and name the move in plain words (no Latin needed).',
        '3. For each, write the three-beat answer: what is fair, what is off, the real question.',
        '4. For one of them, check yourself: have you ever used that move? Write how you would say it fairly instead.',
        '5. Keep the page for your project.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng301-8',
    title: 'Answering Objections Before They Come',
    minutes: 13,
    goals: [
      'State an objection fairly before you answer it',
      'Concede what is true, answer the rest, and return to your ask',
      'List the three objections your own audience is likely to raise',
    ],
    steps: [
      {
        say: `Every ask has a "but." The mark of a skilled persuader is that she gets there first. Today: objections, and what to do with them.`,
        board: {
          title: 'ENG 301 · Lesson 8: Answering Objections',
          lines: [
            'Every ask has a "but"',
            'Say it first, fairly',
            'Concede, answer, return',
            'Three objections, in your own project',
          ],
        },
      },
      { say: `Beginners hide the weak spot and hope nobody notices. Everyone notices. Then the audience wonders what else you left out.` },
      { say: `Experts do the opposite. Naming the weak point yourself is ethos in action. It says: I have thought about your side.` },
      {
        say: `Here's a case. Maya asks the student activities office to let the Chess Club use Room 114 every Thursday from four to six.`,
        board: {
          title: 'The case: the Chess Club asks for Room 114',
          lines: [
            'Ask: Room 114, Thursdays, 4 to 6 PM',
            'Decider: the student activities office',
            'Likely objection: a messy room, in the tutoring space',
            'Maya answers it before it is asked',
          ],
        },
      },
      {
        say: `The office worries the room will be left a mess. Maya can wait for them to say so, or she can say it first. Watch what saying it first does.`,
        board: {
          title: 'The four moves',
          lines: [
            '1. State the objection fairly, in their words',
            '2. Concede what is true in it',
            '3. Answer with a plan or evidence',
            '4. Return to your ask',
          ],
        },
      },
      { say: `Move one, fairly. "You may be worried the room will be left messy." The test is whether they would say, "Yes, exactly."` },
      { say: `Move two, concede. "That's a real concern, and a messy room would get in the way of tutoring." Granting a point costs you nothing and buys trust.` },
      {
        check: {
          ask: 'Which opening states an objection fairly?',
          replies: [
            'Some people might say we are lazy, but they are wrong.',
            'You may worry the room will be left messy, and that is a fair concern.',
            'Nobody could object to chess.',
          ],
          right: 1,
          why: 'A fair statement is one the other side would accept as theirs. The first twists their worry into a sneer, and the third denies the objection exists.',
        },
      },
      { say: `Move three, answer, and be concrete. A promise like "we'll be careful" is nothing. A plan is something: who, when, and what happens if it fails.` },
      {
        say: `Look at the difference. One is a promise. The other is a plan someone can hold you to.`,
        board: {
          title: 'A promise versus a plan',
          lines: [
            'Promise: "We\'ll be careful, don\'t worry."',
            'Plan: "We clean up in the last 10 minutes."',
            'Plan: "Two officers sign a checklist at the door."',
            'Plan: "If it\'s messy, you can end our Thursday slot."',
          ],
        },
      },
      {
        check: {
          ask: 'After you concede a point, what is the best next move?',
          replies: [
            'Say "but" and move on quickly',
            'Answer it with a specific plan or fact',
            'Change the subject to your strengths',
          ],
          right: 1,
          why: 'A concession only helps if it leads to an answer. Skipping to your strengths makes the audience feel their concern was brushed aside.',
        },
      },
      { say: `Watch the word "but." It erases what comes before it. "I understand, but..." sounds like "I don't." Try "and" or start a new sentence.` },
      {
        check: {
          ask: 'Where do you put the answer to the objection you think is most likely?',
          replies: [
            'Early, before they raise it, in your own words',
            'Last, in tiny print, so no one notices',
            'Nowhere. Wait to see if they ask',
          ],
          right: 0,
          why: 'If they have to raise it, you look surprised or hiding. If you raise it, you look prepared, and you choose the wording.',
        },
      },
      { pause: PAUSE },
      { say: `Practice time. Write Maya's paragraph: the objection stated fairly, the concession, a plan, and then the ask again.` },
      {
        code: {
          kind: 'write',
          title: 'Answer the Objection',
          prompt: lines(
            'The Chess Club wants Room 114 on Thursdays from 4 to 6 PM. The office may worry the room will be left messy, since tutors use it other days.',
            '',
            'Write 4 to 7 sentences that state the worry fairly, concede what is true, give a concrete plan with a number in it, and end by asking for the room (say Thursday). Use "but" no more than once.',
          ),
          starter: `Don't worry about the mess. It will be fine.`,
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'states the worry fairly', uses: "(you may (be )?(worry|worried|wonder|think|concerned)|a fair (concern|point|worry)|that['’]s (a )?(fair|real|reasonable)|I understand|I know)", flags: 'i' },
            { name: 'a plan with a number', uses: '\\d' },
            { name: 'mentions Thursday in the ask', uses: 'Thursday', flags: 'i' },
            { name: '"but" no more than once', count: '\\bbut\\b', max: 1, flags: 'i' },
          ],
          hints: [
            'Open with the worry in their words: "You may worry..." or "I understand the concern..."',
            'Concede what is true: tutors do use the room, and a mess would get in their way.',
            'Give a plan with a number: how many minutes of cleanup, how many officers, what happens if it fails. Then ask.',
          ],
          solution: lines(
            `I understand the concern: the room is also used for tutoring, and a messy room would get in the way.`,
            `That's a fair worry, and the club shares it.`,
            `We would clean up in the last 10 minutes of every Thursday session, and two officers would sign a checklist at the door.`,
            `If the room isn't clean, you can end our slot.`,
            `May we try it for the month of October?`,
          ),
          review: 'A strong paragraph states the objection in the office\'s own terms, concedes what is true, answers with a concrete plan (when, who, a number, what happens if it fails), and returns to the specific ask. It uses "but" sparingly, so the concession is not erased.',
          after: 'Maya now sounds like someone who has thought about the office\'s job. That is ethos you cannot fake.',
        },
      },
      {
        note: {
          prompt: 'For one real thing you want to ask for soon, list the three objections the other side is most likely to raise, in their fairest words.',
          example: 'Asking my boss to move my shift. (1) Who covers it? (2) Will you ask again next week? (3) Is this fair to the others?',
        },
      },
      { say: `Keep that list. It is the beginning of your project in unit four. Next unit, the work world, where every one of these moves is paid for.` },
    ],
    recap: [
      'Name the objection first, fairly, in words your audience would accept as their own.',
      'Concede what is true, answer with a concrete plan or fact, then return to your ask.',
      'A promise is not an answer. A plan with a who, a when and a fallback is.',
      'Watch "but": it erases the concession before it. Use "and", or begin a new sentence.',
    ],
    words: [
      { term: 'objection', means: 'A reason the audience might have for saying no or hesitating.' },
      { term: 'concession', means: 'Granting that part of the other side is true.' },
      { term: 'rebuttal', means: 'Your answer to an objection.' },
      { term: 'steelman', means: 'The strongest, fairest version of the other side’s argument.' },
      { term: 'fallback', means: 'What happens if the plan fails, stated in advance.' },
    ],
    homework: {
      deed: 'List three objections to a real ask I will make, and write my answer to each',
      how: lines(
        '1. Choose one real thing you plan to ask a person or office for in the next month: a schedule change, a room, a deadline extension, a purchase.',
        '2. Write the three objections they are most likely to raise, in words they would accept as theirs.',
        '3. For each, write one sentence of concession and one of plan, with a number or a who-and-when.',
        '4. Ask one friend to play the decider and say the objections out loud. Answer them aloud.',
        '5. Keep your list. It becomes your project plan in unit four.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng301-9',
    title: 'Writing for the Ear',
    minutes: 13,
    goals: [
      'Tell a sentence written for the eye from one written for the ear',
      'Use short sentences, repetition, contrast and a concrete image on purpose',
      'Rewrite stiff text so it sounds natural read aloud',
    ],
    steps: [
      {
        say: `Welcome. In my speechwriting days I learned a hard truth: a page can be forgiven, but a listener cannot reread. Today, writing for the ear.`,
        board: {
          title: 'ENG 301 · Lesson 9: Writing for the Ear',
          lines: [
            'Readers can go back. Listeners cannot.',
            'Short, concrete, easy to follow',
            'Repeat, contrast, signpost',
            'Test it out loud',
          ],
        },
      },
      { say: `A reader can slow down, jump back, and skim. A listener gets each word once, at your speed. So build every sentence to be caught on the first try.` },
      {
        say: `Rule one: short sentences, plain words. If you run out of breath saying it, the listener ran out of attention a clause ago.`,
        board: {
          title: 'Eye or ear?',
          lines: [
            'Eye: "We endeavored to facilitate utilization of resources."',
            'Ear: "We helped people use what we had."',
            'One idea per sentence',
            'The breath test: say it, and see if you can finish',
          ],
        },
      },
      {
        say: `Rule two: repeat on purpose. On a page, repetition looks lazy. In a room, it is how people follow you. A repeated phrase is a handrail.`,
        board: {
          title: 'Repetition, contrast, three',
          lines: [
            'Repeat: "We will clean. We will check. We will return."',
            'Contrast: "Not a handout, but a hand up."',
            'Three: "of the people, by the people, for the people"',
          ],
        },
      },
      { say: `Lincoln said that line about government in 1863. Notice the three parts share one shape. We hear a list of three as complete.` },
      { say: `Contrast gives a listener a clear frame: not this, but that. It also makes a point memorable. Use it once or twice, not in every paragraph.` },
      {
        check: {
          ask: 'Which version is better for a listener?',
          replies: [
            'Utilization of the pantry increased by approximately 31.4 percent year over year.',
            'More families used the pantry this year. About three in ten more.',
            'The pantry experienced elevated utilization metrics.',
          ],
          right: 1,
          why: 'It uses plain words, one idea per sentence, and a number you can hold in your head. The others are written for the eye.',
        },
      },
      { say: `Numbers need care aloud. "$1,847,392.17" is gone before you finish it. "About one point eight million dollars" is something a person can keep.` },
      { say: `Rule three: a concrete image beats an abstraction. "Families in need" is a category. "A mother choosing between bread and a bus pass" is a picture.` },
      {
        check: {
          ask: 'Which opening best uses a concrete image?',
          replies: [
            'Food insecurity affects many members of our community.',
            'Last Saturday, a man stood at our door at 8:45 holding two empty bags.',
            'There are many reasons the pantry matters to the community.',
          ],
          right: 1,
          why: 'It puts a real person at a real time with real objects. The other two are abstractions that nobody can picture.',
        },
      },
      { say: `Rule four: signpost. Say where you are going: "I have two reasons." Then "first," and "second." A listener cannot see headings, so you speak them.` },
      {
        say: `One tool above all: read it aloud. Mark where you take breath. If a sentence needs two breaths, cut it in two.`,
        board: {
          title: 'The read-aloud test',
          lines: [
            'Read every line out loud, at speaking speed',
            'Trip over a word? Replace it.',
            'Need two breaths? Split it.',
            'Sound like a form letter? Rewrite it as you\'d say it.',
          ],
        },
      },
      { pause: PAUSE },
      { say: `Practice. Here is a stiff paragraph for a food pantry's volunteer talk. Rewrite it for the ear.` },
      {
        code: {
          kind: 'write',
          title: 'Rewrite It for the Ear',
          prompt: lines(
            'The paragraph below is stiff and written for the eye. Rewrite it as something you could say aloud to a room of new volunteers.',
            '',
            'Use 5 to 10 short sentences and plain words. Include at least one number, and one contrast ("we do not... instead, we..." or "not X but Y"). Say who the pantry is for in a concrete way.',
          ),
          starter: 'Our organization has endeavored to facilitate the utilization of available resources in order to maximize outcomes for participants in the community.',
          tests: [
            { name: '5 to 10 sentences', sentences: [5, 10] },
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'no stiff words', lacks: '\\b(utilization|utilize|facilitate|endeavored|maximize|outcomes|leverage|synergy|participants)\\b', flags: 'i' },
            { name: 'a number', uses: '\\d' },
            { name: 'a contrast (not this, instead that)', uses: '\\b(not|n[’\']t)\\b[^.!?]*\\b(but|instead|rather)\\b', flags: 'i' },
          ],
          hints: [
            'Start with one plain sentence: what the pantry is and when it opens.',
            'Say who it serves in a concrete way, and give one number you could say aloud: "about 300 families a month".',
            'Add a contrast: "We do not hand out leftovers; instead, we hand out groceries people choose." Then close with what you need.',
          ],
          solution: lines(
            'We run a food pantry. Every Saturday, we open at nine.',
            'Families come in, they pick what they need, and they leave with full bags.',
            'We do not hand out leftovers; instead, we hand out groceries people choose for themselves.',
            'Last year, that meant about 300 families a month.',
            'This year, we want to reach 400.',
            'That is where you come in.',
          ),
          review: 'A strong rewrite uses short sentences and everyday words, says who the pantry serves in a way a listener can picture, rounds numbers to ones a person can remember, includes one clear contrast, and ends with a hand-off to the audience. It sounds natural when read aloud.',
          after: 'Say it out loud. Hear how much easier it is on the ear? You can read it to a room tomorrow and nobody gets lost.',
        },
      },
      {
        explain: {
          ask: 'Explain why a speech needs more repetition and shorter sentences than an essay.',
          look: ['listener', 'reread', 'once', 'repeat', 'follow'],
          model: 'A reader can go back and reread, but a listener hears each word once at the speaker\'s pace. So a speech repeats key phrases to give the listener something to hold, uses short sentences so each idea is caught the first time, and signposts where it is going because no one can see the headings.',
        },
      },
      { say: `Your homework is to record yourself. It is uncomfortable and nothing teaches faster. Next unit, we take all this to work.` },
    ],
    recap: [
      'A listener hears each word once, so a speech needs shorter sentences and plainer words than an essay.',
      'Repetition, contrast and threes give a listener something to hold.',
      'Concrete images and rounded numbers are caught on the first hearing.',
      'Read it aloud: if it needs two breaths or sounds like a form letter, rewrite it.',
    ],
    words: [
      { term: 'repetition', means: 'Repeating a word or phrase on purpose so a listener can follow.' },
      { term: 'contrast', means: 'Setting two ideas against each other: "not this, but that".' },
      { term: 'signpost', means: 'A phrase that tells the listener where you are: "first", "second", "to sum up".' },
      { term: 'concrete image', means: 'A specific, picturable detail instead of an abstract category.' },
      { term: 'read-aloud test', means: 'Reading your draft out loud to find the places that trip, drag or need two breaths.' },
    ],
    homework: {
      deed: 'Write 150 words for the ear, record myself reading it, and fix three places',
      how: lines(
        '1. Choose something you might really have to say aloud soon: a toast, a class update, a club announcement, a work check-in. Write about 150 words.',
        '2. Read it aloud and record it on your phone. Listen back once.',
        '3. Mark every place you tripped, ran out of breath, or sounded like a form letter.',
        '4. Fix at least three: split a long sentence, swap a stiff word, round a number, or add a concrete picture.',
        '5. Record the revised version, and keep both recordings.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng301-10',
    title: 'On the Job: Asking Your Manager for a Yes',
    minutes: 14,
    goals: [
      'Write a request email that puts the ask first and answers the manager’s four questions',
      'Back a request with evidence you gathered, such as a simple time log',
      'Answer a "no" in a way that keeps the door open',
    ],
    steps: [
      {
        say: `Unit three is the working world. Today, the most common persuasion at any job: asking the person above you for a yes.`,
        board: {
          title: 'ENG 301 · Lesson 10: Asking Your Manager',
          lines: [
            'Persuading up',
            'The manager’s four questions',
            'Evidence from a time log',
            'Making yes easy, and no useful',
          ],
        },
      },
      { say: `Managers are busy, they answer to someone, and they remember the last change that went wrong. Plan for that, and you are halfway there.` },
      { say: `Here is a case. Dana works part-time at a print shop. Every Friday she spends hours copying order numbers into a spreadsheet by hand.` },
      {
        say: `She wants to try a shared Google Sheet with a simple form. Her manager, Ray, can say yes or no. Ray silently asks four things.`,
        board: {
          title: 'What a manager is silently asking',
          lines: [
            '1. What exactly do you want?',
            '2. Why does it help me or the team?',
            '3. What does it cost, and what could go wrong?',
            '4. How will we know it worked?',
          ],
        },
      },
      { say: `Answer those four, in that order, and your email is already better than most. Start with the ask, because Ray may only read the top before a meeting.` },
      { say: `That is the bottom-line-up-front habit from lesson two. Use it in the subject: "Request: trial of a shared sheet for Friday orders."` },
      {
        say: `Now evidence. "It takes forever" is a feeling. A time log is evidence, and Dana can make one in a spreadsheet in five minutes.`,
        board: {
          title: 'Dana’s time log (four Fridays)',
          lines: [
            'Friday 1: 3.0 hours · Friday 2: 3.5 hours',
            'Friday 3: 2.5 hours · Friday 4: 3.0 hours',
            'Average: 3 hours, about 12 hours a month',
            'Errors found afterward: 2 wrong order numbers',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is stronger evidence in a request email?',
          replies: [
            'This takes forever, and everyone knows it.',
            'I timed it for four Fridays: about 3 hours each, 12 hours a month.',
            'I am pretty sure the sheet would be much faster.',
          ],
          right: 1,
          why: 'A measured number with a time frame can be checked. The other two are opinions, and a busy manager cannot weigh opinions.',
        },
      },
      {
        say: `Honesty is the whole game. If the log says 2.5 hours, you say 2.5. Round up once, and the next number you give is doubted.`,
      },
      {
        say: `Next, make yes easy. A small, time-limited trial with a review date and an easy way out is far easier to approve than a permanent change.`,
        board: {
          title: 'The easy yes',
          lines: [
            'Small: one task, one team',
            'Time-limited: "for four weeks"',
            'Review date: "we look at it on April 4"',
            'Easy out: "if it isn\'t working, we go straight back"',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is easiest for a busy manager to approve?',
          replies: [
            'Let me redo the whole order process however I think best.',
            'Let me try a new sheet for Friday orders for four weeks, with the old way as backup.',
            'Can we talk about improving things sometime?',
          ],
          right: 1,
          why: 'It names the task, the length, and a safety net. The first is too big and too open, and the third asks for nothing a manager can approve.',
        },
      },
      {
        say: `Two cautions from real workplaces. Go to your manager first, not over their head. Check company rules before moving work data into a personal tool.`,
      },
      { say: `Some workplaces forbid customer data in outside apps. Dana will use order numbers only, and say so. That answers a worry before Ray raises it.` },
      {
        say: `Here is the skeleton to follow. Subject, ask, why, evidence, trial, thanks. Short enough to read on a phone.`,
        board: {
          title: 'The request email',
          lines: [
            'Subject: Request: [the ask, in a few words]',
            'First line: the ask, with the dates',
            'Why it helps, with the number from your log',
            'The trial, the safety net, the data rule',
            'A specific next step, and thanks',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'The Request Email',
          prompt: lines(
            'Write Dana\'s email to her manager Ray. Start with a subject line ("Subject: ..."). Put the ask first, with a four-week trial, then give her evidence (3 hours each Friday, about 12 hours a month, 2 wrong order numbers last month).',
            '',
            'Say it costs nothing, the old way stays as backup, and she will use order numbers only. Close with a specific next step. Keep it between 90 and 200 words.',
          ),
          starter: 'Hey, can I change how we do the Friday sheet? Thanks.',
          tests: [
            { name: 'a subject line', uses: '^\\s*Subject:[ \\t]*\\S[^\\n]{9,}', flags: 'im' },
            { name: '90 to 200 words', words: [90, 200] },
            { name: 'evidence with a number', uses: '\\d' },
            { name: 'a limited trial', uses: '\\b(trial|pilot|try it for|four weeks|4 weeks)\\b', flags: 'i' },
            { name: 'asks clearly', uses: "\\b(could I|may I|can I|would you|could we|may we|I['’]d like|I would like|I['’]m asking|I am asking)\\b", flags: 'i' },
            { name: 'no filler openings', lacks: "\\b(sorry to bother|just wanted to|I was wondering if maybe)\\b", flags: 'i' },
          ],
          hints: [
            'Subject line first, then one opening sentence that is the ask, with the length of the trial.',
            'Next: the measurement. Say "I timed it" and give the hours and the errors.',
            'End with the safety net (old way as backup, order numbers only) and a specific next step, like ten minutes on Thursday.',
          ],
          solution: lines(
            'Subject: Request: trial of a shared sheet for Friday order entry',
            '',
            'Hi Ray,',
            '',
            "I'd like to try a shared Google Sheet with a simple form for Friday order entry, for four weeks, starting next Friday.",
            '',
            'Right now I copy order numbers by hand, and I timed it: 3 hours each Friday for the last four weeks, about 12 hours a month. Last month I also found 2 wrong order numbers after the fact.',
            '',
            "The form can check each number as it's typed, so I expect it to cut the time to about an hour and catch typos early. It costs nothing, and I would keep the old process as a backup. I'd use order numbers only, nothing about customers.",
            '',
            "If it isn't working after four weeks, we go straight back. Could we talk for 10 minutes on Thursday?",
            '',
            'Thanks,',
            'Dana',
          ),
          review: 'A strong email has a clear subject, puts the ask and the length of the trial first, supports it with measured numbers, answers cost and risk (free, backup, data limited to order numbers), offers an easy way out, and ends with a specific next step. It is honest, short and polite.',
          after: 'Ray can read that in a minute and know what to say. That is the whole craft of persuading up.',
        },
      },
      { say: `Now the other half. Sometimes the answer is no. How you answer the no decides whether the next ask is easier or harder.` },
      {
        code: {
          kind: 'write',
          title: 'Answer the No',
          prompt: lines(
            'Ray replies: "Not now, we\'re too busy before the holiday rush." Write Dana\'s short answer in 3 to 5 sentences.',
            '',
            'Thank him, accept the answer without arguing, ask what would make a yes easier, and suggest a month to look at it again.',
          ),
          starter: `That's unfair, you never listen!!`,
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'thanks him', uses: '\\b(thanks|thank you)\\b', flags: 'i' },
            { name: 'asks a question', uses: '\\?' },
            { name: 'proposes when to look again', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|next (week|month|quarter)|after the)\\b', flags: 'i' },
            { name: 'no pushing or blame', lacks: "(\\b(unfair|you never|you should)\\b|!{2,})", flags: 'i' },
          ],
          hints: [
            'Open with thanks, and say that the timing makes sense.',
            'Ask one question: what would make this easier to say yes to?',
            'Offer to look again after the rush, and name a month.',
          ],
          solution: lines(
            'Thanks for the quick answer, Ray, and that makes sense with the holiday rush.',
            'Is there something that would make this easier to say yes to, like a smaller test or different timing?',
            'If it helps, I can bring a one-page summary.',
            'Could we look at it again the first week of January?',
          ),
          review: 'A strong reply is gracious and brief, accepts the no without blaming, asks what would change the answer, and names a specific time to revisit. It never argues or repeats the pitch.',
          after: 'A calm no-answer keeps the door open. Managers remember who handled it well.',
        },
      },
      {
        note: {
          prompt: 'Think of something you could ask a manager, teacher or leader for. Write the ask, one number you could measure to support it, and the easy out.',
          example: 'Ask: move my Tuesday shift one hour later for four weeks. Number: I could log how many Tuesday deliveries I miss. Easy out: back to the old shift if it hurts coverage.',
        },
      },
      { say: `For homework you will measure something real. It is the most underrated step in persuasion: go get the number.` },
    ],
    recap: [
      'A manager silently asks: what do you want, why does it help me, what does it cost, how will we know.',
      'Put the ask first, and back it with a number you measured yourself, reported honestly.',
      'Make yes easy: small, time-limited, with a review date and a way out.',
      'Go to your manager first, check data rules, and answer a no with thanks and a question.',
    ],
    words: [
      { term: 'time log', means: 'A simple record of how long a task actually takes, kept in a spreadsheet.' },
      { term: 'trial', means: 'A limited test of a change, with a review date, before anything becomes permanent.' },
      { term: 'business case', means: 'The reasons a change is worth making, in terms of time, cost, risk and results.' },
      { term: 'safety net', means: 'The backup that makes a change low-risk, such as keeping the old process.' },
      { term: 'follow-up', means: 'A short message after a no or a yes that keeps things moving.' },
    ],
    homework: {
      deed: 'Time a real task for three days and draft a request email using the numbers',
      how: lines(
        '1. Pick a real task you do at work, school, a club or home that might be done better, and something you would want to ask for to improve it.',
        '2. Make a time log in a spreadsheet (Excel or Google Sheets): the date, minutes spent, and any errors. Fill it in for at least three days.',
        '3. Write the request email: a subject line, the ask with a trial length, the numbers, the cost and the safety net, a specific next step.',
        '4. Cut every filler word. Read it aloud once.',
        '5. Keep the log and the draft. You may use them in your project.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng301-11',
    title: 'On the Job: Negotiating a Fair Deal',
    minutes: 14,
    goals: [
      'Tell an interest from a position, and negotiate on interests',
      'Prepare a number, a reason and a fallback before you negotiate',
      'Write a counteroffer that is warm, specific and honest',
    ],
    steps: [
      {
        say: `Negotiation is persuasion with two sides talking. Pay, rent, prices, schedules, a freelance rate. Today we practice on a job offer.`,
        board: {
          title: 'ENG 301 · Lesson 11: Negotiating',
          lines: [
            'Interests, not positions',
            'Prepare: number, reason, fallback',
            'Counter, then stop talking',
            'Get it in writing',
          ],
        },
      },
      { say: `Here is the case. Sam has a job offer for a junior analyst role at $52,000 a year. He likes the job. He thinks the pay is a little low.` },
      { say: `The worst mistake is saying nothing, because many employers expect a polite counter. The second worst is making demands. Between those lies the craft.` },
      {
        say: `Start with a distinction. A position is what you say you want. An interest is why you want it. Interests are where deals are found.`,
        board: {
          title: 'Position versus interest',
          lines: [
            'Position: "I won\'t pay more than $1,500 in rent."',
            'Interest: "I want to stay two more years and not move."',
            'Landlord\'s interest: steady rent, little turnover',
            'Two interests can fit even when positions clash',
          ],
        },
      },
      {
        check: {
          ask: 'Which statement names an interest, not a position?',
          replies: [
            'Your price is too high.',
            'I want a lease I can stay in for two years without worrying about moving.',
            'I will not pay a dollar more than $1,500.',
          ],
          right: 1,
          why: 'An interest says what you actually need. The other two are positions, firm statements of what you will or will not accept.',
        },
      },
      {
        say: `Preparation is most of negotiation. Three things before you speak: your number, your reason, and your fallback.`,
        board: {
          title: 'Prepare three things',
          lines: [
            'Number: a specific figure a bit above your target',
            'Reason: market data, skills, results you can name',
            'Fallback: what you do if the answer is no',
            'Know it before you walk in',
          ],
        },
      },
      { say: `For a number, research. In the U.S. the Bureau of Labor Statistics publishes typical pay by occupation. Ask people in the field, too, and use a range.` },
      { say: `The fallback is your best alternative if no deal happens: another offer, your current job, or staying put. It is your real strength, and it is honest.` },
      {
        say: `Let's do the arithmetic Sam did. He wants to counter a little above the offer. A counter six percent higher than $52,000, what is it?`,
      },
      {
        solve: {
          title: 'Sam’s counter number',
          prompt: 'The offer is $52,000 a year. Sam decides to counter 6% above it. What dollar figure does he ask for?',
          answer: 55120,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$55,120', '55120', '55,120.00'],
          hints: [
            'Six percent of $52,000 is 0.06 × 52,000.',
            '0.06 × 52,000 = 3,120. Add that to the offer.',
          ],
          solution: '6% of $52,000 is 0.06 × 52,000 = $3,120. The counter is $52,000 + $3,120 = $55,120. Sam may round to a clean $55,000 or $55,500.',
          after: 'In the email he can round it: a clean number sounds considered, and it leaves room to land in the middle.',
        },
      },
      {
        check: {
          ask: 'After you state your counter, what should you do?',
          replies: [
            'Immediately add reasons to apologize for the number',
            'Offer to take less before they answer',
            'Stop talking and let them respond',
          ],
          right: 2,
          why: 'Apologizing or cutting your own number undoes the ask. State it calmly, give your reason, and let the other side think.',
        },
      },
      {
        say: `Pay is not only salary. If the number will not move, other pieces can. Think of an offer as a bundle, not one number.`,
        board: {
          title: 'The pieces of an offer',
          lines: [
            'Salary, and a signing bonus',
            'Start date, and a review at six months',
            'Remote days, and a schedule that fits your life',
            'A training or conference budget',
          ],
        },
      },
      { say: `A spreadsheet helps here. Put each offer in a column: salary, bonus, benefits, commute. Compare totals, not just the headline number.` },
      {
        say: `Ethics, because this is where people slip. Never invent an offer or lie about your current pay. You may be caught, and your name is the real asset.`,
      },
      {
        check: {
          ask: 'Which is an honest use of a competing offer?',
          replies: [
            'Invent one, since everybody bluffs',
            'Mention another offer only if it exists, and say it plainly',
            'Hint at a made-up number to see what happens',
          ],
          right: 1,
          why: 'A real alternative is fair to mention. Invented ones are lies, and in a small field word gets around. Rules on asking about past pay differ by state, so check yours.',
        },
      },
      { say: `When you agree, get it in writing. A revised offer letter protects both sides. Ask politely: "Could you send the updated terms by email?"` },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'The Counteroffer',
          prompt: lines(
            'Write Sam\'s reply to the recruiter, Priya. Thank her, show you are excited, and counter at $55,500 with a reason ("based on" the market research or your skills). Ask whether there is room to move toward it.',
            '',
            'Mention that you are open to other pieces too, such as a start date or training budget. No ultimatums. 4 to 8 sentences.',
          ),
          starter: `That's too low. Give me more or I walk.`,
          tests: [
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'thanks her', uses: '\\b(thanks|thank you)\\b', flags: 'i' },
            { name: 'names the number in dollars', uses: '\\$\\s?\\d' },
            { name: 'gives a reason', uses: '\\b(because|based on|given|considering)\\b', flags: 'i' },
            { name: 'asks a question', uses: '\\?' },
            { name: 'no ultimatum', lacks: "\\b(or I walk|take it or leave it|final offer|or else|otherwise I will)\\b", flags: 'i' },
          ],
          hints: [
            'Start by thanking Priya and saying you are excited about the role.',
            'State $55,500 with a reason: market research, skills, projects.',
            'Ask if there is room to move toward it, and offer to talk about other pieces too.',
          ],
          solution: lines(
            `Thank you for the offer, Priya. I'm excited about the role and the team.`,
            `Based on my research for similar roles in this area and the projects I've completed, I was hoping for a salary of $55,500.`,
            `Is there room to move closer to that number?`,
            `I'm also glad to talk about other pieces, like the start date or a training budget.`,
            `I'd love to say yes once we find the right fit.`,
          ),
          review: 'A strong counter is warm and grateful, names a specific number with a reason grounded in research or results, asks a real question instead of demanding, shows flexibility on other terms, and contains no ultimatum or bluff.',
          after: 'Warm, specific and flexible. Priya can say yes to that, or counter right back, and either way you are in a real conversation.',
        },
      },
      {
        explain: {
          ask: 'Explain why negotiating on interests can beat arguing about positions.',
          look: ['interest', 'position', 'need', 'both', 'deal'],
          model: 'A position is a firm number or demand, so two positions can only clash. An interest is the reason behind it, such as wanting stability or steady rent. Different interests often fit together, like a longer lease for lower rent, so asking what each side needs opens options that arguing over numbers never finds.',
        },
      },
      { say: `Homework: practice on something real and low-stakes. Next lesson, honest marketing, where persuasion meets the rules.` },
    ],
    recap: [
      'Negotiate on interests (why you want it), not only positions (what you say you want).',
      'Prepare a number, a reason and a fallback, and research the number before you speak.',
      'State your counter calmly, give one reason, then stop talking. Never bluff.',
      'Compare whole offers, get the final terms in writing, and keep the other side’s trust.',
    ],
    words: [
      { term: 'position', means: 'What a person says they want: a firm number or demand.' },
      { term: 'interest', means: 'The reason behind a position: what the person actually needs.' },
      { term: 'counteroffer', means: 'Your reply to an offer, with a different proposal.' },
      { term: 'fallback', means: 'Your best alternative if no deal is reached (often called a BATNA).' },
      { term: 'offer letter', means: 'The written statement of a job’s pay and terms.' },
    ],
    homework: {
      deed: 'Research a real pay range and write my counteroffer to a practice offer',
      how: lines(
        '1. Pick a job you might really want in the next few years. Look up its typical pay on the U.S. Bureau of Labor Statistics Occupational Outlook Handbook, and note one other source.',
        '2. Write your number, your reason (two skills or results you can name) and your fallback.',
        '3. Write a practice counteroffer email to a made-up recruiter: thanks, number, reason, question, other terms.',
        '4. Read it aloud. Cut anything that sounds like a demand or an apology.',
        '5. Keep the page. You may need it for a real offer.',
      ),
      link: 'https://www.bls.gov/ooh/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng301-12',
    title: 'On the Job: Honest Marketing Copy',
    minutes: 13,
    goals: [
      'Write a short flyer or product blurb built on a benefit, a proof and a call to action',
      'Recognize claims that need evidence and endorsements that need disclosure',
      'Rewrite an overclaim into an honest, specific one',
    ],
    steps: [
      {
        say: `Marketing is persuasion for a market: many readers, little time. Whether you sell cookies, tutoring or software, the same craft applies.`,
        board: {
          title: 'ENG 301 · Lesson 12: Honest Marketing Copy',
          lines: [
            'Benefit, proof, call to action',
            'Claims need evidence',
            'Reviews and endorsements must be real',
            'Testing what works',
          ],
        },
      },
      { say: `Jo is a college junior who tutors high-school algebra on weekends. She needs one flyer for the library bulletin board. Let's build it.` },
      {
        say: `A reader gives a flyer about three seconds. So it has to do three jobs, and in this order: a benefit, a proof, and a clear next step.`,
        board: {
          title: 'The three jobs of a flyer',
          lines: [
            'Benefit: what changes for the reader',
            'Proof: one specific fact that earns belief',
            'Call to action: exactly what to do next',
          ],
        },
      },
      { say: `Benefit, not feature. "Three years of experience" is a feature. "Finally understand fractions before Friday's quiz" is what the reader wants.` },
      {
        check: {
          ask: 'Which headline leads with a benefit for the reader?',
          replies: [
            'Tutor with 40 hours of training',
            'Finally understand algebra before the next test',
            'Jo Rivera Tutoring, now taking students',
          ],
          right: 1,
          why: 'It names an outcome the reader cares about. The others describe the seller, which is fine as proof later but not as the opening promise.',
        },
      },
      { say: `Proof must be specific. "Trusted by many students" proves nothing. "Tutored 12 students last year" is a fact a reader can weigh.` },
      { say: `Call to action means one clear step, with a way to do it. "Text me at this number to book a free first 20 minutes." Not "contact us for more info."` },
      {
        say: `Now the rules. In the U.S., the Federal Trade Commission expects advertising to be truthful and not misleading, and claims must be backed by evidence.`,
        board: {
          title: 'What honest copy means',
          lines: [
            'True: no false or misleading claims',
            'Backed: you have evidence before you say it',
            'Fair: no hiding a cost or a limit',
            'Real: reviews and endorsements are genuine',
          ],
        },
      },
      {
        say: `Words like "guaranteed" and "the best" are red flags. "Guaranteed results" promises what you cannot control, and "best" cannot be proven.`,
      },
      {
        check: {
          ask: 'Which flyer claim would need the most evidence?',
          replies: [
            'Sessions are $25 an hour at the library',
            'First 20 minutes are free',
            'Raise your grade by two letters, guaranteed',
          ],
          right: 2,
          why: 'A guaranteed grade jump is a promise nobody can keep for every student. A price and a free trial are facts about your own offer.',
        },
      },
      {
        say: `Endorsements have rules too. If a friend gets a free session and posts a glowing review, readers deserve to know it was free. Disclose it.`,
        board: {
          title: 'Reviews and endorsements',
          lines: [
            'Real: written by a real customer, in their own words',
            'Disclosed: say if it was free, paid or a gift',
            'Never write fake reviews, or post under another name',
            'Never hide the bad ones to fake a perfect record',
          ],
        },
      },
      {
        check: {
          ask: 'Jo gives a friend a free session, and the friend posts a review. What should the review say?',
          replies: [
            'Nothing about the free session, since it was honest praise',
            'That the session was free, so readers can weigh it',
            'Jo should write the review and post it as the friend',
          ],
          right: 1,
          why: 'A reader weighs a review differently if it was a gift. Disclose it. Never write fake reviews or post praise under someone else\'s name.',
        },
      },
      {
        say: `One practical tool: test two headlines. Put version A on half the flyers and version B on the rest, and see which gets more texts.`,
      },
      { say: `It is the same habit as a time log: do not guess what persuades, count it. Small tests make you better with every flyer.` },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the Flyer',
          prompt: lines(
            'Write the text of Jo\'s flyer: a benefit headline, one specific proof, the price ($25 an hour), and a call to action with a way to book. Address the reader as "you".',
            '',
            'No "best", "#1" or "guaranteed". 45 to 120 words.',
          ),
          starter: 'We are the best tutors in town, guaranteed results!!!',
          tests: [
            { name: '45 to 120 words', words: [45, 120] },
            { name: 'no unprovable claims', lacks: '(\\b(best|number one|guarantee|guaranteed|miracle|perfect)\\b|#1)', flags: 'i' },
            { name: 'a price with a dollar sign', uses: '\\$\\s?\\d' },
            { name: 'a clear next step', uses: '\\b(text|call|email|book|sign up|reply|message)\\b', flags: 'i' },
            { name: 'speaks to the reader', count: '\\b(you|your)\\b', min: 2, flags: 'i' },
          ],
          hints: [
            'Open with a headline about what changes for the student, not about you.',
            'Add one proof that is a real fact, like how many students you have tutored, and the price.',
            'End with exactly how to book: text, call or email, and the free first step if you offer one.',
          ],
          solution: lines(
            'Finally understand algebra before the next test.',
            '',
            "I'm Jo, a college junior who tutored 12 high-school students last year. We work through your own homework, one problem at a time, so you see why each step works.",
            '',
            'Sessions are $25 an hour at the library on weekday evenings. Your first 20 minutes are free, and you can stop any time.',
            '',
            'Text me at the number below to book a time that fits your week.',
          ),
          review: 'A strong flyer opens with a benefit, gives one specific, checkable proof, states the price and any limits plainly, avoids "best" and "guaranteed", and ends with one clear way to act. It speaks to the reader as "you".',
          after: 'Three seconds, three jobs done. A parent glancing at that knows what it is, what it costs and what to do.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Fix the Overclaim',
          prompt: lines(
            'A bake sale flyer says: "Our cookies are the best in the city and everyone loves them!"',
            '',
            'Facts: they are baked from a family oatmeal recipe, 6 dozen sold out in two hours at last month\'s school fundraiser, and a half dozen is $4.',
            '',
            'Rewrite the line honestly in 2 to 4 sentences using these facts. No "best", no "everyone".',
          ),
          starter: 'Our cookies are the best in the city and everyone loves them!',
          tests: [
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'no "best" or "everyone"', lacks: '\\b(best|everyone|everybody|perfect)\\b', flags: 'i' },
            { name: 'uses the real numbers', count: '\\d+', min: 2 },
            { name: 'gives the price in dollars', uses: '\\$\\s?\\d' },
          ],
          hints: [
            'Lead with the proof: what sold out, how many, how fast.',
            'Add where the recipe comes from, and the price with a dollar sign.',
            'End with a plain way to order.',
          ],
          solution: lines(
            'Last month, we sold out of 6 dozen homemade cookies in two hours at the school fundraiser.',
            "They're baked from a family oatmeal recipe, and a half dozen is $4.",
            'Order by Friday and pick up on Saturday.',
          ),
          review: 'A strong rewrite replaces "best" and "everyone" with checkable facts (6 dozen sold out in two hours), states the recipe and price plainly, and ends with a clear next step.',
          after: 'Six dozen in two hours is more convincing than any superlative, and it is true.',
        },
      },
      {
        note: {
          prompt: 'Think of one product, service or event you could promote. Write the benefit, one proof you could really state, and the exact next step.',
          example: 'Event: club car wash. Benefit: a clean car in 10 minutes. Proof: we washed 40 cars last spring. Next step: show up Saturday at 10, $8 a car.',
        },
      },
      { say: `The line between persuasion and trickery is whether the reader could check what you said. Stay on the checkable side.` },
    ],
    recap: [
      'A flyer does three jobs in order: a benefit, one specific proof, and one clear next step.',
      'Claims need evidence before you make them. "Guaranteed" and "best" are red flags.',
      'Endorsements must be real, and a free gift should be disclosed. Never write fake reviews.',
      'Test two versions and count the results rather than guessing what persuades.',
    ],
    words: [
      { term: 'benefit', means: 'What changes for the reader if they act.' },
      { term: 'feature', means: 'A fact about the product or seller, like experience or training.' },
      { term: 'call to action', means: 'The one clear step you want the reader to take next.' },
      { term: 'substantiation', means: 'Evidence you hold that backs up a claim before you make it.' },
      { term: 'endorsement', means: 'A review or recommendation, which must be genuine and disclosed if gifted or paid.' },
      { term: 'A/B test', means: 'Trying two versions of a message and counting which one works better.' },
    ],
    homework: {
      deed: 'Write a real flyer for something I could offer: benefit, proof, next step',
      how: lines(
        '1. Choose a real or practice offer: tutoring, a club event, a bake sale, dog walking, a skill you could teach.',
        '2. Write two different headlines, both about what changes for the reader.',
        '3. Write one proof you could really back up, the price or cost, and one clear next step.',
        '4. Underline every claim and write beside it the evidence you have. Cut any claim you cannot back up.',
        '5. Show both headlines to three people and ask which one they would stop to read. Count the votes.',
      ),
      link: 'https://www.ftc.gov/business-guidance/advertising-marketing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng301-13',
    title: 'On the Job: Presenting and Taking Questions',
    minutes: 14,
    goals: [
      'Build slides that carry one message each',
      'Answer a question in four steps: listen, restate, answer, check',
      'Say "I don’t know yet" in a way that builds trust',
    ],
    steps: [
      {
        say: `Welcome to the room where most careers are decided: the five-minute presentation, and the question that follows it.`,
        board: {
          title: 'ENG 301 · Lesson 13: Presenting and Questions',
          lines: [
            'One message per slide',
            'Slides support you, they are not you',
            'Four steps for any question',
            'Honest "I don\'t know yet"',
          ],
        },
      },
      { say: `Marcus works at a delivery company. He surveyed 42 customers and tried a checklist. Now he has five minutes to present it to his team.` },
      {
        say: `Start with the slides, which are made in PowerPoint or Google Slides. The common mistake is a wall of text that you then read aloud.`,
        board: {
          title: 'Slides that work',
          lines: [
            'One message per slide, written as a full sentence',
            'Few words: if you read it, they stop listening',
            'One chart, labeled, with the point in the title',
            'About one minute per slide, often less',
          ],
        },
      },
      { say: `A headline written as a sentence carries the point before you speak. "Survey results" is a label. "Delivery speed matters most" is a claim.` },
      {
        check: {
          ask: 'Which slide title works best?',
          replies: [
            'Late orders',
            'Late orders fell from 14 a month to 9 after the checklist',
            'Data and analysis of order timeliness',
          ],
          right: 1,
          why: 'It states the finding and holds the evidence, so the audience can read the point at a glance. A label tells them nothing until you explain.',
        },
      },
      { say: `Put your detail in the speaker notes and in backup slides at the end. Keep them ready for questions, and do not show them unless asked.` },
      { say: `Rehearse with a timer and the real slides. Presenters nearly always run long, so cut one point rather than speed up.` },
      {
        say: `Now questions. People fear them, but a question means someone is listening. Four steps will carry you through any of them.`,
        board: {
          title: 'The four steps for a question',
          lines: [
            '1. Listen to the end. Do not interrupt.',
            '2. Pause, then restate it',
            '3. Answer briefly, with evidence',
            '4. Check: "Does that answer it?"',
          ],
        },
      },
      { say: `Restating buys thinking time, and it makes sure you are answering what was actually asked. "If I understand, you're asking..."` },
      {
        check: {
          ask: 'Someone asks a long, rambling question. What is the best first move?',
          replies: [
            'Start answering the part you like',
            'Say that is not relevant',
            'Restate the core of it in one sentence',
          ],
          right: 2,
          why: 'Restating confirms what they asked and shows respect. If you got it wrong, they will correct you before you answer the wrong thing.',
        },
      },
      {
        say: `Now the hard one. You get a question you cannot answer yet. The honest move builds more trust than a bluff, if you follow the steps.`,
        board: {
          title: 'When you do not know',
          lines: [
            'Say so plainly: "I don\'t have that number yet."',
            'Say what you do know',
            'Commit to a date: "I\'ll send it by Thursday."',
            'Then actually send it',
          ],
        },
      },
      { say: `A bluff can sink you. An honest "not yet" with a date does the opposite, as long as the follow-up arrives on time.` },
      { say: `For hostile questions, answer the concern under the tone. Stay calm, keep your voice level, and never match the heat.` },
      {
        check: {
          ask: 'A teammate snaps, "This will never work, will it?" What is the best reply?',
          replies: [
            'It will work, you just don’t understand it.',
            'You sound worried about whether it holds up. Here is what the trial showed.',
            'Let’s not do questions today.',
          ],
          right: 1,
          why: 'It names the concern beneath the sharp tone and answers it with evidence. The first reply fights, and the third dodges.',
        },
      },
      { say: `If a question wanders off topic, park it politely: "That's a good one. Can we take it offline after?" Then be sure you do.` },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Answer a Question You Can’t Fully Answer',
          prompt: lines(
            'Marcus is asked: "What will this cost us per month after the free trial?" He does not have the paid price yet. The vendor promised a quote.',
            '',
            'Write his answer in 3 to 6 sentences. Restate the question, say plainly what he does not have, and commit to a day he will send it. Stay calm and polite.',
          ),
          starter: `Obviously it's cheap. You don't understand how this works.`,
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'restates the question', uses: "\\b(if I understand|you['’]re asking|you are asking|you want to know|so the question is|to make sure I)\\b", flags: 'i' },
            { name: 'says plainly what he does not have', uses: "\\b(I don['’]t (know|have)|not sure yet|I['’]ll (check|find out|confirm)|I will (check|find out|confirm))\\b", flags: 'i' },
            { name: 'commits to a day', uses: '\\b(by|before|on) (Monday|Tuesday|Wednesday|Thursday|Friday|tomorrow|next week|the end of)\\b', flags: 'i' },
            { name: 'no defensiveness', lacks: "\\b(obviously|stupid|you don['’]t understand|as I already said)\\b", flags: 'i' },
          ],
          hints: [
            'Start by restating: "If I understand, you want to know..."',
            'Say plainly that the paid price is not known yet, and what the vendor promised.',
            'Name a day you will send the number, and how.',
          ],
          solution: lines(
            'If I understand your question, you want to know the monthly cost once the trial ends.',
            "The trial is free, but I don't have the paid price yet.",
            'The vendor said they would send a quote, so I will have the number by Thursday.',
            "I'll email it to the whole team the same day.",
            'Does that work for the decision?',
          ),
          review: 'A strong answer restates the question, is plain about what is not yet known, offers what is known (the trial is free), commits to a specific day and channel, and checks that the answer is enough. It never bluffs or gets defensive.',
          after: 'Plain, calm and specific. A team trusts the person who says "not yet, by Thursday" and then delivers.',
        },
      },
      { say: `One more drill, on the slides themselves. Turn three lazy labels into three headlines that carry the point.` },
      {
        code: {
          kind: 'write',
          title: 'Headlines That Carry the Point',
          prompt: lines(
            'Three slide titles are just labels: "Survey results", "Late orders", "Next steps". Rewrite them as three one-sentence headlines.',
            '',
            'Facts: 31 of 42 surveyed customers said delivery speed matters most. Late orders fell from 14 a month to 9 after the new checklist. The request: use the checklist on all three shifts.',
            '',
            'Write exactly three sentences, one per line, with real numbers in the first two.',
          ),
          starter: 'Survey results. Late orders. Next steps.',
          tests: [
            { name: 'exactly three sentences', sentences: [3, 3] },
            { name: 'no label-style titles', lacks: '\\b(overview|introduction|background|agenda|survey results|next steps)\\b', flags: 'i' },
            { name: 'real numbers (at least four)', count: '\\d+', min: 4 },
            { name: '20 to 60 words', words: [20, 60] },
          ],
          hints: [
            'Make the first one the survey finding: how many of the 42 said what.',
            'Make the second the change in late orders, from 14 to 9.',
            'Make the third the request, not a label: what you want the team to do.',
          ],
          solution: lines(
            'Delivery speed matters most to our customers: 31 of 42 said so.',
            'Late orders fell from 14 a month to 9 after the checklist.',
            'We recommend using the checklist on all three shifts.',
          ),
          review: 'Strong headlines are complete sentences that state a finding or request, carry the real numbers from the data, and could be read alone without Marcus saying a word. The third makes a clear recommendation.',
          after: 'Read just those three lines and you already have the whole talk.',
        },
      },
      {
        note: {
          prompt: 'Think of a question you dread being asked about your own work or plans. Write it, then write your honest four-step answer.',
          example: 'Question: "Why did the project take so long?" Restate; answer with the two real causes; say what I changed; ask if that covers it.',
        },
      },
      { say: `Next unit is yours. You will carry one real ask all the way from plan to result. Start thinking about what you would like to ask for.` },
    ],
    recap: [
      'A slide carries one message, written as a full sentence, with few words and one labeled chart.',
      'Answer any question in four steps: listen, restate, answer briefly, then check it landed.',
      'Say "I don’t know yet" plainly, say what you do know, commit to a date, then deliver.',
      'For a hostile question, answer the concern under the tone and stay calm.',
    ],
    words: [
      { term: 'headline', means: 'A slide title written as a sentence that states the point.' },
      { term: 'speaker notes', means: 'Notes under a slide that only the presenter sees.' },
      { term: 'backup slide', means: 'An extra slide kept at the end in case someone asks for detail.' },
      { term: 'restate', means: 'Say the question back in your own words before answering.' },
      { term: 'park it', means: 'Politely set aside an off-topic point to handle later.' },
    ],
    homework: {
      deed: 'Make a three-slide, two-minute talk and answer three tough questions',
      how: lines(
        '1. Choose a real thing you could present: a project update, a club plan, a result from your own time log.',
        '2. Make three slides in PowerPoint or Google Slides. Each title is a full sentence with the point in it. Add at most one chart or picture per slide.',
        '3. Rehearse with a timer until it fits two minutes. Cut a point before you speed up.',
        '4. Give it to a friend and ask for three tough questions. Answer with the four steps, including one honest "I don\'t know yet" with a day.',
        '5. Save the slides and write down which question was hardest.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng301-14',
    title: 'Your Project: Plan the Ask',
    minutes: 14,
    goals: [
      'Choose a real ask that is specific, honest and within someone’s power to grant',
      'Write the ask as one sentence naming who, what and when',
      'Build a one-page plan: audience, appeals, objections and a fallback',
    ],
    steps: [
      {
        say: `Unit four is your project. One real ask, carried from plan to result in four lessons. It will be yours to keep, and you will make it in real life.`,
        board: {
          title: 'ENG 301 · Lesson 14: Plan the Ask',
          lines: [
            'The project: one real persuasive ask',
            '14 plan · 15 write and rehearse',
            '16 test and improve · 17 make it and show it',
            'Today: choose it, and plan it',
          ],
        },
      },
      { say: `Everything so far was practice on invented people. Now you persuade a real person about a real thing, and what happens afterward is yours.` },
      {
        say: `First, choosing. A good project ask has five qualities. Hold your idea up against them.`,
        board: {
          title: 'A good project ask is…',
          lines: [
            'Real: you actually want it',
            'Specific: who, what, and by when',
            'In their power: the person can really say yes',
            'Honest: nothing you would hide, no pressure tactics',
            'Safe: no money at risk, no one harmed',
          ],
        },
      },
      { say: `Some examples. A deadline extension. A meeting room for your club. A schedule change at work. A study room booked for your group.` },
      { say: `Or: a landlord repair, a fee waived, an informational chat with someone in a job you want, funding for a club event. Pick one that matters to you.` },
      {
        check: {
          ask: 'Which is the best project ask?',
          replies: [
            'Make everyone care more about recycling',
            'Ask the dean’s office to put two recycling bins in the library by October',
            'Persuade my roommate to like me better',
          ],
          right: 1,
          why: 'It names who can decide, what exactly to do, how many, and by when. The others are goals about feelings that no single yes can grant.',
        },
      },
      {
        say: `State it in one sentence: who, what, when. If you cannot, the ask is still vague. Vague asks get vague answers, and usually a polite no.`,
      },
      {
        say: `Then the plan. It is one page, and it uses everything you have learned. Here is the list, in the order to work through it.`,
        board: {
          title: 'The one-page plan',
          lines: [
            'The ask, in one sentence',
            'The decider, and their four audience answers',
            'Your three appeals: ethos, logos, pathos',
            'The three likely objections, with answers',
            'The fallback, the format and the date',
          ],
        },
      },
      { say: `Audience first, as in lesson two: what does your decider know, care about, worry about, and what can they actually do? Name them. A real person.` },
      {
        say: `Then appeals. Each needs one concrete item. Logos usually means a number you must go and gather yourself.`,
        board: {
          title: 'One concrete item for each appeal',
          lines: [
            'Ethos: why they should trust you (a record, a credential)',
            'Logos: a number, a plan or a fact you measured',
            'Pathos: one person or one picture that makes it real',
          ],
        },
      },
      {
        check: {
          ask: 'A student plans to ask for library bins. Which item is logos?',
          replies: [
            'I have organized the club recycling drive for two years',
            'A photo of one overflowing trash can by the study tables',
            'The library throws out about 40 bottles on a typical weekday, from my 3-day count',
          ],
          right: 2,
          why: 'A measured count is evidence and reasoning. The first is ethos, a credential, and the photo is pathos, a picture that makes you feel.',
        },
      },
      { say: `Objections, from lesson eight: list the three most likely, in their fair words, and write a plan for each. Then a fallback, and a date to decide by.` },
      {
        check: {
          ask: 'What makes a fallback useful in a plan?',
          replies: [
            'It lets you threaten them if they say no',
            'It says what you will do or ask next if the answer is no',
            'It replaces the need to prepare for objections',
          ],
          right: 1,
          why: 'A fallback is your next step, like asking again later with a smaller version. It keeps you calm, and it keeps the relationship in good shape.',
        },
      },
      { pause: PAUSE },
      { say: `First your ask in one sentence. Make it real: it is the one you will actually make.` },
      {
        code: {
          kind: 'write',
          title: 'The Ask in One Sentence',
          prompt: lines(
            'Write your project ask in one or two sentences: who you are asking, what exactly you want, and when. (Use a real ask, or for practice, an ask like a manager approving a four-week trial of working from the library on Wednesday mornings.)',
            '',
            'Start with "I would like..." and name a person or office. 15 to 45 words.',
          ),
          starter: 'I want to talk about the schedule.',
          tests: [
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: '15 to 45 words', words: [15, 45] },
            { name: 'names the when', uses: '\\b(by|before|on|until|every|starting|from|next|this)\\b', flags: 'i' },
            { name: 'a clear request', uses: "\\b(I would like|I['’]d like|I am asking|I['’]m asking|could I|may I)\\b", flags: 'i' },
            { name: 'not vague', lacks: '\\b(awareness|talk about|think about|support the idea|get people to care)\\b', flags: 'i' },
          ],
          hints: [
            'Start with "I would like" and name the person or office who can say yes.',
            'Say exactly what you want them to approve or do, in plain words.',
            'Add the when: a start date, a length, or a deadline.',
          ],
          solution: 'I would like my manager to approve a four-week trial of working from the library on Wednesday mornings, starting the first week of March.',
          review: 'A strong ask names who can decide, says exactly what is wanted, and gives a time frame or length. It is a request someone can say yes or no to, not a topic.',
          after: 'That is an ask a real person can answer. Keep it near you: every later step serves this one sentence.',
        },
      },
      { say: `Now the plan itself. Write it as a short paragraph covering the decider, the three appeals, the biggest objection and your answer, and your fallback.` },
      {
        code: {
          kind: 'write',
          title: 'Your One-Page Plan',
          prompt: lines(
            'Write your plan in 6 to 12 sentences (90 to 220 words). Cover: who decides and what they care about, one sentence each for your ethos, pathos and logos (use those words), the biggest objection and your answer, and your fallback if the answer is no.',
            '',
            'Use your real project, or the manager and library-Wednesday ask as practice.',
          ),
          starter: 'I will ask nicely.',
          tests: [
            { name: '6 to 12 sentences', sentences: [6, 12] },
            { name: '90 to 220 words', words: [90, 220] },
            { name: 'names ethos, pathos and logos', count: '\\b(ethos|pathos|logos)\\b', min: 3, flags: 'i' },
            { name: 'covers an objection', uses: '\\b(objection|worry|worried|concern)\\b', flags: 'i' },
            { name: 'has a fallback', uses: "\\b(fallback|if (it|that|the answer) (doesn['’]t|does not|is no)|back to|ask again|smaller)\\b", flags: 'i' },
          ],
          hints: [
            'Open with the decider: who they are and what they care about.',
            'One sentence each for ethos, pathos and logos. For logos, name the number you will gather.',
            'End with the biggest objection and your answer, and what you will ask next if the answer is no.',
          ],
          solution: lines(
            'My decider is my manager, Ray, who cares most about coverage and about deadlines being met.',
            'My ethos is two years of on-time work and no missed shifts.',
            'My logos is a log of my Wednesday mornings: I will count how many tasks I finish in the office and how many I finish at the library.',
            'My pathos is one picture: the quiet table where I finish my reports without interruptions.',
            "The biggest objection is that Ray worries I would be hard to reach, so I will promise to answer messages within 15 minutes and be on the phone at 10.",
            'If the answer is no, my fallback is to ask again for a smaller trial: two Wednesdays, with the same promise.',
            'I will send the request by email on Monday, with a quick talk on Thursday if he wants one.',
          ),
          review: 'A strong plan names a real decider and their concerns, gives one distinct ethos, logos and pathos item (with a measurement to gather for logos), states the likeliest objection and a concrete answer, offers a smaller fallback, and gives the format and timing.',
          after: 'That page is your map for the next three lessons. If you lose your way, come back to it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a project ask better when it is one sentence about a specific person and a specific yes?',
          example: 'Because a specific person can actually answer it, and a vague goal about feelings can only get a vague reply.',
        },
      },
      { say: `For homework you plan in real life. Choose your ask today, and set your decide-by date.` },
    ],
    recap: [
      'A good project ask is real, specific, in the decider’s power, honest and safe.',
      'Write the ask in one sentence: who, what, and when.',
      'The one-page plan covers the decider, three appeals, three objections and a fallback.',
      'Logos usually needs a number you go and gather yourself.',
    ],
    words: [
      { term: 'decider', means: 'The person or office who can actually say yes to your ask.' },
      { term: 'ask', means: 'The specific thing you request, stated so someone can say yes or no.' },
      { term: 'one-page plan', means: 'A short document of your audience, appeals, objections and fallback.' },
      { term: 'fallback', means: 'What you will do or ask next if the answer is no.' },
    ],
    homework: {
      deed: 'Choose my real ask and write its one-page plan',
      how: lines(
        '1. Choose a real ask that matches the five qualities: real, specific, in their power, honest, safe.',
        '2. Write the ask in one sentence: who, what, when.',
        '3. Write the decider\'s four audience answers: what they know, care about, worry about, and can do.',
        '4. Write your ethos, pathos and logos in one line each, and name the number or fact you still need to gather.',
        '5. Write three likely objections with an answer each, your fallback, how you will ask (email or in person) and your decide-by date.',
        '6. Keep the page on one sheet. It is your project file.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng301-15',
    title: 'Your Project: Write and Rehearse the Pitch',
    minutes: 14,
    goals: [
      'Write the ask as a short email or letter, ask first, in your decider’s words',
      'Open a spoken version with a hook that is concrete and honest',
      'Rehearse aloud and mark the pauses',
    ],
    steps: [
      {
        say: `Plan done. Today you write. One written version and one spoken version, because most real asks need both: an email and a conversation.`,
        board: {
          title: 'ENG 301 · Lesson 15: Write and Rehearse',
          lines: [
            'The written version',
            'The spoken version',
            'Gather your one number',
            'Rehearse out loud',
          ],
        },
      },
      { say: `Open your plan. Before you draft, make sure your logos is real. Go and get the number: count it, time it, look it up. A draft without it is hollow.` },
      {
        say: `The written version first. It follows the skeleton from lesson ten. Subject, ask, why, evidence, objection, easy yes, next step.`,
        board: {
          title: 'The written version',
          lines: [
            'Subject: the ask, in a few words',
            'Line one: the ask, with the date or length',
            'Why it helps them, with your measured number',
            'The likely worry, named, and your answer',
            'The easy yes, and a specific next step',
          ],
        },
      },
      { say: `Write to one person, in their words. If they say "room", you say "room", not "venue". Their vocabulary is a quiet form of respect.` },
      { say: `Keep it to about 150 to 200 words, or what fits on a phone screen without much scrolling. Every sentence has to earn its place.` },
      {
        check: {
          ask: 'Where should the answer to your decider’s likeliest worry go in the email?',
          replies: [
            'In the middle, named fairly before you answer it',
            'Nowhere, so you do not remind them of it',
            'In a postscript after your signature',
          ],
          right: 0,
          why: 'Raising the worry yourself shows you thought about their side, and it lets you choose the wording. Hiding it only leaves them to think of it alone.',
        },
      },
      {
        say: `Now the spoken version, for a conversation or a short talk. About one to one and a half minutes, which is roughly 130 to 200 words at a natural pace.`,
        board: {
          title: 'The spoken version',
          lines: [
            'Hook: one concrete image, number or question',
            'Up to three points, shortest last',
            'Answer the likely worry out loud',
            'Close on the ask, in one sentence',
          ],
        },
      },
      { say: `The hook is a concrete picture or number, not "Thank you for your time. Today I'd like to talk about..." That sentence has sunk many a pitch.` },
      {
        check: {
          ask: 'Which hook is best for asking to put recycling bins in the library?',
          replies: [
            'Hello, my name is Chris and I am here to talk about recycling.',
            'Yesterday I counted 43 plastic bottles in the library trash can between noon and five.',
            'Recycling is important for our planet and our community.',
          ],
          right: 1,
          why: 'It is a specific count from a real day. The others are introductions and abstractions that tell the listener nothing they can picture.',
        },
      },
      { say: `Use what you learned about the ear. Short sentences, a repeated phrase, one contrast, and numbers a listener can hold. Then say it aloud.` },
      {
        say: `Rehearse. Stand up, use your phone's timer, and mark your script. A slash for each pause. Capitals for the one line that must land.`,
        board: {
          title: 'How to rehearse',
          lines: [
            'Read it aloud, standing, three times',
            'Mark pauses with / and the key line in CAPS',
            'Time it. Cut a point before you speed up.',
            'Say the first and last lines until you do not need notes',
          ],
        },
      },
      { pause: PAUSE },
      { say: `Write your email first. If you chose a real ask, write it in real life. If you want practice, use the manager-and-library ask.` },
      {
        code: {
          kind: 'write',
          title: 'Write the Email',
          prompt: lines(
            'Write your ask as an email: a subject line starting "Subject:", the ask first, one number that supports it, the decider\'s likely worry named fairly and answered, an easy way to say yes (a trial or safety net), and a specific next step. 100 to 220 words.',
          ),
          starter: 'Hi, I was wondering if maybe we could talk about something sometime.',
          tests: [
            { name: 'a subject line', uses: '^\\s*Subject:[ \\t]*\\S[^\\n]{9,}', flags: 'im' },
            { name: '100 to 220 words', words: [100, 220] },
            { name: 'a number', uses: '\\d' },
            { name: 'names the likely worry', uses: "\\b(you may (be )?(worry|worried|wonder|concerned)|a fair (concern|worry|question)|I know|I understand|the worry)\\b", flags: 'i' },
            { name: 'an easy yes (trial or backup)', uses: '\\b(trial|backup|back up|pilot|try it|go straight back|go back)\\b', flags: 'i' },
            { name: 'no filler openings', lacks: "\\b(I was wondering if maybe|sorry to bother|just wanted to)\\b", flags: 'i' },
          ],
          hints: [
            'Subject line, then one sentence that is the ask with its length or date.',
            'One measured number, then the worry you think they have and your plan for it.',
            'End with the easy way out and one specific next step, like a ten-minute talk.',
          ],
          solution: lines(
            'Subject: Request: four-week trial of Wednesday mornings at the library',
            '',
            'Hi Ray,',
            '',
            "I'd like to work from the library on Wednesday mornings for four weeks, starting the first week of March.",
            '',
            'Over the last three Wednesdays I tracked my time: I finished 7 of my 9 report tasks before noon at the library tables, compared with 4 of 9 in the open office, where I was pulled into 6 short chats.',
            '',
            "You may worry that I'd be hard to reach. I'll answer messages within 15 minutes and be on the phone for the 10 AM check-in. Coverage at the front desk stays the same, since Dana handles it on Wednesdays.",
            '',
            "If it isn't working after four weeks, I go straight back to the office. Could we talk for ten minutes on Friday?",
            '',
            'Thanks,',
            'Alex',
          ),
          review: 'A strong email puts the ask and its length in the first line, supports it with a measured number, names the decider\'s likely worry fairly and answers it concretely, offers a clean way back, and ends with a specific next step. It is brief and in the reader\'s vocabulary.',
          after: 'Short, honest, and easy to answer. Send nothing yet. Next lesson, we test it first.',
        },
      },
      { say: `Now the opening of your spoken version. Draft only the first three or four sentences, the part that decides whether they lean in.` },
      {
        code: {
          kind: 'write',
          title: 'The Spoken Opening',
          prompt: lines(
            'Write the first 3 to 5 sentences you would say aloud for your ask. Start with a number you counted or timed (not an introduction), and end the opening by stating the ask.',
            '',
            'Use short sentences and plain words. 30 to 80 words.',
          ),
          starter: 'Hi, today I am going to talk about my idea. Thank you for your time.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '30 to 80 words', words: [30, 80] },
            { name: 'opens with something concrete (a number)', uses: '^\\s*[^.!?]*\\d', flags: '' },
            { name: 'no introduction filler', lacks: "\\b(going to talk about|today I will talk about|thank you for your time|my presentation is about)\\b", flags: 'i' },
            { name: 'states the ask', uses: "\\b(I would like|I['’]d like|I am asking|I['’]m asking|I ask|could we|may I|I want to ask)\\b", flags: 'i' },
          ],
          hints: [
            'Open with a number you counted or timed on a real day.',
            'Say what that number means for them in one short sentence.',
            'Finish the opening with the ask itself: "I would like..."',
          ],
          solution: lines(
            'Last Wednesday I finished 7 of 9 tasks by noon at the library.',
            'In the office, on a normal day, I finish 4.',
            'The difference was six interruptions.',
            "I'd like to try the library on Wednesday mornings for four weeks.",
          ),
          review: 'A strong opening starts with a specific number or picture, uses short sentences, builds one clear contrast, and ends on the ask. It skips greetings and throat-clearing.',
          after: 'Say it out loud twice. Hear the rhythm: number, number, reason, ask.',
        },
      },
      {
        explain: {
          ask: 'Explain why your written email and your spoken version should not be the same text read two ways.',
          look: ['reader', 'listener', 'short', 'repeat', 'ear'],
          model: 'A reader can reread, skim and see headings, so the email can hold a few more details and a subject line. A listener hears each word once, so the spoken version needs shorter sentences, a concrete hook, repeated key phrases and a clear close. The facts are the same, but each is built for how it will be received.',
        },
      },
      { say: `Homework: write both, then say them aloud until they feel like yours. Keep the drafts. In lesson sixteen you will test them on real people.` },
    ],
    recap: [
      'Gather your one number first, then write the email: subject, ask, why, evidence, worry, easy yes, next step.',
      'Write in the decider’s vocabulary, and keep it short enough for a phone screen.',
      'A spoken version opens with a concrete hook, makes up to three points, answers the worry and closes on the ask.',
      'Rehearse aloud, standing, with a timer. Mark pauses and the key line.',
    ],
    words: [
      { term: 'hook', means: 'A concrete opening line, like a count or a picture, that makes listeners lean in.' },
      { term: 'draft', means: 'A version of your writing that you expect to test and revise.' },
      { term: 'script', means: 'The words of a spoken piece, marked for pauses and emphasis.' },
      { term: 'next step', means: 'The specific thing you ask for at the end, such as a ten-minute talk on Friday.' },
    ],
    homework: {
      deed: 'Write my email and my spoken version, and rehearse the spoken one three times',
      how: lines(
        '1. Gather your one number (count it, time it or look it up) and write down where it came from.',
        '2. Write the email, 150 to 200 words: subject, ask first, the number, the likely worry named fairly and answered, an easy yes, a specific next step.',
        '3. Write a spoken version of about 130 to 200 words (one to one and a half minutes): a concrete hook, up to three points, the worry, the ask.',
        '4. Rehearse the spoken version standing up, three times, with a timer. Mark pauses with / and your key line in capitals.',
        '5. Save both drafts. Do not send or give anything yet.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng301-16',
    title: 'Your Project: Test It and Improve It',
    minutes: 13,
    goals: [
      'Test your pitch on a real reader and a real listener',
      'Check it for fairness, accuracy and fallacies',
      'Keep a revision log that says what changed and why',
    ],
    steps: [
      {
        say: `You have a draft. Professionals never send a first draft of anything important. Today we test yours three ways, then improve it.`,
        board: {
          title: 'ENG 301 · Lesson 16: Test and Improve',
          lines: [
            'The reader test',
            'The ear test',
            'The fairness test',
            'A revision log',
          ],
        },
      },
      {
        say: `Test one is the reader test. Hand your email to one person who is like your decider, or at least not you. Say nothing, and watch.`,
        board: {
          title: 'The reader test',
          lines: [
            'Ask: "What do you think I am asking for?"',
            'Ask: "What would you say, and why?"',
            'Ask: "Where did you get lost or bored?"',
            'Do not defend. Write down what they say.',
          ],
        },
      },
      { say: `If they cannot state your ask in their own words, the ask is not clear. That one result is worth the whole test.` },
      { say: `Do not defend your draft while they read. Explaining it means you are fixing it in their head instead of on the page.` },
      {
        check: {
          ask: 'Your test reader says, "I wasn’t sure what you wanted." What do you do?',
          replies: [
            'Explain it to them, then send it unchanged',
            'Decide they are not paying attention',
            'Rewrite the opening so the ask comes first, and test again',
          ],
          right: 2,
          why: 'If a friendly reader misses the ask, a busy decider will too. The draft needs the change, not the reader.',
        },
      },
      {
        say: `Test two is the ear test. Read your spoken version aloud, standing, to one listener or into your phone. Time it.`,
        board: {
          title: 'The ear test',
          lines: [
            'Record it, and listen back once',
            'Mark where you tripped or ran out of breath',
            'Over time? Cut a point.',
            'Count the "ums". Replace each with a pause.',
          ],
        },
      },
      {
        say: `Test three is fairness, and you run it alone. It is the one that protects your ethos. Go through three questions honestly.`,
        board: {
          title: 'The fairness test',
          lines: [
            'Is every number mine, true, and sourced?',
            'Did I state the objection in their fair words?',
            'Any fallacy? Cherry-picking, a false choice, a loaded line?',
            'Would I be comfortable if they saw how I reasoned?',
          ],
        },
      },
      { say: `Check each number against its source. If your count was 43 bottles on one day, say one day, not "every day". Precision builds trust.` },
      { say: `Then the steelman, from lesson eight: write the objection as its strongest believer would. If your answer still works, it works.` },
      {
        check: {
          ask: 'Your draft says "everyone agrees we need bins" but only your three friends said so. What is the problem?',
          replies: [
            'Nothing, because friends count as everyone',
            'It is a hasty generalization, so say "three students I asked"',
            'It is a red herring about friendship',
          ],
          right: 1,
          why: 'Three friends are not everyone. The honest version names who you asked. It is smaller, and it is believable.',
        },
      },
      { say: `Next, tighten. Cut your draft by a fifth. Delete the first sentence if it only warms up. Replace every vague word with a number or a name.` },
      {
        check: {
          ask: 'Which edit most improves a pitch email?',
          replies: [
            'Add a paragraph about your whole history with the club',
            'Delete the warm-up sentence and put the ask first',
            'Use longer words so it sounds more professional',
          ],
          right: 1,
          why: 'Busy readers want the ask first. Cutting the warm-up sharpens it, and plain words always beat impressive ones.',
        },
      },
      { say: `Keep a revision log. Each change gets a line: what you changed and what the test showed. It teaches you more than the pitch does.` },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'State the Strongest Objection',
          prompt: lines(
            'Write the objection your decider is most likely to raise, in the strongest and fairest way they would put it: 2 to 4 sentences, in their voice ("I worry that..."), with a real reason behind it.',
            '',
            'Use your real project, or the manager worrying about being hard to reach on Wednesday mornings.',
          ),
          starter: 'They will probably just say no.',
          tests: [
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'in their voice, with a worry', uses: "\\b(I worry|I['’]m worried|I am worried|my concern|my worry|I['’]m concerned|I am concerned)\\b", flags: 'i' },
            { name: 'gives a real reason', uses: '\\b(because|since|if|when|last time|so)\\b', flags: 'i' },
            { name: 'fair, with no sneer', lacks: '\\b(lazy|silly|stupid|ridiculous|pointless|just|obviously)\\b', flags: 'i' },
          ],
          hints: [
            'Write it as the decider would say it: "I worry that..."',
            'Give the reason behind the worry, something real and specific.',
            'Keep it fair: no sneers, no "just", nothing you would not say to their face.',
          ],
          solution: lines(
            `I worry that if you're out of the office on Wednesday mornings, I won't be able to reach you when something urgent comes up.`,
            `Last quarter a client call was missed because two people were out at once, and I don't want that to happen again.`,
          ),
          review: 'A strong statement is in the decider\'s voice, names a real, specific reason (a past event, a real risk), and is fair enough that the decider would say, "yes, that is exactly it". It contains no sneer, no mockery and no weak version.',
          after: 'Now check your draft: does it answer that worry in plain words and with a plan? If not, revise it.',
        },
      },
      { say: `Write your revision log from the real tests. Be specific: what the test showed, what you changed, and why that fixes it.` },
      {
        code: {
          kind: 'write',
          title: 'Your Revision Log',
          prompt: lines(
            'Write your revision log in 4 to 8 sentences. Record at least three changes you made to your pitch after testing it, using words like "changed", "cut", "added", "moved" or "replaced", and say why each helped using "because" or "so".',
            '',
            'Use your real tests, or for practice, imagine a test reader who missed the ask.',
          ),
          starter: 'I fixed it.',
          tests: [
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'at least three changes', count: '\\b(changed|cut|added|moved|replaced|rewrote|shortened|deleted)\\b', min: 3, flags: 'i' },
            { name: 'a reason for each (at least three)', count: '\\b(because|so that|since|so)\\b', min: 3, flags: 'i' },
            { name: 'mentions what the test showed', uses: '\\b(reader|listener|test|timed|recorded|said|asked)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what the reader test showed, in their words.',
            'Say what you changed, such as moving the ask to the first line, and why.',
            'Add a change from the ear test and one from the fairness test, each with a "because".',
          ],
          solution: lines(
            `My reader said she wasn't sure what I wanted, so I moved the ask to the first line because a busy reader may stop at the top.`,
            `I cut the warm-up sentence and shortened the email by about 40 words, since it ran too long for one phone screen.`,
            `When I recorded the spoken version, I tripped on the third sentence, so I replaced it with two short ones.`,
            `I changed "everyone agrees" to "three students I asked", because the fairness test showed I had only asked three people.`,
            `I added a fallback sentence so the ask still works if the answer is no.`,
          ),
          review: 'A strong log names the test that revealed each problem, the specific change, and why it helps. It is honest about faults, including an unfair or inflated claim it caught.',
          after: 'Save the log. In an interview, it is proof that you improve your own work.',
        },
      },
      {
        note: {
          prompt: 'What was the most surprising thing your test reader or listener told you? Write what they said and what you changed because of it.',
          example: 'My friend said my second paragraph was about me, not about my manager. I rewrote it around what my manager cares about.',
        },
      },
      { say: `Next time, you make the ask. Between now and then, finish your revisions and choose when you will send it.` },
    ],
    recap: [
      'Test with a reader who says what they think you are asking, and do not defend your draft.',
      'The ear test: read it aloud, time it, mark where you trip, and cut a point if it runs long.',
      'The fairness test: every number true and sourced, the objection stated fairly, no fallacies.',
      'Keep a revision log: what the test showed, what you changed and why.',
    ],
    words: [
      { term: 'reader test', means: 'Giving a draft to someone and asking what they think you want, without explaining.' },
      { term: 'ear test', means: 'Reading your spoken version aloud, timed, to find trips and long spots.' },
      { term: 'fairness test', means: 'Checking your numbers, your statement of the objection and your reasoning for fairness.' },
      { term: 'revision log', means: 'A short record of each change you made to a draft and why.' },
      { term: 'tighten', means: 'Cut a draft shorter by removing warm-ups and vague words.' },
    ],
    homework: {
      deed: 'Test my pitch on a reader and a listener, then revise it and keep a log',
      how: lines(
        '1. Give your email to one person without explaining it. Ask: what do you think I am asking, what would you say, where did you get lost? Write down their answers.',
        '2. Read your spoken version aloud, standing, and record it. Time it, and mark where you tripped.',
        '3. Run the fairness test alone: check each number against its source, write the strongest version of the objection, and look for any fallacy.',
        '4. Revise both versions: put the ask first, cut about a fifth, replace vague words with numbers or names.',
        '5. Write your revision log: at least three changes, each with what the test showed and why you changed it.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng301-17',
    title: 'Your Project: Make the Ask and Show It',
    minutes: 14,
    goals: [
      'Make the ask in real life, follow up, and record the result honestly',
      'Turn the project into one honest résumé bullet and a sixty-second interview story',
      'Choose what to practice and study next',
    ],
    steps: [
      {
        say: `The last lesson of the unit, and the one that matters most. You make the ask. Then you show what you made, and what you learned from it.`,
        board: {
          title: 'ENG 301 · Lesson 17: Make the Ask and Show It',
          lines: [
            'Make the ask, at a good moment',
            'Follow up, and record the result',
            'Show it: portfolio, résumé, interview',
            'What to practice next',
          ],
        },
      },
      {
        say: `First, timing, which is kairos. Pick a moment when your decider is not rushed or upset. Early in the week, outside a crisis, is usually better.`,
      },
      { say: `Send the email, or ask in person, whichever fits. For an in-person ask, you can send the email first and talk afterward, or the other way around.` },
      {
        say: `Whatever the answer is, you gain. A yes is a result. A no teaches you something. And a "not yet" is a date to come back to.`,
        board: {
          title: 'Three answers, three next steps',
          lines: [
            'Yes: confirm it in writing, then do what you promised',
            'No: thank them, and ask what would change the answer',
            'Not yet: ask when to come back, and put it in your calendar',
          ],
        },
      },
      {
        check: {
          ask: 'Your decider says yes. What is the best next step?',
          replies: [
            'Say thanks and do nothing until they remind you',
            'Confirm what was agreed in a short email, and do what you promised',
            'Ask for something bigger right away',
          ],
          right: 1,
          why: 'A written confirmation prevents mix-ups, and keeping your promise is what earns the next yes. Asking for more at once can sour a win.',
        },
      },
      { say: `If it is a no, thank them for their time, and ask what would change it. The answer is the most useful thing you will take from the project.` },
      { say: `Always follow up with thanks, whatever happened. It takes one line, and it is what people remember about you.` },
      {
        say: `Record the result honestly, win or not. A project that ended in a no, honestly told, is better than a win that is inflated.`,
        board: {
          title: 'Your portfolio one-pager',
          lines: [
            'The ask, in one sentence',
            'The decider, and what they cared about',
            'Your three appeals, and one objection with your answer',
            'The result, and the date',
            'What you would change next time',
          ],
        },
      },
      { say: `Put that on a single page: your ask, the pitch, and the result. It is proof that you can persuade a real person for a real purpose.` },
      {
        check: {
          ask: 'Your ask was turned down. How should your portfolio page handle it?',
          replies: [
            'Leave it out and make up a better project',
            'Say it was approved, since they were nearly persuaded',
            'Report the no honestly, and say what you learned and would change',
          ],
          right: 2,
          why: 'An honest no with a clear lesson shows judgment and maturity. Claiming a win you did not get is a lie, and any interviewer can ask a follow-up.',
        },
      },
      {
        say: `Now your résumé. One bullet: a strong verb, what you did, a number, and the result. Everything true. Nothing about "responsible for".`,
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + number + result',
            '"Persuaded the dean\'s office to add 2 library recycling bins',
            ' by presenting a one-page case with a 3-day trash count"',
            'Not won? "Pitched…, and learned…" is honest and still strong.',
          ],
        },
      },
      {
        say: `For an interview, tell it as a story: the situation, what you did, and the result. About sixty seconds. Say what you did, not what "we" did.`,
        board: {
          title: 'A sixty-second story',
          lines: [
            'Situation: what needed to change, and for whom',
            'Task: what you set out to do',
            'Action: what you did (plan, draft, test, ask)',
            'Result: what happened, with a number if you can',
          ],
        },
      },
      { pause: PAUSE },
      { say: `Let's write the bullet first. Use your real project, or the library recycling example if you want practice.` },
      {
        code: {
          kind: 'write',
          title: 'The Résumé Bullet',
          prompt: lines(
            'Write one résumé bullet (one or two sentences) about your project: start with a strong verb, say what you did, include a number, and state the result or what you learned. No "responsible for" or "helped with".',
            '',
            '14 to 40 words. Use your real project, or: a three-day bottle count, a one-page case, and a request for two recycling bins.',
          ),
          starter: 'Responsible for helping with a project.',
          tests: [
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: '14 to 40 words', words: [14, 40] },
            { name: 'includes a number', uses: '\\d' },
            { name: 'no weak phrases', lacks: '\\b(responsible for|helped with|worked on|duties included|assisted with)\\b', flags: 'i' },
            { name: 'starts with an action verb', uses: '^\\s*(Persuaded|Pitched|Proposed|Presented|Negotiated|Secured|Convinced|Wrote|Led|Gathered|Analyzed|Designed|Organized|Requested|Built)\\b', flags: '' },
          ],
          hints: [
            'Begin with a past-tense verb like Persuaded, Pitched or Presented.',
            'Say what you made or did, and put a real number in it: a count, a number of people, a length of time.',
            'End with the result, or what you learned if it was a no.',
          ],
          solution: `Pitched the dean's office on two library recycling bins, using a three-day count of 126 discarded bottles and a one-page plan, and learned to answer cost objections up front.`,
          review: 'A strong bullet starts with a precise past-tense verb, says what was done with a real number, and ends in a result or a lesson. It is true, specific, and avoids vague phrases like "responsible for" or "helped with".',
          after: 'One line a hiring manager can read in four seconds, and every word of it true.',
        },
      },
      { say: `Now the story. Tell it in the first person, with the four parts, and end on a result or a lesson. Write it as you would speak it.` },
      {
        code: {
          kind: 'write',
          title: 'The Sixty-Second Story',
          prompt: lines(
            'Write your project as an interview answer to "Tell me about a time you persuaded someone." Cover the situation, what you set out to do, what you did (plan, draft, test, ask), and the result. Say "I", not "we".',
            '',
            '5 to 9 sentences, 70 to 170 words. Use your real project, or the recycling ask for practice.',
          ),
          starter: 'I am good at persuasion.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'speaks in the first person', count: '\\bI\\b', min: 3 },
            { name: 'includes a number', uses: '\\d' },
            { name: 'ends with a result or lesson', uses: '\\b(result|in the end|as a result|that led to|I learned|so they|they agreed|they said)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the situation in one or two sentences: what needed to change and for whom.',
            'Say what you did in order: gathered a number, wrote a draft, tested it on a reader, then asked.',
            'End with what happened, including a number if you can, and one thing you learned.',
          ],
          solution: lines(
            'The library trash cans were full of bottles, and there was nowhere to recycle them.',
            'I decided to ask the dean\'s office for two recycling bins.',
            'First, I counted discarded bottles for three days and found 126.',
            'Then I wrote a one-page case that opened with that number, and answered the worry about cost by pointing to the free pickup.',
            'I tested the draft on a friend, who said I buried the ask, so I moved it to the first line.',
            'I sent it on a Monday and followed up with thanks.',
            'In the end the office agreed to a one-month trial of two bins.',
            'I learned that a specific number and an easy yes do most of the persuading.',
          ),
          review: 'A strong story gives a quick situation, a clear goal, the specific actions taken in order (measure, draft, test, ask), and a concrete result or an honest lesson. It uses "I", keeps to about a minute, and does not exaggerate.',
          after: 'That is a story an interviewer remembers: a real number, a real change after testing, and an honest result.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what this project taught you about persuading a real person.',
          look: ['audience', 'number', 'objection', 'test', 'honest'],
          model: 'It taught me to start from what the other person cares about, to gather a real number instead of guessing, to answer their worry before they raise it, and to test my draft on someone before sending it. Staying honest, even when the answer was no, made the whole thing worth more than the result.',
        },
      },
      {
        say: `What next? ENG 302 reads great works to see how the masters did it, and ENG 303 is your portfolio. Outside class, try a debate club or Toastmasters.`,
      },
      { say: `Practice is the whole secret. Make one small ask every week, and test one thing about how you said it. Thank you, and good luck out there.` },
    ],
    recap: [
      'Make the ask at a calm moment, then follow up with thanks and record the result honestly, win or not.',
      'Yes: confirm in writing. No: ask what would change it. Not yet: ask when to come back.',
      'A portfolio page, one résumé bullet and a sixty-second story turn the project into proof.',
      'Practice with one small, honest ask a week. Study great speeches in ENG 302 and keep speaking.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your work that shows what you can do.' },
      { term: 'résumé bullet', means: 'One line: a verb, what you did, a number and the result.' },
      { term: 'STAR story', means: 'An interview answer in four parts: situation, task, action, result.' },
      { term: 'follow-up', means: 'A short message afterward, such as thanks or a confirmation.' },
      { term: 'result', means: 'What actually happened, told honestly, win or not.' },
    ],
    homework: {
      deed: 'Make my real ask, follow up, and write my portfolio page, bullet and story',
      how: lines(
        '1. Make your ask: send the email, or ask in person, at a calm moment. Keep the date.',
        '2. Follow up with a thank-you, whatever the answer. If it is a yes, confirm it in writing. If it is a no, ask what would change it.',
        '3. Write your portfolio one-pager: the ask, the decider, your appeals and one objection with your answer, the result, and what you would change.',
        '4. Write one honest résumé bullet (verb, action, number, result) and a 60-second interview story, then say the story aloud once.',
        '5. Save all of it in one folder with your plan, drafts and revision log. That folder is your project.',
      ),
      link: 'https://www.toastmasters.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A tenant leader opens: "I\'ve handled repairs in this building for eight years, and I know every pipe in it." Which appeal is she mostly using?',
    replies: [
      'Logos, because she gives a number of years',
      'Ethos, because it builds trust in her as the speaker',
      'Pathos, because it stirs the audience\'s feelings',
      'Kairos, because it is about the timing of repairs',
    ],
    right: 1,
    why: 'Ethos is the audience\'s trust in the speaker. Her experience is offered as a reason to trust what she says next, not as an argument from the numbers.',
  },
  {
    ask: 'You ask for a raise the week after you saved the company\'s biggest client, not during a round of layoffs. Which idea are you using well?',
    replies: ['Ethos', 'Logos', 'Kairos', 'Pathos'],
    right: 2,
    why: 'Kairos is timing: the right moment. The same words land very differently after a win than in the middle of layoffs.',
  },
  {
    ask: 'Which four parts make up the rhetorical situation the lessons teach you to map?',
    replies: [
      'Hook, points, proof and close',
      'Problem, solution, proof and ask',
      'Ethos, pathos, logos and kairos',
      'Speaker, audience, purpose and context',
    ],
    right: 3,
    why: 'Every message lives in a rhetorical situation: who speaks, who listens, what the speaker wants, and the when and where around the words.',
  },
  {
    ask: 'You rewrite the same request for your manager and then for your coworkers. By the lessons, what may change between the two versions?',
    replies: [
      'The order and the words, but never the facts',
      'The facts, so each group hears what it wants',
      'Nothing; a good message works for everyone',
      'Only the length, never the order or wording',
    ],
    right: 0,
    why: 'Tailoring to an audience changes what comes first and how it is said. Changing the facts is no longer persuasion; it is deception.',
  },
  {
    ask: '"Don\'t trust his budget plan. He can\'t even keep his own car clean." Which fallacy is this?',
    replies: ['Straw man', 'Ad hominem', 'False dilemma', 'Post hoc'],
    right: 1,
    why: 'Ad hominem means "to the person." It attacks the man making the argument instead of answering the budget plan itself.',
  },
  {
    ask: '"If we let students choose one song at lunch, soon they\'ll be running the whole school." Which fallacy is this?',
    replies: ['Hasty generalization', 'Appeal to popularity', 'Slippery slope', 'Straw man'],
    right: 2,
    why: 'A slippery slope claims one small step slides all the way to disaster, without showing why each step must follow the last.',
  },
  {
    ask: '"I met two rude drivers from that town last week, so people from there are rude." Which fallacy is this?',
    replies: ['Post hoc', 'Ad hominem', 'False dilemma', 'Hasty generalization'],
    right: 3,
    why: 'A hasty generalization draws a broad rule from far too few cases. Two drivers tell you nothing about a whole town.',
  },
  {
    ask: 'By the lessons, what should the close of a speech do?',
    replies: [
      'Sum up, call back to the hook, and ask for one action',
      'Introduce a new fourth point to end strong',
      'Thank the audience and give your name and title',
      'Apologize for running long and list your sources',
    ],
    right: 0,
    why: 'A close sums up the points, calls back to the opening hook so the speech feels whole, and asks the audience for one clear action.',
  },
  {
    ask: 'When do the lessons say to take audience questions during a talk?',
    replies: [
      'At the very start, before your hook',
      'Before your final line, so you end on your close',
      'Only after you have said your closing line',
      'Whenever someone raises a hand, mid-point',
    ],
    right: 1,
    why: 'Take questions before your final line. Then a hard or off-topic question is not the last thing heard: you end on your own close.',
  },
  {
    ask: 'About how many words fit in a thirty-second pitch?',
    replies: ['About 25 words', 'About 150 words', 'About 75 words', 'About 300 words'],
    right: 2,
    why: 'Most people speak about 130 to 150 words a minute, so thirty seconds is roughly seventy-five words. Every word has to earn its place.',
  },
  {
    ask: 'A gym\'s ad shows smiling members and lists its classes, but gives no price and no word on canceling. What does the teardown say about this?',
    replies: [
      'An ad is too short to judge, so skip the teardown',
      'The smiling faces are its strongest proof',
      'Only what an ad says can be analyzed',
      'What a message leaves out often tells you the most',
    ],
    right: 3,
    why: 'One of the teardown\'s five questions is what is left out. Missing price and cancellation terms are often the most telling part of an offer.',
  },
  {
    ask: 'Told he should recycle more, a coworker answers, "You drove here alone today, so don\'t lecture me." Which fallacy is this?',
    replies: ['Tu quoque', 'Circular reasoning', 'False authority', 'Loaded question'],
    right: 0,
    why: 'Tu quoque, "you too," dodges a point by pointing at the accuser\'s own faults. Even if true, it does not answer whether he should recycle.',
  },
  {
    ask: 'A quarterly report shows only the three best months of sales and leaves the other nine out. Which fallacy is this?',
    replies: ['Red herring', 'Slippery slope', 'Cherry-picking', 'Appeal to popularity'],
    right: 2,
    why: 'Cherry-picking shows only the evidence that helps your side. Showing the whole record is more honest, and it makes a claim stronger.',
  },
  {
    ask: 'Your draft says, "You\'re right that it costs more, but it is worth it." Why do the lessons warn about that "but"?',
    replies: [
      'It is grammatically wrong in formal writing',
      'It erases the concession; use "and" or a new sentence',
      'It makes the sentence too long for a listener',
      'It should be replaced with "however" in every case',
    ],
    right: 1,
    why: '"But" tells the listener to forget what came before it, so the fair concession is undone. "And," or a fresh sentence, keeps it standing.',
  },
  {
    ask: 'In a speech, which way of giving a figure will a listener catch on one hearing?',
    replies: [
      'Exactly 32.7 percent of 1,846 households',
      'A ratio of 604 to 1,846 households',
      'Thirty-two point seven percent, as measured',
      'About one household in three',
    ],
    right: 3,
    why: 'A listener hears each word once. Rounded numbers and simple fractions are caught on the first hearing; exact decimals slip past.',
  },
  {
    ask: 'By the lessons, what four things does a manager silently ask about any request you bring?',
    replies: [
      'What you want, why it helps me, what it costs, how we will know',
      'Who else agrees, how long you have worked here, and what you earn',
      'Whether it is popular, urgent, new and approved already',
      'What the team thinks, what HR says, what IT says, and when',
    ],
    right: 0,
    why: 'Answer those four questions, with the ask first and a number you measured yourself, and the manager can say yes quickly.',
  },
  {
    ask: 'Before you negotiate the rent on a lease, what three things do the lessons say to prepare?',
    replies: [
      'A bluff, a deadline and a threat to leave',
      'A long speech, a list of complaints and a lawyer',
      'A number, a reason for it, and a fallback',
      'Only your highest number, so you can split the difference',
    ],
    right: 2,
    why: 'Prepare a researched number, one reason behind it, and a fallback if they say no. Never bluff: it costs you the other side\'s trust.',
  },
  {
    ask: 'You have two versions of a flyer and cannot agree which persuades better. What do the lessons suggest?',
    replies: [
      'Choose the one with more exclamation points',
      'Ask your friends which one they like better',
      'Combine both into one longer flyer',
      'Test both versions and count the results',
    ],
    right: 3,
    why: 'Test two versions and count what happens, such as sign-ups for each, rather than guessing what persuades.',
  },
  {
    ask: 'During a presentation you are asked something you cannot answer yet. What do the lessons say to do?',
    replies: [
      'Make your best guess and say it confidently',
      'Say "I don\'t know yet," share what you do know, and commit to a date',
      'Change the subject to a question you can answer',
      'Ask the person to save it for a private meeting',
    ],
    right: 1,
    why: 'Say "I don\'t know yet" plainly, give what you do know, promise an answer by a date, and then deliver it. That builds trust; a bluff loses it.',
  },
  {
    ask: 'The dean\'s office hears your project ask and says, "Not yet." What is the best reply, by the lessons?',
    replies: [
      'Ask when would be a good time to come back',
      'Ask again right away, more firmly',
      'Treat it as a no and drop the project',
      'Go over the dean\'s head the same day',
    ],
    right: 0,
    why: 'A yes is confirmed in writing; a no gets a question about what would change it; a "not yet" gets a question about when to come back.',
  },
];
