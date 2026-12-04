// ES 201 — Esports Industry & Ecosystem. Professor Rosalind Vanderkellen, the
// Front Office in the Clubhouse (stations: the demonstration table, the planning
// board; Priscilla the marketing intern). How competitive gaming works as a
// business, as it is today: the publisher that owns the game, how teams and
// leagues earn, what a player’s contract and career look like, how tournaments
// are built and why fans stay, and the health, safety and ethics problems the
// industry still has to solve. All dollar figures in the worked examples are made
// up and say so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'es201-1',
    title: 'How esports earns: publishers, teams, leagues',
    minutes: 12,
    goals: [
      'Explain why a game’s publisher sits at the center of esports',
      'Compare a publisher-run, franchised league with an open circuit of events',
      'Name the main ways a team earns and work out the share of each',
    ],
    steps: [
      {
        say: 'Welcome back to the Front Office. This is ES 201. You know how a business earns. Now we apply it to a very strange one: competitive gaming.',
        board: {
          title: 'ES 201 · Lesson 1: How Esports Earns',
          lines: [
            'The publisher: who owns the game',
            'Leagues: franchised and open',
            'How teams earn, and how much of each',
          ],
        },
      },
      { say: 'Here is what makes esports odd. In basketball, nobody owns basketball. In esports, a company owns the game. It owns the rules, the code and the name.' },
      {
        say: 'That company is the publisher. Everyone else in the business works around it.',
        board: {
          title: 'The esports ecosystem',
          lines: [
            'Publisher: owns the game and licenses it',
            'Tournament organizers: run the events',
            'Teams (organizations): sign players, sell sponsors',
            'Players, coaches, casters and other staff',
            'Platforms and sponsors: bring the fans and the money',
          ],
        },
      },
      { say: 'A publisher can change the game with a patch overnight. It can also decide who is allowed to run a tournament with its game, and on what terms.' },
      { say: 'It faces a choice. It can run the competition itself, or it can let outside companies run events and keep an eye on the rules.' },
      {
        say: 'Both models exist today. Look at how they differ.',
        board: {
          title: 'Two ways to organize a game’s esports',
          lines: [
            'Publisher-run league: the publisher sets schedule and rules',
            'Example: Riot Games runs its League of Legends leagues',
            'Open circuit: outside organizers run many events',
            'Example: Counter-Strike is mostly run by third parties',
            'Teams earn a place by qualifying, not by buying in',
          ],
        },
      },
      { say: 'Some publisher-run leagues are franchised. Teams pay for a permanent slot, like a place in the NFL, and in return share some league revenue.' },
      { say: 'Others use partnership deals: the publisher picks a set of teams to receive support and a guaranteed place in the league, usually for several years.' },
      { say: 'The tradeoff: a guaranteed slot gives a team stability to sell investors. In an open circuit any team can earn a place, and one bad month can lose it.' },
      {
        check: {
          ask: 'A team pays a fee for a permanent place in a publisher’s league, and shares in its revenue. What kind of league is that?',
          replies: ['An open circuit', 'A free-for-all qualifier', 'A school conference', 'A franchised league'],
          right: 3,
          why: 'A franchised league sells a lasting slot to each team, as the major U.S. sports leagues do. In an open circuit nobody owns a slot.',
        },
      },
      {
        lab: {
          title: 'Follow the money through a league',
          at: 1,
          intro: 'Come over to the planning board. Priscilla has pinned up a league’s money map. Let’s trace who pays whom.',
          steps: [
            {
              do: 'Start at the sponsors',
              see: 'Brands pay both the league and the individual teams. A drink company might sponsor the league broadcast, and a gaming-chair maker might sponsor one team’s jerseys.',
            },
            {
              do: 'Trace the publisher’s payments',
              see: 'Some publishers give teams a share of money from in-game items tied to the event, such as a bundle or skin sold for a tournament. Terms differ, so a team must read its deal.',
            },
            {
              do: 'Look at the prize pool',
              ask: 'For a team in a league like this one, which is usually the SMALLEST of these three parts of yearly revenue?',
              replies: ['Prize money from winning events', 'Sponsorship', 'Payments from the publisher or league'],
              right: 0,
              why: 'Prizes are uncertain and are split with players. Teams in a league like this count on sponsors first, then on league payments. A few champions can still earn a lot from prizes.',
            },
            {
              do: 'Look at the fan side',
              see: 'Fans watch for free on streaming platforms. Their attention is what sponsors buy. Merchandise, memberships and the team’s own videos turn some fans into direct customers.',
            },
            {
              do: 'Find the publisher’s payoff',
              ask: 'Why would a publisher spend heavily on a league that does not turn a profit by itself?',
              replies: ['To make the game more interesting and keep players playing', 'Because the law requires it', 'To avoid selling anything else'],
              right: 0,
              why: 'For many publishers the league is marketing. A vivid competition keeps players interested in the game, and the publisher earns when people buy the game or in-game items.',
            },
          ],
          record: 'In your own words: who has the most power over a game’s esports, and why?',
          after: 'The publisher holds the most power, because it owns the product. Smart teams and organizers never forget that.',
        },
      },
      { say: 'Let’s look at a team’s own books. Teams, also called organizations, have several streams, and they are not equal.' },
      {
        say: 'Here is a mid-size team’s year. These figures are invented, so we can practice the method.',
        board: {
          title: 'Team revenue (made-up, in millions)',
          lines: [
            'Sponsorship: $4.2',
            'Publisher or league payments: $1.1',
            'Prize money: $0.4',
            'Merchandise and content: $0.3',
            'Share = one stream ÷ total revenue × 100',
          ],
        },
      },
      {
        solve: {
          title: 'The sponsor share',
          prompt: 'A team earns $4.2 million from sponsors, $1.1 million from the publisher or league, $0.4 million in prizes and $0.3 million from merchandise and content. What percent of its revenue is sponsorship?',
          answer: 70,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['70%'],
          hints: [
            'Add the four streams for total revenue.',
            'Total is $6.0 million. Now compute 4.2 ÷ 6.0 × 100.',
          ],
          solution: 'Total = 4.2 + 1.1 + 0.4 + 0.3 = $6.0 million. Sponsorship share = 4.2 ÷ 6.0 = 0.70, or 70%. Prizes are only 0.4 ÷ 6.0, about 6.7%.',
          after: 'Seventy percent from sponsors. If two big sponsors leave in a downturn, this team is in trouble. That is why it matters.',
        },
      },
      { say: 'This is real. Many organizations have struggled to turn a profit, because costs are high and income leans on a few sponsors.' },
      {
        check: {
          ask: 'A team depends on sponsors for 70% of income. Which step best reduces its risk?',
          replies: ['Cut every player’s pay to zero', 'Build other streams: merchandise, content, a bigger fan base', 'Hide the sponsors’ names', 'Only play in tournaments with large prizes'],
          right: 1,
          why: 'Spreading revenue protects a business. Prize money is the least reliable source, so betting on it adds risk instead of lowering it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says: “Esports is just sports, so teams should make money like the NFL.” What is different?',
          look: ['publisher', 'owns', 'sponsors', 'game', 'rules'],
          model: 'The big difference is ownership. A company owns the game, so the publisher controls the rules, who runs events and often the league’s money. Teams have no say in the game itself and usually rely on sponsors more than ticket or media money.',
        },
      },
    ],
    recap: [
      'The publisher owns the game, so it holds the most power: it sets the rules and decides who may run events.',
      'A league can be franchised (a team buys a lasting slot) or an open circuit (a team qualifies each time). Each has tradeoffs.',
      'Teams earn mainly from sponsors, plus publisher or league payments, prizes, merchandise and content. Sponsorship is often the biggest share.',
    ],
    words: [
      { term: 'publisher', means: 'the company that owns a game and licenses it for competition' },
      { term: 'franchised league', means: 'a league where teams hold a permanent slot, often bought with a fee' },
      { term: 'open circuit', means: 'a set of events where teams qualify each time and no slot is owned' },
      { term: 'organization', means: 'an esports team as a business, with players, staff and sponsors' },
      { term: 'prize pool', means: 'the total prize money an event pays to its teams' },
      { term: 'revenue share', means: 'a deal that gives a team a percentage of money the publisher or league earns' },
    ],
    homework: {
      deed: 'Map the money of one real esports league on one page',
      how: 'Pick a game with a pro scene (League of Legends, Valorant, Counter-Strike, Rocket League). Find out whether the publisher runs it or outside organizers do. On a page, draw boxes for the publisher, the league or event, two teams and three sponsors, with arrows showing who pays whom.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'es201-2',
    title: 'Players, contracts and career length',
    minutes: 12,
    goals: [
      'List the parts of a pro player’s pay',
      'Read the main clauses of a player contract and say what each does',
      'Describe a realistic esports career and what comes after',
    ],
    steps: [
      {
        say: 'Last time, the money of the organization. Today, the person at the keyboard. What does a pro player actually earn, and for how long?',
        board: {
          title: 'Lesson 2: Players and Contracts',
          lines: [
            'How a player is paid',
            'The clauses in a player contract',
            'How long a career lasts',
            'What comes after',
          ],
        },
      },
      { say: 'Most people picture prize money. For many pro players, though, the biggest piece is a salary from the team.' },
      {
        say: 'A player’s income has several parts. Which parts a player gets depends on the game and the team.',
        board: {
          title: 'How a player is paid',
          lines: [
            'Salary: a set amount per month or year',
            'Prize share: a split of winnings, set by contract',
            'Bonuses: for results, such as making playoffs',
            'Streaming and sponsors: the player’s own channels',
            'Perks: housing, meals, travel, equipment',
          ],
        },
      },
      { say: 'Pay varies hugely. Top players in the biggest leagues can earn a good living. At smaller levels many are paid little and play for a chance.' },
      { say: 'That gap is the first thing to understand. A few stars are famous, and a long line of players is trying to get noticed.' },
      { say: 'Everything about the arrangement is in a contract. Read it before you sign it. If you can, have a lawyer read it too.' },
      {
        say: 'Here are the clauses that matter most.',
        board: {
          title: 'Key clauses in a player contract',
          lines: [
            'Term: how long it runs, and any renewal option',
            'Pay: salary, bonuses, how the prize money is split',
            'Exclusivity: whose team the player may play for',
            'Streaming and image rights: who earns from the player’s name',
            'Buyout and termination: how either side can end it',
          ],
        },
      },
      { say: 'A buyout is the price another team must pay to sign a player who is still under contract. It protects the team’s investment in the player.' },
      { say: 'Many players are teenagers. In the U.S., a minor can often cancel a contract, so teams ask a parent or guardian to sign too. Check your state.' },
      {
        check: {
          ask: 'A contract says the team owns all earnings from the player’s personal streaming channel. Which clause is this?',
          replies: ['Buyout', 'Term', 'Streaming and image rights', 'Prize share'],
          right: 2,
          why: 'It decides who earns from the player’s name and channel. A player should check whether the team takes part or all of it, and for how long.',
        },
      },
      {
        lab: {
          title: 'Read a player contract',
          at: 0,
          intro: 'Come to the demonstration table. A sample contract is spread out. Let’s read it as the player, clause by clause.',
          steps: [
            {
              do: 'Read the term clause',
              see: '“Two years, with a team option for a third.” The team may extend the contract by a year. The player may not leave early unless the buyout is paid.',
            },
            {
              do: 'Read the pay clause',
              see: '“$48,000 per year, paid monthly. Eighty percent of prize winnings go to the players, split equally.” The team keeps the other twenty percent.',
            },
            {
              do: 'Read the streaming clause',
              ask: 'The clause says the team takes 50% of the player’s channel income for the whole term. What should the player do first?',
              replies: ['Sign immediately; it is standard', 'Ask what the team gives in return, and try to negotiate or have it reviewed', 'Delete the channel'],
              right: 1,
              why: 'No clause is automatic. Ask what the team provides: promotion, production, a manager. Terms can be negotiated, and a lawyer can help.',
            },
            {
              do: 'Read the buyout clause',
              ask: 'A rival offers the player more. The contract has a $100,000 buyout. What does that mean?',
              replies: ['The player may leave if the rival (or the player) pays the team $100,000', 'The team must pay the player $100,000', 'The rival can sign him for free'],
              right: 0,
              why: 'A buyout sets the price of leaving early. Usually the new team pays it. It compensates the old team for losing a player it paid for.',
            },
          ],
          record: 'In your own words: which clause would worry you most as a player, and why?',
          after: 'Now you can read what you are signing. Most young players are not taught to, and it costs them.',
        },
      },
      {
        check: {
          ask: 'A 16-year-old player signs a three-year contract with no parent or guardian signature. Why might a team still worry?',
          replies: ['Teams never worry about that', 'In the U.S. a minor can often cancel a contract, so it may not hold', 'Minors cannot play at all', 'The contract becomes longer'],
          right: 1,
          why: 'Contract law lets a minor back out of many agreements. A parent or guardian who also signs gives the team someone bound to the deal, and a lawyer can check your state’s rules.',
        },
      },
      { say: 'Let’s add up a made-up player’s year. It will show you where the money comes from.' },
      {
        solve: {
          title: 'One player’s year',
          prompt: 'A player has a $48,000 salary. The team wins $90,000 in prizes, and the contract gives 80% of prizes to the five players, split equally. What does this player earn in the year, salary plus prize share?',
          answer: 62400,
          unit: 'dollars',
          accept: ['$62,400', '62400'],
          hints: [
            'The players’ pool is 80% of $90,000. Then split it five ways.',
            'Pool = $72,000. Each player gets $14,400. Add the salary.',
          ],
          solution: 'Players’ pool = 0.80 × $90,000 = $72,000. Split five ways: $72,000 ÷ 5 = $14,400 each. Total = $48,000 + $14,400 = $62,400.',
          after: 'And that is before taxes. A player should know whether the team treats them as an employee or a contractor, and plan for it.',
        },
      },
      { say: 'Now the length of the career. In esports it is short compared with most work. Many players reach the top in their late teens or early twenties.' },
      { say: 'Quick reactions favor the young, and many players step back from top-level play in their late twenties or early thirties. It varies by game and role.' },
      { say: 'Burnout ends careers, too. Constant practice, travel and online criticism wear people down. Teams that take care of players keep them longer.' },
      {
        say: 'The good news is that the skills carry over. A player’s career does not end when they stop competing.',
        board: {
          title: 'After the pro years',
          lines: [
            'Coach or analyst for a team',
            'Caster, content creator or streamer',
            'Team or league staff: operations, partnerships',
            'College, then a job in any field',
            'Plan the next step while you are still playing',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A 17-year-old gets an offer: free housing, $1,000 a month, and a four-year contract. List two questions that person should ask.',
          look: ['buyout', 'term', 'guardian', 'parent', 'lawyer', 'school', 'exclusive'],
          model: 'Good questions: Who must sign with me, since I’m a minor? What happens if I am released after a year? Can I leave and what is the buyout? What do I give up in streaming and image rights? Is school protected? And I should have a lawyer read it.',
        },
      },
    ],
    recap: [
      'A player’s income can include salary, a prize share, bonuses, streaming and sponsors, and perks. Pay varies enormously by level.',
      'Read the term, pay, exclusivity, streaming and image rights and buyout clauses. A minor’s guardian should sign too, and a lawyer should read it.',
      'Top-level careers are short, often ending in the late twenties or early thirties, and vary by game. Skills carry over into other work.',
    ],
    words: [
      { term: 'salary', means: 'a fixed amount a team pays a player over time' },
      { term: 'prize split', means: 'the share of tournament winnings a contract gives the players' },
      { term: 'exclusivity', means: 'a clause saying a player may play only for one team' },
      { term: 'buyout', means: 'the price someone must pay to end a player’s contract early' },
      { term: 'image rights', means: 'the right to use a player’s name and likeness for money' },
      { term: 'burnout', means: 'exhaustion from long stress that wears down a person’s drive' },
    ],
    homework: {
      deed: 'Annotate a real sample athlete or creator contract in plain English',
      how: 'Search for a free sample talent or athlete agreement (a legal-aid or university site is a good source). Read the term, pay, exclusivity and termination clauses. In your own words, write one line for each saying what it means for the person who signs.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'es201-3',
    title: 'Tournaments, communities and fans',
    minutes: 12,
    goals: [
      'Describe single elimination, double elimination, round robin and Swiss formats',
      'Count the matches a format needs',
      'Explain how fan communities form and how audiences are measured',
    ],
    steps: [
      {
        say: 'Today: how a tournament decides a winner, and who is watching. We start with the shape of the competition, called the format.',
        board: {
          title: 'Lesson 3: Tournaments and Fans',
          lines: [
            'Four tournament formats',
            'Counting matches',
            'Fan communities',
            'How audiences are measured',
          ],
        },
      },
      { say: 'A format is the rule for who plays whom, and when someone is out. Each format trades fairness against time.' },
      {
        say: 'There are four you will see all the time.',
        board: {
          title: 'Four formats',
          lines: [
            'Single elimination: lose once, you’re out',
            'Double elimination: out after two losses',
            'Round robin: everyone plays everyone',
            'Swiss: paired by record, no one meets twice',
            'Many events combine them: groups, then a playoff',
          ],
        },
      },
      { say: 'Single elimination is quick and dramatic. But one bad game ends a team’s run, which can be unfair to the better team.' },
      { say: 'Double elimination gives a second life. A team that loses drops to a lower bracket, and can still fight back to the grand final and win it.' },
      { say: 'Round robin is the fairest test. Every team plays every other. It also takes the most matches, so it is used in small groups.' },
      { say: 'Swiss format pairs teams with similar records each round. Counter-Strike’s big events use it. Pairings come round by round, so planning is harder.' },
      {
        check: {
          ask: 'An organizer has only one day for a 32-team event, and wants dramatic matches. Which format fits best?',
          replies: ['Full round robin', 'Single elimination', 'Double elimination with long series', 'Swiss with many rounds'],
          right: 1,
          why: 'Single elimination needs the fewest matches: 31 for 32 teams. A full round robin would need 496. Time is the limit, so the quick format wins.',
        },
      },
      {
        lab: {
          title: 'Walk an eight-team bracket',
          at: 1,
          intro: 'Come to the planning board. Priscilla has drawn an eight-team single-elimination bracket. Let’s follow it from the first round to the final.',
          steps: [
            {
              do: 'Look at the first round',
              see: 'Eight teams make four matches. The four winners move on. Seeds are placed so the top seed meets the lowest seed, 1 against 8, and 4 against 5.',
            },
            {
              do: 'Count the rounds',
              ask: 'Eight teams, single elimination. How many rounds until a champion?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'Eight teams become four, then two, then one. Each round halves the field: three rounds.',
            },
            {
              do: 'Count the matches',
              ask: 'How many matches are played in all?',
              replies: ['Seven', 'Eight', 'Four'],
              right: 0,
              why: 'Four plus two plus one is seven. A quick check: every match knocks out exactly one team, and seven teams must go out for one to win.',
            },
            {
              do: 'Predict what the format hides',
              see: 'The best team has one bad day against any opponent, loses a single match, and goes home. The format is fast, and it can punish the favorite.',
            },
          ],
          record: 'In your own words: when would you pick double elimination over single?',
          after: 'Count the losses and you can count the matches in any elimination bracket. Keep that trick.',
        },
      },
      { say: 'Here is the counting rule. In an elimination event, every match produces exactly one loss. That is the key to the arithmetic.' },
      { say: 'In double elimination, if the unbeaten team wins the final, every other team has lost twice: 2 × (N − 1) losses, so 2N − 2 matches.' },
      {
        say: 'Put the rules together.',
        board: {
          title: 'Counting matches (N teams)',
          lines: [
            'Single elimination: N − 1 matches',
            'Double elimination: 2N − 2 matches',
            '(one more if the final needs a reset match)',
            'Round robin: N × (N − 1) ÷ 2 matches',
          ],
        },
      },
      {
        solve: {
          title: 'A double-elimination event',
          prompt: 'A double-elimination bracket has 16 teams. The grand final is one match, with no reset. Use the rule on the board: how many matches are played in all?',
          answer: 30,
          unit: 'matches',
          hints: [
            'Double elimination uses 2N − 2, where N is the number of teams.',
            '2 × 16 = 32. Subtract 2.',
          ],
          solution: '2N − 2 = 2 × 16 − 2 = 30 matches. Or count losses: if the unbeaten team wins the final, the other 15 teams have each lost twice, 30 losses, one per match. A reset match, if the final needs one, makes it 31.',
          after: 'Thirty matches, and a single-elimination event with the same 16 teams would need only fifteen. A second life costs about twice the matches.',
        },
      },
      {
        check: {
          ask: 'Six teams play a round robin, each facing every other team once. How many matches?',
          replies: ['6', '12', '15', '30'],
          right: 2,
          why: 'N × (N − 1) ÷ 2 = 6 × 5 ÷ 2 = 15. Dividing by 2 matters: team A against team B is one match, not two.',
        },
      },
      { say: 'Now the people who watch. A fan community is a group of people who care about the same game, team or player and talk to each other.' },
      { say: 'Communities live on Discord servers, forums, subreddits and in the chat of a live stream. Some also meet in person at watch parties and local events.' },
      { say: 'Esports also has strong grassroots: school clubs, college teams and local tournaments. Many pros started there, and many fans join through them.' },
      {
        say: 'Organizers and sponsors want numbers. These are the ones you will hear.',
        board: {
          title: 'How an audience is measured',
          lines: [
            'Peak concurrent viewers: the most watching at once',
            'Average viewers: the typical number over the show',
            'Hours watched: viewers × time they watched',
            'Peaks flatter an event. Averages tell more.',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a game community you belong to. Where does it gather, and what keeps it going?',
          example: 'Our Discord for Rocket League: weekly scrims, a shared clips channel and a mod who runs our small tournaments.',
        },
      },
    ],
    recap: [
      'Single elimination is fast but harsh. Double gives a second life. Round robin is fairest and long. Swiss pairs teams by record.',
      'Every match makes one loss, so a single-elimination bracket needs N − 1 matches and a double one 2N − 2. Round robin needs N(N − 1) ÷ 2.',
      'Communities form online and in person. Peak viewers flatter an event, and averages and hours watched tell more.',
    ],
    words: [
      { term: 'format', means: 'the rules for who plays whom and when a team is out' },
      { term: 'seed', means: 'a team’s rank used to place it in a bracket' },
      { term: 'bracket', means: 'the chart of matches in an elimination event' },
      { term: 'round robin', means: 'a format where every team plays every other team' },
      { term: 'Swiss format', means: 'a format that pairs teams with similar records each round' },
      { term: 'peak concurrent viewers', means: 'the highest number of people watching at the same moment' },
      { term: 'hours watched', means: 'viewers multiplied by how long each watched' },
    ],
    homework: {
      deed: 'Draw a real tournament bracket and count its matches',
      how: 'Find a recent esports event or a local or school one with a posted bracket. Redraw it on paper and count the teams, the rounds and the matches. Check your count against the rules on the board. Note anything that does not fit, such as a reset match.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'es201-4',
    title: 'Health, safety and ethics for players',
    minutes: 12,
    goals: [
      'Name the main physical and mental health risks of long hours of play',
      'Say what an organization can do to protect its players',
      'Describe cheating, match-fixing and the ethics rules that guard the game',
    ],
    steps: [
      {
        say: 'Our last lesson is the hardest. Esports has a bright side, and it has problems. A good manager faces both. Let’s start with the body.',
        board: {
          title: 'Lesson 4: Health, Safety and Ethics',
          lines: [
            'The body: hands, eyes, back, sleep',
            'The mind: burnout and harassment',
            'Protecting minors',
            'Cheating and match-fixing',
          ],
        },
      },
      { say: 'Professional players often practice many hours a day, sitting down, repeating the same small motions thousands of times.' },
      {
        say: 'That creates predictable risks. None of them is dramatic. They add up over years.',
        board: {
          title: 'Physical risks of long hours',
          lines: [
            'Hands and wrists: overuse injuries from repeated motion',
            'Eyes: strain and dryness from screens',
            'Neck and back: pain from sitting for hours',
            'Sleep: late nights and travel upset the body’s clock',
            'Low activity: little exercise in a day of practice',
          ],
        },
      },
      { say: 'Many players also train at home, in a bedroom, with no trainer. The habits you set early follow you into the pro years.' },
      { say: 'Prevention is cheap. Take regular breaks. Set the desk and chair so wrists and elbows are relaxed. Stretch. Exercise most days. Protect sleep.' },
      { say: 'Eye doctors recommend the 20-20-20 habit: every twenty minutes, look at something about twenty feet away for twenty seconds.' },
      {
        check: {
          ask: 'A player’s wrist aches by evening. She wants to push through, since a tournament is in a week. What should she do?',
          replies: ['Practice longer to build tolerance', 'Ignore it; pain means progress', 'Tell staff, rest and have it checked before it gets worse', 'Switch games'],
          right: 2,
          why: 'Overuse injuries grow if ignored and can end a career. Teams should make it normal to speak up early, with no penalty.',
        },
      },
      {
        lab: {
          title: 'Check a practice setup',
          at: 0,
          intro: 'Come to the demonstration table. A model practice room is set up here. Let’s look at it the way a team’s trainer would.',
          steps: [
            {
              do: 'Check the chair and desk height',
              see: 'The player’s elbows sit at about a right angle and the forearms are level with the desk. The wrists are straight, not bent up or down.',
            },
            {
              do: 'Check the monitor',
              see: 'The top of the screen is about at eye level and an arm’s length away. The player can see it without leaning or tilting the neck.',
            },
            {
              do: 'Check the schedule',
              ask: 'The schedule shows 12 hours of practice a day with no days off. What is the main problem?',
              replies: ['Nothing; more is better', 'No recovery time, which raises injury and burnout risk', 'It is too much money'],
              right: 1,
              why: 'Rest is part of training. Long unbroken days without a day off raise the risk of injury and burnout, and they do not guarantee better play.',
            },
            {
              do: 'Check the breaks',
              see: 'A timer reminds the players to stand up every hour and rest their eyes every twenty minutes. The room has water and a space to stretch.',
            },
          ],
          record: 'In your own words: which one change would help a player’s health the most?',
          after: 'None of that is fancy. A trainer’s job is mostly making the healthy habit the easy one.',
        },
      },
      {
        say: 'Now the mind. The pressure is real, and so is the isolation. Many players are young and far from home.',
        board: {
          title: 'Mental health and safety',
          lines: [
            'Burnout: long grind, little rest, fear of losing a spot',
            'Harassment: abuse online after a loss',
            'Minors: need guardians and clear safeguarding rules',
            'Teams should offer counseling and a way to report',
          ],
        },
      },
      { say: 'Online abuse is a serious problem. Teams can help by muting and reporting abusers, teaching players how, and standing behind them in public.' },
      { say: 'When players are minors, the duty is greater. The league and the team should know who looks after them, and where they live and travel.' },
      { say: 'Ethics. The game is only worth watching if the results are real. The big threats are cheating, match-fixing and the misuse of drugs.' },
      {
        say: 'Here are the three, and what guards against each.',
        board: {
          title: 'Threats to fair play',
          lines: [
            'Cheating: software that aims or shows hidden information',
            'Guard: anti-cheat tools, bans, referees at the event',
            'Match-fixing: losing on purpose, often for bets',
            'Guard: integrity monitoring, lifetime bans',
            'Stimulant misuse: some events test and ban it',
          ],
        },
      },
      { say: 'Match-fixing has happened. In a well-known Counter-Strike case from 2014, players who threw a match for betting gains were banned from Valve’s events.' },
      {
        solve: {
          title: 'Breaks in a practice block',
          prompt: 'A team practices in a 3-hour block. Using the 20-20-20 habit, there is an eye break at the end of every 20 minutes of play, counting the one at the very end. How many eye breaks does the block include?',
          answer: 9,
          unit: 'breaks',
          hints: [
            'Change 3 hours to minutes.',
            '3 hours = 180 minutes. Divide by 20.',
          ],
          solution: '3 hours × 60 = 180 minutes. 180 ÷ 20 = 9 breaks. Nine breaks of twenty seconds each is just three minutes of the block.',
          after: 'Three minutes out of a hundred and eighty. That is the cheapest protection a team can buy.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A health plan for a team',
          kind: 'write',
          prompt: 'You are the manager of a five-player team. Write a short plan, 70 to 140 words, for how your players will protect their health: a break habit, a rest day, a way to speak up about pain or stress, and a rule for players under 18.',
          starter: 'Players should be healthy. They will practice a lot.',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names a break habit (break, rest or 20-20-20)', uses: '\\bbreaks?\\b|20-20-20|\\brest\\b', flags: 'i' },
            { name: 'Gives a day off', uses: 'day off|rest day|days off', flags: 'i' },
            { name: 'Says how to speak up (a person to tell, or report)', uses: 'report|tell|speak up|counsel|trainer|coach', flags: 'i' },
            { name: 'Covers players under 18', uses: 'under 18|minor|guardian|parent', flags: 'i' },
          ],
          hints: [
            'Start with the break habit: “Every hour players stand and stretch, and every 20 minutes they rest their eyes.”',
            'Add “one full rest day each week,” who to tell about pain or stress, and “players under 18 have a guardian who is told our schedule.”',
          ],
          solution: 'Every hour our players stand up and stretch, and every twenty minutes they look away from the screen for twenty seconds. Practice runs no more than eight hours a day, and everyone gets one full rest day each week. Anyone with pain or stress can tell our trainer or coach at any time, with no penalty, and we will arrange a checkup or counseling. Players under 18 have a parent or guardian who knows our schedule and travel plans. We also review these rules every month.',
          review: 'Look for: a break habit, a weekly rest day, a clear route to speak up without penalty, a rule for minors, and specific rather than vague words.',
          after: 'Specific, and doable. A plan a team will follow beats a perfect one it won’t.',
        },
      },
      {
        explain: {
          ask: 'Why does a team protect a player’s health, if the player is just a worker who can be replaced?',
          look: ['injury', 'burnout', 'career', 'results', 'trust', 'sponsors'],
          model: 'Because healthy players play better and stay longer. Injuries and burnout cut careers short and cost the team its investment. Teams that care for players also earn trust from players, families and sponsors.',
        },
      },
      {
        check: {
          ask: 'A player is offered money by a gambler to lose a round on purpose. What is the right response?',
          replies: ['Take it; it is only one round', 'Refuse and report it to the organizer or integrity staff', 'Take it and give the team half', 'Ask for more money'],
          right: 1,
          why: 'Match-fixing destroys trust in the game, and it can end a career with a lifetime ban. Refusing and reporting protects the player and the game.',
        },
      },
    ],
    recap: [
      'Long hours bring risks to hands, eyes, back and sleep. Breaks, a good setup, exercise and rest days prevent most of them.',
      'Burnout, online abuse and the care of minors are real problems. Teams need ways to speak up, to report and to involve guardians.',
      'Fair play is protected against cheating, match-fixing and drug misuse by anti-cheat tools, bans and monitoring. Refuse and report.',
    ],
    words: [
      { term: 'overuse injury', means: 'pain or damage from repeating the same motion many times' },
      { term: '20-20-20 rule', means: 'every 20 minutes, look 20 feet away for 20 seconds, to rest the eyes' },
      { term: 'burnout', means: 'exhaustion and loss of drive from long stress without rest' },
      { term: 'safeguarding', means: 'the steps an organization takes to protect young or vulnerable people' },
      { term: 'match-fixing', means: 'deciding a result in advance, often to win bets' },
      { term: 'anti-cheat', means: 'software and staff that detect and stop cheating' },
    ],
    homework: {
      deed: 'Fix your own gaming or screen setup using today’s checklist',
      how: 'Sit at your usual desk. Check elbow angle, wrist position, screen height and distance. Set a timer for 20-minute eye breaks for one full session. Write down two things you changed and how you felt afterward.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why does a game’s publisher hold more power over its esports than any team does?',
    replies: ['It owns the game, so it controls the rules and who may run events', 'It pays every player directly', 'It sells all the tickets', 'It is the only company that streams'],
    right: 0,
    why: 'In esports a company owns the product itself. It can change the game, set the terms for events and decide who may use its name.',
  },
  {
    ask: 'A team buys a permanent place in a publisher’s league and shares in the league’s revenue. What is that arrangement called?',
    replies: ['Open qualifying', 'A round robin', 'A franchised league', 'A buyout clause'],
    right: 2,
    why: 'A franchised league sells lasting slots, as the major U.S. sports leagues do. In an open circuit, teams qualify each time and own no slot.',
  },
  {
    ask: 'A team earns $3 million from sponsors, $0.5 million from the league, $0.3 million in prizes and $0.2 million from merchandise. What percent is sponsorship?',
    replies: ['50%', '60%', '75%', '85%'],
    right: 2,
    why: 'Total is $4.0 million. Sponsorship share is 3.0 ÷ 4.0 = 0.75, or 75%. A team that leans this hard on sponsors is exposed if some leave.',
  },
  {
    ask: 'A contract says: “The player may leave before the term ends if a new team pays this team $80,000.” Which clause is this?',
    replies: ['Exclusivity', 'Image rights', 'Prize split', 'Buyout'],
    right: 3,
    why: 'A buyout sets the price of leaving a contract early. It compensates the team for the player it paid to find and develop.',
  },
  {
    ask: 'A player’s contract gives 70% of $60,000 in prizes to four players, split equally, plus a $36,000 salary. What does one player earn in total?',
    replies: ['$46,500', '$36,000', '$52,500', '$42,000'],
    right: 0,
    why: 'The pool is 0.70 × $60,000 = $42,000. Each of four players gets $10,500. Add the $36,000 salary for $46,500.',
  },
  {
    ask: 'An event has 8 teams in single elimination. How many matches are played in all?',
    replies: ['4', '8', '7', '16'],
    right: 2,
    why: 'Each match knocks out one team, and seven of the eight must be knocked out. That is seven matches: four, then two, then one.',
  },
  {
    ask: 'An organizer picks a format where every team plays every other team once. There are 6 teams. How many matches is that?',
    replies: ['12', '15', '30', '6'],
    right: 1,
    why: 'Round robin needs N × (N − 1) ÷ 2. For 6 teams that is 6 × 5 ÷ 2 = 15 matches.',
  },
  {
    ask: 'A stream peaked at 90,000 viewers, but averaged 20,000 over a 5-hour show. Which figure gives a fairer picture of the audience?',
    replies: ['The peak, since it shows the most people', 'The average, since it covers the whole show', 'Neither; viewers cannot be measured', 'The number of chat messages'],
    right: 1,
    why: 'A peak is one moment, often a big match or a surprise. The average, and hours watched (here 100,000), show how many people were watching across the whole show.',
  },
  {
    ask: 'A coach schedules 12-hour practice days, seven days a week. What is the main danger?',
    replies: ['The players will win too much', 'Burnout and injuries, because there is no recovery time', 'The electric bill', 'The players will miss sponsor events'],
    right: 1,
    why: 'Rest is part of training. Long days without a day off raise the risk of overuse injuries, exhaustion and burnout.',
  },
  {
    ask: 'A teammate tells you a rival team paid them to lose a match, and they plan to do it. What should you do?',
    replies: ['Stay quiet, since it is not your match', 'Join in and share the money', 'Challenge them to a bet', 'Report it to the organizer’s integrity staff'],
    right: 3,
    why: 'Match-fixing ruins trust in the game and can bring lifetime bans. Reporting through the proper channel protects you, the players and the competition.',
  },
];
