// SM 201 — Sport Marketing & Sponsorship. Professor Rosalind Vanderkellen, the
// Front Office in the Clubhouse (stations: the demonstration table, the planning
// board; the stadium model; Priscilla the marketing intern). Four lessons: the
// fan (segments, the ticket ladder, renewals and lifetime value), pricing,
// promotions and the game-day experience, what a sponsor really buys and how a
// proposal is written, and digital channels and honest measurement. Every number
// in a worked example is made up and says so; the ideas are the field's own. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sm201-1',
    title: 'The fan: segments, loyalty and ticket sales',
    minutes: 12,
    goals: [
      'Split fans into segments by what they do and what they want',
      'Place a fan on the ticket ladder and choose the next offer',
      'Work out a renewal rate and say why keeping a fan beats finding one',
    ],
    steps: [
      {
        say: 'Welcome back to the Front Office. SM 201 is the selling half of sport. I sold tickets for twenty years, so this is personal.',
        board: {
          title: 'SM 201 · Lesson 1: The Fan',
          lines: [
            'Segments: fans are not all the same',
            'The ticket ladder, rung by rung',
            'Renewals, loyalty and lifetime value',
          ],
        },
      },
      { say: 'Start with the hard fact of my old business. A seat for last night’s game cannot be sold today. Once the game starts, that inventory is gone.' },
      { say: 'So every empty seat is lost money you can never get back. Selling tickets means finding the right fan for each seat, early.' },
      {
        say: 'But “the fan” is not one person. A grandmother with a scorebook and a group of coworkers on an outing want different things. Marketers split them up.',
        board: {
          title: 'Segmentation: splitting fans into groups',
          lines: [
            'Behavior: how often they come, how they buy',
            'Motive: the game itself, friends, a fun night out',
            'Who: age, family, how far they live from the venue',
            'Value: what a fan is worth to you over time',
            'Each segment gets its own offer and message',
          ],
        },
      },
      { say: 'Behavior is the most useful cut, because you have the data. You know who bought what, who scanned in at the gate and who never came.' },
      {
        say: 'Here is the ticket ladder. Most teams sell along it. Your job is to move people up one rung at a time, never to leap them four.',
        board: {
          title: 'The ticket ladder',
          lines: [
            'Full season: every home game, best seats and perks',
            'Partial plan: 10 or 20 games, or a weekend pack',
            'Group: 15 or more people, one organizer',
            'Single game: buys when it suits them',
            'Never been: needs a reason to try once',
          ],
        },
      },
      { say: 'Notice who sits on each rung. A group organizer is one customer who brings fifteen people. Win the organizer and you win the whole row.' },
      {
        check: {
          ask: 'A fan has bought a 10-game plan two years running and scans in at nearly every game. What is the best next offer?',
          replies: ['Nothing; they are already a customer', 'A 20-game plan, with a loyalty perk for upgrading', 'A free single-game ticket', 'A group package for fifteen people'],
          right: 1,
          why: 'One rung up. This fan already shows the habit, so offer more games and a reason to commit. A free single ticket gives away what they already buy.',
        },
      },
      {
        lab: {
          title: 'Priscilla’s five index cards',
          at: 1,
          intro: 'Come over to the planning board. Priscilla has pinned one card per fan. Her job today is to sort them, and so is yours.',
          steps: [
            {
              do: 'Read Dana’s card',
              see: 'Dana: came to two games, both with coworkers, both bought in one group order placed by her office’s event planner. Never bought on her own.',
            },
            {
              do: 'Read Alicia’s card',
              ask: 'Alicia bought a 20-game plan and scanned in at 6 games. Is she likely to renew?',
              replies: ['Yes, she paid for all 20', 'No; most of her seats sat empty', 'Impossible to say without her age'],
              right: 1,
              why: 'A fan who does not use the tickets rarely renews. Her payment is already made, so the scan data is the better signal. She is at risk.',
            },
            {
              do: 'Plan Alicia’s call',
              ask: 'Priscilla will call Alicia before her renewal date. What should she lead with?',
              replies: ['Ask what got in the way, then offer a flexible exchange', 'Tell her the price is going up', 'Say nothing until she complains'],
              right: 0,
              why: 'Find out why first. Her answer — work travel, a bad seat, too many games — tells you which fix to offer: swaps, a smaller plan or a better seat.',
            },
            {
              do: 'Read Marcus’s card',
              see: 'Marcus: six seasons as a full-season holder, scanned in at 31 of 40 home games, bought two extra playoff-style tickets for his brother. A loyal fan.',
            },
          ],
          record: 'In your own words: which of these five fans would you call first, and why?',
          after: 'That is a retention call. Priscilla will make eleven of them this week; the best ones start with a question, not a price.',
        },
      },
      {
        say: 'Why spend so much on people who already buy? Because keeping a fan costs far less than finding a new one. Retention is measured with a simple number.',
        board: {
          title: 'Renewal rate',
          lines: [
            'Renewal rate = renewed ÷ last year’s holders × 100',
            'Example (made-up): 2,000 holders, 1,640 renew',
            '1,640 ÷ 2,000 = 0.82, so an 82% renewal rate',
            'The other 18% are the ones to learn from',
          ],
        },
      },
      { say: 'A holder is only “renewed” when they pay again for the next season. A fan who says “probably” has not renewed yet.' },
      {
        say: 'Loyalty is worth more than one season. Marketers talk about lifetime value: what a fan brings in over all the years they stay.',
        board: {
          title: 'Lifetime value (made-up numbers)',
          lines: [
            'Season holder spends $1,200 a year',
            'Stays 5 seasons: $1,200 × 5 = $6,000',
            'Plus friends they bring, and merch and food',
            'Losing them in year 1 loses all the years after',
          ],
        },
      },
      { say: 'That is why a good team will give a loyal holder first pick of seats and a thank-you note. It is cheaper than replacing them.' },
      {
        solve: {
          title: 'Renewal rate',
          prompt: 'A team (made-up numbers) had 5,000 full-season holders last year. By the deadline, 4,250 of them paid for the new season. What is the renewal rate?',
          answer: 85,
          unit: 'percent',
          accept: ['85%', '0.85'],
          hints: ['Divide the holders who renewed by last year’s total.', '4,250 ÷ 5,000 is a decimal. Multiply it by 100.'],
          solution: 'Renewal rate = renewed ÷ last year’s holders × 100 = 4,250 ÷ 5,000 × 100 = 85 percent. So 750 holders, 15 percent, did not return.',
          after: 'Eighty-five sounds good. The real question is what the 750 who left have in common.',
        },
      },
      {
        check: {
          ask: 'A team’s renewal rate falls from 88% to 80%. What should the marketing staff do first?',
          replies: ['Cut ticket prices for everyone', 'Study who left: how often they scanned in, where they sat', 'Stop sending renewal notices', 'Buy more advertising to find new fans'],
          right: 1,
          why: 'Learn why before you act. A drop concentrated among fans who never came calls for a different fix than a drop among long-time holders in poor seats.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a team you follow. Which rung of the ladder are you on, and what would move you up one?',
          example: 'I am a single-game buyer. A 10-game pack with a free parking pass would move me up.',
        },
      },
      { say: 'Next time: what to charge, how to promote it, and what the fan feels from the parking lot to the final out.' },
    ],
    recap: [
      'Segmentation splits fans by behavior, motive, who they are and value, so each group gets its own offer.',
      'The ticket ladder runs from never-been up to full season; the aim is to move a fan up one rung at a time.',
      'Renewal rate = renewed ÷ last year’s holders × 100. Keeping a fan costs less than finding one, and a fan’s lifetime value is many seasons.',
    ],
    words: [
      { term: 'segmentation', means: 'splitting fans into groups that share behavior or motives' },
      { term: 'ticket ladder', means: 'the steps from never-been to single-game to plan to full season' },
      { term: 'season ticket holder', means: 'a fan who buys seats for all or most of a team’s home games' },
      { term: 'group sales', means: 'tickets sold in bulk to one organizer, often 15 or more people' },
      { term: 'renewal rate', means: 'the share of last year’s holders who buy again' },
      { term: 'lifetime value', means: 'what a fan brings in over all the years they stay' },
    ],
    homework: {
      deed: 'Sort five real fans or customers into segments and pick each one’s next offer',
      how: 'Pick any team, club or school program near you. Write five real or realistic fans on paper: how often each comes, what they want. Put each on the ticket ladder and write one sentence on the next offer you would make. About 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sm201-2',
    title: 'Pricing, promotion and the game-day experience',
    minutes: 12,
    goals: [
      'Explain why one ticket price does not fit every game',
      'Work out whether a promotion paid for itself',
      'Trace a fan’s whole game day and find where it breaks',
    ],
    steps: [
      {
        say: 'Last time we met the fan. Today: what to charge, how to promote the night, and what the fan feels from the parking lot to the final out.',
        board: {
          title: 'SM 201 · Lesson 2: Price, Promotion, Experience',
          lines: [
            'Why games are priced differently',
            'Promotions: what they cost and what they earn',
            'The fan’s journey, parking lot to exit',
          ],
        },
      },
      { say: 'Here is a true thing about pricing. A Saturday against the biggest rival and a Tuesday in April are not the same product. So why one price?' },
      {
        say: 'Most teams now use variable pricing: the price moves with demand. Dynamic pricing goes further and changes it as the game gets closer.',
        board: {
          title: 'What moves a ticket price',
          lines: [
            'Opponent: a rival or a star sells itself',
            'Day and time: weekends beat weekday afternoons',
            'Weather, standings, how many seats are left',
            'Seat quality: view, distance, shade, aisle',
            'Package deals can give a lower price per game',
          ],
        },
      },
      { say: 'Raising a price is not the only tool. For a slow game you can price low to fill seats, because empty seats earn nothing and a full house buys food.' },
      {
        check: {
          ask: 'A Tuesday game has sold 40% of its seats with three days left. Which move fits what we just learned?',
          replies: ['Raise the price so each ticket earns more', 'Run a discount or a promotion that gives a reason to come', 'Cancel marketing; the game is a lost cause', 'Make everyone buy a full-season plan'],
          right: 1,
          why: 'Unsold seats can’t be sold later. A reason to come brings fans who also buy food and merchandise, which is often worth more than the lost ticket money.',
        },
      },
      { say: 'Packages help too. A fan who buys ten games gets a lower price per game, and the team gets its money early, before the season even starts.' },
      {
        say: 'Now promotions. A giveaway night, a theme night, a fireworks night: each costs money, so each has to earn it back. Here is how to check.',
        board: {
          title: 'Did the promotion pay? (made-up numbers)',
          lines: [
            'Normal Tuesday: 3,000 fans. Promo night: 4,000 fans',
            'Extra fans = 4,000 − 3,000 = 1,000',
            'Each fan: $10 ticket + $5 food profit = $15',
            'Gain: 1,000 × $15 = $15,000',
            'Cost: gift $2 × 4,000 fans = $8,000. Net: +$7,000',
          ],
        },
      },
      { say: 'Promotions have a second job: they give a fan a reason to come now, not “sometime”. A date on the calendar is what turns interest into a ticket sale.' },
      { say: 'Notice we count only the extra, or incremental, fans. The 3,000 who would have come anyway are not the promotion’s doing. That is the usual trap.' },
      {
        solve: {
          title: 'The giveaway night',
          prompt: 'A Tuesday normally draws 3,000. A giveaway night (made-up numbers) draws 4,200. Each fan is worth $10 in ticket money plus $6 in food profit. The giveaway costs $3 per fan, handed to every fan who comes. What is the net gain in dollars?',
          answer: 6600,
          unit: 'dollars',
          accept: ['$6,600'],
          hints: ['Find the extra fans first: 4,200 − 3,000.', 'Each extra fan is worth $16. The giveaway goes to all 4,200 fans, not only the extra ones.'],
          solution: 'Extra fans = 4,200 − 3,000 = 1,200. Gain = 1,200 × $16 = $19,200. Cost = 4,200 × $3 = $12,600. Net = $19,200 − $12,600 = $6,600.',
          after: 'Positive, but notice how close a bad guess would make it. Give the gift to only the first 2,000 and the cost drops.',
        },
      },
      {
        check: {
          ask: 'A promotion draws 3,300 fans on a night that usually draws 3,000, and costs more than the extra fans bring in. What is the fair verdict?',
          replies: ['A success, because attendance rose', 'It lost money; it needs a cheaper gift or a bigger draw', 'It failed only if it rained', 'Cannot tell without a survey'],
          right: 1,
          why: 'Attendance up is not the same as profit up. If extra fans times their value is less than the cost, the promotion lost money, even on a happy night.',
        },
      },
      {
        say: 'The other half of the night is the experience. Sport is one of the few businesses where customers arrive together, all at once, and leave together.',
        board: {
          title: 'The fan’s journey',
          lines: [
            'Get there: roads, parking, transit',
            'Get in: tickets, security line, the gate',
            'Find the seat; buy food and merchandise',
            'The show itself: game, music, entertainment',
            'Get out: the exit and the drive home',
          ],
        },
      },
      { say: 'A fan who waits 25 minutes to park and 15 for a hot dog forgets the third inning. The weakest step is the one they tell friends about.' },
      {
        lab: {
          title: 'Walk the stadium model',
          at: 0,
          intro: 'Come to the demonstration table. The stadium model is here. We’ll walk one family through it and find where the night goes wrong.',
          steps: [
            {
              do: 'Place the family at the lot',
              see: 'A tiny car stops in the parking lot model. The family of four has 25 minutes until first pitch. The lot has a single exit road and one entrance.',
            },
            {
              do: 'Move them to the gate',
              see: 'At the gate model, a line of tiny figures stretches back across the plaza. Security checks bags at two lanes. The family joins the line, 14 minutes to go.',
            },
            {
              do: 'Send them to the concourse',
              ask: 'The family is inside with 5 minutes to go and one stand has a long line. Which fix helps most on the next game day?',
              replies: ['Open more food stands and add self-serve kiosks', 'Raise the food prices', 'Move first pitch later each week'],
              right: 0,
              why: 'The cause was capacity at the busiest moment. More service points shorten the wait, and shorter lines mean more food sold. Higher prices would not fix a line.',
            },
            {
              do: 'Check the exit',
              see: 'After the game every tiny figure moves toward the same two gates. The family sits in their car for 35 minutes. That last memory is what they tell their friends.',
            },
          ],
          record: 'In your own words: which step of the journey would you fix first, and what would it cost?',
          after: 'Every venue has a step like that. Find it with your own eyes before you read a survey.',
        },
      },
      { say: 'This is why teams walk their own venue as a fan would, with a stopwatch. Data tells you something is wrong. Walking tells you what.' },
      { say: 'I once found that our worst line was not at a food stand at all. It was the one clerk at the team store. A stopwatch found it in ten minutes.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “Just keep prices low and you will always sell more.” Respond in your own words.',
          look: ['demand', 'revenue', 'promotion', 'seats'],
          model: 'Low prices fill seats, but each ticket earns less, and you lose money if the extra fans do not cover the discount. Price should follow demand: lower for slow games, higher for rival nights, with promotions that earn back what they cost.',
        },
      },
      { say: 'Next: the other big customer, the brand. What does a sponsor actually buy?' },
    ],
    recap: [
      'Variable and dynamic pricing move the price with demand: opponent, day, weather, seat quality and seats left.',
      'A promotion pays only if the extra fans times their value beats its cost. Count only the extra fans.',
      'The game day is a journey from parking to exit. The weakest step is the one fans remember, so walk it yourself.',
    ],
    words: [
      { term: 'variable pricing', means: 'charging different prices for different games by expected demand' },
      { term: 'dynamic pricing', means: 'changing a ticket’s price as the game gets closer, by demand' },
      { term: 'promotion', means: 'a giveaway, theme night or deal meant to bring fans in' },
      { term: 'incremental', means: 'extra: counting only what the promotion added' },
      { term: 'inventory', means: 'the seats a team has to sell; an unsold seat is lost once the game starts' },
      { term: 'game-day experience', means: 'everything a fan feels from the trip in to the trip home' },
    ],
    homework: {
      deed: 'Time one real trip to an event or a busy place, step by step',
      how: 'Go to any busy place: a game, a campus event, a movie, a mall. Time each step with your phone: getting there, getting in, buying something, leaving. Write down the slowest step and one fix. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sm201-3',
    title: 'Sponsorship: what a brand buys',
    minutes: 13,
    goals: [
      'List what a sponsor can buy from a team and say which are measurable',
      'Work out the price of reaching a thousand people (CPM)',
      'Write a sponsorship proposal that promises results a sponsor can check',
    ],
    steps: [
      {
        say: 'Priscilla is still at her sponsor pitch, so let’s learn what she sells. A sponsor does not buy a logo. Remember that; it is the whole lesson.',
        board: {
          title: 'SM 201 · Lesson 3: Sponsorship',
          lines: [
            'A sponsor buys results, not space',
            'The assets a team can sell',
            'Price per thousand, and a proposal that works',
          ],
        },
      },
      { say: 'A bank wants new checking accounts. A drink company wants more people to pick its can off a shelf. The logo is only a way to get there.' },
      {
        say: 'Sponsorship is a trade: the sponsor pays a rights fee, and the team gives it the right to be linked to the team. These are the assets on the shelf.',
        board: {
          title: 'What a team can sell',
          lines: [
            'Naming rights: the arena, a section, a game',
            'Signage: LED boards, field-side and concourse',
            'Category exclusivity: the only bank in the building',
            'Hospitality: suites, tickets, player access',
            'Digital: social posts, email, the website',
          ],
        },
      },
      { say: 'Sponsors prize exclusivity. If a rival’s logo sits next to yours, much of the value is gone. A “category” is a kind of business, like banks.' },
      { say: 'The rights fee only buys the right. A sponsor then spends more of its own money to use it, such as a contest or a display. That is called activation.' },
      {
        check: {
          ask: 'One pizza chain buys a wall logo and does nothing else. A rival runs a “free slice if we win” deal all season. Which likely gains more?',
          replies: ['The wall logo, because it is permanent', 'The promotion, because it gives fans a reason to act and a way to count results', 'Neither; sponsorships never help', 'They gain equally; a logo is a logo'],
          right: 1,
          why: 'Activation turns attention into action: fans redeem, visit and buy. A logo alone may be seen but gives no way to measure whether anyone changed what they do.',
        },
      },
      { say: 'Teams also sell by tiers: a title sponsor pays the most and gets the most, then smaller partners take a category or a single night.' },
      {
        say: 'A proposal has to be built around the brand’s goal. Here is the shape of a good one.',
        board: {
          title: 'A sponsorship proposal',
          lines: [
            '1. The brand’s goal, in its own words',
            '2. The audience: who your fans are, with numbers',
            '3. The benefits, each with a number you can check',
            '4. The price and the length of the deal',
            '5. How you will report results',
          ],
        },
      },
      { say: 'I have read a lot of proposals. The ones that fail are never short on pictures. They are short on the sponsor’s own goal.' },
      { say: 'Number three is where proposals fail. “Great exposure” can’t be checked. “400,000 digital impressions and 5,000 coupon redemptions” can.' },
      { say: 'Is that a fair price? You can’t tell from the number alone. A sponsor needs a way to compare your deal with a billboard or a radio spot.' },
      {
        say: 'One standard measure compares media. CPM is the cost per thousand impressions, where an impression is one time one person sees the message.',
        board: {
          title: 'CPM: cost per thousand impressions',
          lines: [
            'CPM = cost ÷ impressions × 1,000',
            'Example (made-up): $30,000 for 1,500,000 impressions',
            '30,000 ÷ 1,500,000 = 0.02 dollars each',
            '0.02 × 1,000 = $20 CPM',
            'Lower is cheaper reach; compare it with other media',
          ],
        },
      },
      {
        solve: {
          title: 'The sponsor’s price per thousand',
          prompt: 'A bank pays $60,000 for a season. Its benefits (made-up numbers) add up to 2,400,000 impressions across the stadium, broadcasts and social posts. What is the CPM in dollars?',
          answer: 25,
          unit: 'dollars',
          accept: ['$25', '25.00'],
          hints: ['CPM = cost ÷ impressions × 1,000.', '60,000 ÷ 2,400,000 = 0.025 dollars per impression. Multiply by 1,000.'],
          solution: 'CPM = 60,000 ÷ 2,400,000 × 1,000 = 0.025 × 1,000 = $25. The sponsor pays about $25 for every thousand impressions.',
          after: 'Now the bank can compare that with a billboard or a social ad. A price you can compare is a price you can sell.',
        },
      },
      {
        check: {
          ask: 'A sponsor’s CPM with your team is $25. A billboard offers $12. Is your deal automatically a bad one?',
          replies: ['Yes; the lower number always wins', 'No; your deal may reach the right fans and drive action a billboard can’t', 'Yes; CPM is the only measure', 'No; CPM does not matter at all'],
          right: 1,
          why: 'CPM compares reach per dollar, not value. A smaller, focused audience that acts on an offer can be worth more than cheap impressions nobody acts on.',
        },
      },
      {
        lab: {
          title: 'Build the proposal on the board',
          at: 1,
          intro: 'Come over to the planning board. Priscilla’s draft is pinned up, and I’ve crossed out the weak lines. Help her mend them.',
          steps: [
            {
              do: 'Read the brand’s goal',
              see: 'The client is a regional credit union. Its goal, in its own words: “Sign up 800 new members under 30 this year.” Nothing about logos.',
            },
            {
              do: 'Pick the lead benefit',
              ask: 'Which benefit best fits a goal of signing up young members?',
              replies: ['A bigger logo on the scoreboard', 'A student-night offer: show a student ID, open an account at a booth and get a free ticket', 'A suite for the credit union’s board'],
              right: 1,
              why: 'It reaches the right group, gives them a reason to act and produces a number: accounts opened. The other two suit different goals, not this one.',
            },
            {
              do: 'Add a number to the promise',
              ask: 'Which version of the promise should go in the proposal?',
              replies: ['“Strong visibility with young fans”', '“Four student nights, 1,500 students expected, a target of 300 new accounts”', '“A great partnership”'],
              right: 1,
              why: 'It names the event count, the audience and a target a sponsor can check afterward. Vague words give nobody anything to hold you to.',
            },
            {
              do: 'Set the report',
              see: 'Priscilla pins the last line: “A report within 30 days of the last game: attendance at each night, accounts opened, and social reach, each with the number.”',
            },
          ],
          record: 'In your own words: what is the difference between what a sponsor pays for and what it wants?',
          after: 'That is the pitch. A sponsor who gets a clear report renews. One who gets a hope does not.',
        },
      },
      {
        code: {
          title: 'Write the benefit',
          kind: 'write',
          prompt: 'The sponsor is a local car dealership that wants more people to book test drives. Write two to four sentences offering one benefit with a number a sponsor could check, and say how you will report the result.',
          starter: 'We will give your dealership great exposure all season.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Mentions test drives', uses: 'test[- ]drive', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says how results are reported', uses: 'report|track|count|measure', flags: 'i' },
            { name: 'No empty “great exposure”', lacks: 'great exposure', flags: 'i' },
          ],
          hints: [
            'Name one benefit, like a weekend display or a raffle that needs a test-drive voucher.',
            'Put a number in it: how many fans, how many vouchers, how many weekends.',
            'End by saying how you will count: a coupon code, a voucher count, a sign-up sheet.',
          ],
          solution: 'We will host a dealership display at six home games, where fans can book a test drive and enter a prize draw. About 4,000 fans attend each game. We will track every sign-up with a voucher code and send you a report with the number of test drives booked after each game.',
          review: 'Look for one concrete benefit, a number, an honest way to count results and a sponsor-focused goal (test drives), with no empty claim of exposure.',
          after: 'That is a promise a dealer can hold you to. Which is why they will sign it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a brand you see at a game or on a jersey. What do you think it wants, and how could it prove the deal worked?',
          example: 'A phone company on the jersey wants new customers. It could count sign-ups with a game-night code.',
        },
      },
      { say: 'Next time: the digital side, and the question every sponsor and boss asks: did it work?' },
    ],
    recap: [
      'A sponsor buys results: naming rights, signage, exclusivity, hospitality and digital are the assets, and activation turns them into action.',
      'CPM = cost ÷ impressions × 1,000 lets a sponsor compare your price with other media.',
      'A proposal starts with the brand’s goal and gives every benefit a number a sponsor can check, plus a promised report.',
    ],
    words: [
      { term: 'rights fee', means: 'the money a sponsor pays for the right to link to a team' },
      { term: 'naming rights', means: 'the right to put a brand’s name on a venue or event' },
      { term: 'category exclusivity', means: 'the promise that no rival in the sponsor’s business gets a deal' },
      { term: 'activation', means: 'what a sponsor does with its rights to reach fans and drive action' },
      { term: 'impression', means: 'one time one person sees the message' },
      { term: 'CPM', means: 'cost per thousand impressions' },
    ],
    homework: {
      deed: 'Write a one-page pitch to a real local business',
      how: 'Pick a local business and a team, club or school event. Write one page: the business’s goal, your audience, two benefits each with a number, and how you would report results. You do not have to send it. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sm201-4',
    title: 'Digital, social and measuring results',
    minutes: 12,
    goals: [
      'Tell owned, earned and paid media apart and name a use for each',
      'Choose a measure that fits a campaign’s goal, not just a big number',
      'Work out a campaign’s return after taking out sales that would have happened anyway',
    ],
    steps: [
      {
        say: 'Last lesson of SM 201. Everything we have built, the tickets, the promotions, the sponsors, now has to answer one question: did it work?',
        board: {
          title: 'SM 201 · Lesson 4: Digital and Measuring',
          lines: [
            'Owned, earned and paid media',
            'Measures that match the goal',
            'Return on a campaign, honestly counted',
          ],
        },
      },
      {
        say: 'Start with where your message lives. Marketers sort channels into three kinds.',
        board: {
          title: 'Three kinds of media',
          lines: [
            'Owned: your email list, website, app, social pages',
            'Earned: fans and press talk about you for free',
            'Paid: ads you buy, from search to social',
            'Owned is cheapest and most reliable',
            'Own your list: platforms change their rules',
          ],
        },
      },
      { say: 'The email list is the quiet hero. It reaches fans directly for almost nothing a message. A social platform can change who sees your post overnight.' },
      { say: 'Earned media is the hard one. You can’t buy it, but you can make moments worth sharing: a great dunk, a kid’s sign, a surprise on the big screen.' },
      {
        check: {
          ask: 'A team posts a funny video on its own account and a fan shares it with 5,000 friends. Which kind of media is the fan’s share?',
          replies: ['Owned', 'Earned', 'Paid', 'Exclusive'],
          right: 1,
          why: 'The team did not pay for the fan’s share and does not control it. That is earned. The original post on the team’s own page is owned.',
        },
      },
      { say: 'Paid media works best when it is narrow. A small ad aimed at fans who attended last season will beat a big ad aimed at everyone.' },
      {
        say: 'Now measuring. The easiest numbers to find are not always the ones that matter. Choose the measure that matches the goal.',
        board: {
          title: 'Reach, engagement, conversion',
          lines: [
            'Reach: how many people saw it',
            'Engagement: likes, shares, replies, clicks',
            'Conversion: they bought a ticket or signed up',
            'Goal “awareness”? Reach. Goal “sell seats”? Conversion',
            'Big reach with no conversion sells no seats',
          ],
        },
      },
      { say: 'I once saw a team celebrate a post with 80,000 views. The game it advertised was half empty. Views feel good. Sales pay the bills.' },
      { say: 'Followers and likes are easy to count, so teams brag about them. They are called vanity metrics when they do not lead to anything you can spend.' },
      {
        say: 'To link a sale to a campaign, give each campaign its own trail: a promo code, a special web link, or a unique phone number.',
        board: {
          title: 'Attribution: which campaign sold it?',
          lines: [
            'Promo code “STAR10”: every use is counted',
            'A web link with a tag shows which email or ad brought them',
            'Ask at the gate or the box office: “How did you hear?”',
            'No trail means you are guessing',
          ],
        },
      },
      {
        lab: {
          title: 'Test the campaign against a baseline',
          at: 0,
          intro: 'Come to the demonstration table. Two cards sit here: a campaign that “worked”, and one thing that should make you doubt it.',
          steps: [
            {
              do: 'Read the first card',
              see: 'A ticket email with promo code STAR10 went to 20,000 fans. 400 tickets were sold with the code. The team calls it a win.',
            },
            {
              do: 'Read the second card',
              see: 'From the same list, the team picked 2,000 other fans at random and sent them no email. Of those, 20 bought tickets that week anyway. Baseline: 1 in 100.',
            },
            {
              do: 'Estimate the baseline',
              ask: 'If 1 in 100 buy anyway, about how many of the 20,000 emailed fans would have bought without the email?',
              replies: ['About 20', 'About 200', 'About 400'],
              right: 1,
              why: '1 in 100 of 20,000 is 200. So about half of the 400 code sales would likely have happened anyway. Only the rest belong to the email.',
            },
            {
              do: 'Count the extra sales',
              ask: 'So how many extra tickets did the email actually cause?',
              replies: ['About 200', 'About 400', 'About 600'],
              right: 0,
              why: '400 sold with the code minus 200 expected anyway leaves 200. The campaign worked, only half as well as the code count made it look.',
            },
          ],
          record: 'In your own words: why is the count of promo-code sales not the same as the sales the campaign caused?',
          after: 'The idea that holds back a group is called a control. It is how you check a result honestly.',
        },
      },
      {
        say: 'Once the extra sales are counted honestly, return on investment is a simple fraction. Gain minus cost, divided by cost.',
        board: {
          title: 'ROI: return on investment',
          lines: [
            'ROI = (gain − cost) ÷ cost × 100',
            'Example (made-up): cost $2,000, extra sales $7,000',
            '(7,000 − 2,000) ÷ 2,000 = 2.5',
            '2.5 × 100 = 250% ROI',
            'Gain: extra money (profit if known), not what you had',
          ],
        },
      },
      {
        solve: {
          title: 'The email campaign’s true return',
          prompt: 'A campaign costs $2,000. Tickets sold with its code: 400 at $25 each, but 100 of those buyers would have bought anyway. Using only the extra sales as the gain, what is the ROI in percent?',
          answer: 275,
          unit: 'percent',
          accept: ['275%', '2.75'],
          hints: ['Extra sales = 400 − 100. Multiply by the $25 price to get the gain.', '(7,500 − 2,000) ÷ 2,000 = 2.75. Multiply by 100 for a percent.'],
          solution: 'Extra tickets = 400 − 100 = 300. Gain = 300 × $25 = $7,500. ROI = (7,500 − 2,000) ÷ 2,000 × 100 = 275 percent.',
          after: 'A 275 percent return is a strong campaign, and now you can say so without fooling yourself.',
        },
      },
      {
        check: {
          ask: 'A team’s post gets 50,000 views but sells no tickets. Its goal was selling seats. How should the staff judge it?',
          replies: ['A success: 50,000 is a big number', 'Weak for that goal: reach is not conversion, so test a clearer offer', 'A success because views are free', 'Unknowable; social media cannot be measured'],
          right: 1,
          why: 'The goal was seats, and none were sold. Reach shows people saw it, not that it moved them. A better offer, a link or a code, would let you measure the next try.',
        },
      },
      { say: 'One last habit: write down the goal and the measure before the campaign starts. Afterward it is too easy to pick the number that looks best.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A boss asks, “Did the campaign work?” Explain how you would give an honest answer.',
          look: ['goal', 'baseline', 'extra', 'cost'],
          model: 'I would start from the goal, count only the extra sales the campaign caused (compared with a baseline or a held-back group), divide the net gain by the cost for the ROI, and report what I could not measure.',
        },
      },
      { say: 'That is SM 201: find a fan, price a night, sell a sponsor, prove it worked. Nobody does all four well on day one. By year five, you will.' },
    ],
    recap: [
      'Owned media (email, website) is cheap and reliable, earned media is shared for free, and paid media is bought. Own your list.',
      'Pick the measure that fits the goal: reach for awareness, conversion for sales. Likes and views alone can be vanity metrics.',
      'ROI = (gain − cost) ÷ cost × 100, counting only extra sales. A held-back group or baseline tells you what would have happened anyway.',
    ],
    words: [
      { term: 'owned media', means: 'channels you control, like an email list, website or app' },
      { term: 'earned media', means: 'attention from fans and press that you did not pay for' },
      { term: 'paid media', means: 'advertising you buy' },
      { term: 'conversion', means: 'a person taking the action you wanted, like buying a ticket' },
      { term: 'attribution', means: 'tracing a sale back to the campaign that caused it' },
      { term: 'baseline', means: 'what would have happened without the campaign' },
      { term: 'ROI', means: 'return on investment: (gain − cost) ÷ cost, as a percent' },
    ],
    homework: {
      deed: 'Plan the measurement for a pretend campaign on one page',
      how: 'Pick a pretend promotion for a team, club or business near you. On one page write: the goal, the one measure that fits it, how you will trace sales (a code or link), how you would find the baseline, and the ROI formula with made-up numbers. 20 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sm201-5',
    title: 'Segment and score a ticket list',
    minutes: 12,
    goals: [
      'Score a holder’s seat use and place the holder in a segment',
      'Give each segment its own action instead of one message for all',
      'Avoid the common mistakes of segmenting a ticket list',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. In Unit 1 you learned the ladder and the renewal rate. Now we use them on a real ticket list, row by row.',
        board: {
          title: 'SM 201 · Lesson 5: Score a Ticket List',
          lines: [
            'Read the columns that matter',
            'Score seat use and sort into segments',
            'Give each segment its own action',
          ],
        },
      },
      { say: 'Every ticketing system can export a spreadsheet of buyers. It is the most valuable file in the office, and most teams barely read it.' },
      {
        say: 'Here is a made-up slice of one. Three columns tell you almost everything: what a fan bought, how they used it, and how recently.',
        board: {
          title: 'A ticket list (made-up)',
          lines: [
            'Alicia · 20-game plan · scanned 6 · bought 2 yrs ago',
            'Marcus · 40-game plan · scanned 31 · bought 6 yrs ago',
            'Dana · 2 singles · scanned 2 · bought last May',
            'Omar · 12-game plan · scanned 3 · bought last year',
          ],
        },
      },
      { say: 'Scans are the honest column. Payment says what a fan hoped to do. A scan at the gate says what the fan actually did.' },
      { say: 'Recency matters too. A fan who last bought three years ago needs a different message from one who renewed last month.' },
      {
        say: 'So score seat use. Divide the games a fan scanned into by the games they bought. Then sort by a rule you write down before you look.',
        board: {
          title: 'Seat use and three segments (made-up rule)',
          lines: [
            'Seat use = games scanned ÷ games bought × 100',
            'Core: 70% or more. Thank them, protect them',
            'Steady: 40% to 69%. Offer reasons to come more',
            'At risk: under 40%. Reach out before the deadline',
          ],
        },
      },
      { say: 'Try it. Marcus scanned 31 of 40 games. That is 77.5 percent, so Marcus is Core. Alicia scanned 6 of 20, which is 30 percent. She is at risk.' },
      { say: 'Notice what the rule does. It turns a feeling about a fan into a number that two people can check, and argue about, and agree on.' },
      {
        check: {
          ask: 'A holder bought a 10-game plan and scanned in at 5 games. Using the rule on the board, which segment?',
          replies: ['Core', 'Steady', 'At risk', 'Lapsed'],
          right: 1,
          why: '5 ÷ 10 = 50 percent, which falls between 40 and 69. That makes this holder Steady: worth a nudge and a reason to come more often.',
        },
      },
      {
        solve: {
          title: 'Score a holder',
          prompt: 'Omar bought a 12-game plan (made-up numbers) and scanned in at 3 games. What is his seat use, as a percent?',
          answer: 25,
          unit: 'percent',
          accept: ['25%', '0.25'],
          hints: ['Divide the games scanned by the games bought.', '3 ÷ 12 is a decimal. Multiply by 100 to make it a percent.'],
          solution: 'Seat use = games scanned ÷ games bought × 100 = 3 ÷ 12 × 100 = 25 percent. Under 40 percent puts Omar in the at-risk segment.',
          after: 'Twenty-five percent. Omar paid, but three quarters of his seats sat empty. Call him.',
        },
      },
      {
        say: 'Now the mistakes. These are the ones I made myself, in my first few years, and I watched interns make them again.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Too many segments: five you can act on beat fifteen',
            'Judging by what a fan paid, not how the fan used it',
            'Reading a trend into a tiny group of ten fans',
            'Writing the rule after seeing who lands where',
            'Using fan data in ways fans would not expect',
          ],
        },
      },
      { say: 'On that last one: use the list for offers a fan would expect from a team, keep it secure, and never sell or hand it to a stranger.' },
      { say: 'Keep the rule simple enough to say in one breath. If it takes a paragraph to explain, nobody will trust it or use it next season.' },
      {
        check: {
          ask: 'A new hire builds fifteen fan segments from a list of 600 buyers. What is the biggest problem?',
          replies: ['Fifteen is too few to be useful', 'Some groups will hold a handful of fans, and nobody can act on fifteen plans', 'Segments should be built after the season ends', 'Spreadsheets cannot hold segments'],
          right: 1,
          why: 'A segment is only worth having if it is big enough to matter and you can act on it. Three to five groups, each with its own action, is usually plenty.',
        },
      },
      {
        say: 'A segment with no action is just a label. Write the action beside every group, so the list becomes a plan for the week.',
        board: {
          title: 'Segment → action',
          lines: [
            'Core: a thank-you note and first pick of next year’s seats',
            'Steady: a perk for using more games, like a food voucher',
            'At risk: a call from a person before the deadline',
            'Ask a question first. Offer the fix second',
          ],
        },
      },
      {
        solve: {
          title: 'Who brings the money?',
          prompt: 'Of the buyers (made-up numbers), 150 are Core and spend $900 each; 270 are Steady and spend $240 each. What percent of their combined spending comes from Core?',
          answer: 67.6,
          tolerance: 0.1,
          unit: 'percent',
          hints: ['Core spending is 150 × 900. Steady spending is 270 × 240.', 'Core is 135,000 and Steady is 64,800. Divide Core by the total of 199,800.'],
          solution: 'Core: 150 × $900 = $135,000. Steady: 270 × $240 = $64,800. Total = $199,800. Core share = 135,000 ÷ 199,800 × 100 = about 67.6 percent.',
          after: '150 people bring two thirds of the money. That is who you protect first.',
        },
      },
      {
        code: {
          title: 'The at-risk message',
          kind: 'write',
          prompt: 'Write two to four sentences to a holder who scanned in at only 6 of 20 games. Ask what got in the way and offer help. Do not pressure them.',
          starter: 'Last chance! Renew now or lose your seats for good.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Mentions the games or seats', uses: 'game|seat', flags: 'i' },
            { name: 'Offers help or a choice', uses: 'swap|exchange|flexible|option|help|different|smaller', flags: 'i' },
            { name: 'No pressure words', lacks: 'last chance|act now|lose your|or else', flags: 'i' },
          ],
          hints: [
            'Open with a question about what got in the way, such as work travel or the seat location.',
            'Name one thing you can do: swap games, move the seats or offer a smaller plan.',
            'Leave the choice to the fan. A message with a deadline threat reads as a bill.',
          ],
          solution: 'Hi Alicia, I noticed your seats sat empty for some games this year. What got in the way: work, the schedule, or the seats themselves? If it helps, we can swap games, move your seats or move you to a smaller plan. I would love to find an option that fits your life.',
          review: 'Look for a real question, a concrete offer of help, a warm tone with no pressure or threat, and a message short enough to read on a phone.',
          after: 'That message gets a reply. The threat in the starter gets a cancelled plan.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which segment would you most like to be in for a team you follow, and what one perk would keep you there?',
          example: 'Steady. A food voucher when I use eight games in a row would get me to come more.',
        },
      },
      { say: 'Next time: prices for the whole schedule, and how to tell whether a promotion earned its keep.' },
    ],
    recap: [
      'Seat use = games scanned ÷ games bought × 100. Scans show what a fan did, not just what they paid.',
      'Write the segment rule first, keep to three to five groups, and attach one action to every group.',
      'A small Core group often brings most of the money, so protect it first. Ask an at-risk fan a question before offering a fix.',
    ],
    words: [
      { term: 'seat use', means: 'the share of purchased games a fan actually attended' },
      { term: 'scan', means: 'the record made when a ticket is read at the gate' },
      { term: 'core fan', means: 'a fan who uses most of what they bought' },
      { term: 'at risk', means: 'a buyer who is unlikely to renew, judged by low seat use' },
      { term: 'retention call', means: 'a call to a fan before a renewal date to learn what is in the way' },
    ],
    homework: {
      deed: 'Score ten real or made-up fans and write the action for each segment',
      how: '1. Open a spreadsheet or a sheet of paper. Make ten rows of made-up fans for a team, club or program near you (invent the people; never use anyone’s real data): name, games bought, games attended.\n2. Work out each seat use and write a segment beside it using the rule from class.\n3. Write one action for each segment.\n4. Save the sheet or take a photo of it. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sm201-6',
    title: 'Price a schedule and break even on a promotion',
    minutes: 12,
    goals: [
      'Work out revenue for a game and compare two prices',
      'Find the break-even number of extra fans for a promotion',
      'Spot the mistakes that make a promotion look better than it was',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned why games are priced differently. Today you do the arithmetic you will do in a real meeting with a real boss.',
        board: {
          title: 'SM 201 · Lesson 6: Price and Break Even',
          lines: [
            'Revenue for a game, and a price test',
            'Break-even fans for a promotion',
            'The mistakes that flatter a promotion',
          ],
        },
      },
      {
        say: 'Start by tiering the schedule. Not every night earns the same price, so you give each type of game its own.',
        board: {
          title: 'Tier the schedule (made-up)',
          lines: [
            'Marquee: 6 games, rivals and fireworks, $35',
            'Standard: 24 games, weeknights and weekends, $25',
            'Value: 10 games, early-season weeknights, $15',
            'Fill the value games with offers, not discounts for all',
          ],
        },
      },
      { say: 'To test a price, you need one formula. Revenue for a game is seats, times the share of seats sold, times the price.' },
      {
        say: 'Look at a worked case. The share of seats sold is called sell-through. Use it, and the whole price question turns into multiplication.',
        board: {
          title: 'Revenue for one game',
          lines: [
            'Revenue = seats × sell-through × price',
            'Example (made-up): 10,000 seats, 70% sold, $25',
            '10,000 × 0.70 × 25 = 7,000 × 25 = $175,000',
          ],
        },
      },
      {
        solve: {
          title: 'Test a lower price',
          prompt: 'A venue has 12,000 seats (made-up numbers). At $25 it sells 70 percent. Staff think $22 would sell 80 percent. How many dollars more does the $22 price bring?',
          answer: 1200,
          unit: 'dollars',
          accept: ['$1,200', '1200.00'],
          hints: ['Work out each price’s revenue: seats × sell-through × price.', '12,000 × 0.70 × 25 is 210,000. 12,000 × 0.80 × 22 is 211,200.'],
          solution: 'At $25: 12,000 × 0.70 × 25 = $210,000. At $22: 12,000 × 0.80 × 22 = $211,200. The lower price brings $1,200 more.',
          after: 'Only $1,200, for 1,200 more fans in the building. Those fans also buy food. But think about the people who paid $25.',
        },
      },
      {
        check: {
          ask: 'After season holders paid $25 a game, the team cuts single-game prices to $22. What protects the holders’ trust?',
          replies: ['Say nothing about it', 'Tell holders first and give them a credit or first pick of extra games', 'Raise holder prices to match', 'Cancel the holder plan'],
          right: 1,
          why: 'Holders who find out they paid more than a walk-up fan feel cheated. Telling them first and giving a credit keeps your best customers.',
        },
      },
      {
        say: 'Now promotions. We covered the idea in Unit 1. Here is the question your boss will ask: how many extra fans must come to pay for it?',
        board: {
          title: 'Promotion break-even',
          lines: [
            'Break-even fans = cost ÷ net gain per extra fan',
            'Net gain = ticket price + profit on food, not sales',
            'Example (made-up): $7,500 ÷ $24 = 312.5',
            'Round up: 313 extra fans to break even',
          ],
        },
      },
      { say: 'Use profit, not sales, for the food. A $10 concession sale might leave you only $4 after the cost of the food and the staff.' },
      { say: 'Unsure of the food profit? Ask the concessions manager. A guessed number inside a break-even sum is just a guessed answer.' },
      {
        solve: {
          title: 'Giveaway break-even',
          prompt: 'A giveaway night (made-up numbers): 3,000 items at $2.50 each, plus $1,500 for promotion. Each extra fan brings a net gain of $20. How many extra fans are needed to break even?',
          answer: 450,
          unit: 'fans',
          hints: ['Total cost is the items plus the promotion.', '3,000 × 2.50 = 7,500; add 1,500 for $9,000. Divide by 20.'],
          solution: 'Items: 3,000 × $2.50 = $7,500. Add promotion: $9,000 total. Break-even = 9,000 ÷ 20 = 450 extra fans.',
          after: 'Four hundred fifty extra people. Now the harder question: will they actually come?',
        },
      },
      { say: 'Check against last year. If a similar night drew only 300 more fans than a normal one, your 450 is a hope, not a plan.' },
      { say: 'Your boss will not mind a no. A promotion you stopped before it lost money is a win, and you can say so in the meeting.' },
      {
        check: {
          ask: 'Break-even is 450 extra fans. A similar giveaway last year drew 300 more than a normal night. What is the fair conclusion?',
          replies: ['It will surely make money', 'It will likely lose money at this cost unless a sponsor pays part of it', 'Last year does not matter', 'Fans will come in greater numbers every year'],
          right: 1,
          why: 'Last year is your best evidence. At 300 against 450 needed, it likely loses money. Cut the cost, find a sponsor to cover the giveaway, or change the offer.',
        },
      },
      {
        say: 'Here are the mistakes that make a promotion look better than it was. Learn to catch them in your own work first.',
        board: {
          title: 'Mistakes that flatter a promotion',
          lines: [
            'Counting every fan, not only the extra ones',
            'Leaving out setup, staff and giveaway costs',
            'Discounting for everyone, including fans who would pay full',
            'Promoting a game that already sells out',
          ],
        },
      },
      { say: 'That last one hurts. If a game sells out anyway, a promotion adds cost and no new fans. Check the sales pace before you spend a dollar.' },
      { say: 'So the first line of any promotion plan is not the cost. It is the sales pace for that game, and how many seats are still open.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A coworker says the giveaway night “brought 4,000 fans, so it was a success.” Explain what is missing from that claim.',
          look: ['extra', 'would have come', 'cost', 'profit'],
          model: 'Fans who would have come anyway do not count. I would find the extra fans over a normal night, multiply by the net gain per fan, and compare that with the full cost of the giveaway.',
        },
      },
      { say: 'Next time: what a sponsor pays, and how to put a fair price on a sponsorship package.' },
    ],
    recap: [
      'Revenue = seats × sell-through × price. Test two prices by working both through and comparing, then think about who the change affects.',
      'Break-even fans = cost ÷ net gain per extra fan, where net gain uses profit on food, not sales.',
      'A promotion looks better than it was when it counts every fan, leaves out costs, discounts for everyone or runs on a game that sells out anyway.',
    ],
    words: [
      { term: 'sell-through', means: 'the share of available seats that are sold' },
      { term: 'tier', means: 'a group of games priced alike' },
      { term: 'break-even', means: 'the point where what a promotion earns equals what it cost' },
      { term: 'net gain', means: 'the profit a fan brings, after costs' },
      { term: 'concession', means: 'the food and drink sold at a venue' },
    ],
    homework: {
      deed: 'Price a pretend three-tier schedule and break even on one promotion',
      how: '1. Pick a team or club near you. Look up how many games it plays at home and what the cheapest ticket costs.\n2. On paper or in a sheet, invent three tiers of games with a price for each.\n3. Pick one promotion and work out its break-even fans, showing the formula.\n4. Write one sentence on whether you believe that many extra fans would come, and why. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sm201-7',
    title: 'Value and price a sponsorship package',
    minutes: 12,
    goals: [
      'Count impressions honestly and tell them apart from people reached',
      'Work out a package’s CPM and compare it with a sponsor’s alternatives',
      'Prorate a make-good when a benefit falls short',
    ],
    steps: [
      {
        say: 'A sponsor’s marketing manager will ask you, “What is it worth?” In Unit 1 you met CPM. Today you build a price you can defend.',
        board: {
          title: 'SM 201 · Lesson 7: Value and Price a Package',
          lines: [
            'Count impressions without fooling yourself',
            'Price a package and compare it',
            'Make-goods when something falls short',
          ],
        },
      },
      {
        say: 'First, impressions are not people. This is the most common honest mistake in sponsorship.',
        board: {
          title: 'Impressions are not people (made-up)',
          lines: [
            'Attendance: 3,000 a game, 40 home games',
            'A gate sign: 3,000 × 40 = 120,000 impressions',
            'But maybe only 6,000 different fans came',
            'Impressions count sightings. Reach counts people',
          ],
        },
      },
      { say: 'A holder who sees the sign at all 40 games is one person with 40 impressions. A sponsor needs to know which number you are quoting.' },
      { say: 'Sponsors new to sport often ask for “views.” Gently ask which they mean, because the honest answer changes the price.' },
      {
        say: 'Digital adds more, but count it carefully. For email, a rough count of impressions is opens: sends times list size times open rate.',
        board: {
          title: 'Email impressions (made-up)',
          lines: [
            '5 sends × 20,000 on the list × 30% open = 30,000',
            'Opens are rough: some apps open mail automatically',
            'So call it an estimate when you quote it',
          ],
        },
      },
      {
        solve: {
          title: 'Price per thousand',
          prompt: 'A package (made-up numbers) includes a gate sign seen 120,000 times and email opens of 30,000. The team asks $3,750. What is the CPM?',
          answer: 25,
          unit: 'dollars',
          accept: ['$25'],
          hints: ['Add the impressions: 120,000 plus 30,000.', 'CPM = price ÷ impressions × 1,000. That is 3,750 ÷ 150,000 × 1,000.'],
          solution: 'Total impressions = 120,000 + 30,000 = 150,000. CPM = 3,750 ÷ 150,000 × 1,000 = $25.',
          after: 'Twenty-five dollars per thousand. Now think about what that is compared with.',
        },
      },
      { say: 'A sponsor will compare your CPM with what it already pays for ads. Ask what it pays, instead of guessing, and do not argue with the number.' },
      { say: 'Never run down a sponsor’s other media. Its ad buyer is a colleague, and you want everyone in that building on your side.' },
      {
        check: {
          ask: 'A sponsor says its social ads cost $18 per thousand, and your package is $25. What is the smartest answer?',
          replies: ['Cut the price to $18 right away', 'Offer what ads cannot: meeting fans, a coupon redeemed at the game, sampling', 'Say social ads do not work', 'Quote a bigger impression count'],
          right: 1,
          why: 'Do not win on the cheapest thousand views. A sponsor pays more for things ads cannot do, like handing a product to a fan or counting a coupon used at the gate.',
        },
      },
      {
        say: 'Some benefits have no impressions at all. Hospitality, like game tickets for a sponsor’s guests, is valued by what the seats would cost.',
        board: {
          title: 'Value in kind (made-up)',
          lines: [
            '8 seats × 10 games × $40 face value = $3,200',
            'Call it value, never cost: the seats cost you little',
            'Count only seats you could otherwise sell',
            'A sponsor can tell when value is inflated',
          ],
        },
      },
      {
        solve: {
          title: 'A make-good',
          prompt: 'A sponsor pays $50,000 for a video-board message at all 40 home games, shared evenly across games. The board was down at 4 games. What is the value of those missed games?',
          answer: 5000,
          unit: 'dollars',
          accept: ['$5,000', '5000.00'],
          hints: ['Divide the fee by the 40 games to get the value of one game.', '$50,000 ÷ 40 is $1,250 a game. Multiply by the 4 missed.'],
          solution: 'One game = $50,000 ÷ 40 = $1,250. Four missed games = 4 × $1,250 = $5,000 of benefit to make good.',
          after: 'Five thousand dollars of value. You offer it in extra benefits, before the sponsor has to ask.',
        },
      },
      { say: 'A make-good is a promise to deliver extra benefits for what fell short. Agree on how in the contract, and offer one the moment you spot a miss.' },
      { say: 'Keep a simple log of what you promised and what you did, game by game. It turns a make-good into a quick sum, not an argument.' },
      {
        say: 'Last, the mistakes. Each one costs a team a renewal.',
        board: {
          title: 'Mistakes in pricing a package',
          lines: [
            'Quoting impressions as if they were people',
            'Selling exclusivity that another contract already holds',
            'A benefit with no date, quantity or report',
            'Valuing hospitality at face value for seats that go unsold',
            'Pricing without asking what the sponsor’s goal is',
          ],
        },
      },
      {
        check: {
          ask: 'A team has sold “official bank” to Bank A. Credit Union B asks for “official financial partner.” What should the team do first?',
          replies: ['Say yes, since the names differ', 'Read Bank A’s contract for what exclusivity it holds before answering', 'Tell Bank A nothing and sign quietly', 'Offer both the same title'],
          right: 1,
          why: 'Exclusivity is a promise already sold. Check the contract’s category language first. A conflict can cost you the sponsor you already have.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the sentence you would say when a sponsor tells you your price is too high.',
          example: 'Let’s look at what you want to get from this. If it is customers, I can show you a coupon count you will not get from ads.',
        },
      },
      { say: 'Next time: measuring results honestly, which is how you keep every sponsor you win.' },
    ],
    recap: [
      'Impressions count sightings, not people. Say which one you are quoting, and call email opens an estimate.',
      'CPM = price ÷ impressions × 1,000. When a sponsor’s ads cost less per thousand, sell what ads cannot do.',
      'A make-good prorates the fee by what fell short. Check exclusivity before you promise it, and give every benefit a date, a number and a report.',
    ],
    words: [
      { term: 'reach', means: 'the number of different people who saw a message' },
      { term: 'value in kind', means: 'benefits given as goods or services, such as tickets, valued at a fair price' },
      { term: 'make-good', means: 'extra benefits offered when a promised benefit fell short' },
      { term: 'proration', means: 'splitting a fee evenly across the games or days it covers' },
      { term: 'face value', means: 'the printed price of a ticket' },
    ],
    homework: {
      deed: 'Count impressions and work out the CPM for a real local sponsorship',
      how: '1. Look at a local team, school or club and find one place a business appears: a banner, a program ad, a social post.\n2. Estimate the impressions honestly: how many people see it, how many times. Write down what you assumed.\n3. Pick a made-up price and work out the CPM.\n4. Write one sentence saying whether you would pay it as the sponsor. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sm201-8',
    title: 'Measure honestly: baselines, ROI and vanity numbers',
    minutes: 12,
    goals: [
      'Set up a held-back group and work out the extra sales a campaign caused',
      'Turn the extra sales into an ROI, with the cost counted',
      'Catch the numbers that fool a team into thinking a campaign worked',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the ROI formula. Now you run the whole comparison, with real-sized numbers, the way a team does when the boss wants proof.',
        board: {
          title: 'SM 201 · Lesson 8: Measure Honestly',
          lines: [
            'A held-back group tells you what would have happened',
            'From extra buyers to ROI',
            'The numbers that fool you',
          ],
        },
      },
      {
        say: 'Here is the cleanest test in marketing. Before you send a campaign, set aside a small group chosen by chance, and send them nothing.',
        board: {
          title: 'A held-back group test (made-up)',
          lines: [
            'Sent the email: 10,000 fans, 450 bought = 4.5%',
            'Held back: 2,000 fans, 50 bought = 2.5%',
            'Lift: 4.5 − 2.5 = 2.0 percentage points',
            'Extra buyers: 10,000 × 0.02 = 200',
          ],
        },
      },
      { say: 'The 2.5 percent is your baseline. Those fans bought without the email, so you cannot credit the email for them.' },
      {
        say: 'Before you send anything, write the plan down. One page keeps everyone honest, and that includes you.',
        board: {
          title: 'Write the plan first',
          lines: [
            'The goal, in one sentence',
            'The one measure that fits it',
            'The held-back group, and how it is chosen',
            'The date you will look, and who looks',
          ],
        },
      },
      { say: 'Notice both groups bought tickets. The email did not make 450 sales. It made the difference between the two groups.' },
      {
        check: {
          ask: 'How should a team choose which fans are held back from an email?',
          replies: ['The 2,000 fans who never open emails', 'A random 2,000 from the whole list', 'The 2,000 biggest spenders', 'Whoever lives farthest away'],
          right: 1,
          why: 'Only chance keeps the two groups alike. If you pick the fans least likely to buy, the email will look better than it was. If you pick the biggest spenders, it will look worse.',
        },
      },
      {
        solve: {
          title: 'Extra buyers',
          prompt: 'An email went to 8,000 fans (made-up numbers). 3.5 percent of them bought. In a held-back group, 2.0 percent bought. How many extra buyers did the email cause?',
          answer: 120,
          unit: 'buyers',
          hints: ['Find the difference between the two rates: 3.5 − 2.0.', 'The lift is 1.5 percent. Take 1.5 percent of 8,000.'],
          solution: 'Lift = 3.5% − 2.0% = 1.5 points. Extra buyers = 8,000 × 0.015 = 120.',
          after: 'A hundred twenty, not the 280 who bought. The other 160 were coming anyway.',
        },
      },
      {
        say: 'Now the money. Multiply the extra buyers by what each pays, take off the cost of the campaign and divide by that cost.',
        board: {
          title: 'From extra buyers to ROI',
          lines: [
            'Gain = extra buyers × what each one pays',
            'Net result = gain − cost',
            'ROI = net result ÷ cost × 100',
            'Example: 4,800 − 1,200 = 3,600; 3,600 ÷ 1,200 = 300%',
          ],
        },
      },
      {
        solve: {
          title: 'ROI of the email',
          prompt: 'The 120 extra buyers each spent $40, and the email cost $1,200 to make and send. What is the ROI, as a percent?',
          answer: 300,
          unit: 'percent',
          accept: ['300%', '3'],
          hints: ['Gain = 120 × 40. Then take off the $1,200 cost.', 'Gain is $4,800. ROI = (4,800 − 1,200) ÷ 1,200 × 100.'],
          solution: 'Gain = 120 × $40 = $4,800. ROI = (4,800 − 1,200) ÷ 1,200 × 100 = 300 percent.',
          after: 'Three hundred percent, and every number in it can be defended.',
        },
      },
      {
        say: 'Now the part that matters most: how teams fool themselves. These traps catch smart people, so write them on your own cheat sheet.',
        board: {
          title: 'Numbers that fool you',
          lines: [
            'Vanity numbers: views and likes with no sale behind them',
            'Tiny groups: 3 buyers against 1 in groups of 20 is noise',
            'Different weeks: a rivalry weekend is not a normal one',
            'Picking the winning measure after you see the results',
            'Two campaigns each claiming the same sale',
          ],
        },
      },
      { say: 'Small groups jump around by luck. A difference of two people in a group of twenty means nothing. A difference across thousands is something to trust.' },
      { say: 'When you can, run a campaign again. A result that shows up twice is a result. One that shows up once may be luck.' },
      {
        check: {
          ask: 'A team ran a promotion during a rivalry weekend, and sales were 40 percent above the previous week. What is wrong with crediting the promotion?',
          replies: ['Nothing; 40 percent is high', 'The rivalry would have raised sales anyway, so compare with a similar game', 'Weekend sales never count', 'The previous week is too recent'],
          right: 1,
          why: 'The comparison week was not alike. Compare with a similar past game, or hold back a group, so the promotion is the only thing that changed.',
        },
      },
      { say: 'Your boss does not need a lecture. Give three things: the number, what you compared it with, and what you could not measure.' },
      { say: 'And write the result down that same week, with the dates. A number nobody can find next year helps no one.' },
      {
        code: {
          title: 'The results note',
          kind: 'write',
          prompt: 'Write three to five sentences to your boss on an email campaign. Say what you compared it with, the extra buyers, the cost and ROI, and one thing you could not measure.',
          starter: 'The email was a huge success and 450 people bought tickets.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Mentions a baseline or held-back group', uses: 'baseline|held[- ]back|holdout|control', flags: 'i' },
            { name: 'Gives the cost', uses: 'cost|\\$\\d', flags: 'i' },
            { name: 'Gives ROI or return', uses: 'ROI|return', flags: 'i' },
            { name: 'Says what could not be measured', uses: 'could not|cannot|can’t|unknown|unclear', flags: 'i' },
            { name: 'No “huge success”', lacks: 'huge success|amazing|incredible', flags: 'i' },
          ],
          hints: [
            'Say how many fans were held back, and how many of them bought without the email.',
            'Give the extra buyers, the cost and the ROI in the same breath, so the boss sees all three.',
            'End with one honest gap, such as fans who bought at the gate with no code.',
          ],
          solution: 'We held back a random 2,000 fans as a baseline and 2.5 percent of them bought without the email. The email lifted sales to 4.5 percent, which means 200 extra buyers. At $30 each that is $6,000, against a cost of $1,500, for an ROI of 300 percent. We could not measure fans who bought at the gate without using the code.',
          review: 'Look for a stated baseline, the extra buyers (not the total), cost and ROI together, and one honest limit on what the numbers show, with no hype.',
          after: 'A boss who gets that note trusts the next one too.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a time you believed a number that was not what it seemed. Which trap on the board was it?',
          example: 'A team boasted about 20,000 views on a video. It never said whether anybody bought a ticket.',
        },
      },
      { say: 'That is Unit 2. Next, Unit 3: how people paid to do this work do it every week, starting with a group sale.' },
    ],
    recap: [
      'A random held-back group gives a baseline. Extra buyers = the sent group’s rate minus the baseline, times the number sent.',
      'ROI = (extra gain − cost) ÷ cost × 100. Say the cost, the comparison and what you could not measure.',
      'Vanity numbers, tiny groups, unlike weeks, a measure picked after the fact and double-counted sales all make a campaign look better than it was.',
    ],
    words: [
      { term: 'held-back group', means: 'fans chosen by chance who are sent nothing, to show what would have happened anyway' },
      { term: 'lift', means: 'the gap in conversion between those who got a campaign and those who did not' },
      { term: 'percentage point', means: 'one unit of difference between two percents' },
      { term: 'vanity metric', means: 'a big number, like views, that is not tied to a result you wanted' },
      { term: 'sample size', means: 'how many people are in a group you measure' },
    ],
    homework: {
      deed: 'Write a results note on a pretend or real campaign, with a baseline',
      how: '1. Choose a real promotion you have seen, or invent one for a team or club near you.\n2. Make up believable numbers for the group sent, a held-back group, and the cost.\n3. Work out the extra buyers and the ROI.\n4. Write a four-sentence note to a boss with the baseline, the ROI and one thing you could not measure. About 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sm201-9',
    title: 'A group-sales lead, from first email to deposit',
    minutes: 13,
    goals: [
      'Log a lead and ask the questions that shape a group sale',
      'Build a written quote and work out the total and the deposit',
      'Follow up the way a team’s sales staff do, honestly and in writing',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is one real case, the way people paid to do this work handle it. Today: a group sale.',
        board: {
          title: 'SM 201 · Lesson 9: A Group Sale',
          lines: [
            'The lead and the CRM',
            'Questions that shape the sale',
            'The quote, the deposit, the follow-up',
          ],
        },
      },
      { say: 'Denise Park, events coordinator at a credit union, emails the ticket office: forty coworkers, a Friday night. Can you help?' },
      {
        say: 'First, log it. Teams keep leads in a CRM, a customer relationship manager such as HubSpot or Salesforce, or in a plain spreadsheet.',
        board: {
          title: 'The lead record',
          lines: [
            'Contact: name, role, email, phone',
            'Event: date, group size, budget if she has one',
            'Source: how she found you',
            'Next step and the date it is due',
            'Notes: what she said, in her own words',
          ],
        },
      },
      { say: 'The “next step and date” line is the one that earns money. A lead with no date on it quietly dies in a spreadsheet.' },
      { say: 'On the first call, listen more than you talk. People tell you exactly what they will buy if you let them finish.' },
      {
        say: 'Then you call her, and you ask before you pitch. Good salespeople learn what the group is for before they say a price.',
        board: {
          title: 'Discovery questions',
          lines: [
            'What is the occasion: a thank-you, a team, clients?',
            'Who is coming: ages, kids, anyone who needs access seating?',
            'Food: a meal or snacks, and any allergies to plan for?',
            'Who decides, and by what date?',
            'What did the last outing do well or badly?',
          ],
        },
      },
      {
        check: {
          ask: 'Denise mentions that two of her coworkers use wheelchairs. What is the best next step?',
          replies: ['Seat them wherever there is space', 'Hold accessible seats with companion seats, and tell her where they are', 'Ask her to work it out at the gate', 'Move the whole group to another date'],
          right: 1,
          why: 'Accessible seating is held and offered up front, never an afterthought. Tell her exactly where it is, and make sure companions can sit beside them.',
        },
      },
      {
        say: 'Now the quote: every price in writing, on a sheet she can read in a minute. Group policies often make one ticket free for each block of the group.',
        board: {
          title: 'The quote (made-up policy)',
          lines: [
            '40 people. One free ticket for every 20 in the group',
            'So 2 free. Pay for 38 tickets × $18 = $684',
            'Meal vouchers: 40 × $9 = $360',
            'Total $1,044. Deposit: 25% of the total',
          ],
        },
      },
      {
        solve: {
          title: 'The total',
          prompt: 'Using the made-up quote: 2 of the 40 tickets are free, the rest cost $18 each, and every one of the 40 people gets a $9 meal voucher. What is the total?',
          answer: 1044,
          unit: 'dollars',
          accept: ['$1,044', '1044.00'],
          hints: ['Tickets to pay for: 40 minus the 2 free ones.', '38 × 18 = 684 for tickets. 40 × 9 = 360 for meals. Add them.'],
          solution: 'Tickets: 38 × $18 = $684. Meals: 40 × $9 = $360. Total = $684 + $360 = $1,044.',
          after: 'That is the number that goes in her email.',
        },
      },
      {
        solve: {
          title: 'The deposit',
          prompt: 'The team asks for a 25 percent deposit to hold the seats. On the $1,044 total, how many dollars is the deposit?',
          answer: 261,
          unit: 'dollars',
          accept: ['$261', '261.00'],
          hints: ['25 percent is the same as one quarter.', '1,044 ÷ 4 = 261.'],
          solution: 'Deposit = 25% of $1,044 = 0.25 × 1,044 = $261.',
          after: 'Two hundred sixty-one dollars holds the seats. The rest is due before the game.',
        },
      },
      { say: 'Take payment the safe way. Send a payment link from the ticketing system or an invoice. Never ask a customer to put a card number in an email.' },
      { say: 'Do not rush to discount. If she hesitates, find out why. Often it is the date or the food, not the price, and a discount gives money away.' },
      {
        say: 'Before you send a quote, check it against the rules of the job. These are not extras; a group sale that breaks one can cost you the account.',
        board: {
          title: 'Standards on a group sale',
          lines: [
            'Promise only what you can deliver: seats, food, times',
            'Put the deal in writing: price, deposit, deadline, refunds',
            'Accessible seating offered up front',
            'Alcohol and age rules belong to the venue; say so',
            'Card numbers go through the payment system, never email',
          ],
        },
      },
      {
        check: {
          ask: 'What should the written quote say about a rainout or a schedule change?',
          replies: ['Nothing; it will not come up', 'The exchange or refund terms, in plain words', 'That the weather is guaranteed', 'That fans should call the stadium'],
          right: 1,
          why: 'Games move. A group organizer has to know in advance whether she gets other dates or her money back. Plain words in the quote prevent an argument in the stands.',
        },
      },
      {
        code: {
          title: 'The follow-up email',
          kind: 'write',
          prompt: 'Write a short email to Denise with the quote. Give the total, the deposit, a deadline and a question that asks for a next step.',
          starter: 'Hi Denise, we have seats. Let us know.',
          tests: [
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Says the total in dollars', uses: '\\$1,?044', flags: 'i' },
            { name: 'Mentions the deposit', uses: 'deposit', flags: 'i' },
            { name: 'Gives a deadline', uses: 'deadline|due|by (Monday|Tuesday|Wednesday|Thursday|Friday|[A-Z][a-z]+ \\d)', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'No card numbers requested', lacks: 'card number|credit card number', flags: 'i' },
          ],
          hints: [
            'Open with thanks and say you are holding the seats.',
            'Give the total $1,044 and the 25 percent deposit of $261, with a deadline.',
            'End with one clear question, like which payment link she prefers.',
          ],
          solution: 'Hi Denise, thank you for thinking of us. I am holding forty seats together for Friday, including two accessible seats with companion seats. The total is $1,044 with meals, and a 25 percent deposit of $261 is due by Monday to hold them. Would you like me to send the payment link today? I have attached the quote.',
          review: 'Look for a warm opening, the quote’s numbers stated plainly, a real deadline, a single clear question and no request for card details by email.',
          after: 'That email is short, clear and safe. It is also easy to say yes to.',
        },
      },
      { say: 'After you send it, update the CRM: the quote sent, the date and the next step. After the game, thank her and ask what to improve for next year.' },
      { say: 'Keep the tone of a person, not a form letter. You are one human talking to another about a good night out.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three questions you would ask first if a group of twenty teenagers wanted to come to a game.',
          example: 'Who is chaperoning? Do any of them need accessible seating or have food allergies? When do you need to confirm headcount?',
        },
      },
      { say: 'Next time: a promotion night, from the idea to the run-of-show.' },
    ],
    recap: [
      'Log every lead with a next step and a date, and ask discovery questions about the occasion, the guests, access and food before you quote.',
      'Put a quote in writing: total, deposit, deadline and refund terms. A 25 percent deposit on $1,044 is $261.',
      'Offer accessible seating up front, take payment through the payment system and never ask for a card number by email.',
    ],
    words: [
      { term: 'lead', means: 'a person or company that has shown interest in buying' },
      { term: 'CRM', means: 'a customer relationship manager: software for tracking leads and customers' },
      { term: 'discovery', means: 'asking about a customer’s goals before you offer a price' },
      { term: 'deposit', means: 'a part of the price paid in advance to hold a booking' },
      { term: 'comp ticket', means: 'a complimentary ticket, given free' },
    ],
    homework: {
      deed: 'Write a one-page quote and follow-up email for a pretend group of 30',
      how: '1. Pick a team, club or school event near you and find a real ticket price.\n2. Invent a group of 30 and decide on a made-up free-ticket policy.\n3. Make a one-page quote with tickets, extras, total and a 25 percent deposit.\n4. Write the email that goes with it, with a deadline and one question. Save it. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sm201-10',
    title: 'Run a promotion night: calendar, run-of-show, safety',
    minutes: 13,
    goals: [
      'Plan a promotion night on a calendar and a timed run-of-show',
      'Work out how many gate staff a giveaway needs',
      'Name the safety and legal checks before a promotion goes live',
    ],
    steps: [
      {
        say: 'Today’s case. Your manager says, “Teacher Appreciation Night. A giveaway, fireworks after the game, keep it in budget and make sure nobody gets hurt.”',
        board: {
          title: 'SM 201 · Lesson 10: A Promotion Night',
          lines: [
            'The calendar and the run-of-show',
            'Crowd flow at the gates',
            'Safety, rules and who is licensed',
          ],
        },
      },
      { say: 'A promotion starts on a calendar, not an idea. Most teams keep a promotions calendar in a spreadsheet, with every home game down the side.' },
      {
        say: 'Each row has the same columns, so that a salesperson, an operations lead and a sponsor all read the same plan.',
        board: {
          title: 'The promotions calendar',
          lines: [
            'Game date and opponent',
            'Theme and giveaway, with quantity',
            'Sponsor, and what they were promised',
            'Budget and who approved it',
            'Owner: one name, not a committee',
          ],
        },
      },
      { say: 'One owner per row matters. When something breaks at 4:30 on game day, the first question is whose it is.' },
      { say: 'Sponsors are on that row too. If a sponsor was promised its logo on the giveaway, the row is where you remember it.' },
      {
        say: 'Next comes the run-of-show, a timed schedule for the day. Everyone from the gates to the scoreboard works off the same sheet.',
        board: {
          title: 'Run-of-show (made-up times)',
          lines: [
            '4:30 PM Staff briefing, radios checked, tables stocked',
            '5:00 PM Gates open; giveaway handed out at all gates',
            '6:30 PM First pitch; count of items left, reported',
            '9:15 PM Final out; the fireworks crew clears the field',
            '9:30 PM Fireworks, fired by the licensed crew',
          ],
        },
      },
      {
        check: {
          ask: 'Who sets off the fireworks on Teacher Appreciation Night?',
          replies: ['The marketing coordinator, since she planned it', 'A licensed pyrotechnic crew, hired through a vendor with insurance', 'Any staff member who is willing', 'The team’s mascot'],
          right: 1,
          why: 'Fireworks need licensed professionals, a permit and insurance. Marketing coordinates the date, the permit and the vendor, but never lights anything.',
        },
      },
      { say: 'Now the part that goes wrong most. A giveaway says “first 2,500 fans.” Think about what that does at the gates before anyone is in line.' },
      {
        solve: {
          title: 'Fans per minute',
          prompt: 'The giveaway goes to the first 2,500 fans, and you expect them all to arrive in the 50 minutes after the gates open. How many fans per minute must the gates clear?',
          answer: 50,
          unit: 'fans per minute',
          hints: ['Divide the number of fans by the number of minutes.', '2,500 ÷ 50.'],
          solution: 'Fans per minute = 2,500 ÷ 50 = 50. The gates have to clear 50 fans a minute, on average, for the whole 50 minutes.',
          after: 'Fifty a minute is a lot, and crowds do not arrive evenly. Plan for the rush.',
        },
      },
      {
        solve: {
          title: 'Gate staff',
          prompt: 'One staffer can check a ticket and hand out an item to 10 fans a minute. To clear 50 fans a minute, how many staffers do you need at the gates?',
          answer: 5,
          unit: 'staffers',
          hints: ['Divide the fans per minute by what one staffer handles.', '50 ÷ 10.'],
          solution: 'Staffers = 50 ÷ 10 = 5. In practice add a spare or two, since a crowd arrives in waves and one line always runs slow.',
          after: 'Five at the least. Staff it for the rush, not the average.',
        },
      },
      { say: 'This is where the stadium model you saw earlier pays off. Fans per minute through each gate is how operations people plan every big night.' },
      { say: 'Walk the gates before the night. Count the turnstiles, find where a line will bend, and decide where staff stand and where the line stops.' },
      {
        say: 'Every promotion has a short list of checks before it goes public. Run through it with your manager, in writing, every time.',
        board: {
          title: 'Checks before a promotion goes live',
          lines: [
            'Vendors: quote, signed order, proof of insurance',
            'Fireworks and stunts: licensed crews and permits only',
            'Kids on the field: a parent’s written consent',
            'Prize contests: official rules; check your state, ask a lawyer',
            'Supply: what happens when the 2,501st fan arrives?',
          ],
        },
      },
      {
        check: {
          ask: 'The giveaway runs out at the gate and 400 fans leave without one. What would a good plan have included?',
          replies: ['Nothing; this is normal', 'A clear rule on the ads, and a rain-check or another gift for latecomers', 'Giving two items to each of the first fans', 'Closing the gates early'],
          right: 1,
          why: 'A promise printed on the ads is a promise to every fan. If supply is limited, say so, and plan what you will do for the ones who miss out.',
        },
      },
      {
        code: {
          title: 'The fan notice',
          kind: 'write',
          prompt: 'Write the short notice that goes out to fans about the giveaway. Say how many get one, when the gates open and what happens when they run out.',
          starter: 'Free bobbleheads for everyone who comes to the game!',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Says how many items', uses: '2,?500' },
            { name: 'Says when gates open', uses: 'gates?|doors', flags: 'i' },
            { name: 'Says what happens when they run out', uses: 'run out|while supplies last|rain[- ]?check|after that', flags: 'i' },
            { name: 'No “everyone” promise', lacks: 'for everyone|every fan|guarantee', flags: 'i' },
          ],
          hints: [
            'Say the number plainly: the first 2,500 fans through the gates.',
            'Give the time the gates open, such as 5:00 PM.',
            'Be honest about the end: while supplies last, and what latecomers get instead.',
          ],
          solution: 'Teacher Appreciation Night is Friday! The first 2,500 fans through the gates get a free bobblehead. Gates open at 5:00 PM, and lines form early. Supplies are limited and will run out. Fans who miss out will get a free ticket voucher for a future game.',
          review: 'Look for an exact quantity, a gate time and a plain statement of what happens when items run out, with no promise to everyone.',
          after: 'Honest, specific and kind to latecomers. That notice prevents a hundred angry emails.',
        },
      },
      { say: 'After the night, debrief with the whole team within a week: what the count was, what broke, what to change. Write it down while it is fresh.' },
      { say: 'Save the run-of-show, the counts and the debrief together. Next year’s promotion starts from that folder, not from memory.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a new coworker why a promotion plan needs both a run-of-show and a list of safety checks.',
          look: ['time', 'owner', 'licensed', 'safety'],
          model: 'The run-of-show gives everyone the same timed plan and an owner for each task. The safety list makes sure licensed crews, permits, consent and supply are settled before fans arrive, because those cannot be fixed on the night.',
        },
      },
      { say: 'Next time: you have a sponsor on board. How do you report back so they renew?' },
    ],
    recap: [
      'A promotions calendar has one owner per row. A run-of-show is the timed plan everyone works from on game day.',
      'Fans per minute = fans ÷ minutes. Staff = fans per minute ÷ what one staffer handles. Staff for the rush, not the average.',
      'Check vendors, licenses, parental consent, prize-contest rules and limited supply before announcing anything. Fireworks are only for licensed crews.',
    ],
    words: [
      { term: 'promotions calendar', means: 'a schedule of every home game with its theme, giveaway, sponsor and budget' },
      { term: 'run-of-show', means: 'a timed schedule of everything that happens on the day of an event' },
      { term: 'purchase order', means: 'a written order to a vendor that says what was agreed and at what price' },
      { term: 'certificate of insurance', means: 'a document from a vendor proving it carries insurance' },
      { term: 'debrief', means: 'a meeting after an event to record what worked and what did not' },
    ],
    homework: {
      deed: 'Write a run-of-show and a safety list for a pretend promotion night',
      how: '1. Pick a real home game at a team, club or school near you and invent a promotion for it.\n2. Write a timed run-of-show with at least six lines, from staff briefing to the last fan leaving.\n3. Write the checks you would settle first.\n4. Work out how many gate staff you need if 1,000 fans arrive in 40 minutes and one person handles 10 a minute. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sm201-11',
    title: 'The sponsor report and the renewal talk',
    minutes: 13,
    goals: [
      'Build a proof-of-performance report that shows promised against delivered',
      'Work out percent delivered and cost per lead for a sponsor',
      'Report a miss honestly and ask for the renewal',
    ],
    steps: [
      {
        say: 'The case: Brightwater Motors, a made-up car dealer, sponsors your team. Your manager says, “Show them what they got before the contract ends.”',
        board: {
          title: 'SM 201 · Lesson 11: The Sponsor Report',
          lines: [
            'Proof of performance',
            'Promised against delivered',
            'Reporting a miss, and asking for the renewal',
          ],
        },
      },
      { say: 'Sponsors rarely cancel because a game was bad. They cancel because nobody told them what they got. The report is your best selling tool for next year.' },
      { say: 'Start with the contract. The agreement lists the benefits you promised: signs, messages, emails, tickets. Your report follows that list, line by line.' },
      { say: 'Read it again each season. People remember a promise as bigger than it was, and the paper is the only fair judge for both sides.' },
      {
        say: 'Then you gather proof. Proof of performance means evidence that each benefit really happened, kept as you go, not found in a panic in September.',
        board: {
          title: 'Proof of performance',
          lines: [
            'Photos of the signs on game days, with the date',
            'Screenshots of posts and the email send reports',
            'The sign-up or voucher counts from the games',
            'Scan reports for attendance',
            'A log of anything that went wrong',
          ],
        },
      },
      {
        check: {
          ask: 'Why do photos of a sign on game day need a date and a game attached?',
          replies: ['Photos without a date cannot be filed', 'They prove the benefit ran when promised, so the sponsor can trust the report', 'Sponsors only read captions', 'The league requires it'],
          right: 1,
          why: 'Proof is only proof if the sponsor can see when and where it happened. A dated photo is the difference between “we think it ran” and “here it is.”',
        },
      },
      {
        say: 'The report is one page: promised, delivered, and what it did for them. A sponsor with ten minutes should still understand it.',
        board: {
          title: 'A one-page sponsor report (made-up)',
          lines: [
            'Video board: promised 40,000 impressions, delivered 34,000',
            'Emails: promised 5 sends, delivered 5',
            'Test-drive vouchers collected: 480',
            'Fee: $24,000. Cost per voucher: ?',
            'Misses, the fix, and what we recommend next',
          ],
        },
      },
      {
        solve: {
          title: 'Percent delivered',
          prompt: 'The contract promised 40,000 video-board impressions (made-up numbers). The team delivered 34,000. What percent of the promise was delivered?',
          answer: 85,
          unit: 'percent',
          accept: ['85%', '0.85'],
          hints: ['Divide the delivered number by the promised number.', '34,000 ÷ 40,000, then multiply by 100.'],
          solution: 'Percent delivered = 34,000 ÷ 40,000 × 100 = 85 percent. The team is 6,000 impressions short.',
          after: 'Eighty-five percent. The report must say so, and say what you will do about the other fifteen.',
        },
      },
      {
        solve: {
          title: 'Cost per lead',
          prompt: 'Brightwater paid $24,000 for the season and fans booked 480 test drives with the team’s voucher codes. What was the cost per test drive, in dollars?',
          answer: 50,
          unit: 'dollars',
          accept: ['$50'],
          hints: ['Divide the fee by the number of test drives booked.', '24,000 ÷ 480.'],
          solution: 'Cost per lead = $24,000 ÷ 480 = $50 per test drive.',
          after: 'Fifty dollars a lead. The dealer can compare that with what its other advertising costs per lead.',
        },
      },
      { say: 'Be careful what you claim. Test drives booked is a fact. Cars sold because of the sponsorship is a guess, unless the dealer can tell you.' },
      { say: 'Ask the dealer for what only it knows, like how many of those test drives became sales. Credit them for the number, and quote it as theirs.' },
      {
        say: 'Next, the miss. Every season has one, and a sponsor who finds it before you tell them trusts you less. Say it first and bring the fix.',
        board: {
          title: 'Reporting a miss',
          lines: [
            'Say it plainly: what was promised, what happened',
            'Give the cause in one sentence, not an excuse',
            'Offer the make-good: when and what',
            'Show what changes so it does not repeat',
          ],
        },
      },
      {
        check: {
          ask: 'The video board was down at four games. Which line belongs in the report?',
          replies: ['Nothing; the sponsor will not notice', 'The board was down at four games; here is a make-good and the repair plan', 'The board always works', 'It was the sponsor’s fault'],
          right: 1,
          why: 'Report it first, give the cause briefly, offer the make-good and say what changed. A sponsor who hears it from you trusts the rest of your numbers.',
        },
      },
      { say: 'One more rule. If you paid fans or influencers to post about the sponsor, the posts need a clear disclosure. In the U.S. the FTC expects that.' },
      { say: 'Send a report in mid-season, not only at the end. A gap you can still fix is a gift; a gap found in December is a lost sponsor.' },
      {
        code: {
          title: 'The report summary',
          kind: 'write',
          prompt: 'Write a short summary for the report’s top. Give the percent delivered, the cost per test drive, one miss and the fix, and a next step.',
          starter: 'The season has been amazing and Brightwater got great exposure.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Gives the 85 percent delivered', uses: '85' },
            { name: 'Gives the $50 cost per test drive', uses: '\\$50' },
            { name: 'Names the miss', uses: 'miss|short|behind|down|fell', flags: 'i' },
            { name: 'Gives a fix or make-good', uses: 'make[- ]good|fix|repair|replace|will', flags: 'i' },
            { name: 'No hype words', lacks: 'amazing|incredible|great exposure|huge', flags: 'i' },
          ],
          hints: [
            'Lead with the facts: 85 percent of promised impressions, 480 test drives and $50 each.',
            'Name the miss in one sentence: the board was down at four games.',
            'End with the make-good and a next step, such as a meeting to talk about next season.',
          ],
          solution: 'Through the first half of the season we delivered 85 percent of the promised video-board impressions, and fans booked 480 test drives at $50 each. We fell short because the board was down at four games. We will add a make-good message at three games this fall, and the repair is done. I would like to meet next week to talk about next season.',
          review: 'Look for the numbers up front, a plain admission of the miss with a make-good, no hype, and a clear next step that asks for the meeting.',
          after: 'A sponsor reading that knows exactly where it stands. That is what renews.',
        },
      },
      { say: 'End the renewal talk with a question, not a pitch: “What would make next year a clear yes for you?” Then listen, and write down what they say.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Imagine a sponsor of a team you follow. Write one line you would put at the top of their report.',
          example: 'Your signs ran at all 40 games, we met 92 percent of your promised impressions, and 300 fans used your coupon.',
        },
      },
      { say: 'Next time: an email and social campaign, from the plan to the send button.' },
    ],
    recap: [
      'A sponsor report follows the contract line by line: promised, delivered and results, backed by dated proof.',
      'Percent delivered = delivered ÷ promised × 100. Cost per lead = fee ÷ leads. Claim only what you can count.',
      'Report a miss first, with the cause, a make-good and the fix. Then ask the sponsor what would make next year a clear yes.',
    ],
    words: [
      { term: 'proof of performance', means: 'dated evidence that each promised benefit really happened' },
      { term: 'deliverable', means: 'a benefit the contract says the team must provide' },
      { term: 'cost per lead', means: 'what a sponsor paid divided by the leads that came from the deal' },
      { term: 'renewal', means: 'the sponsor signing again for another term' },
      { term: 'disclosure', means: 'a clear label saying a post or message is paid or sponsored' },
    ],
    homework: {
      deed: 'Make a one-page sponsor report from made-up contract numbers',
      how: '1. Invent a sponsor and a contract with four benefits, each with a promised number.\n2. Make up what was delivered, with one benefit that fell short.\n3. Build a one-page report with promised, delivered, percent delivered and one cost-per-lead figure.\n4. Add a plain sentence about the miss, a make-good and a next step. Save it. About 35 minutes.',
      link: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sm201-12',
    title: 'Launch an email and social campaign',
    minutes: 13,
    goals: [
      'Plan a campaign’s links so each sale can be traced',
      'Follow the funnel from list to buyers and work out the ROI',
      'Meet the rules that govern email, photos and posts',
    ],
    steps: [
      {
        say: 'Today’s case. Your manager says: “Family Sunday needs a push. Email and social, live by Thursday. And tell me by Monday whether it worked.”',
        board: {
          title: 'SM 201 · Lesson 12: A Campaign Launch',
          lines: [
            'The plan and the tracked links',
            'The funnel from list to buyers',
            'The rules for email, photos and posts',
          ],
        },
      },
      { say: 'A campaign is a plan before it is a post. Teams keep a content calendar in a sheet: what goes out, where, which day, and for what goal.' },
      { say: 'Decide the goal first: tickets sold, not likes. One goal per campaign, and everything else on the calendar serves it.' },
      { say: 'Pick the send time from your own data. If past emails were opened most on Wednesday evenings, send then, not whenever you finish writing.' },
      {
        say: 'Then you write the tools down. Most teams send email through a platform such as Mailchimp or Constant Contact and read results in Google Analytics.',
        board: {
          title: 'The campaign tools',
          lines: [
            'Content calendar: a sheet of what goes out and when',
            'Email platform: sends, tracks opens and clicks',
            'Social scheduler: posts at set times',
            'Analytics: shows who arrived from which link',
          ],
        },
      },
      {
        say: 'Tracking lets you answer Monday’s question. Each link gets tags on the end, called UTM tags, so analytics knows which message sent the fan.',
        board: {
          title: 'UTM tags on a link',
          lines: [
            '…/family-sunday?utm_source=email',
            '&utm_medium=newsletter',
            '&utm_campaign=family-sunday',
            'A different tag for each channel and each post',
            'One link per message, so each sale traces back',
          ],
        },
      },
      {
        check: {
          ask: 'The team uses the same untagged link in the email, on Instagram and in a text. What is the problem?',
          replies: ['Fans will be confused by the link', 'Analytics cannot tell which channel sent each sale', 'Untagged links break', 'Social platforms ban them'],
          right: 1,
          why: 'Without a tag for each channel, every visit looks the same, and you cannot say which message worked. That is a measurement problem, not a design one.',
        },
      },
      {
        say: 'Now the funnel. A campaign loses people at every step: the list, the people who open, those who click, and those who buy. Count each step.',
        board: {
          title: 'The funnel (made-up numbers)',
          lines: [
            'Sent to 20,000 fans',
            '30% open: 6,000',
            '10% of openers click: 600',
            '10% of clickers buy: 60',
          ],
        },
      },
      {
        solve: {
          title: 'Follow the funnel',
          prompt: 'An email goes to 20,000 fans (made-up numbers). 30 percent open it, 10 percent of those who open click, and 10 percent of those who click buy. How many buy?',
          answer: 60,
          unit: 'buyers',
          hints: ['Open: 20,000 × 0.30. Then take 10 percent of that.', '6,000 open, 600 click, then 10 percent of 600.'],
          solution: 'Opens: 20,000 × 0.30 = 6,000. Clicks: 6,000 × 0.10 = 600. Buyers: 600 × 0.10 = 60.',
          after: 'Sixty buyers from twenty thousand emails. That is the funnel, and it is normal.',
        },
      },
      { say: 'Now Monday’s answer. A held-back group shows 20 of the 60 would have bought anyway, so 40 are extra. Each family spends $60. The send cost $400.' },
      {
        solve: {
          title: 'The campaign’s ROI',
          prompt: 'Of the 60 buyers, 20 would have bought anyway, so 40 are extra. Each spent $60, and the campaign cost $400. What is the ROI, as a percent?',
          answer: 500,
          unit: 'percent',
          accept: ['500%', '5'],
          hints: ['Gain = 40 extra buyers × $60.', 'Gain is $2,400. ROI = (2,400 − 400) ÷ 400 × 100.'],
          solution: 'Gain = 40 × $60 = $2,400. ROI = (2,400 − 400) ÷ 400 × 100 = 500 percent.',
          after: 'Five hundred percent, with the baseline counted. That is an answer you can stand behind on Monday.',
        },
      },
      {
        say: 'Now the rules, which are not optional. In the U.S., commercial email falls under the CAN-SPAM Act, and every photo and post has its own questions.',
        board: {
          title: 'Rules for the campaign',
          lines: [
            'Email: true sender, an honest subject, a postal address',
            'A working unsubscribe, honored within 10 business days',
            'Photos of fans: get permission, especially for children',
            'Under 13: never collect data from kids without a parent',
            'Add alt text and captions so everyone can read it',
          ],
        },
      },
      {
        check: {
          ask: 'A fan clicks unsubscribe on Monday. Which statement is right?',
          replies: ['Keep emailing until the season ends', 'Stop emailing them promptly, within the legal limit, and keep a record', 'Move them to a different list and keep sending', 'Ask them to confirm by phone'],
          right: 1,
          why: 'An opt-out must be honored, and the law gives ten business days at most. Keep a record so the person is never emailed again by mistake.',
        },
      },
      {
        code: {
          title: 'The campaign email',
          kind: 'write',
          prompt: 'Write the Family Sunday email: a subject line that starts with “Subject:” and a body of two or three sentences with a clear offer, a number, and no pressure.',
          starter: 'Subject: You’ve won! Act now!',
          tests: [
            { name: 'Between 30 and 85 words', words: [30, 85] },
            { name: 'Starts a subject line', uses: 'Subject:', flags: 'i' },
            { name: 'Mentions Sunday', uses: 'Sunday', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No false or pressuring subject', lacks: 'you.?ve won|act now|last chance|urgent', flags: 'i' },
          ],
          hints: [
            'Make the subject line plain and true, like “Family Sunday is this week.”',
            'Name one offer with a number, such as kids eat free or four tickets for $60.',
            'Finish with one friendly line telling them where to click.',
          ],
          solution: 'Subject: Family Sunday is this week\nBring the whole family this Sunday. Four tickets are just $60, and kids 12 and under get a free hot dog. Click below to pick your seats, and we hope to see you there.',
          review: 'Look for an honest subject line, one concrete offer with a number, a tone without pressure and a clear instruction to click.',
          after: 'Plain, specific and truthful. That email also keeps you on the right side of the law.',
        },
      },
      { say: 'Before Thursday’s send, mail a test to yourself and open it on a phone. Check every link, image and the unsubscribe. Most errors show fast.' },
      { say: 'On Monday, write it up the way you learned in Lesson 8: the goal, the comparison, the cost, the ROI, and one thing you could not measure.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how UTM tags and a held-back group together let you answer, “Did the campaign work?”',
          look: ['channel', 'tag', 'baseline', 'extra'],
          model: 'UTM tags show which channel and message sent each sale. A held-back group shows how many sales would have happened anyway. Together they give the extra sales and the channel behind them.',
        },
      },
      { say: 'That is Unit 3. Next, Unit 4: one real project, start to finish, that you can keep and show.' },
    ],
    recap: [
      'A campaign begins with a content calendar and tracked links. UTM tags on each link let analytics tell which channel sent each sale.',
      'Follow the funnel: list, opens, clicks, buyers. Subtract buyers who would have come anyway, then work out ROI on the extras.',
      'U.S. email rules (CAN-SPAM): honest sender and subject, an address, a working unsubscribe. Get photo permission; no kids’ data without a parent.',
    ],
    words: [
      { term: 'content calendar', means: 'a schedule of what goes out, on which channel and on which day' },
      { term: 'UTM tag', means: 'a label added to a link so analytics can tell where a visit came from' },
      { term: 'funnel', means: 'the steps a person passes through, from seeing a message to buying' },
      { term: 'open rate', means: 'the share of delivered emails that were opened' },
      { term: 'unsubscribe', means: 'a link that lets a person stop receiving a sender’s emails' },
      { term: 'alt text', means: 'a short written description of an image for people who cannot see it' },
    ],
    homework: {
      deed: 'Plan a pretend campaign with tracked links and a funnel on one page',
      how: '1. Pick an event at a team, club or school near you.\n2. Build a content calendar with at least five posts or emails over a week, each on a named channel.\n3. Write the tagged link for each one using utm_source, utm_medium and utm_campaign.\n4. Make up a funnel from a list of 5,000 and work out the buyers and ROI. Save the page. About 35 minutes.',
      link: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sm201-13',
    title: 'Project: plan a season for a real local team',
    minutes: 13,
    goals: [
      'Choose a real local team or club and gather facts that are public',
      'Write a goal with a number, a date and a way to count it',
      'Pick two fan segments and lay out the four pieces of your project',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one thing you can keep: a marketing plan for a real local team, club or program, in your own words.',
        board: {
          title: 'SM 201 · Lesson 13: Plan Your Project',
          lines: [
            'The project: a one-season marketing plan',
            'Choose the team and gather the facts',
            'A goal with a number, and two segments',
          ],
        },
      },
      { say: 'Everything in this course goes into it: the fan, the price, the sponsor and the measure. At the end you will have a packet to show an employer.' },
      { say: 'Keep it small. A plan for one team, with one promotion and one sponsor, done well, beats a giant plan nobody finishes.' },
      {
        say: 'Pick a team you can learn about. Smaller is better, because you can really see how it works from the stands, the website and the social pages.',
        board: {
          title: 'Choosing your team',
          lines: [
            'A high school, college club, youth or rec league, minor team',
            'One you can attend, or watch online, this month',
            'It posts a schedule and sells tickets or sign-ups',
            'One you care about: you will spend four sittings on it',
          ],
        },
      },
      { say: 'You are a student working on a plan, not a team employee. Use only what is public, and do not speak for the team without its permission.' },
      {
        say: 'Now gather facts. Almost everything you need is on the team’s own website and pages, in the stands, and in a short, polite conversation if you choose.',
        board: {
          title: 'Facts to gather (all public)',
          lines: [
            'Home schedule: how many home games, which dates',
            'Ticket prices, and any plans or group rates',
            'Rough attendance, from what you can see or read',
            'Current sponsors: who is on the banners and programs',
            'Social pages and email sign-up: what they post and how often',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find the team’s attendance anywhere. What is the honest way to handle that in your plan?',
          replies: ['Invent a number and call it a fact', 'Estimate it from what you saw, and label it an estimate', 'Skip the plan', 'Copy another team’s number without saying so'],
          right: 1,
          why: 'Planners estimate all the time. The honest move is to say how you got the number, such as counting seats on a game night, and label it clearly as an estimate.',
        },
      },
      { say: 'Keep two lists as you go: what you know and what you are guessing. A planner who can tell the difference is worth hiring.' },
      { say: 'If you can, go to one game or watch one stream before you plan. Ten minutes watching the crowd teaches more than an hour online.' },
      {
        say: 'Next, the goal. “Get more fans” cannot be checked. A good goal has a number, a deadline and a way to count.',
        board: {
          title: 'A goal you can check',
          lines: [
            'Weak: Get more fans to the games',
            'Strong: raise average attendance from 800 to 920',
            'By: the end of the season, counted by gate scans',
            'That is +15% or 120 more fans a game',
          ],
        },
      },
      {
        solve: {
          title: 'Set the goal',
          prompt: 'A club (made-up numbers) averages 800 fans a game. The goal is a 15 percent rise. What should the new average be?',
          answer: 920,
          unit: 'fans',
          hints: ['Work out 15 percent of 800.', '0.15 × 800 = 120. Add it to 800.'],
          solution: '15% of 800 = 0.15 × 800 = 120. New average = 800 + 120 = 920 fans a game.',
          after: 'Nine hundred twenty. A number you can count at the gate.',
        },
      },
      {
        solve: {
          title: 'What the goal is worth',
          prompt: 'The club plays 10 home games and gets 120 extra fans a game, each worth $8 in net gain. What is the season’s extra gain in dollars?',
          answer: 9600,
          unit: 'dollars',
          accept: ['$9,600', '9600.00'],
          hints: ['Extra fans over the season: 120 × 10.', '1,200 extra fans × $8.'],
          solution: 'Extra fans = 120 × 10 games = 1,200. Extra gain = 1,200 × $8 = $9,600.',
          after: 'Nine thousand six hundred dollars. Now you know the most you can spend on the plan and still come out ahead.',
        },
      },
      { say: 'Pick two segments, no more. Use your Unit 2 rule: what a fan does and what they want. For example, families, and students who attend with friends.' },
      { say: 'For each segment write one sentence: who they are, what they want and what stops them coming now. It drives the offers in Lesson 14.' },
      {
        check: {
          ask: 'Which of these is the best goal statement for the project?',
          replies: ['Make the team more popular', 'Raise average gate attendance from 800 to 920 by season’s end, counted by scans', 'Post more on social media', 'Beat last year'],
          right: 1,
          why: 'It has a starting number, a target, a date and a way to count. The others cannot be checked, so nobody can say whether the plan worked.',
        },
      },
      {
        say: 'Last, the shape of the whole project. Four pieces, one for each lesson, each one a page or two.',
        board: {
          title: 'The packet you will build',
          lines: [
            'Lesson 13: a one-page brief with goal and two segments',
            'Lesson 14: an offer, a promotion and a sponsor pitch',
            'Lesson 15: testing, fixing and a measurement sheet',
            'Lesson 16: the finished packet, shown to someone',
          ],
        },
      },
      {
        code: {
          title: 'Write the goal',
          kind: 'write',
          prompt: 'Write the goal for your project in two or three sentences: the number you are starting from, the target, the date and how you will count it.',
          starter: 'My goal is to get more fans to come to games.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Has a starting number and a target', count: '\\d[\\d,]*', min: 2 },
            { name: 'Gives a deadline', uses: 'by|before|end of|until|season', flags: 'i' },
            { name: 'Says how it will be counted', uses: 'count|scan|track|measure|tally|sign-?ups?|sheet', flags: 'i' },
            { name: 'No vague “more popular”', lacks: 'more popular|get more fans', flags: 'i' },
          ],
          hints: [
            'Name where attendance or sales stand now, and where you want them.',
            'Add when you will judge it, such as the last home game.',
            'Say who counts and how: gate scans, a sign-up sheet or the box office report.',
          ],
          solution: 'I want to raise the youth soccer club’s average attendance from about 140 fans a game to 170 by the last home game of the season. I will count the crowd with a tally sheet at the gate for every game and compare it with this year’s numbers.',
          review: 'Look for a real starting number and target, a deadline, a named way to count and nothing vague like “more popular.”',
          after: 'A goal that can be checked. Everything else in the packet is built to hit it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which team did you choose, and what two kinds of fans will you focus on?',
          example: 'The Millbrook Hawks, a youth soccer club. I will focus on families with kids who play, and parents of kids on other teams.',
        },
      },
      { say: 'Your homework is Step 1 of the project, so do it properly. Next lesson we turn that plan into offers and a pitch.' },
    ],
    recap: [
      'Pick a real, small team you can observe, use only public facts, and label every guess as an estimate.',
      'A goal has a starting number, a target, a deadline and a way to count: 800 to 920 fans, by season’s end, by scans.',
      'Choose two segments, then plan four pieces: a brief, offers with a pitch, testing, and the finished packet.',
    ],
    words: [
      { term: 'brief', means: 'a short document that says the goal, the audience and the plan' },
      { term: 'estimate', means: 'a number worked out from what you can see, labeled as a guess' },
      { term: 'public information', means: 'facts anyone can see, such as a schedule or a price list' },
      { term: 'target', means: 'the number you are aiming to reach' },
    ],
    homework: {
      deed: 'Project step 1: pick a real team, gather facts and write the one-page brief',
      how: '1. Pick one real local team, club or program. Do not contact them yet; use only what is public.\n2. List what you found: home games, ticket prices, rough attendance, sponsors and social pages. Mark every guess as an estimate.\n3. Write a one-page brief: your checkable goal and two fan segments, with a sentence on what each wants.\n4. Save it as a file you can keep. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sm201-14',
    title: 'Project: build the offers and the sponsor pitch',
    minutes: 13,
    goals: [
      'Design one promotion and check its break-even against your goal',
      'Price a sponsorship package for your team from honest numbers',
      'Write a pitch a local business could say yes to',
    ],
    steps: [
      {
        say: 'Last time you set the goal. Today is the doing: one promotion to bring fans in and one pitch to bring a sponsor’s money in, both for your real team.',
        board: {
          title: 'SM 201 · Lesson 14: Offers and the Pitch',
          lines: [
            'One promotion, checked against the goal',
            'One sponsorship package with a price',
            'A one-page pitch to a local business',
          ],
        },
      },
      { say: 'Start from your two segments. A promotion should speak to one of them, not to everybody. Families and students want different things.' },
      { say: 'Do not invent prizes you cannot afford. A small offer you can really deliver beats a big one you have to cancel.' },
      {
        say: 'Design the promotion on one page. Keep it small enough that your team could run it with a handful of volunteers.',
        board: {
          title: 'One promotion on a page',
          lines: [
            'Who it is for: one of your two segments',
            'The offer, in one sentence, with a price or a perk',
            'The game it runs at, and why that game',
            'What it costs, and the break-even fans',
            'How you will count the extra fans',
          ],
        },
      },
      {
        solve: {
          title: 'Your promotion’s break-even',
          prompt: 'A family night costs $900 to run (made-up numbers). Each extra fan brings a net gain of $6. How many extra fans are needed to break even?',
          answer: 150,
          unit: 'fans',
          hints: ['Break-even fans = cost ÷ net gain per extra fan.', '900 ÷ 6.'],
          solution: 'Break-even = $900 ÷ $6 = 150 extra fans.',
          after: 'A hundred fifty. Now ask whether your club could really draw 150 more people on that night.',
        },
      },
      { say: 'Set that number beside your crowd. If the club averages 800, a night that needs 150 extra fans just to pay for itself is a big ask. Be honest.' },
      { say: 'Do the sums on paper twice. One arithmetic slip on page two loses a reader’s trust, and you rarely get it back.' },
      {
        check: {
          ask: 'Your promotion needs 150 extra fans to break even, but you think it will draw about 100. What should you do?',
          replies: ['Run it anyway and hope', 'Cut the cost, add a sponsor to cover it, or change the offer, then recalculate', 'Raise the price of the tickets', 'Drop the goal'],
          right: 1,
          why: 'If your honest guess is below break-even, change the plan, not the guess. Lower the cost, bring in a sponsor or make the offer stronger, then run the numbers again.',
        },
      },
      { say: 'The sponsor is your second piece. Think of a local business whose customers look like your fans. A pizza shop and a youth league fit well.' },
      {
        say: 'Build the package from things your team really has. Every benefit gets a number, a date and a way to prove it.',
        board: {
          title: 'The sponsorship package',
          lines: [
            'Three benefits, each with a number and a date',
            'Your audience: games × average attendance',
            'Price, and the CPM it works out to',
            'How you will report: photos, counts, a short summary',
            'One thing no ad can do: a coupon, a table, a visit',
          ],
        },
      },
      {
        solve: {
          title: 'Price the package',
          prompt: 'A club has 10 home games with 800 fans each (made-up numbers). A banner is seen at every game, and the club asks $200. What is the CPM?',
          answer: 25,
          unit: 'dollars',
          accept: ['$25'],
          hints: ['Impressions = 10 games × 800 fans.', 'CPM = 200 ÷ 8,000 × 1,000.'],
          solution: 'Impressions = 10 × 800 = 8,000. CPM = $200 ÷ 8,000 × 1,000 = $25.',
          after: 'Twenty-five dollars per thousand, a fair local price. Add something an ad cannot do, and it is easy to say yes.',
        },
      },
      { say: 'Be honest about who you are. If you want to show it to a real business, say it is a student project. Do not send it as if you were the team.' },
      {
        check: {
          ask: 'You finish the pitch and want to show it to a local pizza shop. What is the honest way?',
          replies: ['Send it as if you work for the team', 'Say it is a class project, offer to share it with the team, and ask for feedback', 'Quote a price as if it were final', 'Say the shop already agreed'],
          right: 1,
          why: 'Present it as what it is: a student project. A shop owner can still give you real feedback, and the team can decide whether to use it. Never imply a deal that does not exist.',
        },
      },
      {
        code: {
          title: 'The pitch paragraph',
          kind: 'write',
          prompt: 'Write the core of your sponsor pitch in three or four sentences: one benefit with a number, how many people see it, and how you will report results. It may be for any real or made-up club.',
          starter: 'We will give your pizza shop great exposure all season.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says how results are reported', uses: 'report|track|count|photo|tally|summary', flags: 'i' },
            { name: 'Offers something specific for fans', uses: 'coupon|voucher|table|banner|booth|announcement|discount', flags: 'i' },
            { name: 'No “great exposure”', lacks: 'great exposure', flags: 'i' },
          ],
          hints: [
            'Choose one benefit a small business would like: a coupon, a banner or a table at the gate.',
            'Say the audience in numbers, such as 800 fans a game over ten games.',
            'End with how you will report: counted coupons, photos of the banner, a summary after the season.',
          ],
          solution: 'We will put your banner at all 10 home games, where about 800 fans see it each time. Every fan gets a coupon for a free drink with a slice, and we will count how many are used at your shop. After the season we will send you photos of the banner and a one-page summary of the coupon count.',
          review: 'Look for a concrete benefit with a number, the audience size, something fans can do and a clear, honest way to report the result, with no empty claims of exposure.',
          after: 'A business owner can say yes to that, because it knows exactly what it gets.',
        },
      },
      {
        say: 'Keep the pitch to one page. A busy owner will read one page and file ten.',
        board: {
          title: 'One-page pitch layout',
          lines: [
            'Top: their goal, in one sentence',
            'Your audience, in numbers',
            'Three benefits, each with a number and a date',
            'Price, and how you will report',
            'The ask: a call or a reply by a date',
          ],
        },
      },
      { say: 'Always finish with an ask: a short call, a reply by a date. A pitch with no next step is a brochure, and brochures get filed.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which business will your pitch go to, and what do you think it wants most from a team?',
          example: 'A pizza shop near the field. It probably wants families who order dinner after the game.',
        },
      },
      { say: 'Next time we test what you built. The best plans are the ones that survive a real person reading them.' },
    ],
    recap: [
      'A promotion speaks to one segment, fits on a page, and has its break-even set beside the goal. If it falls short, change the plan.',
      'A sponsorship package holds three benefits with numbers and dates, a price with its CPM, a report and one thing no ad can do.',
      'Be honest about who you are. A student project is shown as one, and no deal is implied that does not exist.',
    ],
    words: [
      { term: 'package', means: 'a bundle of benefits sold to a sponsor for one price' },
      { term: 'pitch', means: 'a short, persuasive proposal to a possible sponsor or buyer' },
      { term: 'activation', means: 'something a sponsor does with its rights to reach fans' },
      { term: 'one-pager', means: 'a proposal that fits on a single page' },
    ],
    homework: {
      deed: 'Project step 2: write the promotion page and the one-page sponsor pitch',
      how: '1. Write a one-page promotion plan for your team: segment, offer, game, cost and break-even fans. Compare it with your goal.\n2. Write a one-page sponsor pitch for a local business: three benefits with numbers and dates, your audience, a price and its CPM, and how you will report.\n3. Mark anything estimated. Keep it as a student project; do not send it as the team.\n4. Save both pages. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sm201-15',
    title: 'Project: test it, fix it, set the measures',
    minutes: 13,
    goals: [
      'Test your plan with real people without leading them',
      'Recheck your numbers and your claims and fix what is wrong',
      'Write a measurement sheet that sets the baseline before the season',
    ],
    steps: [
      {
        say: 'You have a brief, a promotion and a pitch. Today you try to break them, because it is far cheaper to find a flaw on paper than at the gate.',
        board: {
          title: 'SM 201 · Lesson 15: Test and Improve',
          lines: [
            'Ask real people, the right way',
            'Recheck the numbers and the claims',
            'A measurement sheet with a baseline',
          ],
        },
      },
      { say: 'Find three to five real people who are like your fans: a parent, a classmate, a coach, a neighbor who goes to games.' },
      { say: 'Ten minutes each, in person or on a call. Thank them, and never pressure anyone to say yes.' },
      {
        say: 'How you ask matters more than whom you ask. A friendly question gets a friendly answer, and a friendly answer is no use to a planner.',
        board: {
          title: 'Ask without leading',
          lines: [
            'Weak: You would love this family night, right?',
            'Better: What would make you come to a game this month?',
            'Ask what they did last time, not what they might do',
            'Write down their words; do not defend the plan',
          ],
        },
      },
      {
        check: {
          ask: 'Which question will give you the most useful answer?',
          replies: ['Don’t you think this promotion is great?', 'Tell me about the last time you went to a game. What almost kept you home?', 'You would come, wouldn’t you?', 'Is my plan good?'],
          right: 1,
          why: 'It asks about real behavior and invites a story. Leading questions only collect a yes, and a yes from a friend does not predict who will show up.',
        },
      },
      { say: 'A handful of answers is not a statistic. Treat three of five saying yes as a hint, not a result, and say so in your notes.' },
      { say: 'Ask one person who does not follow the team. A stranger shows you what is confusing in the pitch faster than a fan does.' },
      { say: 'Even one honest minute from a local business owner is worth ten of your guesses. Say plainly that it is a student project.' },
      {
        solve: {
          title: 'Reading the answers',
          prompt: 'You asked 5 parents whether they would come to the family night. 3 said yes. What percent said yes?',
          answer: 60,
          unit: 'percent',
          accept: ['60%', '0.6'],
          hints: ['Divide the yes answers by the number you asked.', '3 ÷ 5, then multiply by 100.'],
          solution: 'Share who said yes = 3 ÷ 5 × 100 = 60 percent. With only five people, this is a hint and not a result.',
          after: 'Sixty percent of five people. Promising, but small. Keep asking.',
        },
      },
      {
        say: 'Now check your own work the way an editor would. Go line by line through the packet, and look for these five things.',
        board: {
          title: 'The self-check',
          lines: [
            'Do the numbers add up? Do every sum twice',
            'Is every guess labeled an estimate?',
            'Does each benefit have a number, a date and a report?',
            'Is anything promised that the team cannot deliver?',
            'Would a stranger understand it in two minutes?',
          ],
        },
      },
      {
        solve: {
          title: 'Recheck the promotion',
          prompt: 'Your tester says only about 100 extra fans would come to the $900 promotion, each worth $6. By how many dollars does the promotion fall short of paying for itself?',
          answer: 300,
          unit: 'dollars',
          accept: ['$300', '300.00'],
          hints: ['Gain from 100 extra fans: 100 × $6.', '600 against a cost of 900. Find the gap.'],
          solution: 'Gain = 100 × $6 = $600. Cost = $900. Shortfall = $900 − $600 = $300.',
          after: 'Three hundred dollars short. Find a sponsor to cover it, or cut the cost. Better now than after.',
        },
      },
      {
        check: {
          ask: 'The promotion is $300 short. Which fix keeps the plan honest?',
          replies: ['Raise your estimate of extra fans to 150 without evidence', 'Ask a sponsor to cover the $300, or cut the cost, then recalculate', 'Hide the cost in the pitch', 'Delete the break-even line'],
          right: 1,
          why: 'Change what you control, the cost or who pays, and run the sum again. Changing the estimate to fit the answer is how plans fool their own authors.',
        },
      },
      { say: 'Then set up the measuring before the season, not after. The most important cell on the sheet is the baseline, today’s number.' },
      { say: 'If the club never counts its crowd, suggest a simple tally at the gate. A clicker or a sheet of paper is enough to begin.' },
      {
        say: 'The measurement sheet is small. It is one page that tells anyone how you will know the plan worked, and what counts as an honest comparison.',
        board: {
          title: 'The measurement sheet',
          lines: [
            'Goal, as written in Lesson 13',
            'Baseline: last season’s or this season’s average so far',
            'The count: who counts, when and where',
            'The held-back comparison, if you can: a similar game',
            'The ROI sum, with the cost and the gain',
          ],
        },
      },
      {
        code: {
          title: 'What I changed',
          kind: 'write',
          prompt: 'Write three to five sentences about one real change you made after testing. Say what you heard, what you changed and which number moved because of it.',
          starter: 'Everyone loved my plan and I changed nothing.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says what was heard', uses: 'said|told|heard|feedback|asked|answered', flags: 'i' },
            { name: 'Says what changed', uses: 'changed|revised|cut|moved|raised|lowered|added|dropped', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'No “loved” or “perfect”', lacks: 'loved|perfect|nothing to change', flags: 'i' },
          ],
          hints: [
            'Quote or describe what one person told you in a sentence.',
            'Say the change you made, such as a lower cost, a new night or a smaller giveaway.',
            'Give the number that moved: break-even fans, cost or the goal itself.',
          ],
          solution: 'Two parents told me they would come to a family night, but not on a school night. I moved the promotion from a Wednesday game to the Saturday game. I also cut the giveaway from 500 items to 300, which lowered the cost from $900 to $600 and the break-even from 150 to 100 extra fans. That is a number I think the club can reach.',
          review: 'Look for what a real person said, a concrete change made because of it and a number that moved, with no claim that the plan was perfect.',
          after: 'That is exactly the story an interviewer wants to hear.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why you ask people about what they did last time rather than what they would do next time.',
          look: ['behavior', 'last time', 'leading', 'real'],
          model: 'People are bad at predicting and polite about plans. What they actually did last time is real behavior, so it tells me more about what will happen than a friendly yes to a question.',
        },
      },
      { say: 'Next time: finish the packet, put it in a form you can show, and learn to say it in a résumé and an interview.' },
    ],
    recap: [
      'Ask real people about what they did, not whether they like your plan. Treat three of five as a hint, never a result.',
      'Self-check line by line: sums done twice, guesses labeled, every benefit with a number, a date and a report, nothing the team cannot deliver.',
      'Change the cost or who pays, not the estimate. Set the baseline and the way you will count on a measurement sheet before the season.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded to get the answer the asker wants' },
      { term: 'feedback', means: 'what people tell you about your work, used to improve it' },
      { term: 'baseline', means: 'the starting number you will compare results against' },
      { term: 'self-check', means: 'reviewing your own work line by line for errors' },
      { term: 'shortfall', means: 'the amount by which a result falls below what is needed' },
    ],
    homework: {
      deed: 'Project step 3: test it with real people, fix it, write the measurement sheet',
      how: '1. Show your brief, promotion and pitch to three to five real people like your fans. Ask what they did last time and what would get them to a game. Do not defend the plan.\n2. Write down their answers and fix at least one thing, rechecking every sum.\n3. Write a one-page measurement sheet: goal, baseline, who counts and when, and the ROI sum.\n4. Save your notes and the revised pages. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sm201-16',
    title: 'Project: finish it, show it, say it',
    minutes: 13,
    goals: [
      'Assemble the project into one clean packet',
      'Write an honest résumé bullet and a short interview story from it',
      'Choose what to learn and do next in sport marketing',
    ],
    steps: [
      {
        say: 'This is the last lesson of SM 201. You have a plan, a pitch and a measurement sheet. Today they become something you can show to a real person.',
        board: {
          title: 'SM 201 · Lesson 16: Finish and Show',
          lines: [
            'Assemble the packet',
            'The résumé bullet and the interview story',
            'What to learn and do next',
          ],
        },
      },
      {
        say: 'Put it together in a fixed order. Whoever opens it should know what it is, what you want and what you did in the first thirty seconds.',
        board: {
          title: 'The packet, in order',
          lines: [
            'Cover: team, your name, date, one line on the goal',
            'Page 1: the brief, with the goal and two segments',
            'Page 2: the promotion and its break-even',
            'Page 3: the sponsor pitch',
            'Page 4: the measurement sheet, and what changed',
          ],
        },
      },
      { say: 'Save it as one PDF, with a clear file name like Season Plan – Millbrook Hawks. Read it once on a phone, since that is where it may be opened.' },
      { say: 'If the real club would like to see it, offer it as a gift and say you made it as a project. Someone who shows up with a plan is remembered.' },
      {
        check: {
          ask: 'You are about to share the packet with a hiring manager. What is the best last check?',
          replies: ['Make the font smaller so it fits', 'Read it start to finish on a phone, and fix typos, broken numbers and unlabeled guesses', 'Add clip art', 'Delete the measurement sheet'],
          right: 1,
          why: 'Typos and sloppy numbers cost trust faster than anything else. Reading it as the recipient will, on their device, finds what you stopped seeing.',
        },
      },
      { say: 'Next, the résumé. A project belongs there, if it is labeled truthfully. Say what it was, what you did, and one real number from it.' },
      {
        say: 'Start with a strong verb, say what you made, and give a number. Then label it for what it is, so no one thinks you ran a team’s marketing.',
        board: {
          title: 'A résumé bullet (honest)',
          lines: [
            'Start with a verb: designed, built, wrote, planned',
            'Say what: a one-season marketing plan for a youth club',
            'Add a number: a 100-fan break-even, a $25 CPM',
            'Label it: independent project, or class project',
          ],
        },
      },
      {
        code: {
          title: 'The résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet, one or two sentences, for your project. Begin with a strong verb, include a number and label it as a class or independent project.',
          starter: 'Responsible for marketing a local team and helped them grow.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Starts with a strong verb', uses: '^(Designed|Built|Planned|Wrote|Created|Developed|Drafted|Proposed|Analyzed|Prepared)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Labeled as a class or independent project', uses: 'class project|independent project|personal project|self-directed', flags: 'i' },
            { name: 'No “responsible for” or “helped”', lacks: 'responsible for|helped', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Designed or Planned, not a list of duties.',
            'Add one number that is true, such as the break-even fans or the CPM.',
            'Put “independent project” or “class project” in so the claim is honest.',
          ],
          solution: 'Designed a one-season marketing plan for a local youth soccer club (independent project), including a family-night promotion with a 100-fan break-even and a sponsor pitch priced at a $25 CPM.',
          review: 'Look for a strong opening verb, one true number, an honest label that it was a project, and no inflated claims of results or responsibility.',
          after: 'Short, honest and specific. An employer can ask about every word of it.',
        },
      },
      { say: 'Never claim a result you did not get. “Proposed a plan to raise attendance 15 percent” is true; “Raised attendance 15 percent” is not.' },
      {
        say: 'In an interview, tell the project as a story. People remember a story and forget a list. The usual shape is four short parts.',
        board: {
          title: 'The interview story: STAR',
          lines: [
            'Situation: a small club with a half-empty stand',
            'Task: a goal with a number and a date',
            'Action: what you planned, tested and fixed',
            'Result: the plan, what you learned, what is next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong?” What is the best answer?',
          replies: ['Nothing; the plan was perfect', 'The promotion was $300 short at first. I tested it, cut the cost and rechecked', 'That is private', 'Everything, and I quit'],
          right: 1,
          why: 'A real problem, what you did about it and what you learned shows judgment. Interviewers want people who find their own mistakes before the boss does.',
        },
      },
      { say: 'Then put the packet where it can be found: your résumé’s link, a portfolio page or a shared folder. Make sure the link opens without a login.' },
      { say: 'Keep the file, the notes and the feedback in one folder. When you apply for a job next year, you will want every number you worked out.' },
      {
        say: 'After SM 201, there are real next steps. The classes in this hall go deeper, and a real club always needs a hand.',
        board: {
          title: 'Where to go next',
          lines: [
            'SM 301: facilities, events and game-day operations',
            'SM 303: sport finance, budgets and sponsorship values',
            'Offer your packet to the real club, as a gift',
            'Volunteer at one event, then ask what they need next',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Tell your project as a 60-second story: the situation, your goal, what you did and one thing that went wrong and how you fixed it.',
          look: ['goal', 'tested', 'fixed', 'learned'],
          model: 'A small club had a half-empty stand, so I set a goal of raising average attendance from 800 to 920. I planned a promotion and a sponsor pitch, found my promotion was $300 short when I tested it, cut the cost, and wrote a measurement sheet so the club could check the result.',
        },
      },
      { say: 'That is SM 201. You can find a fan, price a night, write a pitch and prove it worked. Now go and do it for someone real.' },
    ],
    recap: [
      'The packet runs in a fixed order, cover, brief, promotion, pitch and measurement sheet, saved as one PDF and read on a phone before sharing.',
      'A résumé bullet starts with a strong verb, holds one true number and says it was a project. Never claim a result you did not get.',
      'Tell the project as a story: situation, task, action and result, including one real problem and how you fixed it.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to employers' },
      { term: 'résumé bullet', means: 'one short line on a résumé that says what you did and the result' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a story in an interview' },
      { term: 'independent project', means: 'work you chose and did yourself, outside a job' },
    ],
    homework: {
      deed: 'Project step 4: finish the packet, write a résumé bullet and tell it to someone',
      how: '1. Assemble the packet in the order from class and save it as one PDF with a clear file name.\n2. Read it on your phone and fix every typo and unlabeled guess.\n3. Write one honest résumé bullet and a four-sentence STAR story from it.\n4. Tell the story aloud to a real person, such as a friend or family member, and note one question they asked. Keep the PDF, the bullet and your notes. About 40 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A fan has bought a 20-game plan and scanned in at only 5 games. Which statement is the best reading of that fan?',
    replies: ['A loyal customer, since the plan is paid for', 'At risk of not renewing: the seats sat empty', 'A group buyer', 'A perfect target for a higher price'],
    right: 1,
    why: 'How a fan uses the tickets predicts renewal better than the payment already made. Call before the deadline and ask what got in the way.',
  },
  {
    ask: 'Last season a team had 3,000 full-season holders. This season 2,550 renewed. What is the renewal rate?',
    replies: ['75%', '80%', '85%', '90%'],
    right: 2,
    why: '2,550 ÷ 3,000 = 0.85, or 85 percent. Divide those who renewed by last year’s total, then multiply by 100.',
  },
  {
    ask: 'On the ticket ladder, which move makes the most sense for a fan who has only ever bought one single-game ticket?',
    replies: ['Offer a full-season plan at once', 'Offer a suite', 'Stop contacting them', 'Offer a small pack or a group night as the next step'],
    right: 3,
    why: 'Move fans one rung at a time. A small pack is a step the fan can say yes to, and it builds the habit that supports a bigger plan later.',
  },
  {
    ask: 'A team’s rival game sells out weeks ahead while a Tuesday game sells 40%. What does variable pricing say to do?',
    replies: ['Charge more for the rival game and less, or promote, the Tuesday game', 'Price both games the same', 'Charge less for the rival game', 'Cancel the Tuesday game'],
    right: 0,
    why: 'Price follows demand. High demand supports a higher price, and slow nights need a reason to come, because an unsold seat earns nothing.',
  },
  {
    ask: 'A bobblehead night normally draws 3,000 and draws 3,500 on the night. Each fan is worth $14. The gift costs $4 and goes to all 3,500. What is the net result?',
    replies: ['A $7,000 gain', 'Break-even', 'A $14,000 gain', 'A $7,000 loss'],
    right: 3,
    why: 'Extra fans: 500 × $14 = $7,000. Cost: 3,500 × $4 = $14,000. Net = −$7,000. Counting only the extra fans shows the promotion lost money.',
  },
  {
    ask: 'A fan reports a 40-minute wait to get out of the lot after the game. Which part of the experience is this?',
    replies: ['The gate', 'The concession stand', 'The exit and trip home', 'The pricing'],
    right: 2,
    why: 'The last step of the fan’s journey is leaving. It is often the weakest, and it is the memory fans take home and tell others about.',
  },
  {
    ask: 'A bank wants to sign up 500 new customers. Which benefit best fits that goal?',
    replies: ['A booth at games offering a free ticket for opening an account', 'A larger logo on the outfield wall', 'A thank-you note to the bank’s board', 'A picture of the team in the lobby'],
    right: 0,
    why: 'Only an activation that asks fans to act and can count results ties directly to new accounts. A bigger logo can’t be traced to a single customer.',
  },
  {
    ask: 'A sponsor pays $45,000 and its benefits add up to 1,800,000 impressions. What is the CPM?',
    replies: ['$20', '$25', '$30', '$40'],
    right: 1,
    why: 'CPM = 45,000 ÷ 1,800,000 × 1,000 = 0.025 × 1,000 = $25. That is the price per thousand impressions.',
  },
  {
    ask: 'Which phrase would a careful sponsorship proposal avoid?',
    replies: ['“Four student nights with 1,500 students expected”', '“A report within 30 days of the last game”', '“Great exposure all season”', '“A target of 300 new accounts”'],
    right: 2,
    why: '“Great exposure” can’t be checked. A sponsor trusts benefits that carry a number and a report, because it can hold you to them.',
  },
  {
    ask: 'An email with a promo code sold 600 tickets at $20. A held-back group suggests 200 of those would have sold anyway. The email cost $1,000. What is the ROI on the extra sales?',
    replies: ['700%', '1,100%', '1,200%', '2,000%'],
    right: 0,
    why: 'Extra sales = 400 × $20 = $8,000. ROI = (8,000 − 1,000) ÷ 1,000 × 100 = 700 percent. Counting all 600 would overstate it as 1,100 percent.',
  },
  {
    ask: 'A holder bought a 20-game plan and scanned in at 14 games. Using Core at 70 percent or more, Steady at 40–69 and At risk under 40, which segment is this holder?',
    replies: ['Steady', 'At risk', 'Lapsed', 'Core'],
    right: 3,
    why: '14 ÷ 20 = 0.70, which is exactly 70 percent. The rule says 70 percent or more is Core, so this holder is a core fan.',
  },
  {
    ask: 'A promotion costs $6,000 to run (made-up numbers). Each extra fan brings a net gain of $15. How many extra fans does it need to break even?',
    replies: ['300', '400', '450', '600'],
    right: 1,
    why: 'Break-even = cost ÷ net gain per extra fan = 6,000 ÷ 15 = 400 extra fans.',
  },
  {
    ask: 'A sign is seen by about 2,000 fans at each of 25 home games. How many impressions does it earn, counting every sighting?',
    replies: ['50,000', '25,000', '2,000', '75,000'],
    right: 0,
    why: '2,000 × 25 = 50,000 impressions. Many fans repeat, so the number of different people reached is lower; say which one you are quoting.',
  },
  {
    ask: 'A $30,000 sponsorship covers 30 games, shared evenly. Benefits were missed at 3 games. What is the value of the missed games to make good?',
    replies: ['$1,000', '$2,000', '$3,000', '$10,000'],
    right: 2,
    why: '$30,000 ÷ 30 = $1,000 a game. Three missed games = $3,000 of benefit to make good.',
  },
  {
    ask: 'An email went to 5,000 fans and 4 percent bought. A held-back group of similar fans bought at 3 percent. How many extra buyers did the email cause?',
    replies: ['40', '50', '150', '200'],
    right: 1,
    why: 'The lift is 4% − 3% = 1 percentage point. 1 percent of 5,000 = 50 extra buyers. The other 150 would have bought anyway.',
  },
  {
    ask: 'A group of 30 gets one free ticket for every 15 people. Tickets cost $20. What do they pay for tickets?',
    replies: ['$600', '$580', '$540', '$560'],
    right: 3,
    why: '30 people earn 2 free tickets, so they pay for 28. 28 × $20 = $560.',
  },
  {
    ask: 'A staff member offers to set off the postgame fireworks because he did it once at a family party. What is the right answer?',
    replies: ['Yes, experience counts', 'Yes, if he wears safety glasses', 'No: a licensed pyrotechnic crew with a permit and insurance does it', 'Yes, with the marketing intern as helper'],
    right: 2,
    why: 'Fireworks at a venue need licensed professionals, a permit and insurance. Marketing coordinates the date and the vendor but never fires anything.',
  },
  {
    ask: 'A sponsor was promised six emails and only five went out. Which line belongs in the sponsor report?',
    replies: ['Five of six emails went out, and here is the make-good and why it happened', 'Leave it out; the sponsor will not check', 'All six went out', 'The platform is to blame'],
    right: 0,
    why: 'Report the miss yourself, give the cause in a sentence and offer a make-good. A sponsor who hears it from you trusts the rest of your numbers.',
  },
  {
    ask: 'An email goes to 10,000 fans. 20 percent open it, 10 percent of those who open click, and 20 percent of those who click buy. How many buy?',
    replies: ['20', '200', '400', '40'],
    right: 3,
    why: 'Opens: 2,000. Clicks: 200. Buyers: 20 percent of 200 = 40.',
  },
  {
    ask: 'Your project plan for a local club was never adopted. Which résumé line is honest?',
    replies: ['Increased club attendance 15%', 'Designed a one-season marketing plan for a local club (independent project) aiming to raise attendance 15%', 'Managed marketing for a local club', 'Responsible for club growth'],
    right: 1,
    why: 'The plan was designed, not run. Honest wording says it was a project and states the aim, not an outcome that never happened.',
  },
];
