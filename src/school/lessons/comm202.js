// COMM 202 — Small Group & Team Communication. Professor Priya Venkataraman, the Speaking
// Hall (the Herald House). How groups form and work (stages, roles, norms, what goes wrong),
// running a short, useful meeting, deciding fairly and disagreeing well, and leading and
// joining a team. Its stations: 0 the demonstration table, 1 the lectern, 2 the listeners’
// seats (here, a team at work that he watches). The people: Wen and Fatima. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'comm202-1',
    title: 'How groups form and work',
    minutes: 12,
    goals: [
      'Name the four stages most teams pass through, and what each feels like',
      'Tell task roles from the roles that hold a group together',
      'Spot social loafing, groupthink and a dominating member, and say what helps',
    ],
    steps: [
      {
        say: 'Welcome back. In COMM 101 you learned to speak to a room. Now we look at the room talking to itself. Almost every job is a team job.',
        board: {
          title: 'COMM 202 · Lesson 1: How groups work',
          lines: [
            'A group is people who depend on each other for a goal',
            'Teams move through stages',
            'Members play roles, spoken and unspoken',
            'Every group grows norms: its own rules',
          ],
        },
      },
      { say: 'First, a plain definition. Five people waiting at a bus stop are a crowd. Five people who need each other to finish a project are a group.' },
      {
        say: 'Next, a map. In 1965 a psychologist named Bruce Tuckman described stages that small groups tend to pass through. He later added a fifth.',
        board: {
          title: 'Tuckman’s stages',
          lines: [
            'Forming: polite, unsure, looking to a leader',
            'Storming: disagreement over roles, goals, methods',
            'Norming: agreements settle, trust grows',
            'Performing: the team works well together',
            'Adjourning: the work ends and the group breaks up',
          ],
        },
      },
      { say: 'Here is what surprises students. Storming is normal. A team that never disagrees is usually either hiding something or not yet doing real work.' },
      {
        check: {
          ask: 'Week two of a class project. Three teammates argue about who is writing which section and what the grade goal is. Which stage is this?',
          replies: [
            'Forming, because they have just met',
            'Storming, because they are working out roles and goals',
            'Performing, because they are talking a lot',
          ],
          right: 1,
          why: 'Arguing over roles and goals is the mark of storming. It is not a failure. Teams that talk it through move on to norming, and those that avoid it stay stuck.',
        },
      },
      {
        say: 'Now roles. Researchers who study groups sort the things members do into two kinds. Both are needed, and a healthy team has both.',
        board: {
          title: 'Two kinds of roles',
          lines: [
            'Task roles: get the work done',
            '  (starts ideas, gathers facts, summarizes, checks)',
            'Maintenance roles: keep people working together',
            '  (encourages, eases tension, invites quiet members)',
          ],
        },
      },
      { say: 'Picture a team where everyone gathers facts and nobody checks on the others. The work might get done once, and the team will not last a semester.' },
      {
        check: {
          ask: 'In a meeting, Dana says, “We have not heard from Priyanka yet. Priyanka, what do you think?” Which kind of role is Dana playing?',
          replies: [
            'A maintenance role, she is inviting a quiet member in',
            'A task role, she is summarizing the work',
            'No role, since she changed the subject',
          ],
          right: 0,
          why: 'Inviting a quiet person in looks after the group itself, not the task. It is a maintenance role, and it is one of the most useful things a member can do.',
        },
      },
      { say: 'Next, norms. A norm is a rule the group follows without writing it down: do we show up early, do we answer messages at night, can we say “I disagree”?' },
      { say: 'Norms form fast, in the first meetings, planned or not. So a team should say its norms out loud before bad ones set like cement.' },
      {
        say: 'Now three problems you will meet. They have names, and a name makes them easier to handle.',
        board: {
          title: 'Three common problems',
          lines: [
            'Social loafing: members give less effort in a group',
            'Groupthink: a team agrees too fast to protect harmony',
            'Dominating: one voice takes most of the airtime',
          ],
        },
      },
      { say: 'Social loafing grows when no one knows who did what. Fix it with clear owners and visible work.' },
      { say: 'Groupthink eases when someone is asked to argue the other side, and when leaders speak last.' },
      {
        say: 'Size matters too. Every person you add adds more pairs who must stay in touch. The formula for pairs among n people is n times n minus one, over two.',
        board: {
          title: 'Lines of communication',
          lines: [
            'Pairs = n × (n − 1) ÷ 2',
            '3 people: 3 × 2 ÷ 2 = 3 pairs',
            '4 people: 4 × 3 ÷ 2 = 6 pairs',
            '5 people: 5 × 4 ÷ 2 = 10 pairs',
          ],
        },
      },
      {
        solve: {
          title: 'Pairs in a bigger team',
          prompt: 'A project team grows from 5 people to 8. How many pairs of people can talk to each other on the 8-person team? Use pairs = n × (n − 1) ÷ 2.',
          answer: 28,
          unit: 'pairs',
          hints: [
            'Plug n = 8 into the formula: 8 × (8 − 1) ÷ 2.',
            '8 × 7 = 56. Then divide by 2.',
          ],
          solution: 'Pairs = 8 × 7 ÷ 2 = 56 ÷ 2 = 28. The 5-person team had 10 pairs, so three more people nearly tripled the connections to keep up.',
          after: 'That is why small teams move faster. Many teams stay at about five to seven people for this reason.',
        },
      },
      {
        lab: {
          title: 'Watch a team at work',
          at: 2,
          intro: 'Come sit with the listeners. Four students are planning a poster. Don’t speak, just watch and note what each person does.',
          steps: [
            {
              do: 'Listen to the first five minutes',
              see: 'Everyone is polite. Marcus keeps saying, “Whatever the group wants.” Nobody picks a topic, and two people look at the clock.',
            },
            {
              do: 'Name the stage you are seeing',
              ask: 'Polite, unsure, waiting for someone to take charge. Which stage is this?',
              replies: ['Forming', 'Storming', 'Performing'],
              right: 0,
              why: 'Politeness, hedging and looking to someone else to lead are signs of forming. The group has not yet tested its roles or argued about its goals.',
            },
            {
              do: 'Watch Jules take over',
              see: 'Jules says, “I will draw it, Lena writes, Marcus finds sources,” and talks for most of the next ten minutes. Lena’s arms are crossed. Marcus stops speaking.',
            },
            {
              do: 'Decide what Jules is missing',
              ask: 'Which move would help this team most right now?',
              replies: [
                'Jules asks Lena and Marcus how they want to split the work',
                'Lena and Marcus quietly do what Jules says',
                'The group stops meeting for a week',
              ],
              right: 0,
              why: 'Jules is doing task roles and skipping maintenance. Asking the others invites them in, and people follow plans they helped make.',
            },
          ],
          record: 'In your own words: which team problem did you see, and what is one thing a member could say to fix it?',
          after: 'You just did what good team members do: you read the room before reacting to it.',
        },
      },
      {
        note: {
          prompt: 'Think of a group you have been in. Which stage was it in most of the time, and which role did you usually play?',
          example: 'A group project last year stayed in storming. I mostly played the summarizer and never asked anyone how they felt.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A group depends on each other for a goal. Most pass through forming, storming, norming and performing, and storming is normal.',
      'Task roles get the work done; maintenance roles keep people working together. Healthy teams need both.',
      'Norms form fast. Say yours out loud early. Watch for loafing, groupthink and one dominating voice.',
      'Pairs among n people = n × (n − 1) ÷ 2, so each added member adds many more connections.',
    ],
    words: [
      { term: 'group', means: 'people who depend on one another to reach a shared goal' },
      { term: 'storming', means: 'the stage where members disagree over roles, goals and methods' },
      { term: 'norm', means: 'an unwritten rule a group follows, such as being on time' },
      { term: 'task role', means: 'a member’s action that helps the group get its work done' },
      { term: 'maintenance role', means: 'a member’s action that keeps the group’s relationships healthy' },
      { term: 'social loafing', means: 'giving less effort in a group than you would alone' },
      { term: 'groupthink', means: 'agreeing too quickly to keep peace, without testing the idea' },
    ],
    homework: {
      deed: 'Watch a real team meeting and note the roles you see',
      how: 'Sit in on any group for 15 minutes: a class project, a club, a family decision, or a recorded meeting. On paper, list each person and one task or maintenance role you saw them play. Then write which Tuckman stage the group seemed to be in and the one thing you saw that helped or hurt most.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'comm202-2',
    title: 'Running a meeting that gets results',
    minutes: 13,
    goals: [
      'Decide whether a meeting is needed and what it must produce',
      'Build an agenda with times and owners and give the meeting three roles',
      'Close with action items: who, what, by when',
    ],
    steps: [
      {
        say: 'Nearly everyone has sat through a bad meeting. Today you learn to run a good one. People who can do this get noticed fast.',
        board: {
          title: 'COMM 202 · Lesson 2: Meetings',
          lines: [
            'First ask: do we need a meeting at all?',
            'Know the outcome you want before it starts',
            'An agenda with times and owners',
            'Close with who does what by when',
          ],
        },
      },
      { say: 'Start with the question most people skip. Should this be a meeting? If you only need to share information, a short message often does it better.' },
      { say: 'A meeting earns its place when you need a decision, a problem solved together, or people who must hear each other. Those are things text does badly.' },
      {
        say: 'Next, the outcome. Finish this sentence before you invite anyone: “When we leave, we will have ___.” Make it a result, not a topic.',
        board: {
          title: 'Topic versus outcome',
          lines: [
            'Topic: “Website update”',
            'Outcome: “We choose the new homepage design”',
            'Topic: “Budget”',
            'Outcome: “We agree on a $500 cap for the event”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a meeting outcome rather than a topic?',
          replies: [
            'Discuss the new schedule',
            'Choose which of two shift schedules we will use next month',
            'Team updates',
            'Talk about the schedule problems',
          ],
          right: 1,
          why: 'An outcome is something you can check at the end: did we choose or not? The others name a subject but not a result, so they can run forever.',
        },
      },
      { say: 'Now the agenda. An agenda is a short list of what you will cover, in order. Send it before the meeting so people can prepare.' },
      {
        say: 'A good agenda item has three things: the question, who leads it, and a time box, the minutes it gets. Total the minutes and make sure they fit.',
        board: {
          title: 'A short agenda',
          lines: [
            '2:00 Goal: pick poster design (Maya) · 2 min',
            '2:02 Two options and costs (Ben) · 8 min',
            '2:10 Discuss and decide (Maya) · 10 min',
            '2:20 Action items (Ana) · 5 min',
          ],
        },
      },
      { say: 'Notice the decision comes before time runs out, and the last five minutes belong to actions. Bad meetings run out of time before anyone decides.' },
      {
        say: 'Give the meeting three roles. They are small jobs, and one person can hold two in a small group.',
        board: {
          title: 'Three jobs',
          lines: [
            'Facilitator: guides the talk, keeps it on the agenda',
            'Timekeeper: calls the time, as Fatima does here',
            'Note taker: records decisions and action items',
          ],
        },
      },
      { say: 'The facilitator has a quiet superpower: “Let’s put that in the parking lot.” It honors the idea, saves it for later and keeps the meeting on track.' },
      { say: 'Here is a number that changes behavior. Every meeting has a price, and you can work it out in one line.' },
      {
        solve: {
          title: 'What a meeting costs',
          prompt: 'Eight people attend a 1.5-hour meeting. Their time is worth an average of $40 an hour each. What is the cost of that meeting in dollars of time?',
          answer: 480,
          unit: 'dollars',
          hints: [
            'Cost = people × hours × dollars per hour.',
            '8 × 1.5 = 12 person-hours. Then multiply by $40.',
          ],
          solution: 'Person-hours = 8 × 1.5 = 12. Cost = 12 × $40 = $480. Cut the meeting to 45 minutes and you save $240 of time.',
          after: 'Seeing the price makes people ask a good question: is this meeting worth $480?',
        },
      },
      { say: 'Silence in a meeting is not agreement. A good facilitator asks quiet people directly, and asks the loudest person to speak last on a hard question.' },
      {
        check: {
          ask: 'A meeting runs long because three people keep returning to an old topic. What should the facilitator do?',
          replies: [
            'Let it run, since every opinion matters',
            'Put the topic in the parking lot, promise a time to return to it, and move on',
            'End the meeting immediately without a decision',
          ],
          right: 1,
          why: 'Parking an item in the lot respects the speaker and protects the agenda. Letting it run robs the decision item; ending with no decision wastes everyone’s time.',
        },
      },
      {
        say: 'Last piece, the close. Every meeting should end with action items: who will do what, by when. “We should look into that” is not an action item.',
        board: {
          title: 'An action item',
          lines: [
            'WHO: a named person, not “the team”',
            'WHAT: a clear task you could check was done',
            'WHEN: a date and, if it helps, a time',
            'Example: Ben sends two quotes by Friday at noon.',
          ],
        },
      },
      {
        lab: {
          title: 'Fix a messy agenda',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a real agenda from a club that cannot finish a meeting. Help me fix it.',
          steps: [
            {
              do: 'Read the club’s agenda',
              see: 'Card one says “Fundraiser.” Card two says “Other stuff.” Card three says “Budget.” No names, no times, and the meeting is “as long as it takes.”',
            },
            {
              do: 'Pick the best rewrite of card one',
              ask: 'Which rewrite of “Fundraiser” helps the meeting most?',
              replies: [
                'Decide the date and the leader of the bake sale (Sam, 10 min)',
                'Fundraiser ideas, everyone welcome',
                'Fundraiser, all day',
              ],
              right: 0,
              why: 'It has a decision, a named lead and a time box. People can prepare, and the group can tell whether it succeeded.',
            },
            {
              do: 'Time-box the whole meeting to 30 minutes',
              see: 'You write 10, 10 and 5 minutes for the three items, then 5 for action items. The meeting now has a finish line, and the room breathes out.',
            },
            {
              do: 'Check the final action items',
              ask: 'Which is a proper action item?',
              replies: [
                'We should probably order the flyers',
                'Someone will handle the budget soon',
                'Priya orders 50 flyers by Thursday',
              ],
              right: 2,
              why: 'It has a who, a what and a when. The others are wishes: no one owns them, so they usually slip.',
            },
          ],
          record: 'In your own words: what is one meeting you attend that needs an outcome, a time box or a named owner?',
          after: 'Those four changes cost nothing, and they turn a meeting people dread into one they thank you for.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend what an agenda should contain and why action items matter, in your own words.',
          look: ['outcome', 'time', 'who', 'action', 'owner'],
          model: 'A good agenda says what the meeting must produce, lists items in order with a leader and minutes for each, and leaves time to decide. Action items name who does what by when, so decisions turn into work instead of fading.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an agenda message',
          kind: 'write',
          prompt: 'Write a short message inviting your team to a 20-minute meeting. State the outcome you want, give the agenda with minutes, and name who leads one item.',
          starter: 'Hey everyone, we need to have a meeting about the project stuff sometime this week. Let me know.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'States an outcome (“by the end” or “we will decide/choose”)', uses: 'by the end|we will (decide|choose|pick|agree)|decide on|choose', flags: 'i' },
            { name: 'Gives minutes for at least two items', count: '\\b\\d+\\s*(min|minutes)\\b', min: 2, flags: 'i' },
            { name: 'Names who leads something (“will lead”, “leads”, or a name with “(…)”)', uses: 'will lead|leads|\\(\\w+\\)', flags: 'i' },
          ],
          hints: [
            'Open with the result: “By the end of 20 minutes we will choose our presentation topic.”',
            'List items with minutes, like “1. Two options (Ben) – 8 minutes” and “2. Decide – 10 minutes,” then a line on action items.',
          ],
          solution: 'Hi team, let’s meet for 20 minutes on Tuesday. By the end we will choose our presentation topic. Agenda: 1. Ben presents two options, 8 minutes. 2. We discuss and decide, 8 minutes, and Maya will lead this part. 3. Action items, 4 minutes. Please read Ben’s notes first.',
          review: 'Does the message state one clear outcome, an agenda with times that add up to the meeting length, and a named lead? It should be short and easy to act on.',
          after: 'Send that to a real group and watch how many people show up prepared.',
        },
      },
    ],
    recap: [
      'Meet only when you need a decision, joint problem solving, or people who must hear each other.',
      'State the outcome as a result, and send an agenda with items, leaders and minutes.',
      'Give the meeting a facilitator, a timekeeper and a note taker. Park off-topic items instead of arguing.',
      'End with action items: who does what by when. Send them in writing the same day.',
    ],
    words: [
      { term: 'agenda', means: 'a list of what a meeting will cover, in order, with who leads and how long' },
      { term: 'outcome', means: 'the result a meeting should produce, such as a decision' },
      { term: 'facilitator', means: 'the person who guides the discussion and keeps it on track' },
      { term: 'time box', means: 'a fixed number of minutes set aside for an item' },
      { term: 'parking lot', means: 'a visible list of off-topic items saved for later' },
      { term: 'action item', means: 'a task with a named owner and a deadline, agreed at a meeting' },
    ],
    homework: {
      deed: 'Write an agenda for a real 20-minute meeting and send it',
      how: 'Pick a real group you are part of: a class project, club or family plan. Write the outcome you want, three agenda items with minutes and a named lead, and the time and place. Send it at least a day ahead. After the meeting, send the action items in one short message, each with who, what and when.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'comm202-3',
    title: 'Decision making and disagreement',
    minutes: 13,
    goals: [
      'Compare four ways a group can decide and pick one that fits',
      'Use a simple decision matrix to compare options fairly',
      'Handle disagreement by separating ideas from people',
    ],
    steps: [
      {
        say: 'Groups make decisions all day, and many do it badly. Today you learn how to decide fairly and how to disagree without a fight.',
        board: {
          title: 'COMM 202 · Lesson 3: Deciding',
          lines: [
            'Four ways to decide',
            'Making the process fair',
            'A decision matrix for comparing options',
            'Disagreement about ideas, not people',
          ],
        },
      },
      {
        say: 'Start with a fact: how a group decides matters almost as much as what it decides. There are four common methods, and each has a price.',
        board: {
          title: 'Four ways to decide',
          lines: [
            'Authority: the leader decides alone. Fast, little buy-in',
            'Consultation: leader asks, then decides',
            'Majority vote: most votes win. Quick; losers may sulk',
            'Consensus: all can live with it. Slow, strong commitment',
          ],
        },
      },
      { say: 'Consensus does not mean everyone loves the choice. It means everyone can say, “I can live with it and I will support it.”' },
      { say: 'Choose by the stakes. A fire in the building: authority, now. Lunch order: vote. A new team rule everyone must follow: aim for consensus.' },
      {
        check: {
          ask: 'A five-person team must pick one rule for how it will split work for the rest of the semester. Which method fits best?',
          replies: [
            'Authority, the oldest member decides',
            'Coin flip',
            'Consensus, since everyone must live by the rule',
          ],
          right: 2,
          why: 'A rule that all must follow is only as strong as their commitment to it. The time spent reaching consensus is repaid when no one resents or ignores the rule.',
        },
      },
      {
        say: 'Fair process helps with all four. Let people think alone first. Research on brainstorming suggests solo thinking, then sharing, yields more ideas.',
        board: {
          title: 'A fair process',
          lines: [
            '1. State the decision and the deadline',
            '2. Everyone writes ideas alone, silently',
            '3. Share and clarify. No judging yet',
            '4. Compare against clear criteria',
            '5. Decide by the method you named in advance',
          ],
        },
      },
      { say: 'Step two protects against groupthink and the loud voice. Step five matters, too. Name how you will decide before you start, so no one feels tricked.' },
      { say: 'To compare options, use a decision matrix. List criteria, weight how much each matters, score each option, and multiply.' },
      {
        say: 'It does not decide for you, but it shows what you value.',
        board: {
          title: 'A decision matrix',
          lines: [
            'Score = weight × rating, then add up each option',
            'Weights: Price 3, Location 2, Quiet 1. Ratings 1–5',
            'Café: 3×4 + 2×5 + 1×2 = 12 + 10 + 2 = 24',
          ],
        },
      },
      {
        solve: {
          title: 'Score the other option',
          prompt: 'The same team also considers the library. Ratings: Price 5, Location 3, Quiet 5. Weights are Price 3, Location 2, Quiet 1. What is the library’s total score?',
          answer: 26,
          unit: 'points',
          hints: [
            'Multiply each rating by its weight: 3 × 5, then 2 × 3, then 1 × 5.',
            '15 + 6 + 5.',
          ],
          solution: 'Price: 3 × 5 = 15. Location: 2 × 3 = 6. Quiet: 1 × 5 = 5. Total = 15 + 6 + 5 = 26. The library beats the café’s 24.',
          after: 'Notice: if the team had agreed quiet mattered most, the weights would change and so might the winner. Agree on weights before scoring.',
        },
      },
      {
        say: 'Now disagreement. Researchers separate two kinds. Task conflict is about ideas: which plan. Relationship conflict is personal: who is lazy.',
        board: {
          title: 'Two kinds of conflict',
          lines: [
            'Task conflict: “I think plan B is better because…”',
            '  Can sharpen ideas when kept respectful',
            'Relationship conflict: “You never listen.”',
            '  Usually hurts trust and results',
          ],
        },
      },
      { say: 'Your job is to keep task conflict from turning into relationship conflict. The simplest tool is to talk about the idea, not the person.' },
      {
        check: {
          ask: 'Two teammates disagree about a design. Which sentence best keeps it about the idea?',
          replies: [
            'You always pick the flashy option',
            'I am worried the flashy option costs too much. Can we compare costs?',
            'Fine, do whatever you want',
            'That is a dumb idea',
          ],
          right: 1,
          why: 'It names a concern and proposes a way to test it. The others attack the person, give up or insult, and each makes the next conversation harder.',
        },
      },
      { say: 'Two more habits. First, restate the other side before you answer: “So you are saying… is that right?” Second, ask “what would change your mind?”' },
      { say: 'When the decision is made, disagree and commit. Say your doubt once, plainly, then back the decision fully.' },
      {
        lab: {
          title: 'The fist-to-five vote',
          at: 1,
          intro: 'Step up to the lectern. I will have you test the group’s support with a quick vote, then handle the one who disagrees.',
          steps: [
            {
              do: 'Ask for a show of fingers, zero to five',
              see: 'Five means “I love it.” Three means “I can live with it.” Zero means “I block it.” Six listeners hold up 4, 4, 3, 5, 3, and one fist.',
            },
            {
              do: 'Read the vote',
              ask: 'One listener showed a fist and the rest showed three or more. What does the group do first?',
              replies: [
                'Ask the fist what would make it workable',
                'Ignore the fist, since most agree',
                'Take a new vote until the fist gives in',
              ],
              right: 0,
              why: 'A fist signals a serious concern. Asking what would fix it finds problems the majority may have missed and builds real consensus.',
            },
            {
              do: 'Listen to the fist’s reason',
              see: 'Wen says, “I cannot present on Friday. I would be the only one who is away.” The group had not known, and the date moves to Thursday.',
            },
            {
              do: 'Take the vote again',
              see: 'Wen shows a three. Everyone is at three or above. Nobody loved every detail, and all can live with it, which is consensus.',
            },
          ],
          record: 'In your own words: why did asking the dissenter help the group more than overruling him?',
          after: 'The lone objector is often the one holding the information the group needs.',
        },
      },
      {
        note: {
          prompt: 'Think of a decision your group made badly. Which method did it use, and which one would have fit better?',
          example: 'We let our captain decide the schedule alone. Consultation, asking everyone first, would have caught the exam conflicts.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Four ways to decide: authority, consultation, majority vote and consensus. Pick by the stakes and how much commitment you need.',
      'Consensus means everyone can live with it and support it, not that everyone loves it.',
      'A fair process: think alone first, share without judging, compare on agreed criteria, decide the way you said you would.',
      'Disagree about ideas, not people. Restate the other side, ask what would change their mind, and disagree and commit.',
    ],
    words: [
      { term: 'consensus', means: 'a decision all members can live with and will support' },
      { term: 'consultation', means: 'a leader gathers input and then decides alone' },
      { term: 'decision matrix', means: 'a table that scores options against weighted criteria' },
      { term: 'task conflict', means: 'disagreement about ideas, plans or methods' },
      { term: 'relationship conflict', means: 'personal friction between members' },
      { term: 'disagree and commit', means: 'state a doubt once, then fully support the group’s decision' },
    ],
    homework: {
      deed: 'Use a decision matrix on a real choice',
      how: 'Pick a real choice with at least two options: a laptop, an apartment or where to eat with friends. Write three to five criteria, give each a weight from 1 to 3, rate each option from 1 to 5, and compute the totals on paper. Then note whether the winner matched your gut feeling, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'comm202-4',
    title: 'Leading and joining a team',
    minutes: 12,
    goals: [
      'Describe what a good team leader does and how to lead without bossing',
      'Be a good member: reliable, honest and early with bad news',
      'Give feedback and write a short working agreement for a team',
    ],
    steps: [
      {
        say: 'Last lesson. You will lead some teams and join many more. The skills are cousins, and the best leaders are also excellent members.',
        board: {
          title: 'COMM 202 · Lesson 4: Leading and joining',
          lines: [
            'What a leader really does',
            'Being a member people can count on',
            'Feedback that helps',
            'A short team agreement',
          ],
        },
      },
      { say: 'First, drop a myth. A leader is not the person who talks most or gives orders. A leader helps the group reach its goal and stay healthy.' },
      {
        say: 'Think of a leader’s job as four things.',
        board: {
          title: 'What a leader does',
          lines: [
            'Clarifies the goal and why it matters',
            'Makes sure roles and owners are clear',
            'Removes obstacles and gets resources',
            'Gives credit, takes responsibility, asks for ideas',
          ],
        },
      },
      { say: 'Notice what is missing: doing everything. A leader delegates, handing over a task and its ownership. Grabbing all the work breeds spectators.' },
      {
        check: {
          ask: 'Aisha leads a project. A teammate is stuck waiting for access to a shared folder. What is the leader’s best move?',
          replies: [
            'Tell the teammate to figure it out alone',
            'Get access for them today, because removing obstacles is her job',
            'Do the teammate’s work herself',
          ],
          right: 1,
          why: 'Clearing a blocker is the leader’s work. Doing the task herself takes it from the owner and does not fix the obstacle for the next person.',
        },
      },
      { say: 'You lead without bossing by asking more than telling: “What do you need from me?” “What is your view?” People work harder on plans they helped shape.' },
      { say: 'Now the other side. Most of the time you are a member, not the leader. That skill is called followership, and it starts with being reliable.' },
      {
        say: 'A good member does a few things again and again.',
        board: {
          title: 'A member people count on',
          lines: [
            'Does what they said, by when they said',
            'Tells the team early if a deadline will slip',
            'Speaks up with ideas and with doubts',
            'Listens without interrupting',
            'Shares credit; owns mistakes',
          ],
        },
      },
      { say: 'The second line is the big one. Bad news early is a small problem. The same news on the deadline is a disaster, because no one can adjust.' },
      {
        say: 'Then feedback. Here is a cousin of COMM 201’s SBI that adds a request: the specific behavior, its effect, and a request. It keeps feedback on actions.',
        board: {
          title: 'Behavior, effect, request',
          lines: [
            'Behavior: “In Tuesday’s meeting you checked your phone.”',
            'Effect: “I felt like my update did not matter.”',
            'Request: “Could we keep phones away next time?”',
          ],
        },
      },
      {
        check: {
          ask: 'Which feedback follows the behavior, effect, request frame?',
          replies: [
            'You are so lazy',
            'You never help',
            'The slides came after midnight, so I couldn’t review them. Could you send drafts by six?',
          ],
          right: 2,
          why: 'It names one concrete action, the effect on the speaker and a doable request. “Lazy” and “never” judge the person, and most people respond by defending themselves.',
        },
      },
      { say: 'Give feedback soon after the moment, in private, and about one thing at a time. A list of ten complaints is heard as an attack.' },
      { say: 'And thank people for feedback. It is a gift that is hard to give. If you answer it with excuses, you will stop getting any.' },
      {
        say: 'Last tool: a team agreement. In the first meeting, write down how the team will work. It turns hidden norms into shared promises.',
        board: {
          title: 'A short team agreement',
          lines: [
            'Goal: what we are making and by when',
            'Roles: who owns which part',
            'How we talk: where, how fast we reply',
            'How we decide: vote or consensus',
            'If something slips: tell the team early',
          ],
        },
      },
      {
        lab: {
          title: 'Open a project kickoff',
          at: 1,
          intro: 'Take the lectern. You lead the first five minutes of a new team’s first meeting. Fatima will be the timekeeper.',
          steps: [
            {
              do: 'Open with the goal and why it matters',
              see: 'You say the project’s goal in one sentence and why it matters to the group. Four faces look up. The mood moves from waiting to ready.',
            },
            {
              do: 'Ask for hopes and worries',
              see: 'You go round the room. Wen says he fears falling behind. Another listener admits she has two jobs this month. Now you know what to plan for.',
            },
            {
              do: 'Choose how to open the agreement',
              ask: 'Which opening for the team agreement works best?',
              replies: [
                'I will tell you all how we work',
                'Let’s each name one thing that helps us do our best work, then write the rules',
                'Skip rules, we will see how it goes',
              ],
              right: 1,
              why: 'People follow rules they help write. Asking each person is a maintenance move, and it surfaces needs, like Wen’s, before a deadline does.',
            },
            {
              do: 'Close with owners and the next meeting',
              see: 'You end on time with three owners named, a reply time agreed, and the next meeting booked. Fatima’s lamp is still green.',
            },
          ],
          record: 'In your own words: what is one thing you would put in a team agreement for a team you are in?',
          after: 'Teams that start with a clear goal, clear roles and a spoken agreement have far fewer surprises later.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how can a leader guide a team without bossing, and what makes a good member?',
          look: ['goal', 'roles', 'ask', 'reliable', 'early', 'credit'],
          model: 'A leader clarifies the goal, makes roles clear, removes obstacles and asks for ideas instead of only giving orders. A good member keeps promises, speaks up, listens, shares credit and tells the team early if something will slip.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Flag a slipping deadline',
          kind: 'write',
          prompt: 'You will miss a Friday deadline for your part of a team project. Write a short, honest message to the team that says what is late, why in a few words, a new date, and what you need.',
          starter: 'Hey, so things came up and my part might not be totally done. Sorry, it is not my fault, the printer broke. Whatever you think is fine.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Names the original deadline (Friday)', uses: 'friday', flags: 'i' },
            { name: 'Gives a new date or time (“by”, “on”, “before”)', uses: '\\b(by|on|before)\\s+(the\\s+)?(next\\s+|this\\s+)?(monday|tuesday|wednesday|thursday|saturday|sunday|weekend|\\d|tomorrow|noon|tonight|midnight|end of)|\\b(by|on|before)\\s+next\\s+friday', flags: 'i' },
            { name: 'Asks for or offers help (“could”, “can”, “would”, “please”)', uses: '\\b(could|can|would|please)\\b', flags: 'i' },
            { name: 'No blaming or hedging', lacks: 'not my fault|whatever|it might|probably', flags: 'i' },
          ],
          hints: [
            'Open with the facts: what is late and by how much, with no excuses and no blame.',
            'Give a new date, like “I will send it by Sunday at noon”, and ask for one concrete thing, like a review.',
          ],
          solution: 'Hi team, I need to flag that my section will miss Friday. I was sick on Wednesday and lost two days. I will send it by Sunday at noon. Could someone review it Sunday evening? If it helps, I can take over the title slide so we stay on track. Sorry for the late notice.',
          review: 'Is the message early, specific and honest, with the original deadline, a new date, and a clear request? It should not blame others or hedge.',
          after: 'That message turns a surprise into a plan. Teams forgive a slip they hear about early.',
        },
      },
    ],
    recap: [
      'A leader clarifies the goal, makes roles clear, removes obstacles, and gives credit. Leaders ask more than they tell.',
      'A good member keeps promises, speaks up, listens, and tells the team early when something will slip.',
      'Feedback works as behavior, effect, request: one specific action, what it did, what you ask for.',
      'A short team agreement turns hidden norms into shared promises: goal, roles, how we talk, how we decide.',
    ],
    words: [
      { term: 'leadership', means: 'helping a group reach its goal and stay healthy while it does' },
      { term: 'followership', means: 'the skill of being a reliable, engaged member of a team' },
      { term: 'delegate', means: 'to hand a task and its ownership to another person' },
      { term: 'feedback', means: 'information about what someone did and how it affected others' },
      { term: 'team agreement', means: 'a short written set of promises about how a team will work' },
    ],
    homework: {
      deed: 'Draft a one-page team agreement for a real team',
      how: 'For a group you are in or about to join, write one page covering the goal and deadline, who owns what, how and how quickly people reply, how you will decide, and what to do if something slips. Share it with the group and ask what they would change. Keep the version everyone accepts.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'comm202-5',
    title: 'Diagnosing a team that is stuck',
    minutes: 12,
    goals: [
      'Gather facts about a stuck team before naming the problem',
      'Turn talk time into a percentage and read what it shows',
      'Pick the smallest fix that matches the pattern you found',
    ],
    steps: [
      {
        say: 'Welcome to Practice. Unit one gave you the names of team problems. Now you learn to spot them in a real team, with facts, and choose a fix.',
        board: {
          title: 'COMM 202 · Lesson 5: Diagnosing',
          lines: [
            '1. Look: gather facts, not opinions',
            '2. Name the stage and the pattern',
            '3. Ask before you label anyone',
            '4. Try the smallest fix first',
          ],
        },
      },
      { say: 'Most people skip step one. They see a quiet teammate and decide “lazy.” A good diagnosis starts with what you can see, count or point to.' },
      { say: 'Try it on yourself. Think of the last team you were in, and write one fact about it that a stranger could check.' },
      {
        say: 'Facts sound like this: “Ben spoke four times.” “Two tasks are a week late.” Opinions sound like “Ben does not care.” Keep a list of facts.',
        board: {
          title: 'Fact or opinion?',
          lines: [
            'Fact: “Jules talked for 22 of 40 minutes”',
            'Opinion: “Jules is bossy”',
            'Fact: “Nobody has opened the shared file since Monday”',
            'Opinion: “The team is lazy”',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a fact you could write on a diagnosis sheet?',
          replies: [
            'Lena is checked out',
            'Lena has not said a word in the last two meetings',
            'Lena clearly resents Jules',
          ],
          right: 1,
          why: 'You can count silent meetings. “Checked out” and “resents” are guesses about feelings. Facts let the team agree on what is happening before arguing about why.',
        },
      },
      { say: 'One easy fact to collect is talk time. In a short meeting, note who speaks and for how long. Even a rough count is revealing.' },
      {
        say: 'Turn it into a percentage: a person’s minutes divided by the meeting’s minutes, times 100. An even share is 100 divided by the people.',
        board: {
          title: 'Talk time as a percent',
          lines: [
            'Share % = person’s minutes ÷ total minutes × 100',
            'Even share = 100 ÷ number of people',
            '4 people: even share is 25%',
            'A share far above or below it is a clue, not a verdict',
          ],
        },
      },
      {
        solve: {
          title: 'Jules’s share of the talk',
          prompt: 'In a 40-minute team meeting with four people, Jules talked for 22 minutes. What percent of the meeting was Jules talking? Give the number only.',
          answer: 55,
          unit: 'percent',
          hints: [
            'Divide Jules’s minutes by the meeting’s minutes: 22 ÷ 40.',
            '22 ÷ 40 = 0.55. Multiply by 100.',
          ],
          solution: '22 ÷ 40 = 0.55, and 0.55 × 100 = 55%. An even share for four people is 25%, so Jules holds more than twice a fair share.',
          after: 'Now you have a number to bring to the team, instead of an accusation.',
        },
      },
      { say: 'A clue is not a verdict. Jules may be talking a lot because nobody else prepared. So step three is to ask before you label.' },
      { say: 'Talk time is only one fact. Late tasks, unread messages and empty seats count too. Collect two or three before you decide anything.' },
      { say: 'Try a question like, “I noticed Jules and I did most of the talking today. How is the work split feeling to everyone?” It opens a door.' },
      { say: 'Notice that the question names what you saw and asks for their view. It names no culprit, so nobody has to defend themselves.' },
      {
        say: 'Then match the pattern to a small fix. Notice every fix is something a member can do without being the boss.',
        board: {
          title: 'Pattern, then smallest fix',
          lines: [
            'Loafing: write names on every task, post progress',
            'Groupthink: ask someone to argue the other side',
            'Dominating: go round the room, one turn each',
            'Silence: ask a quiet member a direct, easy question',
          ],
        },
      },
      {
        check: {
          ask: 'A team approved a plan in five minutes with no questions, and later the plan failed. What is the smallest sensible fix next time?',
          replies: [
            'Replace the team leader',
            'Name one person to argue the other side before the team decides',
            'Hold the meetings in a bigger room',
          ],
          right: 1,
          why: 'Fast, total agreement is the groupthink pattern. An assigned challenger makes doubts safe to say out loud. Replacing the leader is a large fix for a small, fixable habit.',
        },
      },
      { say: 'Give a fix a short trial, say a week, and then look again. If the pattern fades, keep it. If not, try the next smallest fix.' },
      { say: 'Now you will practice on a team of three. Remember the order: count the facts, name the pattern, then choose the smallest fix.' },
      {
        lab: {
          title: 'Tally a study group',
          at: 2,
          intro: 'Take a seat with the listeners. Three students are studying for a test. Keep a tally of who speaks, then we will diagnose them.',
          steps: [
            {
              do: 'Keep the talk tally for ten minutes',
              see: 'Maya spoke for 6 minutes, Ben for 3 and Ana for 1. Ana checked her phone twice. Ben said, “Sure, whatever,” to every idea Maya gave.',
            },
            {
              do: 'Work out Maya’s share',
              ask: 'Maya talked 6 of the 10 minutes. What percent is that?',
              replies: ['6%', '60%', '16%'],
              right: 1,
              why: '6 ÷ 10 = 0.6, which is 60%. An even share for three people is about 33%, so Maya is well above it and Ana well below.',
            },
            {
              do: 'Read the team’s work board',
              see: 'Three cards say “Chapter 4 notes,” “Practice test” and “Flashcards.” None has a name or a date, and all three are still in the “to do” column.',
            },
            {
              do: 'Choose the smallest fix',
              ask: 'Which move helps this group most right now?',
              replies: [
                'Put a name and a date on each card, and ask Ana what she would like to take',
                'Tell Maya to stop talking forever',
                'Cancel the study group',
              ],
              right: 0,
              why: 'Unowned work breeds loafing, and a direct, easy question brings Ana in. Both are small, kind and fixable. Silencing Maya or quitting treats a pattern as a person.',
            },
          ],
          record: 'In your own words: what facts did you count, and which pattern do they point to?',
          after: 'Facts first, then a pattern, then a small fix. That order keeps you fair and keeps the team on your side.',
        },
      },
      {
        code: {
          title: 'Write a fair diagnosis',
          kind: 'write',
          prompt: 'Write a short note to a team lead about a team you know. Give at least one number you counted, name the pattern, and suggest one small fix.',
          starter: 'Jules is bossy and Marcus is lazy. They always do this. Somebody should fix it.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Includes a number you counted', uses: '\\d' },
            { name: 'Names a pattern (loafing, groupthink, dominating or silence)', uses: 'loaf|groupthink|dominat|silen|quiet|unclear|unowned', flags: 'i' },
            { name: 'Suggests one fix (“could”, “suggest”, “try” or “propose”)', uses: 'could|suggest|try|propose', flags: 'i' },
            { name: 'Leaves out labels like lazy, bossy or stupid', lacks: '\\b(lazy|bossy|stupid|useless|selfish)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the count: “In Tuesday’s 30-minute meeting, Jules spoke for 18 minutes.”',
            'Then the pattern and one fix: “This looks like one voice dominating. We could go round the table, one turn each.”',
          ],
          solution: 'Hi Dana, I counted talk time in Tuesday’s 30-minute meeting. Jules spoke for 18 minutes and Marcus for 2, so one voice took 60 percent of the time. This looks like a dominating pattern, and Marcus may be holding back ideas. I suggest we go round the table, one turn each, and put a name and a date on every task. Could we try that on Thursday?',
          review: 'Does the note use a counted fact, name a pattern without labeling a person, and offer one small, doable fix? It should be calm and specific.',
          after: 'A note like that gets read. “Somebody should fix it” does not.',
        },
      },
      {
        note: {
          prompt: 'Think of a team that felt stuck. What are two facts you could have counted, and what small fix could you have tried?',
          example: 'Facts: three of five people never spoke, and tasks had no names. Fix: a card with a name and a date on every task.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Start a diagnosis with facts you can count or point to. Keep opinions out until you have the facts.',
      'Talk time as a percent, minutes ÷ total × 100, set against an even share, is a clue and not a verdict.',
      'Ask before you label anyone. A kind question often shows a reason you could not see.',
      'Match the pattern to the smallest fix: owners for loafing, a challenger for groupthink, turns for a dominating voice.',
    ],
    words: [
      { term: 'diagnosis', means: 'a careful reading of what is wrong, based on facts' },
      { term: 'airtime', means: 'how much of a meeting each person spends speaking' },
      { term: 'even share', means: '100 divided by the number of people, the airtime if all spoke equally' },
      { term: 'pattern', means: 'a behavior that repeats, and so says more than one incident' },
      { term: 'challenger', means: 'a member asked to argue the other side before a decision' },
      { term: 'work board', means: 'a visible list of tasks with an owner and a date on each' },
    ],
    homework: {
      deed: 'Tally the talk in a real meeting and write a fair diagnosis',
      how: '1. Choose a real group meeting, a class discussion or a recorded panel or meeting of about 20 minutes. 2. On paper, list each speaker and tally their minutes. 3. Work out each person’s percent and the even share. 4. Write three sentences: the facts, the pattern you see, and one small fix. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'comm202-6',
    title: 'Keeping a meeting on time and on track',
    minutes: 13,
    goals: [
      'Re-plan an agenda when an item runs over, using minutes',
      'Handle tangents, silence and a stuck decision as they happen',
      'Turn messy notes into short minutes with decisions and actions',
    ],
    steps: [
      {
        say: 'In unit one you built a good agenda. Today the meeting is live, and things go wrong. A calm facilitator fixes them without anyone noticing.',
        board: {
          title: 'COMM 202 · Lesson 6: Live meetings',
          lines: [
            'Watch the clock and re-plan out loud',
            'Park tangents, draw in the quiet',
            'Unstick a decision with a time-boxed step',
            'End on time with a written record',
          ],
        },
      },
      { say: 'Start with the clock. Item one ran long. The facilitator has three choices: cut something, extend the meeting, or move an item. Choose out loud.' },
      {
        say: 'Never let the schedule fail in silence. Say, “We are six minutes behind. Here is what I propose,” and let the group agree.',
        board: {
          title: 'Re-planning when behind',
          lines: [
            'Minutes left = end time − now',
            'Minutes needed = add up the items still to do',
            'Cut = needed − left, if needed is bigger',
            'Protect the decision and the action items first',
          ],
        },
      },
      {
        solve: {
          title: 'How much must be cut?',
          prompt: 'A meeting runs 2:00 to 2:30. Item one ran until 2:14. The items still to cover need 10, 7 and 5 minutes. How many minutes must the team cut or move?',
          answer: 6,
          unit: 'minutes',
          hints: [
            'Minutes left = 2:30 − 2:14. Minutes needed = 10 + 7 + 5.',
            'Left is 16. Needed is 22. Cut is needed minus left.',
          ],
          solution: 'Left: 2:30 − 2:14 = 16 minutes. Needed: 10 + 7 + 5 = 22 minutes. Cut = 22 − 16 = 6 minutes. Trim the 7-minute update to 1 or move it to email, and keep the decision and the action items.',
          after: 'Say that number out loud and the group helps you solve it.',
        },
      },
      { say: 'Notice the math took ten seconds. Do it in your head in a real meeting, and the group will trust the cut because they can see the reason.' },
      { say: 'Next, tangents. Someone raises a real, important point that is not on today’s agenda. Do not argue and do not ignore it. Park it.' },
      {
        say: 'Write it on a visible list, say who owns it and when it returns. Parking is respect, and it keeps the idea alive.',
        board: {
          title: 'Parking a tangent',
          lines: [
            'Thank the speaker: “That matters.”',
            'Write it on a list everyone can see',
            'Name an owner and a date to bring it back',
            'Say it: “Sam will bring it Thursday.”',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through the budget item, Ana raises a new idea about next month’s event. What should the facilitator do?',
          replies: [
            'Drop the budget and discuss the event idea',
            'Say the idea is off topic and move on without a word',
            'Park the idea on a visible list with an owner and a date, then return to the budget',
          ],
          right: 2,
          why: 'Parking keeps the agenda and keeps Ana’s idea alive. Dropping the item wastes the plan, and brushing her off teaches her to stop speaking up.',
        },
      },
      { say: 'Now silence. A quiet room after a question may mean thinking, confusion or fear. Wait five full seconds before you fill the gap. It feels long.' },
      { say: 'A tip for the quiet: send the agenda early. People who need time to think arrive with an answer already in hand.' },
      { say: 'Then make it easy: ask for a one-word vote, or ask people to write for a minute and read aloud. Writing first helps shy members and slow thinkers.' },
      {
        say: 'Last, a stuck decision. The group has talked ten minutes and the same two points keep coming back. Move from talking to a process.',
        board: {
          title: 'Unsticking a decision',
          lines: [
            'Name it: “We are going in circles.”',
            'Ask: “What would we need to know to decide?”',
            'Time-box: “Three more minutes, then a vote.”',
            'Record who disagrees and when we will review',
          ],
        },
      },
      { say: 'Notice the review date. A decision that can be reviewed next week feels safer to make, and a team that feels safe decides faster.' },
      {
        check: {
          ask: 'The team has circled the same two options for ten minutes and has two minutes left on the item. What is the best next move?',
          replies: [
            'Keep talking until everyone agrees',
            'Name the loop, take a quick vote and note the objections and a review date',
            'End the meeting with no decision',
          ],
          right: 1,
          why: 'A quick vote with objections recorded turns a loop into a decision that can be tested. Talking longer wastes the item, and no decision sends everyone home with nothing.',
        },
      },
      { say: 'Now it is your turn. Use the clock, the parking list and the quick vote, and watch the room as well as the agenda.' },
      {
        lab: {
          title: 'Run a live meeting',
          at: 1,
          intro: 'Step up to the lectern. You are the facilitator of a twenty-minute student club meeting, and things will go wrong. Keep your head.',
          steps: [
            {
              do: 'Open the meeting with the outcome',
              see: 'You say, “By 2:20 we will pick the bake sale date.” Five members nod. Wen has already started a story about last year’s sale.',
            },
            {
              do: 'Handle Wen’s story',
              ask: 'Wen’s story is interesting but off the item. What do you say?',
              replies: [
                'Thanks, Wen. Let’s park last year’s lessons and come back to them after the vote',
                'Wen, you are wasting time',
                'Nothing, so we hear it out',
              ],
              right: 0,
              why: 'You thank the speaker, park the topic and return to the outcome. It keeps the agenda and keeps Wen on side.',
            },
            {
              do: 'Notice Fatima has not spoken',
              see: 'Fatima, the timekeeper, has said nothing for fifteen minutes. The date vote is tied, two to two, and you can see she has a view.',
            },
            {
              do: 'Break the tie',
              ask: 'The vote is tied and time is short. What is the best move?',
              replies: [
                'Flip a coin right away',
                'Ask Fatima for her view and any objection, then vote again',
                'End the meeting and decide by text tomorrow',
              ],
              right: 1,
              why: 'The quiet member often holds the missing view. Asking directly, then voting again, is fair and quick. A coin flip skips the information, and text later usually drifts.',
            },
            {
              do: 'Read back the action items',
              see: 'You say, “Sam books the hall by Friday. Ana posts the date by Saturday noon.” Everyone nods, and the meeting ends at 2:19.',
            },
          ],
          record: 'In your own words: which of the three moves, parking, asking the quiet person or the quick vote, would you find hardest to do?',
          after: 'You kept the clock, the room and the record, and that is the whole job of a facilitator.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would handle a meeting that is running behind and has one long tangent, in your own words.',
          look: ['park', 'cut', 'minutes', 'decision', 'out loud'],
          model: 'I would work out how many minutes are left and how many are needed, say the gap out loud, and propose a cut that protects the decision and the action items. I would park the tangent on a visible list with an owner and a date, so the idea is kept and the meeting stays on track.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, the record. Minutes are not a transcript. They are the decisions and promises, short enough that someone reads them.' },
      {
        code: {
          title: 'Write the minutes',
          kind: 'write',
          prompt: 'Turn the raw notes into short minutes. State what was decided, and give two action items, each with a name and a day.',
          starter: 'We talked about the venue and the budget. Everyone had ideas. Ben will look into things. Maybe we decide later.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'States a decision (“decided”, “agreed” or “chose”)', uses: 'decided|agreed|chose|approved', flags: 'i' },
            { name: 'Gives at least two actions with a day (“by Friday”)', count: '\\b(by|before|on)\\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\w*', min: 2, flags: 'i' },
            { name: 'Names who does each task (a capital name before “will” or “to”)', count: '\\b[A-Z][a-z]+\\s+(will|to|sends|books|posts|emails|orders)\\b', min: 2 },
          ],
          hints: [
            'Open with the result: “Decided: the team will hold the event at the library hall.”',
            'Then actions: “Ben will email the hall for a quote by Wednesday. Maya will post the date by Friday.”',
          ],
          solution: 'Minutes, club meeting, Tuesday. Decided: the team agreed to hold the bake sale at the library hall with a cap of $300. Action items: Ben will email the hall for a quote by Wednesday. Maya will post the date and the cap to the group by Friday. Parked for next time: ideas for a second event. Next meeting is Tuesday at 2:00.',
          review: 'Do the minutes say what was decided, give each action a clear owner and day, and note what was parked? They should be short enough that someone reads them.',
          after: 'Send minutes within a day. They turn a conversation into commitments people can check.',
        },
      },
    ],
    recap: [
      'When an item runs over, compare minutes left with minutes needed, say the gap out loud and propose a cut that protects the decision and the actions.',
      'Park tangents on a visible list with an owner and a date. Parking respects the speaker and the agenda.',
      'Wait through silence, then make speaking easy. To unstick a decision, name the loop, time-box it and vote.',
      'Minutes are short: what was decided, who does what by when, and what was parked.',
    ],
    words: [
      { term: 'tangent', means: 'a side topic that pulls a meeting off its agenda' },
      { term: 'time-box', means: 'a fixed number of minutes after which the group decides or moves on' },
      { term: 'minutes', means: 'a short written record of decisions and action items' },
      { term: 'objection', means: 'a concern a member states about a decision or plan' },
      { term: 'tie', means: 'a vote where two options get the same number of votes' },
    ],
    homework: {
      deed: 'Practice re-planning an agenda and write minutes for a real meeting',
      how: '1. Take a real 20 to 30 minute meeting you attend or watch a recorded one. 2. Write down the planned times, then the actual times each item ended. 3. Work out how many minutes were cut or missing. 4. Write minutes of 80 words or fewer: what was decided, and two action items with who and by when. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'comm202-7',
    title: 'Deciding well: weights, ties and consent',
    minutes: 13,
    goals: [
      'Score three options on four weighted criteria and read the result',
      'Test whether a close result changes when a weight changes',
      'Record a decision, the dissent and a review date',
    ],
    steps: [
      {
        say: 'You met the decision matrix in unit one. Today it gets realistic: more options, more criteria, close scores, and a team that must live with it.',
        board: {
          title: 'COMM 202 · Lesson 7: Deciding well',
          lines: [
            'A bigger matrix: three options, four criteria',
            'Test whether the winner holds if a weight moves',
            'Consent: can we live with it and try it?',
            'Write down the decision, dissent and review date',
          ],
        },
      },
      { say: 'A team of five is choosing a weekend outing. Score = weight times rating, added up. You did this with two options. Now we use three.' },
      {
        say: 'The team agrees on weights first, before looking at any scores. That rule protects the team from picking weights to favor an option it already likes.',
        board: {
          title: 'The outing matrix',
          lines: [
            'Weights: Cost 3, Time 2, Learning 2, Fun 1',
            'Museum: ratings 3, 4, 5, 3 → 30',
            'Escape room: ratings 2, 5, 3, 5 → 27',
            'Hike: ratings 5, 3, 2, 4 → ?',
          ],
        },
      },
      {
        solve: {
          title: 'Score the hike',
          prompt: 'Weights are Cost 3, Time 2, Learning 2, Fun 1. The hike is rated Cost 5, Time 3, Learning 2, Fun 4. What is the hike’s total score?',
          answer: 29,
          unit: 'points',
          hints: [
            'Multiply each rating by its weight: 3 × 5, 2 × 3, 2 × 2, 1 × 4.',
            '15 + 6 + 4 + 4.',
          ],
          solution: 'Cost: 3 × 5 = 15. Time: 2 × 3 = 6. Learning: 2 × 2 = 4. Fun: 1 × 4 = 4. Total = 15 + 6 + 4 + 4 = 29. The museum has 30, so the hike is one point behind.',
          after: 'One point apart is a tie in real life, so do not hand the choice to the arithmetic.',
        },
      },
      {
        say: 'Here is what a close result means. Scores are guesses on a scale. When options are within a few points, the matrix says talk, do not obey.',
        board: {
          title: 'Reading a close result',
          lines: [
            'Ratings are guesses on a 1–5 scale',
            'Within a few points: treat it as a tie',
            'Change one weight and total again',
            'If the winner holds, trust it more',
          ],
        },
      },
      { say: 'So test it. Ask, “If we care more about learning, does the winner change?” That is called a sensitivity check, and it takes one minute.' },
      {
        solve: {
          title: 'Double the weight of learning',
          prompt: 'The team doubles the weight of Learning from 2 to 4. Weights are now Cost 3, Time 2, Learning 4, Fun 1. Museum ratings are 3, 4, 5, 3. How many points does the museum now lead the next best option? The others total 33 each.',
          answer: 7,
          unit: 'points',
          hints: [
            'First find the museum’s new total: 3 × 3, 2 × 4, 4 × 5, 1 × 3.',
            '9 + 8 + 20 + 3 = 40. Subtract the 33 of the next best option.',
          ],
          solution: 'Museum: 9 + 8 + 20 + 3 = 40. The others each total 33, so the museum leads by 40 − 33 = 7 points. When learning matters more, the museum wins clearly, and the team can say why.',
          after: 'If the winner flips with a small weight change, the choice is close. If it holds, you can trust it more.',
        },
      },
      { say: 'Notice what the check did. It did not pick the winner for the team. It showed how much the answer depends on what the team values.' },
      {
        check: {
          ask: 'A team scores its options, sees its favorite lose, and quietly raises the weight on a criterion until its favorite wins. What went wrong?',
          replies: [
            'Nothing, since the weights can be changed any time',
            'The weights were chosen after the scores to reach an answer already wanted',
            'The matrix should have had fewer criteria',
          ],
          right: 1,
          why: 'Weights should be agreed before scoring, so the matrix tests the options and does not decorate a choice already made. Moving them afterward is rigging the result.',
        },
      },
      { say: 'Now the people side. A winner on paper can still fail if someone cannot live with it. For that, many teams use consent: “Is this safe enough to try?”' },
      {
        say: 'Consent is a lower bar than agreement. A member can prefer another option and still consent. Only a real, reasoned objection stops a decision.',
        board: {
          title: 'Consent in four steps',
          lines: [
            '1. Propose one option clearly',
            '2. Ask questions to clarify, no opinions yet',
            '3. Ask: “Any objection? Is it safe enough to try?”',
            '4. Fix objections, then decide and set a review date',
          ],
        },
      },
      { say: 'A good objection names a harm, such as “I cannot afford it.” A preference says “I would rather do something else.” Only the first blocks.' },
      { say: 'Ask each person in turn, and leave a full beat of silence after. Silence usually means no objection, but give people room to be sure.' },
      {
        check: {
          ask: 'A teammate says, “I would rather go to the escape room, but I can live with the museum.” What does the team do?',
          replies: [
            'Treat it as a block and start over',
            'Count it as consent and note the preference',
            'Ask the teammate to vote again',
          ],
          right: 1,
          why: 'A preference with willingness to proceed is consent. Noting it respects the teammate without stalling the team. A block needs a reason that the choice causes harm.',
        },
      },
      { say: 'If an objection is real, do not argue it away. Ask what change would make the choice safe enough, and see whether the group can make it.' },
      { say: 'Let us try both tools together: the matrix to find a leader, and the objection round to test it.' },
      {
        lab: {
          title: 'Decide with cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out three outing cards and four weight cards. Let us decide as a team would.',
          steps: [
            {
              do: 'Agree the weights first',
              see: 'You place Cost 3, Time 2, Learning 2, Fun 1 on the table before any rating cards are turned over. Nobody can accuse you of steering.',
            },
            {
              do: 'Turn over the ratings and total them',
              ask: 'Museum totals 30, hike 29, escape room 27. What does the matrix tell the team?',
              replies: [
                'The museum is the answer and the talk is over',
                'The museum and hike are close, so the team should test and talk',
                'The escape room should be dropped without discussion',
              ],
              right: 1,
              why: 'One point apart is within the error of the ratings. The right move is a sensitivity check and a talk about what the team cares about most.',
            },
            {
              do: 'Ask for objections to the museum',
              see: 'Ana says, “It costs $18 each and I have $12 until Friday.” The team realizes a student group rate cuts the price to $10.',
            },
            {
              do: 'Settle and record it',
              ask: 'What should the note-taker write down?',
              replies: [
                'Only the winner’s name',
                'The decision, the concern about cost and how it was solved, and a review date',
                'Nothing, since everyone was there',
              ],
              right: 1,
              why: 'A short record keeps the reason, the concern and the fix, so the team does not re-argue the choice. A review date lets a bad decision be corrected cheaply.',
            },
          ],
          record: 'In your own words: why is it better to agree the weights before turning over the ratings?',
          after: 'The matrix gave you a place to start, and the objection gave you the real answer.',
        },
      },
      {
        note: {
          prompt: 'Think of a decision you made with others. What would a sensitivity check or an objection round have changed?',
          example: 'We picked an apartment by a quick vote. An objection round would have caught that one roommate could not afford the deposit.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, the record. A decision with no record is one that people remember three different ways.' },
      {
        code: {
          title: 'Write a decision record',
          kind: 'write',
          prompt: 'Write a short record of a team decision. Give the decision, how the team chose, one concern raised, and when you will review it.',
          starter: 'We picked the museum. Everyone was fine with it.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'States the decision (“we decided”, “chose” or “agreed”)', uses: 'we (decided|chose|picked|agreed)|decision', flags: 'i' },
            { name: 'Says how it was decided (matrix, vote, consent or consensus)', uses: 'matrix|vote|consent|consensus|scored', flags: 'i' },
            { name: 'Records a concern or objection', uses: 'concern|objection|worried|disagree', flags: 'i' },
            { name: 'Sets a review (“review”, “revisit” or “check”)', uses: 'review|revisit|check', flags: 'i' },
          ],
          hints: [
            'Open with the decision and the method: “We decided to visit the museum, using a weighted matrix.”',
            'Add the concern and the review: “Ana was concerned about cost, so we will use the student rate. We will review on Friday.”',
          ],
          solution: 'We decided to visit the museum on Saturday. We scored three options on a weighted matrix and the museum led by one point, so we also asked for objections. Ana raised a concern about the $18 price, and we agreed to use the $10 student rate. Wen preferred the escape room but can live with this choice. We will review how it went at Monday’s meeting.',
          review: 'Does the record state the decision, the method, the concern and how it was met, and a review date? It should be short enough that people actually read it.',
          after: 'Records like that stop teams from re-arguing the same choice every week.',
        },
      },
    ],
    recap: [
      'Agree the weights before scoring. Multiply weight by rating, add up each option, and treat close scores as a prompt to talk.',
      'Run a sensitivity check: change one weight and see whether the winner changes. A winner that holds can be trusted more.',
      'Consent asks, “Is it safe enough to try?” A preference does not block a decision, and a reasoned objection does.',
      'Record the decision, the concern and how it was met, and a review date.',
    ],
    words: [
      { term: 'weight', means: 'a number showing how much a criterion matters to the group' },
      { term: 'sensitivity check', means: 'changing one weight to see whether the winning option changes' },
      { term: 'consent', means: 'a decision no one has a reasoned objection to; safe enough to try' },
      { term: 'objection', means: 'a reasoned concern that a choice would cause harm' },
      { term: 'decision record', means: 'a short note of what was decided, why and when it will be reviewed' },
    ],
    homework: {
      deed: 'Run a weighted matrix and a sensitivity check on a real choice',
      how: '1. Pick a real choice with three options, such as a laptop, a trip or a study spot. 2. Write four criteria and agree the weights before rating. 3. Rate each option from 1 to 5 and total them. 4. Double one weight and total again. 5. Write four sentences: the winner, whether it held, one concern and a review date. Keep the page or sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'comm202-8',
    title: 'Hard moments: taking feedback and cooling conflict',
    minutes: 13,
    goals: [
      'Receive critical feedback without defending or collapsing',
      'Lower the heat in a team disagreement with a few plain moves',
      'Turn a conflict into a clear request and a next step',
    ],
    steps: [
      {
        say: 'In unit one you gave feedback as behavior, effect and request. Today you practice the harder half: hearing it, and keeping a disagreement cool.',
        board: {
          title: 'COMM 202 · Lesson 8: Hard moments',
          lines: [
            'Receiving feedback: listen, thank, ask, decide',
            'Cooling a heated moment',
            'Stating your need as a request',
            'Agreeing a next step you can check',
          ],
        },
      },
      { say: 'Start with the first reaction. When someone criticizes your work, your body treats it as an attack: heart racing, ready to defend.' },
      { say: 'That reaction is normal. The skill is to notice it and slow down. A single breath before you answer is enough to change what you say.' },
      {
        say: 'Here is a simple routine for taking feedback. Use it even when the feedback is delivered badly, which is most of the time.',
        board: {
          title: 'Taking feedback in four moves',
          lines: [
            '1. Listen to the end without interrupting',
            '2. Say thank you, even if it stung',
            '3. Ask for an example you can picture',
            '4. Decide what to do, then say so',
          ],
        },
      },
      { say: 'Delivery matters less than content. A harsh message may still hold one true thing, and your job is to find that one thing.' },
      {
        check: {
          ask: 'A teammate says, “Your slides were a mess and slowed us down.” Which reply uses the routine?',
          replies: [
            'That is not my fault. You gave me no time',
            'Thanks for telling me. Which slide slowed us down the most?',
            'Fine. I will never make slides again',
          ],
          right: 1,
          why: 'Thanking and asking for an example turns a vague complaint into something you can fix. The first defends, and the third collapses. Neither leads anywhere useful.',
        },
      },
      { say: 'Notice you do not have to agree. You can say, “Thanks, I will think about that,” and decide later which parts are right. Hearing is not obeying.' },
      {
        say: 'Now conflict between members. When voices rise, the facts stop mattering. Your first job is to lower the heat, not to win.',
        board: {
          title: 'Why heat comes first',
          lines: [
            'Hot: people defend, interrupt and stop hearing',
            'Cool: people can hear facts and requests',
            'You cannot solve a problem in a shouting match',
            'Lower the heat, then solve the problem',
          ],
        },
      },
      {
        say: 'There are a few plain moves that cool a room. Each one slows the pace or shows the other person was heard.',
        board: {
          title: 'Cooling a heated moment',
          lines: [
            'Slow down: lower your voice, speak more slowly',
            'Reflect: “So you are saying the deadline is unfair?”',
            'Find the shared goal: “We both want this to ship”',
            'Take a break: “Let’s pause for ten minutes”',
          ],
        },
      },
      { say: 'Reflecting is the strongest one. People calm down when they feel understood. Say back what you heard, and let them correct you.' },
      { say: 'Reflecting is not agreeing. “So you feel left out” does not say you were wrong. It only says you heard.' },
      { say: 'After the heat is down, state your need as a request. Not “You always interrupt me,” but “I want to finish my point. Could we take turns?”' },
      {
        check: {
          ask: 'Two members shout about who missed a deadline. The facilitator says, “Let’s pause for ten minutes and then each say what we need.” Why does this help?',
          replies: [
            'It lets the louder person win',
            'It lowers the heat so each person can state a need without attacking',
            'It proves the facilitator is in charge',
          ],
          right: 1,
          why: 'A short break lets the body settle, and “what we need” moves from blame to requests. Breaks are not weakness. They are one of the most useful tools a facilitator has.',
        },
      },
      { say: 'Let us practice with a teammate who is upset. Use the moves in order, and give each one a moment to land.' },
      {
        lab: {
          title: 'Hear it, cool it, ask',
          at: 1,
          intro: 'Step up to the lectern. Fatima will play a teammate who is upset with you. Practice taking feedback and cooling the moment.',
          steps: [
            {
              do: 'Hear Fatima’s complaint',
              see: 'Fatima says sharply, “You took over the slide I was working on and did not even ask. I felt like my work did not count.” Her voice shakes.',
            },
            {
              do: 'Choose your first reply',
              ask: 'What is the best first thing to say?',
              replies: [
                'I was only trying to save time',
                'Thank you for telling me. So you felt your work was set aside. Did I get that right?',
                'You are overreacting',
              ],
              right: 1,
              why: 'Thanks and reflecting show you listened and take the heat out. Explaining first sounds like an excuse, and “overreacting” turns the talk into a fight.',
            },
            {
              do: 'Let Fatima answer',
              see: 'Fatima exhales. “Yes. I had a plan for that slide. I just wish you had asked.” The sharpness is gone, and she is telling you what she needs.',
            },
            {
              do: 'Make your request and next step',
              ask: 'Which closing line states a clear next step?',
              replies: [
                'Next time I will ask before I change your slide. Could you tell me when you are stuck?',
                'Let us forget about it',
                'I will try to do better',
              ],
              right: 0,
              why: 'It names a specific behavior and a request in return, so both sides know what to do. “Forget it” and “do better” leave nothing to check.',
            },
          ],
          record: 'In your own words: which of the four moves, listen, thank, ask, decide, is hardest for you in the moment?',
          after: 'You never won an argument, and you did something better: you solved the problem and kept a teammate.',
        },
      },
      {
        note: {
          prompt: 'Think of feedback that stung. What did you do in the moment, and what could you have said using the four moves?',
          example: 'I argued back when my manager said my report was late. I could have said, “Thanks. Which part was missing?”',
        },
      },
      { pause: PAUSE },
      { say: 'Writing a reply is good practice because you can slow down. In person the same words work, just a little faster.' },
      {
        code: {
          title: 'Reply to hard feedback',
          kind: 'write',
          prompt: 'A teammate wrote, “Your slides were a mess and slowed us down.” Write a short reply that thanks them, asks for an example and states what you will do.',
          starter: 'That is not my fault. You always blame me for everything.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Says thanks (“thank” or “appreciate”)', uses: 'thank|appreciate', flags: 'i' },
            { name: 'Asks for an example (a question mark)', uses: '\\?' },
            { name: 'States what you will do (“I will”, “I’ll” or “next time”)', uses: 'I will|I’ll|next time', flags: 'i' },
            { name: 'Leaves out defensive lines', lacks: 'not my fault|you always|not fair|whatever|overreact', flags: 'i' },
          ],
          hints: [
            'Open with thanks: “Thanks for telling me. I want the next deck to go better.”',
            'Then ask and commit: “Which slide slowed us down the most? Next time I will send a draft a day early.”',
          ],
          solution: 'Thanks for telling me. I want the next presentation to go better. Could you point to the slide that slowed us down the most, so I know what to fix? I think the text was too small and there were too many words, but I would like to hear what you saw. Next time I will send a draft a day early so we can fix problems together. Can we look at it on Thursday?',
          review: 'Does the reply thank the teammate, ask for a concrete example without defending, and promise one specific change? It should sound calm and willing to learn.',
          after: 'Replies like that make people want to give you honest feedback again.',
        },
      },
    ],
    recap: [
      'Take feedback in four moves: listen to the end, say thank you, ask for an example, decide what to do and say so.',
      'Cool a heated moment by slowing down, reflecting what you heard, finding the shared goal and taking a break when needed.',
      'Once the heat is down, state your need as a request and agree a next step you can check.',
      'You can thank someone for feedback without agreeing with all of it. Hearing is not obeying.',
    ],
    words: [
      { term: 'reflect', means: 'to say back what you heard so the other person feels understood' },
      { term: 'defensive', means: 'answering criticism by protecting yourself instead of listening' },
      { term: 'de-escalate', means: 'to lower the heat of a conflict so people can talk clearly' },
      { term: 'shared goal', means: 'an aim both sides in a disagreement care about' },
      { term: 'request', means: 'a clear, specific ask for what you need someone to do' },
    ],
    homework: {
      deed: 'Ask one person for feedback and reply using the four moves',
      how: '1. Choose a real piece of work, such as a paper, a project or how you ran a group. 2. Ask one real person, “What is one thing I could do better?” 3. Listen without defending, say thanks, and ask for one example. 4. Write down what they said and what you will do about it. 5. Send a short thank-you message with your next step. Keep the notes and the message.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'comm202-9',
    title: 'The weekly team meeting at work',
    minutes: 13,
    goals: [
      'Price a standing meeting over a year and decide if it earns its place',
      'Run a short stand-up and set up a calendar invite people can use',
      'Send meeting notes that an employer would recognize as professional',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Here the case is real: Dana manages a six-person customer support team, and her Monday meeting has become a groan.',
        board: {
          title: 'COMM 202 · Lesson 9: The weekly meeting',
          lines: [
            'The case: Dana’s Monday meeting, 60 minutes, six people',
            'Price it, then decide if it earns its place',
            'Tools: calendar invite, shared agenda, stand-up',
            'The result: notes sent the same day',
          ],
        },
      },
      { say: 'Most workplaces have a standing meeting that repeats every week. Because it repeats, nobody asks whether it still helps. Dana is going to ask.' },
      {
        say: 'First she prices it. A weekly meeting is cheap one time and costly over a year. Multiply people, hours, hourly value and number of weeks.',
        board: {
          title: 'The yearly price of a standing meeting',
          lines: [
            'Cost = people × hours × $ per hour × meetings a year',
            'Dana: 6 people × 1 hour × $35 × 50 weeks',
            'Use a rough hourly value, such as pay plus costs',
            'The point is the question, not the exact dollars',
          ],
        },
      },
      {
        solve: {
          title: 'What the Monday meeting costs a year',
          prompt: 'Six people attend a one-hour meeting every week. Their time averages $35 an hour. The meeting is held 50 weeks a year. What is the yearly cost of the time?',
          answer: 10500,
          unit: 'dollars',
          accept: ['$10,500', '10,500'],
          hints: [
            'Multiply people × hours × dollars per hour: 6 × 1 × 35.',
            'That is $210 a meeting. Now multiply by 50 meetings.',
          ],
          solution: 'One meeting: 6 × 1 × $35 = $210. Over 50 weeks: 210 × 50 = $10,500. Cut the meeting to 30 minutes and the yearly cost halves to $5,250.',
          after: 'Dana now has a number, and numbers get managers to listen.',
        },
      },
      { say: 'The price does not say cancel it. It says justify it. A weekly meeting is worth keeping if it makes decisions or clears blockers that email would not.' },
      {
        say: 'Next, a format many teams use: the stand-up. Each person answers three questions in about a minute. It is short because people stand, or pretend to.',
        board: {
          title: 'The stand-up in three questions',
          lines: [
            '1. What did I finish since last time?',
            '2. What will I do next?',
            '3. What is blocking me?',
            'Aim for fifteen minutes; solve blockers after',
          ],
        },
      },
      { say: 'The third question is the valuable one. A blocker named in the room is often solved by a teammate in a sentence. A quiet blocker costs days.' },
      { say: 'Discussion creeps in, though. When someone starts a long debate, the facilitator says, “Let’s take that offline,” and names who will meet afterward.' },
      {
        check: {
          ask: 'During the stand-up, Priya says, “I am blocked because I do not have access to the shared drive.” What is the best response?',
          replies: [
            'Skip it, since stand-ups are only for good news',
            'Note it, name who will fix it today, and move to the next person',
            'Start a ten-minute debate about drive permissions',
          ],
          right: 1,
          why: 'A blocker is exactly what the meeting is for. Naming an owner and a time solves it without eating the whole meeting. A long debate belongs to the people who can fix it, offline.',
        },
      },
      {
        say: 'Now the invite. A calendar invite from Google Calendar or Outlook is the first thing people see. A good one answers their questions before they ask.',
        board: {
          title: 'A calendar invite people can use',
          lines: [
            'Title: says the outcome, “Decide Q3 schedule”',
            'Time and length: start and end, in their time zone',
            'Agenda: a link or three lines in the description',
            'Required or optional marked for each guest',
            'Video link or room, added to the invite',
          ],
        },
      },
      { say: 'The optional box matters more than it seems. Inviting people as optional lets them skip a meeting they do not need, and they will thank you.' },
      {
        check: {
          ask: 'Which invite title helps people prepare best?',
          replies: [
            'Team meeting',
            'Weekly sync',
            'Choose next month’s support rota (30 min, agenda attached)',
            'Quick chat',
          ],
          right: 2,
          why: 'It states the result, the length and that an agenda exists. People can tell whether they need to come and what to bring. The others say nothing about purpose.',
        },
      },
      {
        say: 'After the meeting comes the part people forget: the notes. Send them the same day, short, in the body of the email, so no one has to open a file.',
        board: {
          title: 'Meeting notes that get read',
          lines: [
            'Subject: the meeting and the date',
            'Decisions: one line each',
            'Action items: who, what, by when',
            'Parked topics and the next meeting time',
          ],
        },
      },
      { say: 'Before we watch, remember what to look for: what is the meeting for, who needs to be there, and what is being said that could be written?' },
      { say: 'Dana is not trying to end her meeting. She wants it to be worth the people’s hour, and that is a goal you can take to any workplace.' },
      {
        lab: {
          title: 'Sit in on Dana’s Monday meeting',
          at: 2,
          intro: 'Take a seat with the listeners. Dana’s team is meeting now, and I want you to watch what the meeting does and does not do.',
          steps: [
            {
              do: 'Watch the first twenty minutes',
              see: 'Everyone reads out a status that is already in the shared tracker. Wen yawns. Nobody asks anything. The clock shows twenty-two minutes gone.',
            },
            {
              do: 'Spot the problem',
              ask: 'What is the biggest problem with this meeting?',
              replies: [
                'It starts on time',
                'It repeats information people could read themselves',
                'It has too few people',
              ],
              right: 1,
              why: 'Statuses already in the tracker are better read than said. Meeting time should go to decisions and blockers, the things that need people together.',
            },
            {
              do: 'Watch Dana try the stand-up format',
              see: 'Next week each person gives three answers in forty seconds. Ana says, “Blocked: I cannot reach the supplier.” Ben offers his contact, and it is solved in the room.',
            },
            {
              do: 'Check the new length',
              ask: 'The meeting is now 25 minutes instead of 60 for six people at $35 an hour. About how much time-cost is saved each week?',
              replies: ['$35', '$122.50', '$210', '$350'],
              right: 1,
              why: 'Old cost: 6 × 1 × 35 = $210. New cost: 6 × (25 ÷ 60) × 35 ≈ $87.50. The saving is $122.50 a week, and the team gets time back for real work.',
            },
          ],
          record: 'In your own words: what would you move out of a standing meeting and into a written update?',
          after: 'A shorter meeting with a clear purpose is a gift to everyone on the team.',
        },
      },
      {
        note: {
          prompt: 'Think of a standing meeting you attend. What is its real purpose, and what could be done in writing instead?',
          example: 'Our Friday check-in is mostly reading statuses. A shared tracker plus a ten-minute blockers round would cover it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Send the meeting notes',
          kind: 'write',
          prompt: 'Write the email notes for a team meeting. Give one decision and two action items, each with a name and a day, and the time of the next meeting.',
          starter: 'Hi all, thanks for coming. We talked about lots of things. Let me know if you have questions.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Has a decision (“decided”, “agreed” or “approved”)', uses: 'decided|agreed|approved|chose', flags: 'i' },
            { name: 'Gives at least two actions with a day', count: '\\b(by|before|on)\\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\w*', min: 2, flags: 'i' },
            { name: 'Names owners (a name followed by “will” or “to”)', count: '\\b[A-Z][a-z]+\\s+(will|to)\\b', min: 2 },
            { name: 'Gives the next meeting', uses: 'next (meeting|sync|stand-up)', flags: 'i' },
          ],
          hints: [
            'Open with a subject-style line and the decision: “Notes, Monday support meeting. We decided to move chat coverage to 8 a.m.”',
            'Then actions: “Ana will update the rota by Wednesday. Ben will email the supplier by Tuesday.” Finish with the next meeting.',
          ],
          solution: 'Subject: Notes, Monday support meeting. Hi all, thanks for coming. We decided to start chat coverage at 8 a.m. from next week. Action items: Ana will update the rota by Wednesday. Ben will email the supplier about the late delivery by Tuesday. Parked for later: a review of the returns script. Next meeting is Monday at 9:30, and it will be a 25-minute stand-up.',
          review: 'Would a manager find this note short, clear and complete? It should state a decision, give owners and days, and say when the group meets again.',
          after: 'Notes like that make you the person people want running the meeting.',
        },
      },
    ],
    recap: [
      'Price a standing meeting over a year: people × hours × hourly value × meetings. Keep it only if it makes decisions or clears blockers.',
      'A stand-up asks what you finished, what you will do and what blocks you. Solve blockers right after, not in the room.',
      'A good calendar invite states the outcome, the time and length, an agenda, who is optional and the video link.',
      'Send notes the same day in the email body: decisions, actions with who and when, parked topics and the next meeting.',
    ],
    words: [
      { term: 'standing meeting', means: 'a meeting that repeats on a schedule, such as every Monday' },
      { term: 'stand-up', means: 'a very short meeting where each person says what they did, will do and what blocks them' },
      { term: 'blocker', means: 'something that stops a person from making progress' },
      { term: 'take it offline', means: 'to continue a topic after the meeting with only the people involved' },
      { term: 'calendar invite', means: 'a scheduled event sent through Google Calendar or Outlook, with details' },
    ],
    homework: {
      deed: 'Price a real standing meeting and write its notes',
      how: '1. Pick a real recurring meeting from school, work, a club or a family routine. 2. Work out its yearly cost with people × hours × a rough hourly value × meetings a year. 3. Write the three stand-up questions and try them with one person. 4. Write notes of under 100 words with one decision and two action items, each with who and when. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'comm202-10',
    title: 'Remote and hybrid teams',
    minutes: 13,
    goals: [
      'Find a meeting time that works across time zones',
      'Choose between a live meeting and a written update',
      'Write a status update that a remote teammate can act on',
    ],
    steps: [
      {
        say: 'Today the case is a team spread over three cities. Many teams work this way now, and the skill is the same as ever, with less margin for error.',
        board: {
          title: 'COMM 202 · Lesson 10: Remote teams',
          lines: [
            'The case: a team in New York, Chicago and Los Angeles',
            'Time zones and overlap hours',
            'Live or written: pick the right channel',
            'The tools: chat, video, shared documents',
          ],
        },
      },
      { say: 'When people sit apart, small things disappear: the hallway chat, a glance at a tired face, the quick question. A remote team replaces them on purpose.' },
      {
        say: 'Start with time. Three cities sit in different zones, and a careless invite makes someone join at six in the morning. Do the math before you schedule.',
        board: {
          title: 'Time zones in the U.S.',
          lines: [
            'Eastern is 1 hour ahead of Central',
            'Central is 2 hours ahead of Pacific',
            'Noon Eastern = 11 a.m. Central = 9 a.m. Pacific',
            'Always write the zone, “3 p.m. ET”',
          ],
        },
      },
      {
        solve: {
          title: 'What time is it in Los Angeles?',
          prompt: 'A meeting is set for 3 p.m. Eastern. What time is that in Los Angeles (Pacific)? Give the hour number only, in p.m.',
          answer: 12,
          accept: ['12 pm', '12 p.m.', 'noon', '12:00'],
          hints: [
            'Pacific is 3 hours behind Eastern, so subtract 3 from the hour.',
            '3 p.m. minus 3 hours is 12.',
          ],
          solution: 'Eastern is 3 hours ahead of Pacific. 3 p.m. − 3 hours = 12 noon Pacific. Always write “3 p.m. ET / 12 p.m. PT” so nobody does the math wrong.',
          after: 'Put every zone in the invite. It is a small courtesy that prevents big mix-ups.',
        },
      },
      {
        say: 'Now the overlap. If everyone works 9 to 5 where they live, the team’s shared hours are the window all three offices are open at once.',
        board: {
          title: 'Finding the overlap',
          lines: [
            'New York 9–5 ET = 9 to 17',
            'Los Angeles 9–5 PT = 12 to 20 in Eastern time',
            'Overlap = latest start to earliest end',
            'Here: 12 to 17 ET',
          ],
        },
      },
      {
        solve: {
          title: 'How many shared hours?',
          prompt: 'New York works 9 a.m. to 5 p.m. Eastern. Los Angeles works 9 a.m. to 5 p.m. Pacific, which is 12 to 8 p.m. Eastern. How many hours do both offices overlap each day?',
          answer: 5,
          unit: 'hours',
          hints: [
            'The overlap starts at the later start time and ends at the earlier end time, in the same time zone.',
            'Both are open from 12 p.m. to 5 p.m. Eastern. Count the hours.',
          ],
          solution: 'The later start is 12 p.m. ET and the earlier end is 5 p.m. ET. The overlap is 5 p.m. − 12 p.m. = 5 hours. Guard those hours for live meetings and use writing for the rest.',
          after: 'Five shared hours is plenty if you do not waste them on things that could be written.',
        },
      },
      { say: 'That leads to a rule remote teams learn quickly: keep the shared hours for talking together, and use writing for everything that can wait.' },
      {
        say: 'Here is a way to choose. Ask what the message needs. Some things need a live voice, and some need a record people can search later.',
        board: {
          title: 'Live or written?',
          lines: [
            'Live: tricky disagreement, brainstorming, bad news',
            'Written: status, decisions, simple questions',
            'Chat: quick and informal; it scrolls away',
            'Documents: lasting; decisions should live here',
          ],
        },
      },
      { say: 'Chat is wonderful for quick questions and terrible for anything long. Once a thread passes ten messages, move it to a call or a document.' },
      {
        check: {
          ask: 'Ana in Chicago needs to tell her team that a deadline will slip by two weeks and a client is upset. What is the best channel?',
          replies: [
            'A chat message sent late at night',
            'A live call during shared hours, followed by a written summary',
            'A comment on a shared document nobody opens often',
          ],
          right: 1,
          why: 'Bad news is easier to hear in a voice, and people can ask questions on the spot. The written summary then gives everyone the same facts to refer to later.',
        },
      },
      { say: 'Decisions made in chat get lost. A good habit is to copy each decision into one shared page, with the date and the name of who decided.' },
      { say: 'Set response times too. If nobody knows whether to answer in ten minutes or a day, people either interrupt or wait. Say it in a short team agreement.' },
      {
        check: {
          ask: 'A teammate in Los Angeles posts a question at 4 p.m. PT. The team’s agreement is a reply within one working day. When must the answer come?',
          replies: [
            'Within ten minutes, or it is rude',
            'By the end of the next working day',
            'Never, because chat is informal',
          ],
          right: 1,
          why: 'The agreement is the team’s promise. Having one lets people plan, and it stops the faster responders from feeling ignored or the slower ones from feeling pressured.',
        },
      },
      { say: 'Be kind about tone, too. Words alone sound colder than they were meant. A thank you, a name and an exclamation point help more than you might think.' },
      { say: 'Cameras help on a hard call, but nobody should be pushed to keep one on all day. Ask the team what works, and write it in the agreement.' },
      {
        say: 'The most useful remote habit is the written status update. Done well, it lets a teammate in another zone start work with no call at all.',
        board: {
          title: 'A status update that works',
          lines: [
            'Done: what finished, with a link',
            'Next: what you will do and by when',
            'Blocked: what you need, and from whom',
            'Heads-up: anything that may change the plan',
          ],
        },
      },
      {
        note: {
          prompt: 'Think of a message you sent that could have been misread. How would you rewrite it with a Done, Next and Blocked line?',
          example: 'I wrote “Still working on it.” Better: “Done: draft of pages 1–3. Next: pages 4–5 by Thursday. Blocked: I need the client logo.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a status update',
          kind: 'write',
          prompt: 'Write a short status update for your remote team. Include what is done, what you will do next and by when, and one thing you are blocked on.',
          starter: 'Still working on the project. It is going okay. Let me know if you need anything.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Says what is done', uses: 'done|finished|completed|sent', flags: 'i' },
            { name: 'Says what is next, with a day or time', uses: 'next|will|tomorrow|by (Mon|Tue|Wed|Thu|Fri|Sat|Sun)', flags: 'i' },
            { name: 'Names a blocker', uses: 'blocked|need|waiting on|waiting for', flags: 'i' },
            { name: 'States a time with a zone (“ET”, “PT” or “CT”)', uses: '\\b\\d{1,2}(:\\d\\d)?\\s*(a\\.?m\\.?|p\\.?m\\.?)?\\s*(ET|PT|CT)\\b', flags: 'i' },
          ],
          hints: [
            'Use three short lines: Done, Next, Blocked.',
            'Say “Done: first draft sent. Next: revisions by Thursday, 3 p.m. ET. Blocked: waiting on the client logo from Ben.”',
          ],
          solution: 'Done: I finished the first draft of the customer guide and linked it in the shared folder. Next: I will make the revisions by Thursday, 3 p.m. ET, and send them to Ana for review. Blocked: I am waiting on the client logo from Ben, and without it I cannot finish the cover page. Heads-up: if the logo is late, the guide ships Friday instead of Thursday.',
          review: 'Could a teammate in another time zone read this and know exactly what is finished, what comes next, when, and what is stuck? It should need no follow-up call.',
          after: 'Updates like that are how remote teammates earn trust when no one can see them work.',
        },
      },
    ],
    recap: [
      'Do the time zone math before scheduling, and write the zone in every invite, such as 3 p.m. ET.',
      'The overlap is the window from the latest start to the earliest end. Guard those hours for live talk.',
      'Use live calls for hard topics and bad news, and writing for status and decisions. Keep decisions on one shared page.',
      'A status update has Done, Next, Blocked and Heads-up, with links and times, so no call is needed.',
    ],
    words: [
      { term: 'time zone', means: 'a region that keeps the same clock time, such as Eastern or Pacific' },
      { term: 'overlap hours', means: 'the hours when everyone on a team is working at once' },
      { term: 'asynchronous', means: 'communication where people reply later, not at the same moment' },
      { term: 'status update', means: 'a short written note of what is done, next and blocked' },
      { term: 'team agreement', means: 'a written set of promises about how a team works together' },
    ],
    homework: {
      deed: 'Write a status update and find a meeting time across two zones',
      how: '1. Choose a real project, class assignment or task you are working on. 2. Write a status update with Done, Next, Blocked and a heads-up, in under 100 words, and send it to one real person. 3. Pick a friend or relative in another time zone and find three meeting times that fall inside both of your 9-to-5 days. 4. Save the update and the times. A meeting planner at timeanddate.com can check your math.',
      link: 'https://www.timeanddate.com/worldclock/meeting.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'comm202-11',
    title: 'Decisions at work: who decides and the paper trail',
    minutes: 14,
    goals: [
      'Use a RACI chart to say who does, owns, advises and is told',
      'Compare vendors in a spreadsheet and write a recommendation email',
      'Handle conflicts of interest and confidential information correctly',
    ],
    steps: [
      {
        say: 'This case is a classic. Your small office of twelve people needs a new scheduling tool, and your manager asks you to recommend one.',
        board: {
          title: 'COMM 202 · Lesson 11: Decisions at work',
          lines: [
            'The case: choose a scheduling tool for 12 people',
            'Who decides? A RACI chart',
            'Compare vendors in a spreadsheet',
            'The recommendation email, bottom line first',
          ],
        },
      },
      { say: 'At work, a good decision has two parts: a good choice and a clear trail. Months later someone will ask why, and the trail is your answer.' },
      {
        say: 'First settle who decides. Many teams skip it and argue for weeks. A RACI chart answers it on one page.',
        board: {
          title: 'RACI: who is who on a task',
          lines: [
            'R, Responsible: does the work',
            'A, Accountable: owns the result, decides',
            'C, Consulted: gives advice before the decision',
            'I, Informed: told after the decision',
          ],
        },
      },
      { say: 'The key rule is one accountable person per task. If two people are accountable, nobody is, and the decision stalls.' },
      {
        check: {
          ask: 'On a RACI chart for “choose the tool,” the office manager is Accountable and you are Responsible. Who makes the final decision?',
          replies: [
            'You, since you did the research',
            'The office manager, because she is Accountable',
            'Everyone together by vote',
          ],
          right: 1,
          why: 'Accountable means owning the outcome and making the final call. Responsible people do the work and give a recommendation. Knowing this stops confusion about who is allowed to say yes.',
        },
      },
      { say: 'Write down the decision once made: what, why, who decided, and the date. That is a decision log, and it can be a plain table in a sheet.' },
      { say: 'Next, the comparison. Most offices use a spreadsheet, Excel or Google Sheets. You will build the same weighted matrix you know, with real criteria.' },
      {
        say: 'Put criteria down the side, weights in one column and each vendor’s rating in its own column. A formula adds the weighted scores for you.',
        board: {
          title: 'A weighted matrix in a sheet',
          lines: [
            'Weights: Price 5, Support 3, Ease of use 2',
            'Vendor A ratings: 4, 3, 5',
            'Vendor B ratings: 3, 5, 4',
            'Sheet formula: =SUMPRODUCT(weights, ratings)',
          ],
        },
      },
      {
        solve: {
          title: 'Score vendor B',
          prompt: 'Weights are Price 5, Support 3, Ease of use 2. Vendor A scores 4, 3, 5 for a total of 39. Vendor B is rated 3, 5, 4. What is Vendor B’s total?',
          answer: 38,
          unit: 'points',
          hints: [
            'Multiply each rating by its weight: 5 × 3, 3 × 5, 2 × 4.',
            '15 + 15 + 8.',
          ],
          solution: 'Price: 5 × 3 = 15. Support: 3 × 5 = 15. Ease: 2 × 4 = 8. Total = 15 + 15 + 8 = 38. Vendor A leads by 1 point, so the choice is close.',
          after: 'Because it is so close, price and risk deserve a second look, not just the score.',
        },
      },
      { say: 'When scores are close, add a number the matrix does not show: total cost. Vendors quote per user per month, so work out the yearly price.' },
      {
        solve: {
          title: 'Vendor A’s yearly cost',
          prompt: 'Vendor A costs $40 per user per month. Twelve people will use it. What will it cost for one year?',
          answer: 5760,
          unit: 'dollars',
          accept: ['$5,760', '5,760'],
          hints: [
            'Monthly cost for the office is 12 users × $40.',
            'That is $480 a month. Multiply by 12 months.',
          ],
          solution: 'Monthly: 12 × $40 = $480. Yearly: $480 × 12 = $5,760. Always ask whether the quote is monthly or yearly, and whether setup and extra fees are included.',
          after: 'A recommendation that includes the real yearly cost is one a manager can approve.',
        },
      },
      {
        say: 'Now the ethics, part of the job. If a vendor is your cousin’s company, that is a conflict of interest. Disclose it before anyone asks.',
        board: {
          title: 'Ethics in a decision',
          lines: [
            'Conflict of interest: tell your manager early',
            'Gifts from vendors: follow company policy',
            'Confidential: do not share one vendor’s quote with another',
            'Be honest about weak points of your pick',
          ],
        },
      },
      {
        check: {
          ask: 'A vendor offers you a free dinner after you ask for a quote. What should you do?',
          replies: [
            'Accept it quietly, since it is only dinner',
            'Tell your manager and follow the company gift policy before deciding',
            'Accept and pick that vendor to be polite',
          ],
          right: 1,
          why: 'Even a small gift can bias a choice or look as if it did. Disclosing it and following policy protects you and the decision. Many companies simply forbid such gifts.',
        },
      },
      {
        say: 'Last, the email that carries it. Managers read many emails. Put the bottom line in the first line, then the reasons, then the next step.',
        board: {
          title: 'A recommendation email',
          lines: [
            'Line 1: “I recommend X.” The bottom line first',
            'Reasons: two or three, with numbers',
            'Risks: one honest weakness and how to handle it',
            'Ask: what you need and by when',
          ],
        },
      },
      { say: 'A quick note on honesty: if your numbers favor one vendor but you prefer another, say so. A recommendation hides nothing from the person who decides.' },
      { say: 'Now try the RACI chart yourself. The goal is a chart where every task has exactly one person who is Accountable.' },
      {
        lab: {
          title: 'Fill in the RACI chart',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four task cards and four role cards for the scheduling tool project. Place them.',
          steps: [
            {
              do: 'Read the four tasks',
              see: 'The cards say: research vendors, approve the budget, set up accounts, tell all staff. The roles are Maya, the office manager, IT and the team.',
            },
            {
              do: 'Place Accountable for the budget',
              ask: 'Who should be Accountable for approving the budget?',
              replies: [
                'The office manager, who owns the money',
                'The whole team',
                'The vendor',
              ],
              right: 0,
              why: 'Accountable should be one person who owns the result and has the authority. The manager controls the budget, so she signs it off.',
            },
            {
              do: 'Place Informed for the staff',
              see: 'You put “The team” as Informed for the rollout. They are told after the decision and are not asked to vote on it. Nobody objects.',
            },
            {
              do: 'Check the chart',
              ask: 'You notice two cards marked A on the same task, set up accounts. What do you do?',
              replies: [
                'Leave both, so no one is left out',
                'Change one to Responsible or Consulted so only one person is Accountable',
                'Remove all the letters',
              ],
              right: 1,
              why: 'Two accountable people means nobody is clearly accountable. Moving one to Responsible or Consulted keeps their role and gives the task one owner.',
            },
          ],
          record: 'In your own words: why does a chart with one Accountable per task prevent delays?',
          after: 'A five-minute chart can save five weeks of argument about who decides.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a RACI chart is for and why a recommendation email puts the bottom line first.',
          look: ['accountable', 'responsible', 'bottom line', 'decision', 'one'],
          model: 'A RACI chart says who does the work, who is accountable for the decision, who gives advice and who is told, with one accountable person per task. A recommendation email puts the bottom line first because busy managers need the answer, then the reasons, then what you need from them.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a recommendation email',
          kind: 'write',
          prompt: 'Write a short email recommending one of two options to your manager. Put the recommendation first, give two reasons with a number, name one risk and ask for a decision by a day.',
          starter: 'Hi, I looked at some tools. There are a few options and they are all kind of similar. Let me know what you think.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Opens with a recommendation (“I recommend”)', uses: 'I recommend|I suggest|my recommendation', flags: 'i' },
            { name: 'Includes a number', uses: '\\$?\\d', flags: 'i' },
            { name: 'Names a risk or weakness', uses: 'risk|downside|weakness|concern|drawback', flags: 'i' },
            { name: 'Asks for a decision by a day', uses: '(by|before)\\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\w*', flags: 'i' },
          ],
          hints: [
            'Start with “I recommend Vendor A.” Then give reasons with numbers, such as the yearly cost.',
            'Name one honest risk and end with “Could you confirm by Friday?”',
          ],
          solution: 'Hi Dana, I recommend we choose Vendor A for our scheduling tool. It scored 39 against 38 on our weighted matrix, and it will cost $5,760 a year for 12 people. Staff said it was the easiest to learn. The main risk is that its support is slower than Vendor B, so I suggest we ask for a named contact in the contract. Could you confirm by Friday so we can start setup the week after?',
          review: 'Does the email give the recommendation in the first line, support it with numbers, admit one risk and make a clear ask with a day? It should be short enough to read in a minute.',
          after: 'That is the email a manager approves in one reply.',
        },
      },
    ],
    recap: [
      'A RACI chart names who is Responsible, Accountable, Consulted and Informed, with one Accountable per task.',
      'Compare options in a spreadsheet with weights and ratings, and add the real yearly cost, which the matrix does not show.',
      'Disclose conflicts of interest, follow gift policy and keep vendors’ quotes confidential.',
      'A recommendation email puts the bottom line first, then reasons with numbers, one honest risk and a clear ask.',
    ],
    words: [
      { term: 'RACI', means: 'a chart of who is Responsible, Accountable, Consulted and Informed for a task' },
      { term: 'accountable', means: 'the one person who owns a result and makes the final call' },
      { term: 'conflict of interest', means: 'a personal tie that could bias a decision' },
      { term: 'vendor', means: 'a company that sells a product or service to another' },
      { term: 'bottom line up front', means: 'putting the main point in the first line of a message' },
      { term: 'decision log', means: 'a record of decisions with the date, reason and who decided' },
    ],
    homework: {
      deed: 'Build a spreadsheet comparison and write a recommendation email',
      how: '1. Pick a real purchase or choice with two or three options, such as a phone plan, a study app or a printer. 2. In Google Sheets or Excel, list three criteria with weights, rate each option and use SUMPRODUCT or plain math to total. 3. Work out the yearly cost of each. 4. Write a recommendation of under 130 words, bottom line first, with one risk and a clear ask. Save the sheet and the email, and send it to one real person if you can.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'comm202-12',
    title: 'Conflict, feedback and escalation at work',
    minutes: 14,
    goals: [
      'Handle a coworker problem in steps: talk, record, then escalate',
      'Respond to a manager’s extra request by naming the trade-off',
      'Know which problems go straight to a manager or human resources',
    ],
    steps: [
      {
        say: 'This case happens in every workplace. Chris, a coworker, keeps handing you his part late, and your own work is slipping because of it.',
        board: {
          title: 'COMM 202 · Lesson 12: Conflict at work',
          lines: [
            'The case: a coworker who hands over work late',
            'Step 1: talk to him directly, kindly and early',
            'Step 2: keep a record of facts',
            'Step 3: bring in your manager when needed',
          ],
        },
      },
      { say: 'Most people do the opposite. They stew, tell three colleagues, then explode. A calm, direct, early conversation is kinder and works better.' },
      {
        say: 'Step one is a private talk using behavior, effect and request. Pick a calm time, and speak about the work, not his character.',
        board: {
          title: 'The first conversation',
          lines: [
            'Private, calm, soon after it happens',
            'Behavior: “Your part came Thursday, not Tuesday.”',
            'Effect: “I had one day to finish my section.”',
            'Request: “Can you send it by Tuesday noon?”',
          ],
        },
      },
      { say: 'Ask a question too. He may be waiting on someone else. “Is something in the way?” can open a problem you did not know about.' },
      {
        check: {
          ask: 'Chris’s part was late again this week. What is the best first step?',
          replies: [
            'Complain about him to coworkers',
            'Talk to him privately, say what happened and what you need, ask what is in the way',
            'Send an angry email to the whole team',
          ],
          right: 1,
          why: 'A private, factual talk gives him a fair chance to fix it, and it usually works. Complaining to others and public emails damage trust and rarely change the behavior.',
        },
      },
      { say: 'Step two is a record. After the talk, keep a short note: what was due, when it came, what you agreed. It is for clarity, not for revenge.' },
      {
        say: 'Facts only. Write “Due Tuesday, received Thursday,” not “He was lazy again.” If you ever need your manager, notes like these make your case clear.',
        board: {
          title: 'A useful record',
          lines: [
            'Date, what was due, what happened',
            'What you agreed in your talk',
            'No guesses about motives or feelings',
            'Keep it private and keep it short',
          ],
        },
      },
      { say: 'Step three is your manager. If it returns after a fair talk, or hurts a client, involve your manager. Frame it as a work problem to solve together.' },
      { say: 'Say what you tried, show your notes and ask a question. “I talked to Chris twice. Handoffs are still late. How would you like me to handle it?”' },
      {
        say: 'Some problems skip these steps. Harassment, discrimination, threats and safety hazards go to a manager or human resources right away.',
        board: {
          title: 'Skip straight to a manager or HR',
          lines: [
            'Harassment or discrimination',
            'Threats or violence',
            'A safety hazard',
            'Pressure to break a law or a company rule',
          ],
        },
      },
      { say: 'In the U.S., laws protect workers from this, and a federal agency, the EEOC, explains them. Check your workplace’s policy. This is not legal advice.' },
      {
        check: {
          ask: 'A coworker repeatedly makes comments about a teammate’s religion that the teammate finds hurtful, and asks you to say nothing. What fits best?',
          replies: [
            'Handle it with a friendly private talk and a three-week record only',
            'Report it to a manager or HR, since harassment is not an ordinary disagreement',
            'Ignore it, since it is not your business',
          ],
          right: 1,
          why: 'Harassment is not solved by a friendly chat. Workplaces have formal channels, and employers are expected to act once they know. Reporting is not gossip, and policy usually protects people who do.',
        },
      },
      { say: 'One more everyday case: your manager adds a task. A flat no sounds hard, and a flat yes often means a missed deadline. There is a third reply.' },
      {
        say: 'Show the trade-off. Say what you already have, what the new task would cost, and ask the manager to choose. It is honest and respects their authority.',
        board: {
          title: 'The trade-off reply',
          lines: [
            '“Yes, I can do that.” Show willingness first',
            '“I am already on A and B, due Thursday.”',
            '“Doing C means B slips to Monday.”',
            '“Which should come first?” Let them choose',
          ],
        },
      },
      {
        lab: {
          title: 'Answer the manager’s request',
          at: 1,
          intro: 'Step up to the lectern. I will play your manager. Practice the trade-off reply, and then the talk with a coworker.',
          steps: [
            {
              do: 'Hear the request',
              see: 'Your manager says, “Can you also build the new customer list by Wednesday?” You are already finishing a client report due Thursday.',
            },
            {
              do: 'Choose your reply',
              ask: 'Which reply is best?',
              replies: [
                'Sure, no problem, I will manage',
                'Yes. I am on the report due Thursday, so this would push it to Monday. Which first?',
                'No, I am too busy',
              ],
              right: 1,
              why: 'It shows willingness, states the real cost and asks the manager to set the priority. A silent yes hides the problem, and a flat no sounds unhelpful.',
            },
            {
              do: 'Hear the manager’s answer',
              see: 'Your manager thinks and says, “The report is more important. Do the list after.” You write down the new order of work and thank her.',
            },
            {
              do: 'Plan the talk with Chris',
              ask: 'Which opening for the talk with Chris is best?',
              replies: [
                'Chris, you are never on time with anything',
                'Chris, your part came Thursday and I had one day. Could we agree on Tuesday noon?',
                'Is there a reason you hate working with me?',
              ],
              right: 1,
              why: 'It names a fact, shows the effect and makes one specific request. The others attack him or turn the talk into a personal quarrel.',
            },
          ],
          record: 'In your own words: when is it right to go to a manager, and what should you bring with you?',
          after: 'You managed up and across in the same afternoon, and kept every relationship.',
        },
      },
      {
        note: {
          prompt: 'Think of a work or school problem with a peer. Which of the three steps did you skip, and what would you do now?',
          example: 'I went to my boss without talking to my coworker first. Now I would start with a private talk and my dated notes.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write to your manager about a handoff',
          kind: 'write',
          prompt: 'Write a short message to a manager about a coworker’s late handoffs. State dates as facts, say what you tried, and ask for help, with no blame words.',
          starter: 'Chris is always late and it is ruining everything. You need to do something about him.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Gives a fact with a day or date', uses: '\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\w*|\\b\\d{1,2}/\\d{1,2}', flags: 'i' },
            { name: 'Says what you already tried (“I talked”, “I asked” or “we agreed”)', uses: 'I (talked|spoke|asked|mentioned)|we (talked|agreed)', flags: 'i' },
            { name: 'Asks for help (a question or “could you”)', uses: '\\?|could you|would you', flags: 'i' },
            { name: 'Leaves out blame words', lacks: '\\b(always|never|lazy|useless|ruining|stupid)\\b', flags: 'i' },
          ],
          hints: [
            'Start with facts: “My section was due Tuesday, and Chris’s part arrived Thursday, for the second time this month.”',
            'Say what you tried and ask: “I talked with him on Friday, and we agreed on Tuesday noon. How would you like me to handle it if it happens again?”',
          ],
          solution: 'Hi Dana, I would like your advice on a handoff problem. Chris’s part of the client report was due Tuesday and arrived Thursday, and the same happened the week before. I talked with him on Friday, and we agreed he would send it by Tuesday noon. It still arrived Wednesday evening, which left me one day to finish. I have notes with the dates. How would you like me to handle this, and could we talk for ten minutes this week?',
          review: 'Does the message use dated facts, say what was already tried, avoid blame, and ask the manager for a specific kind of help? It should read as a work problem to solve, not a complaint.',
          after: 'A message like that makes your manager want to help you.',
        },
      },
    ],
    recap: [
      'Handle a coworker problem in steps: a private, calm talk using behavior, effect and request; a short record of facts; then your manager.',
      'Keep records to dates and facts with no guesses about motives. They are for clarity, not revenge.',
      'Harassment, discrimination, threats, safety hazards and pressure to break a law go straight to a manager or human resources.',
      'To a manager’s extra request, show willingness, state the trade-off and ask which should come first.',
    ],
    words: [
      { term: 'escalate', means: 'to bring a problem to someone with more authority to solve it' },
      { term: 'record', means: 'a short note of dates and facts kept in case you need it' },
      { term: 'human resources', means: 'the company department that handles workplace policy and complaints' },
      { term: 'trade-off', means: 'what you give up to get something else, such as a later deadline' },
      { term: 'manage up', means: 'to help your manager make good decisions by giving clear information' },
    ],
    homework: {
      deed: 'Write a trade-off reply and a first-conversation script',
      how: '1. Think of a real or realistic situation where someone, such as a boss, teacher or friend, asks you to do one more thing. 2. Write your trade-off reply in four lines: willingness, what you already have, what changes, which first. 3. Think of a small real friction with a peer and write the behavior, effect and request you would say. 4. If you can, say one aloud to a friend and ask how it sounds. Keep the pages. Your school or employer’s policy page tells you where to report serious problems; the EEOC site explains U.S. workplace rules.',
      link: 'https://www.eeoc.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'comm202-13',
    title: 'Project, step 1: plan your team',
    minutes: 13,
    goals: [
      'Pick a real small group and a goal it can reach in about three weeks',
      'Draft a one-page team charter with roles, norms and a meeting rhythm',
      'Work out how much meeting time the plan really asks for',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will lead a real small team through a real goal, and keep a Team Playbook that proves you can do it.',
        board: {
          title: 'COMM 202 · Lesson 13: Plan your team',
          lines: [
            'The project: lead a small team for about three weeks',
            'Step 1 Plan · 2 Do · 3 Check · 4 Show',
            'Today: choose the group, the goal and a charter',
            'Keep every page: they become your Playbook',
          ],
        },
      },
      { say: 'First, the group. You need two to five real people: a study group, a club committee, a volunteer shift, roommates or a family. Even two people count.' },
      { say: 'Pick a group that already needs to get something done. A fake team teaches little. A real one has deadlines and feelings, and that is the practice.' },
      {
        say: 'Next, the goal. A goal a team can feel is short, specific and checkable. Write it so that in three weeks anyone could say yes or no.',
        board: {
          title: 'A goal a team can check',
          lines: [
            'Vague: “Be better at studying”',
            'Checkable: “Finish and review all six chapters by Nov 20”',
            'Vague: “Help the club”',
            'Checkable: “Plan and run the food drive on Dec 3”',
          ],
        },
      },
      { say: 'Tell the group why you are doing this: you are practicing team skills and want their help. Most people say yes to a request that is honest and small.' },
      {
        check: {
          ask: 'Which goal is best for a three-week team project?',
          replies: [
            'Do well in the class',
            'Finish our lab report draft and review it together by the 20th',
            'Get more organized as a group',
          ],
          right: 1,
          why: 'It has a clear product and a date, so after three weeks the team can say yes or no. The others cannot be checked, so they cannot be missed or met.',
        },
      },
      { say: 'Now the charter. It is the short team agreement from unit one, grown into a working page. You will hold it up when things get hard.' },
      { say: 'Notice the charter is not a contract. It is a draft the group edits with you, and a rule people helped write is a rule they tend to keep.' },
      {
        say: 'A one-page charter has five parts. Keep each to a line or two, so that people actually read it.',
        board: {
          title: 'The one-page team charter',
          lines: [
            'Purpose and goal, with the date',
            'Roles: who owns what',
            'Norms: reply times, being on time, how we disagree',
            'Decisions: how we decide, who decides',
            'Meetings: when, how long, who facilitates',
          ],
        },
      },
      { say: 'Say the norms out loud. “We answer messages within a day.” “We start on time.” “If we disagree, we say it in the meeting, not afterward.”' },
      { say: 'Include a line for slips: “If someone will miss a deadline, tell the group at least a day before.” You practiced this, and now it is written down.' },
      {
        say: 'Then plan the meeting rhythm. Three short meetings usually beat one long one, and you now know what a meeting costs. Count it before you promise it.',
        board: {
          title: 'The time you are asking for',
          lines: [
            'Person-hours = people × meetings × hours each',
            'Four people, three 30-minute meetings',
            '4 × 3 × 0.5 = 6 person-hours',
            'Ask: is it worth it? Can some be a written update?',
          ],
        },
      },
      {
        solve: {
          title: 'The meeting time in your plan',
          prompt: 'Your group has 4 people. You plan three meetings of 30 minutes, and one 60-minute final meeting. How many person-hours of meetings is that in total?',
          answer: 10,
          unit: 'person-hours',
          hints: [
            'Meetings in hours: three at 0.5 hours, one at 1 hour. Total 2.5 hours.',
            'Multiply the total meeting hours by the 4 people.',
          ],
          solution: 'Meeting time = 3 × 0.5 + 1 = 2.5 hours. With 4 people that is 2.5 × 4 = 10 person-hours over three weeks. That is a fair ask for a real goal, and you can say so to the group.',
          after: 'When you can say the cost aloud, people agree to the plan with open eyes.',
        },
      },
      {
        check: {
          ask: 'Your group’s first idea is a meeting every day for an hour. What should you do first?',
          replies: [
            'Agree, since more meetings make a better team',
            'Work out the person-hours, and shorten or move some meetings to written updates',
            'Skip meetings entirely',
          ],
          right: 1,
          why: 'Pricing the plan shows what it costs, and you can then keep only the meetings that decide or unblock. Daily hour-long meetings drain the work they are meant to serve.',
        },
      },
      { say: 'Write the draft yourself, but share it before you call it final. Ask, “What would you change?” and take at least one suggestion.' },
      {
        lab: {
          title: 'Assemble a charter from cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out charter cards from three groups, some good and some vague. Build one clear page.',
          steps: [
            {
              do: 'Read the goal cards',
              see: 'One group’s card says “Do well.” Another says “Plan the food drive for Dec 3 and collect 100 cans.” The third says “Be a good team.”',
            },
            {
              do: 'Choose the goal for your page',
              ask: 'Which goal card do you keep?',
              replies: [
                'Do well',
                'Plan the food drive for Dec 3 and collect 100 cans',
                'Be a good team',
              ],
              right: 1,
              why: 'It names a product, a date and a number, so everyone can see whether the group won. The others are wishes with no finish line.',
            },
            {
              do: 'Read the norm cards',
              see: 'The cards say: “Reply within a day,” “Start on time,” “Say disagreement in the meeting,” and “Do everything in the group chat.”',
            },
            {
              do: 'Remove the weak norm',
              ask: 'Which norm card should come off the page?',
              replies: [
                'Reply within a day',
                'Start on time',
                'Do everything in the group chat',
              ],
              right: 2,
              why: 'Decisions and files get lost in chat, and nothing can be found later. A good norm names where decisions live, such as a shared page, not “everything in chat.”',
            },
          ],
          record: 'In your own words: which norm would matter most to the real group you will pick, and why?',
          after: 'A page like this takes ten minutes to write and saves hours of argument later.',
        },
      },
      {
        note: {
          prompt: 'Which real group will you lead? Write its members, its goal in one checkable sentence, and its first norm.',
          example: 'My study group of three. Goal: finish the six practice sets by Nov 20. Norm: reply to messages within a day.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Draft your team charter',
          kind: 'write',
          prompt: 'Write the first draft of your team charter for a real group. Give the goal with a date, who does what, two norms and when you will meet.',
          starter: 'Our group will try to do well and be a good team. We will meet sometimes.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'States a goal with a date or number', uses: '\\b(by|before)\\b.*\\d|\\d.*\\b(by|before)\\b|\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\w*day\\b|\\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\w*\\s+\\d', flags: 'i' },
            { name: 'Gives roles (“owns”, “will lead” or “is responsible”)', uses: 'owns|will lead|leads|responsible|takes care of|will handle', flags: 'i' },
            { name: 'Has at least two norms (“we will” or “we answer”)', count: 'we (will|answer|start|reply|say|tell|agree)', min: 2, flags: 'i' },
            { name: 'Says when you will meet', uses: 'meet|meeting', flags: 'i' },
          ],
          hints: [
            'Open with the goal and the date: “Our goal is to finish the lab report draft by November 20.”',
            'Add roles and norms: “Maya owns the data. We will reply within a day. We will meet Tuesdays for 30 minutes.”',
          ],
          solution: 'Team charter. Goal: finish our lab report draft and review it together by November 20. Roles: Maya owns the data section, Ben owns the discussion, and Ana owns the formatting and facilitates our meetings. Norms: we will reply to messages within a day, and we will say our doubts in the meeting, not afterward. If someone will miss a deadline, we tell the group a day early. We will meet Tuesdays at 4 p.m. for 30 minutes, three times, and decide by consensus.',
          review: 'Does the charter state a checkable goal, name owners, give norms people could follow, and set a meeting rhythm? It should fit on one page and read as a promise, not a wish.',
          after: 'Share this with your real group and ask what they would change. Their changes make it theirs.',
        },
      },
    ],
    recap: [
      'Choose two to five real people and a goal the group can check yes or no on in about three weeks.',
      'A one-page charter holds the goal and date, roles, norms, how you decide, your meeting rhythm and what to do about a slip.',
      'Count the meeting time before you promise it: people × meetings × hours each.',
      'Share the draft with the group and keep the version they accept. Keep every page for your Team Playbook.',
    ],
    words: [
      { term: 'team charter', means: 'a short page stating a team’s goal, roles, norms and way of deciding' },
      { term: 'checkable goal', means: 'a goal specific enough that the team can say yes or no when it is done' },
      { term: 'person-hours', means: 'the number of people times the hours each spends' },
      { term: 'role', means: 'the part a member owns on a team' },
      { term: 'meeting rhythm', means: 'how often and how long a team meets' },
    ],
    homework: {
      deed: 'Project step 1: choose your group and write the team charter',
      how: '1. Pick a real group of two to five people, such as a study group, club committee, family or roommates, and tell them you are practicing team skills. 2. Write one checkable goal with a date. 3. Draft a one-page charter: goal, roles, two or three norms, how you decide, your meetings and what to do about a slip. 4. Work out the person-hours of your meetings. 5. Share it with the group, ask what they would change, and save the final version.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'comm202-14',
    title: 'Project, step 2: run your team’s first meeting',
    minutes: 13,
    goals: [
      'Send an invite and agenda that sets up a short, useful meeting',
      'Facilitate a real meeting to a decision and clear action items',
      'Start a work board and send notes the same day',
    ],
    steps: [
      {
        say: 'Your plan is on paper. Now you do the work: you hold your team’s first real meeting and you start the board that tracks who does what.',
        board: {
          title: 'COMM 202 · Lesson 14: Do it',
          lines: [
            'Send the invite and agenda a day ahead',
            'Run the meeting: outcome, time boxes, roles',
            'Start a work board with owners and dates',
            'Send notes within a day',
          ],
        },
      },
      { say: 'Everything you practiced comes together here. Do not wait until you feel ready. A first meeting is a little rough, and you fix it next time.' },
      {
        say: 'Start with the invite. Write the outcome in the title, add a short agenda with minutes and a leader for each item, and send it at least a day ahead.',
        board: {
          title: 'The first meeting’s agenda',
          lines: [
            '4:00 Goal and charter: any changes? (Ana) · 3 min',
            '4:03 Divide the work: who takes what (all) · 10 min',
            '4:13 Decide the review day (all) · 7 min',
            '4:20 Read back action items (note taker) · 5 min',
          ],
        },
      },
      {
        solve: {
          title: 'Fit the agenda in the time',
          prompt: 'Your meeting is 25 minutes long. The first item takes 3 minutes, dividing the work takes 10 and reading back action items takes 5. How many minutes are left for deciding the review day?',
          answer: 7,
          unit: 'minutes',
          hints: [
            'Add the minutes already planned: 3 + 10 + 5.',
            'Subtract that total from 25.',
          ],
          solution: '3 + 10 + 5 = 18 minutes planned. 25 − 18 = 7 minutes left for the decision. If the numbers do not add to the meeting length, fix the agenda before you send it.',
          after: 'Check the arithmetic of your agenda every time. It is the quickest quality check there is.',
        },
      },
      { say: 'Name your three jobs before you start: a facilitator, a timekeeper and a note taker. In a group of two or three, you may each hold two jobs.' },
      { say: 'As facilitator, open by stating the outcome: “By 4:25 we will each own a piece of the work and agree when to review.” Say it again at the end.' },
      { say: 'If your group is only two people, keep the same shape. A two-person meeting with an outcome and a read-back beats a long chat with no record.' },
      {
        say: 'During the meeting, use the moves you practiced. Each one is small, and together they make a meeting people trust.',
        board: {
          title: 'Moves to use live',
          lines: [
            'State the outcome out loud at the start',
            'Invite the quiet members by name',
            'Park tangents on a visible list',
            'If stuck: time-box, then vote or ask for objections',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through your first meeting, two members keep arguing about the font on the report. What should you do?',
          replies: [
            'Let them finish, since details matter',
            'Park the font question with an owner and a date, and return to dividing the work',
            'Cancel the meeting',
          ],
          right: 1,
          why: 'The font is real but small, and it is eating time meant for a decision that matters more. Parking respects the idea and protects the agenda, as you practiced.',
        },
      },
      { say: 'Now the board. A work board is a simple list of tasks with an owner and a date. A paper list, a sheet, or a free tool like Trello will all do.' },
      {
        say: 'Three columns are enough: To do, Doing, Done. Every card needs one name and one date. A card with no owner is a wish.',
        board: {
          title: 'A work board',
          lines: [
            'To do · Doing · Done',
            'Each card: task, one owner, one date',
            'Move cards yourself when you start and finish',
            'Look at the board at the start of every meeting',
          ],
        },
      },
      { say: 'Update the board together at each meeting, in about a minute. Cards that never move mean something is stuck, which is worth asking about.' },
      {
        check: {
          ask: 'A card on the board says “Prepare the slides” with no name. What is the likely result?',
          replies: [
            'Everyone prepares them and they are perfect',
            'Each person assumes someone else will, and the task is late',
            'The slides get done early',
          ],
          right: 1,
          why: 'A task with no owner is the setting for social loafing. Everyone assumes another person has it. One name and one date turn a wish into a promise.',
        },
      },
      { say: 'After the meeting, send the notes the same day. Two lines for decisions, then each action item with who and when. Short notes get read.' },
      { say: 'Now step up and run one. You are not performing. You are keeping the clock, the room and the record, and that is all a good facilitator does.' },
      {
        lab: {
          title: 'Run the first meeting',
          at: 1,
          intro: 'Step up to the lectern. You are the facilitator of your team’s first meeting. Wen, Fatima and Ana are your teammates today.',
          steps: [
            {
              do: 'Open the meeting',
              see: 'You say, “By 4:25 we will each own a piece of the work and pick a review day.” Fatima starts the timer. Ana nods and opens the charter.',
            },
            {
              do: 'Divide the work',
              ask: 'Wen says, “I’ll do whatever is left.” What is the best response?',
              replies: [
                'Fine, you get the leftovers',
                'Thanks, Wen. Which piece would you like, and by when?',
                'Wen, please be more helpful',
              ],
              right: 1,
              why: 'Leftovers means no owner, and the question gives Wen a real choice and a date. It invites him in without scolding him.',
            },
            {
              do: 'Settle the review day',
              see: 'Two days are suggested. You ask for objections to Thursday. Fatima says she has a lab until 6, so you set the review for Thursday at 7 p.m.',
            },
            {
              do: 'Close the meeting',
              ask: 'What is the best way to end?',
              replies: [
                'Say thanks and everyone leaves',
                'Read back each action item with who and by when, then say when notes will come',
                'End in the middle so people feel free',
              ],
              right: 1,
              why: 'Reading back makes the commitments clear while everyone is still there. Saying when notes arrive means no one has to remember them.',
            },
          ],
          record: 'In your own words: which part of running a meeting do you expect to be hardest in your real group?',
          after: 'That is a real meeting, run well. Now do it for your own team.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a meeting, a work board and notes work together to keep a team on track.',
          look: ['owner', 'date', 'board', 'notes', 'action'],
          model: 'The meeting decides and divides the work. The board records each task with one owner and one date, so nothing is a wish. The notes, sent the same day, put the decisions and action items in writing, so everyone remembers the same thing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your meeting invitation',
          kind: 'write',
          prompt: 'Write the message that invites your real group to its first meeting. Say the outcome, give an agenda with minutes, and say who leads one item and what to bring.',
          starter: 'Hey everyone, we should meet about the project soon. Let me know when you are free.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'States an outcome (“by the end” or “we will decide/choose”)', uses: 'by the end|we will (decide|choose|pick|agree|divide)|by \\d', flags: 'i' },
            { name: 'Gives minutes for at least two items', count: '\\b\\d+\\s*(min|minutes)\\b', min: 2, flags: 'i' },
            { name: 'Names who leads or brings something', uses: 'will lead|leads|\\(\\w+\\)|bring|read', flags: 'i' },
            { name: 'Says the time or day', uses: '\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\w*|\\d\\s*(a\\.?m\\.?|p\\.?m\\.?)', flags: 'i' },
          ],
          hints: [
            'Open with the day, the length and the outcome: “Let’s meet Tuesday at 4 p.m. for 25 minutes. By the end we will each own a piece of the work.”',
            'List the agenda with minutes, like “Divide the work (all) – 10 minutes,” and say what to read or bring.',
          ],
          solution: 'Hi team, let’s meet Tuesday at 4 p.m. for 25 minutes in the library. By the end we will each own a piece of the work and pick a review day. Agenda: 1. Charter changes, 3 minutes (Ana). 2. Divide the work, 10 minutes. 3. Pick the review day, 7 minutes. 4. Read back action items, 5 minutes. Please read the charter and bring your calendar. Reply if you cannot make it.',
          review: 'Does the message state the result, give an agenda whose minutes add up, name who leads or brings something, and say when? It should be easy to act on in one read.',
          after: 'Send it to your real group today, and then hold the meeting.',
        },
      },
    ],
    recap: [
      'Send the invite and agenda a day ahead, with the outcome in the title and minutes that add up to the meeting length.',
      'Name a facilitator, a timekeeper and a note taker. State the outcome out loud, park tangents and invite quiet members by name.',
      'A work board has To do, Doing and Done, and every card has one owner and one date.',
      'Read back action items at the end and send notes the same day, with decisions, who, what and by when.',
    ],
    words: [
      { term: 'work board', means: 'a list of tasks in columns such as To do, Doing and Done, each with an owner and a date' },
      { term: 'facilitator', means: 'the person who guides a meeting and keeps it on track' },
      { term: 'read back', means: 'to repeat the action items aloud at the end so everyone agrees on them' },
      { term: 'owner', means: 'the one person responsible for finishing a task' },
      { term: 'time box', means: 'a fixed number of minutes given to an agenda item' },
    ],
    homework: {
      deed: 'Project step 2: run a real team meeting and send the notes',
      how: '1. Send your group the invite and agenda at least a day ahead, with minutes that add up to the meeting length. 2. Hold the meeting in person or on a call, for 25 to 30 minutes, and name the facilitator, timekeeper and note taker. 3. Start a work board on paper, in a sheet or in Trello, with one owner and one date per card. 4. Read back the action items. 5. Send notes the same day. Save the invite, the board and the notes.',
      link: 'https://trello.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'comm202-15',
    title: 'Project, step 3: check and improve',
    minutes: 13,
    goals: [
      'Measure how the team is doing with a count and a short survey',
      'Run a short retrospective: keep, stop and try',
      'Choose one change, try it and say how you will know it worked',
    ],
    steps: [
      {
        say: 'A week or two have passed. Your team has met and begun working. Now you check how it is going, honestly, and make it better.',
        board: {
          title: 'COMM 202 · Lesson 15: Check and improve',
          lines: [
            'Count: how many action items got done?',
            'Ask: a three-question pulse check',
            'Look back together: keep, stop, try',
            'Change one thing and see if it worked',
          ],
        },
      },
      { say: 'Good teams do not just work. They look at how they work, on a schedule. That habit is what makes the second month better than the first.' },
      { say: 'Do not wait for a crisis. Two weeks in is a good time for a first look, because small problems are cheap to fix and easy to see.' },
      {
        say: 'Start with a number. Count the action items the team promised and the ones it finished. Divide, and you have a completion rate.',
        board: {
          title: 'The completion rate',
          lines: [
            'Rate % = done ÷ promised × 100',
            'Count from your board and your notes',
            'Look at who and what, not only the total',
            'A number invites a question, not a punishment',
          ],
        },
      },
      {
        solve: {
          title: 'Your team’s completion rate',
          prompt: 'Your team promised 8 action items in its first two meetings, and 6 got done by their date. What was the completion rate, in percent?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Divide the done items by the promised items: 6 ÷ 8.',
            '6 ÷ 8 = 0.75. Multiply by 100.',
          ],
          solution: '6 ÷ 8 = 0.75, and 0.75 × 100 = 75%. Then ask why the two missed items slipped. Maybe they were too big, had no clear date, or someone was sick.',
          after: 'Seventy-five percent is a start. The interesting part is the two that slipped.',
        },
      },
      { say: 'Numbers only tell you what. To learn why, ask people. A short pulse check takes two minutes to answer and tells you things you cannot see.' },
      { say: 'Pulse checks work because they are short and regular. A long survey gets skipped, and a one-time survey cannot show a change.' },
      {
        say: 'Keep it to three questions, and let people answer privately, by text or on paper. People are more honest when no one is watching them answer.',
        board: {
          title: 'A three-question pulse check',
          lines: [
            '1. Do our meetings help you get work done? (1–5)',
            '2. Do you know exactly what you own this week? (1–5)',
            '3. What is one thing we should change?',
          ],
        },
      },
      {
        check: {
          ask: 'Why send the pulse check privately instead of asking aloud in the meeting?',
          replies: [
            'Private answers are shorter',
            'People answer more honestly when others cannot see or react to their answer',
            'It saves the group’s time',
          ],
          right: 1,
          why: 'Some people will not say a hard thing in front of the group, and a dominant voice can sway the rest. A private answer shows what people really think.',
        },
      },
      { say: 'When the answers are in, read them for patterns. If two people say they are not sure what they own, that is a pattern, not two complaints.' },
      {
        say: 'Then hold a short retrospective, in 15 minutes. Name what to keep, what to stop and what to try. End with one change, not ten.',
        board: {
          title: 'A short retrospective',
          lines: [
            'Keep: what is working that we should protect?',
            'Stop: what wastes our time or energy?',
            'Try: one small change for the next two weeks',
            'Pick one, name an owner, and say how we will know',
          ],
        },
      },
      { say: 'The retrospective is about the process, never the person. “Our handoffs were late” is a process. “Chris was late” starts a fight.' },
      {
        check: {
          ask: 'The pulse check shows three of four members are unsure of what they own. Which is the best “try” for the next two weeks?',
          replies: [
            'Hold longer meetings',
            'Put one name and one date on every card of the board, and read the board at each meeting',
            'Replace the team leader',
          ],
          right: 1,
          why: 'Unclear ownership is fixed with clear owners and dates, a small change the team can start tomorrow. Longer meetings or a new leader do not touch the cause.',
        },
      },
      { say: 'Thank people for honest answers, and say what you will do with them. If answers vanish without a reply, people stop giving them.' },
      { say: 'Say how you will know it worked. “By the next retro, nobody says they are unsure, and completion is above 80 percent.” Now you can check.' },
      { say: 'Let us watch a real retro. Listen for how the group talks about the process, and for the moment a pattern appears.' },
      {
        lab: {
          title: 'Watch a retrospective',
          at: 2,
          intro: 'Sit with the listeners. A student team of four is running its fifteen-minute retrospective. Notice how they handle a hard point.',
          steps: [
            {
              do: 'Listen to the Keep round',
              see: 'Ana says, “The 25-minute meetings are great.” Wen says, “I like that we post notes the same day.” Everyone nods.',
            },
            {
              do: 'Listen to the Stop round',
              see: 'Fatima says, “Our group chat is a mess, and I miss things.” Ben says, “Honestly, I sometimes do not know what I own.” The room goes quiet.',
            },
            {
              do: 'Read the pattern',
              ask: 'Two members said they miss or do not know things. What is the best reading?',
              replies: [
                'Two people are complaining',
                'A pattern: tasks and decisions are not in one clear place',
                'The team should stop meeting',
              ],
              right: 1,
              why: 'Two separate people pointing at one gap is a pattern, and it is about where information lives. The fix is a clearer system, not blame.',
            },
            {
              do: 'Choose the one change',
              ask: 'Which choice is the best single “try” for two weeks?',
              replies: [
                'Fix chat, add new tools, longer meetings and a new leader',
                'Put tasks and decisions on one shared board and review it at each meeting',
                'Wait and see',
              ],
              right: 1,
              why: 'One small, specific change that fits the pattern can be tested. A big bundle cannot be traced to a result, and waiting changes nothing.',
            },
          ],
          record: 'In your own words: what is the one change your real team should try next, and how will you know it worked?',
          after: 'One change, one owner, one way to check: that is how teams quietly get better.',
        },
      },
      {
        note: {
          prompt: 'Write your team’s completion rate so far and one thing you expect the pulse check to show.',
          example: 'Completion is 6 of 8, which is 75 percent. I expect people to say they like short meetings but are unsure about deadlines.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your retrospective summary',
          kind: 'write',
          prompt: 'Write a short summary to your team after the retro. Give the completion rate, one thing to keep, one to stop, the one change to try and how you will know it worked.',
          starter: 'We had a retro. Some things were good and some were bad. We will try to do better.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Gives a completion number', uses: '\\d+\\s*(%|percent)|\\d+\\s+of\\s+\\d+', flags: 'i' },
            { name: 'Names something to keep', uses: 'keep|working well|protect', flags: 'i' },
            { name: 'Names something to stop', uses: 'stop|drop|no longer|wastes', flags: 'i' },
            { name: 'Names one change to try and how to check it', uses: '(try|change).*(check|know|measure|by the next)|(check|know|measure).*(try|change)', flags: 'i' },
          ],
          hints: [
            'Open with the number: “We finished 6 of 8 action items, or 75 percent.”',
            'Then keep, stop, try: “Keep: 25-minute meetings. Stop: decisions in chat. Try: one shared board, and we will know it worked if completion is above 80 percent at our next retro.”',
          ],
          solution: 'Thanks for the retro, everyone. We finished 6 of 8 action items, or 75 percent. Keep: our 25-minute meetings and same-day notes. Stop: making decisions in the group chat, where they get lost. Try: one shared board with a name and a date on every card, reviewed at the start of each meeting. We will know it worked if nobody says they are unsure what they own and completion is above 80 percent at our next retro in two weeks.',
          review: 'Does the summary give the number, a keep and a stop about the process, one small change, and a clear way to tell whether it worked? It should blame no person.',
          after: 'Send it to your real team. A clear summary tells everyone the retro mattered.',
        },
      },
    ],
    recap: [
      'Completion rate = done ÷ promised × 100. Use the number to ask why, not to blame.',
      'A three-question pulse check, answered privately, shows what people will not say aloud. Read the answers for patterns.',
      'A short retro names what to keep, stop and try. Talk about the process, never the person, and choose one change.',
      'Say how you will know the change worked, and check at the next retro.',
    ],
    words: [
      { term: 'completion rate', means: 'the share of promised tasks that were finished on time, as a percent' },
      { term: 'pulse check', means: 'a very short survey that takes the temperature of a team' },
      { term: 'retrospective', means: 'a short meeting where a team looks back at how it worked and chooses a change' },
      { term: 'process', means: 'the way a team does its work, as opposed to the people in it' },
      { term: 'pattern', means: 'something that shows up more than once and so points to a cause' },
    ],
    homework: {
      deed: 'Project step 3: measure your team, run a retro and pick one change',
      how: '1. From your board and notes, count the action items promised and done, and work out the completion rate. 2. Send your group a private three-question pulse check by text or on paper. 3. Hold a 15-minute retro: keep, stop, try. Talk about the process, not people. 4. Choose one change, name its owner and write how you will know it worked. 5. Send a short summary to the group. Save the numbers, the answers, and the summary.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'comm202-16',
    title: 'Project, step 4: finish, show and what next',
    minutes: 14,
    goals: [
      'Assemble a one-page Team Playbook from your project',
      'Write honest résumé bullets for your team work with a result',
      'Tell the story in an interview using situation, task, action, result',
    ],
    steps: [
      {
        say: 'You have planned, run and improved a real team. Now you finish and show it, so the work lives on and can help you get the next opportunity.',
        board: {
          title: 'COMM 202 · Lesson 16: Finish and show',
          lines: [
            'Close the project with the team',
            'Assemble the Team Playbook',
            'Write résumé bullets that are true and specific',
            'Tell it as a story in an interview',
          ],
        },
      },
      { say: 'First, close well. Review the goal from your charter. Did the team meet it? Say so, thank people by name, and note what you learned.' },
      { say: 'A project that fades teaches little. A short closing meeting finishes the work, and a thank-you makes people want to work with you again.' },
      {
        say: 'Then assemble your Team Playbook. It is a short folder, a page or two, that holds the pieces you made, and you can show it to anyone.',
        board: {
          title: 'Your Team Playbook',
          lines: [
            '1. The charter: goal, roles, norms',
            '2. One agenda and the notes that followed',
            '3. The work board at start and at the end',
            '4. The retro summary, with the numbers',
            '5. Half a page: what I learned and would change',
          ],
        },
      },
      { say: 'Remove anything private. Use first names or initials, and ask the team before you share their words. Their trust matters more than your portfolio.' },
      { say: 'Keep a copy of everything in one folder on your computer or a cloud drive. Work left in a chat is hard to find a year later.' },
      {
        check: {
          ask: 'Your Playbook includes the team’s pulse check answers, which named a member who was upset. What should you do before showing it to anyone?',
          replies: [
            'Show it as it is, since it is true',
            'Remove names and private details, and ask the team before sharing',
            'Add more detail so it is convincing',
          ],
          right: 1,
          why: 'People answered privately and trusted you. Sharing their words without care breaks that trust. Removing names and asking first keeps both the evidence and the relationships.',
        },
      },
      {
        say: 'Next, the résumé. A good bullet starts with a strong verb, says what you did, and ends with a result, ideally a number. And it must be true.',
        board: {
          title: 'A résumé bullet, in three parts',
          lines: [
            'Verb: led, organized, set up, ran, improved',
            'What: the specific thing you did',
            'Result: a number or an outcome you can name',
            'Example: “Ran weekly 25-min meetings for a 4-person group”',
          ],
        },
      },
      { say: 'A strong verb matters. “Led,” “organized,” “ran,” “set up” and “improved” show action. “Responsible for” only shows you were nearby.' },
      { say: 'Use only real numbers from your own project. If you did not measure it, do not invent it. Interviewers check, and honesty is part of teamwork.' },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Responsible for group stuff and meetings',
            'Good team player and communicator',
            'Led a 4-person group with agendas and a board; on-time tasks rose from 4 of 8 to 6 of 8',
            'Attended many meetings',
          ],
          right: 2,
          why: 'It starts with a verb, says what was done and gives a real before and after. The others are vague claims that tell an employer nothing they can check.',
        },
      },
      {
        say: 'Now the interview. When someone asks, “Tell me about a time you led a team,” use a simple frame: situation, task, action, result.',
        board: {
          title: 'Tell it as a story: STAR',
          lines: [
            'Situation: the setting, in one sentence',
            'Task: what you were responsible for',
            'Action: what you did, step by step, using “I”',
            'Result: what happened, with a number if you can',
          ],
        },
      },
      { say: 'Spend most of your time on the action. Say “I,” not only “we,” so the interviewer hears what you did, and still give your team credit by name.' },
      { say: 'Keep it to about ninety seconds. End with what you learned or would do differently. That honesty makes a story believable.' },
      {
        lab: {
          title: 'Practice your STAR story',
          at: 1,
          intro: 'Step up to the lectern. An interviewer, played by Fatima, will ask about your team project. Answer in the STAR frame.',
          steps: [
            {
              do: 'Hear the question',
              see: 'Fatima says, “Tell me about a time you led a group.” She leans forward, and the speaker’s clock lights green.',
            },
            {
              do: 'Open your answer',
              ask: 'Which opening sets up the situation best?',
              replies: [
                'I am a great leader and I always get results',
                'Last fall I led a four-person chemistry study group that kept missing deadlines',
                'We did a team thing once',
              ],
              right: 1,
              why: 'It sets the scene in one sentence, with a role, a number of people and a problem. Claims like “great leader” come with no proof, and “a team thing” says nothing.',
            },
            {
              do: 'Describe your actions',
              see: 'You say, “I wrote a one-page charter, ran three 25-minute meetings with agendas, and put every task on a board with an owner and date.” Fatima writes it down.',
            },
            {
              do: 'Finish with the result',
              ask: 'Which closing is strongest?',
              replies: [
                'It went fine',
                'On-time tasks rose from 4 of 8 to 6 of 8. Next time I would send the board first',
                'We learned a lot',
              ],
              right: 1,
              why: 'A real before and after is proof, and the honest note about next time shows you learn from your work. “Fine” and “a lot” leave the interviewer with nothing.',
            },
          ],
          record: 'In your own words: what are your situation, task, action and result, in one line each?',
          after: 'That answer is ninety seconds long and could get you a second interview.',
        },
      },
      {
        note: {
          prompt: 'Write one true résumé bullet for your team project, with a verb, what you did and a result.',
          example: 'Organized a three-person study group: set weekly 25-minute meetings and a task board, and finished all six chapters by the deadline.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your team project. Each starts with a strong verb, says what you did and ends with a result you really measured.',
          starter: '- Responsible for group meetings\n- Good communicator',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Has two bullets (two lines starting with a dash)', count: '^\\s*[-•*]\\s', min: 2, flags: 'm' },
            { name: 'Starts with an action verb', uses: '^\\s*[-•*]\\s*(Led|Organized|Ran|Set up|Created|Improved|Scheduled|Coordinated|Built|Facilitated|Introduced|Raised)\\b', flags: 'im' },
            { name: 'Includes a number', count: '\\d', min: 2 },
            { name: 'Leaves out vague claims', lacks: 'team player|hard worker|good communicator|responsible for', flags: 'i' },
          ],
          hints: [
            'Start each line with a dash and a verb, such as “Led” or “Organized.”',
            'End with a real number: how many people, how many meetings, or how many tasks were done on time.',
          ],
          solution: '- Led a four-person study group for a chemistry course: wrote a one-page charter and ran three 25-minute meetings with agendas and same-day notes\n- Set up a shared task board with an owner and date on every card, raising on-time tasks from 4 of 8 to 6 of 8 in two weeks',
          review: 'Does each bullet begin with a verb, say a specific thing the writer did, and end with a result that could be checked? Nothing should be invented.',
          after: 'Put these on your résumé or in your portfolio as soon as the numbers are true.',
        },
      },
      {
        code: {
          title: 'Write your STAR story',
          kind: 'write',
          prompt: 'Write the story of your team project as you would say it in an interview, in about ninety seconds of words: situation, task, action and result.',
          starter: 'We did a project and it went well. I helped a lot and we got it done.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'Sets the situation', uses: 'situation|group|team|class|club|project', flags: 'i' },
            { name: 'Says your task or role (“my job”, “I was” or “I led”)', uses: 'my (job|role|task)|I was|I led|I organized|responsible', flags: 'i' },
            { name: 'Says what you did with “I” at least twice', count: '\\bI (wrote|ran|set|asked|made|built|sent|led|put|held|started)\\b', min: 2 },
            { name: 'Gives a result with a number', uses: '\\d+\\s*(%|percent)|\\d+\\s+of\\s+\\d+|from \\d+ to \\d+', flags: 'i' },
          ],
          hints: [
            'Start with one sentence on the group and the problem, then one on your role.',
            'Spend the middle on what “I” did, and end with the number and one thing you would change.',
          ],
          solution: 'Last fall I led a four-person study group for a chemistry course, and we kept missing deadlines. My task was to help us finish six chapters of practice sets by November 20. I wrote a one-page charter with roles and norms. I ran three 25-minute meetings with an agenda and sent notes the same day. I set up a task board with a name and a date on every card, and I asked each person privately what we should change. On-time tasks rose from 4 of 8 to 6 of 8, and we finished all six chapters on the 19th. Next time I would send the board before each meeting.',
          review: 'Does the story set the scene briefly, state the writer’s task, spend most words on actions the writer took, and end with a real result and a lesson? It should sound honest and specific.',
          after: 'Say it aloud twice and it will be ready for any interview.',
        },
      },
    ],
    recap: [
      'Close the project with the team: check the goal, thank people by name and note what you learned.',
      'A Team Playbook holds the charter, an agenda and notes, the board, the retro summary and what you learned. Remove private details first.',
      'A résumé bullet has a strong verb, what you did and a real result. Never invent numbers.',
      'Tell the story as situation, task, action and result, spend the most time on what you did, and end with what you would change.',
    ],
    words: [
      { term: 'Team Playbook', means: 'a short folder of the pieces that show how you led a team' },
      { term: 'résumé bullet', means: 'a one-line statement of what you did and what resulted' },
      { term: 'STAR', means: 'situation, task, action, result: a frame for telling a job-interview story' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'closing meeting', means: 'a final meeting that checks the goal and thanks the team' },
    ],
    homework: {
      deed: 'Project step 4: finish, assemble your Team Playbook and write your stories',
      how: '1. Hold a 15-minute closing meeting: check the goal from your charter, thank each person by name and note one lesson. 2. Assemble your Playbook: the charter, one agenda and its notes, the board at start and end, the retro summary and half a page on what you learned. Remove private details and ask the team before sharing. 3. Write two résumé bullets with real numbers. 4. Write and say aloud a 90-second STAR story. 5. Next, look at COMM 203 Persuasion and Rhetoric and COMM 301 Organizational Communication.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A new team is very polite. Nobody disagrees and everyone waits for the leader. Which stage is this?',
    replies: ['Storming', 'Norming', 'Performing', 'Forming'],
    right: 3,
    why: 'Polite, cautious and waiting for direction is forming. Storming comes when members start to argue over roles and goals.',
  },
  {
    ask: 'During a meeting, Leo summarizes the three options and Ana says, “Let’s hear from Chris, who hasn’t spoken.” Which is a maintenance role?',
    replies: ['Leo summarizing', 'Ana inviting Chris', 'Neither is a role', 'Both are task roles'],
    right: 1,
    why: 'Ana’s invitation looks after the group’s relationships. Leo’s summary is a task role, because it moves the work forward.',
  },
  {
    ask: 'A group of 6 grows to 10. About how many more pairs of people must keep in touch?',
    replies: ['4 more pairs', '10 more pairs', '30 more pairs', '45 more pairs'],
    right: 2,
    why: 'Pairs = n × (n − 1) ÷ 2. Six people have 15 pairs and ten have 45, so there are 30 more.',
  },
  {
    ask: 'Which best describes social loafing?',
    replies: ['Members avoid a topic to keep the peace', 'One person talks more than everyone else', 'People give less effort in a group because their share is hard to see', 'A group argues about roles in its second week'],
    right: 2,
    why: 'Social loafing is reduced effort in a group. Clear owners and visible work help. The others describe groupthink, dominating and storming.',
  },
  {
    ask: 'Which meeting invitation sentence states an outcome?',
    replies: ['We will talk about the budget', 'Let’s meet to catch up on things', 'Team sync, all topics welcome', 'By 3:30 we will agree on a $400 cap for the event'],
    right: 3,
    why: 'An outcome is a result you can check: either the group agreed on a cap or it did not. The others name only a subject.',
  },
  {
    ask: 'Seven people attend a one-hour meeting. Their time averages $30 an hour. What is the cost of their time?',
    replies: ['$210', '$30', '$37', '$420'],
    right: 0,
    why: 'Seven person-hours at $30 each is $210. Multiply people by hours by the hourly value.',
  },
  {
    ask: 'Which is a proper action item?',
    replies: ['We should consider the venue', 'Maya emails the venue for a quote by Wednesday at noon', 'The team will look into venues', 'Someone could contact the venue'],
    right: 1,
    why: 'It names who, what and when. The others have no owner or no deadline, so they tend to be forgotten.',
  },
  {
    ask: 'Option A scores ratings 4, 3, 5 with weights 3, 2, 1. Option B scores ratings 5, 2, 2 with the same weights. Which wins in the matrix?',
    replies: ['A, 23 to 21', 'B, 23 to 21', 'A, 12 to 9', 'They tie at 22'],
    right: 0,
    why: 'A = 3×4 + 2×3 + 1×5 = 12 + 6 + 5 = 23. B = 3×5 + 2×2 + 1×2 = 15 + 4 + 2 = 21. A wins, 23 to 21.',
  },
  {
    ask: 'A team must set a rule that everyone has to follow all term. Which method gives the strongest commitment?',
    replies: ['The leader decides alone', 'A close majority vote', 'The first idea suggested', 'Consensus, where all can live with it'],
    right: 3,
    why: 'People support what they helped decide and can live with. Authority is fast but weak in buy-in, and a narrow majority leaves a large unhappy minority.',
  },
  {
    ask: 'A teammate says, “You never think before you speak.” Which rewrite follows behavior, effect, request?',
    replies: ['In today’s meeting you cut Sam off twice, so he stopped sharing. Could you let people finish?', 'You are always careless', 'Please be nicer in meetings', 'I guess it does not matter'],
    right: 0,
    why: 'It names a specific act, shows its effect and makes a clear request. The others judge the person or are too vague to act on.',
  },
  {
    ask: 'In a 50-minute team meeting, Maya spoke for 30 minutes. What percent of the meeting was Maya talking?',
    replies: ['6%', '30%', '60%', '83%'],
    right: 2,
    why: 'Share = 30 ÷ 50 = 0.6, or 60%. For a five-person team the even share is 20%, so Maya holds three times a fair share. It is a clue to ask about, not a verdict.',
  },
  {
    ask: 'A meeting ends at 3:30. Item one ran until 3:12, and the items left need 9, 8 and 6 minutes. How many minutes must be cut or moved?',
    replies: ['3 minutes', '5 minutes', '8 minutes', '23 minutes'],
    right: 1,
    why: 'Time left is 3:30 − 3:12 = 18 minutes. Needed is 9 + 8 + 6 = 23. The cut is 23 − 18 = 5 minutes, protecting the decision and the action items.',
  },
  {
    ask: 'A teammate says, “I would prefer the hike, but I can live with the museum and I will help.” How should the team treat this?',
    replies: ['As consent, noting her preference', 'As a block until she agrees', 'As a reason to restart the vote', 'As a no that sends the item to the leader'],
    right: 0,
    why: 'A preference with a willingness to proceed is consent. Only a reasoned objection that the choice would cause harm blocks a decision. Noting her preference respects her without stalling the team.',
  },
  {
    ask: 'A teammate tells you, “Your report was confusing.” Which is the best first reply?',
    replies: ['That is unfair. You gave me no time', 'Fine, I will never write reports again', 'I will rewrite all of it tonight', 'Thanks for telling me. Which part lost you?'],
    right: 3,
    why: 'Thanking and asking for an example turns a vague complaint into something you can fix. Defending and collapsing both shut the conversation, and rewriting everything guesses at the problem.',
  },
  {
    ask: 'Five people attend a 30-minute meeting every week, 50 weeks a year. Their time averages $40 an hour. About what does the meeting cost in time each year?',
    replies: ['$2,500', '$5,000', '$10,000', '$1,000'],
    right: 1,
    why: 'One meeting is 5 × 0.5 × $40 = $100. Over 50 weeks that is $5,000. Pricing it helps the team ask whether the meeting earns its place.',
  },
  {
    ask: 'A meeting is set for 10 a.m. Pacific. What time is it in the Eastern time zone?',
    replies: ['7 a.m.', '10 a.m.', '12 p.m.', '1 p.m.'],
    right: 3,
    why: 'Eastern is three hours ahead of Pacific, so 10 a.m. PT is 1 p.m. ET. Write both zones in every invite so no one has to do the math.',
  },
  {
    ask: 'A RACI chart shows two people marked Accountable for the same task. What is the best fix?',
    replies: ['Make one Accountable and move the other to Responsible or Consulted', 'Add a third Accountable person to break the tie', 'Remove the task from the chart', 'Mark everyone Informed'],
    right: 0,
    why: 'A task needs exactly one owner who makes the final call. Moving the other person to Responsible or Consulted keeps their part and ends the confusion about who decides.',
  },
  {
    ask: 'A coworker keeps making unwelcome jokes about a teammate’s race, and the teammate is upset. What is the best step?',
    replies: ['Wait a month to see if it stops on its own', 'Joke back to lighten the mood', 'Report it to a manager or human resources', 'Post about it in the team chat'],
    right: 2,
    why: 'Harassment is not an ordinary disagreement to settle with a private talk. Workplaces have formal channels for it, and employers are expected to act once they know. Check your workplace’s policy.',
  },
  {
    ask: 'Your team finished 6 of its 8 action items. What is the best step in the retrospective?',
    replies: ['Say nothing, since 75 percent is fine', 'Blame the two people who missed', 'Add more tasks next time to catch up', 'Ask why two slipped, choose one change and try it next cycle'],
    right: 3,
    why: '6 ÷ 8 is 75%. The number invites a question about the process. One small change with a way to check it shows whether the fix worked, and blame would only make people hide problems.',
  },
  {
    ask: 'Which is the strongest résumé bullet for a student team project, assuming the numbers are true?',
    replies: ['Led a four-person group with weekly agendas and a task board, raising on-time tasks from 4 of 8 to 6 of 8', 'Responsible for group meetings', 'Good team player and communicator', 'Attended many team meetings'],
    right: 0,
    why: 'It starts with a verb, names specific actions and gives a checkable before and after. The others are vague claims. Only real numbers belong on a résumé, because interviewers ask about them.',
  },
];
