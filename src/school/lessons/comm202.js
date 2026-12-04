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
];
