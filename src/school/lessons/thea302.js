// THEA 302 — Production Practicum. Professor Esperanza Ibarguen, the Stage (the Great Theater).
// Put on a real show: plan the budget, calendar and venue; rehearse and meet with designers;
// promote the show, sell tickets and run front of house; perform, strike and hold the post-mortem.
// Its stations: 0 the demonstration table, 1 the wings (Marcus, the stage manager: the props
// table, the prompt book), 2 the lighting gallery (Bea, the lighting technician).
// Neighbours: THEA 202 taught the stage manager's prompt book and how a set, light and sound are
// built; THEA 301 taught the director's side (concept, casting, blocking). This class is the
// producer's side: money, time, people, audience, and what happens after the last bow.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'thea302-1',
    title: 'Planning a production: budget, calendar and venue',
    minutes: 13,
    goals: [
      'Build a simple production budget with a contingency line',
      'Work out how many tickets it takes to break even',
      'Plan a calendar backward from opening night and check a venue',
    ],
    steps: [
      {
        say: 'Welcome to the Practicum. Until now you learned parts of theater. This class is the whole thing: you put on a real show, and it starts with a plan.',
        board: {
          title: 'THEA 302 · Lesson 1: Planning',
          lines: [
            'Producer: money, people, schedule, the deadline',
            'Director: the vision. The two work as a pair',
            'Budget: what it costs. Calendar: when it happens',
            'Venue: where it happens, and how many it holds',
          ],
        },
      },
      { say: 'The producer makes the show possible. The director decides what the show is. If the director has the idea, the producer finds the money and the time.' },
      { say: 'Producing is project management with an audience. The date on the poster does not move. Opening night happens whether you are ready or not.' },
      {
        say: 'Start with money. List everything the show costs, in lines. Do not guess one big number. Add small lines, then add them up.',
        board: {
          title: 'Typical expense lines',
          lines: [
            'Rights (royalties): the license to perform the play',
            'Venue: rental, staff, insurance if required',
            'Set, props, costumes: materials and rentals',
            'Lights and sound: gels, bulbs, cables, effects',
            'Marketing: posters, programs, ticket fees',
          ],
        },
      },
      { say: 'A play under copyright needs a license from its rights holder, usually through a licensing company. The fee is quoted to you. Get it in writing.' },
      { say: 'A play in the public domain, such as many of Shakespeare\'s, needs no license. Still check your edition: a modern translation may be protected.' },
      {
        say: 'Then add a contingency: money held back for surprises. A common rule is ten percent of your costs. Lumber goes up. A bulb dies. Something breaks.',
        board: {
          title: 'Worked example: the budget',
          lines: [
            'Expense lines add up to $4,000',
            'Contingency, 10%: $4,000 × 0.10 = $400',
            'Total budget: $4,000 + $400 = $4,400',
            'Sponsor gift expected: $800',
            'Left for tickets to earn: $4,400 − $800 = $3,600',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through the build, plywood costs more than planned and the set is $150 over. Where should the extra $150 come from?',
          replies: [
            'The contingency line, which is held back for this',
            'Cancel the marketing, since nobody will notice',
            'Ask the actors to pay it out of pocket',
            'Skip the safety hardware to save money',
          ],
          right: 0,
          why: 'That is exactly what contingency is for. Cutting marketing leaves empty seats, and cutting safety hardware is never an option.',
        },
      },
      {
        say: 'Next: how many tickets must you sell so the show pays for itself? That is the break-even point: what tickets must earn, divided by the price.',
        board: {
          title: 'Break-even',
          lines: [
            'To earn from tickets = total budget − other income',
            'Break-even tickets = to earn ÷ ticket price',
            'Example: $3,600 ÷ $12 a ticket = 300 tickets',
            'Sell fewer than 300 and the show loses money',
          ],
        },
      },
      {
        solve: {
          title: 'How many tickets to break even?',
          prompt: 'Your expense lines add up to $5,000. Add a 10% contingency. A sponsor gives $1,100. Every ticket sells for $11. How many tickets must you sell to break even?',
          answer: 400,
          unit: 'tickets',
          hints: [
            'First find the total budget: $5,000 plus ten percent of $5,000.',
            'Total budget is $5,500. Subtract the $1,100 sponsor gift.',
            '$4,400 must come from tickets. Divide by $11.',
          ],
          solution: 'Contingency: $5,000 × 0.10 = $500. Budget: $5,500. Less the $1,100 gift: $4,400. Tickets: $4,400 ÷ $11 = 400.',
          after: 'Good. Now compare that number with your seats. If 400 is more than you can sell, change the plan now, not in tech week.',
        },
      },
      {
        say: 'Now the calendar. Do not plan forward from today. Plan backward from opening night, so each task is ready before the thing that needs it.',
        board: {
          title: 'A six-week rehearsal plan, counted backward',
          lines: [
            'Week 6: tech and dress rehearsals, then opening',
            'Weeks 4–5: run the acts. Props and costumes arrive',
            'Weeks 2–3: block the show. The set is being built',
            'Week 1: read-through. Designers show their plans',
            'Before: rights, venue and budget settled',
          ],
        },
      },
      { say: 'The set must be finished before tech week, so actors can rehearse on it.' },
      { say: 'Publicity should begin weeks before opening, often a month or more. Work backward and mark each date.' },
      { say: 'The venue sets limits. Ask how many it holds, when you can load in and strike, who runs the lights, and whether it is wheelchair accessible.' },
      {
        check: {
          ask: 'Your venue seats 90 by its posted limit. The show is sold out, and ten more people want to come. What should you do?',
          replies: [
            'Add ten folding chairs in the aisles',
            'Keep to the posted limit, add a performance or offer a waitlist',
            'Sell standing room at the back of the house',
            'Let them in free as extra comps',
          ],
          right: 1,
          why: 'The occupancy limit is set by the fire code, and the venue must obey it. Chairs in aisles can block exits. Add a performance or keep a waitlist instead.',
        },
      },
      {
        lab: {
          title: 'Put the plan on the table',
          at: 0,
          intro: 'Come to the table. I laid out cards for a small production. Let us build the budget and the calendar and see if the plan holds.',
          steps: [
            {
              do: 'Lay out the expense cards',
              see: 'Cards for rights, venue, set, costumes, lights and sound, props, marketing and insurance fill the table. Together they total $4,000.',
            },
            {
              do: 'Add the contingency card',
              ask: 'The cards total $4,000. Add a 10% contingency. What is the budget?',
              replies: ['$4,010', '$4,400', '$4,100'],
              right: 1,
              why: 'Ten percent of $4,000 is $400, so the budget is $4,400. Adding ten dollars is the common slip when you forget what ten percent is.',
            },
            {
              do: 'Place the calendar cards',
              ask: 'Opening is Friday of week 6. When must the set be finished?',
              replies: [
                'Before tech week begins',
                'During the last dress rehearsal',
                'After opening night',
              ],
              right: 0,
              why: 'Actors and crew rehearse the technical show on the finished set during tech week. Work finished late eats rehearsal time.',
            },
            {
              do: 'Check the seats against the budget',
              see: 'The theater has 80 seats and you plan 3 performances at $15. A sell-out earns 80 × 3 × $15 = $3,600. That is less than the $4,400 budget.',
            },
            {
              do: 'Fix the plan',
              see: 'You could add a fourth performance, find a sponsor, trim costs or raise the price. A producer fixes it now, on paper, before anything is built.',
            },
          ],
          record: 'In your own words: which line of the plan would worry you most, and what would you change first?',
          after: 'That is the producer\'s first week of work: lines, totals, dates and a hard look at the seats.',
        },
      },
      { note: { prompt: 'In your own words: what is a contingency, and why would a producer never skip it?', example: 'A contingency is money held back for surprises...' } },
      { pause: PAUSE },
      { say: 'A plan on paper is cheap to change. Every week it gets more expensive. Do the arithmetic early, and honestly.' },
    ],
    recap: [
      'List every expense in small lines, then add a 10% contingency for surprises.',
      'Break-even tickets = (budget − other income) ÷ ticket price.',
      'Plan the calendar backward from opening night; the set is done before tech week.',
      'Check the venue: capacity, load-in and strike times, accessibility, and the rights to the play.',
    ],
    words: [
      { term: 'producer', means: 'the person responsible for money, people and schedule' },
      { term: 'contingency', means: 'money held back to cover surprises, often 10%' },
      { term: 'break-even', means: 'the ticket sales needed to cover the show\'s cost' },
      { term: 'royalties', means: 'fees paid for the right to perform a protected play' },
      { term: 'load-in', means: 'bringing the set and equipment into the venue' },
      { term: 'public domain', means: 'works whose copyright has ended, free to perform' },
    ],
    homework: {
      deed: 'Plan a pretend show: a budget with contingency, break-even and a calendar',
      how: 'On paper or a spreadsheet pick any play. List ten expense lines with honest guesses, add 10%, subtract a sponsor gift, divide by a ticket price. Then count a six-week calendar back from opening.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'thea302-2',
    title: 'The rehearsal process and design meetings',
    minutes: 13,
    goals: [
      'Name the stages of a rehearsal process in order',
      'Run a production meeting and keep designers informed',
      'Write a useful rehearsal report from what happened in the room',
    ],
    steps: [
      {
        say: 'The plan is made. Now the work begins, and many people have to move together. Today is about how a rehearsal period is shaped and how the team talks.',
        board: {
          title: 'THEA 302 · Lesson 2: Rehearsal and design meetings',
          lines: [
            'Rehearsal: the actors and director build the show',
            'Design: sets, lights, sound and costumes are made',
            'Production meeting: where the two sides meet',
            'Rehearsal report: how news travels',
          ],
        },
      },
      { say: 'A show is not built in one room. Actors rehearse, carpenters build, costumers sew. Someone must connect all of them.' },
      {
        say: 'Rehearsals move through stages. Each one has a job, and skipping a stage costs you later.',
        board: {
          title: 'Stages of a rehearsal period',
          lines: [
            'Table work: read, discuss, understand the play',
            'Blocking: where actors move and stand',
            'Working: polish scenes, find the details',
            'Running: whole acts, then the whole show',
            'Tech and dress: add lights, sound, costumes, cues',
          ],
        },
      },
      { say: 'Early on, rehearse with substitutes: tape on the floor for walls, a chair for a throne, any cup for the real teacup.' },
      { say: 'Real pieces arrive later, and the actors need time with them before the audience does.' },
      { say: 'Set a date when actors must be off book: scripts down, lines known. Without a date, memorizing keeps getting pushed back.' },
      {
        say: 'Designers work from the director\'s concept. First the concept meeting, then sketches, a ground plan, a light plot or a sound plan.',
        board: {
          title: 'The design path',
          lines: [
            'Concept meeting: director shares the idea',
            'Designers return with sketches and plans',
            'Director and producer approve, or ask for changes',
            'Budget and deadlines are agreed before building',
          ],
        },
      },
      { say: 'Designers have deadlines too. A set cannot be built from a sketch that arrives late, and costumes cannot be sewn before measurements are taken.' },
      {
        say: 'The production meeting is the weekly check-in: director, designers, technical director, stage manager, producer. About an hour, with an agenda.',
        board: {
          title: 'A production meeting',
          lines: [
            'Agenda sent ahead; each department reports in turn',
            'Raise problems that cross departments',
            'Decide, and write who does what by when',
            'Stage manager sends the minutes the same day',
          ],
        },
      },
      {
        check: {
          ask: 'The set designer wants to move a door three feet stage left. Which choice is best?',
          replies: [
            'Move it, since sets belong to the set designer alone',
            'Wait until opening night to see if anyone notices',
            'Raise it at the production meeting, since blocking, lights and budget are all affected',
            'Ask the actors to adapt, because they are flexible',
          ],
          right: 2,
          why: 'A door moves traffic, shadows and cost. The director, the stage manager, the lighting designer and the producer all need to hear it before it changes.',
        },
      },
      {
        say: 'The stage manager writes a rehearsal report after every rehearsal, for designers, director and producer. Short, specific, sent that night.',
        board: {
          title: 'A good rehearsal report',
          lines: [
            'Date, hours, who was called, who was late or absent',
            'What we worked on and how far we got',
            'Notes by department: props, costumes, set, lights, sound',
            'Safety: any injury or near miss, written down',
            'What is planned for the next rehearsal',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in a useful rehearsal report?',
          replies: [
            'Rehearsal went fine',
            'Maya was not good today',
            'Act 2 ran two minutes long; the chair leg wobbles (set shop)',
            'Everyone had a lot of fun',
          ],
          right: 2,
          why: 'A report gives facts a department can act on: a timing, a problem and who should fix it. Vague praise and personal criticism help nobody.',
        },
      },
      {
        solve: {
          title: 'Rehearsal hours per hour of show',
          prompt: 'Rehearsals run 5 weeks, 4 rehearsals a week, 3 hours each. The finished show runs 90 minutes. How many hours of rehearsal go into each hour of performance?',
          answer: 40,
          unit: 'hours',
          hints: [
            'First find the total rehearsal hours: weeks times rehearsals times hours.',
            '5 × 4 × 3 = 60 hours. The show is 1.5 hours long.',
            'Divide 60 by 1.5.',
          ],
          solution: '5 weeks × 4 rehearsals × 3 hours = 60 hours. The show is 90 minutes, or 1.5 hours. 60 ÷ 1.5 = 40 hours of rehearsal per hour of show.',
          after: 'That is why a producer protects rehearsal time. Each lost rehearsal is a real piece of that 60 hours.',
        },
      },
      { say: 'Build breaks into every schedule. A short rest after about an hour keeps people sharp, and tired crews make dangerous mistakes.' },
      {
        lab: {
          title: 'Turn the rehearsal into a report',
          at: 1,
          intro: 'Come to the wings. Marcus has his notes from last night\'s rehearsal. Let us sort them so every department hears what it needs to hear.',
          steps: [
            {
              do: 'Read Marcus\'s raw notes',
              see: 'Four notes: the lead\'s cloak catches on the door. A teacup was dropped twice. The director wants a real candle in scene four. The Act 2 quick change took 45 seconds.',
            },
            {
              do: 'Sort the cloak problem',
              ask: 'The cloak catches on the door. Who needs to hear about it?',
              replies: [
                'The costume designer and the set builder',
                'The lighting designer only',
                'Nobody. The actor will manage',
              ],
              right: 0,
              why: 'Either the cloak is too long or the door is in the wrong place. Both departments can change something, so both need the note.',
            },
            {
              do: 'Deal with the candle',
              ask: 'The director wants a real candle flame in scene four. What is the best first move?',
              replies: [
                'Light real candles at the tech rehearsal and see',
                'Ask the venue about open flame rules and plan a battery candle as a backup',
                'Cut the scene',
              ],
              right: 1,
              why: 'Many venues ban open flame, and a fire marshal can say no. Ask early and have a safe substitute ready.',
            },
            {
              do: 'Plan the quick change',
              see: 'Marcus writes: the costume shop adds Velcro, props moves the hat to the wings and finds a sturdier teacup, and the cast drills the change with a stopwatch.',
            },
          ],
          record: 'In your own words: why does the rehearsal report go to designers and not only to the director?',
          after: 'That is the report. Short, specific and sent the same night. Departments can only fix what they hear about.',
        },
      },
      { explain: { ask: 'Explain in your own words what the production meeting is for and why the stage manager sends minutes.', look: ['departments', 'decisions', 'minutes', 'deadlines'], model: 'The production meeting is where the director, designers, crew and producer decide things that affect more than one department. The minutes record who agreed to do what by when, so nothing is forgotten.' } },
      { pause: PAUSE },
      { say: 'Good communication is the producer\'s best tool. Most disasters in a production start as something one person knew and never said.' },
    ],
    recap: [
      'A rehearsal period moves through table work, blocking, working, running, then tech and dress.',
      'Designers work from the director\'s concept and need deadlines that come before the build.',
      'The weekly production meeting settles what crosses departments; minutes record who does what by when.',
      'The stage manager\'s rehearsal report tells every department what it needs to hear, the same night.',
    ],
    words: [
      { term: 'table work', means: 'early rehearsals spent reading and discussing the play' },
      { term: 'off book', means: 'performing without a script in hand' },
      { term: 'production meeting', means: 'regular meeting of all departments about the show' },
      { term: 'rehearsal report', means: 'the stage manager\'s notes sent after each rehearsal' },
      { term: 'ground plan', means: 'the set designer\'s drawing of the set seen from above' },
      { term: 'light plot', means: 'the lighting designer\'s plan of every instrument' },
    ],
    homework: {
      deed: 'Write a rehearsal report for a real group practice you attend this week',
      how: 'Pick a team practice, band rehearsal, club meeting or study group. Afterward write the report: date, who came, what you worked on, notes by topic, any safety issue, what is next. Send it to someone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'thea302-3',
    title: 'Marketing, tickets and front of house',
    minutes: 13,
    goals: [
      'Write a clear announcement that tells people what they need to buy a ticket',
      'Work out ticket revenue with price tiers and comp tickets',
      'Explain what the house manager and ushers do on show night',
    ],
    steps: [
      {
        say: 'A show without an audience is just a rehearsal. This lesson is about getting people into seats and treating them well once they arrive.',
        board: {
          title: 'THEA 302 · Lesson 3: Marketing and front of house',
          lines: [
            'Marketing: telling the right people, early enough',
            'Ticketing: how they buy and how you count',
            'Front of house: everything the audience sees',
            'The audience is part of the show',
          ],
        },
      },
      { say: 'Ask who your audience is: friends and family, students, a neighborhood, fans of this play. Each group is reached in a different place.' },
      {
        say: 'Every poster or post answers the same few questions. If a stranger cannot find the answers at a glance, they will not come.',
        board: {
          title: 'What every announcement must say',
          lines: [
            'WHAT: the title, and one line about the show',
            'WHEN: dates and start times',
            'WHERE: the venue and address',
            'HOW MUCH: ticket prices',
            'HOW: where to buy tickets',
          ],
        },
      },
      { say: 'Use several channels: posters where your audience goes, social media, email and community calendars.' },
      { say: 'Send a press release to local papers. And remember that word of mouth is often the strongest promotion of all.' },
      { say: 'Start early. Many small theaters begin promoting a month or more ahead, and put tickets on sale as soon as the dates are firm.' },
      {
        say: 'Now tickets: online, at a box office, or at the door. Online sellers may add fees. General admission is any seat; reserved assigns seats.',
        board: {
          title: 'Counting ticket revenue',
          lines: [
            'Tiers: adult, student, senior at different prices',
            'Revenue = tickets sold × price, for each tier',
            'Comps are free tickets for cast, press, sponsors',
            'Comps fill seats but earn $0',
            'Example: 40 × $12 + 20 × $8 = $480 + $160 = $640',
          ],
        },
      },
      {
        check: {
          ask: 'One night you sell 50 tickets at $10 and give away 10 comps. How much ticket revenue did the night earn?',
          replies: [
            '$600',
            '$500',
            '$100',
            '$510',
          ],
          right: 1,
          why: 'Only paid tickets earn money: 50 × $10 = $500. The ten comps fill seats, but they bring in nothing.',
        },
      },
      {
        solve: {
          title: 'One night\'s box office',
          prompt: 'On one night you sell 70 adult tickets at $15 and 30 student tickets at $10. Twelve more people come on comps. How many dollars of ticket revenue did the night earn?',
          answer: 1350,
          unit: 'dollars',
          hints: [
            'Work out each tier separately, then add them.',
            'Adults: 70 × $15 = $1,050. Students: 30 × $10 = $300.',
            'Comps pay nothing. Add the two tiers.',
          ],
          solution: 'Adults: 70 × $15 = $1,050. Students: 30 × $10 = $300. Comps: 12 × $0 = $0. Total: $1,050 + $300 = $1,350.',
          after: 'Right. And 112 people sat in the house, so the room was fuller than the money says.',
        },
      },
      { say: 'A full house and a profitable house are different things. Count paid tickets and comps separately, every night.' },
      { say: 'Front of house is everything on the audience\'s side: box office, lobby, programs, ushers, seating. The house manager runs it.' },
      {
        say: 'The house opens about half an hour before the show. When the audience is seated, the house manager tells the stage manager.',
        board: {
          title: 'Front of house on show night',
          lines: [
            'Box office opens; will-call list ready',
            'Ushers hand out programs and help people find seats',
            'Know every exit; keep aisles and doors clear',
            'Seat wheelchair users in accessible spaces',
            'House manager tells the stage manager: house is ready',
          ],
        },
      },
      { say: 'The stage manager decides when to start, and may hold a few minutes for a crowd. A late-seating policy says when latecomers may enter.' },
      {
        check: {
          ask: 'A big group is still lined up at the box office at curtain time. Who decides whether to hold the start for a few minutes?',
          replies: [
            'The lead actor',
            'The stage manager, in talk with the house manager',
            'The first usher who sees the line',
            'The lighting technician',
          ],
          right: 1,
          why: 'The house manager reports the situation. The stage manager makes the call, because only the stage manager runs the start of the show.',
        },
      },
      {
        code: {
          title: 'Write the announcement',
          kind: 'write',
          prompt: 'Write a short announcement for a student production of A Midsummer Night\'s Dream. Include: the title, November 14 to 16, the Great Theater, tickets at $12 for adults and $8 for students, and where to buy them.',
          starter: 'Come see our show! It is going to be great.',
          tests: [
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Names the play', uses: 'Midsummer', flags: 'i' },
            { name: 'Gives the dates', uses: 'Nov(ember|\\.)?\\s+14', flags: 'i' },
            { name: 'Names the venue', uses: 'Great\\s+Theat(er|re)', flags: 'i' },
            { name: 'States the adult price', uses: '\\$12' },
            { name: 'States the student price', uses: '\\$8' },
            { name: 'Says where to buy tickets', uses: 'box office|online|at the door|website', flags: 'i' },
          ],
          hints: [
            'Begin with the title and what kind of show it is, in one sentence.',
            'Give the dates, the venue and the prices next.',
            'Finish with how to buy tickets. Use plain, specific words.',
          ],
          solution: 'The Highstrand Players present A Midsummer Night\'s Dream, Shakespeare\'s comedy of lovers, fairies and one very confused actor. Performances run November 14 to 16 in the Great Theater. Tickets cost $12 for adults and $8 for students. Buy them online or at the box office before each show.',
          review: 'Does a stranger learn what, when, where, how much and how to buy? Is the language clear and specific rather than only enthusiastic?',
          after: 'That announcement answers every question a stranger has. Notice what you did not need: any hype.',
        },
      },
      { note: { prompt: 'In your own words: what five things must every poster or post tell a stranger?', example: 'What, when, where, how much, and how to buy...' } },
      { pause: PAUSE },
      { say: 'Treat the audience as guests. They remember how the evening felt long after they forget the details of the play.' },
    ],
    recap: [
      'Every announcement says what, when, where, how much and how to buy.',
      'Start promotion early and use several channels; word of mouth often works best.',
      'Revenue is tickets sold times price for each tier; comps fill seats but earn nothing.',
      'The house manager runs front of house and tells the stage manager when the house is ready.',
    ],
    words: [
      { term: 'front of house', means: 'everything on the audience\'s side: box office, lobby, ushers' },
      { term: 'house manager', means: 'the person in charge of the audience\'s experience' },
      { term: 'comp ticket', means: 'a free ticket given to cast, press or sponsors' },
      { term: 'will call', means: 'tickets held at the box office for pickup' },
      { term: 'general admission', means: 'tickets with no assigned seat' },
      { term: 'press release', means: 'a short announcement sent to news outlets' },
    ],
    homework: {
      deed: 'Make a poster or post for a real event and test it on a stranger',
      how: 'Choose a real event: a club night, concert or fundraiser. Write the poster with what, when, where, how much and how to buy. Show it to someone for five seconds, hide it, and ask them to tell you each fact.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'thea302-4',
    title: 'Performing, striking and the post-mortem',
    minutes: 14,
    goals: [
      'Describe a performance night from the call to the curtain call',
      'Strike a set and lights safely, in order',
      'Close the books and run a useful post-mortem',
    ],
    steps: [
      {
        say: 'Opening night. Everything you planned meets the audience. After the last bow comes the part people forget: striking, the books, and learning.',
        board: {
          title: 'THEA 302 · Lesson 4: Performing and striking',
          lines: [
            'Performance: the same show, safely, every night',
            'Strike: take the show down in order',
            'Close the books: income, expenses, thank-yous',
            'Post-mortem: learn what to repeat and what to change',
          ],
        },
      },
      { say: 'Cast and crew arrive early. Fifteen minutes early is on time. Actors check in with the stage manager so everyone knows who is in the building.' },
      {
        say: 'Before every performance the crew runs checks: stage swept, props set, lights and sound tested. Then the stage manager calls the time.',
        board: {
          title: 'Before the audience arrives',
          lines: [
            'Sweep and check the stage floor for hazards',
            'Props preset on their tables, in order',
            'Light check: every lamp and cue works',
            'Sound check: levels and every cue',
            'Calls: half hour, fifteen, five, then places',
          ],
        },
      },
      { say: 'During the show the stage manager calls cues from the prompt book. First a warning, “Lights twelve, standby.” Then “Lights twelve, go.”' },
      { say: 'The crew keeps the headsets quiet. Everyone can hear the stage manager, and only the stage manager calls cues.' },
      { say: 'If something goes wrong, keep going when it is safe. A dropped prop or missed line can be absorbed. If anyone could be hurt, the show stops.' },
      { say: 'After each performance the stage manager writes a show report: the running time, any problems, any injuries. It becomes the record of the run.' },
      { say: 'The show ends with the curtain call, the bows, on cues from the stage manager. Then the house lights come up and the audience leaves.' },
      { say: 'The audience is the last ingredient. A show often changes once real people laugh, gasp and go quiet, so expect it to grow.' },
      {
        check: {
          ask: 'In the middle of act two, a lamp flickers and a spark falls. Actors keep acting. What does a safe stage manager do?',
          replies: [
            'Keep the show going so nobody notices',
            'Hold the show, clear the area, and send a technician to check the lamp',
            'Ask the audience to be patient and do nothing',
            'Wait until the interval and hope it stops',
          ],
          right: 1,
          why: 'Safety outranks the show. A spark can start a fire or hurt someone. The show can be held for a few minutes; a fire or an injury cannot be undone.',
        },
      },
      {
        say: 'The last performance ends. Applause fades. Then comes the strike: taking the show down. It is a job for everyone, and it needs a plan like any other.',
        board: {
          title: 'A strike in order',
          lines: [
            'Clear the stage; collect props, borrowed items first',
            'Return rentals and loans to their owners',
            'Remove lamps and gels once they have cooled',
            'Take apart the set; save lumber and hardware to reuse',
            'Sweep, clean and leave the venue as you found it',
          ],
        },
      },
      { say: 'Strike has risks. Tired people handle sharp tools and heavy pieces. Wear closed shoes, lift with a partner, never stand under someone on a ladder.' },
      {
        lab: {
          title: 'Strike a lamp, safely',
          at: 2,
          intro: 'Come up to the lighting gallery. Bea will show you how a lamp comes down at strike. Pay attention to the order.',
          steps: [
            {
              do: 'Check the lamp after the show',
              see: 'The lamp was switched off a few minutes ago, but its housing is still hot. Bea unplugs it and waits until it has fully cooled before anyone touches it.',
            },
            {
              do: 'Climb with a spotter',
              see: 'One person climbs while another holds the ladder and watches. Tools go in a pouch or on a lanyard, and the floor under the work is kept clear of people.',
            },
            {
              do: 'Take the lamp off the pipe',
              ask: 'Bea says never undo the safety cable first. Why not?',
              replies: [
                'It is the only thing holding the cord',
                'If the clamp lets go, the cable is all that keeps the lamp from falling',
                'The cable is needed to focus the beam',
              ],
              right: 1,
              why: 'Lamps are heavy and the gallery is high. Hold the lamp in your hands first, then release the clamp, and take off the safety cable last.',
            },
            {
              do: 'Label and store the lamp',
              see: 'Bea tags each lamp with its position and puts the gel and the cable with it. The count of lamps must match the inventory list before anyone goes home.',
            },
          ],
          record: 'In your own words: why is the safety cable the last thing you remove?',
          after: 'Slow, in order, with a partner. That is how professionals strike every night of the week.',
        },
      },
      {
        say: 'Now the books. Add up what the show earned and spent, compare it with the budget, pay every bill, return deposits and thank sponsors in writing.',
        board: {
          title: 'Worked example: closing the books',
          lines: [
            'Ticket income: $3,900',
            'Sponsor gift: $800. Total income: $4,700',
            'Actual spending: $4,150 (budget was $4,400)',
            'Net result: $4,700 − $4,150 = $550',
          ],
        },
      },
      {
        solve: {
          title: 'Did the show make money?',
          prompt: 'A show earns $5,200 from tickets and a $600 sponsor gift. It spends $5,450 in all. What is the net result in dollars? A loss is a negative number.',
          answer: 350,
          unit: 'dollars',
          accept: ['+350', '$350 profit'],
          hints: [
            'Add all the income first: tickets plus the gift.',
            'Income is $5,800. Spending is $5,450.',
            'Subtract spending from income.',
          ],
          solution: 'Income: $5,200 + $600 = $5,800. Spending: $5,450. Net: $5,800 − $5,450 = $350. A positive number means money left over.',
          after: 'Good. Keep this record: next year\'s budget starts from it.',
        },
      },
      {
        say: 'Last, the post-mortem: a meeting a week or so after closing. It is not a trial. The goal is what to repeat and what to change.',
        board: {
          title: 'The post-mortem',
          lines: [
            'What went well and should happen again?',
            'What went badly, and what caused it?',
            'Budget against actual: where were we off?',
            'Write it down, with names for any follow-up',
            'Archive: prompt book, photos, contacts, receipts',
          ],
        },
      },
      {
        check: {
          ask: 'Which post-mortem note is the most useful?',
          replies: [
            'The set designer messed up',
            'Everything was fine',
            'Tickets went on sale ten days late, so week one was thin: set the date earlier',
            'Never work with students again',
          ],
          right: 2,
          why: 'A good note names a cause and a fix. Blame and vague comfort do not tell the next team what to do differently.',
        },
      },
      { explain: { ask: 'Explain in your own words why a post-mortem should look at causes and not blame people.', look: ['causes', 'learn', 'next time', 'blame'], model: 'Blame makes people hide mistakes. Looking at causes shows what to change in the plan, so the next production repeats what worked and fixes what did not.' } },
      { pause: PAUSE },
    ],
    recap: [
      'On show night: early arrival, pre-show checks, calls, then cues called by the stage manager.',
      'Safety outranks the show; the stage manager stops it when anyone could be hurt.',
      'Strike in order and with a partner; cool lamps, the safety cable last, and count everything.',
      'Close the books against the budget, thank people, and hold a post-mortem that looks at causes.',
    ],
    words: [
      { term: 'strike', means: 'take down the set and equipment after the final show' },
      { term: 'places', means: 'the call for actors to take their starting positions' },
      { term: 'standby', means: 'the warning given before a cue is called' },
      { term: 'show report', means: 'the stage manager\'s record of each performance' },
      { term: 'post-mortem', means: 'the team\'s look back at what worked and what did not' },
      { term: 'archive', means: 'the saved record of a production for future use' },
    ],
    homework: {
      deed: 'Hold a ten-minute post-mortem on something you finished recently',
      how: 'Pick a project, event or performance you did with others, or alone. Write three things that went well, three that did not, and the cause of each. Choose one change for next time and write it down.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your show\'s budget is $2,400. A grant covers $600 and tickets are $10 each. How many tickets must you sell to break even?',
    replies: ['180', '240', '300', '120'],
    right: 0,
    why: '$2,400 minus the $600 grant leaves $1,800 for tickets to earn. $1,800 ÷ $10 = 180 tickets.',
  },
  {
    ask: 'Why do producers add a contingency of about ten percent to a budget?',
    replies: [
      'To pay the cast more',
      'To cover surprises, like a price rise or a broken piece',
      'To make the budget look larger to sponsors',
      'To avoid counting small expenses',
    ],
    right: 1,
    why: 'Contingency is a reserve for things nobody could foresee. It is not extra spending money.',
  },
  {
    ask: 'Opening night is fixed. How should a producer build the calendar?',
    replies: [
      'Forward from today, hoping the date fits',
      'Backward from opening night, so each task is finished before what depends on it',
      'From the first rehearsal only, leaving the rest open',
      'By asking each department to choose its own deadlines',
    ],
    right: 1,
    why: 'The opening date cannot move, so the plan counts backward from it. The set before tech, tech before opening, and so on.',
  },
  {
    ask: 'Which meeting settles an issue that touches the set, the lights and the budget all at once?',
    replies: [
      'The audition',
      'The actors\' warm-up',
      'The strike',
      'The production meeting',
    ],
    right: 3,
    why: 'The production meeting brings every department together, so a decision that crosses departments is settled once and written down in the minutes.',
  },
  {
    ask: 'In what order do the stages of a rehearsal period usually run?',
    replies: [
      'Run the whole show, then block it, then read it',
      'Dress, tech, blocking, table work',
      'Table work, blocking, working scenes, running, then tech and dress',
      'Blocking, dress, table work, running',
    ],
    right: 2,
    why: 'Actors must understand the play before they move, and must move before they can polish. Tech and dress come once the show itself is solid.',
  },
  {
    ask: 'A night\'s house has 90 paid adult tickets at $10 and 20 comps. What is the ticket revenue?',
    replies: ['$1,100', '$200', '$1,000', '$900'],
    right: 3,
    why: 'Only paid tickets earn. 90 × $10 = $900. The 20 comps fill seats and bring in $0.',
  },
  {
    ask: 'Which set of facts must a poster give so a stranger can buy a ticket?',
    replies: [
      'Cast photos, the director\'s biography and thanks',
      'What, when, where, how much and how to buy',
      'The plot ending and the costume list',
      'The budget and the sponsor list',
    ],
    right: 1,
    why: 'A stranger needs the show, the dates, the place, the price and the way to buy. Everything else is secondary.',
  },
  {
    ask: 'During a show the stage manager says, “Lights twelve, standby.” What does that mean?',
    replies: [
      'Light cue twelve is about to be called; be ready',
      'Light cue twelve is canceled',
      'Light cue twelve must happen immediately',
      'The lights are broken and must be reset',
    ],
    right: 0,
    why: 'Standby is the warning. The cue itself happens on the later word go, so the operator is ready and not surprised.',
  },
  {
    ask: 'You are removing a stage lamp from a pipe at strike. What is the safe order?',
    replies: [
      'Cable off first, then clamp, then hold the lamp',
      'Remove the clamp while the lamp is still hot',
      'Unplug it and let it cool, hold the lamp, release the clamp, and take off the safety cable last',
      'Pull the lamp by its cord',
    ],
    right: 2,
    why: 'A hot lamp can burn you, so unplug it and let it cool. The safety cable stays on until the lamp is in your hands so it cannot fall.',
  },
  {
    ask: 'After closing, the team meets to talk through the production and agree on changes for next time. What is that meeting called?',
    replies: [
      'A table read',
      'A call',
      'A post-mortem',
      'A load-in',
    ],
    right: 2,
    why: 'The post-mortem looks back at what worked and what did not, with budget against actual, so the next production starts smarter.',
  },
];
