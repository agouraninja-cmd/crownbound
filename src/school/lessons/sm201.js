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
];
