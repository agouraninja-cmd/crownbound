// SM 101 — Foundations of Sport Management. Professor Rosalind Vanderkellen, the
// Front Office in the Clubhouse (stations: the demonstration table, the planning
// board; the salary cap chart and the stadium model; Priscilla the marketing
// intern). The first sport-management class: the segments of the sport industry,
// the organizations that run teams, leagues, schools and the rules of a sport,
// the three big revenue streams, and how people really get hired. U.S. sport as
// it is today; numbers in the worked examples are made up and say so. The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sm101-1',
    title: 'The sport industry: who earns what and how',
    minutes: 11,
    goals: [
      'Name the main segments of the sport industry and give an example of each',
      'Say who pays whom when a fan goes to a game',
      'Work out a team’s revenue per game from its attendance and spending',
    ],
    steps: [
      {
        say: 'Welcome to the Front Office, and to SM 101. I’m Professor Vanderkellen. I ran ticket offices for twenty years. Sit down, and let’s begin.',
        board: {
          title: 'SM 101 · Lesson 1: The Sport Industry',
          lines: [
            'The segments of the sport business',
            'Who pays whom on a game day',
            'Revenue per game, worked on paper',
          ],
        },
      },
      { say: 'Start with a game you might actually go to. You pay thirty dollars for a ticket. Where does that money go? Not only to the players.' },
      { say: 'Sport is an industry: many businesses, each making money from the same thing — people who care about a game.' },
      {
        say: 'Here are the segments. Almost every sport job is inside one of them.',
        board: {
          title: 'Segments of the sport industry',
          lines: [
            'Pro sport: teams and leagues, like the NFL or the NBA',
            'College and school sport: NCAA, conferences, high schools',
            'Recreation: youth leagues, gyms, running clubs, parks',
            'Goods: shoes, jerseys, equipment, video games',
            'Media and events: TV, streaming, venues, tournaments',
          ],
        },
      },
      { say: 'Pro sport is the part you see on TV. But look at how many people play: millions are in youth leagues, rec leagues and gyms, and that is a business too.' },
      { say: 'College and school sport is a huge segment in the U.S. Most countries don’t run their top sport through universities. We do.' },
      { say: 'Goods and services surround all of it: the company that makes the cleats, the one that cuts the turf, the one that sells the tickets online.' },
      { say: 'Sports betting is part of it too. In the U.S. it is legal in many states, regulated state by state, and leagues now take its sponsorship money.' },
      {
        check: {
          ask: 'A company that makes protective helmets for football players. Which segment is it in?',
          replies: ['Pro sport, because the NFL buys helmets', 'Recreation only', 'Goods and services', 'Media and events'],
          right: 2,
          why: 'It sells a product to teams and players of every level. That is the goods and services segment. It serves pro, school and youth sport alike.',
        },
      },
      {
        lab: {
          title: 'One fan, one game day',
          at: 0,
          intro: 'Come to the demonstration table. We are going to follow one fan through a game day and watch where each dollar lands.',
          steps: [
            {
              do: 'The fan parks the car',
              see: 'Parking is paid at the gate. Depending on the stadium, the money goes to the team, to the city that owns the lot, or to a company that runs it.',
            },
            {
              do: 'The fan buys a ticket',
              see: 'This is gate revenue. The team keeps most of it. In some leagues a share goes to the league or to the visiting team.',
            },
            {
              do: 'The fan buys a hot dog',
              see: 'Food is usually run by a concessionaire, a company with a contract to feed the stadium. It keeps part of each sale and pays the venue the rest.',
            },
            {
              do: 'The fan buys a team jersey',
              ask: 'Who shares in the price of a licensed jersey?',
              replies: ['Only the team that is named on it', 'The retailer, the maker, and the league and team through a license', 'Only the player whose name is on it'],
              right: 1,
              why: 'A league licenses its logos to a maker. The maker, the retailer and the league and team all share in a sale. Many leagues pool that licensing money among teams.',
            },
            {
              do: 'The fan watches the next game at home',
              see: 'This fan pays no one at the stadium for the broadcast, but the network pays the league for the right to show the game. That payment is called a media rights fee.',
            },
          ],
          record: 'In your own words: name three different businesses that earned money from this one fan.',
          after: 'One fan, five businesses. That is why sport management is a business degree, not a coaching degree.',
        },
      },
      {
        say: 'So the money comes from two directions. Fans pay directly. Companies pay to reach the fans.',
        board: {
          title: 'Who pays the sport business?',
          lines: [
            'Fans pay: tickets, food, jerseys, parking',
            'Media pays: TV and streaming rights to show the game',
            'Sponsors pay: to put their name in front of the fans',
            'Everyone pays the people who play: salaries, scholarships',
          ],
        },
      },
      { say: 'Costs come in two big piles. The first is talent: players, coaches, scouts. In pro sport that is often the largest cost by far.' },
      { say: 'The second pile is everything else: the stadium, the staff, the travel, the insurance, the marketing. Revenue minus cost is what is left.' },
      {
        say: 'Let’s practice with a made-up team. Every number here is invented, so we can learn the method.',
        board: {
          title: 'Revenue per game (made-up minor-league team)',
          lines: [
            'Attendance: 3,000 fans a game',
            'Average ticket: $20 per fan',
            'Concessions: $8 per fan',
            'Revenue per fan = ticket + concessions',
            'Revenue per game = fans × revenue per fan',
          ],
        },
      },
      {
        solve: {
          title: 'One home game’s revenue',
          prompt: 'The team averages 3,000 fans. Each pays an average $20 for a ticket and spends $8 more at concessions (the team keeps it all, to keep this simple). What is the revenue from one home game?',
          answer: 84000,
          unit: 'dollars',
          accept: ['$84,000', '84000'],
          hints: [
            'First find what one fan is worth: $20 + $8.',
            'One fan is worth $28. Multiply by the number of fans.',
          ],
          solution: 'Revenue per fan = $20 + $8 = $28. Revenue per game = 3,000 × $28 = $84,000. Tickets alone would be 3,000 × $20 = $60,000, so concessions add $24,000.',
          after: 'Managers do this sum for every game of the season, then try to move each number: more fans, a higher average ticket, more spending per fan.',
        },
      },
      {
        check: {
          ask: 'Attendance rises from 3,000 to 3,500 and nothing else changes. What happens to revenue per fan?',
          replies: ['It stays $28; only the total changes', 'It rises with attendance', 'It falls, because there are more people'],
          right: 0,
          why: 'Revenue per fan is what each fan spends on average. More fans raise the total revenue (3,500 × $28 = $98,000) but not each fan’s spending.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a team you follow. List three ways it earns money, and who pays each time.',
          example: 'Tickets — the fans pay. Broadcast rights — a TV network pays the league. Sponsor patch — a company pays the team.',
        },
      },
      { say: 'Next time, who owns the teams, who runs the leagues, and who is in charge of a school’s sports. See you then.' },
    ],
    recap: [
      'The sport industry has segments: pro, school and college, recreation, goods and services, and media and events.',
      'Fans pay directly for tickets, food and gear. Media companies and sponsors pay to reach the fans.',
      'Revenue per game is fans times revenue per fan. Managers try to move each number.',
    ],
    words: [
      { term: 'sport industry', means: 'all the businesses that make money from sport, from teams to shoe makers' },
      { term: 'revenue', means: 'money coming in, before any costs are taken out' },
      { term: 'gate revenue', means: 'money from selling tickets to a game' },
      { term: 'concessionaire', means: 'a company with a contract to sell food and drinks at a venue' },
      { term: 'licensing', means: 'letting a company use a team’s or league’s name and logo in exchange for a share of sales' },
      { term: 'media rights', means: 'the right to broadcast or stream games, sold by a team or league' },
    ],
    homework: {
      deed: 'Follow the money of one real game: list who gets paid at each step',
      how: 'Pick a game you attended or watched. On one page, list every business that earned money from it (the team, a network, the venue, a food vendor, a sponsor you saw). Next to each, write who paid them. Aim for at least six.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sm101-2',
    title: 'Teams, leagues, schools and governing bodies',
    minutes: 12,
    goals: [
      'Tell a team, a league, a conference and a governing body apart',
      'Explain how a school’s athletic department differs from a pro club',
      'Work out how many games a league’s schedule holds',
    ],
    steps: [
      {
        say: 'Last time we saw the money. Today, the organizations that collect it. Who owns what, and who answers to whom?',
        board: {
          title: 'Lesson 2: Who Runs Sport?',
          lines: [
            'Teams, leagues and conferences',
            'Schools and the NCAA',
            'Governing bodies of a sport',
            'How many games a league plays',
          ],
        },
      },
      { say: 'Start with the simplest unit, the team. A pro team is a business with an owner, a general manager, coaches, players and a front office.' },
      { say: 'The front office is everyone who is not on the field: ticket sales, sponsors, marketing, finance, operations. That is where most of our jobs are.' },
      { say: 'A team can’t play alone. So teams join a league: they agree on a schedule, rules and a brand, and share certain money.' },
      {
        say: 'Look at how the big American pro leagues work.',
        board: {
          title: 'The U.S. franchise model',
          lines: [
            'Teams are franchises: owners hold a place in the league',
            'A new team joins only if the owners vote it in',
            'A commissioner, hired by the owners, runs the league',
            'No relegation: a bad team stays in the league',
            'Much of the world’s soccer uses promotion and relegation',
          ],
        },
      },
      { say: 'Because membership is closed, a franchise is valuable. Owners protect that value by sharing some money, so a small-city team can still compete.' },
      { say: 'Many pro leagues also have minor leagues. In baseball, most minor-league teams are linked to a big-league club that supplies and develops its players.' },
      { say: 'Now schools. College sport in the U.S. is run through associations whose members are schools, not teams.' },
      {
        say: 'This is how college sport is arranged.',
        board: {
          title: 'College and school sport',
          lines: [
            'NCAA: schools are the members. Divisions I, II and III',
            'Division III schools give no athletic scholarships',
            'NAIA and junior colleges (NJCAA) are other associations',
            'Conference: a group of schools that play each other',
            'High schools: each state has its own athletic association',
          ],
        },
      },
      { say: 'An athletic department is part of a school. It has a mission beyond profit, but it still runs a budget, sells tickets and answers to a president.' },
      { say: 'The rules for paying college athletes are changing fast. When you read about them, check the date. What is true this year may not hold next year.' },
      {
        check: {
          ask: 'A group of eight universities schedule games against each other and sell a shared TV deal. What is that group?',
          replies: ['A franchise', 'A minor league', 'A governing body', 'A conference'],
          right: 3,
          why: 'A conference is a set of schools that play each other and often pool media money. A franchise is one team’s place in a league.',
        },
      },
      {
        say: 'The last kind of organization writes the rules of the sport itself, and does not sell the games.',
        board: {
          title: 'Governing bodies',
          lines: [
            'International federation: FIFA (soccer), World Athletics',
            'The IOC runs the Olympic Games',
            'In the U.S., a national governing body per sport',
            'Example: USA Swimming. Mostly nonprofit',
            'They set rules, pick national teams, grow the sport',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the organizations',
          at: 1,
          intro: 'Come to the planning board. Priscilla has pinned up four organizations, and I want each one in the right column.',
          steps: [
            {
              do: 'Pin the NFL',
              ask: 'The NFL: a league, a conference, or a governing body?',
              replies: ['A league of franchises', 'A conference of schools', 'A governing body'],
              right: 0,
              why: 'Its owners run a business that sells games, with a schedule and a commissioner. That is a pro league.',
            },
            {
              do: 'Pin the Big Ten',
              ask: 'The Big Ten is a group of universities that play each other. What is it?',
              replies: ['A pro league', 'A conference', 'A national governing body'],
              right: 1,
              why: 'It is a conference of schools, and its members are universities. Its teams also belong to the NCAA.',
            },
            {
              do: 'Pin USA Swimming',
              ask: 'USA Swimming writes the U.S. rules for the sport and picks national teams. What is it?',
              replies: ['A franchise', 'A conference', 'A national governing body'],
              right: 2,
              why: 'A national governing body sets rules, certifies events and fields national teams. It does not own pro teams or sell a league’s TV rights.',
            },
            {
              do: 'Pin your state’s high school association',
              see: 'Most states have one. It sets who may play, how many games a season holds and what happens when a school breaks a rule. Its members are the schools.',
            },
          ],
          record: 'In your own words: what is the difference between a league and a governing body?',
          after: 'Good sorting. A league sells the games. A governing body writes the rules. Some groups do both, so look at who the members are.',
        },
      },
      {
        check: {
          ask: 'A high school in Ohio wants to know who decides how many games its football team may play. Who is the most likely answer?',
          replies: ['The NFL', 'A national governing body for pro teams', 'FIFA', 'Its state high school athletic association'],
          right: 3,
          why: 'Each state has an association whose members are its schools. It sets the season length, who may play and what happens to rule breakers.',
        },
      },
      { say: 'Now a worked problem. A league’s schedule is a counting question, and managers solve it every spring.' },
      {
        solve: {
          title: 'Games in a season',
          prompt: 'A league has 30 teams. Each plays 82 games. Every game has two teams in it. How many games does the whole league play in a season?',
          answer: 1230,
          unit: 'games',
          hints: [
            'Total games played by teams = 30 × 82. But each game counts for two teams.',
            '30 × 82 = 2,460 team-games. Divide by 2.',
          ],
          solution: 'Each team plays 82 games, so the teams add up to 30 × 82 = 2,460 team-games. Each real game was counted once by each team, so divide by 2: 1,230 games. Each team has 41 at home.',
          after: '1,230 games means 1,230 nights of tickets, security, food and TV production. This is the inventory the business sells.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says the NCAA is basically a pro league for college kids. How would you answer?',
          look: ['schools', 'members', 'education', 'owners', 'conference'],
          model: 'Not really. The NCAA is an association whose members are schools, and the athletes are students. A pro league is a business run by team owners. The NCAA sets rules, and conferences run the schedules and sell their own media rights.',
        },
      },
      { say: 'Next time, we go deep on the three revenue streams: tickets, media and sponsors.' },
    ],
    recap: [
      'A team is a business. A league is teams that agree on a schedule and share some money. A conference is schools that play each other.',
      'In the U.S., pro leagues are closed franchises. College sport is run through associations whose members are schools.',
      'A governing body writes the rules of a sport and picks national teams. It is not the same as a league.',
    ],
    words: [
      { term: 'franchise', means: 'a team’s membership in a league, which owners can buy and sell' },
      { term: 'commissioner', means: 'the executive who runs a league for its owners' },
      { term: 'conference', means: 'a group of schools or teams that play each other regularly' },
      { term: 'NCAA', means: 'the association of U.S. colleges that sets rules for most college sport' },
      { term: 'governing body', means: 'an organization that writes the rules of a sport and runs its national or world events' },
      { term: 'front office', means: 'the business staff of a team, not the players or coaches' },
    ],
    homework: {
      deed: 'Draw the family tree of one team you follow',
      how: 'Pick a team. On a page, show who owns it, which league or conference it belongs to, and which governing body writes its sport’s rules. Add the name of its commissioner or athletic director.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sm101-3',
    title: 'Revenue streams: tickets, media, sponsors',
    minutes: 12,
    goals: [
      'Describe the three biggest revenue streams and the smaller ones',
      'Explain why different teams depend on different streams',
      'Calculate what share of a budget one stream makes up',
    ],
    steps: [
      {
        say: 'Today we open the books. A sport organization lives on a handful of revenue streams. Know them, and you can read any team’s business.',
        board: {
          title: 'Lesson 3: Revenue Streams',
          lines: [
            'Tickets and premium seating',
            'Media rights',
            'Sponsorship',
            'The smaller streams',
            'What share each one makes',
          ],
        },
      },
      { say: 'Stream one is the gate: ticket sales. This is the oldest stream, and the one a team controls most directly.' },
      { say: 'Tickets come in kinds. A season ticket is bought before the year starts, so the team has the cash early. A single-game ticket sells near the date.' },
      { say: 'Premium seating is the high end: suites, club seats. Companies and wealthy fans pay far more per seat, and often sign multi-year deals.' },
      {
        say: 'Stream two is media rights. A network or streaming service pays for the right to show the games.',
        board: {
          title: 'Media rights',
          lines: [
            'A TV network or streamer pays the league for the games',
            'Contracts run for several years',
            'National deals are shared among the teams in many leagues',
            'Local deals are kept by each team',
          ],
        },
      },
      { say: 'Why would a network pay? Live sport is one of the few things people still watch together, at the same time. That draws advertisers.' },
      {
        say: 'Stream three is sponsorship. A company pays to be linked with the team.',
        board: {
          title: 'Sponsorship',
          lines: [
            'Signage in the venue',
            'A logo on the jersey (a patch)',
            'Naming rights: the building carries a company’s name',
            'Official partner: “the official bank of the team”',
          ],
        },
      },
      { say: 'A sponsor is not giving a gift. It wants customers. So the team must show what the sponsor gets. Your SM 201 class goes deep on that.' },
      {
        check: {
          ask: 'A company pays $2 million a year to have its name on a stadium for ten years. Which stream is that?',
          replies: ['Ticket revenue', 'Media rights', 'Sponsorship, through naming rights', 'Concessions'],
          right: 2,
          why: 'Naming rights are a sponsorship deal. The company pays for its name to be linked with the building and the fans who go there.',
        },
      },
      { say: 'There are smaller streams too: concessions, parking, merchandise and licensing, and events like concerts held in the same stadium.' },
      {
        lab: {
          title: 'The stadium model',
          at: 0,
          intro: 'Come to the demonstration table. The stadium model is a scale replica. Point to a part, and tell me which revenue stream it feeds.',
          steps: [
            {
              do: 'Look at the gates and seating bowl',
              see: 'Thousands of seats sit in rings around the field. Every seat sold is gate revenue. The seats closest to the field and in the suites sell at the highest price.',
            },
            {
              do: 'Look at the signs around the field',
              see: 'Rows of company names ring the field. Every one of them is a sponsor paying to be seen by the crowd and by the camera.',
            },
            {
              do: 'Look at the camera deck',
              ask: 'The cameras on the deck feed TV and streaming. Which stream do they support?',
              replies: ['Gate revenue', 'Media rights', 'Concessions'],
              right: 1,
              why: 'Those cameras make the product a network pays to carry. Without them there is no media rights deal.',
            },
            {
              do: 'Predict what happens when the team gets very popular',
              ask: 'Wins pile up and fans want in. Which stream grows first, and fastest?',
              replies: ['Gate revenue and premium seating, then sponsors and media on renewal', 'Media rights, right away, because contracts rewrite themselves', 'None; popularity changes nothing for years'],
              right: 0,
              why: 'Demand shows up first in tickets. Sponsors and networks are on contracts, so the money rises when those deals come up for renewal.',
            },
          ],
          record: 'In your own words: which stream could a small-town team count on, and why?',
          after: 'Everything on that model earns in one of the streams. Keep a stadium in your mind when you read a budget.',
        },
      },
      { say: 'Teams do not lean on the streams equally. A big national league leans on media. A minor-league team leans on tickets and local sponsors.' },
      { say: 'A small college’s athletic department often leans on its school: money from the institution and student fees, not tickets.' },
      {
        say: 'To read a team’s mix, turn each stream into a share of the whole.',
        board: {
          title: 'Revenue mix (made-up team, in millions)',
          lines: [
            'Gate and premium seating: $15',
            'Media rights: $27',
            'Sponsorship: $12',
            'Everything else: $6',
            'Share = one stream ÷ total revenue × 100',
          ],
        },
      },
      {
        solve: {
          title: 'The media share',
          prompt: 'Use the board: gate $15 million, media $27 million, sponsorship $12 million, everything else $6 million. What percent of this team’s revenue comes from media rights?',
          answer: 45,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['45%'],
          hints: [
            'Add all four streams to get total revenue.',
            'Total is $60 million. Now compute 27 ÷ 60 × 100.',
          ],
          solution: 'Total revenue = 15 + 27 + 12 + 6 = $60 million. Media share = 27 ÷ 60 = 0.45, which is 45%. The other shares are gate 25%, sponsorship 20% and everything else 10%.',
          after: 'Forty-five percent from one source. If that contract ended, the team would have a big hole. That is concentration risk.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Team A earns 70% of its revenue from one sponsor. Team B earns 25% from each of four sources. Which is riskier?',
          replies: ['Team B, since it has more sources', 'Team A, because losing that sponsor would hit it hard', 'Neither; sources do not matter'],
          right: 1,
          why: 'Depending on one source is a risk. If it leaves, the team loses most of its income. Spreading revenue protects a business.',
        },
      },
      {
        note: {
          prompt: 'In a sentence or two: why does a team want more than one revenue stream?',
          example: 'If one source dries up, like a TV deal ending, the others can carry the team while it finds a replacement.',
        },
      },
    ],
    recap: [
      'The three big streams are tickets, media rights and sponsorship. Concessions, parking and merchandise are smaller ones.',
      'Different organizations lean on different streams: a big league on media, a minor-league team on tickets and local sponsors.',
      'A stream’s share is that stream divided by total revenue. Relying on one source is a risk.',
    ],
    words: [
      { term: 'premium seating', means: 'high-priced seats such as suites and club seats' },
      { term: 'season ticket', means: 'a ticket package for every home game, bought before the season' },
      { term: 'naming rights', means: 'a sponsor’s payment to put its name on a venue' },
      { term: 'revenue mix', means: 'how a team’s revenue splits among its streams' },
      { term: 'concentration risk', means: 'the danger of depending on one customer or one source of money' },
    ],
    homework: {
      deed: 'Estimate the revenue mix of one team from public information',
      how: 'Pick a college or minor-league team. From its website and one news story, find evidence for each stream: ticket prices, a TV or streaming deal, and sponsor logos. Rank the three streams from biggest to smallest, with one line of reasoning each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sm101-4',
    title: 'Careers and how people really get hired',
    minutes: 12,
    goals: [
      'Name the main jobs in a front office and what each does',
      'Describe how people usually get their first job in sport',
      'Write a short message that asks a professional for a conversation',
    ],
    steps: [
      {
        say: 'Last lesson of the class, and the one students want most: how do you actually get a job in sport? I will be honest with you.',
        board: {
          title: 'Lesson 4: Careers in Sport',
          lines: [
            'The jobs inside a front office',
            'How people really get hired',
            'Making a route into the business',
            'Asking for a conversation',
          ],
        },
      },
      { say: 'Here is what the work is. A front office is a set of departments, and each one has jobs at every level.' },
      {
        say: 'These are the main departments of a team or an athletic department.',
        board: {
          title: 'Departments and what they do',
          lines: [
            'Ticket sales: sell seats and season tickets',
            'Partnerships: sell sponsorships to companies',
            'Marketing and communications: promote, write, post',
            'Operations and events: run the game day, the venue',
            'Finance, analytics, and community relations',
          ],
        },
      },
      {
        say: 'In a college athletic department add two more: compliance, which keeps the school within the rules, and academic support for the athletes.',
        board: {
          title: 'Who is in a college athletic department',
          lines: [
            'Athletic director: runs the department, answers to the president',
            'Coaches and their staffs',
            'Compliance: keeps the school within the governing body’s rules',
            'Academic support: tutoring and eligibility for athletes',
            'Tickets, marketing, operations and development (fundraising)',
          ],
        },
      },
      { say: 'Players and coaches are a tiny fraction of the people in sport. Most careers are in these other departments.' },
      { say: 'Now the honest part. The pay at the start is often modest. The hours are long: game days are nights and weekends. And many people want these jobs.' },
      { say: 'So how do people get in? The most common first doors are internships, part-time game-day jobs and entry-level sales roles.' },
      { say: 'Ticket sales is the classic entry job. It is a hard job, and it is also how many people who now run sports businesses began.' },
      {
        check: {
          ask: 'Which first job gives a newcomer the best chance to learn the business and meet people?',
          replies: ['Waiting for a general manager posting', 'Applying only to the biggest team in the country', 'A game-day job or an internship, even a small one'],
          right: 2,
          why: 'Small, real jobs put you in the building, teach you how a game day works and put you in front of people who hire. Waiting or aiming only at the top rarely works.',
        },
      },
      {
        say: 'Here is how hiring really goes. Jobs get posted, but people also hire the person someone has already told them about.',
        board: {
          title: 'How people really get hired',
          lines: [
            '1. Do real work: volunteer, intern, work game days',
            '2. Meet people: ask for short informational conversations',
            '3. Show results: a résumé with numbers, not duties',
            '4. Apply to posted jobs, and follow up',
            '5. Stay in touch with everyone who helped',
          ],
        },
      },
      { say: 'An informational conversation is a short chat where you ask someone about their job. You are not asking for a job. You are asking for advice.' },
      { say: 'People in sport are used to this. Many of them remember a stranger who said yes to a short call early in their own careers.' },
      {
        check: {
          ask: 'An intern worked a season of home games. Which résumé line is the strongest?',
          replies: ['“Helped with promotions”', '“Worked hard on game days”', '“Ran a giveaway night that raised attendance from 1,900 to 2,400”'],
          right: 2,
          why: 'It shows what changed because of the person, in numbers. The others say only that the person was there.',
        },
      },
      { say: 'Results beat duties on a résumé. “Sold $12,000 in group tickets in one season” says more than “helped with ticket sales.”' },
      {
        lab: {
          title: 'Map a route into the business',
          at: 1,
          intro: 'Come to the planning board. Priscilla has drawn three starting points. Pick a path, and I will show you how it tends to go.',
          steps: [
            {
              do: 'Start with a student job in the athletic department',
              see: 'You learn game-day operations and meet the staff, coaches and people from outside organizations who visit. You can start while you are still in class.',
            },
            {
              do: 'Add a summer internship with a minor-league team',
              see: 'Small teams let interns do real work: tickets, promotions, social posts. You leave with a result you can put on a résumé and several people who know your name.',
            },
            {
              do: 'Choose the first full-time job',
              ask: 'A minor-league team offers a ticket sales job with low pay. A friend says wait for something better. Your best reply?',
              replies: ['Wait; the first job should be perfect', 'Take it, learn, and plan the next step within a year or two', 'Turn it down, because sales is beneath you'],
              right: 1,
              why: 'A first job is a way in. Sales teaches how revenue works. Many people in sport moved up from jobs like this one.',
            },
          ],
          record: 'In your own words: which first step could you take this semester?',
          after: 'No route is guaranteed. But every step on this board is real, and you can start the first one this month.',
        },
      },
      { say: 'Now you write. Your task: a short message to a professional in sport that asks for fifteen minutes. Make it easy to say yes.' },
      {
        code: {
          title: 'Ask for fifteen minutes',
          kind: 'write',
          prompt: 'Write a message to a ticket sales manager at a minor-league team you admire. Say who you are, say what you want (a 15-minute call, not a job), and thank them. Make it between 50 and 110 words.',
          starter: 'Hi, I really want to work in sports and I think I would be great. Can you get me a job at your team? Please let me know.',
          tests: [
            { name: '50 to 110 words', words: [50, 110] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Asks for a short call: names the minutes', uses: '\\b15\\b|fifteen|\\bminutes\\b', flags: 'i' },
            { name: 'Says who you are: a student or intern', uses: '\\b(student|intern|volunteer|class)\\b', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Does not ask for a job outright', lacks: 'get me a job|give me a job', flags: 'i' },
          ],
          hints: [
            'Open with your name and what you do: “I’m a sophomore studying sport management.”',
            'Ask for “15 minutes by phone to hear how you started,” and close with a thank-you.',
          ],
          solution: 'Hello Ms. Reyes. I’m Sam, a sophomore studying sport management, and I volunteer at our college’s home games. I admire how your team fills the stadium on weeknights. Could I have fifteen minutes by phone in the next few weeks? I would like to hear how you started in ticket sales and what you would do in my place. I am not asking for a job, only your advice. Thank you for considering it.',
          review: 'Look for: who the writer is, one specific reason for choosing this person, a small ask with a time limit, a clear statement that it is not a job request, and thanks.',
          after: 'That message respects her time, and that is what gets answers. Send a real one this week.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the name of one real person in sport you could ask for advice, and one question you would ask.',
          example: 'Our athletic director. “What did you do in your first two years that you would do again?”',
        },
      },
    ],
    recap: [
      'A front office has departments: ticket sales, partnerships, marketing, operations, finance and more. Players and coaches are a small part.',
      'People usually get in through internships, game-day work and entry-level sales, then move up as they show results.',
      'Ask for a short informational conversation, not a job. Be specific, brief and grateful.',
    ],
    words: [
      { term: 'entry-level job', means: 'a first full-time job in a field, usually with modest pay' },
      { term: 'internship', means: 'short, often part-time work for a student to learn a field' },
      { term: 'informational interview', means: 'a short talk where you ask a professional about their work and path' },
      { term: 'compliance', means: 'the office that makes sure a school follows its governing body’s rules' },
      { term: 'networking', means: 'building relationships with people in a field, over time' },
    ],
    homework: {
      deed: 'Send one real request for a 15-minute conversation',
      how: 'Find one person who works for a team, a school’s athletic department or a venue near you. Send the message you wrote today, edited for them, by email or LinkedIn. Note the date. Whether or not they answer, you have done what working professionals do.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company sells helmets to football teams at every level. Which segment of the sport industry is it in?',
    replies: ['Goods and services', 'Pro sport', 'Recreation', 'Governing bodies'],
    right: 0,
    why: 'It sells a product to teams and players, rather than running teams or games. That is the goods and services segment.',
  },
  {
    ask: 'A team averages 2,000 fans a game. Each pays $15 for a ticket and spends $5 on food. What is one game’s revenue, if the team keeps it all?',
    replies: ['$30,000', '$40,000', '$50,000', '$20,000'],
    right: 1,
    why: 'Revenue per fan is $15 + $5 = $20. Then 2,000 × $20 = $40,000.',
  },
  {
    ask: 'In the major U.S. pro leagues, what happens to a team that finishes last every year?',
    replies: ['It is dropped to a lower league', 'It is sold to the league’s fans', 'It stays in the league, because membership is closed', 'It is merged with the best team'],
    right: 2,
    why: 'The U.S. franchise model has no relegation. Owners hold a place in the league. Much of world soccer works differently, with promotion and relegation.',
  },
  {
    ask: 'Which description fits a conference such as the Big Ten?',
    replies: ['A league of pro franchises', 'A national governing body for one sport', 'A minor league tied to a big club', 'A group of schools that play one another and pool media money'],
    right: 3,
    why: 'A conference is made up of schools. Its members compete against each other and often sell their games together.',
  },
  {
    ask: 'A league has 20 teams. Each plays 38 games, and every game has two teams. How many games does the league play?',
    replies: ['760', '380', '190', '1,520'],
    right: 1,
    why: 'Teams add up to 20 × 38 = 760 team-games. Every real game is counted twice, once for each team, so divide by 2: 380.',
  },
  {
    ask: 'A bank pays a team to be its “official bank” and puts its logo on the scoreboard. Which stream is that money?',
    replies: ['Sponsorship', 'Gate revenue', 'Media rights', 'Concessions'],
    right: 0,
    why: 'The bank pays to be linked to the team and to be seen by fans. That is sponsorship.',
  },
  {
    ask: 'A team’s revenue is $40 million: $10 million from tickets, $20 million from media, $8 million from sponsors and $2 million from other sources. What share is media?',
    replies: ['25%', '40%', '60%', '50%'],
    right: 3,
    why: 'Media share is 20 ÷ 40 = 0.5, which is 50%. A team that depends on one stream for half its income carries concentration risk.',
  },
  {
    ask: 'What does a national governing body, such as USA Swimming, mainly do?',
    replies: ['Owns the pro teams of its sport', 'Sells its own TV rights to the networks', 'Writes the sport’s rules, certifies events and fields national teams', 'Hires coaches for every college'],
    right: 2,
    why: 'Governing bodies set rules and develop the sport. They differ from leagues, which are businesses that sell the games.',
  },
  {
    ask: 'Which of these is the strongest line on a résumé for a sport job?',
    replies: ['Helped with ticket sales', 'Responsible for many tasks', 'Hard worker who loves sports', 'Sold $12,000 in group tickets in one season'],
    right: 3,
    why: 'Employers hire for results. A number shows what you did and gives them something to ask you about. The other lines are duties and claims.',
  },
  {
    ask: 'You want to learn about a career in sport from someone who works in it. What is the best first message?',
    replies: ['Can you get me a job at your team?', 'Do you have any openings right now?', 'Could I have fifteen minutes by phone to hear how you started?', 'Please tell me everything about your job'],
    right: 2,
    why: 'A short, specific ask for advice is easy to say yes to. A request for a job puts the person on the spot, and a vague one is hard to answer.',
  },
];
