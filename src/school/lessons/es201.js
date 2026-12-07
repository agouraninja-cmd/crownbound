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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'es201-5',
    title: 'Reading a team’s profit and loss',
    minutes: 12,
    goals: [
      'Read a team’s revenue and cost lines and work out profit or loss',
      'Find what share of costs is player pay, and the profit margin',
      'Test one change, such as a new sponsor, before you believe it',
    ],
    steps: [
      {
        say: 'Unit one taught you how esports earns. Unit two is arithmetic, the numbers managers really use. First the page every owner reads: the profit and loss.',
        board: {
          title: 'ES 201 · Lesson 5: Profit and loss',
          lines: [
            'Revenue: all the money that comes in',
            'Costs: all the money that goes out',
            'Profit (or loss) = revenue − costs',
            'Margin = profit ÷ revenue × 100',
          ],
        },
      },
      { say: 'It is called a P and L for short. It covers a stretch of time, usually a year. Every figure on it must be for that same stretch.' },
      { say: 'You already met the revenue side. Our made-up team from lesson one brought in six million dollars. Now we look at where it went.' },
      {
        say: 'A team spends on people first. Players are the headline, but coaches, analysts and managers are paid too, and then comes everything else.',
        board: {
          title: 'The same team’s costs (made-up, in millions)',
          lines: [
            'Player salaries: $3.2',
            'Coaches and staff: $1.1',
            'Gaming house and travel: $0.8',
            'Content and marketing: $0.5 · Office and other: $0.7',
            'Total costs: $6.3',
          ],
        },
      },
      { say: 'Notice what is not listed apart: prize money paid to players. It sits in the salary line or a prize line, depending on the contract. Ask which.' },
      {
        say: 'Now put revenue and costs side by side.',
        board: {
          title: 'The year at a glance (millions)',
          lines: [
            'Revenue: 4.2 + 1.1 + 0.4 + 0.3 = $6.0',
            'Costs: $6.3',
            'Profit = 6.0 − 6.3 = −$0.3, a loss',
            'Margin = −0.3 ÷ 6.0 × 100 = −5%',
          ],
        },
      },
      {
        check: {
          ask: 'A team’s revenue is $6.0 million and its costs are $6.3 million. Which statement is true?',
          replies: ['It made a $0.3 million profit', 'It lost $0.3 million', 'It broke even exactly', 'It lost $6.3 million'],
          right: 1,
          why: 'Profit is revenue minus costs: 6.0 − 6.3 = −0.3. A negative profit is a loss. The team spent more than it earned.',
        },
      },
      { say: 'A loss is a question, not a verdict. Is it a one-year dip or a pattern? Owners look at two or three years side by side before they decide anything.' },
      {
        solve: {
          title: 'How big is the hole?',
          prompt: 'Use the team on the board: revenue $6.0 million, costs $6.3 million. How many millions of dollars more revenue would it need just to break even? Type the number.',
          answer: 0.3,
          tolerance: 0.01,
          unit: 'million dollars',
          accept: ['0.30', '$0.3 million', '300000', '300,000'],
          hints: [
            'To break even, revenue must equal costs.',
            'Costs are 6.3 and revenue is 6.0. Subtract.',
          ],
          solution: 'Break even means revenue = costs. 6.3 − 6.0 = 0.3, so the team needs $0.3 million, or $300,000, more revenue (or that much less cost).',
          after: 'That is the first question an owner asks: how far from even are we?',
        },
      },
      { say: 'Next, the mistakes people really make with a P and L. Learn these and you will catch errors in other people’s numbers.' },
      {
        say: 'Four slips show up again and again.',
        board: {
          title: 'Four slips to catch',
          lines: [
            'Months mixed with years in one column',
            'Counting a sponsor who has not signed yet',
            'Counting prize money as if it were certain',
            'Leaving out staff, travel or the office',
          ],
        },
      },
      { say: 'Prizes deserve a second look. A team cannot know in January what it will win. Careful owners budget low for prizes and treat a win as a bonus.' },
      {
        solve: {
          title: 'Player pay as a share of costs',
          prompt: 'Using the cost lines on the board, what percent of the team’s $6.3 million in costs is player salaries ($3.2 million)? Round to one decimal.',
          answer: 50.8,
          tolerance: 0.3,
          unit: 'percent',
          accept: ['50.8%', '51%'],
          hints: [
            'Share = one cost ÷ total costs × 100.',
            '3.2 ÷ 6.3 is a little over one half.',
          ],
          solution: '3.2 ÷ 6.3 = 0.508, so player salaries are about 50.8% of costs. Half of every dollar spent goes to the players, which is common in sport.',
          after: 'Half of spending goes to the players. That is why a salary decision is never small.',
        },
      },
      {
        check: {
          ask: 'A manager adds a sponsor’s $0.5 million to revenue. The sponsor has only said “maybe.” What is the best move?',
          replies: ['Count it, since it will probably happen', 'Count double, to be safe', 'Leave it out until a contract is signed', 'Remove the sponsor’s name'],
          right: 2,
          why: 'Only money that is signed or already received belongs in the numbers. A hopeful plan can be shown separately, labeled as a forecast.',
        },
      },
      {
        solve: {
          title: 'What if the sponsor does sign?',
          prompt: 'The sponsor signs for $0.5 million and adds no new cost. Revenue is now $6.5 million and costs stay $6.3 million. What is the profit margin, as a percent? Round to one decimal.',
          answer: 3.1,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['3.1%', '3%'],
          hints: [
            'Profit = 6.5 − 6.3. Then margin = profit ÷ revenue × 100.',
            'Profit is $0.2 million. 0.2 ÷ 6.5 is about 0.031.',
          ],
          solution: 'Profit = 6.5 − 6.3 = 0.2 million. Margin = 0.2 ÷ 6.5 = 0.0308, about 3.1%. One signed sponsor turned a 5% loss into a small profit.',
          after: 'A thin 3% profit. Real teams live that close to the line, which is why one lost sponsor hurts.',
        },
      },
      { say: 'Owners also read the P and L against last year. A line that jumped by a third deserves a phone call before it deserves a decision.' },
      {
        note: {
          prompt: 'Pick one small thing you run, such as a channel or a club. List its income and its costs for a year, then find the difference.',
          example: 'A streaming channel: income $40 a month in tips; costs are a $15 microphone payment and $10 for graphics.',
        },
      },
      { pause: PAUSE },
      { say: 'One last habit. Always write the unit and the period beside a number: “$0.3 million, per year.” A bare number is how a six-figure mistake gets made.' },
    ],
    recap: [
      'A profit and loss covers one period: profit is revenue minus costs, and margin is profit divided by revenue.',
      'Compare each cost to the total, because player pay is often about half of spending.',
      'Count only signed or received money, treat prizes as uncertain, and test a change like a new sponsor on paper first.',
    ],
    words: [
      { term: 'profit and loss', means: 'a page listing revenue and costs for a period and the difference' },
      { term: 'margin', means: 'profit divided by revenue, shown as a percent' },
      { term: 'break even', means: 'to earn exactly as much as you spend' },
      { term: 'forecast', means: 'an estimate of future numbers, kept apart from money already earned' },
      { term: 'overhead', means: 'the steady costs of running a business, such as the office' },
    ],
    homework: {
      deed: 'Build a one-year profit and loss for a made-up or real small team',
      how: '1. Open a spreadsheet (Google Sheets or Excel). 2. List five revenue lines and five cost lines for a year, using made-up numbers or those of a school or club you know. 3. Add formulas for total revenue, total costs, profit and margin. 4. Change one sponsor line and watch the margin move. 5. Save it and write one sentence saying what you learned.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'es201-6',
    title: 'Pricing a sponsorship package',
    minutes: 12,
    goals: [
      'Work out the CPM, the price per thousand views, of a sponsorship',
      'Turn a sponsor’s CPM target into a price you can ask',
      'Build a package with a list of deliverables and a fair total',
    ],
    steps: [
      {
        say: 'Sponsors are the biggest income stream for most teams. So the most useful number you can learn is how a sponsor decides what a deal is worth.',
        board: {
          title: 'Lesson 6: Pricing a sponsorship',
          lines: [
            'Impressions: times a sponsor is seen',
            'CPM = price ÷ impressions × 1,000',
            'The package: a list of deliverables',
            'Audience fit matters as much as size',
          ],
        },
      },
      { say: 'An impression is one time one person sees the sponsor’s name or logo. A logo on a stream seen by one thousand viewers is a thousand impressions.' },
      { say: 'CPM means cost per thousand impressions. The M is the Roman numeral for a thousand. Advertisers use it to compare very different kinds of ads.' },
      {
        say: 'Here is a made-up deal, so we can practice the method.',
        board: {
          title: 'A sponsorship, worked out (made-up)',
          lines: [
            'Sponsor pays: $60,000 for the season',
            'Team expects 12,000,000 impressions',
            'CPM = 60,000 ÷ 12,000,000 × 1,000',
            'CPM = $5.00 per thousand impressions',
          ],
        },
      },
      { say: 'Why does this help? A sponsor can compare your $5 with other places to spend. If another ad costs $3, you must show why your fans are worth more.' },
      {
        check: {
          ask: 'A sponsor pays $30,000 and the team delivers 6,000,000 impressions. What is the CPM?',
          replies: ['$5.00', '$0.50', '$50.00', '$180.00'],
          right: 0,
          why: '30,000 ÷ 6,000,000 = 0.005 dollars an impression. Times 1,000 is $5.00. Forgetting the 1,000 gives the wrong 0.005.',
        },
      },
      { say: 'Sponsors rarely say “CPM” out loud. They ask the same thing another way: how many people will see this, and what will it cost me?' },
      {
        solve: {
          title: 'Work backward from the sponsor’s target',
          prompt: 'A sponsor will pay a CPM of $4. Your team can deliver 9,000,000 impressions in a season. What is the most the sponsor would pay, in dollars?',
          answer: 36000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$36,000'],
          hints: [
            'Price = impressions ÷ 1,000 × CPM.',
            '9,000,000 ÷ 1,000 = 9,000 thousands. Multiply by 4.',
          ],
          solution: '9,000,000 ÷ 1,000 = 9,000. Times $4 = $36,000. That is the ceiling at that CPM. Asking much more needs a reason, such as a better audience.',
          after: 'Now you know the sponsor’s side of the table. Good negotiators always do.',
        },
      },
      { say: 'Be careful what you count. Most beginners inflate their impressions, and a sponsor who checks will stop trusting you.' },
      {
        say: 'These are the usual ways numbers get inflated.',
        board: {
          title: 'Impression mistakes',
          lines: [
            'Using peak viewers instead of average viewers',
            'Counting one fan many times as separate people',
            'Counting views of videos the logo is not in',
            'Promising numbers you have never reached',
          ],
        },
      },
      { say: 'Say it honestly and show your source: “Average of 8,000 viewers across our last ten broadcasts.” Real, checkable numbers win repeat sponsors.' },
      { say: 'Teams price a package in parts and then add the parts up, so a sponsor can swap one item for another without starting the talk over.' },
      {
        say: 'A sponsor buys a package, not a number. Each item in it is a deliverable, something you promise to do and can prove you did.',
        board: {
          title: 'A package (made-up prices)',
          lines: [
            'Jersey patch for the season: $20,000',
            'Logo on stream overlay: $12,000',
            'Four sponsored videos at $2,500 each: $10,000',
            'Subtotal $42,000, then a 10% bundle discount',
          ],
        },
      },
      {
        solve: {
          title: 'The bundle price',
          prompt: 'Add the package on the board: a $20,000 patch, a $12,000 overlay and four videos at $2,500. Then take 10% off the total. What does the sponsor pay, in dollars?',
          answer: 37800,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$37,800'],
          hints: [
            'The subtotal is 20,000 + 12,000 + (4 × 2,500).',
            'Subtotal is 42,000. Take 90% of it: 42,000 × 0.9.',
          ],
          solution: 'Subtotal = 20,000 + 12,000 + 10,000 = $42,000. A 10% discount is $4,200, so the price is $37,800.',
          after: 'A discount for a bundle is normal. Just never let the discount hide what each item is worth.',
        },
      },
      {
        check: {
          ask: 'A pet-food brand can sponsor a team with 50,000 young viewers, or one with 20,000 mostly dog-owning viewers. What should it weigh?',
          replies: ['Only the bigger audience, always', 'Which audience is more likely to buy its product', 'Which team has the better logo', 'Which team plays more matches'],
          right: 1,
          why: 'Reach is only half of it. A smaller audience that matches the product can sell more, so a brand weighs fit along with size.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a list of deliverables better for both sides than “we will promote you”?',
          look: ['deliverable', 'prove', 'clear', 'trust', 'price'],
          model: 'A list says exactly what the sponsor gets, so there are no arguments later. The team can prove each item was done, and the sponsor can see what each part costs. Both sides trust a deal they can check.',
        },
      },
      { pause: PAUSE },
      { say: 'One caution: CPM is a rough yardstick. It never replaces asking what the sponsor really wants. We practice that conversation in unit three.' },
    ],
    recap: [
      'CPM is price divided by impressions, times 1,000. It lets a sponsor compare your deal with any other kind of ad.',
      'You can work forward from a price to a CPM, or backward from a sponsor’s CPM to the most it will pay.',
      'Count honest impressions, list every deliverable, and remember that audience fit counts as much as size.',
    ],
    words: [
      { term: 'impression', means: 'one time one person sees a sponsor’s name or logo' },
      { term: 'CPM', means: 'cost per thousand impressions: price ÷ impressions × 1,000' },
      { term: 'deliverable', means: 'a specific thing a team promises a sponsor and can prove it did' },
      { term: 'package', means: 'a bundle of sponsorship items sold together' },
      { term: 'audience fit', means: 'how well a team’s fans match the people a brand wants to reach' },
    ],
    homework: {
      deed: 'Price a made-up sponsorship package for a team or channel you know',
      how: '1. Choose a real team, club or streamer you follow. 2. Find an honest audience number, such as average viewers or followers, and note where you found it. 3. List four deliverables and give each a price. 4. In a spreadsheet, add the total and compute the CPM for an impression count you can defend. 5. Write two sentences on why a real brand would want this audience.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'es201-7',
    title: 'What a player contract is really worth',
    minutes: 13,
    goals: [
      'Add up a player’s total pay from salary, prize split and stream share',
      'Turn a salary into an hourly rate and judge whether it is fair',
      'Work out what a release or a buyout clause costs each side',
    ],
    steps: [
      {
        say: 'You learned the clauses of a contract in unit one. Now you put numbers on them. An offer that sounds great can look different once you do the math.',
        board: {
          title: 'Lesson 7: A contract’s real value',
          lines: [
            'Total pay: salary + prize split + stream share',
            'Hourly rate = pay ÷ hours worked',
            'Early exit: who pays what, and how much',
            'This is not legal advice',
          ],
        },
      },
      { say: 'A warning first: this is not legal advice. A lawyer, an agent or a players’ association should read a real contract before anyone signs it.' },
      {
        say: 'Our made-up player gets this offer. We will add it up piece by piece.',
        board: {
          title: 'The offer (made-up)',
          lines: [
            'Salary: $4,000 a month for 12 months',
            'Prize split: 40% of the team’s prizes, shared by 5 starters',
            'Stream share: 50% of $10,000 his channel earns the team',
            'Team won $200,000 in prizes this year',
          ],
        },
      },
      { say: 'Salary is simple: 4,000 times 12 months is $48,000. The other two pieces take a little care. Do each one on its own line.' },
      { say: 'Pay also has a calendar. Is the salary paid monthly on a set date? A late first payment is the earliest sign that a team is in trouble.' },
      {
        solve: {
          title: 'The prize split',
          prompt: 'The team won $200,000 in prizes. The contract gives the five starters 40% of it, shared equally. How many dollars does one player get?',
          answer: 16000,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$16,000'],
          hints: [
            'First find the players’ pool: 40% of 200,000.',
            'The pool is $80,000. Divide it among five.',
          ],
          solution: '40% of $200,000 = $80,000. Shared equally among 5 starters: $80,000 ÷ 5 = $16,000 each.',
          after: 'Sixteen thousand, but only because the team won. In a quiet year that line is zero.',
        },
      },
      { say: 'The stream share is half of ten thousand, which is $5,000. Now add the three lines for the whole year.' },
      {
        say: 'The total is the number to compare with other offers.',
        board: {
          title: 'Total pay for the year',
          lines: [
            'Salary: $48,000',
            'Prize share: $16,000',
            'Stream share: $5,000',
            'Total: $69,000, but only $48,000 is certain',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of this player’s $69,000 is the one he can count on even if the team loses every event?',
          replies: ['The prize share', 'The stream share', 'The salary of $48,000', 'The total of $69,000'],
          right: 2,
          why: 'Salary is promised. Prize share depends on winning, and stream share on his audience. Budget your life on the certain part.',
        },
      },
      { say: 'Now ask what the job costs in hours. A pro may practice ten hours a day, six days a week, with scrims and meetings. That is a lot of time for $4,000.' },
      {
        solve: {
          title: 'The hourly rate',
          prompt: 'He works 10 hours a day, 6 days a week, and a year has 52 weeks. His salary is $4,000 a month. Assuming a month is 52 ÷ 12 weeks, what is his pay per hour? Round to the nearest cent.',
          answer: 15.38,
          tolerance: 0.1,
          unit: 'dollars an hour',
          accept: ['$15.38', '15.4'],
          hints: [
            'Hours a week: 10 × 6. Hours a month: that times 52 ÷ 12.',
            '60 hours a week × 52 ÷ 12 = 260 hours a month. Divide 4,000 by 260.',
          ],
          solution: '10 × 6 = 60 hours a week. 60 × 52 ÷ 12 = 260 hours a month. $4,000 ÷ 260 = $15.38 an hour.',
          after: 'About fifteen dollars an hour. Fine for some, thin for others. Always compare with the hours, and with your local minimum wage.',
        },
      },
      { say: 'In the U.S. the federal minimum wage is $7.25 an hour, and many states set more. A contract that works out below your state’s minimum is a red flag.' },
      { say: 'Ask, too, who owns his streams and clips. The image rights clause decides who may sell his face on a poster, and for how long.' },
      {
        say: 'Last piece: leaving early. Two clauses matter, and they cut in opposite directions.',
        board: {
          title: 'Ending a contract early',
          lines: [
            'Team releases you: do you still get paid?',
            'You leave early: do you owe a buyout?',
            'Is the notice period in writing?',
            'If you are under 18, a parent or guardian signs',
          ],
        },
      },
      {
        solve: {
          title: 'A release without cause',
          prompt: 'His contract runs 24 months at $4,000 a month. It says that if the team releases him without cause it must pay the remaining months. The team releases him after month 9. How many dollars must it pay?',
          answer: 60000,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$60,000'],
          hints: [
            'How many months remain after month 9 of 24?',
            '24 − 9 = 15 months remain. Multiply by 4,000.',
          ],
          solution: '24 − 9 = 15 months remaining. 15 × $4,000 = $60,000. Many contracts say something less generous, so always read the clause itself.',
          after: 'That clause is a safety net. A contract without one leaves the player with nothing if he is cut.',
        },
      },
      {
        check: {
          ask: 'A team’s offer says nothing about what happens if it releases the player early. What should he do before signing?',
          replies: ['Sign, since silence means it is fine', 'Ask to add the term in writing and have a lawyer or agent read it', 'Ask the team to promise it by text', 'Wait until after the first event'],
          right: 1,
          why: 'Verbal promises are hard to prove. The terms that matter go in the signed document, and a professional should read them first.',
        },
      },
      {
        note: {
          prompt: 'Think of any job or offer you have had. Which parts of the pay were certain, and which depended on something else?',
          example: 'Babysitting: fixed rate for the night was certain; tips were not.',
        },
      },
      { pause: PAUSE },
      { say: 'Taxes change the real value too. In the U.S. a player may be an employee or a contractor, and the tax differs. Ask a tax professional; do not guess.' },
    ],
    recap: [
      'Add every pay line, then separate the certain money, the salary, from the money that depends on winning or an audience.',
      'Divide pay by hours worked to see an hourly rate, and compare it with your state’s minimum wage.',
      'Read what happens on release or exit, get it in writing, and have a lawyer, agent or association check a contract before signing.',
    ],
    words: [
      { term: 'total compensation', means: 'all the pay a contract gives: salary, prize share and any other share' },
      { term: 'guaranteed pay', means: 'money a player gets whatever happens, such as salary' },
      { term: 'release', means: 'when a team ends a player’s contract before it runs out' },
      { term: 'notice period', means: 'the time one side must give before ending an agreement' },
      { term: 'minimum wage', means: 'the lowest hourly pay the law allows, which differs by state' },
    ],
    homework: {
      deed: 'Work out the real value of an offer from a sample contract or job',
      how: '1. Find a free sample esports or athlete contract, or use a real job offer you have had. 2. Write each pay line in a spreadsheet and mark which are certain. 3. Estimate the hours and compute an hourly rate. 4. Note what the document says about early exit; if it says nothing, write the question you would ask. 5. Add a line saying who you would show it to before signing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'es201-8',
    title: 'Building an event schedule that fits the clock',
    minutes: 13,
    goals: [
      'Turn a bracket into a number of time slots and a total run time',
      'Add breaks and a buffer so the day does not run over',
      'Work out hours watched and average viewers for an event',
    ],
    steps: [
      {
        say: 'You can count the matches in a bracket. Today you turn that count into a clock. An event that runs six hours over loses viewers, staff and sponsors.',
        board: {
          title: 'Lesson 8: The event schedule',
          lines: [
            'Matches → slots → hours',
            'Lanes: matches played at the same time',
            'Buffer for delays',
            'Hours watched = average viewers × hours',
          ],
        },
      },
      { say: 'Start with one match. A best-of-three series can run seventy-five minutes on average. Add fifteen for the break and the changeover to the next match.' },
      { say: 'So each slot, one match plus its changeover, is ninety minutes. Everything else in a schedule is slots, multiplied.' },
      {
        say: 'Here is a made-up event: sixteen teams, single elimination. Lesson three gave you the match count.',
        board: {
          title: 'Sixteen teams, one lane (made-up)',
          lines: [
            'Matches: N − 1 = 15',
            'Each slot: 75 min match + 15 min changeover = 90 min',
            'Total: 15 × 90 = 1,350 minutes',
            '1,350 ÷ 60 = 22.5 hours',
          ],
        },
      },
      { say: 'Twenty-two and a half hours is a bad weekend for everyone. The answer is lanes: several matches at once, on separate servers or stages.' },
      {
        check: {
          ask: 'An event has 15 matches of 90 minutes each, played one at a time. How long does it take?',
          replies: ['15 hours', '22.5 hours', '27 hours', '13.5 hours'],
          right: 1,
          why: '15 × 90 = 1,350 minutes, and 1,350 ÷ 60 is 22.5 hours. A common slip is to forget that the match length is in minutes.',
        },
      },
      {
        say: 'But rounds must finish before the next begins, so lanes help only within a round. Count slots round by round.',
        board: {
          title: 'The same event with two lanes',
          lines: [
            'Round of 16: 8 matches ÷ 2 lanes = 4 slots',
            'Quarterfinals: 4 matches ÷ 2 lanes = 2 slots',
            'Semifinals: 2 ÷ 2 = 1 slot · Final: 1 slot',
            'Total slots: 4 + 2 + 1 + 1 = 8',
          ],
        },
      },
      {
        solve: {
          title: 'Two lanes, how many hours?',
          prompt: 'Using the eight slots on the board, each slot ninety minutes, how many hours does the event take from the first match to the last?',
          answer: 12,
          unit: 'hours',
          accept: ['12 hours'],
          hints: [
            'Total minutes = slots × 90.',
            '8 × 90 = 720 minutes. Divide by 60.',
          ],
          solution: '8 slots × 90 minutes = 720 minutes, which is 12 hours. Two lanes cut the event from 22.5 hours to 12.',
          after: 'Twelve hours is still a long day. Split it across two days and it becomes a good one.',
        },
      },
      { say: 'Real schedules never run exactly on time. Servers crash, a player’s connection drops, a match goes to a deciding map. Professionals add a buffer.' },
      {
        say: 'A buffer is extra time on purpose. Ten to twenty percent is a common starting point for a first event.',
        board: {
          title: 'Add a buffer, then add breaks',
          lines: [
            '12 hours of matches × 1.15 buffer = 13.8 hours',
            'Add a 60-minute meal break: 14.8 hours',
            'Split across two days: about 7.4 hours each',
            'Post the schedule with times for each round',
          ],
        },
      },
      { say: 'Rest belongs in the schedule too. A player who just finished a long series needs a gap, so write a minimum rest between matches into the rules.' },
      {
        solve: {
          title: 'The buffer',
          prompt: 'The matches take 12 hours. Add a 15% buffer. Then add one 1-hour meal break. How many hours is the whole event?',
          answer: 14.8,
          tolerance: 0.05,
          unit: 'hours',
          accept: ['14.8 hours'],
          hints: [
            'Multiply 12 by 1.15 first. The meal break is added after.',
            '12 × 1.15 = 13.8. Now add 1.',
          ],
          solution: '12 × 1.15 = 13.8 hours. Add the 1-hour meal break: 14.8 hours.',
          after: 'Now it fits a weekend with room to spare. A buffer is the cheapest insurance in event planning.',
        },
      },
      { say: 'Now the audience side of the same event. Say the broadcast averages eight thousand viewers over six hours of live coverage.' },
      {
        solve: {
          title: 'Hours watched',
          prompt: 'A broadcast averages 8,000 viewers and runs for 6 hours. Using lesson three’s definition, how many hours were watched in all?',
          answer: 48000,
          tolerance: 10,
          unit: 'hours watched',
          accept: ['48,000'],
          hints: [
            'Hours watched = average viewers × hours.',
            'Multiply 8,000 by 6.',
          ],
          solution: '8,000 viewers × 6 hours = 48,000 hours watched. This is the number a sponsor can compare across events of different lengths.',
          after: 'Hours watched rewards a long show as well as a big one, so quote it with the length too.',
        },
      },
      {
        check: {
          ask: 'A show peaked at 30,000 viewers but averaged 5,000 over 4 hours. How many hours were watched?',
          replies: ['120,000', '150,000', '20,000', '34,000'],
          right: 2,
          why: 'Use the average, not the peak: 5,000 × 4 = 20,000. Using the peak would give 120,000 and flatter the event.',
        },
      },
      { say: 'Always post match times with a time zone. A schedule without one is a common cause of players who miss their match.' },
      {
        note: {
          prompt: 'Think of an event you could run or attend, even a small one. Write down how many matches it would have and how long each slot would be.',
          example: 'A 7-player Smash night, one against one: single elimination needs 6 matches and every slot is 15 minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we leave arithmetic behind and go on the job: real cases, real tools and real documents of this industry.' },
    ],
    recap: [
      'Count the matches, then turn them into slots of match length plus changeover, and multiply for the total time.',
      'Lanes put several matches at once, but count slots round by round, because a round must finish first.',
      'Add a buffer for delays and breaks, and measure the audience in average viewers and hours watched, not the peak.',
    ],
    words: [
      { term: 'slot', means: 'the time for one match plus its changeover' },
      { term: 'lane', means: 'a place where a match can be played at the same time as others' },
      { term: 'buffer', means: 'extra time added on purpose to absorb delays' },
      { term: 'changeover', means: 'the time between one match ending and the next beginning' },
      { term: 'run of show', means: 'the planned order and timing of everything in an event' },
    ],
    homework: {
      deed: 'Build a timed schedule for a small tournament you could run',
      how: '1. Choose a game and a number of players, 4 to 16. 2. Decide on a format and count the matches with the rules from lesson three. 3. Estimate a match length plus changeover, then compute total time for one lane and for two. 4. Add a 15% buffer and a break. 5. Put the finished schedule in a spreadsheet or a one-page document you could send to the players.',
      link: 'https://start.gg',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'es201-9',
    title: 'On the job: pitching a sponsor',
    minutes: 13,
    goals: [
      'Build a one-page media kit from honest numbers',
      'Write a short pitch email a busy owner will answer',
      'Follow the rules for honest, clearly labeled sponsored content',
    ],
    steps: [
      {
        say: 'Unit three is the real work of the industry, one case a lesson. Today Priscilla, our marketing intern, must pitch a local business for sponsorship.',
        board: {
          title: 'ES 201 · Lesson 9: Pitching a sponsor',
          lines: [
            'The case: a local shop and a student club',
            'The tool: a one-page media kit',
            'The message: a short pitch email',
            'The rule: be honest and label the ad',
          ],
        },
      },
      { say: 'Her club streams Rocket League every Thursday. A sandwich shop near campus might want those students as customers. She has never pitched anyone.' },
      { say: 'Her manager says: before you write a word, build the media kit. A media kit is one page that answers a sponsor’s questions before they ask them.' },
      {
        say: 'Professionals keep one on file and update it each season. Here is what goes on it.',
        board: {
          title: 'A one-page media kit',
          lines: [
            'Who you are: name, game, a one-line story',
            'Audience: average viewers, followers, where they live',
            'Proof: your last ten streams, with dates',
            'Offer: two or three packages with prices',
            'Contact: one name, one email',
          ],
        },
      },
      {
        lab: {
          title: 'Read a media kit',
          at: 0,
          intro: 'Come over to the demonstration table. Priscilla laid out her draft kit. Let’s see what a sponsor would notice.',
          steps: [
            {
              do: 'Read the audience box',
              see: 'It says: “About 600 average viewers over our last ten Thursday streams. Most are students and live within ten miles of campus.” Every number has a source line beside it.',
            },
            {
              do: 'Compare two versions of one claim',
              ask: 'Which line would a careful sponsor trust more?',
              replies: ['“Thousands of fans watch us.”', '“Average of 600 viewers on our last ten streams.”', '“We are growing fast.”'],
              right: 1,
              why: 'A specific, checkable number beats a vague boast. A sponsor can ask to see the ten streams, and yours will match.',
            },
            {
              do: 'Check the offer box',
              see: 'Two packages: a logo on the overlay for $200 a month, or the overlay plus four match-day thank-yous for $300. Prices are written plainly, with no hidden extras.',
            },
            {
              do: 'Find the contact line',
              ask: 'What is wrong if the kit gives no email or name?',
              replies: ['Nothing, the sponsor can search for it', 'The sponsor has no easy way to say yes', 'The kit looks too short'],
              right: 1,
              why: 'Every extra step loses a busy owner. A kit should end with one named person and one working address.',
            },
          ],
          record: 'In your own words: what is the single most important fact on a media kit?',
          after: 'A good kit is honest, specific and easy to act on. Now the email that carries it.',
        },
      },
      { say: 'Know your limits too. Never promise views you cannot deliver; a sponsor who is let down once rarely comes back.' },
      { say: 'The email comes second. A sponsor decides in a few seconds whether to read on, so your first lines carry the weight.' },
      {
        say: 'A pitch email that works has a simple order.',
        board: {
          title: 'The pitch email, in order',
          lines: [
            'Greeting by name, never “To whom it may concern”',
            'Who you are, in one sentence',
            'Why them: the audience they want',
            'What you offer, with one number',
            'One clear ask: a fifteen-minute call',
          ],
        },
      },
      { say: 'Last, price. Use lesson six and have two packages ready, so the owner chooses a size instead of answering a plain yes or no.' },
      { say: 'Keep it under about 150 words. Attach the kit or link it. Then wait a few days. One polite follow-up is normal; five emails is not.' },
      {
        check: {
          ask: 'Priscilla’s draft email opens with three paragraphs about the club’s history. What should she fix?',
          replies: ['Add a fourth paragraph about history', 'Open with who she is and why the shop’s customers are in her audience', 'Remove the greeting', 'Make the email longer'],
          right: 1,
          why: 'An owner wants to know why this matters to the business. History can sit in the kit; the email gets to the point in the first lines.',
        },
      },
      { say: 'Now the rules, which matter as much as the pitch. When a streamer or team is paid, or given free products, to praise a brand, that is an ad.' },
      {
        say: 'In the U.S., the Federal Trade Commission expects clear disclosure when there is a paid or free connection to a brand.',
        board: {
          title: 'Labeling sponsored content',
          lines: [
            'Say it plainly: “ad,” “sponsored” or “paid partnership”',
            'Put it where people will see it, not buried in a link list',
            'Say it in the stream itself, not only in the chat title',
            'Never claim to love a product you have not used',
          ],
        },
      },
      {
        check: {
          ask: 'A streamer is given a free keyboard by a brand and promotes it, with no mention of the gift. Why is that a problem?',
          replies: ['It is not; the viewers can guess', 'Viewers are not told about the connection, which can mislead them', 'The brand would be unhappy', 'Keyboards are too cheap to count'],
          right: 1,
          why: 'Free products count as a connection. Without a clear label, fans may think it is an honest opinion when it is partly an ad.',
        },
      },
      { say: 'One more judgment call. Some sponsors, such as alcohol or gambling brands, have audience age rules. Teams with young fans often turn those deals down.' },
      {
        code: {
          title: 'Write the pitch',
          kind: 'write',
          prompt: 'Write a pitch email from a club manager to a local business owner named Dana. Use one real-looking number about your audience and end with a clear ask.',
          starter: 'To whom it may concern, we are the best team and you should sponsor us. Reply soon.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Names the audience', uses: 'fans|viewers|audience|followers', flags: 'i' },
            { name: 'Asks for a clear next step', uses: '\\b(call|meet|talk|chat)\\b', flags: 'i' },
            { name: 'No “to whom it may concern”', lacks: 'to whom it may concern|dear sir', flags: 'i' },
          ],
          hints: [
            'Start with “Hi Dana,” and say who you are in one sentence.',
            'Give one number, such as “about 600 viewers on our weekly stream,” and say why those viewers matter to a shop near campus.',
            'End with one ask: “Could we talk for fifteen minutes this week?”',
          ],
          solution: 'Hi Dana,\nI manage the Northside Rocket League club. Our weekly stream averages about 600 viewers, and most of them are students who live within ten miles of your shop.\n\nThis spring we could put your logo on our stream overlay and thank you on four match broadcasts. It is a simple way to reach younger customers who live nearby.\n\nCould we talk for fifteen minutes this week? I can bring our numbers and a one-page offer.\n\nThanks,\nSam',
          review: 'Look for: a named greeting, one sentence on who the sender is, a specific audience number, why that audience fits the business, and one clear ask. Warn against vague boasts.',
          after: 'Short, specific and easy to answer. That email gets read.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a local business near you. What would its owner want from a student club, and what is the one number you could honestly show?',
          example: 'A pizza place near campus: they want students on Thursday nights; my number is 600 average viewers on Thursdays.',
        },
      },
    ],
    recap: [
      'A one-page media kit answers a sponsor’s questions with honest, checkable numbers, a clear offer and one contact.',
      'A pitch email is short and ordered: a named greeting, who you are, why they should care, one number, and one clear ask.',
      'Paid or gifted promotion must be clearly labeled as an ad, and teams with young fans often decline some sponsors.',
    ],
    words: [
      { term: 'media kit', means: 'a one-page summary of an audience, proof and sponsorship offers' },
      { term: 'pitch', means: 'a short, persuasive offer made to someone who could say yes' },
      { term: 'disclosure', means: 'a clear statement that content is paid for or a gift' },
      { term: 'sponsored content', means: 'content made or shown because a brand paid or gave something' },
      { term: 'follow-up', means: 'a polite second message sent after waiting for a reply' },
    ],
    homework: {
      deed: 'Make a one-page media kit and a pitch email for a club or channel',
      how: '1. Pick a real club, team, channel or event you belong to, or invent a small one. 2. On one page, write who you are, an honest audience number with its source, two offers with prices, and a contact line. 3. Write a 100-word pitch email to a real local business, using today’s order. 4. Ask a friend or teacher to read both. 5. Send the email only if you truly represent the group; otherwise keep it in your files.',
      link: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'es201-10',
    title: 'On the job: running a tournament day',
    minutes: 13,
    goals: [
      'Name the jobs on a tournament crew and the documents they use',
      'Settle a dispute by the written rule, without taking sides',
      'Write a short, neutral incident report',
    ],
    steps: [
      {
        say: 'Case two. It is the Saturday of a small online tournament. You are the tournament admin, the person who makes sure the event runs by the rules.',
        board: {
          title: 'ES 201 · Lesson 10: Tournament day',
          lines: [
            'The crew: admin, referee, producer, support',
            'The documents: rules, bracket, run of show',
            'The test: a dispute in match twelve',
            'The result: an incident report',
          ],
        },
      },
      { say: 'People picture players and casters. Behind them is a crew. Even a small online event needs one person to keep time and one to answer questions.' },
      {
        say: 'Here are the jobs, in plain terms.',
        board: {
          title: 'A tournament crew',
          lines: [
            'Tournament admin: runs the event by the rules',
            'Referee or admin: rules on matches and disputes',
            'Producer: runs the broadcast and the timing',
            'Support: answers players’ questions and fixes sign-in',
            'One person can do two jobs at a small event',
          ],
        },
      },
      { say: 'Three documents run the day. The rulebook says what is allowed. The bracket says who plays whom. The run of show says what happens at each time.' },
      {
        lab: {
          title: 'Read the run of show',
          at: 1,
          intro: 'Come to the planning board. The run of show for our event is pinned up. Let’s walk the morning and spot the weak points.',
          steps: [
            {
              do: 'Read the first three lines',
              see: '9:00 admin opens check-in. 9:30 check-in closes and absent players are marked forfeit. 9:45 bracket posted. Every line has a time and a named person.',
            },
            {
              do: 'Look at the match times',
              see: 'Round one runs 10:00 to 12:00 on two lanes. A buffer of 20 minutes is marked at 12:00, and lunch is at 12:20. Players can see what happens next.',
            },
            {
              do: 'Find the weak point',
              ask: 'The run of show has no line for “who decides a dispute.” What should be added?',
              replies: ['A name and a rule number for disputes', 'A longer lunch', 'A louder announcer'],
              right: 0,
              why: 'Disputes happen at every event. If the decider and the rule are written down ahead of time, nobody has to invent a fair answer under pressure.',
            },
            {
              do: 'Check the tools',
              see: 'Brackets live on a free tool such as start.gg or Challonge, so players can see results in real time. Players talk in a Discord with a channel only for admins.',
            },
          ],
          record: 'In your own words: why write the plan down before the event starts?',
          after: 'Everything decided ahead is a problem you do not have to solve on the day.',
        },
      },
      { say: 'Check-in is the first real job. Players confirm they are present and ready by a set time, or the bracket moves on without them.' },
      { say: 'Keep one channel for announcements and another for admins only. Players should never have to guess where the news is.' },
      { say: 'Now the test. Match twelve: Ember against Harbor. In map two, Ember’s player Lee loses his connection. What do you do?' },
      {
        say: 'Good admins follow the same steps every time. Use them yourself.',
        board: {
          title: 'Settling a dispute: five steps',
          lines: [
            'Pause play and note the time',
            'Hear both sides, one at a time',
            'Find the rule that applies and read it aloud',
            'Rule by the rule, not by who you like',
            'Write it down and tell both sides',
          ],
        },
      },
      {
        check: {
          ask: 'Lee loses connection. The rulebook allows one pause of up to ten minutes. He is back in six. What is the ruling?',
          replies: ['Forfeit, because he disconnected', 'Resume play, since the pause was within the rule', 'Replay the whole match', 'Ask the crowd to vote'],
          right: 1,
          why: 'The rule covers exactly this case. An admin applies the written rule and does not invent a harsher or kinder one.',
        },
      },
      { say: 'Harbor’s captain asks for a forfeit anyway. You listen, read rule 4.2 aloud, and offer to bring in the tournament director. That is the job.' },
      {
        check: {
          ask: 'The admin on duty plays for Harbor. Harbor files the dispute. What is the right step?',
          replies: ['Rule quickly, in Harbor’s favor', 'Hand the dispute to another admin, because of the conflict of interest', 'Cancel the match', 'Ignore the dispute'],
          right: 1,
          why: 'Someone with a stake in the result must not decide it. Handing it to a neutral admin protects the fairness of the event, and the admin.',
        },
      },
      { say: 'Then comes the part nobody likes: the paperwork. An incident report is a short, factual record. It protects the players, the event and you.' },
      {
        say: 'Stick to what happened. Leave out guesses about motives.',
        board: {
          title: 'An incident report',
          lines: [
            'Who: match, teams and players involved',
            'When: the time, down to the minute',
            'What happened, in plain, neutral words',
            'Rule cited and the ruling you made',
            'What was said to each side',
          ],
        },
      },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: 'Write the report for the tournament director. Match 12, Ember vs Harbor, 2:40 PM. Lee (Ember) lost connection in map two. You paused. He returned in six minutes. Rule 4.2 allows one pause of up to ten minutes. Harbor asked for a forfeit.',
          starter: 'Harbor was being unfair and Lee obviously was lagging on purpose. I let it go.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Names the time', uses: '2:40' },
            { name: 'Cites rule 4.2', uses: '4\\.2' },
            { name: 'States a ruling', uses: 'ruled|ruling|decided', flags: 'i' },
            { name: 'Stays neutral: no “obviously,” “unfair,” “cheat” or “liar”', lacks: 'obviously|unfair|cheat|liar|stupid|clearly', flags: 'i' },
            { name: 'At most three paragraphs', paragraphs: [1, 3] },
          ],
          hints: [
            'Start with the match, the teams and the time: “Match 12, Ember versus Harbor, 2:40 PM.”',
            'Say what happened and what you did, then cite rule 4.2 and your ruling.',
            'Say what Harbor asked for and how you answered, with no guesses about anyone’s motive.',
          ],
          solution: 'Incident report, Match 12, Ember versus Harbor, 2:40 PM. Ember’s player Lee lost his connection during map two. I paused the match right away. Lee reconnected after six minutes. Rule 4.2 allows one pause of up to ten minutes for a disconnect, so I ruled that play would resume from the paused round. Harbor’s captain asked for a forfeit. I read rule 4.2 aloud and offered to bring in the tournament director. Harbor agreed, and play resumed at 2:49 PM. Suggested follow-up: ask players to test their connection before the next round.',
          review: 'Look for: the facts in order, the time, the rule number, the ruling, both sides heard, and neutral words with no guesses about motive.',
          after: 'Plain, neutral and complete. A director can act on that in a minute.',
        },
      },
      { say: 'After the event, post the results and thank everyone. A fair, on-time event is how a small tournament earns a second season.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why should an admin rule by the written rule, even when another answer seems fairer in the moment?',
          look: ['rule', 'fair', 'same', 'trust', 'written', 'everyone'],
          model: 'Because the written rule applies to everyone the same way, and players agreed to it ahead of time. Changing it for one match feels fair now but breaks trust later. If the rule is bad, fix it for the next event.',
        },
      },
    ],
    recap: [
      'A tournament runs on a crew and three documents: the rulebook, the bracket and the run of show.',
      'Settle a dispute in steps: pause, hear both sides, find the rule, rule by it, and write it down. Hand off if you have a stake.',
      'An incident report is short and factual: who, when, what, the rule, the ruling and what each side was told.',
    ],
    words: [
      { term: 'tournament admin', means: 'the person who runs an event by its rules and settles disputes' },
      { term: 'run of show', means: 'a timed plan of everything that happens during an event' },
      { term: 'rulebook', means: 'the written rules every player agrees to before an event' },
      { term: 'conflict of interest', means: 'a stake in a result that makes someone’s judgment unfair' },
      { term: 'incident report', means: 'a short, factual written record of something that went wrong' },
    ],
    homework: {
      deed: 'Write a one-page rules sheet for a small event of your own',
      how: '1. Pick a game and an event of 4 to 16 players. 2. On one page, write the format, check-in time, how long a late player is waited for, the disconnect rule, how disputes are settled and who decides. 3. Add one line on conflicts of interest. 4. Ask a friend to find anything unclear. 5. Fix it and save the final sheet.',
      link: 'https://start.gg',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'es201-11',
    title: 'On the job: looking after the players',
    minutes: 13,
    goals: [
      'Audit a player’s practice hours against a team’s own plan',
      'Sort a problem into who to tell: coach, guardian, integrity staff or a professional',
      'Write a short, kind handoff that protects privacy',
    ],
    steps: [
      {
        say: 'Case three is quieter and harder. You are a team’s player manager. Your job is to notice problems early and to get the right person involved.',
        board: {
          title: 'ES 201 · Lesson 11: Player care',
          lines: [
            'The case: a 17-year-old on your roster',
            'The tool: a simple practice log',
            'The skill: who to tell, and how',
            'The result: a short, private handoff',
          ],
        },
      },
      { say: 'Here is the case. Jordan is seventeen and your newest starter. In one week you hear three things. Each is a small worry on its own.' },
      {
        say: 'Together they are a pattern. Write them down, as a manager would.',
        board: {
          title: 'What you noticed this week',
          lines: [
            'Jordan logs very long practice days, with little rest',
            'Jordan’s parent mentions he is barely sleeping',
            'Fans send Jordan abusive messages after a loss',
            'A stranger offers Jordan money to “go easy” in a match',
          ],
        },
      },
      { say: 'Notice that these are four different problems. Each has a different right person to tell. Sorting them is the skill we practice today.' },
      { say: 'Start with the numbers, because they are easy to check. The team’s plan from lesson four says no more than eight hours a day and one full rest day.' },
      {
        solve: {
          title: 'Audit the week',
          prompt: 'The plan allows 8 hours a day, 6 days a week, so 48 hours. Jordan logged 11 hours a day for 6 days, and 6 hours on his rest day. How many hours over the plan was his week?',
          answer: 24,
          unit: 'hours',
          accept: ['24 hours'],
          hints: [
            'Add his hours: 11 × 6, then add the rest day’s 6.',
            '66 + 6 = 72 hours. Subtract the plan’s 48.',
          ],
          solution: '11 × 6 = 66 hours, plus 6 on the rest day = 72 hours. The plan allows 48, so he is 72 − 48 = 24 hours over. He also had no full rest day.',
          after: 'Twenty-four hours over, with no day off. That is a number a coach can act on, and the facts speak for themselves.',
        },
      },
      {
        lab: {
          title: 'Who do you tell?',
          at: 0,
          intro: 'Come over to the demonstration table. Four cards lie on it, one for each worry. Let’s decide where each one goes.',
          steps: [
            {
              do: 'Pick up the practice-hours card',
              ask: 'Who should hear about the extra hours first?',
              replies: ['The head coach, who sets the schedule', 'The fans', 'Another team’s manager'],
              right: 0,
              why: 'The coach owns the schedule and can change it. Because Jordan is a minor, his guardian should be told about the change too.',
            },
            {
              do: 'Pick up the abusive-messages card',
              see: 'Fans are sending cruel messages. A team can help by muting and blocking, reporting the accounts to the platform, and standing behind its player in public.',
            },
            {
              do: 'Pick up the money-offer card',
              ask: 'A stranger offers Jordan money to go easy. Who must be told?',
              replies: ['Nobody, since he said no', 'The organizer’s integrity staff, and the team leadership', 'The stranger’s friends'],
              right: 1,
              why: 'An offer to throw a match is a fixing attempt even if refused. Integrity staff track these approaches, and reporting protects Jordan.',
            },
            {
              do: 'Pick up the sleep card',
              see: 'You are a manager, not a doctor. You do not diagnose. You tell Jordan’s guardian, encourage him to see a doctor, and make sure he has a way to speak up.',
            },
          ],
          record: 'In your own words: why is “tell the right person” better than “handle it yourself”?',
          after: 'Each problem has a different owner. A good manager knows who, and tells them quickly.',
        },
      },
      {
        check: {
          ask: 'A player says he feels hopeless and is thinking of hurting himself. What is the right move for a manager?',
          replies: ['Wait and see if it passes', 'Tell his teammates', 'Stay with him, take it seriously, and contact a crisis line or emergency help right away', 'Post about it to get advice'],
          right: 2,
          why: 'This is an emergency, not a performance issue. In the U.S., call or text 988, or call emergency services if he is in danger. Do not leave him alone.',
        },
      },
      { say: 'That line is not a drill. If anyone ever tells you they may hurt themselves, you are not the counselor. Your job is to get real help, now.' },
      {
        say: 'Two more standards keep a manager honest. They are the difference between care and gossip.',
        board: {
          title: 'Standards for a player manager',
          lines: [
            'Privacy: share health details only with those who must act',
            'Guardians: tell a minor’s parent or guardian',
            'Facts first: dates, hours and words, not guesses',
            'Never promise secrecy you cannot keep',
          ],
        },
      },
      { say: 'The last point matters. If a player asks you to keep a worry secret, you cannot promise that when safety is at stake. Say so kindly, up front.' },
      {
        check: {
          ask: 'A player asks you to keep a worry secret. When can you NOT promise to keep it secret?',
          replies: ['Never; secrets are always kept', 'When someone’s safety is at risk or a minor needs a guardian told', 'Only when it is about games', 'When another player asks'],
          right: 1,
          why: 'Safety comes before secrecy. Say it kindly at the start: “I will keep this private unless someone could get hurt.”',
        },
      },
      { say: 'The result of the case is a handoff: a short message that gives the facts to the one person who must act, and nothing more.' },
      {
        say: 'A good handoff has four parts.',
        board: {
          title: 'The handoff message',
          lines: [
            'What I saw: dates and numbers, not opinions',
            'Who it concerns, and that it is private',
            'What I suggest, as a question, not an order',
            'When I will check back',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: write the first two sentences of a handoff to the head coach about Jordan’s hours.',
          look: ['hours', 'rest', 'week', 'private', 'plan', 'suggest'],
          model: 'Jordan logged 72 hours this week, 24 over our plan, with no full rest day. This is private to the staff; could we cut his practice to the plan’s eight hours and talk with his parent?',
        },
      },
      { say: 'Test every handoff with one question: would I be comfortable if Jordan read this? If not, rewrite it before you send it.' },
      { pause: PAUSE },
      { say: 'Next time: one more case, the community around a team, and the weekly report that tells a manager how it is going.' },
    ],
    recap: [
      'Audit a player’s hours against the team’s own plan; numbers make a worry easy to act on.',
      'Different problems go to different people: the coach, a guardian for a minor, integrity staff for fixing, and a professional for health.',
      'Keep health details private, use facts, never promise secrecy when safety is at stake, and call 988 or emergency help in a crisis.',
    ],
    words: [
      { term: 'player manager', means: 'the staff member who looks after players’ schedules, welfare and contracts' },
      { term: 'welfare', means: 'a person’s health, safety and well-being' },
      { term: 'guardian', means: 'the parent or adult legally responsible for a minor' },
      { term: 'integrity staff', means: 'the people who guard an event against cheating and match-fixing' },
      { term: 'handoff', means: 'a short message that passes facts to the person who must act' },
    ],
    homework: {
      deed: 'Find the real integrity and safety rules of one esports organizer',
      how: '1. Pick one league or event organizer you know. 2. Find its code of conduct or integrity rules online. 3. Write three rules in your own words and say who can report a breach. 4. Find how to reach its integrity or safety contact. 5. Write a three-line handoff for a made-up worry, using today’s four parts. This is practice; do not report anything that did not happen.',
      link: 'https://esic.gg',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'es201-12',
    title: 'On the job: the community report',
    minutes: 12,
    goals: [
      'Work out an engagement rate and a week-over-week change',
      'Moderate a community by its written rules, fairly',
      'Write a short weekly report with a number and a recommendation',
    ],
    steps: [
      {
        say: 'Case four. You are a team’s community manager. You speak for the team online, and every Friday you tell your boss how the community is doing.',
        board: {
          title: 'ES 201 · Lesson 12: The community report',
          lines: [
            'The job: social posts, Discord, replies',
            'The numbers: engagement and change',
            'The rules: fair moderation and honest labels',
            'The result: a weekly report',
          ],
        },
      },
      { say: 'Fans do not just watch a team; they talk to it. Someone must answer questions, welcome new people and keep the space safe. That is community work.' },
      { say: 'The tools are ordinary. Social accounts, a Discord server, a scheduling tool for posts, and a spreadsheet to track what works.' },
      {
        say: 'Managers watch a few numbers every week. Learn these two and you can read most reports.',
        board: {
          title: 'Two numbers for a weekly report',
          lines: [
            'Engagement rate = interactions ÷ followers × 100',
            'Interactions: likes, comments, shares, replies',
            'Week-over-week change = (this week − last) ÷ last × 100',
            'Always compare the same way, week to week',
          ],
        },
      },
      { say: 'Our made-up team has 12,500 followers. This week its posts earned 750 interactions, and last week they earned 600.' },
      {
        solve: {
          title: 'The engagement rate',
          prompt: 'The team has 12,500 followers and its posts earned 750 interactions this week. What is the engagement rate, as a percent?',
          answer: 6,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['6%'],
          hints: [
            'Engagement rate = interactions ÷ followers × 100.',
            '750 ÷ 12,500 = 0.06.',
          ],
          solution: '750 ÷ 12,500 = 0.06, so the engagement rate is 6%. Out of every hundred followers, six interacted with a post this week.',
          after: 'Six percent. Whether that is good depends on the account and the platform, so compare it with your own past weeks first.',
        },
      },
      {
        solve: {
          title: 'The weekly change',
          prompt: 'Last week the posts earned 600 interactions and this week 750. By what percent did interactions change from last week to this week?',
          answer: 25,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['25%', '+25%'],
          hints: [
            'Change = (this week − last week) ÷ last week × 100.',
            '750 − 600 = 150. Then 150 ÷ 600.',
          ],
          solution: '(750 − 600) ÷ 600 = 150 ÷ 600 = 0.25, so interactions rose 25%. Divide by last week, not this week, or you get 20% by mistake.',
          after: 'Up twenty-five percent. Now find out why, because a number without a reason is just trivia.',
        },
      },
      {
        check: {
          ask: 'Interactions fell from 800 to 600. By what percent did they change?',
          replies: ['Down 25%', 'Down 33%', 'Down 20%', 'Up 25%'],
          right: 0,
          why: '(600 − 800) ÷ 800 = −200 ÷ 800 = −25%. Dividing by the new number, 600, would give the wrong 33%.',
        },
      },
      { say: 'Numbers tell you what happened. The reason is in the posts. This week the best one was a clip from Saturday’s match. Note it for your report.' },
      {
        say: 'Next, moderation. Your Discord needs written rules, and you must apply them the same way to everyone, including friends and stars.',
        board: {
          title: 'Fair moderation',
          lines: [
            'Post the rules where new members see them first',
            'Warn, then mute, then ban, with a note each time',
            'Remove rule-breaking, not criticism you dislike',
            'Treat regulars and new members the same',
          ],
        },
      },
      {
        check: {
          ask: 'A fan posts: “That draft pick was a bad call.” No insult, no spam. Should the moderator remove it?',
          replies: ['Yes, it criticizes the team', 'Yes, but only after a warning', 'No, it is honest criticism and breaks no rule', 'Ban the fan'],
          right: 2,
          why: 'Moderation protects people, not the team’s feelings. Removing fair criticism makes fans stop trusting you.',
        },
      },
      { say: 'And the labeling rule from lesson nine applies to you too. When the team posts a paid partner’s message, the post says it is an ad.' },
      { say: 'Answer questions quickly and kindly. A fan who gets a quick, friendly reply is more likely to stay.' },
      { say: 'Welcome new members by name in the Discord. Small touches like that make a server feel like a place instead of a feed.' },
      { say: 'Keep a content calendar: a sheet listing what you will post each day. It stops last-minute scrambles and shows the gaps.' },
      {
        say: 'Now the report itself. A good one has a simple order, and fits on half a page.',
        board: {
          title: 'The Friday report, in order',
          lines: [
            'The headline number, with its meaning',
            'The change from last week, and the reason',
            'Anything that needed moderating',
            'One recommendation you can check next week',
          ],
        },
      },
      {
        code: {
          title: 'Write the weekly report',
          kind: 'write',
          prompt: 'Write the Friday report to your manager. Use the numbers: 750 interactions from 12,500 followers (6%), up 25% from 600. The best post was the Saturday match clip. End with one recommendation.',
          starter: 'The community is doing amazing this week!! Huge growth.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Gives the engagement rate in percent', uses: '6\\s?%|6 percent', flags: 'i' },
            { name: 'Gives the change from last week', uses: '25\\s?%|25 percent', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest', flags: 'i' },
            { name: 'No hype words (amazing, awesome, huge)', lacks: 'amazing|awesome|huge', flags: 'i' },
            { name: 'At most three paragraphs', paragraphs: [1, 3] },
          ],
          hints: [
            'Open with the main number: “Posts earned 750 interactions from 12,500 followers, an engagement rate of 6%.”',
            'Say how it changed (up 25% from 600) and what drove it, the match clip.',
            'End with one recommendation, such as posting more match clips next week.',
          ],
          solution: 'Weekly community report. Our posts earned 750 interactions from 12,500 followers this week, an engagement rate of 6%. That is up 25% from last week’s 600, mostly because of the clip we posted after Saturday’s match. Discord needed two warnings and no bans. I recommend posting a short clip after every match next week. I will track whether it keeps engagement above 6% and report back on Friday.',
          review: 'Look for: the key numbers with their meaning, a reason for the change, nothing hyped, and one specific recommendation with a way to check it.',
          after: 'Numbers, a reason and a next step. That report helps a manager decide.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick an account you follow. What kind of post seems to get the most replies, and what would you post next week?',
          example: 'A pro team’s account: behind-the-scenes clips get more replies than score graphics, so I would post more of those.',
        },
      },
    ],
    recap: [
      'Engagement rate is interactions divided by followers; week-over-week change is the difference divided by last week.',
      'Moderate by written rules, applied the same to everyone: remove rule-breaking, not criticism you dislike.',
      'A weekly report gives the key numbers, a reason for them and one recommendation, with sponsored posts always labeled.',
    ],
    words: [
      { term: 'community manager', means: 'the person who runs a team’s online spaces and talks with its fans' },
      { term: 'engagement rate', means: 'interactions divided by followers, shown as a percent' },
      { term: 'week-over-week', means: 'comparing one week with the week before it' },
      { term: 'moderation', means: 'enforcing a community’s written rules' },
      { term: 'interaction', means: 'a like, comment, share or reply on a post' },
    ],
    homework: {
      deed: 'Write a one-paragraph weekly report on a public account you follow',
      how: '1. Choose a public esports or gaming account. 2. Write down its follower count and the interactions on its last seven posts. 3. Compute the engagement rate with today’s formula. 4. Note which post did best and guess why. 5. Write a 70-word report with the numbers and one recommendation. Use public pages only; never log in to anyone else’s account.',
      link: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'es201-13',
    title: 'Your project: plan a small tournament',
    minutes: 13,
    goals: [
      'Choose a game, a size and a format for a small free tournament',
      'Work out its matches and run time with your own numbers',
      'Write a plan with a date and success measures you can check later',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will plan, run, check and show a real small tournament. You keep the result, and you can put it on a résumé.',
        board: {
          title: 'ES 201 · Lesson 13: Plan it',
          lines: [
            'The project: a small, free online tournament',
            'Lesson 13: plan it · 14: run it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish and show it',
          ],
        },
      },
      { say: 'Why a tournament? It uses what this class taught: formats, schedules, rules, a crew and a report. It is small enough to finish in a week or two.' },
      {
        say: 'First, the ground rules. They keep it safe, legal and friendly.',
        board: {
          title: 'Ground rules for the project',
          lines: [
            'Free to enter. No entry fees, no cash prizes, no betting',
            'Players you know: friends, a club, a class',
            'Under 18? A parent or guardian knows about it',
            'No personal details shared; play on platforms you already use',
            'Check the game’s rules for community events',
          ],
        },
      },
      { say: 'That last rule matters. Many publishers allow small, free fan events, but each has its own policy. Read it for your game before you invite anyone.' },
      { say: 'Pick a game everyone already owns or can play free, with a clear winner each match. Fighting games, racing games and 1v1 modes are easy to run.' },
      { say: 'Choose the size next. Four to eight players is plenty. Eight is the sweet spot, because a bracket of eight has no awkward byes.' },
      {
        say: 'Here is the shape of a plan. Each part is something you already know how to do.',
        board: {
          title: 'The plan’s parts',
          lines: [
            'Goal: one sentence on why you are doing it',
            'Format and match count (lesson 3)',
            'Schedule and buffer (lesson 8)',
            'Rules sheet and who decides (lesson 10)',
            'Success measures: numbers you will check',
          ],
        },
      },
      { say: 'Let’s do the arithmetic on an example. Eight players, single elimination, best-of-three, and a slot of twenty-five minutes with the changeover.' },
      {
        solve: {
          title: 'Run time on one lane',
          prompt: 'Eight players play single elimination. Every match is one slot of 25 minutes, one match at a time. How many minutes does the whole event take?',
          answer: 175,
          unit: 'minutes',
          accept: ['175 minutes'],
          hints: [
            'Single elimination needs N − 1 matches.',
            '8 − 1 = 7 matches. Multiply by 25.',
          ],
          solution: 'Matches = 8 − 1 = 7. Time = 7 × 25 = 175 minutes, which is just under three hours.',
          after: 'Under three hours. That fits an evening, with room for a break.',
        },
      },
      {
        solve: {
          title: 'Add the buffer',
          prompt: 'Add a 15% buffer to the 175 minutes. How many minutes should you plan for? Round to the nearest minute.',
          answer: 201,
          tolerance: 1,
          unit: 'minutes',
          accept: ['201 minutes'],
          hints: [
            'Multiply 175 by 1.15.',
            '175 × 1.15 = 201.25.',
          ],
          solution: '175 × 1.15 = 201.25, so plan for about 201 minutes, a little over three hours and twenty minutes.',
          after: 'Plan for three hours twenty. Tell players to keep the whole evening free.',
        },
      },
      {
        check: {
          ask: 'You invite 8 players but only 6 might come. What is the safest way to plan?',
          replies: ['Plan for 8 and cancel if anyone is missing', 'Plan an 8-slot bracket with byes, so 5 matches still work for 6 players', 'Plan only 4 players', 'Skip the bracket and play at random'],
          right: 1,
          why: 'A bracket of eight with two byes handles six players: 6 − 1 = 5 matches. Planning for the likely turnout keeps the event alive.',
        },
      },
      { say: 'Now the part that makes it a real project and not just a game night: success measures. These are numbers you pick today and check in lesson fifteen.' },
      {
        say: 'Pick three, and make each one something you can count.',
        board: {
          title: 'Success measures: examples',
          lines: [
            'Attendance: 6 of 8 invited players show up',
            'Timing: the event ends within 15% of the plan',
            'Experience: average rating of 4 out of 5',
            'Rules: no match needs a ruling beyond the sheet',
          ],
        },
      },
      {
        check: {
          ask: 'Why decide the success measures before the event, and not after?',
          replies: ['So you can pick measures that look good afterward', 'So you judge the event by facts and not by feelings', 'Because the law requires it', 'So you can skip counting'],
          right: 1,
          why: 'Measures set in advance cannot be bent to fit the results. They tell you honestly what worked and what to fix.',
        },
      },
      { say: 'Last, name the risks: a player drops out, a server fails, someone is late. For each, write one sentence on what you will do.' },
      {
        code: {
          title: 'Write your plan summary',
          kind: 'write',
          prompt: 'Write the summary of your tournament plan for a friend: the game, how many players, the format, when, and one success measure with a number.',
          starter: 'I will run a tournament and it will be great.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Names a number of players', uses: '\\d+\\s*(players|people|friends)|(four|six|eight)\\s+players', flags: 'i' },
            { name: 'Names the format', uses: 'elimination|round robin|Swiss|bracket', flags: 'i' },
            { name: 'Gives a day or time', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|weekend|evening|afternoon', flags: 'i' },
            { name: 'States it is free', uses: 'free|no cost|no entry fee', flags: 'i' },
            { name: 'Gives a success measure with a number', uses: '(success|goal|measure)[^.]*\\d', flags: 'i' },
          ],
          hints: [
            'Start with the game, the number of players and the format: “eight players, single elimination.”',
            'Say when it will happen, and that it is free to enter.',
            'End with a success measure: “Success means at least six of eight players show up and we finish within 15% of the plan.”',
          ],
          solution: 'On Saturday evening I will run a free online tournament of Rocket League 1v1 for eight players, all friends from my class. The format is single elimination, best of three, with a bracket on start.gg. We need seven matches, about 25 minutes each, so I will plan three hours and twenty minutes. Success means at least six of the eight invited players show up, and the event finishes within 15% of the planned time. A short rules sheet will say who decides disputes.',
          review: 'Look for: the game, the number of players, the format, a day, that it is free, and a success measure that can be counted.',
          after: 'Clear and checkable. You could hand that to a stranger and they would know what to expect.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which game and which people will you use for your tournament, and what is the one thing most likely to go wrong?',
          example: 'Rocket League 1v1 with seven friends from class; the risk is that someone has a slow connection, so I will test it first.',
        },
      },
      { say: 'Next time you build and run the thing. Put your plan where you can see it, because your homework today is the real plan.' },
    ],
    recap: [
      'A good first project is a small, free, friendly tournament with players you know, in a game whose events are allowed.',
      'Use the class: count the matches, turn them into a schedule with a buffer, write the rules, and plan for no-shows.',
      'Set three countable success measures before the event, so you can judge it honestly afterward.',
    ],
    words: [
      { term: 'project plan', means: 'a short document that says what you will do, how and by when' },
      { term: 'bye', means: 'a free pass to the next round for a player with no opponent' },
      { term: 'success measure', means: 'a number you choose in advance to judge how well something went' },
      { term: 'risk', means: 'something that might go wrong, written down with what you will do about it' },
      { term: 'turnout', means: 'how many invited people actually show up' },
    ],
    homework: {
      deed: 'Write the plan for your tournament: game, players, format, dates',
      how: '1. Choose a game everyone can play for free, and read its policy on community events. 2. Invite list: 4 to 8 people you know; if under 18, tell a parent or guardian. 3. Pick the format, count the matches and work out the time with a 15% buffer. 4. Write three success measures with numbers. 5. List three risks and what you will do about each. Save it as one page. Do not charge fees or offer cash prizes.',
      link: 'https://start.gg',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'es201-14',
    title: 'Your project: run the event',
    minutes: 13,
    goals: [
      'Send an invitation that gives players everything they need',
      'Set up a bracket and a rules sheet before the day',
      'Run the event from a run of show and keep an honest log',
    ],
    steps: [
      {
        say: 'Today you build the thing. This lesson covers the invitation, the setup and the day itself, with a log that makes lesson fifteen easy.',
        board: {
          title: 'ES 201 · Lesson 14: Run it',
          lines: [
            'Invite: one clear message',
            'Set up: bracket, rules, a place to talk',
            'Run: check-in, matches, rulings',
            'Log: times, problems, what players said',
          ],
        },
      },
      { say: 'Start with the invitation. Players say yes to a message that answers their questions in the first few lines.' },
      {
        say: 'A good invitation has five things in it. Check each one.',
        board: {
          title: 'The invitation checklist',
          lines: [
            'The game and the format, in one line',
            'Date, start time and the time zone',
            'That it is free to enter',
            'Where the rules sheet is',
            'How to reply, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Write the invitation',
          kind: 'write',
          prompt: 'Write the message that invites your friends. Give the game, the day and time with a time zone, say it is free, and ask them to reply by a date.',
          starter: 'Come play with us sometime.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Includes a time', uses: '\\d{1,2}(:\\d{2})?\\s?(am|pm|a\\.m\\.|p\\.m\\.)', flags: 'i' },
            { name: 'Gives a time zone', uses: 'time zone|\\b(ET|CT|MT|PT|UTC|EST|EDT|CST|CDT|PST|PDT)\\b' },
            { name: 'Says it is free', uses: 'free|no cost|no entry fee', flags: 'i' },
            { name: 'Asks for a reply', uses: 'reply|RSVP|let me know|tell me', flags: 'i' },
            { name: 'Names the rules sheet', uses: 'rules', flags: 'i' },
          ],
          hints: [
            'Start with the game and the format: “I am running an eight-player Rocket League tournament.”',
            'Give the day and a clock time with a time zone, such as 7 PM ET, and say it is free.',
            'Close with where the rules are and a reply-by date.',
          ],
          solution: 'Hi everyone! I am running a free eight-player Rocket League 1v1 tournament this Saturday, starting at 7 PM ET (4 PM PT). It is single elimination, best of three, and should finish by about 10:30 PM. There is no cost and no prize beyond bragging rights. The rules sheet is linked below, so please read it before the day. Please reply by Thursday to tell me if you are in, and let me know if your connection is slow so I can plan around it.',
          review: 'Look for: the game and format, a clock time with a time zone, that it is free, where the rules are, and a clear reply-by date.',
          after: 'Everything a player needs is in the first lines. Send it.',
        },
      },
      { say: 'Next, set up the bracket. A free site like start.gg or Challonge builds it for you and lets players see results as they happen.' },
      { say: 'Decide how you seed. A random draw is simplest, and nobody can say it was rigged. Say how you did it in the invitation.' },
      {
        say: 'Before you share the bracket page, check these four things.',
        board: {
          title: 'The bracket page checklist',
          lines: [
            'Every player’s name or handle is spelled right',
            'The draw method is stated openly',
            'Each round has a posted start time',
            'One contact for problems is named',
          ],
        },
      },
      { say: 'Test your tools a day before: the bracket link, the voice chat and the game lobby. Most event disasters are a link that was never clicked.' },
      {
        lab: {
          title: 'Rehearse the run of show',
          at: 1,
          intro: 'Come over to the planning board. Walk through the day once on paper, before it happens in real life.',
          steps: [
            {
              do: 'Pin up check-in',
              see: 'Check-in opens thirty minutes early and closes at start time. Players who have not appeared by then are marked as forfeits so the bracket moves on.',
            },
            {
              do: 'Pin up the match times',
              see: 'Each round has a start time posted in the bracket, with a 10-minute gap before the next round. Players know exactly when they are on.',
            },
            {
              do: 'Plan for a no-show',
              ask: 'Eight were invited and only six check in. What do you do?',
              replies: ['Cancel the event', 'Draw two names at random for byes and run the rest of the bracket', 'Add two random strangers'],
              right: 1,
              why: 'Byes keep the bracket fair and the event on time. Bringing in strangers breaks the ground rule that you play with people you know.',
            },
            {
              do: 'Pin up the log sheet',
              see: 'A simple table: time, what happened, and who was told. You fill it in as you go, even for small things.',
            },
          ],
          record: 'In your own words: what could you forget on the day if you did not rehearse?',
          after: 'Ten minutes of rehearsal saves an hour of confusion on the day.',
        },
      },
      {
        solve: {
          title: 'Matches with byes',
          prompt: 'Six players check in for a single-elimination bracket. How many matches will actually be played?',
          answer: 5,
          unit: 'matches',
          accept: ['5 matches'],
          hints: [
            'Single elimination needs N − 1 matches.',
            'N is 6. Byes are not matches.',
          ],
          solution: '6 − 1 = 5 matches. Byes are free passes, so they add no matches. Each match removes exactly one player and five must go out for one to win.',
          after: 'Five matches. The rule works whatever the number of players.',
        },
      },
      { say: 'If you are also a player, ask a friend to be the admin. You cannot rule fairly on a match you have a stake in, as lesson ten taught.' },
      { say: 'Now the day itself. Open the Discord, a group chat or a call a half hour early. Say hello as players arrive, and confirm each one in the bracket.' },
      { say: 'Announce each match when it starts and when it ends. Post each result right away. Nothing makes players nervous like not knowing what is happening.' },
      {
        say: 'When a problem comes up, you already have the five steps from lesson ten. Use them every time, even for friends.',
        board: {
          title: 'On the day: your checklist',
          lines: [
            'Check-in closes on time, and you stick to it',
            'Rule by the sheet, even for a friend',
            'Post results as they happen',
            'Log every problem with its time',
          ],
        },
      },
      {
        check: {
          ask: 'Your best friend is late by five minutes and the rules say check-in has closed. What do you do?',
          replies: ['Let him in; he is your friend', 'Apply the rule and mark a forfeit, or change it for everyone and say so', 'Delete the rule', 'Cancel the event'],
          right: 1,
          why: 'A rule bent for one friend is unfair to the others. If you change it, change it openly for everyone.',
        },
      },
      { say: 'Clips and screenshots help your portfolio, but ask first. Get each player’s permission before posting a name or gameplay, and a parent’s if under 18.' },
      {
        check: {
          ask: 'You want to post a screenshot of the finished bracket with every player’s name. What should you do first?',
          replies: ['Post it; names are not private', 'Ask each player, and a parent if under 18, whether it is okay', 'Black out your own name only', 'Wait a year'],
          right: 1,
          why: 'Names and clips belong to the people in them. Asking first is basic respect, and it keeps the event welcome for next time.',
        },
      },
      {
        note: {
          prompt: 'Write the three things that, if you forgot them on the day, would hurt the event most. Then say how you will remember each.',
          example: 'Post start times in the bracket; mark forfeits at check-in; save the results link.',
        },
      },
      { pause: PAUSE },
      { say: 'When the day ends, thank everyone, post the results and save your log. You will need it in lesson fifteen.' },
    ],
    recap: [
      'A good invitation gives the game, date, time and time zone, that it is free, where the rules are and a reply-by date.',
      'Build the bracket on a free site, post the rules and rehearse the run of show, with a plan for no-shows.',
      'On the day apply the rules to everyone, post results as they happen, log every problem, and ask before sharing names or clips.',
    ],
    words: [
      { term: 'check-in', means: 'the step where players confirm they are present before an event begins' },
      { term: 'forfeit', means: 'a loss given to a player or team that does not show up or play' },
      { term: 'event log', means: 'a running list of times, problems and decisions kept during an event' },
      { term: 'time zone', means: 'the region whose clock a start time is written in' },
      { term: 'permission', means: 'a clear yes from a person before you share their name or clip' },
    ],
    homework: {
      deed: 'Send the invitation, build the bracket, and run your tournament',
      how: '1. Send your invitation to 4 to 8 people you know, with a reply-by date. 2. Build the bracket on start.gg or Challonge and share the rules sheet. 3. Write your run of show with times. 4. Run the event and keep a log: time, what happened, who was told. 5. Save the bracket link, the log and the final results. If you cannot gather players this week, run it with fewer, or with an online club you already belong to.',
      link: 'https://start.gg',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'es201-15',
    title: 'Your project: check and improve it',
    minutes: 13,
    goals: [
      'Compare what happened with the success measures you set',
      'Compute an average rating and a percent over plan from your own data',
      'Turn problems into specific changes for next time',
    ],
    steps: [
      {
        say: 'You ran the event. Today you ask the question every professional asks afterward: how did it really go? We answer it with numbers, not feelings.',
        board: {
          title: 'ES 201 · Lesson 15: Check and improve',
          lines: [
            'Collect: your log and a short survey',
            'Compare: results against your measures',
            'Find causes, not blame',
            'Change: one fix for each problem',
          ],
        },
      },
      { say: 'Open your log and the bracket. Everything that follows comes from the facts you wrote down during the event.' },
      { say: 'Collect feedback while the day is fresh. Three questions are enough, and a free form tool such as Google Forms makes the replies easy to read.' },
      {
        say: 'Three questions give you a lot to work with.',
        board: {
          title: 'A three-question survey',
          lines: [
            'How would you rate the event, 1 to 5?',
            'What was the best part?',
            'What is the one thing to fix?',
            'Players answer without names if they prefer',
          ],
        },
      },
      { say: 'Send the survey the same day. Replies a week later are thin and fuzzy, and people forget what bothered them.' },
      { say: 'Say there were six players, and the ratings came back as 5, 4, 4, 3, 5 and 4. Your measure said an average of at least 4.' },
      {
        solve: {
          title: 'The average rating',
          prompt: 'The six ratings are 5, 4, 4, 3, 5 and 4. What is the average? Round to two decimals.',
          answer: 4.17,
          tolerance: 0.02,
          unit: 'out of 5',
          accept: ['4.17 out of 5'],
          hints: [
            'Add the ratings, then divide by how many there are.',
            '5 + 4 + 4 + 3 + 5 + 4 = 25. Divide by 6.',
          ],
          solution: '5 + 4 + 4 + 3 + 5 + 4 = 25. 25 ÷ 6 = 4.1667, which rounds to 4.17. That meets the measure of at least 4.',
          after: 'You met the target. But a single three is still worth a look; ask what happened.',
        },
      },
      { say: 'Now timing. You planned 200 minutes, buffer included. Your log says the last match ended 230 minutes after the first.' },
      {
        solve: {
          title: 'Percent over plan',
          prompt: 'You planned 200 minutes and the event took 230. By what percent did it run over the plan?',
          answer: 15,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['15%'],
          hints: [
            'Over plan = (actual − plan) ÷ plan × 100.',
            '230 − 200 = 30. Then 30 ÷ 200.',
          ],
          solution: '(230 − 200) ÷ 200 = 30 ÷ 200 = 0.15, so the event ran 15% over. The measure said within 15%, so it just barely met it.',
          after: 'Right on the line. That is a signal to look at why, even though you technically passed.',
        },
      },
      {
        check: {
          ask: 'Your measure said “ends within 15% of plan.” The event ran 15% over. Did it meet the measure?',
          replies: ['No, because it ran over', 'Yes, but only just, so look for the cause', 'It cannot be judged', 'Yes, so nothing needs to change'],
          right: 1,
          why: 'Within 15% includes exactly 15%. A result sitting on the line is a warning that the next one may miss it.',
        },
      },
      {
        say: 'Put every measure in one small table. It shows the truth at a glance.',
        board: {
          title: 'The results table',
          lines: [
            'Attendance · target 6 of 8 · result 6 · met',
            'Timing · within 15% · result 15% over · just met',
            'Rating · at least 4 · result 4.17 · met',
            'Rulings · none beyond the sheet · result 1 · not met',
          ],
        },
      },
      { say: 'Numbers tell you what. Your log tells you why. Find each problem in the log, and sort it into one of four boxes.' },
      {
        say: 'Sorting a problem points you to the right fix.',
        board: {
          title: 'Why did it go wrong?',
          lines: [
            'Plan: a time or a size you guessed wrongly',
            'Rules: something the sheet did not cover',
            'Tech: a server, a connection, a tool',
            'People: someone late, unclear or unhappy',
          ],
        },
      },
      {
        check: {
          ask: 'Two matches ran long because a player’s connection kept dropping. Which box does it belong in?',
          replies: ['Plan', 'Rules', 'Tech', 'People only'],
          right: 2,
          why: 'A dropping connection is a technical problem. Fix it with a connection test before play, and a rule about reconnecting.',
        },
      },
      { say: 'Read the “best part” answers too. They tell you what to keep, and a fix that breaks a favorite part is no fix.' },
      { say: 'Be fair when you sort. Look for what in the plan allowed the problem, not for who to blame. The goal is a better event next time, not a guilty player.' },
      {
        code: {
          title: 'Write the lessons-learned note',
          kind: 'write',
          prompt: 'Write a short note to yourself: what worked, what did not (with one number from the event), and one specific change you will make next time.',
          starter: 'It went perfectly and nothing needs to change.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Says what worked', uses: 'worked|went well|good', flags: 'i' },
            { name: 'Includes a number from the event', uses: '\\d' },
            { name: 'Makes a specific change', uses: 'next time|will change|I will|we will', flags: 'i' },
            { name: 'No blame or absolutes', lacks: 'perfect|terrible|never|fault|stupid', flags: 'i' },
            { name: 'At most three paragraphs', paragraphs: [1, 3] },
          ],
          hints: [
            'Start with what worked, using a fact: “Six of eight players showed up and the bracket ran smoothly.”',
            'Name the main problem with a number, like “the event ran 15% over because two connections dropped.”',
            'End with one change: “Next time I will ask players to test their connection before the first round.”',
          ],
          solution: 'What worked: six of the eight players checked in on time, and the rules sheet answered every question except one. The average rating was 4.17 out of 5. What did not work: the event ran 15% over plan, mostly because two matches were interrupted by dropped connections. Next time I will ask players to test their connection a day ahead, add a rule for reconnecting, and build a 20% buffer instead of 15%.',
          review: 'Look for: honest facts, one number, a cause rather than blame, and one specific change that would really fix the cause.',
          after: 'Honest, specific and useful. That note will make your next event better.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why is “we will do better next time” a weak plan, and what makes a change specific?',
          look: ['specific', 'who', 'when', 'check', 'number', 'change'],
          model: 'It names no action, so nothing changes. A specific change says what you will do, by when, and how you will know it worked, such as: ask for a connection test the day before and see whether the event stays within plan.',
        },
      },
    ],
    recap: [
      'Judge the event with the measures you set in advance, using your log and a short survey, not with feelings.',
      'An average is the total divided by the count, and percent over plan is the extra divided by the plan; a result on the line is a warning.',
      'Sort each problem into plan, rules, tech or people, then write one specific change with a way to check it.',
    ],
    words: [
      { term: 'survey', means: 'a short set of questions asked of the people who took part' },
      { term: 'average', means: 'the total of a set of numbers divided by how many there are' },
      { term: 'root cause', means: 'the underlying reason a problem happened' },
      { term: 'lessons learned', means: 'a short note on what worked, what did not and what to change' },
      { term: 'target', means: 'the number you aimed for when you set a success measure' },
    ],
    homework: {
      deed: 'Check your tournament against your measures and write the fixes',
      how: '1. Make a three-question survey (a free form tool works) and send it to your players. 2. Gather your log, bracket and the replies. 3. For each success measure from lesson 13, write the target, the result and whether it was met. 4. Sort each problem into plan, rules, tech or people. 5. Write a 100-word lessons-learned note with one specific change. Keep all the numbers; you will use them in lesson 16.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'es201-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page event report with honest numbers',
      'Turn the project into a résumé bullet and a 60-second interview answer',
      'Choose what to learn next in this field',
    ],
    steps: [
      {
        say: 'You planned it, ran it and checked it. Today you finish it and learn to show it, because work nobody can see cannot open the next door.',
        board: {
          title: 'ES 201 · Lesson 16: Finish and show',
          lines: [
            'The event report: one honest page',
            'The résumé bullet: a verb, a number, a result',
            'The interview story: sixty seconds',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the report. It is one page, for a reader who was not there: a teacher, a club leader or a future boss.' },
      {
        say: 'The same order works for any event, from a school night to a big show.',
        board: {
          title: 'A one-page event report',
          lines: [
            'Summary: what you ran, when, and for whom',
            'Numbers: players, matches, run time, rating',
            'What worked and what did not',
            'Changes for next time',
            'Link or picture of the bracket',
          ],
        },
      },
      { say: 'Keep every number honest. If six of eight players came, say six of eight. A true report on a small event beats an inflated one on a big event.' },
      {
        solve: {
          title: 'The attendance rate',
          prompt: 'Eight players were invited and six played. What percent of the invited players attended?',
          answer: 75,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['75%'],
          hints: [
            'Attendance = players who came ÷ players invited × 100.',
            '6 ÷ 8 = 0.75.',
          ],
          solution: '6 ÷ 8 = 0.75, so 75% attended. Use this in the report beside the target of 6 of 8, which is also 75%.',
          after: 'Seventy-five percent, exactly on target.',
        },
      },
      { say: 'Next, how to say what you did. A résumé is short, so a good bullet starts with a strong verb and gives a number and a result.' },
      {
        say: 'Compare a weak bullet with a strong one.',
        board: {
          title: 'The résumé bullet',
          lines: [
            'Weak: “Responsible for a gaming event.”',
            'Strong: “Organized a six-player online tournament;',
            'ran five matches on schedule and earned a 4.2 of 5',
            'average rating from players.”',
            'Verb + what + number + result. Only true things.',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is best for the tournament?',
          replies: ['Helped with an esports event', 'Organized a six-player tournament; ran five matches, rated 4.2 of 5 by players', 'Was in charge of a huge international league', 'Played a lot of games'],
          right: 1,
          why: 'It starts with a strong verb, gives numbers and a result, and is true. A bullet that exaggerates falls apart in the first interview question.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your tournament in one or two sentences. Start with a strong verb, and include a number and a result. Only state what is true.',
          starter: 'Responsible for helping with a gaming thing.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Organized|Planned|Ran|Led|Built|Managed|Hosted|Coordinated|Designed|Produced|Created)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|worked on', flags: 'i' },
          ],
          hints: [
            'Start with a verb like “Organized” or “Ran,” then say what you organized.',
            'Add a number from your report, like players, matches or a rating.',
            'End with a result, like finishing on schedule or an average rating.',
          ],
          solution: 'Organized a six-player online tournament with a posted rules sheet and bracket; ran five matches within 15% of the planned time and earned a 4.2 of 5 average player rating.',
          review: 'Look for: a strong first verb, concrete numbers from the event, a result, and nothing exaggerated.',
          after: 'Short, specific and true. That bullet earns a follow-up question.',
        },
      },
      { say: 'Now the interview. Someone says, “Tell me about a project you led.” You have sixty seconds. A simple structure keeps you from rambling.' },
      {
        say: 'Four parts, one or two sentences each. Interviewers call it the STAR method.',
        board: {
          title: 'Sixty seconds: STAR',
          lines: [
            'Situation: what you set out to do and why',
            'Task: what you were responsible for',
            'Action: what you did, step by step',
            'Result: the numbers, and what you changed',
          ],
        },
      },
      { say: 'Include one thing that went wrong and what you learned from it. Interviewers trust people who can talk about a mistake without making excuses.' },
      {
        check: {
          ask: 'In an interview you are asked about the project. What should the end of your answer cover?',
          replies: ['Only the best moments', 'The numbers and what you changed after checking', 'Who you blame for problems', 'How much money it earned'],
          right: 1,
          why: 'Results with numbers and a lesson show that you can measure, learn and improve. Money is not part of this project, since it was free.',
        },
      },
      { say: 'One event is a start. Run a second, fix what you learned, and compare the numbers. “I improved it” is a stronger story than “I ran it.”' },
      { say: 'Keep a portfolio: a simple page or folder with the report, the bracket link, your rules sheet and a photo or clip, each shared with permission.' },
      { say: 'What next? In the game, ES 301 goes deeper, with SM 201 and SM 303 beside it. Outside the game, join a campus club or help at a local event.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Tell the story of your tournament in your own words as if answering an interviewer, in about sixty seconds.',
          look: ['planned', 'ran', 'players', 'result', 'learned', 'next time'],
          model: 'I wanted to learn how events run, so I planned a free eight-player tournament. I wrote the rules, built the bracket and ran it on a Saturday. Six players came and we finished about 15% over plan. Players rated it 4.2 of 5. I learned to test connections early, and next time I will add a bigger buffer.',
        },
      },
    ],
    recap: [
      'A one-page event report gives a short summary, honest numbers, what worked and what did not, and changes for next time.',
      'A résumé bullet starts with a strong verb and gives a number and a true result, never exaggerated.',
      'Tell the project as a sixty-second story with a situation, a task, actions and results, and keep a portfolio of the evidence.',
    ],
    words: [
      { term: 'event report', means: 'a one-page summary of what an event was, how it went and what to change' },
      { term: 'portfolio', means: 'a folder or page of work you can show to others' },
      { term: 'résumé bullet', means: 'one short line on a résumé that states what you did and the result' },
      { term: 'STAR method', means: 'a way to tell a story: situation, task, action, result' },
      { term: 'attendance rate', means: 'the share of invited people who actually came' },
    ],
    homework: {
      deed: 'Finish your tournament: report, résumé bullet and a 60-second story',
      how: '1. Write a one-page event report with the order from today. 2. Compute your attendance rate and your average rating. 3. Write one résumé bullet and check that every word is true. 4. Practice your sixty-second answer aloud twice, or record it on your phone. 5. Put the report, bracket link, rules sheet and your bullet in one folder. Share names or clips only with permission.',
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
  {
    ask: 'A team’s revenue is $5.0 million and its costs are $5.4 million. What is its profit margin?',
    replies: ['A profit of 8%', 'A loss of 8% of revenue', 'A loss of 7.4% of revenue', 'Break even'],
    right: 1,
    why: 'Profit is 5.0 − 5.4 = −0.4 million. Margin divides by revenue: −0.4 ÷ 5.0 = −8%. Dividing by costs would give the common slip of 7.4%.',
  },
  {
    ask: 'A sponsor pays $24,000 for 4,000,000 impressions. What is the CPM?',
    replies: ['$0.60', '$60.00', '$0.006', '$6.00'],
    right: 3,
    why: 'CPM = price ÷ impressions × 1,000 = 24,000 ÷ 4,000,000 × 1,000 = $6.00. Forgetting the 1,000 gives the slip of 0.006.',
  },
  {
    ask: 'Before your tournament you write “six of eight players show up” as a success measure. Why write it down in advance?',
    replies: ['So you can judge the event by facts and not by feelings', 'So you can change it if turnout is low', 'So the sponsor pays more', 'Because the publisher requires it'],
    right: 0,
    why: 'A measure fixed before the event cannot be bent to fit the results. It tells you honestly what worked.',
  },
  {
    ask: 'A contract pays $3,000 a month for 12 months, plus 10% of $50,000 in team prizes shared equally by 5 starters. What is a starter’s total pay?',
    replies: ['$36,000', '$39,000', '$37,000', '$87,000'],
    right: 2,
    why: 'Salary is 3,000 × 12 = $36,000. The prize pool is 10% of 50,000 = $5,000, and ÷ 5 = $1,000 each. Total: $37,000.',
  },
  {
    ask: 'A player earns $3,200 a month for 40 hours a week. Using 52 ÷ 12 weeks in a month, what is the hourly rate?',
    replies: ['$12.00', '$18.46', '$16.00', '$80.00'],
    right: 1,
    why: '40 × 52 ÷ 12 = 173.3 hours a month. 3,200 ÷ 173.3 = $18.46. Using only 4 weeks a month would overstate the rate.',
  },
  {
    ask: 'A 16-year-old’s log shows 80-hour weeks, but the team plan says 48. Who should the manager tell first, with the numbers?',
    replies: ['The player’s rivals', 'Fans, in a public post', 'No one, since he agreed to the hours', 'The head coach, and the player’s parent or guardian'],
    right: 3,
    why: 'The coach owns the schedule and a guardian is responsible for a minor. A calm message with facts gets the right people acting, in private.',
  },
  {
    ask: 'The admin on duty plays for one of the two teams in a dispute. What is the best step?',
    replies: ['Rule quickly for their own team', 'Let the crowd decide', 'Hand the ruling to a neutral admin', 'Cancel the event'],
    right: 2,
    why: 'Someone with a stake in the result must not decide it. A neutral admin protects the fairness of the event, and the admin.',
  },
  {
    ask: 'A show peaked at 15,000 viewers but averaged 5,000 over 4 hours. How many hours were watched?',
    replies: ['20,000', '60,000', '5,004', '9,000'],
    right: 0,
    why: 'Hours watched = average viewers × hours = 5,000 × 4 = 20,000. Using the peak would give 60,000 and flatter the show.',
  },
  {
    ask: 'A community manager’s posts got 400 interactions from 8,000 followers. What is the engagement rate?',
    replies: ['0.5%', '5%', '20%', '50%'],
    right: 1,
    why: 'Engagement rate = interactions ÷ followers × 100 = 400 ÷ 8,000 × 100 = 5%.',
  },
  {
    ask: 'A streamer is given a free headset and praises it on stream. What should the streamer do?',
    replies: ['Say nothing; free gifts do not count', 'Mention it only in a private message', 'Clearly say it was a gift or an ad, where viewers will see it', 'Wait a month before posting'],
    right: 2,
    why: 'A gift is a connection to the brand. Viewers need a clear label in the stream itself, so they know it is partly an ad.',
  },
];
