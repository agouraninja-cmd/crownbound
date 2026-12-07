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
      { say: 'Pro sport is the part you see on TV. But look at how many people play: millions are in youth leagues, rec leagues and gyms. That is a business too.' },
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sm101-5',
    title: 'Reading a revenue sheet: budget versus actual',
    minutes: 11,
    goals: [
      'Work out the variance between a budget and what really happened',
      'Split a gap into the two levers behind it: fans and spending per fan',
      'Spot the slips people make when they read a revenue sheet',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the ideas. Now we practice them on harder numbers until they feel automatic.',
        board: {
          title: 'Lesson 5: Reading a Revenue Sheet',
          lines: [
            'Budget versus actual',
            'Variance: the gap, with its sign',
            'Which lever moved: fans or spending',
            'The slips people really make',
          ],
        },
      },
      { say: 'In your first week in a front office, someone will hand you a revenue sheet. It has two columns: what we planned, and what happened.' },
      {
        say: 'Here is the made-up team from Lesson 1. The budget was written before the season.',
        board: {
          title: 'Budget versus actual (made-up, per game)',
          lines: [
            'Budget: 3,000 fans × $28 = $84,000',
            'Actual: 2,700 fans × $29 = $78,300',
            'Variance = actual − budget',
            '$78,300 − $84,000 = −$5,700',
            'Negative: under budget. Positive: over budget.',
          ],
        },
      },
      { say: 'Variance is just the gap, and the sign matters. Minus means we brought in less than we planned. Plus means more.' },
      { say: 'But the gap alone doesn’t tell your boss why. A good analyst splits it into levers. Revenue has two: how many fans came, and how much each spent.' },
      {
        say: 'Here is how to split it. Price the fan change at the budgeted spending, then the spending change at the actual fans.',
        board: {
          title: 'Splitting the gap into two levers',
          lines: [
            'Fans effect: (2,700 − 3,000) × $28 = −$8,400',
            'Spend effect: ($29 − $28) × 2,700 = +$2,700',
            'Total: −$8,400 + $2,700 = −$5,700',
            'The two effects must add up to the variance',
          ],
        },
      },
      { say: 'Read that out loud to a manager: attendance cost us eight thousand four hundred dollars a game. Better spending per fan won back twenty-seven hundred.' },
      { say: 'That sentence is useful. It tells the manager to work on attendance, not on prices. A bare minus five thousand seven hundred does not.' },
      {
        check: {
          ask: 'The budget for a game was $50,000. The actual revenue was $46,000. What is the variance?',
          replies: ['+$4,000', '−$4,000', '−$46,000', '+$96,000'],
          right: 1,
          why: 'Variance is actual minus budget: 46,000 − 50,000 = −4,000. Negative means under budget.',
        },
      },
      { say: 'Before you try one, check your habit. Many errors come from reading the wrong cell, not bad math, so say each number’s label as you use it.' },
      { say: 'Now you try one, on paper. Take your time, and use the two-step method: fans times fan spending, for each column.' },
      {
        solve: {
          title: 'How far short of budget?',
          prompt: 'Budget for one game: 2,500 fans × $24 each. Actual: 2,600 fans × $22 each. By how many dollars did the actual revenue fall short of the budget?',
          answer: 2800,
          unit: 'dollars',
          accept: ['$2,800', '2800', '-2800', '−2800'],
          hints: [
            'Work out each column first: fans times dollars per fan.',
            'Budget = 2,500 × 24 = $60,000. Actual = 2,600 × 22 = $57,200.',
          ],
          solution: 'Budget: 2,500 × $24 = $60,000. Actual: 2,600 × $22 = $57,200. The gap is 60,000 − 57,200 = $2,800 short. More fans came, but each spent $2 less.',
          after: 'Notice that attendance beat the plan and revenue still missed. That is why we split the gap.',
        },
      },
      {
        check: {
          ask: 'Attendance matched the budget exactly, yet revenue was $3,000 under budget. Which lever moved?',
          replies: ['Spending per fan fell', 'Attendance fell', 'The schedule had more games', 'No lever; this cannot happen'],
          right: 0,
          why: 'Revenue is fans times spending per fan. If fans matched the plan, the whole gap has to come from what each fan spent.',
        },
      },
      {
        say: 'Here are the slips I see most often, even from people who know the math. Check your own work against this list.',
        board: {
          title: 'Four common slips',
          lines: [
            'Comparing a per-game figure with a season total',
            'Reading the variance with the wrong sign',
            'Mixing an average with a total',
            'Leaving units off: dollars, thousands, per game',
          ],
        },
      },
      { say: 'The cure for most of them is one habit: write the unit next to every number. Dollars per game. Dollars per season. Fans per game.' },
      {
        solve: {
          title: 'The attendance you needed',
          prompt: 'The budget is $60,000 a game. This season each fan has spent only $20 on average. How many fans per game would it take to reach the budget?',
          answer: 3000,
          unit: 'fans',
          accept: ['3,000', '3000 fans'],
          hints: [
            'Revenue = fans × spending per fan. You know revenue and spending.',
            'Divide the budget by the spending: 60,000 ÷ 20.',
          ],
          solution: 'Fans needed = revenue ÷ spending per fan = 60,000 ÷ 20 = 3,000. That is 400 more than the 2,600 who came, so one lever alone may not fix it.',
          after: 'A manager would now ask: can we really find 400 more fans, or should we work on the spending instead?',
        },
      },
      {
        check: {
          ask: 'A sheet shows season revenue of $2,100,000 and a budget of $60,000. Can you compare the two directly?',
          replies: ['Yes; the season is far above budget', 'No; one is a season total and the other is per game', 'Yes, if you round them first', 'No; budgets are never in dollars'],
          right: 1,
          why: 'Always compare like with like. $60,000 is per game; $2,100,000 is for the season. Divide the season by the number of games, or multiply the budget.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two-step method for splitting a variance, in your own words.',
          example: 'Fans effect = change in fans × budgeted spend. Spend effect = change in spend × actual fans. They add up to the variance.',
        },
      },
    ],
    recap: [
      'Variance is actual minus budget. Minus means under budget, plus means over.',
      'Split any revenue gap into fans and spending per fan, so you can tell a manager which lever to work on.',
      'Compare like with like, check the sign, and write the unit next to every number.',
    ],
    words: [
      { term: 'budget', means: 'the plan for money in and money out, written before the season' },
      { term: 'actual', means: 'what really came in or went out' },
      { term: 'variance', means: 'actual minus budget; the size and direction of the gap' },
      { term: 'lever', means: 'one thing a manager can change to move a result, like attendance or spending per fan' },
      { term: 'per capita', means: 'for each person; here, each fan' },
    ],
    homework: {
      deed: 'Make a two-column budget-versus-actual page for a game of your choice',
      how: '1. Pick a team you follow and look up its recent home attendance and ticket price (the team site or a news story will do).\n2. Invent a budget of your own: fans and spending per fan.\n3. Compute budget, actual and variance, then split the gap into the fans effect and the spend effect.\n4. Check that the two effects add up to the variance, and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sm101-6',
    title: 'Break-even and the price of a ticket',
    minutes: 12,
    goals: [
      'Tell fixed costs from variable costs',
      'Calculate the attendance a game needs to break even',
      'Test whether a price rise really adds revenue',
    ],
    steps: [
      {
        say: 'Revenue is half the story. Today we practice with costs, and with the point where a game stops losing money.',
        board: {
          title: 'Lesson 6: Break-Even and Ticket Prices',
          lines: [
            'Fixed and variable costs',
            'Break-even attendance',
            'Does a price rise pay?',
            'Capacity is a ceiling',
          ],
        },
      },
      { say: 'Fixed costs do not change with the crowd: the stadium lease, salaries, insurance. Five hundred fans or five thousand, the bill is the same.' },
      { say: 'Variable costs grow with every fan: the food you sell, card fees, extra cleaning, a free giveaway item. No fan, no cost.' },
      {
        say: 'Here is the formula managers use. Every number is made up for this lesson.',
        board: {
          title: 'Break-even attendance (per game)',
          lines: [
            'Fixed cost per game: $45,000',
            'Revenue per fan: $28 · variable cost per fan: $10',
            'Profit per fan = 28 − 10 = $18',
            'Break-even = fixed ÷ profit per fan',
            '45,000 ÷ 18 = 2,500 fans',
          ],
        },
      },
      { say: 'Each fan contributes eighteen dollars toward the fixed bill. After 2,500 fans the bill is paid, and every fan beyond that is profit.' },
      { say: 'Break-even is a planning number. If your forecast is below it, you need lower costs, more revenue per fan, or a sponsor to fill the gap.' },
      { say: 'Some costs are in between. Part-time ushers are fixed if you hire the same crew every game, and variable if you call in more for a big crowd.' },
      { say: 'That means the labels depend on how you run the game. Decide the rule once, write it down, and apply it the same way to every game.' },
      {
        check: {
          ask: 'Fixed costs per game go up and nothing else changes. What happens to the break-even attendance?',
          replies: ['It falls', 'It stays the same', 'It rises', 'It cannot be known'],
          right: 2,
          why: 'A bigger fixed bill has to be covered by the same profit per fan, so more fans are needed. Break-even = fixed ÷ profit per fan.',
        },
      },
      {
        solve: {
          title: 'Your break-even',
          prompt: 'Fixed costs are $30,000 a game. Each fan brings $25 and costs $10 to serve. How many fans are needed to break even?',
          answer: 2000,
          unit: 'fans',
          accept: ['2,000', '2000 fans'],
          hints: [
            'Profit per fan is revenue per fan minus variable cost per fan.',
            'Profit per fan is $15. Divide the fixed cost by it.',
          ],
          solution: 'Profit per fan = 25 − 10 = $15. Break-even = 30,000 ÷ 15 = 2,000 fans. At exactly 2,000 the game neither makes nor loses money.',
          after: 'If you forecast 1,700 fans, you now know the size of the problem: 300 fans short.',
        },
      },
      {
        say: 'Now the question every owner asks: if we raise the ticket price, do we make more? It depends on how many fans we lose.',
        board: {
          title: 'Does a price rise pay? (tickets only)',
          lines: [
            'Today: 3,000 fans × $20 = $60,000',
            'Proposal: $22, with 2,800 fans expected',
            'New: 2,800 × $22 = $61,600',
            'Gain on tickets: +$1,600',
            'But fewer fans also buy less food',
          ],
        },
      },
      { say: 'The last line matters. Ticket revenue alone can mislead you. Fewer fans also means fewer hot dogs, and a half-empty look that sponsors dislike.' },
      { say: 'So a real price test uses everything a fan brings. Add the tickets and the food and the parking, then compare the old plan with the new one.' },
      {
        solve: {
          title: 'Is the price rise worth it?',
          prompt: 'Today: $25 tickets and 2,000 fans. Proposal: $27 tickets and 1,900 fans expected. How many dollars more (or less) does the new plan earn from tickets? Give a plus amount as a plain number.',
          answer: 1300,
          unit: 'dollars',
          accept: ['$1,300', '+1300', '+$1,300'],
          hints: [
            'Work out ticket revenue before and after: price times fans.',
            'Before: 2,000 × 25 = 50,000. After: 1,900 × 27 = 51,300.',
          ],
          solution: 'Before: 2,000 × $25 = $50,000. After: 1,900 × $27 = $51,300. The change is +$1,300 from tickets. Then ask what the 100 lost fans would have spent on food.',
          after: 'Good. If those 100 fans would have spent more than thirteen dollars each, the price rise loses money overall.',
        },
      },
      {
        say: 'One more limit. You cannot sell more seats than you have. Capacity sets a ceiling on revenue, however high the demand.',
        board: {
          title: 'Capacity is a ceiling',
          lines: [
            'Most revenue = seats × revenue per fan',
            'At 2,000 seats: 2,000 × $28 = $56,000',
            'Break-even of 2,500 fans needs 2,500 seats',
            'The fix: cut costs or raise revenue per fan',
          ],
        },
      },
      {
        check: {
          ask: 'A stadium holds 2,000 and break-even is 2,500 fans. Which statement is true?',
          replies: ['A sellout would still lose money on these numbers', 'A sellout breaks even', 'Raising attendance fixes it', 'Capacity does not matter'],
          right: 0,
          why: 'Even a full house of 2,000 is under break-even. Something else has to change: costs, price, or revenue per fan from food and sponsors.',
        },
      },
      {
        check: {
          ask: 'Which of these is a variable cost for a game?',
          replies: ['Stadium insurance', 'The head coach’s salary', 'The cost of hot dogs sold', 'The annual stadium lease'],
          right: 2,
          why: 'Food costs rise with each fan who buys. Insurance, salaries and a lease are paid whatever the crowd is.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In one sentence, tell a friend why the break-even number matters before a season starts.',
          example: 'It tells the team how many fans it needs before the first game, so it can plan sales, prices and costs early.',
        },
      },
    ],
    recap: [
      'Fixed costs stay the same whatever the crowd; variable costs grow with each fan.',
      'Break-even attendance is fixed cost divided by profit per fan, where profit per fan is revenue minus variable cost.',
      'Test a price rise on all the money a fan brings, and remember capacity is a ceiling.',
    ],
    words: [
      { term: 'fixed cost', means: 'a cost that stays the same however many fans come' },
      { term: 'variable cost', means: 'a cost that rises with each fan or each sale' },
      { term: 'break-even', means: 'the point where revenue equals cost: no profit and no loss' },
      { term: 'capacity', means: 'the most people a venue can hold' },
      { term: 'margin', means: 'what is left of each sale after its variable cost' },
    ],
    homework: {
      deed: 'Find the break-even attendance for a pretend game and test a price rise',
      how: '1. Choose a local team or school game. Look up its ticket price and rough capacity.\n2. Invent fixed costs per game and a variable cost per fan, and write down that they are assumptions.\n3. Compute the break-even attendance and say whether it fits under capacity.\n4. Try a $2 price rise with 5% fewer fans and note whether ticket revenue goes up.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sm101-7',
    title: 'Judging a sponsorship offer: cost per thousand',
    minutes: 12,
    goals: [
      'Calculate cost per thousand impressions for an offer',
      'Work out what a sponsor pays for each customer it wins',
      'Explain why numbers must be honest estimates, not hopes',
    ],
    steps: [
      {
        say: 'In Lesson 3 you met sponsorship. Today you price a real offer, the way a sponsor’s buyer would. Priscilla’s pitches all start with one question.',
        board: {
          title: 'Lesson 7: Judging a Sponsorship Offer',
          lines: [
            'Impressions and cost per thousand',
            'Cost per customer',
            'Estimates are not facts',
            'What a sponsor really asks',
          ],
        },
      },
      { say: 'The question is: what do I get for my money? To answer, a team has to count, and a sponsor has to compare.' },
      { say: 'An impression is one person seeing a message once. A fan who walks past a sign counts as one. Teams almost always estimate impressions.' },
      {
        say: 'Buyers compare offers with one number, called CPM. M is the Roman numeral for a thousand. It is the cost for each thousand impressions.',
        board: {
          title: 'CPM: cost per thousand impressions',
          lines: [
            'CPM = cost ÷ (impressions ÷ 1,000)',
            'Offer A: $4,500 for 90,000 impressions',
            '90,000 ÷ 1,000 = 90 thousands',
            'CPM = 4,500 ÷ 90 = $50',
            'Offer B: $3,000 for 120,000 gives $25',
          ],
        },
      },
      { say: 'Lower CPM means cheaper exposure. But cheaper is not the same as better, and a smart buyer knows it.' },
      { say: 'Radio, social posts and signs can all be priced this way. CPM lets a buyer line up very different things on one scale before deciding.' },
      { say: 'A sign that fans glance at is worth less than a name read aloud in a contest the whole crowd joins. Attention matters as much as the count.' },
      { say: 'That is why partnerships staff talk about activation: not just a logo on a wall, but something fans do, like a contest, a giveaway or a prize.' },
      {
        say: 'So a second question follows: how many customers did it bring? That gives a second number.',
        board: {
          title: 'Cost per customer',
          lines: [
            'Cost per customer = cost ÷ customers won',
            '$4,500 ÷ 30 customers = $150 each',
            'Is a customer worth more than $150 to the sponsor?',
            'If one brings $400 of profit, the deal paid',
          ],
        },
      },
      { say: 'To count customers, give fans something to use: a coupon, a QR code, or a promo code. Tracking turns an impression into a number.' },
      { say: 'Be careful with the order of the count. People who use a code are not all new customers, so count only those who bought, not those who looked.' },
      {
        check: {
          ask: 'An offer costs $2,000 for 40,000 impressions. What is its CPM?',
          replies: ['$50', '$20', '$0.05', '$80'],
          right: 0,
          why: '40,000 impressions is 40 thousands. CPM = 2,000 ÷ 40 = $50.',
        },
      },
      {
        solve: {
          title: 'Your CPM',
          prompt: 'A sponsor is offered 150,000 estimated impressions for $3,000. What is the CPM, in dollars?',
          answer: 20,
          unit: 'dollars',
          accept: ['$20', '20.00'],
          hints: [
            'First turn the impressions into thousands: divide by 1,000.',
            '150,000 is 150 thousands. Divide the cost by 150.',
          ],
          solution: '150,000 ÷ 1,000 = 150 thousands. CPM = 3,000 ÷ 150 = $20.',
          after: 'Twenty dollars per thousand. Whether that is a good price depends on who those thousand people are.',
        },
      },
      {
        check: {
          ask: 'Offer A has a CPM of $50 and Offer B has $25. Which statement is the most careful?',
          replies: ['B is always the better buy', 'A is better because it costs more', 'B is cheaper per thousand, but ask who sees it and what it brings', 'CPM does not matter'],
          right: 2,
          why: 'CPM compares price only. A careful buyer also asks how attentive the audience is and how many customers each offer actually produces.',
        },
      },
      {
        solve: {
          title: 'Your cost per customer',
          prompt: 'A sponsor pays $6,000 for a season. Forty fans used its fan code and 25 of them became customers. What is the cost per customer?',
          answer: 240,
          unit: 'dollars',
          accept: ['$240'],
          hints: [
            'Which count do you divide by: fans who used the code, or customers won?',
            'Customers won: 25. Divide 6,000 by 25.',
          ],
          solution: 'Cost per customer uses customers won, not code users: 6,000 ÷ 25 = $240.',
          after: 'If a customer is worth $300 of profit, the sponsor has made money. If not, it will not come back.',
        },
      },
      {
        say: 'Last, honesty. Every number you give a sponsor is a promise they will check. A good team tells the truth, even when it is smaller.',
        board: {
          title: 'Honest numbers',
          lines: [
            'Use average attendance, not your best night',
            'Say “estimated” when it is an estimate',
            'Keep the source: a count, a scan or a survey',
            'Under-promise, then report what you delivered',
          ],
        },
      },
      {
        check: {
          ask: 'A team tells a sponsor to expect “at least 90,000 impressions,” using only its best-attended games. What is wrong?',
          replies: ['Nothing; it is a good pitch', 'It is overstated; use average attendance and say it is an estimate', 'It should be higher', 'Sponsors never check'],
          right: 1,
          why: 'Using only the best nights overstates the result. A sponsor who gets less than promised will not renew, and may say so to others.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two questions a sponsor really asks, in your own words.',
          example: 'How many people will see it, at what price? And how many of them become my customers?',
        },
      },
    ],
    recap: [
      'CPM is cost divided by thousands of impressions. Lower is cheaper, but it is not the whole story.',
      'Cost per customer divides the cost by customers won, which shows whether the deal paid for the sponsor.',
      'Give honest estimates from average attendance, label them as estimates, and report what you delivered.',
    ],
    words: [
      { term: 'impression', means: 'one person seeing a message one time' },
      { term: 'CPM', means: 'cost per thousand impressions; a price for comparing offers' },
      { term: 'activation', means: 'what a sponsor and team do to bring the sponsorship to life, like a contest or a giveaway' },
      { term: 'promo code', means: 'a word or code a customer uses so the sponsor can count who came from the deal' },
      { term: 'conversion', means: 'a person who sees an offer and then becomes a customer' },
    ],
    homework: {
      deed: 'Price two sponsorship offers for a local team and compare them',
      how: '1. Look at a local team’s game or website and note two places a sponsor could appear (a field banner and a social post, say).\n2. Estimate impressions for each from attendance or follower counts, and mark them as estimates.\n3. Invent a fair price for each, then compute the CPM.\n4. Write two sentences saying which you would buy and what else you would ask.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sm101-8',
    title: 'Checking your own numbers before anyone else does',
    minutes: 11,
    goals: [
      'Estimate an answer first so you can catch a slipped decimal',
      'Check that parts add up to their whole',
      'Write a short note that states a number and how you checked it',
    ],
    steps: [
      {
        say: 'Every analyst makes arithmetic mistakes. The good ones catch them before the boss does. Today is how.',
        board: {
          title: 'Lesson 8: Check Your Own Numbers',
          lines: [
            'Estimate first, then compare',
            'Do the parts add up?',
            'Label every number',
            'Say your assumptions out loud',
          ],
        },
      },
      { say: 'Check one: estimate before you calculate. Round the numbers and guess the answer. If your result is far from the guess, stop and look.' },
      {
        say: 'Watch an estimate catch an error. The sheet says 2,400 fans at $26 each.',
        board: {
          title: 'Round and compare',
          lines: [
            '2,400 fans × $26 each',
            'Round: about 2,500 fans × $25 = $62,500',
            'The answer should be near $62,000',
            'The exact answer is $62,400, so it agrees',
            'A sheet that says $6,240 has slipped a zero',
          ],
        },
      },
      { say: 'It takes ten seconds. It catches an extra zero, a slipped decimal point, and a formula that points at the wrong cell.' },
      { say: 'You need no calculator for this. Round each number to one or two digits you can multiply in your head, and keep the same units.' },
      { say: 'Check two: do the parts add up? If tickets, media and sponsors are all the streams a team has, their shares must add to one hundred percent.' },
      { say: 'The same goes for money. If a budget says $400,000 total, the lines under it must sum to $400,000, no more and no less.' },
      {
        say: 'Check three: add things two ways. Add the rows, then add the columns. Both must give the same grand total.',
        board: {
          title: 'Add it two ways',
          lines: [
            'Rows: tickets + media + sponsors, game by game',
            'Columns: the season total of each stream',
            'Both ways must give the same grand total',
            'If they differ, one cell is wrong. Find it.',
          ],
        },
      },
      {
        check: {
          ask: 'A sheet says 1,900 fans × $31 = $5,890. What is the best first move?',
          replies: ['Send it; the sheet did the math', 'Estimate: 2,000 × 30 is about $60,000, so $5,890 looks wrong', 'Change the 31 to 3.1', 'Delete the row'],
          right: 1,
          why: 'A quick round-and-guess shows the answer should be near $60,000. The true figure is $58,900; the sheet dropped a digit.',
        },
      },
      {
        solve: {
          title: 'The missing share',
          prompt: 'An intern’s chart shows tickets 35%, media 45% and sponsors 15%, with no other streams. What percent is missing?',
          answer: 5,
          unit: 'percent',
          accept: ['5%', '5 percent'],
          hints: [
            'Add the shares you have.',
            '35 + 45 + 15 = 95. A whole is 100.',
          ],
          solution: '35 + 45 + 15 = 95. The whole must be 100, so 5% is missing. The intern left out a stream, or a share is wrong.',
          after: 'Exactly. Never trust a chart whose parts do not make a whole.',
        },
      },
      {
        say: 'Check four: label everything. A number with no label is a number people argue about. Put the unit and the status next to it.',
        board: {
          title: 'Label every number',
          lines: [
            'Dollars or thousands? Per game or per season?',
            'Which season or date?',
            'Actual, budget or estimate?',
            'Put assumptions in one block anyone can see',
          ],
        },
      },
      {
        check: {
          ask: 'The row totals of your sheet add to $400,000 and the column totals add to $410,000. What do you do?',
          replies: ['Use the bigger one', 'Average the two', 'Hunt until both agree, because one cell is wrong', 'Round both to $400,000'],
          right: 2,
          why: 'Two ways of adding the same numbers must match. A difference proves an error somewhere, so find it before the sheet goes anywhere.',
        },
      },
      { say: 'When you find a mistake, fix one thing at a time. Keep a copy of the old version, and write down what you changed and why.' },
      { say: 'Why keep the old copy? Because the next person to open the sheet may ask why a number changed, and you will want to show them exactly what you did.' },
      {
        solve: {
          title: 'The slipped decimal',
          prompt: 'An intern’s sheet says 3,200 fans × $15 = $4,800 for one game. What is the correct revenue?',
          answer: 48000,
          unit: 'dollars',
          accept: ['$48,000'],
          hints: [
            'Estimate: 3,000 × 15 is about $45,000.',
            '3,200 × 15 = 3,000 × 15 + 200 × 15 = 45,000 + 3,000.',
          ],
          solution: '3,200 × 15 = 45,000 + 3,000 = $48,000. The sheet lost a digit, so it showed ten times too little.',
          after: 'Good. Now you will write the note that goes with a checked number.',
        },
      },
      {
        say: 'A checked number should travel with a note. It says the number, how you checked it, and what you assumed. Write one now.',
      },
      {
        code: {
          title: 'The note that goes with the number',
          kind: 'write',
          prompt: 'Write a note of three to five sentences to your manager. Give the revenue per game of $62,400, say how you checked it, and name one assumption. Keep it between 40 and 100 words.',
          starter: 'Revenue is fine. I did not really check it.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'States the number: 62,400', uses: '62,400' },
            { name: 'Says how you checked: round, estimate or added', uses: 'check|rounded|estimate|added', flags: 'i' },
            { name: 'Names an assumption', uses: 'assum', flags: 'i' },
            { name: 'No hedging like “probably”', lacks: 'probably|i think|maybe', flags: 'i' },
          ],
          hints: [
            'Open with the number and where it comes from: 2,400 fans at $26.',
            'Say how you checked it, such as rounding to 2,500 fans at $25, then name one assumption.',
          ],
          solution: 'Revenue per game is $62,400, based on 2,400 fans at $26 each. I checked it by rounding to 2,500 fans at $25, which gives about $62,500, so the two agree. I also added the ticket and food columns two ways and got the same total. My main assumption is that attendance stays near the 2,400 average. Tell me if you want the figures split by month.',
          review: 'Look for: the number stated plainly, a real check named (rounding, adding two ways), one clear assumption, and no hedging.',
          after: 'That is the note a manager trusts: the number, the check, the assumption.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you would check a revenue number before sending it to your boss.',
          look: ['estimate', 'round', 'add', 'label'],
          model: 'First I estimate the answer by rounding, and compare. Then I check that the parts add up to the whole, and add the rows and columns both ways. I label units and say what is assumed.',
        },
      },
    ],
    recap: [
      'Estimate first by rounding, then compare it with your answer; a big gap means a slip.',
      'Parts must add up to the whole, and rows and columns must give the same total.',
      'Label every number, state your assumptions, and send a checked number with a short note.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that an answer is reasonable before you trust it' },
      { term: 'estimate', means: 'a rough answer found by rounding, used to catch big mistakes' },
      { term: 'reconcile', means: 'to make two ways of adding the same numbers agree' },
      { term: 'assumption', means: 'something you treat as true without proof, written down so others can question it' },
    ],
    homework: {
      deed: 'Check three numbers from a real team’s page and write the note',
      how: '1. Find a team or school page with attendance and a ticket price.\n2. Compute one game’s ticket revenue, and estimate it first by rounding.\n3. Add the figures two ways for a three-game total.\n4. Write a note of three to five sentences stating the number, how you checked it and one assumption.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sm101-9',
    title: 'On the job: renewing season tickets',
    minutes: 12,
    goals: [
      'Calculate a renewal rate and the number of renewals a goal needs',
      'Name the tools and rules of a ticket sales office',
      'Write a renewal email that is honest and easy to answer',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is one real case, with the real tools of the trade, and something you hand to another person.',
        board: {
          title: 'Lesson 9: A Renewal Season',
          lines: [
            'The case: 400 season-ticket holders',
            'The tools of a ticket office',
            'Renewal rate and the goal',
            'Rules: honesty, privacy, consent',
          ],
        },
      },
      { say: 'Today you are a ticket sales account executive for a minor-league team. Last year it had 400 season-ticket holders. Renewals open in six weeks.' },
      { say: 'Your manager says one sentence: get us to 85 percent. Let’s see what that means in work, one step at a time.' },
      {
        say: 'First, the tools. A ticket office runs on a few of them, and every one is a skill you can list on a résumé.',
        board: {
          title: 'The tools of a ticket office',
          lines: [
            'Ticketing system: every account, seat and payment',
            'CRM: customer relationship software; calls and notes',
            'Spreadsheet: an export to sort and track a list',
            'Email and phone, with a script',
          ],
        },
      },
      { say: 'The ticketing system knows who holds which seats and who has paid. The CRM remembers the story: who you called, what they said, when to call back.' },
      {
        say: 'Now the number your boss watches. Renewal rate is the share of last year’s holders who sign up again.',
        board: {
          title: 'Renewal rate (made-up team)',
          lines: [
            'Last year: 400 holders',
            'Renewed so far: 320',
            'Rate = 320 ÷ 400 = 0.80 = 80%',
            'Goal 85%: 0.85 × 400 = 340 renewals',
            'Gap: 340 − 320 = 20 more accounts',
          ],
        },
      },
      { say: 'Twenty accounts. That is a manageable list, not a mountain. Good managers turn a percent into a number of people before anyone starts calling.' },
      { say: 'Keep the list in a spreadsheet with one row per account: name, last call, what they said, and the next step. Then nobody is called twice by mistake.' },
      { say: 'Do not call everyone equally. Start with holders who came often but have not renewed, and those whose payment failed. They are likeliest to say yes.' },
      {
        check: {
          ask: '250 of 400 holders have renewed. What is the renewal rate?',
          replies: ['62.5%', '25%', '40%', '150%'],
          right: 0,
          why: 'Rate = renewed ÷ last year’s holders = 250 ÷ 400 = 0.625, which is 62.5%.',
        },
      },
      {
        solve: {
          title: 'How many renewals to hit the goal?',
          prompt: 'Last year there were 500 season-ticket holders. The goal is an 85% renewal rate. How many accounts must renew?',
          answer: 425,
          unit: 'accounts',
          accept: ['425 accounts'],
          hints: [
            'Turn the percent into a decimal: 85% is 0.85.',
            'Multiply: 0.85 × 500.',
          ],
          solution: '85% as a decimal is 0.85. 0.85 × 500 = 425 accounts must renew.',
          after: 'If 390 have renewed so far, you now know your list: 35 accounts.',
        },
      },
      { say: 'On a call, listen first. Ask what they enjoyed, then what makes them hesitate: price, the schedule, parking, a kid who has outgrown the games.' },
      {
        say: 'Your office also has rules. They protect the customer and the team, and breaking them is how people lose jobs.',
        board: {
          title: 'Rules of the ticket office',
          lines: [
            'Tell the truth about price, seats and what is left',
            'Never invent “only a few seats left”',
            'Customer lists are the team’s: keep them private',
            'Email: honor the unsubscribe link (CAN-SPAM, U.S.)',
            'Phone: follow Do Not Call rules and team policy',
          ],
        },
      },
      {
        check: {
          ask: 'A holder asks if prices will rise next year. You do not know yet. What is the best reply?',
          replies: ['“No, prices never change.”', '“Yes, by 10%.”', '“I don’t know yet. I’ll find out and email you by Friday.”', '“Please stop asking.”'],
          right: 2,
          why: 'Honesty beats a guess. Saying you will find out, and then doing it by the day you named, builds the trust that renewals depend on.',
        },
      },
      {
        solve: {
          title: 'What the gap is worth',
          prompt: 'Each season-ticket account pays $600 a year. You lift the renewal rate from 80% to 85% on 400 holders. How many more dollars come in?',
          answer: 12000,
          unit: 'dollars',
          accept: ['$12,000'],
          hints: [
            'How many more accounts is five points of 400?',
            '5% of 400 is 20 accounts. Multiply by $600.',
          ],
          solution: '5% of 400 = 20 more accounts. 20 × $600 = $12,000.',
          after: 'Twelve thousand dollars from twenty conversations. That is a number you can quote in a review.',
        },
      },
      { say: 'Now the result you hand someone: the renewal email. It should be short, warm and easy to answer. Write one for a holder who came to few games.' },
      {
        code: {
          title: 'The renewal email',
          kind: 'write',
          prompt: 'Write a renewal email of 60 to 120 words to a holder who came to few games. Thank them, name one change that might suit them, ask for an answer by a date, and offer a call. No pressure tricks.',
          starter: 'Renew now or lose your seats forever!!! Last chance.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Asks for an answer by a date', uses: '\\b(by|before)\\b', flags: 'i' },
            { name: 'Offers a call or a talk', uses: 'call|phone|talk', flags: 'i' },
            { name: 'No pressure tricks', lacks: 'last chance|act now|hurry|forever|only \\d+ (seats|left)', flags: 'i' },
          ],
          hints: [
            'Start by thanking them for last season, then say one thing that is changing, such as more Friday games.',
            'Ask for an answer “by April 15” and offer ten minutes by phone.',
          ],
          solution: 'Hello Dana, thank you for being a season-ticket holder last year. I noticed you made it to a few games, and I want to be useful. Next season we are adding six Friday home games, which may fit your week better. Could you let me know by April 15 whether you would like to renew? If you have questions about price or seats, I am happy to talk by phone for ten minutes. Thank you again for supporting the team.',
          review: 'Look for: a warm thank-you, one specific reason that fits this person, a clear date, an offer to talk, and no pressure or false scarcity.',
          after: 'That email respects the reader, and respect is what keeps customers for years.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three questions you would ask a holder who has not renewed, and why each one helps.',
          example: '“What was your favorite game?” It tells me what they value. “What made you hesitate?” It shows the real obstacle.',
        },
      },
    ],
    recap: [
      'Renewal rate is renewals divided by last year’s holders. Turn a goal percent into a number of people before you start.',
      'A ticket office runs on a ticketing system, a CRM, a spreadsheet, email and phone, and rules about honesty and privacy.',
      'A good renewal message is short, thankful, specific, gives a date and offers to talk, with no false pressure.',
    ],
    words: [
      { term: 'season-ticket holder', means: 'a fan who buys seats for all or most home games of a season' },
      { term: 'renewal rate', means: 'the share of last year’s customers who buy again' },
      { term: 'CRM', means: 'customer relationship management software that keeps notes on every customer' },
      { term: 'account executive', means: 'a sales person who looks after a list of customers' },
      { term: 'CAN-SPAM', means: 'the U.S. law about commercial email, which includes an easy way to unsubscribe' },
    ],
    homework: {
      deed: 'Write a call script and practice it with a friend for three minutes',
      how: '1. Write a one-page call script for a season-ticket renewal: a greeting, two questions, an answer for “it costs too much,” and a close with a date.\n2. Ask a friend or family member to play a hesitant fan for three minutes.\n3. Afterwards write the three objections you heard and one better answer for each.\n4. Keep the script and the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sm101-10',
    title: 'On the job: a game day, minute by minute',
    minutes: 13,
    goals: [
      'Read and write a simple run of show for a game',
      'Work out how many gates or scanners a crowd needs',
      'Say why safety decisions belong to trained staff and the plan',
    ],
    steps: [
      {
        say: 'Today’s case is a Friday night football game at a high school. Kickoff is 7:00 PM, about 3,000 fans are expected, and you assist the operations staff.',
        board: {
          title: 'Lesson 10: Game Day, Minute by Minute',
          lines: [
            'The run of show',
            'Staff, radios and checklists',
            'Gate flow: how many scanners?',
            'Safety is the plan’s call, not yours',
          ],
        },
      },
      { say: 'Everything starts with one document: the run of show. It is a timeline of the whole event, and every task has a time and a name beside it.' },
      {
        say: 'Here is an excerpt. Notice how plain it is. Anyone could pick it up and know what to do next.',
        board: {
          title: 'A run of show (excerpt, made-up)',
          lines: [
            '4:00 PM  Walk the stands and fields with security',
            '5:30 PM  Gates open, scanners at every entrance',
            '6:15 PM  Band and teams in place',
            '7:00 PM  Kickoff',
            '9:30 PM  Exit plan: lots lit, all gates open',
          ],
        },
      },
      { say: 'Each line has a time, a task and one owner. If two people own a task, then nobody does. If no one owns it, it will not happen.' },
      { say: 'Before the day, the whole crew walks the venue with the run of show in hand. Walking it once finds problems that reading it twice never will.' },
      { say: 'The tools are simple: a staffing sheet, a radio each, a checklist for each position, and an incident log where anything unusual is written down.' },
      {
        say: 'Now the math. How many ticket scanners do you need at the gates? You need to know how fast fans arrive and how fast a scanner works.',
        board: {
          title: 'Gate flow: how many scanners?',
          lines: [
            '3,000 fans arrive over the 45 minutes after gates open',
            '3,000 ÷ 45 = about 67 fans a minute',
            'Assume one scanner clears 12 fans a minute',
            '67 ÷ 12 = 5.6',
            'Round UP: 6 scanners, never 5',
          ],
        },
      },
      { say: 'Why round up? Five scanners cannot clear the crowd, so a line builds. You can’t hire part of a person, so a fraction goes up to the next whole.' },
      { say: 'Where does 12 a minute come from? From watching. Real operations staff time their own gates at earlier games and use that number, not a guess.' },
      {
        check: {
          ask: 'The math says you need 3.2 scanners. How many do you staff?',
          replies: ['3', '3.2', '4', '2'],
          right: 2,
          why: 'Round up to the next whole scanner. With three, the line would back up. Capacity has to cover the real crowd.',
        },
      },
      {
        solve: {
          title: 'Your scanner count',
          prompt: '4,500 fans arrive over 50 minutes. One scanner clears 15 fans a minute. How many scanners are needed?',
          answer: 6,
          unit: 'scanners',
          accept: ['6 scanners'],
          hints: [
            'First find fans per minute: 4,500 ÷ 50.',
            'That is 90 a minute. Divide by 15 per scanner.',
          ],
          solution: '4,500 ÷ 50 = 90 fans a minute. 90 ÷ 15 = 6 scanners exactly, so six it is. Add one spare if you can.',
          after: 'In practice you would add a spare for a jammed scanner or a late rush.',
        },
      },
      {
        say: 'A crowd is also a safety matter. Venues have an emergency plan, written by trained people with local officials. You work inside that plan.',
        board: {
          title: 'Safety first',
          lines: [
            'Know the emergency plan and your own post',
            'Keep exits and accessible routes clear',
            'Radio a problem; do not solve it alone',
            'Medical and security calls belong to trained staff',
          ],
        },
      },
      { say: 'Accessibility is part of the plan too. In the U.S., venues must offer accessible entrances and seating. Check the details with the venue’s staff.' },
      {
        check: {
          ask: 'A gate gets crowded and fans start pushing. What is your job as a game-day assistant?',
          replies: ['Close the gate and send everyone away', 'Wait and see whether it clears', 'Radio your supervisor at once and follow the plan', 'Push the crowd back yourself'],
          right: 2,
          why: 'You report quickly and follow the plan. Crowd and safety decisions belong to trained staff and the venue’s emergency plan.',
        },
      },
      {
        solve: {
          title: 'Halftime at the concession stands',
          prompt: 'At halftime 600 fans want food, and you want them served within 10 minutes. One stand serves 20 fans a minute. How many stands do you open?',
          answer: 3,
          unit: 'stands',
          accept: ['3 stands'],
          hints: [
            'How many fans a minute must be served in all? 600 ÷ 10.',
            'That is 60 a minute. Divide by 20 per stand.',
          ],
          solution: '600 ÷ 10 = 60 fans a minute. 60 ÷ 20 = 3 stands.',
          after: 'Same method as the gates: a crowd, a time, a speed, and a count you round up.',
        },
      },
      { say: 'The last step is telling people. Before gates open, the supervisor briefs the staff in five minutes. A good briefing is short and has to be clear.' },
      {
        code: {
          title: 'The five-minute staff briefing',
          kind: 'write',
          prompt: 'Write a briefing of 60 to 110 words for the gate staff. Give the time gates open, how many scanners work the main gate, and what to do in an emergency.',
          starter: 'Be at your gate. Do a good job tonight.',
          tests: [
            { name: '60 to 110 words', words: [60, 110] },
            { name: 'Gives a time (like 5:30 PM)', uses: '\\d{1,2}(:\\d\\d)?\\s?(am|pm|a\\.m\\.|p\\.m\\.)', flags: 'i' },
            { name: 'Says how many scanners', uses: 'scanner', flags: 'i' },
            { name: 'Says what to do in an emergency', uses: 'emergency', flags: 'i' },
            { name: 'Uses the radio or supervisor', uses: 'radio|supervisor', flags: 'i' },
          ],
          hints: [
            'Give the time gates open and where each person stands.',
            'End with the emergency rule: radio your supervisor and follow the plan.',
          ],
          solution: 'Good afternoon, everyone. Gates open at 5:30 PM, and we will have six scanners working at the main gate, with two more at the side entrance. Please be at your post by 5:00 PM with your radio on and tested. Keep the accessible entrance clear at all times. If you see a crowd building or anyone hurt, radio your supervisor right away and follow the emergency plan on your card. Do not try to handle it alone. Thank you, and let’s have a great night.',
          review: 'Look for: a clear time, a number of scanners, one rule about the emergency plan and the radio, and short plain sentences a tired crew can remember.',
          after: 'Short, specific and safe. That is a briefing people can act on.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three things a good run of show line must have, and why each one matters.',
          example: 'A time, so everyone is ready. A task, so it is clear. One owner, so someone is responsible.',
        },
      },
    ],
    recap: [
      'A run of show lists every task with a time and one owner; staff use radios, checklists and an incident log.',
      'To size a gate, divide fans by minutes, divide by what one scanner clears, and round up to a whole number.',
      'Safety decisions belong to trained staff and the venue’s emergency plan: report quickly and follow the plan.',
    ],
    words: [
      { term: 'run of show', means: 'a timeline of an event, with each task, its time and its owner' },
      { term: 'throughput', means: 'how many people or items a gate, stand or line can handle in a minute' },
      { term: 'incident log', means: 'a written record of anything unusual that happens during an event' },
      { term: 'emergency action plan', means: 'the venue’s written plan for emergencies, including exits and who does what' },
      { term: 'accessible', means: 'usable by people with disabilities, such as step-free entrances and seating' },
    ],
    homework: {
      deed: 'Time one real gate for five minutes and write a one-page gate plan',
      how: '1. At a public game or event, from a public spot, count how many people pass one entrance in five minutes. Stay out of the way and never interfere with staff.\n2. Divide by five to get people per minute.\n3. Using that rate and a crowd size you invent, work out how many entry points it would need, rounding up.\n4. Write a one-page plan with your count, your math and one safety note. If no event is near, watch a recorded game’s entrance and count from that.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sm101-11',
    title: 'On the job: reporting back to a sponsor',
    minutes: 12,
    goals: [
      'Read a sponsor contract’s list of deliverables',
      'Work out what share of what was promised was delivered',
      'Write an honest summary to a sponsor, shortfall included',
    ],
    steps: [
      {
        say: 'Today you are a partnerships coordinator at a college. A local credit union paid $10,000 for the season, and now wants to know what it got.',
        board: {
          title: 'Lesson 11: Reporting to a Sponsor',
          lines: [
            'The contract’s deliverables',
            'Proof of what you delivered',
            'Promised versus delivered',
            'The honest report',
          ],
        },
      },
      { say: 'Everything starts with the sponsorship contract. In it the team promised a list of specific things, called deliverables.' },
      {
        say: 'Here is a made-up list. Real contracts look like this: specific, countable and dated.',
        board: {
          title: 'Deliverables in a contract (made-up)',
          lines: [
            '40 announcements during home games',
            '12 social media posts',
            'One banner at the main gate, every home game',
            '20 game tickets for the credit union’s members',
            'One halftime giveaway',
          ],
        },
      },
      { say: 'Your job all season is to deliver each one and keep proof: a dated banner photo, a log of announcements by game, a screenshot of each post.' },
      { say: 'The proof matters because the sponsor may ask, and because a memory is not evidence. Teams call it proof of performance.' },
      { say: 'Your tools are modest: a spreadsheet of promised against delivered, a folder of dated photos, and a slide deck or one-page PDF for the report.' },
      {
        say: 'At the end of the season you compare the two columns. The comparison is a percent: what share of the promise was kept?',
        board: {
          title: 'Promised versus delivered',
          lines: [
            'Announcements: 40 promised, 34 delivered',
            'Delivered = 34 ÷ 40 = 0.85 = 85%',
            'Shortfall: 40 − 34 = 6 announcements',
            'Make-good: 6 extra announcements next season',
          ],
        },
      },
      { say: 'A make-good is what a team gives to repair a shortfall. Extra announcements, an extra post, a free ad. They are common, and nobody is shocked by them.' },
      { say: 'The real mistake is hiding a shortfall. A sponsor who finds it on its own stops trusting every other number in your report.' },
      {
        check: {
          ask: 'A banner was promised for 10 home games and was up for 8. What percent was delivered?',
          replies: ['20%', '80%', '125%', '8%'],
          right: 1,
          why: '8 ÷ 10 = 0.8, which is 80%. The shortfall is 2 games, so a make-good of two games would repair it.',
        },
      },
      {
        solve: {
          title: 'The share delivered',
          prompt: 'The contract promised 12 social media posts. Nine were posted. What percent of the promise was delivered?',
          answer: 75,
          unit: 'percent',
          accept: ['75%', '75 percent'],
          hints: [
            'Divide what was delivered by what was promised.',
            '9 ÷ 12 = 0.75. Turn that into a percent.',
          ],
          solution: '9 ÷ 12 = 0.75, which is 75%. The shortfall is three posts.',
          after: 'Now you know the number, and the make-good: three extra posts early next season.',
        },
      },
      { say: 'Now results. Sponsors want customers, so report what you can count: attendance, post views, and coupon use from the sponsor’s own count.' },
      {
        solve: {
          title: 'The redemption rate',
          prompt: 'The team handed out 2,000 game-day coupons for the credit union. Members redeemed 60 of them. What percent were redeemed?',
          answer: 3,
          unit: 'percent',
          accept: ['3%', '3 percent'],
          hints: [
            'Divide redeemed coupons by coupons handed out.',
            '60 ÷ 2,000 = 0.03.',
          ],
          solution: '60 ÷ 2,000 = 0.03, which is 3%. Name the source: the sponsor’s own redemption count.',
          after: 'Three percent can be good or poor. The sponsor knows what it expected. Report it plainly and let them judge.',
        },
      },
      {
        say: 'A few rules keep your report honest, and keep you employable.',
        board: {
          title: 'Honest reporting',
          lines: [
            'Report real counts and name their source',
            'Show shortfalls with a plan to make them good',
            'Never promise sales or new customers',
            'Keep fans’ personal details private',
            'Thank them, then propose next season',
          ],
        },
      },
      {
        check: {
          ask: 'Only 34 of 40 promised announcements were made. What is the best way to report it?',
          replies: ['Leave it out', 'Say “mostly delivered”', 'State 34 of 40, say why, and offer a make-good', 'Blame the radio crew'],
          right: 2,
          why: 'Exact numbers and a fix show a sponsor that you keep records and care. Vague words or silence cost more trust than the shortfall itself.',
        },
      },
      { say: 'Now write the report email. It goes to the credit union’s marketing manager, and it has to be short enough that she will read it all.' },
      {
        code: {
          title: 'The sponsor summary email',
          kind: 'write',
          prompt: 'Write an email of 70 to 140 words to the credit union’s marketing manager. Thank them, say the team read the message 34 of 40 times promised, admit the shortfall plainly, offer a make-good, and propose a call about next season.',
          starter: 'Everything went amazing this season! You will see big sales. Renew now.',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Gives the number 34', uses: '\\b34\\b' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Offers a make-good or an extra', uses: 'make-good|make good|extra', flags: 'i' },
            { name: 'Looks ahead: next season', uses: 'next season', flags: 'i' },
            { name: 'Does not guarantee results', lacks: 'guarantee|amazing|big sales', flags: 'i' },
          ],
          hints: [
            'Thank them first, then give the numbers: 34 of 40 announcements.',
            'Name the shortfall as six announcements, offer extras early next season, and ask for a short call.',
          ],
          solution: 'Hello Priya, thank you for sponsoring our team this season. Here is a quick summary. We read your message 34 of the 40 times promised during home games, and your banner hung at the main gate for every game. We missed six announcements because of two weather delays, and I own that. To make it right, we will add six extra announcements early next season at no cost. Your members also redeemed 60 of the 2,000 game-day coupons. I would love a short call to look at next season together. Thank you again.',
          review: 'Look for: a thank-you, the exact numbers, a plainly named shortfall with a make-good, a source for the coupon figure, and no promised sales.',
          after: 'Honest, exact and forward-looking. That is the email that keeps a sponsor.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, why is it better to report a shortfall yourself than to hope the sponsor misses it?',
          example: 'If they find it themselves they will doubt every number I gave them. If I report it with a fix, they trust me more.',
        },
      },
    ],
    recap: [
      'A sponsor contract lists deliverables; you deliver each one and keep proof of performance.',
      'Compare promised with delivered as a percent, and repair any shortfall with a make-good.',
      'Report honestly, with real counts and sources, no promised sales, and a thank-you and a next step.',
    ],
    words: [
      { term: 'deliverable', means: 'a specific thing a contract says one side will provide' },
      { term: 'proof of performance', means: 'photos, logs and screenshots showing a promise was kept' },
      { term: 'make-good', means: 'something extra given to repair a shortfall in what was promised' },
      { term: 'redemption rate', means: 'the share of coupons or offers that were actually used' },
      { term: 'partnerships coordinator', means: 'a team staff member who looks after sponsors and their contracts' },
    ],
    homework: {
      deed: 'Make a one-page report card for a local sponsor of a team',
      how: '1. Pick a local business whose name appears at a team’s field, website or social page.\n2. From public places only, list every spot where its name appears, with the date, and take a photo where it is allowed.\n3. Count how many times it shows up in three recent social posts or one game program.\n4. Write a short note to a pretend manager at the business: what you saw, how often, and one honest suggestion. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sm101-12',
    title: 'On the job: the budget memo to the athletic director',
    minutes: 13,
    goals: [
      'Build a one-page budget summary with totals, net and cost per athlete',
      'Write a short memo that gives a number, a recommendation and a caveat',
      'Say who decides on fairness and legal questions in a budget',
    ],
    steps: [
      {
        say: 'Your case today: you are a student assistant in a college athletic business office. The associate athletic director sends you one request.',
        board: {
          title: 'Lesson 12: The Budget Memo',
          lines: [
            'The request, in her words',
            'A spreadsheet with totals',
            'Net and cost per athlete',
            'Fairness and law: who decides',
          ],
        },
      },
      { say: 'Her message: send me a one-page summary of the soccer budget by Friday. What comes in, what goes out, what is left, and one thing we could change.' },
      { say: 'Notice what she did not ask for. She did not ask for all the data. She asked for a page she can read in two minutes before a meeting.' },
      {
        say: 'You build it in Excel or Google Sheets. In either, a formula starts with an equals sign, so a total updates itself when a number changes.',
        board: {
          title: 'The sheet',
          lines: [
            'Column A: line item · Column B: amount',
            'Revenue rows, then Total revenue =SUM(B2:B4)',
            'Expense rows, then Total expenses =SUM(B6:B9)',
            'Net = total revenue − total expenses',
          ],
        },
      },
      { say: 'Here are made-up numbers for a soccer program. Every figure would really come from the official ledger, not from memory.' },
      {
        say: 'Look at how the three results fall out of the totals: the net, and the cost per athlete.',
        board: {
          title: 'Soccer program budget (made-up)',
          lines: [
            'Revenue: $18,000 + $22,000 + $60,000 = $100,000',
            'Expenses: $28,000 + $38,000 + $31,000 + $8,000 = $105,000',
            'Net = 100,000 − 105,000 = −$5,000',
            'Cost per athlete = 105,000 ÷ 35 = $3,000',
          ],
        },
      },
      { say: 'A negative net is a deficit: spending is more than income. Someone covers it, usually other department funds, and the associate AD needs to see it.' },
      { say: 'Cost per athlete lets you compare fairly. A team of 35 and a team of 12 cannot be compared in raw dollars, but they can be per person.' },
      {
        check: {
          ask: 'A program’s revenue is $64,000 and its expenses are $70,000. What is its net?',
          replies: ['+$6,000, a surplus', '−$6,000, a deficit', '−$64,000', '+$134,000'],
          right: 1,
          why: 'Net is revenue minus expenses: 64,000 − 70,000 = −6,000. Spending is more than income, which is a deficit.',
        },
      },
      {
        solve: {
          title: 'Your net',
          prompt: 'Revenue: $12,000 + $20,000 + $50,000. Expenses: $25,000 + $35,000 + $20,000. What is the net, in dollars? Give a surplus as a plain number.',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000', '+2000', '+$2,000'],
          hints: [
            'Add the revenue rows, then add the expense rows.',
            'Revenue is 82,000. Expenses are 80,000. Subtract.',
          ],
          solution: 'Revenue: 12,000 + 20,000 + 50,000 = 82,000. Expenses: 25,000 + 35,000 + 20,000 = 80,000. Net = 82,000 − 80,000 = +$2,000, a small surplus.',
          after: 'A surplus of $2,000 is not much cushion, and a good memo would say so.',
        },
      },
      {
        solve: {
          title: 'Your cost per athlete',
          prompt: 'The program’s expenses are $80,000 and it has 40 athletes. What does it cost per athlete?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000'],
          hints: [
            'Divide total expenses by the number of athletes.',
            '80,000 ÷ 40.',
          ],
          solution: 'Cost per athlete = 80,000 ÷ 40 = $2,000.',
          after: 'Put that beside other programs’ numbers and you can see how each one uses money.',
        },
      },
      { say: 'Real data exists too. U.S. colleges with teams that get federal student aid report each sport’s revenue and spending yearly. Anyone can look it up.' },
      {
        say: 'And now the rules of the budget desk. A budget is not only math. It touches fairness, and it touches the law.',
        board: {
          title: 'Rules of the budget desk',
          lines: [
            'Numbers come from the official ledger',
            'Mark estimates as estimates',
            'Internal budgets stay internal',
            'Title IX and legal questions go to compliance',
            'You recommend; the athletic director decides',
          ],
        },
      },
      { say: 'Title IX is the U.S. law against sex discrimination in schools, athletics included. Schools are reviewed on it; a student never decides such a case.' },
      {
        check: {
          ask: 'You see one program costs far more per athlete than another and want to say “cut it.” What is the best step?',
          replies: ['Email the whole department', 'Report the numbers and raise the question with your supervisor and the compliance office', 'Cut it in the spreadsheet yourself', 'Say nothing'],
          right: 1,
          why: 'Numbers are your job; decisions about programs are the director’s, and questions of fairness and the law go to the compliance office.',
        },
      },
      { say: 'The memo itself is short. A number, a recommendation, a caveat. Write one now, as if the associate AD were reading it in a hallway.' },
      {
        code: {
          title: 'The budget memo',
          kind: 'write',
          prompt: 'Write a memo of 60 to 120 words to the associate AD. State the net (−$5,000), the cost per athlete ($3,000), one recommendation that does not cut a program, and one caveat.',
          starter: 'Soccer costs a lot. We should cut it.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'States the net: 5,000', uses: '5,000' },
            { name: 'States the cost per athlete: 3,000', uses: '3,000' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Gives a caveat or an assumption', uses: 'caveat|assum|estimate', flags: 'i' },
            { name: 'Does not propose cutting', lacks: '\\bcut\\b|eliminate|drop the', flags: 'i' },
          ],
          hints: [
            'Open with the subject, then give the revenue, expenses and net in one sentence.',
            'Recommend something small, like combining two trips, and name a caveat such as a figure that is still an estimate.',
          ],
          solution: 'Subject: Soccer budget summary. The soccer program took in $100,000 and spent $105,000, so the net is −$5,000. With 35 athletes, the cost per athlete is $3,000. I recommend we ask the travel office whether two of the longer trips can be combined, since travel is one of the larger costs. One caveat: the donor figure is an estimate until the year-end ledger closes. Please let me know if you want a version split by month.',
          review: 'Look for: the number first, a small realistic recommendation, an honest caveat, and no proposal to cut a program.',
          after: 'That memo can be read in a hallway, and it leaves the decision to the person who owns it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one number from your own life or school budget you could summarize in a memo, and the one caveat that goes with it.',
          example: 'My club’s dues bring in $600 a year, but that counts two members who have not paid yet.',
        },
      },
    ],
    recap: [
      'A budget summary is a spreadsheet with totals by formula, a net (revenue minus expenses) and a cost per athlete.',
      'A good memo gives a number, a recommendation and a caveat in a page a busy person can read in two minutes.',
      'Numbers come from the official ledger; fairness and legal questions, such as Title IX, go to compliance and the director.',
    ],
    words: [
      { term: 'ledger', means: 'the official record of money in and money out' },
      { term: 'net', means: 'revenue minus expenses; a negative net is a deficit' },
      { term: 'deficit', means: 'spending that is more than income' },
      { term: 'cost per athlete', means: 'a program’s total spending divided by the number of athletes' },
      { term: 'Title IX', means: 'the U.S. law against sex discrimination in schools, which covers athletics' },
      { term: 'compliance', means: 'the office that makes sure a school follows laws and governing-body rules' },
    ],
    homework: {
      deed: 'Look up one college team’s money and write a one-page memo about it',
      how: '1. Search for the Equity in Athletics Data Analysis tool of the U.S. Department of Education and pick one college.\n2. Copy one sport’s revenue, expenses and number of athletes for the latest year into a spreadsheet.\n3. Use formulas for the net and the cost per athlete.\n4. Write a memo of about 100 words with the number, one small recommendation and one caveat about what the data does not show.',
      link: 'https://ope.ed.gov/athletics/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sm101-13',
    title: 'Your project: plan a business brief on a real team',
    minutes: 12,
    goals: [
      'Choose a real local team and write one sharp question about its money',
      'List where your numbers will honestly come from',
      'Write a short plan you can carry out in four sittings',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. Over four lessons you will make one real thing and keep it: a one-page business brief about a real local team.',
        board: {
          title: 'Lesson 13: Plan Your Project',
          lines: [
            'The project: a one-page business brief',
            'Choose a team you can really study',
            'One sharp question with a number',
            'Sources, and a plan for four sittings',
          ],
        },
      },
      { say: 'The brief shows how one team earns its money, a sheet you built, and one improvement you would try. It is what an entry-level analyst makes.' },
      {
        say: 'You do it in four sittings. Each lesson teaches one step, and each homework is that step, done in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: pick the team, the question, the sources',
            '14 Do: gather numbers and build the sheet',
            '15 Check: test it, ask a person, improve it',
            '16 Finish: one page, a pitch and a résumé line',
          ],
        },
      },
      { say: 'Pick a team you can really see: a high school, a college club, a youth league, a minor-league team or a gym. Its games and pages should be public.' },
      { say: 'Choose one near you, where you can count a crowd at a game. A team you cannot see is a team you can only guess about.' },
      { say: 'Smaller is easier. A school team has public prices and a crowd you can count, and its staff are often glad to help a student.' },
      {
        say: 'Next, the question. A vague question gives a vague brief. A sharp one has a team, a number and a time.',
        board: {
          title: 'A sharp project question',
          lines: [
            'Weak: How does this team make money?',
            'Better: Which stream could grow most next season?',
            'Best: Where could the Hawks add $5,000 this season?',
            'A good question names a team, a number, a time',
          ],
        },
      },
      { say: 'A sharp question tells you what to collect. You do not need everything about the team. You need what answers that one question.' },
      {
        say: 'Now sources. Honest numbers come from places you can name. If a number comes from your head, you say so.',
        board: {
          title: 'Where numbers come from',
          lines: [
            'Your own count at a game: crowd, price boards',
            'The team’s site: prices, sponsors, schedule',
            'News stories and public school reports',
            'A short chat with staff, if they agree',
            'Anything else: label it an estimate',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question is the sharpest?',
          replies: ['How is the team doing?', 'Where could the Hawks add $5,000 in one season?', 'Is sport a good business?', 'Why do people go to games?'],
          right: 1,
          why: 'It names a team, a number and a time, so it tells you exactly what to collect and when you are done.',
        },
      },
      {
        solve: {
          title: 'Turn three counts into one',
          prompt: 'You counted the crowd at three home games and got 2,100, 2,400 and 2,250. What is the average attendance?',
          answer: 2250,
          unit: 'fans',
          accept: ['2,250', '2250 fans'],
          hints: [
            'An average adds the counts and divides by how many counts there are.',
            '2,100 + 2,400 + 2,250 = 6,750. Divide by 3.',
          ],
          solution: '2,100 + 2,400 + 2,250 = 6,750. Divided by 3 counts, the average is 2,250 fans.',
          after: 'Three counts are better than one, and you can say how you got the number.',
        },
      },
      { say: 'Be fair to people as you gather. Counting a crowd in a public place is fine. Do not ask for private numbers, and do not photograph children up close.' },
      { say: 'If you talk to staff, say you are doing a class project and ask politely. They can say no. Never make up a number to fill a gap.' },
      {
        check: {
          ask: 'You cannot find the team’s sponsorship total anywhere. What is the best move?',
          replies: ['Make up a round number and say nothing', 'Skip sponsorship in the brief', 'Estimate from the sponsors you see, and label it an estimate with how you reached it', 'Ask a student for the number'],
          right: 2,
          why: 'An estimate with its method shown is honest and useful. A hidden guess or a gap leaves the brief weak.',
        },
      },
      { say: 'Last, the plan. Four sittings of fifteen to forty-five minutes each. Put the four dates in your calendar today, or the plan will quietly slip.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 120 words: the team, your one question with a number in it, three places you will get numbers, and what you will make at the end.',
          starter: 'I will study sports.',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Has a number in the question', uses: '\\d' },
            { name: 'Says what the question is', uses: 'question', flags: 'i' },
            { name: 'Names a source: count, website or public', uses: 'count|website|public|site', flags: 'i' },
            { name: 'Names the product: a brief', uses: 'brief|one-page', flags: 'i' },
          ],
          hints: [
            'Name the team, then state the question with a dollar figure and a season.',
            'List three sources, and end by saying you will make a one-page brief.',
          ],
          solution: 'My team is the Lincoln High Hawks football team. My question is where the Hawks could add $5,000 in one season without raising ticket prices. I will get numbers from three places: my own head count at two home games, the school website’s price and sponsor list, and a short chat with the athletic director if she agrees. I will build a revenue sheet with my assumptions marked, and finish with a one-page brief and a 60-second pitch.',
          review: 'Look for: a real team, a question with a number and a time, three named sources, and the product named.',
          after: 'That plan is small enough to finish, and sharp enough to be useful.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the question your brief will answer, and the first number you will go and get.',
          example: 'Where could my school’s hockey team add $3,000 this winter? First I will count the crowd at Friday’s game.',
        },
      },
    ],
    recap: [
      'Your project is a one-page business brief on a real local team, built in four sittings: plan, do, check, finish.',
      'A sharp question names a team, a number and a time, and tells you exactly what to collect.',
      'Use sources you can name, label every guess as an estimate, and treat people and their data fairly.',
    ],
    words: [
      { term: 'brief', means: 'a short document that gives a busy reader the answer and the facts behind it' },
      { term: 'source', means: 'the place a number came from, written down so others can check it' },
      { term: 'average', means: 'the total of several counts divided by how many counts there are' },
      { term: 'scope', means: 'how much a project covers; a small clear scope is easier to finish' },
    ],
    homework: {
      deed: 'Choose your team and write your one-page project plan',
      how: '1. Choose a real local team or program whose games you can attend or watch.\n2. Write your one question with a dollar figure and a season in it.\n3. List three sources for your numbers, and mark which ones you must count yourself.\n4. Put the dates of your next three sittings in your calendar.\n5. Keep the plan page; you will use it in the next lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sm101-14',
    title: 'Your project: gather the numbers and build the sheet',
    minutes: 12,
    goals: [
      'Lay out a spreadsheet with assumptions, inputs and formulas',
      'Compute a season’s fan revenue from a few inputs',
      'Label every number with its source and status',
    ],
    steps: [
      {
        say: 'Today is the middle of the project. Aim for a sheet that is honest and that a stranger could follow, not for one that is perfect.',
        board: {
          title: 'Lesson 14: Build the Sheet',
          lines: [
            'Gather the inputs',
            'Lay out the sheet in blocks',
            'Formulas, not typed totals',
            'Source and status on every number',
          ],
        },
      },
      { say: 'Start by gathering. Go to a game and count heads, section by section, and write down the date and weather. Do it for at least two games.' },
      { say: 'Write down the ticket prices from the team’s page, and what a snack or a program costs. These are your inputs: the raw facts.' },
      { say: 'Count the same way each time. Use the same spot, count at the same moment, and write down the method, so your numbers can be compared.' },
      {
        say: 'Now the sheet. Put the blocks in the same order every time, so anyone opening it knows where to look.',
        board: {
          title: 'A sheet others can follow',
          lines: [
            'Top: assumptions, each with its source',
            'Middle: inputs, one per row',
            'Below: calculations, all formulas',
            'Bottom: the three results the brief needs',
          ],
        },
      },
      { say: 'Why formulas? Say attendance is in cell B2 and ticket price is in B3. Cell B4 should say equals B2 times B3, not a number you typed.' },
      { say: 'Then when you change attendance, everything that depends on it changes with it. That is how you answer the question “what if?” in the next lesson.' },
      {
        say: 'Here is a made-up season, built the way your sheet will be.',
        board: {
          title: 'Fan revenue for a season (made-up)',
          lines: [
            'Home games: 10 · average attendance: 2,250',
            'Average ticket: $6 · food and gear per fan: $3',
            'Revenue per fan = $6 + $3 = $9',
            'Fan revenue = 10 × 2,250 × $9',
            '= $202,500 for the season',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the assumptions block?',
          replies: ['The grand total of the season', 'Food spending of $3 a fan, from a staff member’s estimate', 'The score of the game', 'The title of your brief'],
          right: 1,
          why: 'An assumption is a number you are taking as true, with its source. Totals belong in the results, and a score is not an input to the money.',
        },
      },
      {
        solve: {
          title: 'The ticket line',
          prompt: 'Using the made-up season (10 games, 2,250 fans, a $6 ticket), what is the season’s ticket revenue alone?',
          answer: 135000,
          unit: 'dollars',
          accept: ['$135,000'],
          hints: [
            'Multiply games by fans by ticket price.',
            '10 × 2,250 = 22,500 tickets. Then × $6.',
          ],
          solution: '10 games × 2,250 fans = 22,500 tickets. 22,500 × $6 = $135,000.',
          after: 'The other $67,500 of the $202,500 is food and gear, at $3 a fan.',
        },
      },
      {
        solve: {
          title: 'Your team’s season',
          prompt: 'A smaller team has 8 home games, 1,500 fans a game, a $5 ticket and $4 of food and gear per fan. What is its fan revenue for the season?',
          answer: 108000,
          unit: 'dollars',
          accept: ['$108,000'],
          hints: [
            'Revenue per fan is the ticket plus the food and gear.',
            '$5 + $4 = $9. Then 8 × 1,500 × 9.',
          ],
          solution: 'Revenue per fan = 5 + 4 = $9. Fans in a season = 8 × 1,500 = 12,000. 12,000 × $9 = $108,000.',
          after: 'Keep that one. We will use it again in the next lesson.',
        },
      },
      { say: 'Sponsors are harder. Their amounts are rarely public. Add a row for each sponsor you can see, and put a low and a high estimate, labeled as such.' },
      { say: 'Do not worry if your sheet is plain. Plain and correct beats fancy and wrong. Colors and charts can wait for the next version.' },
      {
        say: 'Mark every number. Two small labels make your sheet something people can trust.',
        board: {
          title: 'Source and status',
          lines: [
            'Source: counted, team site, news story, staff chat',
            'Status: fact, estimate or assumption',
            'Units: dollars, fans, per game or season',
            'File name with a version: hawks-brief-v1',
          ],
        },
      },
      {
        check: {
          ask: 'A cell shows 135,000 that you typed by hand. Why is that a problem?',
          replies: ['It is too round', 'It will not update when inputs change, and nobody can tell where it came from', 'Spreadsheets do not allow it', 'It is not a number'],
          right: 1,
          why: 'A typed total hides its logic and goes stale. A formula shows how it was made and moves with the inputs.',
        },
      },
      { say: 'Save the file with a version in its name, and keep a copy in a cloud folder. Losing work the night before it is due happens to everyone once.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the first five rows of your sheet’s assumptions block and where each number comes from.',
          example: 'Home games: 10, from the school’s schedule page. Average ticket: $6, from the athletics site.',
        },
      },
    ],
    recap: [
      'Gather inputs by counting at games and reading the team’s public pages; write the date and source for each.',
      'Lay out the sheet in blocks: assumptions, inputs, formula calculations, and the results the brief needs.',
      'Use formulas for totals, mark every number as fact, estimate or assumption, and save versions.',
    ],
    words: [
      { term: 'input', means: 'a raw number you collected, like attendance or a ticket price' },
      { term: 'formula', means: 'a spreadsheet cell that calculates its answer from other cells' },
      { term: 'assumption', means: 'a number you treat as true, written down with its source' },
      { term: 'version', means: 'a saved copy of a file at one stage, named so you can go back to it' },
    ],
    homework: {
      deed: 'Gather your numbers and build version 1 of your revenue sheet',
      how: '1. Count the crowd at one or two real games (public spots only) and note the date, weather and score.\n2. Write down the ticket price and snack prices from the team’s page.\n3. Build a sheet with an assumptions block, inputs, and formulas for ticket revenue, food revenue and total.\n4. Add the source and status of every number, save it as v1, and keep a screenshot or copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sm101-15',
    title: 'Your project: test it, ask a person, improve it',
    minutes: 12,
    goals: [
      'Run the checking habits from Unit 2 on your own sheet',
      'Test a result with a what-if and find the bigger risk',
      'Write an improvement with a number, an assumption and a test',
    ],
    steps: [
      {
        say: 'You have a sheet, version 1. Now do what a careful analyst does: try to break it. A brief that has been tested is a brief people believe.',
        board: {
          title: 'Lesson 15: Test and Improve',
          lines: [
            'Run your checklist from Unit 2',
            'Test a what-if',
            'Ask a real reader',
            'Choose one improvement',
          ],
        },
      },
      { say: 'Start with your own habits from Unit 2. You already know them: estimate first, check the parts add up, and label everything.' },
      { say: 'Do this on a fresh day if you can. Errors that hid from you yesterday often jump out after a night’s sleep.' },
      {
        say: 'Go down this list, in front of your sheet, one line at a time.',
        board: {
          title: 'The checklist',
          lines: [
            'Estimate: does the total look right?',
            'Parts add up to the whole, both ways',
            'Units, source and status on every number',
            'Estimates marked, assumptions visible',
          ],
        },
      },
      { say: 'Then try the what-if, called a sensitivity check. Change one input and see how much the result moves. Some guesses matter far more than others.' },
      {
        say: 'Here is the made-up season again, with two what-ifs side by side.',
        board: {
          title: 'What if? (made-up season)',
          lines: [
            'Base fan revenue: $202,500',
            'Attendance 10% lower: × 0.9 = $182,250',
            'Spending up $1 a fan: 22,500 × $1 = +$22,500',
            'Which is the bigger risk? Which is the bigger chance?',
          ],
        },
      },
      { say: 'This is useful to a reader. It says: if the crowd falls by a tenth, we lose about twenty thousand; one more dollar a fan wins about as much back.' },
      { say: 'Notice the two numbers are close. That is a finding: spending per fan is a lever as strong as attendance, and a team can work on it directly.' },
      { say: 'Now ask a real person. Choose someone who does not know the sport: a friend, a parent, a teacher, or the staff member you spoke with.' },
      { say: 'Ask two things: what is unclear, and what would you ask next? Listen without defending. Write every comment down, and fix what is fair.' },
      {
        check: {
          ask: 'A reader says you never explained where the $3 food figure came from. What is the best fix?',
          replies: ['Delete the food row', 'Add its source and status to the assumptions block', 'Change it to $4', 'Ignore it; readers do not matter'],
          right: 1,
          why: 'A reader’s question shows a gap. Naming the source and calling it an estimate, if it is one, answers the question and makes the sheet stronger.',
        },
      },
      {
        solve: {
          title: 'Your what-if',
          prompt: 'Your smaller team’s fan revenue is $108,000 for the season. If attendance is 10% lower and everything else holds, what is the new fan revenue?',
          answer: 97200,
          unit: 'dollars',
          accept: ['$97,200'],
          hints: [
            'Revenue moves in step with attendance, so multiply by 0.9.',
            '108,000 × 0.9.',
          ],
          solution: 'Revenue per fan stays the same, so the total falls by the same share: 108,000 × 0.9 = $97,200, a drop of $10,800.',
          after: 'A brief that shows this tells the reader how much a bad season would really cost.',
        },
      },
      {
        say: 'Now choose one improvement. Choose small, specific, cheap and testable. Big dreams make weak briefs, and a test is what makes a proposal real.',
        board: {
          title: 'A good improvement',
          lines: [
            'Small: one change, not a new business',
            'Specific: who, what, when, how many',
            'Priced: what it adds, and the assumption behind it',
            'Testable: a trial the team could run',
          ],
        },
      },
      {
        solve: {
          title: 'What the idea is worth',
          prompt: 'The team tries a $1 extra charge on a family snack bundle and expects it to be bought by 1,500 fans a game over 8 games. How many dollars does that add in the season?',
          answer: 12000,
          unit: 'dollars',
          accept: ['$12,000'],
          hints: [
            'Multiply fans by games by dollars.',
            '1,500 × 8 = 12,000 fans, then × $1.',
          ],
          solution: '1,500 fans × 8 games = 12,000 purchases. 12,000 × $1 = $12,000. Say it is a projection: it depends on the 1,500 buying.',
          after: 'And now the honest question: will 1,500 really buy? That is the assumption you write down.',
        },
      },
      {
        check: {
          ask: 'Which proposal is best to put in a brief?',
          replies: ['Get more sponsors somehow', 'A $5 family snack bundle at two games; track sales; expect about $3,000', 'Double all ticket prices', 'Sell the team'],
          right: 1,
          why: 'It is small, specific, priced and testable. The others are vague or reckless, and none tells the team how to find out whether it works.',
        },
      },
      { say: 'One rule about wording. Say “projected” or “estimated,” never “will.” You are proposing a test, not promising a result.' },
      {
        code: {
          title: 'Your improvement section',
          kind: 'write',
          prompt: 'Write the improvement section of your brief in 50 to 100 words: the idea, the dollars it should add, the assumption behind it, and how the team could test it. Do not promise results.',
          starter: 'The team should just sell more stuff. It will definitely work.',
          tests: [
            { name: '50 to 100 words', words: [50, 100] },
            { name: 'Gives a dollar figure', uses: '\\$\\d' },
            { name: 'States an assumption', uses: 'assum|if ', flags: 'i' },
            { name: 'Says how to test it', uses: 'test|trial|track', flags: 'i' },
            { name: 'No promises', lacks: 'guarantee|definitely|for sure|will work', flags: 'i' },
          ],
          hints: [
            'Say the idea and what it adds in dollars, using words like “projected.”',
            'Add the assumption and a small test: try it at two games and track the sales.',
          ],
          solution: 'I propose a $5 family snack bundle at the two biggest home games. If 300 families buy it at each game, it adds $3,000 in a season. That assumes about 300 of the roughly 750 groups of fans at each game will buy one, based on my counts. The team could test it at the first two games, track how many bundles sell, and keep it only if it covers its cost. The risk is that families spend less at the regular stand.',
          review: 'Look for: one small idea, a dollar figure with its arithmetic, a clearly named assumption, a real way to test, and wording that proposes rather than promises.',
          after: 'A small idea with a test is a proposal a manager can say yes to.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the comment from your reader that taught you the most, and what you changed because of it.',
          example: 'My friend asked what “per capita” meant, so I wrote “for each fan” instead.',
        },
      },
    ],
    recap: [
      'Run your Unit 2 checks on your own sheet: estimate, parts and whole, labels, sources.',
      'A what-if shows which input matters most; a real reader shows what is unclear.',
      'Choose one small, specific, priced and testable improvement, and word it as a projection, not a promise.',
    ],
    words: [
      { term: 'sensitivity check', means: 'changing one input to see how much the result moves' },
      { term: 'projection', means: 'a careful guess about the future, based on stated assumptions' },
      { term: 'pilot', means: 'a small trial of an idea before using it everywhere' },
      { term: 'feedback', means: 'comments from a reader that show what is unclear or missing' },
    ],
    homework: {
      deed: 'Test your sheet, get one reader’s comments, and write your improvement',
      how: '1. Run the Unit 2 checklist on your sheet and fix anything that fails.\n2. Test one what-if: attendance down 10%, and note the new total.\n3. Show your sheet to one person and ask what is unclear and what they would ask next. Write down their comments.\n4. Write an improvement section of 50 to 100 words with a dollar figure, an assumption and a test. Save the sheet as v2.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sm101-16',
    title: 'Your project: finish it, show it, put it on your résumé',
    minutes: 13,
    goals: [
      'Assemble a one-page brief that leads with the answer',
      'Say the project in sixty seconds and write a résumé line for it',
      'Name what to learn next on the road into sport management',
    ],
    steps: [
      {
        say: 'Today you finish and show it. A project that nobody sees helps nobody, so we turn your sheet and your improvement into something you can hand over.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The one-page brief',
            'Sixty seconds out loud',
            'One line for your résumé',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A brief has five parts, and it fits on one page. If a manager cannot read it in two minutes, it will not be read.',
        board: {
          title: 'One page, five parts',
          lines: [
            'Title and your question',
            'The finding first: the number that answers it',
            'One small table or chart from your sheet',
            'Your improvement and what it should add',
            'Assumptions and sources in small print',
          ],
        },
      },
      { say: 'Lead with the answer, not the work. The first sentence of the page is the finding, with its number. The work that supports it comes after.' },
      { say: 'Read it aloud before you call it done. Anything you stumble over, a reader will stumble over too, so cut it or make it simpler.' },
      { say: 'Keep the language plain. Short sentences, one number per sentence, and every number labeled. You are writing for a busy person, not for a teacher.' },
      {
        say: 'Now say it out loud. Everyone you meet in this field will ask you to tell them about it, and sixty seconds is the usual length.',
        board: {
          title: 'The 60-second version',
          lines: [
            'The question I asked',
            'What I found, with the main number',
            'How I checked it',
            'What I would try next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer says: “Tell me about your project.” What do you say first?',
          replies: ['Every step you took in order', 'The question and the main finding, in one sentence', 'An apology for the size of the project', 'The name of every source'],
          right: 1,
          why: 'Start with the question and the answer so the listener knows where you are going. The steps and sources come when they ask.',
        },
      },
      {
        say: 'Now the résumé line. A good one has three parts: a strong verb, what you did, and a number or result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: Studied a local team’s finances',
            'Better: Built a revenue model for a high school team',
            'Best: Built a revenue model from my own counts at',
            'three games and proposed $3,000 a season of added sales',
          ],
        },
      },
      { say: 'Only claim what you did. Say proposed, not earned. Say estimated, not measured, when it was an estimate. Employers check, and honesty holds up.' },
      {
        check: {
          ask: 'Which is the strongest résumé line?',
          replies: ['Responsible for studying a team', 'Hard worker who loves sports', 'Looked at some numbers about a team', 'Built a revenue model from three game counts and proposed $3,000 in added snack sales'],
          right: 3,
          why: 'It has a verb, an action and a number, and every part is something you did. The others are duties or claims with nothing to ask about.',
        },
      },
      {
        solve: {
          title: 'How big is your idea?',
          prompt: 'Your improvement adds $3,000 to a $108,000 season. What percent is that? Give it to one decimal place.',
          answer: 2.8,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['2.8%', '2.78'],
          hints: [
            'Divide the addition by the base: 3,000 ÷ 108,000.',
            '3,000 ÷ 108,000 is about 0.028. Turn it into a percent.',
          ],
          solution: '3,000 ÷ 108,000 = 0.0278, about 2.8%. A small percent can still be a real number of dollars, and saying both is honest.',
          after: 'Put the percent and the dollars in your brief, and let the reader decide whether it is worth a try.',
        },
      },
      { say: 'Keep a portfolio. A folder or a page online holds your brief, your sheet and one sentence about each. Put its link in your email signature.' },
      { say: 'Ask permission before using a team’s name, logo or a person’s words in anything public. A project about a team is yours, but their name is theirs.' },
      { say: 'Now, what next. Your classes line up with the work you did. SM 201 is the fan and the sponsor, SM 303 is finance, SM 301 is the game day itself.' },
      { say: 'Outside class, volunteer at a real game, ask staff for fifteen minutes, and learn a spreadsheet well. Many careers here begin that way.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line, 20 to 50 words, for your project. Start with a strong verb, say what you built, and include a number. Do not use empty phrases.',
          starter: 'Responsible for studying sports. Hard worker, passionate about teams.',
          tests: [
            { name: '20 to 50 words', words: [20, 50] },
            { name: 'Names what you built: a model, sheet or brief', uses: 'revenue|budget|sheet|model|brief', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'No empty phrases', lacks: 'responsible for|hard worker|passionate|team player', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Built, Analyzed or Proposed.',
            'Say what you built, from what, and add a number such as a count or a dollar figure.',
          ],
          solution: 'Built a revenue model for a high school football program from my own counts at three games, and proposed a $5 snack bundle projected to add $3,000 a season.',
          review: 'Look for: a strong verb, a named piece of work, a real number, honest wording like “proposed” or “projected,” and no empty phrases.',
          after: 'That line has a number an interviewer will ask about, and that is its job.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, what are the four steps of your project, and what did each one produce?',
          look: ['plan', 'sheet', 'check', 'brief'],
          model: 'I planned with a question and sources, built a sheet from counts and public numbers, checked it with a what-if and a reader, and finished with a one-page brief, a pitch and a résumé line.',
        },
      },
    ],
    recap: [
      'A one-page brief leads with the finding and number, then a small table, your improvement and your sources.',
      'Practice a sixty-second version: the question, the finding, how you checked it, and what you would try next.',
      'A résumé line is a verb, a thing you built and a number; claim only what you did, and ask permission to use names.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to employers or teachers' },
      { term: 'finding', means: 'the answer your work produced, stated with its number' },
      { term: 'résumé', means: 'a one-page summary of your education, work and projects' },
      { term: 'elevator pitch', means: 'a short spoken summary, about sixty seconds, of what you did and why it matters' },
    ],
    homework: {
      deed: 'Finish your one-page brief, say it aloud, and write your résumé line',
      how: '1. Put your brief on one page in this order: title and question, the finding with its number, one small table, your improvement, and sources in small print. Save it as a PDF.\n2. Record yourself on your phone giving the sixty-second version, or say it to a friend, and note one thing to improve.\n3. Write your résumé line with a verb, what you built and a number.\n4. Save the PDF, the sheet and the line in a folder, and send the brief to one person who can give you advice.',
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
  {
    ask: 'A game’s budget was $90,000 and its actual revenue was $97,200. What is the variance?',
    replies: ['−$7,200', '−$97,200', '+$7,200', '+$187,200'],
    right: 2,
    why: 'Variance is actual minus budget: 97,200 − 90,000 = +7,200. Plus means more than budgeted.',
  },
  {
    ask: 'Budget: 3,000 fans at $28. Actual: 3,000 fans at $25. Which lever caused the gap, and by how much?',
    replies: ['Spending per fan, −$9,000', 'Attendance, −$9,000', 'Spending per fan, −$3,000', 'Attendance, +$9,000'],
    right: 0,
    why: 'Fans matched the plan, so the gap is from spending: (25 − 28) × 3,000 = −$9,000.',
  },
  {
    ask: 'Fixed costs are $36,000 a game. Each fan brings $22 and costs $10 to serve. What is the break-even attendance?',
    replies: ['1,636 fans', '1,125 fans', '2,000 fans', '3,000 fans'],
    right: 3,
    why: 'Profit per fan is 22 − 10 = $12. Break-even is 36,000 ÷ 12 = 3,000 fans. Dividing by the revenue alone forgets the variable cost.',
  },
  {
    ask: 'A sponsor pays $1,800 for an estimated 60,000 impressions. What is the CPM?',
    replies: ['$300', '$30', '$3', '$0.03'],
    right: 1,
    why: '60,000 impressions is 60 thousands. CPM = 1,800 ÷ 60 = $30 per thousand.',
  },
  {
    ask: 'A team had 450 season-ticket holders last year, and 360 have renewed. What is the renewal rate?',
    replies: ['90%', '75%', '80%', '125%'],
    right: 2,
    why: 'Rate = renewed ÷ last year’s holders = 360 ÷ 450 = 0.8, which is 80%.',
  },
  {
    ask: 'A sheet says 1,800 fans × $24 = $4,320 in revenue. What is the best conclusion?',
    replies: ['It is wrong: the estimate is about $50,000, and the true figure is $43,200', 'It is right', 'It is right but in the wrong units', 'It should be $432,000'],
    right: 0,
    why: 'Rounding to 2,000 × $25 gives about $50,000, so $4,320 is far too small. The exact answer is $43,200: the sheet dropped a digit.',
  },
  {
    ask: '2,400 fans arrive at a gate over 40 minutes, and one scanner clears 10 fans a minute. How many scanners are needed?',
    replies: ['4', '5', '7', '6'],
    right: 3,
    why: '2,400 ÷ 40 = 60 fans a minute. 60 ÷ 10 = 6 scanners. When the answer is not a whole number, round up.',
  },
  {
    ask: 'A team promised a sponsor 50 announcements and made 45. How should the report treat it?',
    replies: ['Leave it out', 'State 45 of 50, say why, and offer a make-good', 'Say “nearly all were done”', 'Blame the sponsor'],
    right: 1,
    why: 'Exact numbers with a fix keep trust. Hiding or blurring a shortfall costs far more credibility than the shortfall itself.',
  },
  {
    ask: 'A program has revenue of $70,000, expenses of $76,000 and 40 athletes. What is its cost per athlete?',
    replies: ['$1,750', '$150', '$1,900', '$1,825'],
    right: 2,
    why: 'Cost per athlete uses expenses: 76,000 ÷ 40 = $1,900. Dividing the revenue gives $1,750, which is not a cost.',
  },
  {
    ask: 'For your project you cannot find a sponsor’s payment anywhere. What is the honest approach?',
    replies: ['Give a low and high estimate, label it, and say how you reached it', 'Use a number that makes the brief look good', 'Leave sponsors out and say nothing', 'Ask the sponsor to guess'],
    right: 0,
    why: 'An estimate with its method shown is honest and useful. A hidden guess or a silent gap weakens the brief.',
  },
];
