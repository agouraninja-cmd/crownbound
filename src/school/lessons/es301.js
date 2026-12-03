// ES 301 — Esports Organizations & Events. Professor Rosalind Vanderkellen, the
// Front Office in the Clubhouse (stations: the demonstration table, the planning
// board; Priscilla the marketing intern, drafting a sponsor pitch). The playbook of
// the people who run the business: building a team organization (staff, budget,
// break-even), producing a tournament (rulebook, seeding, byes, officials, a
// schedule), the broadcast and the content plan (casters, observer, producer,
// stream delay, audience numbers), and selling a sponsor with numbers (CPM, the
// pitch) and growing revenue. Every dollar figure in a worked example is made up
// and says so. Neighbouring classes: ES 201 (the industry, contracts, formats,
// health), SM 301 (general event planning), SM 201 (what a brand buys). The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'es301-1',
    title: 'Building and running a team organization',
    minutes: 13,
    goals: [
      'Lay out the staff of a small esports organization and what each person does',
      'List the main costs in a team budget',
      'Work out how much revenue a team needs to break even',
    ],
    steps: [
      {
        say: 'Welcome to ES 301. In ES 201 you studied the industry. Here you run something. Today, a team organization, from the first hire to the budget.',
        board: {
          title: 'ES 301 · Lesson 1: Running a Team Organization',
          lines: [
            'Who works for a team, and what they do',
            'What a team costs to run',
            'Break-even: the revenue you must reach',
          ],
        },
      },
      { say: 'Picture five players at a table. That looks like the whole team. It is not. Behind them is a small company with a payroll and a lease.' },
      {
        say: 'This is the staff of a small pro team. Not every team has every job, but every job gets done by someone.',
        board: {
          title: 'Staff of a small team',
          lines: [
            'General manager: signs players, owns the budget',
            'Head coach: runs practice and match strategy',
            'Analyst: studies video and the other teams’ habits',
            'Team manager: schedules, travel, daily logistics',
            'Content and partnerships: grow fans, serve sponsors',
          ],
        },
      },
      { say: 'The general manager decides who is on the roster and what the team can afford. Money decisions end up on this desk.' },
      { say: 'A coach and an analyst are different jobs. The coach teaches the players. The analyst studies data and opponents, and tells the coach what to try.' },
      { say: 'The team manager is the glue: flights, visas, practice schedule, hotels, meals. A player who misses a match over a passport is the manager’s failure.' },
      { say: 'Content and partnerships are not extras. Sponsors pay the bills, and content is how a team earns the audience that sponsors want.' },
      {
        say: 'Now the business shell. Most teams are set up as a company, often an LLC, so the owners are not personally liable for its debts.',
        board: {
          title: 'The business side',
          lines: [
            'A company, often an LLC (ask a lawyer about your state)',
            'Written contracts with every player and staff member',
            'Payroll: the employer pays taxes on top of pay',
            'Planning estimate: add about 10% to payroll',
            'Real figure: ask your accountant',
          ],
        },
      },
      {
        check: {
          ask: 'The analyst tells the head coach that the opponents lose most rounds when their star is slowed early. What is the analyst doing?',
          replies: ['Managing travel', 'Signing a new player', 'Negotiating sponsor deals', 'Turning match data into advice for the coach'],
          right: 3,
          why: 'Analysts study video and statistics, then give the coach something to act on. Travel is the team manager’s work and sponsors are partnerships’.',
        },
      },
      {
        lab: {
          title: 'Draw the organization chart',
          at: 1,
          intro: 'Come to the planning board. Priscilla has cards for each person on a new team. Let’s hang them in the order a good team would use.',
          steps: [
            {
              do: 'Hang the general manager at the top',
              see: 'The GM answers to the owner or the CEO. Every other card hangs below, since the GM holds the budget and the roster.',
            },
            {
              do: 'Hang the head coach',
              ask: 'To whom does the head coach usually report?',
              replies: ['The general manager', 'The sponsors', 'The players'],
              right: 0,
              why: 'The coach reports to the GM, who sets the roster budget and judges results. Players follow the coach but do not manage the staff.',
            },
            {
              do: 'Hang the analyst and the team manager',
              see: 'The analyst sits beside the coach. The team manager sits beside the GM. Each has a clear job, so nobody wonders who books the flights.',
            },
            {
              do: 'Hang the content and partnerships lead',
              ask: 'A sponsor wants a special video made for its launch. Who should hear it first?',
              replies: ['The head coach', 'The content and partnerships lead', 'The analyst'],
              right: 1,
              why: 'Sponsor promises are made and kept in partnerships. That person plans the work with the content staff and tells the GM what it will cost.',
            },
          ],
          record: 'In your own words: why is it a problem if nobody owns a job, like booking flights?',
          after: 'A chart is about answers. When something goes wrong, everyone should know whose job it is to fix.',
        },
      },
      { say: 'Now money. A team’s costs fall into a few piles. Add them up and you know what the team costs to exist.' },
      { say: 'Payroll comes first: players and staff. For most teams it is the biggest pile, and the one a manager can change least in mid-year.' },
      { say: 'Then housing, travel to events, equipment, content production, software, insurance and legal help. Small items, but they add up.' },
      {
        say: 'The number that matters most is break-even. It is the revenue where the team neither makes nor loses money.',
        board: {
          title: 'Break-even, with made-up costs',
          lines: [
            'Players: 5 × $60,000 = $300,000',
            'Coach $80,000 · analyst $55,000 · manager $50,000',
            'Payroll cost = salaries × 1.10 (taxes and benefits)',
            'Housing $60,000 · travel $70,000 · content $40,000',
            'Break-even revenue = all costs added up',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even revenue',
          prompt: 'Salaries: five players at $60,000, a coach at $80,000, an analyst at $55,000, a manager at $50,000. Add 10% to salaries for taxes and benefits. Other costs are housing $60,000, travel $70,000 and content $40,000. What revenue does the team need to break even?',
          answer: 703500,
          unit: 'dollars',
          accept: ['$703,500', '703500'],
          hints: [
            'First add all the salaries, then multiply by 1.10.',
            'Salaries are $485,000. Times 1.10 is $533,500. Now add the three other costs.',
          ],
          solution: 'Salaries = 300,000 + 80,000 + 55,000 + 50,000 = $485,000. With 10% added: 485,000 × 1.10 = $533,500. Other costs = 60,000 + 70,000 + 40,000 = $170,000. Total = 533,500 + 170,000 = $703,500.',
          after: '$703,500 a year, with no profit. If sponsors and the league together bring less, the team loses money and the owners must make up the gap.',
        },
      },
      {
        check: {
          ask: 'Revenue for the year comes to $650,000 against the $703,500 cost. What is the result?',
          replies: ['A $53,500 loss', 'A $53,500 profit', 'Exactly break-even', 'A $650,000 loss'],
          right: 0,
          why: 'Profit is revenue minus cost: 650,000 − 703,500 = −53,500. A negative number is a loss, which the owners must cover.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'If revenue falls $100,000 short of break-even, what two things could a GM do? Write one on the cost side and one on the revenue side.',
          example: 'Cost: hold a vacant staff job open. Revenue: add a content series a sponsor could buy.',
        },
      },
    ],
    recap: [
      'A team is a small company: a general manager, coach, analyst, team manager and content and partnerships staff behind the players.',
      'Costs: payroll (plus taxes and benefits), housing, travel, equipment, content and legal. Break-even revenue is all costs added up.',
      'An organization chart shows whose job is whose. A job nobody owns is a job that does not get done.',
    ],
    words: [
      { term: 'general manager', means: 'the person who builds the roster and controls the team’s budget' },
      { term: 'analyst', means: 'a staff member who studies video and data to advise the coach' },
      { term: 'LLC', means: 'a limited liability company, a business form that protects owners from the company’s debts' },
      { term: 'payroll', means: 'the total a business pays its employees; the employer’s taxes and benefits come on top' },
      { term: 'break-even', means: 'the revenue at which a business’s income equals its costs' },
      { term: 'organization chart', means: 'a diagram of who works for whom' },
    ],
    homework: {
      deed: 'Build a one-page budget for an imaginary team and find its break-even',
      how: 'Choose a roster size and staff. Look up two real salary ranges (a job listing site is fine). List every cost on a page, add 10% to salaries, and total it. Write the break-even and one sentence on where each dollar of revenue might come from.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'es301-2',
    title: 'Producing a tournament: rules and brackets',
    minutes: 13,
    goals: [
      'List what a tournament rulebook must settle before the first match',
      'Seed a bracket and place byes when the number of teams is not a power of two',
      'Estimate how long an event takes to play from its matches and stations',
    ],
    steps: [
      {
        say: 'Today you play the tournament organizer. The first thing you produce is not a stage. It is a document: the rulebook.',
        board: {
          title: 'Lesson 2: Producing a Tournament',
          lines: [
            'The rulebook and the officials',
            'Seeding a bracket',
            'Byes when teams do not fit',
            'How long will it take?',
          ],
        },
      },
      { say: 'Every dispute at an event comes down to one question: what did the rules say? If the answer is not written, you will argue about it live, on stream.' },
      {
        say: 'A good rulebook answers these questions before anyone arrives.',
        board: {
          title: 'What a rulebook must settle',
          lines: [
            'Who may play: age, region, one team per player',
            'Schedule: check-in time, match start, late limit',
            'Game settings: version, maps, how picks and bans work',
            'Disputes and pauses: who rules, how long a pause can be',
            'Conduct and penalties: warnings, forfeits, removal',
          ],
        },
      },
      { say: 'Be specific about lateness. “Be ready on time” is a fight waiting to happen. “A team more than 10 minutes late forfeits the match” is a rule.' },
      { say: 'Write down tiebreakers too. If a group ends with two teams on the same record, who goes through? Decide it now, not when the room is tense.' },
      { say: 'Rules need people to enforce them. Those are the officials: administrators, sometimes called admins, and referees.' },
      {
        say: 'A small event might have a few. A big one has teams of them.',
        board: {
          title: 'Officials and their jobs',
          lines: [
            'Head admin: makes the final ruling on disputes',
            'Match admins: watch games and check settings',
            'Technical support: fix machines and connections',
            'Anti-cheat or integrity staff: check for foul play',
            'Players know who to call, and call them first',
          ],
        },
      },
      { say: 'Publish the rulebook early, in one place, and ask every team to confirm it. “I never saw that rule” should not be an excuse on the day.' },
      { say: 'Neutral officials matter. An admin who works for one of the teams cannot rule on that team’s match. Trust is the whole point.' },
      {
        check: {
          ask: 'A team arrives 12 minutes after check-in closed. The rulebook says nothing about lateness. What is the problem?',
          replies: ['The team should be removed at once', 'The organizers must invent a ruling live, which will look unfair to someone', 'The rulebook is not needed', 'The match is a draw'],
          right: 1,
          why: 'A gap in the rules forces a live, arguable decision. Writing the limit and the penalty beforehand protects everyone, including the late team.',
        },
      },
      {
        lab: {
          title: 'Seed an eight-team bracket',
          at: 1,
          intro: 'Come to the planning board. Eight teams are ranked 1 to 8. Let’s place them so the best teams do not meet too early.',
          steps: [
            {
              do: 'Pair the top seed',
              ask: 'In a standard bracket, who plays the number 1 seed in round one?',
              replies: ['Seed 2', 'Seed 4', 'Seed 8'],
              right: 2,
              why: 'The best team gets the weakest opponent. Seeds in each first-round match add up to 9: 1 and 8, 2 and 7, 3 and 6, 4 and 5.',
            },
            {
              do: 'Place the other pairs',
              see: 'The top half holds 1 against 8 and 4 against 5. The bottom half holds 2 against 7 and 3 against 6. Seeds 1 and 2 are on opposite sides.',
            },
            {
              do: 'Play the bracket forward as the favorites win',
              ask: 'If every favorite wins, who meets in the semifinals?',
              replies: ['1 against 4, and 2 against 3', '1 against 2, and 3 against 4', '1 against 8, and 2 against 7'],
              right: 0,
              why: 'The top half sends 1 and 4 (the winners of 1/8 and 4/5). The bottom sends 2 and 3. Seeds 1 and 2 can only meet in the final.',
            },
            {
              do: 'Look at what seeding protects',
              see: 'Seeding keeps the strongest teams apart until late. It rewards a good season, and it makes the final likely to be a meeting of the best two.',
            },
          ],
          record: 'In your own words: how does a seed reward a team that played well before the event?',
          after: 'And you wrote that bracket the same way every tournament organizer does. Seeds that add up to the same number, strongest on opposite sides.',
        },
      },
      { say: 'Real events rarely have exactly 8 or 16 teams. What if 12 teams sign up? A bracket works in halves, so it needs a size that is a power of two.' },
      {
        say: 'The fix is a bracket of the next size up, and byes for the top seeds.',
        board: {
          title: 'Twelve teams, byes',
          lines: [
            'Next size up: 16 slots, so 4 slots stay empty',
            'Empty slots are byes: the top 4 seeds skip round 1',
            'Round 1: seeds 5–12 play, 4 matches',
            'Matches in all = teams − 1 = 11',
            'Rounds: 4 (round 1, quarterfinals, semis, final)',
          ],
        },
      },
      {
        say: 'Now the schedule, because a bracket is a promise about time. Matches take longer than anyone says, so plan with margin.',
        board: {
          title: 'Estimating the time (made-up numbers)',
          lines: [
            '12 teams: round 1 has 4 matches, then 4, 2 and 1',
            'Each match: 90 minutes with setup',
            '2 match stations running at the same time',
            'A round starts only when the last one is finished',
          ],
        },
      },
      {
        solve: {
          title: 'How long does the event run?',
          prompt: 'A 12-team single-elimination event has rounds of 4, 4, 2 and 1 matches. Every match takes 90 minutes including setup, two matches can run at once, and a round starts only after the last one ends. Ignore breaks. How many hours does the event take?',
          answer: 9,
          unit: 'hours',
          hints: [
            'For each round, the matches run in pairs. 4 matches take 2 time slots.',
            'Slots: round 1 is 2, round 2 is 2, round 3 is 1, the final is 1. That is 6 slots of 90 minutes.',
          ],
          solution: 'Two stations means two matches per slot. Round 1: 4 matches = 2 slots. Round 2: 4 matches = 2 slots. Round 3: 2 matches = 1 slot. Final: 1 match = 1 slot. Total 6 slots × 90 minutes = 540 minutes = 9 hours.',
          after: 'Nine hours before any breaks, delays or a best-of-five final. Plan for a longer day and tell the teams the schedule early.',
        },
      },
      {
        check: {
          ask: 'You add a third match station, so three matches can run at once. What happens to the 9-hour estimate?',
          replies: ['It stays 9 hours: 4 matches still need 2 slots', 'It drops to 6 hours', 'It drops to 4.5 hours', 'It rises to 12 hours'],
          right: 0,
          why: 'With 3 stations, 4 matches still need two slots, 2 matches one slot and the final one: still 6 slots. A fourth station would help. A third does not.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A team’s captain says a ruling was unfair. How does a written rulebook and a head admin help?',
          look: ['written', 'rulebook', 'head admin', 'final', 'consistent', 'fair'],
          model: 'The rulebook gives everyone the same standard in advance, so a ruling can point to a rule instead of an opinion. The head admin makes the final call and applies it the same way every time, which is what makes a decision feel fair.',
        },
      },
    ],
    recap: [
      'A rulebook settles who may play, the schedule and late limits, game settings, disputes, penalties and tiebreakers before the event.',
      'Seed so the top seed meets the lowest, each pair’s seeds adding to the same number. A bracket with empty slots gives byes to the top seeds.',
      'An elimination bracket plays teams − 1 matches. Time is matches, slots per round and minutes per match, plus a margin.',
    ],
    words: [
      { term: 'rulebook', means: 'the written rules of an event, agreed before it begins' },
      { term: 'admin', means: 'a tournament official who enforces the rules and settles disputes' },
      { term: 'forfeit', means: 'a loss given to a team that cannot or will not play' },
      { term: 'seeding', means: 'ranking teams so the best are kept apart in the bracket' },
      { term: 'bye', means: 'a free pass to the next round, with no match played' },
      { term: 'tiebreaker', means: 'a rule that decides which team goes through when records are equal' },
    ],
    homework: {
      deed: 'Write a one-page rulebook for a small tournament and check it for gaps',
      how: 'Pick a game and an eight-team event. Write rules for eligibility, check-in and lateness, game settings, disputes, conduct and tiebreakers. Hand it to a friend and ask them to find three questions it does not answer, then fix those.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'es301-3',
    title: 'Broadcast and content: casters and stream',
    minutes: 13,
    goals: [
      'Name the roles that put a match on screen and what each does',
      'Explain why live broadcasts use a stream delay',
      'Plan a weekly content schedule and compute hours watched',
    ],
    steps: [
      {
        say: 'A tournament that nobody sees pays no bills. Today: the broadcast, and the content that keeps a fan coming back between events.',
        board: {
          title: 'Lesson 3: Broadcast and Content',
          lines: [
            'Who puts a match on the screen',
            'The delay and the music rights',
            'A content plan for the week',
            'Counting the audience',
          ],
        },
      },
      { say: 'Watch any pro broadcast and you will hear two voices and see a camera moving through the game. A crew is behind all of it.' },
      {
        say: 'These are the main broadcast roles.',
        board: {
          title: 'Who makes the broadcast',
          lines: [
            'Play-by-play caster: calls what is happening now',
            'Color caster or analyst: explains why it matters',
            'Observer: operates the in-game camera for the viewers',
            'Producer: decides what the audience sees and when',
            'Director and graphics: switch cameras, show scores',
          ],
        },
      },
      { say: 'Casters are the voice. The play-by-play caster keeps pace, and the color caster adds the story. A good pair makes a slow match feel tense.' },
      { say: 'The observer is a hidden star. A player sees one view. The observer chooses the view that shows the fight, the sneak and the surprise.' },
      { say: 'The producer calls the show: when a replay runs, when to cut to the desk, when a break fits. In small events one person may do two jobs.' },
      {
        say: 'Now the problem of cheating by watching. If a team can see the live feed, it can learn where its enemy is.',
        board: {
          title: 'Stream delay',
          lines: [
            'Players might watch a live stream and learn enemy moves',
            'Fix: show the public stream after a delay',
            'Often a minute or more, set by the event’s rules',
            'Casters and viewers see the delayed picture',
          ],
        },
      },
      { say: 'The delay guards against ghosting, getting live information from the feed. It is no technical accident. It is part of keeping the game fair.' },
      {
        check: {
          ask: 'A team’s coach sits in the crowd with a phone showing the live public stream and texts the players. What does the delay protect against?',
          replies: ['Slow internet for fans', 'Sponsors’ logos being late', 'Casters making mistakes', 'Players getting live information about their opponents through the feed'],
          right: 3,
          why: 'Without a delay, anyone watching the feed could pass on hidden information. A delay, often a minute or more, makes that information stale.',
        },
      },
      {
        lab: {
          title: 'Visit the broadcast desk',
          at: 0,
          intro: 'Come to the demonstration table. We set out a small control room here. Let’s run a match in it, one role at a time.',
          steps: [
            {
              do: 'Sit at the observer’s seat',
              see: 'One screen follows a player. The observer swaps to the team fight just as it starts, then to a lone player flanking from the side. The audience sees the story.',
            },
            {
              do: 'Sit at the producer’s seat',
              ask: 'The match just ended in a shock upset. What should the producer do first?',
              replies: ['Cut to an ad', 'End the stream', 'Run an instant replay of the deciding moment'],
              right: 2,
              why: 'The audience wants to see how it happened. A replay is the natural next beat, then reactions, then the break.',
            },
            {
              do: 'Put on the caster’s headset',
              see: 'The play-by-play caster speaks in short bursts, naming positions and moves. The color caster waits for a gap, then explains why the choice mattered.',
            },
            {
              do: 'Check the rights',
              ask: 'The broadcast is about to play a popular song. What should the crew confirm first?',
              replies: ['That the song is loud enough', 'That the event has the license or permission to use it', 'That the song is on a playlist'],
              right: 1,
              why: 'Music is protected. Streaming platforms mute or remove a broadcast that plays it without permission. Use licensed or royalty-free music, and follow the publisher’s broadcast rules.',
            },
          ],
          record: 'In your own words: which broadcast role would you want to try, and why?',
          after: 'Everyone on that desk has a job, and the audience never notices when it is done well.',
        },
      },
      { say: 'A broadcast is only part of the picture. Fans want something between events: that is content, made all year.' },
      {
        say: 'A content plan sets what a team makes and when. A common way is to group it into a few lasting themes.',
        board: {
          title: 'A weekly content plan',
          lines: [
            'Matches: live streams and short highlight clips',
            'Behind the scenes: practice, travel, daily life',
            'Player personality: Q&A, challenges, streams',
            'Community: fan questions, giveaways, watch parties',
            'One calendar: who posts what, on which day',
          ],
        },
      },
      { say: 'Make it a habit, not a burst. Posting one good video each week for a year builds more than twelve videos in one month and then silence.' },
      { say: 'Clips travel further than whole matches. A 30-second highlight can reach people who would never watch a three-hour show.' },
      {
        say: 'Last, the measure. Sponsors ask how many people watched, so you need the numbers, and you need to know what they mean.',
        board: {
          title: 'Hours watched',
          lines: [
            'Hours watched = average viewers × hours of the show',
            'Example (made up): 12,000 average viewers',
            'A 6-hour broadcast',
            'Peak viewers show a moment. Hours watched shows loyalty.',
          ],
        },
      },
      {
        solve: {
          title: 'Hours watched',
          prompt: 'A broadcast averages 12,000 concurrent viewers for 6 hours. How many hours watched is that in total?',
          answer: 72000,
          unit: 'hours',
          accept: ['72,000', '72000 hours'],
          hints: [
            'Hours watched is average viewers times the length of the show in hours.',
            '12,000 × 6.',
          ],
          solution: 'Hours watched = average viewers × hours = 12,000 × 6 = 72,000 hours. If the average rose to 15,000 for the same show, hours watched would be 90,000.',
          after: 'Seventy-two thousand hours of attention. That is what you sell to a sponsor, and it comes from average viewers, not the peak.',
        },
      },
      {
        check: {
          ask: 'Two 4-hour shows. A averages 20,000 viewers and peaks at 30,000. B averages 25,000 and peaks at 28,000. Which has more hours watched?',
          replies: ['Show B, because it averaged more', 'Show A, because it peaked higher', 'They are equal', 'Neither can be measured'],
          right: 0,
          why: 'Hours watched uses the average: A is 80,000 hours and B is 100,000. A high peak is one moment. The average shows how many people stayed.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Sketch a content week for a team you like: one thing for each of matches, behind the scenes, personality and community.',
          example: 'Mon: a highlight clip. Wed: a practice-day vlog. Fri: a player Q&A. Sun: a fan watch party.',
        },
      },
    ],
    recap: [
      'A broadcast needs casters, an observer, a producer, a director and graphics. The observer picks what the audience sees.',
      'A stream delay keeps live information from reaching players. Music needs a license, and the game’s publisher sets broadcast rules.',
      'A content plan sets themes and a calendar. Hours watched equals average viewers times hours, and it beats the peak as a measure.',
    ],
    words: [
      { term: 'play-by-play caster', means: 'the commentator who calls the action as it happens' },
      { term: 'color caster', means: 'the commentator who explains strategy and why moments matter' },
      { term: 'observer', means: 'the person who controls the in-game camera for the audience' },
      { term: 'producer', means: 'the person who decides what the audience sees and hears, and when' },
      { term: 'stream delay', means: 'a set lag between the live match and the public broadcast' },
      { term: 'content calendar', means: 'a schedule of what a team posts and when' },
      { term: 'hours watched', means: 'average viewers multiplied by the length of the show in hours' },
    ],
    homework: {
      deed: 'Plan a four-week content calendar for a real or imagined team',
      how: 'Use a spreadsheet or paper. Make four columns (matches, behind the scenes, personality, community) and four weeks. Put one specific idea in every cell. Pick one idea and make a rough version, such as a 30-second clip or a script.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'es301-4',
    title: 'Sponsorship, revenue and growth',
    minutes: 13,
    goals: [
      'List what a sponsor wants to see in a pitch',
      'Compute a cost per thousand impressions (CPM) from a package',
      'Write a short sponsor pitch built on numbers, and plan more than one revenue stream',
    ],
    steps: [
      {
        say: 'The last lesson ties the others together. Everything you built so far costs money. Today you learn to earn it: the sponsor pitch, and growth.',
        board: {
          title: 'Lesson 4: Sponsors, Revenue, Growth',
          lines: [
            'What a sponsor really buys',
            'CPM, the sponsor’s yardstick',
            'Writing a pitch with numbers',
            'Growing without losing money',
          ],
        },
      },
      { say: 'Priscilla is drafting a pitch on the board. She says the first thing she learned: a sponsor does not want a logo. It wants customers.' },
      { say: 'So a pitch does not say “we are cool.” It says: here are the people we reach, and here is what you get for your money.' },
      {
        say: 'A sponsor looks for five things in your pitch.',
        board: {
          title: 'What a sponsor wants to see',
          lines: [
            'Audience: how many, how old, where, what they like',
            'Fit: do these fans buy what the brand sells?',
            'Deliverables: exactly what the brand gets',
            'Price: a clear number for the package',
            'Proof: how you will report results afterward',
          ],
        },
      },
      { say: 'Use real numbers from your own channels, and be honest. A sponsor who finds a made-up number will not return, and will tell others.' },
      { say: 'Ask a brand what it wants first: new customers, brand awareness or a product launch. A pitch aimed at its goal beats a general one.' },
      { say: 'Deliverables are the concrete things: a logo on the jersey, a mention in each broadcast, a sponsored video, a post. Count them and write them down.' },
      {
        say: 'Sponsors compare offers with a common yardstick: cost per thousand impressions, called CPM. An impression is one time an ad is seen.',
        board: {
          title: 'CPM: cost per thousand impressions',
          lines: [
            'CPM = price ÷ (impressions ÷ 1,000)',
            'Example (made up): a $30,000 package',
            'It delivers 2,400,000 impressions',
            '2,400,000 ÷ 1,000 = 2,400 thousands',
            'A lower CPM means a cheaper way to reach people',
          ],
        },
      },
      {
        solve: {
          title: 'Work out the CPM',
          prompt: 'A sponsor pays $30,000 for a package that delivers 2,400,000 impressions. What is the CPM, in dollars per thousand impressions?',
          answer: 12.5,
          tolerance: 0.01,
          unit: 'dollars per thousand',
          accept: ['$12.50', '12.50'],
          hints: [
            'Divide the impressions by 1,000 to count the thousands.',
            '2,400,000 ÷ 1,000 = 2,400. Now divide $30,000 by 2,400.',
          ],
          solution: 'Thousands of impressions = 2,400,000 ÷ 1,000 = 2,400. CPM = $30,000 ÷ 2,400 = $12.50. Each thousand views costs the sponsor $12.50.',
          after: 'A sponsor can set $12.50 against what other media cost. Your job is to show that your fans are worth it.',
        },
      },
      {
        check: {
          ask: 'A rival team offers a sponsor 2,400,000 impressions for $24,000. Compared with your $12.50 CPM, what is the rival’s CPM, and who looks cheaper?',
          replies: ['$10; the rival looks cheaper on this measure', '$10; you look cheaper', '$24; the rival looks cheaper', '$12.50; they are equal'],
          right: 0,
          why: '$24,000 ÷ 2,400 = $10. A lower CPM looks cheaper. You would need to show other value, such as a better-fitting audience or higher engagement.',
        },
      },
      {
        lab: {
          title: 'Read two pitches',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla has laid out two pitches to the same drink company. Tell me which would win.',
          steps: [
            {
              do: 'Read the first pitch',
              see: '“We are the biggest fan-favorite team in the scene. Everyone loves us. Put your logo on our jersey and watch the sales roll in. Name your price.”',
            },
            {
              do: 'Read the second pitch',
              see: '“We average 18,000 live viewers, and 70 percent are 16 to 24. For $30,000 you get a jersey logo, 20 broadcast mentions and four videos. We report views and clicks every month.”',
            },
            {
              do: 'Compare them',
              ask: 'What does the second pitch have that the first lacks?',
              replies: ['A louder tone', 'Numbers, exact deliverables, a price and a way to report', 'A longer description of the team'],
              right: 1,
              why: 'It names the audience, the package, the cost and how results will be shown. The first asks the sponsor to guess.',
            },
            {
              do: 'Find what the second pitch still needs',
              ask: 'If the drink company sells to adults over 30, what is the weakness?',
              replies: ['None; every audience is fine', 'The audience may not fit the brand’s customers', 'The price is too low'],
              right: 1,
              why: 'Fit matters. A strong audience is worth little to a brand whose customers are elsewhere. Pitch brands whose buyers are your fans.',
            },
          ],
          record: 'In your own words: what makes a pitch easy to say yes to?',
          after: 'Pitch the right company with the right numbers. That beats a cleverer pitch to the wrong one.',
        },
      },
      { say: 'Now you write one. Use the facts in the prompt. They are invented, but the method is the one real teams use.' },
      {
        code: {
          title: 'Write a sponsor pitch',
          kind: 'write',
          prompt: 'Write a pitch, 80 to 150 words, to a snack company. Facts: your team averages 18,000 live viewers; 70 percent are 16 to 24; the package is $30,000 for a jersey logo, 20 broadcast mentions and four videos; you report results monthly. Use those numbers.',
          starter: 'We are a great team and have lots of fans. Please sponsor us. We think you will love working with us and we will do a good job for you.',
          tests: [
            { name: '80 to 150 words', words: [80, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the audience size: 18,000', uses: '18,000' },
            { name: 'Gives the price: $30,000', uses: '\\$?30,000' },
            { name: 'Gives the audience share: 70 percent', uses: '\\b70\\b' },
            { name: 'Lists the deliverables: logo, mentions, videos', uses: '(?=[\\s\\S]*logo)(?=[\\s\\S]*mention)(?=[\\s\\S]*video)', flags: 'i' },
            { name: 'Says how results are reported', uses: 'report|results|measure', flags: 'i' },
          ],
          hints: [
            'Open with the audience: “Our team averages 18,000 live viewers, and 70 percent are 16 to 24.”',
            'Then the package, the price, and “we report results every month.” End with an offer to talk.',
          ],
          solution: 'Hello. Our team averages 18,000 live viewers on every broadcast, and 70 percent of them are between 16 and 24, the people who buy snacks while they watch. For $30,000 your brand receives a logo on our jersey, 20 mentions during our broadcasts and four videos made with your products. Every month we report views, clicks and mentions, so you can see what the money did. We would be glad to talk about what fits your next launch. Thank you for your time.',
          review: 'Look for: audience in numbers, fit with the brand, concrete deliverables, a clear price, and how results will be reported. No invented extra numbers.',
          after: 'Short, specific, and every claim can be checked. A buyer can say yes to that.',
        },
      },
      { say: 'Now growth. One sponsor deal is not a business. A healthy team builds several streams so that no single loss can sink it.' },
      {
        say: 'Here are the streams a growing team can add, and the cost of each.',
        board: {
          title: 'Revenue streams to build',
          lines: [
            'Sponsorship: the biggest, but it can leave',
            'Merchandise: needs stock, design and shipping',
            'Content: platform revenue and memberships, slow to build',
            'Events and coaching: need staff and time',
            'Growth must pay: more fans should mean more profit',
          ],
        },
      },
      { say: 'Beware growth that loses money. A big audience that costs more than it earns is not success. Know what each new fan costs and earns.' },
      {
        check: {
          ask: 'A merchandise line costs $9 to make and ship and sells for $8. Sales double. What happens to profit?',
          replies: ['It doubles', 'The loss doubles', 'It stays the same', 'It turns positive'],
          right: 1,
          why: 'Each item loses $1, so twice as many sales lose twice as much. Growth only helps when each unit earns more than it costs.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A team depends on one sponsor for 70% of its income. How would you reduce that risk over a year?',
          look: ['merchandise', 'content', 'sponsors', 'diversify', 'streams', 'audience'],
          model: 'Add other streams: merchandise, a content series with platform revenue and memberships, and more than one sponsor in different categories. Grow the audience so each stream gets bigger, and check that each new stream makes more than it costs.',
        },
      },
    ],
    recap: [
      'A sponsor wants audience, fit, deliverables, price and proof. A pitch states these with real numbers.',
      'CPM is the price divided by thousands of impressions. A lower CPM looks cheaper, though fit and engagement matter too.',
      'Build several revenue streams, and make sure growth pays for itself. Depending on one sponsor is a risk.',
    ],
    words: [
      { term: 'impression', means: 'one time an ad or logo is shown to a viewer' },
      { term: 'CPM', means: 'cost per thousand impressions: price ÷ (impressions ÷ 1,000)' },
      { term: 'deliverables', means: 'the exact things a sponsor receives in a deal' },
      { term: 'pitch', means: 'a short case for why a company should sponsor you' },
      { term: 'engagement', means: 'how much an audience reacts: clicks, comments, shares' },
      { term: 'diversify', means: 'to build several sources of income so no one loss is fatal' },
    ],
    homework: {
      deed: 'Write a real one-page sponsor pitch for a club, team or channel',
      how: 'Pick a real group you know: a school club, a local team or a channel. Collect two honest numbers (members, viewers or followers). Write a one-page pitch to a local business with the audience, the package, a price and how you will report results. Show it to someone who would know.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Who on a small esports team turns match video and statistics into advice for the head coach?',
    replies: ['The analyst', 'The team manager', 'The partnerships lead', 'The general manager'],
    right: 0,
    why: 'The analyst studies data and opponents. The coach teaches and decides, the team manager handles logistics and the GM handles roster and budget.',
  },
  {
    ask: 'A team’s salaries total $200,000. Add 10% for taxes and benefits, then $50,000 of other costs. What revenue breaks even?',
    replies: ['$250,000', '$270,000', '$290,000', '$300,000'],
    right: 1,
    why: 'Payroll cost = 200,000 × 1.10 = $220,000. Add $50,000 of other costs for $270,000.',
  },
  {
    ask: 'A team has revenue of $480,000 and costs of $520,000. What is the result?',
    replies: ['A profit of $40,000', 'Break-even', 'A loss of $40,000', 'A loss of $520,000'],
    right: 2,
    why: 'Revenue minus cost = 480,000 − 520,000 = −40,000, a loss the owners must cover.',
  },
  {
    ask: 'Which rule best avoids a dispute about late teams?',
    replies: ['“Teams should be on time.”', '“Late teams may be penalized at the admin’s mood.”', '“Be ready when you can.”', '“A team more than 10 minutes late forfeits the match.”'],
    right: 3,
    why: 'A good rule is specific: it names a time and a result. Vague rules lead to live arguments about what they meant.',
  },
  {
    ask: 'In a standard 8-team bracket, who plays the number 3 seed in round one?',
    replies: ['Seed 4', 'Seed 5', 'Seed 6', 'Seed 8'],
    right: 2,
    why: 'First-round seeds add up to 9, so 3 plays 6. The pairs are 1–8, 4–5, 2–7 and 3–6.',
  },
  {
    ask: 'Sixteen teams are in a single-elimination bracket with no byes. How many matches are played in total?',
    replies: ['8', '16', '30', '15'],
    right: 3,
    why: 'Each match knocks out one team, and 15 of the 16 must be knocked out. That is N − 1 = 15 matches.',
  },
  {
    ask: 'Why does an esports broadcast usually run on a stream delay?',
    replies: ['To keep the audience waiting', 'To stop players or coaches using the live feed to learn hidden information', 'Because streams are always slow', 'To let sponsors approve each moment'],
    right: 1,
    why: 'Without a delay, someone watching the stream could pass live information to the players. A lag of a minute or more makes it stale.',
  },
  {
    ask: 'A broadcast averages 8,000 viewers over a 5-hour show and peaks at 15,000. How many hours watched is that?',
    replies: ['40,000', '75,000', '8,000', '120,000'],
    right: 0,
    why: 'Hours watched = average viewers × hours = 8,000 × 5 = 40,000. The peak is one moment and does not enter the calculation.',
  },
  {
    ask: 'A sponsor pays $18,000 for 1,500,000 impressions. What is the CPM?',
    replies: ['$18.00', '$12.00', '$15.00', '$10.00'],
    right: 1,
    why: 'Thousands of impressions = 1,500,000 ÷ 1,000 = 1,500. CPM = $18,000 ÷ 1,500 = $12.00.',
  },
  {
    ask: 'Which pitch line is the strongest for a sponsor?',
    replies: ['“Everyone loves us.”', '“We will make your brand famous.”', '“Our fans are great.”', '“We average 18,000 live viewers; for $30,000 you get 20 mentions and monthly reports.”'],
    right: 3,
    why: 'It states the audience, the package, the price and how results will be reported. The others are claims a sponsor cannot check.',
  },
];
