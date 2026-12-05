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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'es301-5',
    title: 'Stress-testing a team budget',
    minutes: 13,
    goals: [
      'Build a revenue plan and compare it with break-even',
      'Test the plan by taking away its biggest source of income',
      'Work out how many months of cash a shortfall leaves you',
    ],
    steps: [
      {
        say: 'In Unit 1 you found a team’s break-even. A budget that only works when nothing goes wrong is a wish. Today you try to break one.',
        board: {
          title: 'ES 301 · Practice: Stress-Testing a Budget',
          lines: [
            'Costs from Lesson 1: break-even $703,500 (made up)',
            'Revenue plan: what is expected, and how sure it is',
            'Stress test: remove the biggest income, look at the gap',
            'Runway: months until the cash is gone',
          ],
        },
      },
      { say: 'Meet Team Ember, invented for this class. Same costs as before: $703,500 a year. Now we plan what comes in.' },
      {
        say: 'Here is Ember’s revenue plan. Every figure is made up. Notice that each line has a different level of certainty.',
        board: {
          title: 'Team Ember · revenue plan (made up)',
          lines: [
            'Sponsors (three deals): $420,000 · signed contracts',
            'League revenue share: $150,000 · set by the league',
            'Prize winnings: $60,000 · a hope, not a promise',
            'Merchandise: $50,000 · an estimate',
            'Content and platform income: $40,000 · an estimate',
          ],
        },
      },
      { say: 'Add them: $720,000 against costs of $703,500. A surplus of $16,500. It looks fine. Now look at how fragile it is.' },
      { say: 'The first habit: sort income by how sure it is. A signed contract is firm. A league share is nearly firm. Prize money and merchandise are guesses.' },
      { say: 'The second habit is the stress test. Pick the worst realistic event and rerun the numbers. For most teams, that is losing the biggest sponsor.' },
      {
        check: {
          ask: 'Which line of Ember’s plan is the least safe to count on when you set next year’s salaries?',
          replies: ['The league revenue share', 'The signed sponsor contracts', 'The prize winnings', 'The cost of housing'],
          right: 2,
          why: 'Prize money depends on winning, so it can be zero. Plan salaries on firm income and treat prize money as a bonus if it comes.',
        },
      },
      {
        say: 'Now rerun it. Ember’s biggest sponsor is $180,000 of the $420,000. Say that sponsor leaves in January and nothing replaces it.',
        board: {
          title: 'Stress test: the big sponsor leaves',
          lines: [
            'Revenue: $720,000 − $180,000 = $540,000',
            'Costs stay: $703,500',
            'Result: $540,000 − $703,500 = −$163,500',
            'A $16,500 surplus became a $163,500 hole',
          ],
        },
      },
      {
        solve: {
          title: 'The gap without the sponsor',
          prompt: 'A team’s costs are $703,500. Its plan brings in $720,000, including one $180,000 sponsor. That sponsor leaves and is not replaced. How many dollars short is the team for the year?',
          answer: 163500,
          unit: 'dollars',
          accept: ['$163,500', '-163500', '-$163,500'],
          hints: [
            'Take the sponsor out of the revenue first.',
            'Revenue is now $540,000. Subtract that from the costs of $703,500.',
          ],
          solution: 'Revenue = 720,000 − 180,000 = $540,000. Costs = $703,500. Shortfall = 703,500 − 540,000 = $163,500.',
          after: 'That gap is the number you take to the owner on day one, together with what you will do about it.',
        },
      },
      { say: 'A gap is not the end. It is a question: cut costs, replace the income, or fund it from cash. Which one depends on how much cash you have.' },
      { say: 'That is runway: how many months the cash lasts at the current rate of loss. Divide cash by the monthly shortfall.' },
      {
        solve: {
          title: 'How long can the cash last?',
          prompt: 'The $163,500 shortfall arrives evenly over twelve months. The team holds $272,500 in cash. How many months until the cash is gone?',
          answer: 20,
          unit: 'months',
          hints: [
            'Divide the yearly shortfall by 12 for a monthly figure.',
            '$163,500 ÷ 12 = $13,625 a month. Now divide the cash by that.',
          ],
          solution: 'Monthly shortfall = 163,500 ÷ 12 = $13,625. Months = 272,500 ÷ 13,625 = 20.',
          after: 'Twenty months sounds comfortable. It is also the time you have to fix the problem, not a reason to wait.',
        },
      },
      {
        say: 'Two mistakes catch real managers, and both are easy to make. Check for them every time.',
        board: {
          title: 'Two budget mistakes',
          lines: [
            'Counting hoped-for money as income',
            'Forgetting timing: sponsors may pay in installments',
            'Payroll leaves every month, so cash must be there monthly',
            'A balanced year can still run out of cash in March',
          ],
        },
      },
      {
        check: {
          ask: 'A $120,000 sponsor pays in four equal installments, the first in March. Payroll is paid monthly from January. What risk does this create?',
          replies: [
            'None: it is the same $120,000 either way',
            'The team may run short of cash in January and February even though the year balances',
            'The sponsor must be paid back',
            'Costs fall because of the delay',
          ],
          right: 1,
          why: 'A budget can balance over a year and still fail in a month. Plan cash month by month, not only year by year.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three stress tests you would run on any team budget, in your own words.',
          example: 'Biggest sponsor leaves. Prize money is zero. A payment arrives two months late.',
        },
      },
      { say: 'Finally, a rule of thumb many managers use: keep a contingency, often a few percent of costs, for surprises. Treat that as judgment, not law.' },
      { say: 'Your owner will ask three things: where do we stand, what could go wrong, and what will you do about it. A stress test answers all three.' },
    ],
    recap: [
      'Sort income by certainty: signed contracts are firm, prize money and merchandise are guesses.',
      'Stress-test by removing the biggest income and recomputing the gap. A thin surplus can hide a large hole.',
      'Runway is cash divided by the monthly shortfall. Plan cash month by month, because timing can break a balanced year.',
    ],
    words: [
      { term: 'stress test', means: 'rerunning a plan with a bad event to see if it survives' },
      { term: 'runway', means: 'the number of months the cash lasts at the current loss rate' },
      { term: 'shortfall', means: 'the amount by which income falls below costs' },
      { term: 'contingency', means: 'money set aside for surprises' },
      { term: 'cash flow', means: 'when money actually comes in and goes out, month by month' },
    ],
    homework: {
      deed: 'Build a one-page budget for a real club or team and stress-test it',
      how: '1. Pick a real group you know (a school club, a gaming group or a local team) or invent one. 2. In a spreadsheet, list yearly costs and expected income. 3. Mark each income line firm, likely or a guess. 4. Remove the biggest income line and compute the gap. 5. Divide any cash on hand by the monthly gap. 6. Write two sentences on what you would do. Save the sheet.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'es301-6',
    title: 'Choosing and counting formats',
    minutes: 13,
    goals: [
      'Count the matches in round robin and double-elimination events',
      'Pick a format that fits the number of teams and the time you have',
      'Break a three-way tie with a rule set in advance',
    ],
    steps: [
      {
        say: 'In Unit 1 you built single-elimination brackets. Real events use other formats. Today you count their matches so you can promise a schedule.',
        board: {
          title: 'ES 301 · Practice: Choosing a Format',
          lines: [
            'Single elimination: teams − 1 matches',
            'Double elimination: about 2 × teams − 2',
            'Round robin: everyone plays everyone',
            'Swiss: set rounds, similar records meet',
          ],
        },
      },
      { say: 'First the problem with single elimination. One bad match and a team that traveled all day goes home after an hour.' },
      { say: 'Fans feel it too. The best team can lose in round one, and the final may then be a match nobody expected.' },
      { say: 'Double elimination fixes that: a team has to lose twice. Losers drop to a second bracket, and the two sides meet at the end.' },
      {
        say: 'Count the matches. Everyone but the champion loses once or twice. Each match produces one loss, so matches come from counting losses.',
        board: {
          title: 'Counting a double-elimination bracket',
          lines: [
            'Champion has 0 or 1 losses; everyone else has exactly 2',
            'Losses = 2 × (teams − 1) + 0 or 1',
            'Matches = 2 × teams − 2, or one more with a reset',
            'The reset: the losers-side finalist beats a once-beaten champion',
            '8 teams: 14 matches, 15 with a reset',
          ],
        },
      },
      {
        solve: {
          title: 'Double elimination, 12 teams',
          prompt: 'A 12-team double-elimination event has no grand-final reset. How many matches are played in total?',
          answer: 22,
          unit: 'matches',
          hints: [
            'Use matches = 2 × teams − 2 when there is no reset.',
            '2 × 12 = 24, then subtract 2.',
          ],
          solution: 'Matches = 2 × 12 − 2 = 22. Each of the 11 non-champions loses twice, which gives 22 losses and so 22 matches.',
          after: 'Twenty-two. If the reset is played, 23. Always schedule for the longer case.',
        },
      },
      { say: 'Next, round robin. Everyone plays everyone once. Each team plays n − 1 matches, and every match has two teams, so you divide by two.' },
      {
        say: 'Round robin is fair and also long, because it grows quickly. Watch what happens when you add teams.',
        board: {
          title: 'Round robin: n × (n − 1) ÷ 2',
          lines: [
            '4 teams: 6 matches',
            '6 teams: 15 matches',
            '8 teams: 28 matches',
            '10 teams: 45 matches',
          ],
        },
      },
      {
        solve: {
          title: 'A round-robin group',
          prompt: 'Ten teams play a single round robin. Every team plays every other team once. How many matches is that?',
          answer: 45,
          unit: 'matches',
          hints: [
            'Each team plays 9 others.',
            '10 × 9 = 90, but that counts each match twice. Divide by 2.',
          ],
          solution: 'Matches = 10 × 9 ÷ 2 = 45.',
          after: 'Forty-five matches is a lot. That is why big events use small round-robin groups, then a bracket.',
        },
      },
      { say: 'Many events do just that: groups of four play a round robin, and the top two of each group go to a bracket. Fair early, short at the end.' },
      { say: 'A group of four has six matches. Four groups make 24 matches, then a bracket of eight adds seven more. That is 31 matches in all.' },
      {
        check: {
          ask: 'Forty teams, one day, four stations. You want every team to play at least three matches. Which format fits best?',
          replies: [
            'Single elimination, since it is shortest',
            'Swiss with four rounds, or groups followed by a bracket',
            'A single round robin of all forty',
            'A coin flip',
          ],
          right: 1,
          why: 'Single elimination sends half the teams home after one match. A full round robin of forty is 780 matches. Swiss or groups guarantee several matches in a manageable time.',
        },
      },
      { say: 'Swiss deserves a word. Players are paired with others on the same record, round after round, and nobody is sent home early.' },
      { say: 'A clear winner appears after about log₂ of the player count in rounds. Sixteen players need four rounds, and each round is eight matches.' },
      { pause: PAUSE },
      { say: 'Now the tiebreaker. In a round robin, three teams finish 3–2. Each beat one of the others, so a head-to-head circle settles nothing.' },
      {
        say: 'The rulebook must say, before play, what comes next. Here is a common order. It must be written down early, or you will be accused of picking one.',
        board: {
          title: 'A tiebreaker order (one example)',
          lines: [
            '1. Head-to-head result, if only two teams are tied',
            '2. Game or map difference across all matches',
            '3. Head-to-head among the tied group only',
            '4. A playoff match, if time allows',
          ],
        },
      },
      {
        check: {
          ask: 'Three teams are tied 3–2 and have beaten each other in a circle. Your rulebook says to use game difference next. What have you avoided?',
          replies: [
            'Any chance of a tie ever',
            'The accusation that you chose the rule after seeing who it favored',
            'The need to schedule matches',
            'Paying the officials',
          ],
          right: 1,
          why: 'A rule that was published first is fair because nobody knew who it would help. A rule made up afterward looks like favoritism even when it is not.',
        },
      },
      {
        explain: {
          ask: 'You have 16 teams, one day, and want every team to play several matches. Which format would you pick and why?',
          look: ['groups', 'swiss', 'double', 'matches', 'time', 'bracket'],
          model: 'Groups of four in a round robin, then a bracket for the top teams, or a Swiss event with four rounds. Both guarantee every team three or more matches and fit one day, while a single elimination bracket would end most teams’ day after one match.',
        },
      },
    ],
    recap: [
      'Double elimination plays about 2 × teams − 2 matches, one more with a grand-final reset. Round robin plays n × (n − 1) ÷ 2.',
      'A round robin grows fast, so large events use small groups and then a bracket, or Swiss rounds.',
      'Publish the tiebreaker order before play begins, so no rule can look chosen to help someone.',
    ],
    words: [
      { term: 'double elimination', means: 'a bracket where a team is out only after two losses' },
      { term: 'round robin', means: 'a format where every team plays every other team' },
      { term: 'Swiss', means: 'a format with fixed rounds where teams with similar records meet' },
      { term: 'grand final reset', means: 'an extra match when the once-beaten team wins the final' },
      { term: 'tiebreaker', means: 'a rule, set in advance, that separates teams with equal records' },
    ],
    homework: {
      deed: 'Draw a six-team double-elimination bracket and count its matches',
      how: '1. Make a free account at challonge.com, or use paper. 2. Enter six invented team names. 3. Create a double-elimination bracket and note how many matches it shows. 4. Check the count against 2 × 6 − 2 = 10, plus one if the reset is on. 5. Write one sentence on what you would do if two matches ran late. Save a screenshot or photo.',
      link: 'https://challonge.com',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'es301-7',
    title: 'Run of show: a schedule with a buffer',
    minutes: 13,
    goals: [
      'Build a one-day schedule from matches, stations and breaks',
      'Add a buffer in minutes and decide what to cut if you fall behind',
      'Tell what can run in parallel and what has to wait',
    ],
    steps: [
      {
        say: 'A bracket tells people who plays whom. A run of show tells everyone where to be at what time. Today you build one for an event.',
        board: {
          title: 'ES 301 · Practice: The Run of Show',
          lines: [
            'The event: eight teams, single elimination',
            'Best-of-three matches, two stations',
            'Check-in, rounds, breaks, awards',
            'A buffer, and a rule for falling behind',
          ],
        },
      },
      { say: 'A run of show is a list of times with an owner for each line. It is the one page that the admin, the producer and the venue all share.' },
      { say: 'Print it, or pin it where everyone can see it. When someone asks what happens next, the answer is a line on that page.' },
      {
        say: 'Start with how long one match takes. A best-of-three can end in two games or go to three. Plan for the long case, not the average.',
        board: {
          title: 'One match slot (made up)',
          lines: [
            'Three games × 30 minutes = 90 minutes',
            'Turnover: players swap, settings, admin check = 10 minutes',
            'Planned slot = 100 minutes',
            'Most matches will finish early. Plan for the worst.',
          ],
        },
      },
      { say: 'Now eight teams, single elimination: four quarterfinals, two semifinals, one final. That is seven matches, on two stations.' },
      {
        say: 'Slots: two for the quarterfinals, one for the semifinals, one for the final. Four slots of 100 minutes. Then the extras.',
        board: {
          title: 'The day, step by step',
          lines: [
            '9:00 doors and check-in · 10:00 first match',
            'Four slots × 100 minutes = 400 minutes of matches',
            'Two 30-minute breaks between rounds = 60 minutes',
            'Awards 20 minutes after the final',
          ],
        },
      },
      {
        solve: {
          title: 'When does the final end?',
          prompt: 'The first match starts at 10:00. Matches fill four 100-minute slots, with two 30-minute breaks between rounds. How many minutes after 10:00 does the final end?',
          answer: 460,
          unit: 'minutes',
          hints: [
            'Matches take 4 × 100 minutes. Add the breaks.',
            '400 minutes of matches plus 60 minutes of breaks.',
          ],
          solution: 'Matches = 4 × 100 = 400 minutes. Breaks = 2 × 30 = 60 minutes. Total = 460 minutes, which is 7 hours 40 minutes: the final ends at 5:40 PM.',
          after: 'A 5:40 finish, then awards. Now add the cushion that real events need.',
        },
      },
      { say: 'Real days run late. A game crashes, a player’s headset breaks, a ruling takes twenty minutes. A buffer is time you add on purpose for that.' },
      { say: 'People often add a buffer as a share of the total, such as 10 to 20 percent. It is a planning habit, not a rule. Pick a number and say so.' },
      {
        solve: {
          title: 'The buffer',
          prompt: 'You add a 15% buffer to the 460 minutes of matches and breaks. How many minutes does the buffer add?',
          answer: 69,
          unit: 'minutes',
          hints: [
            '15% is 0.15.',
            '460 × 0.15 = 69.',
          ],
          solution: '460 × 0.15 = 69 minutes. The new plan is 529 minutes, nearly 9 hours.',
          after: 'Tell teams the schedule with the buffer in it, so a delay does not mean a surprise.',
        },
      },
      {
        check: {
          ask: 'The semifinals cannot start until both quarterfinal slots finish. What is this dependency called?',
          replies: [
            'Parallel work',
            'A critical path: the chain of steps that sets the earliest finish',
            'A buffer',
            'A tiebreaker',
          ],
          right: 1,
          why: 'The critical path is the chain of steps where a delay pushes the end. The stream setup can run in parallel and does not delay the matches.',
        },
      },
      { say: 'Other jobs run beside the matches and can be done by other people: setting up the stream, handing out lunch, updating the bracket display.' },
      { say: 'Those jobs are parallel work. Put them on the same page as the matches, so nobody is pulled off a task that the day depends on.' },
      { say: 'Mark each line of your run of show with an owner’s name. A line with no owner is a line that nobody does.' },
      { pause: PAUSE },
      {
        say: 'Last, decide your cut rule before the day. If you are an hour behind at the semifinals, what shrinks? It must be agreed in advance.',
        board: {
          title: 'A cut rule, agreed in advance',
          lines: [
            'More than 45 minutes behind: shorten the breaks',
            'More than 60 behind: semifinals become best-of-one',
            'The final stays best-of-three',
            'Teams hear this at check-in, not at 6 PM',
          ],
        },
      },
      {
        check: {
          ask: 'You are 70 minutes behind. Your published cut rule says semifinals become best-of-one. A team asks you to keep best-of-three. What do you do?',
          replies: [
            'Change the rule for them',
            'Follow the rule everyone was told, and explain it kindly',
            'Cancel the final',
            'Ask the loudest team to vote',
          ],
          right: 1,
          why: 'A rule announced in advance protects you from favoritism. Changing it for one team is unfair to the others and sets up the next argument.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why plan for the long match, not the average one?',
          example: 'A schedule built on averages is late half the time. A schedule built on the long case is on time most of the time.',
        },
      },
    ],
    recap: [
      'Plan each match slot for the long case, then add turnover. Multiply by the slots per round and add the breaks.',
      'Add a buffer, such as 15%, and tell teams the schedule with the buffer in it.',
      'Give every line an owner, know your critical path, and agree a cut rule before the day starts.',
    ],
    words: [
      { term: 'run of show', means: 'a timed list of everything that happens at an event, with owners' },
      { term: 'buffer', means: 'extra time added on purpose so delays do not break the day' },
      { term: 'turnover', means: 'the time between one match ending and the next beginning' },
      { term: 'critical path', means: 'the chain of steps that decides the earliest possible finish' },
      { term: 'cut rule', means: 'a rule agreed in advance for what shrinks when the day runs late' },
    ],
    homework: {
      deed: 'Write a run of show for a small tournament, with a buffer and a cut rule',
      how: '1. Pick a game and eight real or invented teams. 2. Decide a match slot in minutes and how many matches can run at once. 3. Make a table in a document or spreadsheet: time, what happens, who owns it. 4. Add breaks and a 15% buffer. 5. Write your cut rule in one sentence. 6. Ask a friend to find one thing that could make the day run late, and fix it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'es301-8',
    title: 'Audience numbers and sponsor math',
    minutes: 13,
    goals: [
      'Work out hours watched for a whole event, pre-show included',
      'Compare two sponsor packages by their CPM',
      'Report numbers honestly, including when you fall short',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned hours watched and CPM. Today they get harder. A sponsor will check your arithmetic, and you should check it first.',
        board: {
          title: 'ES 301 · Practice: Audience and Sponsor Math',
          lines: [
            'Average viewers, peak viewers, hours watched',
            'CPM across more than one package',
            'What to do when you deliver less than promised',
            'Never inflate a number',
          ],
        },
      },
      { say: 'Start with the definitions, because they get mixed up. Peak is the highest moment. Average is the usual level through the show.' },
      { say: 'Sponsors care about average more than peak. A peak is one exciting minute. An average is what your brand sits in front of all day.' },
      {
        say: 'Hours watched is the total time everyone spent watching. For a stretch of the show, multiply the average viewers by the hours.',
        board: {
          title: 'Hours watched, step by step',
          lines: [
            'Hours watched = average viewers × hours',
            'Do each part of the show on its own, then add',
            'Pre-show: 4,000 viewers for 1 hour = 4,000 hours',
            'Main show: 12,000 viewers for 6 hours = 72,000 hours',
          ],
        },
      },
      { say: 'Why split it up? Because the audience is rarely the same all day. A pre-show draws fewer people. Averaging the two together hides that.' },
      { say: 'Also keep unique viewers apart from hours watched. Unique viewers count people once. Hours watched count time. They answer different questions.' },
      {
        solve: {
          title: 'Hours watched for the whole event',
          prompt: 'The pre-show runs 1 hour with 4,000 average viewers. The main show runs 6 hours with 12,000 average viewers. How many hours watched in total?',
          answer: 76000,
          unit: 'hours',
          accept: ['76,000'],
          hints: [
            'Compute the pre-show and the main show separately.',
            '4,000 × 1 = 4,000 and 12,000 × 6 = 72,000. Add them.',
          ],
          solution: 'Pre-show: 4,000 × 1 = 4,000. Main show: 12,000 × 6 = 72,000. Total = 76,000 hours watched.',
          after: 'Seventy-six thousand hours. That figure is easy for a sponsor to check against your platform’s own analytics.',
        },
      },
      {
        say: 'Now CPM across packages. Two sponsors offer deals, and the team wants to know which one is the better price for what it delivers.',
        board: {
          title: 'The Sponsor’s Questions',
          lines: [
            'How many people will see my brand?',
            'Are they the people who buy from me?',
            'What does it cost per thousand?',
            'How will you prove it afterward?',
          ],
        },
      },
      {
        say: 'CPM is the price divided by the thousands of impressions. Compare two offers to the same audience.',
        board: {
          title: 'Two packages (made up)',
          lines: [
            'Package A: $24,000 for 2,000,000 impressions',
            'A: 2,000 thousands, so CPM = $24,000 ÷ 2,000 = $12.00',
            'Package B: $15,000 for 1,200,000 impressions',
            'B: 1,200 thousands, so CPM = ?',
          ],
        },
      },
      {
        solve: {
          title: 'The CPM of package B',
          prompt: 'Package B costs $15,000 and delivers 1,200,000 impressions. What is its CPM, in dollars per thousand?',
          answer: 12.5,
          unit: 'dollars',
          accept: ['$12.50', '12.50'],
          hints: [
            'First turn the impressions into thousands: 1,200,000 ÷ 1,000.',
            '$15,000 ÷ 1,200 thousands.',
          ],
          solution: 'Thousands of impressions = 1,200. CPM = 15,000 ÷ 1,200 = $12.50. Package A is $12.00, so A is slightly cheaper per thousand.',
          after: 'A costs more in total yet charges less per thousand. CPM lets you compare unequal deals fairly.',
        },
      },
      {
        check: {
          ask: 'Package A promised 2,000,000 impressions at a $12 CPM, but you delivered only 1,500,000. What is the shortfall worth?',
          replies: ['$3,000', '$6,000', '$12,000', '$24,000'],
          right: 1,
          why: 'The shortfall is 500,000 impressions, which is 500 thousands. At $12 each that is $6,000. Teams often owe this back as a make-good, such as extra mentions.',
        },
      },
      { say: 'A make-good repays a shortfall: extra mentions, a bonus video or a discount. Tell the sponsor early, before they find it themselves.' },
      { say: 'On honesty: never inflate a number. Viewer bots, paid fake viewers and creative rounding are what end sponsorships and careers.' },
      { say: 'Sponsors ask to see the platform’s own analytics. If your report says 12,000 and the screenshot says 9,000, the problem is no longer the 3,000.' },
      { say: 'It is the trust. Once a sponsor catches one inflated number, they discount every other number you ever give them.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'Two platforms report “viewers” and define the word differently. What should you do before adding their numbers?',
          replies: [
            'Add them and call the total unique viewers',
            'Check each definition, and report them separately if they differ',
            'Use whichever number is bigger',
            'Skip the report',
          ],
          right: 1,
          why: 'Adding unlike numbers gives a figure no one can defend. Say which platform and which measure each number comes from.',
        },
      },
      {
        explain: {
          ask: 'You will fall 25% short of the impressions you promised a sponsor. How do you handle it?',
          look: ['tell', 'early', 'make-good', 'honest', 'extra', 'report'],
          model: 'Tell the sponsor early and with the real numbers, then offer a make-good such as extra mentions or a bonus video worth the shortfall. An honest early message keeps the relationship, while a late surprise ends it.',
        },
      },
    ],
    recap: [
      'Hours watched = average viewers × hours. Work each part of the show on its own, then add.',
      'CPM = price ÷ thousands of impressions. It lets you compare packages of different sizes.',
      'If you fall short, tell the sponsor early and offer a make-good. Never inflate a number or add unlike measures.',
    ],
    words: [
      { term: 'average viewers', means: 'the typical number watching at once across a show' },
      { term: 'hours watched', means: 'average viewers multiplied by hours: total watching time' },
      { term: 'make-good', means: 'extra value given to a sponsor to repay a shortfall' },
      { term: 'analytics', means: 'the numbers a platform reports about an audience' },
      { term: 'viewbotting', means: 'using fake viewers to inflate numbers, which is dishonest' },
    ],
    homework: {
      deed: 'Log a real stream’s viewers over an hour and work out its numbers',
      how: '1. Pick a public live stream you like. 2. Every ten minutes for an hour, write down the viewer count shown. 3. Average your six counts. 4. Multiply by one hour for hours watched. 5. Imagine a $3,000 package that gets 200,000 impressions and compute its CPM. 6. Save your table and your two answers.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'es301-9',
    title: 'Case: onboarding a player and planning a trip',
    minutes: 14,
    goals: [
      'List what a new player needs before the first day and the first trip',
      'Tell an employee from a contractor and name the usual U.S. forms',
      'Write a welcome email a player and a parent can act on',
    ],
    steps: [
      {
        say: 'Unit 3 leaves the classroom. You are team manager for a small pro team. A new substitute joins, and the team flies to an event in a month.',
        board: {
          title: 'ES 301 · On the Job: Onboarding',
          lines: [
            'The case: Jada, 17, signs as a substitute',
            'The team travels to a tournament in four weeks',
            'Your job: paperwork, safety, logistics, one clear email',
            'Everything here is made up',
          ],
        },
      },
      { say: 'The team manager owns the practical side: contracts signed, flights booked, nobody surprised. You give no legal advice. A lawyer sees the contract.' },
      { say: 'First, how will Jada be paid? In the U.S., a person working for a team is an employee or an independent contractor. It matters for taxes and rights.' },
      {
        say: 'Which is correct depends on how the work is really done, not on the contract’s label. Your accountant or lawyer decides. You collect the form.',
        board: {
          title: 'Forms, in the U.S. (ask your accountant)',
          lines: [
            'Employee: W-4 for tax withholding, I-9 for work eligibility',
            'Contractor: W-9 with the person’s tax details',
            'Calling someone a contractor does not make them one',
            'Wrong labels can mean back taxes and fines',
          ],
        },
      },
      { say: 'Next, age. Jada is 17. A minor generally is not held to a contract like an adult, and states differ. A parent or guardian usually signs too.' },
      { say: 'You do not guess here. You tell the owner that a minor is signing and ask the team’s lawyer how to handle it. That sentence protects everyone.' },
      { say: 'The same care applies to a minor’s streams, photos and interviews for the team. Get a parent’s written consent first, and keep it on file.' },
      {
        check: {
          ask: 'A 17-year-old will sign a player contract. What should the team manager do first?',
          replies: [
            'Have Jada sign alone, to move fast',
            'Raise it with the team’s lawyer, and plan for a parent or guardian to be involved',
            'Call her an independent contractor',
            'Wait until she turns 18 before telling anyone',
          ],
          right: 1,
          why: 'Minors raise legal questions that vary by state. The manager flags it and lets a lawyer decide. Changing the label does not change the rules.',
        },
      },
      {
        say: 'Then the safety of a minor on the road. Good practice, used by many youth programs, is written down before anyone leaves.',
        board: {
          title: 'Travel with a minor: a good-practice list',
          lines: [
            'A parent or guardian knows the plan, in writing',
            'An adult chaperone from the team travels too',
            'Separate rooms, and never alone in a private room',
            'A named adult to call if something goes wrong',
          ],
        },
      },
      { say: 'Then travel. A passport takes weeks, and a minor’s application usually needs a parent’s signature. Check the government’s own site for current times.' },
      {
        say: 'Your tools are plain: a shared calendar, a shared folder for documents, a group chat for quick questions, and a one-page checklist per trip.',
        board: {
          title: 'Trip checklist, four weeks out',
          lines: [
            'IDs valid: passport, visa if needed',
            'Flights and hotel booked, confirmations saved',
            'Practice schedule, event rules, code of conduct sent',
            'Daily budget for meals, and who pays what',
            'Emergency contacts for every traveler',
          ],
        },
      },
      {
        lab: {
          title: 'Build the welcome packet',
          at: 1,
          intro: 'Come to the planning board. Priscilla has laid out cards for Jada’s first week. Put each in the right pile: now, before the trip, or on the trip.',
          steps: [
            {
              do: 'Place the contract and tax form',
              ask: 'When should these be done?',
              replies: ['Now, before the first practice', 'After the first event', 'On the plane'],
              right: 0,
              why: 'Paperwork comes first. A player who practices before signing creates problems nobody wants to fix later.',
            },
            { do: 'Place the passport check', see: 'Priscilla sticks it a month out. “Last year,” she says, “someone found an expired passport the night before a flight.”' },
            {
              do: 'Place the code of conduct and the social media policy',
              ask: 'Why send these before the trip?',
              replies: ['So everyone has read the rules before an event', 'Because players dislike surprises only on trips', 'They are only for the owner'],
              right: 0,
              why: 'Rules read in advance are fair. Rules announced at the airport are surprises. Ask each person to confirm they have read them.',
            },
          ],
          record: 'In your own words: why does the order of the cards matter?',
          after: 'Order is the plan. Paperwork, then travel documents, then rules, then the trip.',
        },
      },
      { say: 'Now the result you hand over. A welcome email is your main tool. It must be short enough to read and complete enough to act on.' },
      {
        say: 'Good welcome emails say what, when and who to call, and ask for one reply. Do not bury the one thing you need.',
        board: {
          title: 'A welcome email that works',
          lines: [
            'Warm opening, one line',
            'Three things to do, with dates',
            'What the team has already arranged',
            'Who to call, with a number',
            'One reply requested: “confirm by Friday”',
          ],
        },
      },
      {
        code: {
          title: 'Write Jada’s welcome email',
          kind: 'write',
          prompt: 'Write a welcome email (70 to 150 words) to Jada and her parent. Use these facts: the contract and a W-4 are due by Friday; the team flies to Lisbon on March 14; Jada needs a valid passport; a team chaperone, Ana Ruiz, travels with her; the number to call is 555-0142. Ask for a reply.',
          starter: 'Hi Jada, welcome to the team. We are excited. More details soon.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the Friday deadline', uses: 'Friday', flags: 'i' },
            { name: 'Gives the travel date', uses: 'March 14' },
            { name: 'Mentions the passport', uses: 'passport', flags: 'i' },
            { name: 'Names the chaperone', uses: 'Ana' },
            { name: 'Gives the phone number', uses: '555-0142' },
            { name: 'Asks for a reply', uses: 'reply|confirm|let me know', flags: 'i' },
          ],
          hints: [
            'Open warmly, then list what is due and by when.',
            'Mention the passport, the March 14 flight and the chaperone, then give the number and ask for a reply.',
          ],
          solution: 'Hi Jada and family, welcome to the team! Here is what happens next. Please send back the signed contract and the W-4 by Friday. We fly to Lisbon on March 14, so please check that Jada has a valid passport this week. A team chaperone, Ana Ruiz, will travel with Jada the whole time, and we will send flights and the hotel soon. If anything worries you, call me at 555-0142. Please reply by Friday to confirm you have everything. We are glad to have you.',
          review: 'Look for: a warm tone, the deadline, the passport, the chaperone, the phone number and one clear request for a reply. No legal advice.',
          after: 'Short, complete, and every date is there. A parent can act on this without a call.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'The email asks for ten things in one long paragraph. Jada replies about one of them. What is the best fix next time?',
          replies: [
            'Send it again in capital letters',
            'Ask for fewer things, list them with dates, and request one reply',
            'Stop sending emails and use only calls',
            'Send it to the parent only',
          ],
          right: 1,
          why: 'People act on short lists with dates. A single, specific request gets a single, specific answer.',
        },
      },
      {
        explain: {
          ask: 'Why does the team manager flag a minor’s contract to a lawyer instead of deciding alone?',
          look: ['lawyer', 'minor', 'state', 'rules', 'flag', 'parent'],
          model: 'The rules for minors differ by state and a mistake can void a contract or expose the team. The manager’s job is to notice the issue and send it to a lawyer, with a parent or guardian involved, instead of guessing.',
        },
      },
    ],
    recap: [
      'A team manager makes paperwork, travel and safety happen, and sends legal questions to a lawyer. Employees file a W-4 and I-9, contractors a W-9.',
      'For a minor, plan with a lawyer, tell a parent or guardian the plan in writing, and send an adult chaperone.',
      'A welcome email gives short tasks with dates, who to call, and one clear request for a reply.',
    ],
    words: [
      { term: 'W-4', means: 'a U.S. form an employee fills in so an employer withholds tax' },
      { term: 'W-9', means: 'a U.S. form a contractor gives, with name and tax number' },
      { term: 'contractor', means: 'a person paid for a job who is not an employee' },
      { term: 'chaperone', means: 'an adult who travels with a minor to look after them' },
      { term: 'code of conduct', means: 'the written rules for how team members behave' },
    ],
    homework: {
      deed: 'Write a welcome packet and trip checklist for a real or imagined club',
      how: '1. Pick a real club or invent a team with a new member. 2. Write a one-page welcome email using the plan on the board: tasks with dates, who to call, one reply. 3. Make a trip checklist for an event four weeks away. 4. Add a line noting any legal question you would send to a lawyer. 5. Show it to someone who would read it as the new member. Save both pages.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'es301-10',
    title: 'Case: tournament day and a disputed match',
    minutes: 14,
    goals: [
      'Follow the steps for settling a dispute fairly under pressure',
      'Name the tools an admin uses on the day',
      'Write an incident log entry that someone else can rely on',
    ],
    steps: [
      {
        say: 'You are an admin at a local tournament. It is 4:35 in the afternoon. A team captain waves you over, and he is angry. Let’s work the case.',
        board: {
          title: 'ES 301 · On the Job: Tournament Day',
          lines: [
            'The case: a disconnect in game two of a best-of-three',
            'The rulebook has a clause for it. Do you know which?',
            'Your tools: bracket software, a log, the rulebook, chat',
            'Your result: a ruling, and a written record',
          ],
        },
      },
      { say: 'The captain says his player was disconnected in game two, while his team was ahead. The other team says he quit. Both want a ruling.' },
      { say: 'The tools are plain: a bracket on a free service such as Challonge or start.gg, a help channel in chat, the rulebook and a shared log.' },
      { say: 'Step one is to stop play. Both teams stay where they are. Nobody touches the game state, because it may be evidence.' },
      {
        say: 'Step two: gather facts from each side separately, so one story does not shape the other. Ask short questions, and write down the answers.',
        board: {
          title: 'Settling a dispute, in order',
          lines: [
            '1. Stop play and keep the evidence',
            '2. Hear each side separately, and take notes',
            '3. Check the rulebook clause and any logs or replays',
            '4. Rule once, in plain words, and say why',
            '5. Write it in the log, then restart play',
          ],
        },
      },
      {
        check: {
          ask: 'Two captains give you opposite stories about the disconnect. What do you do next?',
          replies: [
            'Pick the captain you know better',
            'Check the rulebook clause and any logs, screenshots or replays',
            'Replay the whole match immediately',
            'Ask the audience to decide',
          ],
          right: 1,
          why: 'Rulings rest on written rules and evidence. Opinions and friendships do not belong in them. Replay and logs show what happened.',
        },
      },
      { say: 'Say clause 6.2 of the rulebook reads: a team may pause once, up to ten minutes, for a technical problem. After that the game is forfeited.' },
      { say: 'The log shows the pause began at 4:31. It is 4:35. Four minutes have passed, so the player still has six minutes to reconnect. That settles it.' },
      {
        say: 'Notice how little of that was opinion. A clause, a clock and a log did the work. That is why a written rulebook is the admin’s best friend.',
        board: {
          title: 'What the ruling stood on',
          lines: [
            'The rule: clause 6.2, ten minutes, one pause',
            'The clock: pause began 4:31, now 4:35',
            'The log: both teams’ words, written down',
            'The result: the game waits until 4:41',
          ],
        },
      },
      { say: 'You rule once, in plain words: “Clause 6.2 gives your team ten minutes. The game waits until 4:41.” Both teams hear the same thing.' },
      {
        say: 'Mistakes admins really make are worth naming. Each one makes the next dispute worse.',
        board: {
          title: 'Common admin mistakes',
          lines: [
            'Ruling from friendship or from the loudest voice',
            'Changing a rule in the middle of an event',
            'Not hearing both sides before deciding',
            'Arguing in public, in front of the audience',
            'Not writing the ruling down',
          ],
        },
      },
      {
        lab: {
          title: 'Run the ruling',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla has set out the case on three cards: the rule, the log and the two stories. Let’s rule it.',
          steps: [
            { do: 'Read the clause card', see: 'Clause 6.2: one technical pause per team, up to ten minutes, and a forfeit after that.' },
            {
              do: 'Read the log card',
              ask: 'The pause started at 4:31. It is now 4:35. How many minutes remain?',
              replies: ['4 minutes', '6 minutes', '10 minutes'],
              right: 1,
              why: 'Ten minutes minus the four already used leaves six. The game waits until 4:41.',
            },
            {
              do: 'Speak the ruling aloud',
              ask: 'Which version is best?',
              replies: [
                '“Fine, whatever, play on.”',
                '“Clause 6.2 gives you ten minutes. The game waits until 4:41.”',
                '“I think you’re right.”',
              ],
              right: 1,
              why: 'A good ruling names the rule and the time, and says the same thing to both sides. It leaves nothing to argue about.',
            },
          ],
          record: 'In your own words: what makes a ruling easy to accept, even for the team that lost?',
          after: 'Cite the rule, state the time, and write it down. That is the whole craft.',
        },
      },
      { say: 'A record matters because disputes come back. Tomorrow a captain may say, “You told us something else.” The log is how you answer calmly.' },
      {
        note: {
          prompt: 'Write the five steps of settling a dispute from memory, in your own words.',
          example: 'Stop play. Hear both sides apart. Check the rule and evidence. Rule once and say why. Write it down.',
        },
      },
      { say: 'Allow one appeal, to the head admin, and say so when you rule. Its answer is final. Without an end, every ruling can be argued forever.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the incident log entry',
          kind: 'write',
          prompt: 'Write the log entry (50 to 110 words). Include the time (4:35), both team names (Northern Lights and Red Comet), what happened (a disconnect in game two), the rule used (clause 6.2), your ruling (the game waits until 4:41) and your name as admin (Sam Okoye).',
          starter: 'There was a problem in the match. We fixed it. The teams were fine with it.',
          tests: [
            { name: '50 to 110 words', words: [50, 110] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Gives the time 4:35', uses: '4:35' },
            { name: 'Names both teams', uses: '(?=[\\s\\S]*Northern Lights)(?=[\\s\\S]*Red Comet)' },
            { name: 'Mentions the disconnect', uses: 'disconnect', flags: 'i' },
            { name: 'Cites clause 6.2', uses: '6\\.2' },
            { name: 'States the restart time 4:41', uses: '4:41' },
            { name: 'Signed by the admin', uses: 'Sam' },
          ],
          hints: [
            'Start with the time and the teams, then say what happened.',
            'Give the clause, the ruling with its 4:41 time, and sign your name.',
          ],
          solution: 'At 4:35 PM, Northern Lights and Red Comet asked for a ruling. In game two, a Northern Lights player suffered a disconnect while his team was ahead. Red Comet said he had quit. Under clause 6.2, a team may pause once for up to ten minutes for a technical problem. The pause began at 4:31, so the game waits until 4:41. Both captains heard the ruling and agreed to continue. Logged by Sam Okoye, admin.',
          review: 'Look for facts only, no opinions: time, teams, what happened, the clause, the ruling with its time, and the admin’s name. It should be readable by someone who was not there.',
          after: 'Facts, rule, ruling, name. If anyone asks later, the log answers for you.',
        },
      },
      {
        check: {
          ask: 'A captain says, “You ruled for them last round.” What protects you best?',
          replies: [
            'A promise that you are fair',
            'A written log of each ruling with the clause and the time',
            'A louder voice',
            'Deleting the old rulings',
          ],
          right: 1,
          why: 'A written record is checkable. Anyone can look up what was ruled, why, and when. Your reputation is built on that.',
        },
      },
    ],
    recap: [
      'Settle a dispute in order: stop play, hear each side separately, check the rule and the evidence, rule once in plain words, write it down.',
      'Cite the clause and the time in the ruling, and allow one appeal to the head admin.',
      'A good log entry holds facts only: time, teams, what happened, the rule, the ruling and the admin’s name.',
    ],
    words: [
      { term: 'ruling', means: 'an admin’s decision on a dispute, based on the written rules' },
      { term: 'clause', means: 'one numbered rule in a rulebook' },
      { term: 'appeal', means: 'a request to a higher official to review a ruling' },
      { term: 'incident log', means: 'a written record of problems and what was decided' },
      { term: 'technical pause', means: 'a short stop in play for a connection or equipment problem' },
    ],
    homework: {
      deed: 'Rule three invented disputes using a rulebook and write each in a log',
      how: '1. Take the one-page rulebook you wrote earlier, or write a short one with ten clauses. 2. Invent three disputes: a late team, a disconnect and an argument over settings. 3. For each, find the clause, decide a ruling and write a log entry with time, teams, rule, ruling and your name. 4. Where the rulebook has no answer, note the gap and add a clause. 5. Save the log.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'es301-11',
    title: 'Case: producing the stream, run sheet and handoff',
    minutes: 14,
    goals: [
      'Build the scenes and the run sheet for a one-day stream',
      'Plan for failure with a test, a backup and a stream delay',
      'Write a handoff note so the next person can take over',
    ],
    steps: [
      {
        say: 'You are the producer for a one-day online cup. Two casters, one observer, eight teams and a four-hour show. Your job is to keep the stream on the air.',
        board: {
          title: 'ES 301 · On the Job: The Producer',
          lines: [
            'The case: a four-hour online cup, two casters, one observer',
            'Your tools: OBS Studio, a chat for the crew, a run sheet',
            'Your risks: audio, internet, music rights, delays',
            'Your result: a stream that works, and a handoff note',
          ],
        },
      },
      { say: 'The software is often free. OBS Studio is a free, open-source program many streamers use to put together what viewers see and hear.' },
      { say: 'In it you build scenes. A scene is a layout: which game feed, which camera, which overlays, which sounds are on screen at a given moment.' },
      {
        say: 'A small show needs only a few scenes. Name them plainly so anyone on the crew can switch correctly under pressure.',
        board: {
          title: 'Scenes for a small cup',
          lines: [
            'Starting Soon: a title card, music, the schedule',
            'Match: the game feed, casters, scoreboard overlay',
            'Break: the bracket, sponsor card, music',
            'Ending: results, thanks, where to follow',
          ],
        },
      },
      { say: 'Audio is the first thing to go wrong. Both casters need microphones. The game sound needs its own level. A sponsor read must beat the music.' },
      { say: 'Keep a separate crew channel in chat. The casters hear you there and the viewers do not. That is how you say “thirty seconds to break.”' },
      {
        check: {
          ask: 'The stream’s music is a famous pop song. What is the safe way to handle music?',
          replies: [
            'Play it, since the show is small',
            'Use music you are licensed to use, or royalty-free tracks with a license you saved',
            'Play it quietly',
            'Ask the viewers to vote',
          ],
          right: 1,
          why: 'Copyrighted music can get a recording muted or removed, and a channel penalized. Save the license for any track you use. Also check the game publisher’s rules for broadcasting its game.',
        },
      },
      { say: 'The game’s publisher has a policy for streams and events too. Read it before the event, because rules differ, and a violation can end a broadcast.' },
      { say: 'Put the sponsor reads on the run sheet with a time each. A sponsor read that was promised and never aired is the first line of next month’s argument.' },
      { say: 'Test an hour before. Run a short recording or private stream, listen to every microphone and watch every scene. Fix what you hear.' },
      {
        say: 'Then plan for failure. Something will go wrong, and the plan decides whether viewers notice. Write each fallback into the run sheet.',
        board: {
          title: 'If it breaks, and what you do',
          lines: [
            'Internet drops: switch to a phone hotspot, and say so',
            'A mic dies: the other caster talks, you swap the mic',
            'The game feed freezes: cut to the Break scene',
            'The delay: keep it on, so no one can pass live information',
          ],
        },
      },
      {
        lab: {
          title: 'Test the show',
          at: 1,
          intro: 'Come to the planning board. Priscilla has cards for a pre-show test. Put them in the order that finds problems earliest.',
          steps: [
            {
              do: 'Place the audio check',
              ask: 'Why test every microphone before the show?',
              replies: ['So problems are found before viewers hear them', 'Because microphones like warm-ups', 'It is a sponsor rule'],
              right: 0,
              why: 'Every fault found in the test is a fault viewers never see. Testing is cheap. Fixing live is expensive.',
            },
            { do: 'Place the scene check', see: 'You click through each scene. The Break scene shows last week’s sponsor. Priscilla writes it on a sticky note: “fix before doors.”' },
            {
              do: 'Place the backup plan',
              ask: 'Your wired internet drops. What is ready?',
              replies: ['A phone hotspot, tested earlier', 'Nothing, since it rarely happens', 'A prayer'],
              right: 0,
              why: 'A backup you have not tested is a hope. Try the hotspot during the test, so you know it works.',
            },
          ],
          record: 'In your own words: what is the value of a test you hope you do not need?',
          after: 'Each card on the board is a failure caught early. That is the whole job of a producer.',
        },
      },
      { say: 'Now the handoff. Shows run for hours, and people change shifts. A handoff note is how the next producer takes over without asking the one who left.' },
      {
        say: 'A good handoff has a fixed shape. It is read in a minute and acted on at once.',
        board: {
          title: 'A handoff note',
          lines: [
            'Where we are: the match and the time',
            'What is done and what comes next',
            'One open problem, and who is handling it',
            'Where the files and the backup are, and who to call',
          ],
        },
      },
      {
        note: {
          prompt: 'List the three things you would test an hour before any live show.',
          example: 'Every microphone. Every scene. The backup internet.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a handoff note (60 to 120 words) to the next producer, Lee. Facts: the show is at the semifinals, game two, 3:40 PM; the Break scene still shows an old sponsor; the sponsor read is due after the final; the backup hotspot is in the red bag; call the head admin, Sam, at 555-0199.',
          starter: 'Lee, the show is going okay. Take over from here. Let me know if you have questions.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Says where the show is: semifinals', uses: 'semifinal', flags: 'i' },
            { name: 'Gives the time 3:40', uses: '3:40' },
            { name: 'Names the open problem: the old sponsor', uses: 'sponsor', flags: 'i' },
            { name: 'Mentions the hotspot', uses: 'hotspot', flags: 'i' },
            { name: 'Gives the phone number', uses: '555-0199' },
            { name: 'Addresses Lee', uses: 'Lee' },
          ],
          hints: [
            'Say where the show is, then what is done and what is next.',
            'Name the open problem, say where the hotspot is, and give Sam’s number.',
          ],
          solution: 'Lee, here is where we are. The show is at the semifinals, game two, at 3:40 PM. Everything is running well. One open problem: the Break scene still shows the old sponsor, so please swap it before the next break. The sponsor read is due after the final. The backup hotspot is in the red bag, tested this morning. If anything breaks that you cannot fix, call Sam, the head admin, at 555-0199. Good luck.',
          review: 'Look for: where the show is, the time, what is next, the one open problem, where the backup is and who to call. Clear enough to act on in one minute.',
          after: 'Where we are, what is next, one open problem, who to call. Lee can take the desk at once.',
        },
      },
      {
        check: {
          ask: 'A broadcast keeps a one-minute stream delay on. Viewers complain the chat feels slow. What do you say?',
          replies: [
            'Turn the delay off for chat',
            'Explain it is there to prevent anyone passing live information to the players',
            'Delete the chat',
            'Blame the internet',
          ],
          right: 1,
          why: 'The delay protects fairness. Chat can lag a minute and the match stays honest. Say why, and keep it on.',
        },
      },
    ],
    recap: [
      'A producer builds a few plainly named scenes in software such as OBS Studio, keeps a crew channel, and tests everything an hour before.',
      'Plan failure in advance: a tested backup connection, a fallback scene and the delay left on. Use licensed music and follow the game publisher’s rules.',
      'A handoff note says where the show is, what is next, one open problem, where the backup is and who to call.',
    ],
    words: [
      { term: 'OBS Studio', means: 'a free program for building and sending a live stream' },
      { term: 'scene', means: 'one saved layout of video, overlays and sound in the stream software' },
      { term: 'run sheet', means: 'a timed list of what the show does and who does it' },
      { term: 'handoff', means: 'the note that lets the next person take over a job' },
      { term: 'royalty-free', means: 'music you can use under a license without paying per use' },
    ],
    homework: {
      deed: 'Set up a four-scene show in OBS and record a two-minute test',
      how: '1. Download OBS Studio free from obsproject.com. 2. Make four scenes: Starting Soon, Match, Break, Ending. 3. Add a title card and your microphone. 4. Record two minutes, switching scenes at least once. 5. Play it back and check that your voice is clear and not too loud. 6. Write a four-line handoff note for a pretend next producer. Save the recording and the note.',
      link: 'https://obsproject.com',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'es301-12',
    title: 'Case: the sponsor report and renewal',
    minutes: 14,
    goals: [
      'Build a post-event report from promised and delivered numbers',
      'Name the clauses in a sponsorship agreement a manager must watch',
      'Write a report email that earns a renewal, even after a shortfall',
    ],
    steps: [
      {
        say: 'The cup is over. Your sponsor, Lakeside Energy, a made-up drink company, paid $12,000. Now you report back, and ask for next year.',
        board: {
          title: 'ES 301 · On the Job: The Sponsor Report',
          lines: [
            'The case: Lakeside Energy paid $12,000 for the cup',
            'Promised: logo, 12 mentions, two videos',
            'Your job: a report, honest and clear, with a renewal offer',
            'The numbers are made up',
          ],
        },
      },
      { say: 'Sponsors renew when they feel they got what they paid for, and when you made it easy to see. A good report is the best sales tool you have.' },
      { say: 'Start from the agreement. The deal was signed before the event, and the report answers it line by line. Look at what was promised.' },
      {
        say: 'Real sponsorship agreements have a few clauses a manager must know. A lawyer should review any real one before you sign.',
        board: {
          title: 'In a sponsorship agreement',
          lines: [
            'Deliverables: exactly what you will provide',
            'Term and payment: dates, and when invoices are due',
            'Exclusivity: no rival brand in its category',
            'Approval: who signs off on how the brand is used',
            'Make-good: what happens if you under-deliver',
          ],
        },
      },
      { say: 'Exclusivity matters at events. If Lakeside is the only drink sponsor, a rival’s banner in the venue breaks the contract, even by accident.' },
      { say: 'Keep every signed agreement in one shared folder, with its dates on the calendar. A renewal date missed is a sponsor lost without a word.' },
      {
        say: 'Now collect proof. Every line of the report needs evidence that a sponsor can check, from the platform’s own analytics, screenshots and links.',
        board: {
          title: 'Proof to collect',
          lines: [
            'Platform analytics: viewers, impressions, peak, average',
            'Screenshots of the logo and mentions on air',
            'Clips of the two sponsor videos, with view counts',
            'A tracked link or code, with clicks or uses',
          ],
        },
      },
      {
        solve: {
          title: 'What did the sponsor really pay per thousand?',
          prompt: 'Lakeside paid $12,000. Your analytics show 480,000 impressions delivered for its brand. What was the CPM, in dollars per thousand impressions?',
          answer: 25,
          unit: 'dollars',
          accept: ['$25', '$25.00', '25.00'],
          hints: [
            'Turn the impressions into thousands: 480,000 ÷ 1,000.',
            '$12,000 ÷ 480 thousands.',
          ],
          solution: 'Thousands of impressions = 480. CPM = 12,000 ÷ 480 = $25.',
          after: 'A $25 CPM. Put it in the report beside what you promised, so the sponsor can compare.',
        },
      },
      { say: 'Say the tracked link got 1,250 clicks. That is $12,000 ÷ 1,250, which is $9.60 per click. Choose the measures that fit what this sponsor cares about.' },
      { say: 'Be careful what you claim. Clicks and impressions are things you measured. Sales are the sponsor’s own numbers, so ask them rather than guess.' },
      { say: 'Now be honest about what fell short. You promised 12 mentions and delivered 11. Say it plainly, then offer to make it good.' },
      {
        check: {
          ask: 'You delivered 11 of 12 promised mentions. How should the report treat the missing one?',
          replies: [
            'Leave it out and hope nobody counts',
            'Say 11 of 12, explain briefly, and offer one extra mention as a make-good',
            'Round it up to 12',
            'Blame the casters',
          ],
          right: 1,
          why: 'A sponsor who finds a hidden shortfall stops trusting the rest of the report. A stated shortfall with a fix looks professional.',
        },
      },
      {
        say: 'One more rule, for sponsored content. In the U.S., the FTC expects paid endorsements to be clearly disclosed to viewers.',
        board: {
          title: 'Disclose sponsorships',
          lines: [
            'Say “sponsored by” or “ad” on air and in posts',
            'Put it where viewers will see it, not hidden',
            'Applies to casters and creators as well',
            'When unsure, ask your lawyer or check the FTC site',
          ],
        },
      },
      { say: 'Now the report, as an email. Headline numbers first, then one learning, then the ask. A busy marketing manager reads the first lines only.' },
      {
        note: {
          prompt: 'In your own words: why does a sponsor trust a report that admits a shortfall?',
          example: 'Because it shows I count honestly, so the good numbers can be believed too.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the sponsor report email',
          kind: 'write',
          prompt: 'Write a report email (90 to 160 words) to Dana at Lakeside Energy. Facts: 480,000 impressions delivered; 11 of 12 mentions delivered, with one extra mention offered as a make-good; the tracked link got 1,250 clicks; you propose renewing for next year at $12,000. Ask for a call this week.',
          starter: 'Hi Dana, the event went well. The audience was big. Please renew with us.',
          tests: [
            { name: '90 to 160 words', words: [90, 160] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'States the impressions: 480,000', uses: '480,000' },
            { name: 'States the mentions: 11 of 12', uses: '11' },
            { name: 'Offers a make-good', uses: 'make-good|make good|extra mention', flags: 'i' },
            { name: 'States the clicks: 1,250', uses: '1,250' },
            { name: 'Proposes renewal at $12,000', uses: '12,000' },
            { name: 'Asks for a call', uses: 'call', flags: 'i' },
          ],
          hints: [
            'Open with the headline numbers: impressions and clicks.',
            'Be honest about 11 of 12, offer the extra mention, then propose renewal and ask for a call.',
          ],
          solution: 'Hi Dana, thank you for sponsoring the cup. Here is how it went. Your brand reached 480,000 impressions, and the tracked link got 1,250 clicks. We delivered 11 of the 12 promised mentions, and we would like to make that right with one extra mention in our next broadcast. Both sponsor videos ran, and I have attached screenshots of the logo on air. One thing we learned: the Break scene is the best place for your offer, so we will feature it there next time. Would you consider renewing for next year at $12,000? Could we have a call this week to talk it over?',
          review: 'Look for: headline numbers first, an honest statement of the shortfall with a make-good, one learning, a renewal proposal with the price, and a request for a call. No inflated numbers.',
          after: 'Numbers first, honest about the miss, one learning, a clear ask. That is a report a sponsor renews on.',
        },
      },
      {
        check: {
          ask: 'A rival drink brand offers to sponsor your next event. Lakeside has exclusivity in the category. What do you do?',
          replies: [
            'Accept, and tell no one',
            'Check the agreement’s exclusivity clause and its term before answering',
            'Accept and drop Lakeside',
            'Put both logos up',
          ],
          right: 1,
          why: 'Exclusivity binds you for the length of the term. Breaking it can lose the first sponsor and cost you in court. Read the clause first.',
        },
      },
    ],
    recap: [
      'A sponsor report answers the agreement line by line: promised against delivered, with proof from analytics, screenshots and tracked links.',
      'State shortfalls honestly and offer a make-good. Know the deliverables, exclusivity and make-good clauses, and have a lawyer review real contracts.',
      'Disclose sponsorship clearly to viewers, and write the report with headline numbers first, one learning and a clear ask.',
    ],
    words: [
      { term: 'exclusivity', means: 'a promise not to take a rival brand in the same category' },
      { term: 'deliverable', means: 'one exact thing the sponsor was promised' },
      { term: 'make-good', means: 'extra value that repays something you under-delivered' },
      { term: 'renewal', means: 'a sponsor agreeing to sponsor again' },
      { term: 'disclosure', means: 'telling viewers that content is sponsored or paid for' },
    ],
    homework: {
      deed: 'Write a one-page sponsor report for a real or invented event',
      how: '1. Pick a real event you took part in, or invent one with a made-up sponsor and price. 2. List what was promised and what was delivered, with numbers. 3. Compute the CPM for the impressions. 4. Write a short report email: headline numbers, an honest note on any shortfall with a make-good, one learning, and a renewal ask. 5. Add a line saying how the sponsorship was disclosed. Save the email.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'es301-13',
    title: 'Project: plan your own mini-tournament',
    minutes: 13,
    goals: [
      'Choose a small tournament you can really run in the next few weeks',
      'Fix the format, rules, schedule with a buffer, and the roles',
      'Decide in advance how you will know it went well',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you will plan, run, check and show a real tournament. Small, free, with friends, and yours to keep.',
        board: {
          title: 'ES 301 · Your Project: A Mini-Tournament',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: run it',
            'Lesson 15: check it and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'Why this project? It uses everything: a rulebook, a bracket, a schedule, officials and a report. And it costs nothing.' },
      {
        say: 'Keep it small and safe. These limits are what make it doable, and they keep it fair and legal.',
        board: {
          title: 'The project’s limits',
          lines: [
            'Eight players, friends who want to take part',
            'A game you already own, with custom matches',
            'Free entry, and no money or items as prizes',
            'Minors only with a parent knowing and agreeing',
            'One afternoon or evening, about two hours',
          ],
        },
      },
      { say: 'No entry fees and no cash prizes, on purpose. Money changes the rules and can bring laws about contests and gambling. Bragging rights are enough.' },
      { say: 'You need friends who really want to play. Ask a few before you plan around them. A bracket full of “maybe” is a bracket of no-shows.' },
      { say: 'Step one is a goal in a sentence. Not “a great tournament”, but something you can check: “eight friends finish a bracket on Saturday by four.”' },
      {
        check: {
          ask: 'Which goal can you check afterward?',
          replies: [
            'Make it the best tournament ever',
            'Eight players finish a full bracket and it ends by 4 PM',
            'Get everyone to love it',
            'Be famous by next week',
          ],
          right: 1,
          why: 'A good goal has numbers and a time, so that afterward you can say yes or no. Feelings and fame cannot be counted.',
        },
      },
      { say: 'Step two is the format. Eight players, single elimination: seven matches, three rounds. Short, simple, and everyone sees a bracket.' },
      { say: 'Step three is the rulebook. One page: who may play, check-in time, lateness, game settings, disputes and who rules. Ten clauses is plenty.' },
      {
        say: 'Step four is the schedule. Here is a plan, with all the habits from this course in it: slot length, break and buffer.',
        board: {
          title: 'Schedule for eight players (made up)',
          lines: [
            'Each match: 20 minutes, including setup',
            'Round 1: four matches at the same time',
            '10 minutes between rounds, two gaps',
            'Add a 25% buffer, and tell people the longer time',
          ],
        },
      },
      {
        solve: {
          title: 'How long to tell your friends',
          prompt: 'Three rounds of 20 minutes each, with two breaks of 10 minutes between rounds. Then add a 25% buffer. How many minutes should you plan for the whole event?',
          answer: 100,
          unit: 'minutes',
          hints: [
            'First add the rounds and the breaks.',
            '3 × 20 + 2 × 10 = 80 minutes. A 25% buffer adds 20.',
          ],
          solution: 'Rounds = 3 × 20 = 60. Breaks = 2 × 10 = 20. Total = 80 minutes. Buffer = 80 × 0.25 = 20. Plan for 100 minutes.',
          after: 'A hundred minutes. Tell your friends two hours, and you will feel calm when a game runs long.',
        },
      },
      {
        say: 'Step five is roles. Even a small event is better with two people: one runs the bracket and rulings, and one is the backup. Pick yours.',
        board: {
          title: 'Roles for a small event',
          lines: [
            'Admin: you. Runs the bracket, rules on disputes',
            'Co-admin: a friend who is not playing the first match',
            'Players: check in, play, report results',
            'Optional: a friend who streams or records the final',
          ],
        },
      },
      { say: 'Step six is how you will tell people. A short message with the date, the time, the game, the rules page and a deadline to say yes.' },
      { say: 'Add one more line: what you do if it goes wrong. A friend drops out, the game updates, the internet fails. A plan B costs nothing.' },
      {
        check: {
          ask: 'Eight players, 20-minute matches, three rounds, two 10-minute breaks, and a 25% buffer. Which time should you tell your friends?',
          replies: ['About 80 minutes', 'About 60 minutes', 'About 100 minutes', 'About 160 minutes'],
          right: 2,
          why: 'Rounds and breaks come to 80 minutes, and the 25% buffer adds 20, so tell them about 100 minutes, nearly two hours.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your plan summary',
          kind: 'write',
          prompt: 'Write a plan summary (60 to 120 words) for the event. Facts: Saturday at 2 PM; eight friends; single elimination, 20 minutes a match; a free Challonge bracket; you are the admin and Ben is the co-admin; success means all eight check in and the final ends by 4 PM.',
          starter: 'We will have a tournament on Saturday with my friends. It should be fun.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the time: Saturday at 2', uses: 'Saturday', flags: 'i' },
            { name: 'Says eight players', uses: 'eight|8', flags: 'i' },
            { name: 'Names the tool: Challonge', uses: 'Challonge', flags: 'i' },
            { name: 'Names Ben as co-admin', uses: 'Ben' },
            { name: 'States the finish goal: 4', uses: '4 PM|4:00|four', flags: 'i' },
          ],
          hints: [
            'Say what, when and who: eight friends, Saturday at 2.',
            'Add the format, the Challonge bracket, the roles, and the 4 PM goal.',
          ],
          solution: 'On Saturday at 2 PM, eight friends will play a single-elimination tournament, with 20 minutes a match. I will be the admin and run the bracket and rulings, and Ben will be the co-admin. We will use a free Challonge bracket so everyone can see the matches. Players must check in by 1:45 PM, and the rules are on one page. The event is a success if all eight players check in and the final ends by 4 PM.',
          review: 'Look for: date and time, number of players, format and match length, the tool, both roles, and a goal that can be checked afterward.',
          after: 'That paragraph is your plan. Afterward you will check it against what really happened.',
        },
      },
      {
        explain: {
          ask: 'Why does the plan include a goal you can check, not just “have fun”?',
          look: ['check', 'measure', 'afterward', 'improve', 'numbers', 'success'],
          model: 'A goal with numbers and a time lets you say afterward whether the event succeeded and where it fell short. That is how you improve the next one, while “have fun” cannot be checked or fixed.',
        },
      },
    ],
    recap: [
      'Choose a small project you can finish: eight friends, a game you own, free entry, no money prizes, about two hours.',
      'Plan the goal, format, one-page rulebook, schedule with a 25% buffer, roles and message, with a goal you can check.',
      'A plan written down is a plan you can compare with what happened.',
    ],
    words: [
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
      { term: 'co-admin', means: 'a second official who backs up the admin' },
      { term: 'success measure', means: 'a number or fact that shows whether the event worked' },
      { term: 'check-in', means: 'players confirming they are present before the event starts' },
    ],
    homework: {
      deed: 'Write a one-page plan for your own eight-player mini-tournament',
      how: '1. Pick a game you and friends already own and a day in the next three weeks. 2. Write your goal in one checkable sentence. 3. Choose a format and match length, and compute the time with a 25% buffer. 4. Write a one-page rulebook of about ten clauses. 5. Name your admin and co-admin. 6. Write two success measures with numbers. Save the page. If anyone is under 18, plan for a parent to know and agree.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'es301-14',
    title: 'Project: announce it and run it',
    minutes: 13,
    goals: [
      'Send an invitation people can say yes to in one reply',
      'Set up the bracket and the reminders so match day runs itself',
      'Run the day: check in, handle a no-show, and keep a log',
    ],
    steps: [
      {
        say: 'You have a plan. Now people have to show up. Today is about the invitation, the setup and the day itself.',
        board: {
          title: 'ES 301 · Your Project: Run It',
          lines: [
            'Invite: short, clear, one reply',
            'Set up: bracket, rules page, reminders',
            'Match day: check-in, rulings, log',
            'Afterward: results and thanks',
          ],
        },
      },
      { say: 'An invitation has a few jobs. It says what, when, where, how, who runs it and what you need back. Miss one and you get a round of questions.' },
      {
        say: 'Keep it short enough to read on a phone. Put the date first, because that is the line people look for.',
        board: {
          title: 'The invitation',
          lines: [
            'What and when: Saturday, 2 PM, about two hours',
            'Where: online, in which game and which server',
            'Rules: link to your one page',
            'Who runs it: you and your co-admin',
            'The ask: reply “in” by Thursday night',
          ],
        },
      },
      { say: 'Ask for one reply: “in” or “out”. A reply is a decision, and it gives you your headcount. Eight in, and you have your bracket.' },
      { say: 'Have two alternates. People get sick or forget. An alternate who knew from the start is a real player; one you call at the last minute is a scramble.' },
      {
        check: {
          ask: 'You invite ten friends for eight spots. What is the best way to handle the extra two?',
          replies: [
            'Tell them there is no room',
            'Name them as alternates, tell them the rule for when they play, and keep them in the loop',
            'Make a bigger bracket without planning for it',
            'Pick two to leave out at random on the day',
          ],
          right: 1,
          why: 'Alternates are your insurance against no-shows. Tell them early and clearly how they get in, so there are no surprises on the day.',
        },
      },
      { say: 'Next, the setup. Make the bracket in a free tool such as Challonge, add the eight names, and share the link. People like seeing where they play.' },
      { say: 'Send two reminders: the day before and an hour before. Each repeats the time, the link and how to check in. Nobody minds a reminder.' },
      {
        say: 'On match day, run the same few steps every time. A checklist keeps you calm when something goes wrong.',
        board: {
          title: 'Match-day checklist',
          lines: [
            '30 minutes before: your game, bracket and rules open',
            '15 minutes before: check-in, mark who is here',
            'Start on time, even with an empty seat',
            'After each match: report the score, update the bracket',
            'Write every ruling in the log',
          ],
        },
      },
      {
        lab: {
          title: 'The no-show',
          at: 1,
          intro: 'Come to the planning board. It is five minutes past start, and one of your eight has not checked in. Let’s decide what you do.',
          steps: [
            {
              do: 'Check your rulebook',
              ask: 'What should the rulebook already say about a late player?',
              replies: ['A waiting time and what happens after it', 'Nothing, you will decide then', 'That late players always get a free win'],
              right: 0,
              why: 'A waiting time, such as ten minutes, then an alternate or a forfeit. It is far easier to apply a rule you already wrote than to invent one in front of friends.',
            },
            { do: 'Message the player once', see: 'You send one short message in your group chat: “Starting in 5. Reply if you are here.” No answer, so you note the time.' },
            {
              do: 'Apply the rule at the time you wrote',
              ask: 'Ten minutes pass. What now?',
              replies: ['Bring in the first alternate and note it in the log', 'Cancel the event', 'Wait another hour'],
              right: 0,
              why: 'You did what you promised in advance. The alternate plays, the bracket moves on and the log records it.',
            },
          ],
          record: 'In your own words: why is it kinder to follow a written late rule than to improvise?',
          after: 'The rule did the hard part. You were just fair, and fast.',
        },
      },
      { say: 'Keep your log of the day. It is a short list of times and rulings, like the incident log you wrote in Unit 3. You will want it tomorrow.' },
      { say: 'Stay out of the game. If you are an admin, you cannot also be the best player. Either play and let the co-admin rule, or run it and watch.' },
      {
        say: 'Rulings come up even among friends, and the way you handle them sets the tone. Use the same steps as a big event, only lighter.',
        board: {
          title: 'A light ruling, among friends',
          lines: [
            'Pause the match, and ask each player what happened',
            'Find the rule on your one page',
            'Say the rule aloud, and rule once',
            'Write one line in the log, and play on',
          ],
        },
      },
      { say: 'After the final, do three things: announce the winner, thank everyone, and post the final bracket. People remember how an event ended.' },
      {
        note: {
          prompt: 'Write the three reminders and checks you will send before match day.',
          example: 'Day-before reminder. One-hour reminder. Check-in 15 minutes before.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the invitation',
          kind: 'write',
          prompt: 'Write the invitation (60 to 120 words). Facts: Saturday at 2 PM, about two hours; online, in Starfall custom matches; the rules are at the link in the message; you and Ben run it; eight spots and two alternates; reply “in” by Thursday night.',
          starter: 'Hey, we are doing a tournament sometime this weekend. Let me know if you want to join.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the day: Saturday', uses: 'Saturday', flags: 'i' },
            { name: 'Gives the time: 2 PM', uses: '2 PM|2:00|2 pm', flags: 'i' },
            { name: 'Names the game', uses: 'Starfall', flags: 'i' },
            { name: 'Mentions the rules', uses: 'rules', flags: 'i' },
            { name: 'Mentions alternates', uses: 'alternate', flags: 'i' },
            { name: 'Asks for a reply by Thursday', uses: 'Thursday', flags: 'i' },
          ],
          hints: [
            'Open with the day, time and game, then the rules link and who runs it.',
            'Say eight spots and two alternates, then ask for a reply by Thursday night.',
          ],
          solution: 'Hey everyone! We are running an eight-player tournament on Saturday at 2 PM, and it should take about two hours. We will play Starfall custom matches online. The rules are on one page at the link below, so please read them before you reply. Ben and I will run the bracket. There are eight spots and two alternates who play if someone cannot make it. Please reply “in” by Thursday night so I can set the bracket. It will be a good afternoon.',
          review: 'Look for: day and time, the game, a rules link, who runs it, eight spots plus alternates and a clear deadline for one reply. Short and friendly.',
          after: 'Everything a friend needs to answer in one word. Send it.',
        },
      },
      {
        check: {
          ask: 'Seven of eight players are on time. It is the start time. What do you do?',
          replies: [
            'Wait for the eighth until everyone is annoyed',
            'Start on time and use the late rule from your rulebook for the eighth',
            'Cancel round one',
            'Change the rules for everyone',
          ],
          right: 1,
          why: 'Starting on time respects the seven who came. Your written late rule decides what happens to the eighth.',
        },
      },
    ],
    recap: [
      'An invitation says what, when, where, who and the one reply you want. Name alternates early.',
      'Set up the bracket and the rules page in advance, and send reminders the day before and an hour before.',
      'On the day, follow a checklist, start on time, apply your written late rule and write every ruling in the log.',
    ],
    words: [
      { term: 'alternate', means: 'a standby player who joins if someone cannot play' },
      { term: 'headcount', means: 'the number of people confirmed to take part' },
      { term: 'reminder', means: 'a short message that repeats the time, link and next step' },
      { term: 'forfeit', means: 'a loss given to a player who cannot or will not play' },
    ],
    homework: {
      deed: 'Send your invitations, build the bracket, and run your mini-tournament',
      how: '1. Send your invitation to ten friends with the reply deadline. 2. Build the bracket on challonge.com once eight say yes, and share the link. 3. Send a reminder the day before and one hour before. 4. On the day, follow the match-day checklist, start on time and keep a log of check-ins and rulings. 5. Announce the winner and thank everyone. Anyone under 18 needs a parent who knows and agrees. Keep the final bracket and your log. The event itself is part of this sitting.',
      link: 'https://challonge.com',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'es301-15',
    title: 'Project: check it and improve it',
    minutes: 13,
    goals: [
      'Collect a few real numbers from the event you ran',
      'Compare what happened with what you planned',
      'Turn what you found into three changes for next time',
    ],
    steps: [
      {
        say: 'The event is over. Most people stop here. The people who get good at this do one more thing: they check what happened and fix it for next time.',
        board: {
          title: 'ES 301 · Your Project: Check and Improve',
          lines: [
            'Collect: the numbers and the players’ words',
            'Compare: plan against what happened',
            'Find: the three biggest gaps',
            'Fix: three changes for next time',
          ],
        },
      },
      { say: 'Start with facts, not feelings. You wrote success measures in your plan. Take your log, your bracket and your messages, and write down what happened.' },
      {
        say: 'Here are the numbers worth collecting. Each is easy to get, and each tells you something different.',
        board: {
          title: 'Numbers to collect',
          lines: [
            'Players who said yes, and players who checked in on time',
            'Planned minutes, and actual minutes',
            'How many rulings you made, and on what',
            'How many matches were played, and how many forfeited',
          ],
        },
      },
      { say: 'Now compare. Say you planned 80 minutes of play and it took 100. That is 20 minutes over, and a percentage tells you how big the miss was.' },
      {
        solve: {
          title: 'How far over the plan?',
          prompt: 'You planned 80 minutes of play, and the event actually took 100 minutes. By what percent did the actual time go over the plan?',
          answer: 25,
          unit: 'percent',
          accept: ['25%'],
          hints: [
            'First find how many minutes over: 100 − 80.',
            'Divide the 20 extra minutes by the plan of 80, then multiply by 100.',
          ],
          solution: 'Extra time = 100 − 80 = 20 minutes. Percent over = 20 ÷ 80 × 100 = 25 percent.',
          after: 'Twenty-five percent. Your 25% buffer would have covered it exactly. That is a sign the buffer was right.',
        },
      },
      { say: 'The next number: check-in. Seven of eight players were there on time. As a percentage, that is the on-time rate.' },
      {
        solve: {
          title: 'The on-time rate',
          prompt: 'Seven of eight players checked in on time. What percent is that?',
          answer: 87.5,
          unit: 'percent',
          accept: ['87.5%', '88'],
          hints: [
            'Divide the players on time by the total players.',
            '7 ÷ 8 = 0.875.',
          ],
          solution: '7 ÷ 8 = 0.875, which is 87.5 percent.',
          after: '87.5 percent. Whether that is good depends on your goal. You had written “all eight.”',
        },
      },
      {
        check: {
          ask: 'Your goal said “all eight check in”. Seven did. How should you describe the result?',
          replies: [
            'A complete success',
            'Partly met: seven of eight, so the late rule and reminders need another look',
            'A total failure',
            'Not worth measuring',
          ],
          right: 1,
          why: 'Report it as it is. The shortfall points to a fix, such as an earlier reminder, and an honest description helps you improve.',
        },
      },
      { say: 'Numbers tell you what. Players tell you why. Ask them three short questions, by text, within a day.' },
      { say: 'Ask soon, while it is fresh, and thank them for answering. Say that honest answers help more than nice ones, and mean it.' },
      {
        say: 'Keep the questions few, simple and open. People answer three questions and ignore ten.',
        board: {
          title: 'Three questions for players',
          lines: [
            'What was the best part?',
            'What was confusing or annoying?',
            'Would you play again, and what would you change?',
          ],
        },
      },
      { say: 'Listen to what is repeated. One person’s complaint is a comment. Three people saying the same thing is a finding.' },
      {
        check: {
          ask: 'Three of eight players say the rules were hard to find. One says the game was too hard. Which do you fix first?',
          replies: [
            'The game being too hard, since it is the louder complaint',
            'Neither, since friends are kind',
            'The rules link: three people said it, so it is a finding',
            'Both equally, with no thought',
          ],
          right: 2,
          why: 'What several people say is a pattern worth fixing. A single remark is worth noting, but it may only be that person’s taste.',
        },
      },
      { say: 'Also look for what nobody said. If no one asked to play again, that is a number too. Ask directly: “Would you come to the next one?”' },
      { say: 'Be careful with praise. Friends are kind. Look at what they did: did they come back, bring someone, or ask for the next one?' },
      {
        say: 'Now turn everything into a short list of changes. Rank by effect and by how easy each is, and take the top three. Not twenty.',
        board: {
          title: 'The improvement list',
          lines: [
            'The problem, in one line, with its number',
            'The fix, in one line',
            'Effect: big or small. Effort: easy or hard',
            'Choose three, and put a date on each',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one problem from your own event and the fix you would try.',
          example: 'One player was late, so I will send the reminder two hours before as well.',
        },
      },
    ],
    recap: [
      'Collect plain numbers: yes and on-time check-ins, planned and actual minutes, rulings, forfeits.',
      'Percent over plan = extra ÷ plan × 100; an on-time rate = on time ÷ total. Describe a missed goal honestly.',
      'Ask players three open questions, look for what is repeated, and choose three changes with dates.',
    ],
    words: [
      { term: 'on-time rate', means: 'the share of people who arrived by the deadline' },
      { term: 'finding', means: 'something you learned that several pieces of evidence agree on' },
      { term: 'post-mortem', means: 'a review after an event of what worked and what did not' },
      { term: 'feedback', means: 'what the people involved tell you about their experience' },
    ],
    homework: {
      deed: 'Review your tournament with numbers and feedback, and list three changes',
      how: '1. From your log and bracket, write the numbers listed on the board. 2. Compute the percent over or under your planned time and your on-time rate. 3. Text each player the three questions and collect the answers. 4. Mark anything that three people said. 5. Write a list of three changes, each with the problem, the fix and a date. Save the page.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'es301-16',
    title: 'Project: finish it, show it, and what to learn next',
    minutes: 13,
    goals: [
      'Turn the project into a one-page report you can show anyone',
      'Write honest résumé bullets with a number in each',
      'Tell the project as a short story in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'You planned it, ran it and checked it. Now you finish it, so that it works for you later: on a résumé, in a portfolio and in an interview.',
        board: {
          title: 'ES 301 · Your Project: Finish and Show',
          lines: [
            'A one-page report of the event',
            'Résumé bullets with numbers',
            'A short story for interviews',
            'What to learn next',
          ],
        },
      },
      { say: 'The one-page report is your portfolio piece. Anyone should understand what you did in a minute, even if they never watched an esports match.' },
      {
        say: 'Keep the shape fixed and short. A hiring manager sees dozens of these, and a clear page stands out.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, date and one-line summary',
            'Goal and what you did, with your role',
            'Three numbers: players, minutes, on-time rate',
            'What went wrong and what you changed',
            'A bracket screenshot, and a link if it is public',
          ],
        },
      },
      { say: 'Put only what you really did. If your friend ran the stream, say so. Claiming other people’s work is the quickest way to lose trust.' },
      { say: 'Keep the page for yourself too. A record with numbers helps the day you apply for something and cannot remember the details.' },
      { say: 'Before you share a screenshot, check it for private details: real names, usernames or messages from friends. Ask permission, or crop or blur them.' },
      {
        check: {
          ask: 'Your bracket screenshot shows friends’ real full names. You want to put it in a public portfolio. What is the best step?',
          replies: [
            'Post it as is; it is only a bracket',
            'Ask the players, or replace the names with usernames or first names',
            'Delete the whole project',
            'Add more names to hide the real ones',
          ],
          right: 1,
          why: 'Other people’s names are theirs to share. Ask first, or show only what they agreed to. The project still looks good without private details.',
        },
      },
      { say: 'Now the résumé. A good bullet starts with a verb, says what you did and ends with a result you can count. Honest, specific and short.' },
      {
        say: 'Compare these two. The second tells an employer what you did and how well it went.',
        board: {
          title: 'Weak bullet, strong bullet',
          lines: [
            'Weak: Responsible for a gaming event',
            'Strong: Organized and ran an eight-player online tournament',
            '… 7 of 8 players on time; final ended within 25% of plan',
            'Verb first, a number, a result, nothing invented',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets (30 to 70 words in all), each on its own line. Facts: you organized an eight-player online tournament; wrote a rulebook; 7 of 8 players checked in on time; the event ran 25 percent over the plan, which the buffer covered. Start each with a verb.',
          starter: 'Responsible for helping with a tournament. Did a good job and people liked it.',
          tests: [
            { name: '30 to 70 words', words: [30, 70] },
            { name: 'Two paragraphs, one a line each', paragraphs: [2, 3] },
            { name: 'Uses the number eight or 8', uses: 'eight|\\b8\\b', flags: 'i' },
            { name: 'Uses 7 of 8 or 87.5', uses: '7 of 8|seven of eight|87\\.5', flags: 'i' },
            { name: 'Uses 25', uses: '25' },
            { name: 'Avoids "responsible for"', lacks: 'responsible for', flags: 'i' },
            { name: 'Mentions the rulebook or rules', uses: 'rulebook|rules', flags: 'i' },
          ],
          hints: [
            'Start each bullet with a verb such as Organized, Wrote or Ran.',
            'Put a number in each: the eight players, the 7 of 8 on time, the 25 percent over plan.',
          ],
          solution: 'Organized and ran an eight-player online tournament, with 7 of 8 players checking in on time.\n\nWrote a one-page rulebook and a schedule with a buffer, so the event finished within 25 percent of plan.',
          review: 'Look for: a verb first, a count in each bullet, an honest result, and nothing claimed that was not done.',
          after: 'Two lines, with numbers a recruiter can check by asking you. Be ready to talk through them.',
        },
      },
      { say: 'Next, the interview. When someone says “tell me about a project”, use a simple shape: the situation, your task, what you did and the result.' },
      { say: 'Keep it under a minute, and say “I” for what you did and “we” for what the group did. Interviewers listen for what was yours.' },
      { say: 'Mix a number and a mistake. “Seven of eight were on time. One was late, so I added an earlier reminder.” A fixed mistake sounds real.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Tell your project in four or five sentences, as you would in an interview.',
          look: ['situation', 'task', 'did', 'result', 'learned', 'changed'],
          model: 'I wanted to run a real event, so I organized an eight-player online tournament for friends. I wrote the rules, made the bracket and a schedule with a buffer, and ran it on a Saturday. Seven of eight players arrived on time, and it ran 25 percent over, which the buffer covered. One player was late, so next time I will send an earlier reminder.',
        },
      },
      {
        say: 'Last, what to learn next. This course gave you the playbook, and each of these builds on a piece of it.',
        board: {
          title: 'What to learn next',
          lines: [
            'Run it twice: a second event is when you improve',
            'Add one new skill: a stream, or a local sponsor in kind',
            'Classes: sponsorship, venue management, sport finance',
            'Join or volunteer: a school esports club or local event',
          ],
        },
      },
      {
        check: {
          ask: 'You ran one event. Which next step teaches the most?',
          replies: [
            'Never run another',
            'Run a second event using your three changes, and compare the numbers',
            'Print a certificate',
            'Make the next event ten times bigger at once',
          ],
          right: 1,
          why: 'A second run shows whether your fixes work. Growing a little at a time lets you tell what changed, while a huge jump hides it.',
        },
      },
    ],
    recap: [
      'One page: goal, your role, three numbers, what went wrong, what you changed. Claim only what you did and protect others’ private details.',
      'A résumé bullet starts with a verb, holds a number and states an honest result.',
      'Tell the project as situation, task, action and result, include one fixed mistake, and learn next by running it a second time.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line on a résumé: verb, action and a countable result' },
      { term: 'situation, task, action, result', means: 'a four-part shape for telling a project story' },
      { term: 'in kind', means: 'paid in goods or services instead of money' },
    ],
    homework: {
      deed: 'Finish your one-page report and two résumé bullets, and show someone',
      how: '1. Write your one-page report with the five parts on the board. 2. Include a bracket screenshot with private names removed or approved. 3. Write two résumé bullets, each with a verb and a number. 4. Practice telling the project aloud in four sentences, once alone and once to a friend. 5. Write down your next step: a second event, and one thing you will add. Save the page and the bullets.',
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
  {
    ask: 'A team’s plan brings in $600,000 and its costs are $580,000. Its largest sponsor gives $150,000. If that sponsor leaves, what happens?',
    replies: ['It still has a $20,000 surplus', 'It is $130,000 short', 'It is $150,000 short', 'It is $170,000 short'],
    right: 1,
    why: 'Revenue falls to $450,000. Against costs of $580,000 that is a $130,000 shortfall. A thin surplus can hide a large hole.',
  },
  {
    ask: 'Cash on hand is $90,000 and the shortfall is $4,500 a month. How many months of runway are there?',
    replies: ['20 months', '15 months', '10 months', '45 months'],
    right: 0,
    why: 'Runway is cash divided by the monthly shortfall: 90,000 ÷ 4,500 = 20 months.',
  },
  {
    ask: 'Six teams play a single round robin. How many matches are there?',
    replies: ['6', '12', '30', '15'],
    right: 3,
    why: 'Each team plays five others. 6 × 5 = 30 counts every match twice, so there are 15.',
  },
  {
    ask: 'Each match slot is planned at 100 minutes, with four slots and 60 minutes of breaks. What is the plan before any buffer?',
    replies: ['400 minutes', '560 minutes', '460 minutes', '160 minutes'],
    right: 2,
    why: 'Four slots at 100 minutes is 400. Adding 60 minutes of breaks gives 460.',
  },
  {
    ask: 'A sponsor paid $18,000 and you delivered 1,200,000 impressions. What is the CPM?',
    replies: ['$12', '$18', '$20', '$15'],
    right: 3,
    why: 'There are 1,200 thousands of impressions. $18,000 ÷ 1,200 = $15.',
  },
  {
    ask: 'A new player is 17. What should the team manager do about the contract?',
    replies: [
      'Have the player sign alone to save time',
      'Flag it to the team’s lawyer and involve a parent or guardian',
      'Call the player a contractor so the age does not matter',
      'Wait without telling anyone',
    ],
    right: 1,
    why: 'Rules for minors vary by state, so the manager flags it and lets a lawyer decide. A label does not change the rules.',
  },
  {
    ask: 'A player disconnects. The rulebook allows one ten-minute pause, and four minutes have passed. What is the best ruling?',
    replies: [
      'Forfeit the game now',
      'Let the other captain decide',
      'Say clause and time aloud: the game waits six more minutes, and log it',
      'Replay the whole match',
    ],
    right: 2,
    why: 'Cite the clause and the clock, rule once and write it down. Six minutes remain under the stated rule.',
  },
  {
    ask: 'You delivered 11 of 12 promised mentions to a sponsor. What belongs in the report?',
    replies: [
      'Nothing about it',
      'A rounded 12',
      'The real count, a short reason and an offer of one extra mention',
      'A complaint about the casters',
    ],
    right: 2,
    why: 'A stated shortfall with a make-good keeps trust. A hidden one, once found, makes every other number doubtful.',
  },
  {
    ask: 'You planned 80 minutes and the event took 100. By what percent did it run over?',
    replies: ['20 percent', '25 percent', '80 percent', '125 percent'],
    right: 1,
    why: 'The extra is 20 minutes. 20 ÷ 80 = 0.25, or 25 percent over the plan.',
  },
  {
    ask: 'Which résumé bullet is strongest?',
    replies: [
      'Responsible for a tournament',
      'Helped with some gaming events',
      'Organized and ran an eight-player online tournament; 7 of 8 players checked in on time',
      'Ran the best event ever',
    ],
    right: 2,
    why: 'It starts with a verb, says what was done and gives numbers a recruiter could ask about. The others claim nothing that can be checked.',
  },
];
