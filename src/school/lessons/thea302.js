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
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'thea302-5',
    title: "When the numbers move: budget variance",
    minutes: 12,
    goals: [
      "Compare each budget line with what it actually cost",
      "Count committed costs, not only paid receipts",
      "Recalculate break-even when costs or prices change",
    ],
    steps: [
      {
        say: "In the first unit you built a budget. Now it meets the real world. Prices change, and the producer's job is to notice early and adjust.",
        board: {
          title: "THEA 302 · Lesson 5: Budget variance",
          lines: [
            "Budget: what you planned to spend on a line",
            "Actual: what the line really cost",
            "Variance = actual − budget",
            "Plus means over budget. Minus means under",
          ],
        },
      },
      { say: "Let us work one real case. The set shop budgeted $900 for lumber and paint. The receipts and orders now add up to $1,020." },
      {
        say: "Variance is actual minus budget. $1,020 minus $900 is plus $120. The set line is $120 over. Costumes were budgeted at $600 and cost $540: minus $60.",
        board: {
          title: "Worked example: two lines",
          lines: [
            "Set: budget $900, actual $1,020, variance +$120",
            "Costumes: budget $600, actual $540, variance −$60",
            "Net of the two lines: +$120 − $60 = +$60 over",
            "Contingency was $400, so $340 is left",
          ],
        },
      },
      { say: "Read the sign carefully. A minus on a line is good news, but do not spend it before the other lines have finished their work." },
      { say: "Notice what happened to the contingency. It absorbed the net overrun. A good producer tells the team when contingency gets used, not after it is gone." },
      {
        say: "Now the first trap. Count committed costs. If you ordered plywood and the invoice has not arrived, that money is still spent. It is committed.",
        board: {
          title: "Paid vs. committed",
          lines: [
            "Paid: the money has left your account",
            "Committed: ordered or promised, invoice not paid yet",
            "Track both. Committed is the one that surprises people",
            "Actual for variance = paid + committed",
          ],
        },
      },
      {
        check: {
          ask: "Your receipts for lights total $210. You also ordered $90 of gels that arrive next week. What is the lighting line's actual cost?",
          replies: [
            "$210, since only receipts count",
            "$300, paid plus committed",
            "$90, since only new orders count",
            "$120, the difference of the two",
          ],
          right: 1,
          why: "The gels are a promise to pay. Counting only receipts hides $90 of spending and makes the line look healthier than it is.",
        },
      },
      { say: "Second trap: moving money quietly. You can shift money between lines, but safety lines, such as fire-retardant treatment, never give any." },
      { say: "Third trap: waiting. Check the budget weekly at the production meeting. An overrun in week two is a decision. In week six it is a crisis." },
      {
        solve: {
          title: "Total variance of three lines",
          prompt: "Set: budget $1,200, actual $1,410. Costumes: budget $700, actual $655. Lights: budget $300, actual $345. What is the total variance of the three lines? Plus means over.",
          answer: 210,
          unit: "dollars over",
          hints: [
            "Find each line's variance first: actual minus budget.",
            "Set +$210, costumes −$45, lights +$45.",
            "Add them, keeping the signs: 210 − 45 + 45.",
          ],
          solution: "Set: 1,410 − 1,200 = +210. Costumes: 655 − 700 = −45. Lights: 345 − 300 = +45. Total: 210 − 45 + 45 = +210. The three lines are $210 over.",
          after: "Good. Look at it as a producer: one overrun is hiding behind one saving. Both belong in your report.",
        },
      },
      {
        check: {
          ask: "In week three the set line is $200 over. The contingency has $350 left. What is the best move?",
          replies: [
            "Say nothing and hope costumes come in low",
            "Take $200 from the safety line",
            "Tell the team, record the overrun, and decide whether to use contingency or trim elsewhere",
            "Cancel the programs to cover it",
          ],
          right: 2,
          why: "An overrun is a decision for the production meeting. Contingency is there for this, but only with everyone knowing. Safety is never the place to cut.",
        },
      },
      {
        say: "Costs are not the only thing that moves. When final costs are known, recalculate break-even. One new wrinkle: you cannot sell part of a ticket.",
        board: {
          title: "Break-even again, rounded up",
          lines: [
            "Final costs $5,200, sponsor gift $1,000",
            "Tickets must earn $5,200 − $1,000 = $4,200",
            "Price $14: $4,200 ÷ 14 = 300 exactly",
            "If it is not whole, round UP to the next ticket",
          ],
        },
      },
      {
        solve: {
          title: "Break-even after the final costs",
          prompt: "Final costs came to $6,200. A sponsor gave $1,000. Tickets are $14 each. How many tickets must you sell to cover the costs? Round up to a whole ticket.",
          answer: 372,
          unit: "tickets",
          hints: [
            "Tickets must earn $6,200 minus the $1,000 gift.",
            "$5,200 divided by $14 is about 371.4.",
            "You cannot sell 0.4 of a ticket. Round up.",
          ],
          solution: "$6,200 − $1,000 = $5,200 to earn. $5,200 ÷ $14 = 371.43. Selling 371 would fall short, so round up: 372 tickets.",
          after: "Rounding down would leave you a few dollars short. Always round break-even up.",
        },
      },
      { say: "Keep a one-page budget report: line, budget, actual, variance and a short note. Bring it to every production meeting." },
      { say: "Whenever a line moves by more than about ten percent, write down why. Next time you plan a show, that note will save you." },
      { note: { prompt: "Write your own rule for a weekly budget check: what you will look at, and when.", example: "Every Tuesday I will list paid and committed costs for each line..." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "A budget is not a promise you make once. It is a conversation you keep having with the facts." },
    ],
    recap: [
      "Variance = actual − budget. Plus is over, minus is under.",
      "Actual means paid plus committed. Track orders before the invoices arrive.",
      "Check weekly, tell the team when contingency is used, and never cut safety.",
      "Round break-even up: you cannot sell part of a ticket.",
    ],
    words: [
      { term: "variance", means: "actual cost minus budgeted cost; plus means over budget" },
      { term: "committed cost", means: "money promised or ordered but not yet paid" },
      { term: "actual", means: "what a line has really cost so far" },
      { term: "reforecast", means: "recalculating the budget from what is now known" },
    ],
    homework: {
      deed: "Make a budget tracker with variance for any small event you plan",
      how: "1. Open a spreadsheet (Google Sheets or Excel) or a sheet of paper. 2. Make columns: line, budget, paid, committed, actual, variance. 3. Fill in eight lines of a real or pretend event with invented costs. 4. Use a formula (or your calculator) for actual and variance. 5. Make two lines go over and one come in under, and write one sentence on what you would do.",
    },
  },

  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'thea302-6',
    title: "Rehearsal scheduling: calls, conflicts and time",
    minutes: 13,
    goals: [
      "Find a rehearsal day that works for the people a scene needs",
      "Call only the people needed, and only for when they are needed",
      "Count real working time after breaks",
    ],
    steps: [
      {
        say: "Rehearsal time is the most precious thing in the whole budget, and it does not come back. Today we practice scheduling it well.",
        board: {
          title: "THEA 302 · Lesson 6: Scheduling rehearsals",
          lines: [
            "Conflict: a date someone cannot come",
            "Call: the time a person must arrive",
            "Call sheet: who is needed, when, and for what",
            "Working time = total time − breaks",
          ],
        },
      },
      { say: "Collect conflicts early. At the first read-through, hand every actor and crew member a calendar and ask for every date they cannot attend." },
      { say: "Conflicts come in two kinds: hard ones, like a job or an exam, and soft ones, like a party. Ask for both, and treat hard ones as fixed." },
      { say: "Collect them once, in writing. A conflict mentioned in the hallway in week four will be forgotten, and then somebody's scene has no partner." },
      {
        say: "A puzzle you will meet every show: scene 2 needs Ana, Ben and Cy. Ana is out Tuesday. Ben is out Thursday. Cy is free Tuesday, Thursday or Saturday.",
        board: {
          title: "Worked example: find the day",
          lines: [
            "Scene 2 needs Ana, Ben and Cy",
            "Ana: not Tuesday. Ben: not Thursday",
            "Cy: Tuesday, Thursday or Saturday only",
            "Tuesday fails (Ana). Thursday fails (Ben)",
            "Saturday works for all three",
          ],
        },
      },
      {
        check: {
          ask: "Dee cannot do Monday or Friday. Eli can only do Friday or Sunday. A scene needs both. Which day works?",
          replies: [
            "Monday",
            "Friday",
            "Sunday",
            "No day, so the scene cannot be rehearsed",
          ],
          right: 2,
          why: "Friday is out for Dee, Monday is out for Eli. Sunday is open for both. Check each day against every person, one at a time.",
        },
      },
      { say: "Next, who to call. The most common mistake is calling everyone for the whole evening. Actors who sit for two hours waiting resent it, and they should." },
      {
        say: "Instead build the call sheet scene by scene. List who is in each scene, give each scene a time, and call each person for the first scene they are in.",
        board: {
          title: "A call sheet, in order",
          lines: [
            "7:00 Scene 1: Dee, Ben. Call time 6:50",
            "7:50 Scene 2: Ana, Ben, Cy. Call time 7:40",
            "Send it the evening before",
            "Include place, what to bring, and who to contact",
          ],
        },
      },
      { say: "Call people a few minutes before their scene, and say so on the sheet. Ten minutes early is a courtesy; two hours early wastes an evening." },
      {
        check: {
          ask: "Tonight Ana and Cy appear only in scene 2, at 7:50. Dee and Ben open the evening at 7:00. When should Ana and Cy be called?",
          replies: [
            "7:00, with everyone",
            "7:40, shortly before their scene",
            "9:00, after the scene ends",
            "Whenever they feel like arriving",
          ],
          right: 1,
          why: "Call people shortly before they are needed. Calling everyone at 7:00 wastes their time. Calling them after the scene means the scene cannot be done.",
        },
      },
      {
        say: "Before you send any schedule, run this checklist. It takes a minute, and it catches most of the mistakes that make people angry.",
        board: {
          title: "Check the schedule before sending",
          lines: [
            "Does each scene have everyone it needs that day?",
            "Is anyone called much earlier than needed?",
            "Is there a break, and a little spare time?",
            "Are place, time and a contact number on the sheet?",
          ],
        },
      },
      {
        solve: {
          title: "Working time left in an evening",
          prompt: "Rehearsal runs 6:30 to 9:30 pm, which is 180 minutes. You give two 10-minute breaks. You plan three scenes of 35, 50 and 40 minutes. How many working minutes are left over?",
          answer: 35,
          unit: "minutes",
          hints: [
            "Subtract the two breaks from 180 minutes first.",
            "180 − 20 = 160 working minutes.",
            "Add the scenes (35 + 50 + 40) and subtract from 160.",
          ],
          solution: "Working time: 180 − 2×10 = 160. The scenes take 35 + 50 + 40 = 125. Left over: 160 − 125 = 35 minutes.",
          after: "That spare time is your cushion. A schedule with no spare time is a schedule that will run late.",
        },
      },
      {
        lab: {
          title: "Build tonight's call sheet",
          at: 1,
          intro: "Come to the wings. Marcus has the actors' availability on a clipboard and a rehearsal to schedule. Let us turn it into a call sheet.",
          steps: [
            {
              do: "Read the availability clipboard",
              see: "Ana is out on Tuesday. Ben is out on Thursday. Cy is only free Tuesday, Thursday and Saturday. Dee is free any day. Scene 2 needs Ana, Ben and Cy.",
            },
            {
              do: "Choose the day for scene 2",
              ask: "Which day can you rehearse scene 2 with all three?",
              replies: ["Tuesday", "Thursday", "Saturday"],
              right: 2,
              why: "Ana is out on Tuesday and Ben is out on Thursday. Only Saturday suits all three, and Cy is free that day too.",
            },
            {
              do: "Set the call times",
              ask: "Scene 1 (Dee, Ben) starts at 10:00 and scene 2 at 10:50. When is Cy called?",
              replies: ["10:00", "10:40", "11:30"],
              right: 1,
              why: "Cy appears only in scene 2, so a call just before 10:50 respects his time. 10:00 wastes it, and 11:30 is too late.",
            },
            {
              do: "Pin the call sheet to the board",
              see: "Marcus checks the sheet: date, place, call times, scene times, a break, and his phone number for late news. He sends it the night before.",
            },
          ],
          record: "In your own words: what two things on a call sheet would stop the most confusion?",
          after: "That is a call sheet that respects everyone's time, and good habits in the wings pay back in the room.",
        },
      },
      { say: "Respect the end time. Ending on time is a promise, and breaking it teaches people to stop trusting the schedule." },
      { say: "Check the rules for anyone under eighteen. Schools and parents may limit how late students rehearse, so ask first." },
      { say: "One last habit. If someone is out, do not cancel the evening. Rehearse another scene, or have the stage manager read the part, and keep working." },
      { explain: { ask: "Explain in your own words why you call actors scene by scene instead of all at once.", look: ["wait", "time", "scene", "respect"], model: "Actors are only needed when their scene is being worked. Calling everyone for the whole evening wastes their time, so a good call sheet calls each person shortly before their scene begins." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "A good schedule is invisible. The actors just feel that their time was treated as valuable. That is the sign of a good producer." },
    ],
    recap: [
      "Collect every conflict in writing at the start, then test each day against each person.",
      "Call people scene by scene, shortly before they are needed.",
      "Working time is total time minus breaks; leave a cushion.",
      "If someone is out, rehearse something else rather than canceling.",
    ],
    words: [
      { term: "conflict", means: "a date a person cannot attend" },
      { term: "call time", means: "the time a person must arrive" },
      { term: "call sheet", means: "the daily list of who comes when, and for what" },
      { term: "cushion", means: "spare time left in a schedule for the unexpected" },
    ],
    homework: {
      deed: "Write a call sheet for a pretend rehearsal with three scenes",
      how: "1. Invent four actors and note a day each cannot come. 2. Write three scenes and who is in each. 3. Find a day that works for the scene with the most people. 4. Make a call sheet: date, place, scene times, and a call time for each person. 5. Add a ten-minute break, and count the working minutes left over.",
    },
  },

  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'thea302-7',
    title: "Ticket pricing, tiers and sell-through",
    minutes: 12,
    goals: [
      "Work out revenue when prices differ by ticket type",
      "Express break-even as a share of your seats",
      "Decide who pays a ticketing fee",
    ],
    steps: [
      {
        say: "In unit one you counted revenue at one price. Real shows usually have more than one: adults, students, seniors. Today we work with the mix.",
        board: {
          title: "THEA 302 · Lesson 7: Pricing and sell-through",
          lines: [
            "Tier: a ticket type with its own price",
            "Revenue = tickets sold × price, tier by tier",
            "Sell-through: tickets sold ÷ seats available",
            "Break-even sell-through shows how risky a plan is",
          ],
        },
      },
      { say: "Why tiers at all? A student discount fills seats that would otherwise be empty. An empty seat earns nothing, so a cheaper ticket is better than none." },
      {
        say: "Here is the worked case. 80 seats, three performances. For each night, 60 adults pay $15 and 20 students pay $10. What does a full house earn in all?",
        board: {
          title: "Worked example: a full house",
          lines: [
            "Adults: 60 × $15 = $900 a night",
            "Students: 20 × $10 = $200 a night",
            "One night: $900 + $200 = $1,100",
            "Three nights: $1,100 × 3 = $3,300",
          ],
        },
      },
      { say: "Compute each tier on its own line, then add. Mixing them into one average price is how people make mistakes." },
      {
        check: {
          ask: "A night has 50 adults at $12 and 30 students at $8. What is the revenue for the night?",
          replies: [
            "$600",
            "$840",
            "$1,000",
            "$960",
          ],
          right: 1,
          why: "Adults: 50 × 12 = $600. Students: 30 × 8 = $240. Together $840. Using a single $12 price for everyone would give $960 and overstate it.",
        },
      },
      { say: "Now sell-through. Break-even in tickets is useful, but break-even as a share of your seats tells you how hard the goal is." },
      {
        say: "Suppose you must sell 300 tickets with 4 performances of 90 seats. That is 360 seats, and 300 ÷ 360 is about 83 percent. A demanding goal.",
        board: {
          title: "Break-even sell-through",
          lines: [
            "Seats available = performances × seats each",
            "4 × 90 = 360 seats",
            "300 ÷ 360 = 0.833, about 83 percent",
            "Many producers want break-even well under that",
          ],
        },
      },
      { say: "A common rule of thumb is to plan so that break-even falls well below full houses. A plan that needs every seat sold has no room for a rainy night." },
      {
        solve: {
          title: "Break-even as a share of seats",
          prompt: "You must sell 240 tickets to break even. You have 3 performances of 100 seats each. What percent of all seats must you sell? Answer to the nearest whole percent.",
          answer: 80,
          tolerance: 0.5,
          unit: "percent",
          hints: [
            "Find all the seats first: 3 times 100.",
            "There are 300 seats in all.",
            "240 divided by 300, as a percent.",
          ],
          solution: "Seats: 3 × 100 = 300. 240 ÷ 300 = 0.80, or 80 percent. You would need four out of every five seats sold.",
          after: "Eighty percent is risky. You could add a performance, lower costs, or find another sponsor. Better to see it now.",
        },
      },
      { say: "Comps fill seats but are not sales. Track them in a separate column so your sell-through stays honest." },
      { say: "Set prices in whole dollars where you can. It makes cash at the door simple and the math easy to check." },
      { say: "Next, fees. Most online ticketing platforms add a fee per ticket. Read the fee page before choosing one, and decide who pays it: the customer or you." },
      {
        say: "If the customer pays the fee, your revenue is the ticket price. If you absorb it, subtract it. A $12 ticket with a $1 fee you absorb nets $11.",
        board: {
          title: "Who pays the fee?",
          lines: [
            "Customer pays: the price they see is higher, you keep it all",
            "You absorb: you net price − fee on every ticket",
            "Break-even must use what you actually keep",
            "Read the platform's fee page before you commit",
          ],
        },
      },
      {
        check: {
          ask: "Tickets are $12 and you absorb a $1 platform fee. How many tickets cover $2,200 of costs?",
          replies: [
            "184, using $12",
            "200, using $11",
            "220, using $10",
            "2,200, one ticket per dollar",
          ],
          right: 1,
          why: "You keep $12 − $1 = $11 per ticket. $2,200 ÷ $11 = 200. Using $12 would leave you short, because the fee comes off every ticket.",
        },
      },
      { explain: { ask: "Explain why a student price can raise your total revenue even though it is lower than the adult price.", look: ["empty", "seat", "fill", "nothing"], model: "A seat left empty earns nothing. A student who would not pay the adult price will often buy a cheaper ticket, so the discounted seat brings in money that would not otherwise exist." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Pricing is part math and part honesty. Do the math before you set the price, and keep it where the whole team can see it." },
    ],
    recap: [
      "Compute revenue tier by tier, then add. Do not average the prices.",
      "Sell-through = tickets sold ÷ seats available; break-even as a share of seats shows the risk.",
      "A discounted seat earns more than an empty one.",
      "If you absorb a ticketing fee, break-even uses the price minus the fee.",
    ],
    words: [
      { term: "tier", means: "a type of ticket with its own price, such as adult or student" },
      { term: "sell-through", means: "the share of available seats that are sold" },
      { term: "ticketing fee", means: "a per-ticket charge added by an online ticket platform" },
      { term: "house", means: "the audience, or the seating area they sit in" },
    ],
    homework: {
      deed: "Price a pretend three-night run and find the break-even sell-through",
      how: "1. Choose a venue size from 60 to 120 seats and three performances. 2. Invent a total cost and a sponsor gift. 3. Set two ticket prices, adult and student. 4. Work out revenue for a full house, tier by tier. 5. Find how many tickets break even and what percent of your seats that is, then write one sentence on whether the plan is safe.",
    },
  },

  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'thea302-8',
    title: "Tech week: cue sheets, cue-to-cue and timing",
    minutes: 13,
    goals: [
      "Read a cue sheet and spot a conflict between cues",
      "Plan the order of a tech week",
      "Estimate how long a cue-to-cue will take",
    ],
    steps: [
      {
        say: "Tech week is when the show meets its lights, sound and scenery. It looks chaotic, but it is the most carefully planned week of the whole process.",
        board: {
          title: "THEA 302 · Lesson 8: Tech week",
          lines: [
            "Cue: one change of light, sound or scenery",
            "Cue sheet: the list of cues, each with its trigger",
            "Paper tech: the team walks through the cues on paper",
            "Cue-to-cue: run only the cue moments, skipping the rest",
          ],
        },
      },
      { say: "Tech week has an order. The team does paper tech first, then cue-to-cue, then full technical rehearsals, then dress rehearsals with costumes." },
      {
        say: "Paper tech comes before the actors arrive. Director, designers and stage manager decide on paper where each cue goes. Nothing is built twice.",
        board: {
          title: "Order of tech week",
          lines: [
            "Paper tech: decide each cue, on paper",
            "Cue-to-cue: run the cues, skip the talking",
            "Technical rehearsal: whole show, with cues, stops allowed",
            "Dress: costumes, makeup, no stops if possible",
          ],
        },
      },
      {
        say: "A cue sheet gives each cue a number, a type, a trigger and a note. For example: Light cue 14, 'sunset fade', on the line 'We shall meet again.'",
        board: {
          title: "A cue sheet line",
          lines: [
            "Light 14: sunset fade, 5 seconds",
            "Trigger: on the line 'We shall meet again.'",
            "Sound 14: wind begins, quiet",
            "Standby is called before every go",
          ],
        },
      },
      {
        check: {
          ask: "Light cue 22 is a blackout. Sound cue 22 starts a loud storm in the same second, but an actor is still walking offstage. What is the right fix?",
          replies: [
            "Leave it, since actors can feel their way",
            "Move the blackout until the actor is clear, or let the director adjust the exit",
            "Remove the storm from the show",
            "Turn the stage lights up to full",
          ],
          right: 1,
          why: "A blackout while an actor walks is a safety risk. Fix it in tech: shift the cue to when the actor is safe, or change the exit.",
        },
      },
      { say: "The stage manager runs tech. Everyone else holds questions until a stopping point, so the stage manager can keep a clear head." },
      { say: "Now the cue-to-cue. The stage manager skips to each cue moment, the actors give the line before it, and the crew fires the cue so it can be fixed." },
      { say: "It is slow work, and that is normal. Plan how long it takes. A producer who forgets this schedules tech for two hours and finds it needs eight." },
      {
        say: "Tech has its own manners. They keep a crowded, tired room safe and calm.",
        board: {
          title: "Tech manners",
          lines: [
            "On headsets, speak only when you must",
            "Never touch another department's work",
            "Write notes down and fix them at the break",
            "Call 'hold' only for safety",
          ],
        },
      },
      { say: "Plan meals. A crew working ten hours without food makes mistakes, so build a break into the schedule and ask people to bring food." },
      {
        solve: {
          title: "Time left after a cue-to-cue",
          prompt: "A tech session is 4 hours long. The cue-to-cue has 45 cues and takes about 2 minutes per cue. How many minutes of the session are left afterward?",
          answer: 150,
          unit: "minutes",
          hints: [
            "Change 4 hours to minutes: 4 × 60 = 240.",
            "The cue-to-cue takes 45 × 2 = 90 minutes.",
            "Subtract 90 from 240.",
          ],
          solution: "The session is 4 × 60 = 240 minutes. The cue-to-cue takes 45 × 2 = 90 minutes. 240 − 90 = 150 minutes are left.",
          after: "That 150 minutes goes to the first run-through with cues. Plan it before the day, not during it.",
        },
      },
      {
        check: {
          ask: "In a cue-to-cue, the stage manager says, 'Lights fourteen, standby.' What comes next?",
          replies: [
            "'Lights fourteen, go.' when the trigger line is reached",
            "The actors leave the stage",
            "The curtain closes",
            "A ten-minute break",
          ],
          right: 0,
          why: "Standby warns the crew that a cue is coming. The go is called at the trigger. This two-step call keeps every cue on time.",
        },
      },
      {
        lab: {
          title: "Read a cue sheet in the gallery",
          at: 2,
          intro: "Come up to the lighting gallery. Bea has the cue sheet next to the lighting board. Let us read it and find what must change before tech.",
          steps: [
            {
              do: "Read the cue sheet",
              see: "Light 14 is a five-second sunset fade on a line. Light 15 is a snap blackout two seconds later. Sound 15 is a loud bang at the same moment as light 15.",
            },
            {
              do: "Find the problem",
              ask: "What should Bea flag to the stage manager?",
              replies: [
                "Light 14 is too slow for the show",
                "Light 15 follows light 14 so fast the fade barely shows",
                "Sound 15 is too quiet",
              ],
              right: 1,
              why: "A five-second fade interrupted at two seconds is never seen. Either the fade is shortened or the blackout waits, and that is a design decision.",
            },
            {
              do: "Check the gallery before working",
              ask: "Before touching a lamp on the gallery, what must be true?",
              replies: [
                "The lamp is cool, it has a safety cable, and the stage manager knows you are up there",
                "The audience has left the building",
                "The stage is dark",
              ],
              right: 0,
              why: "A hot lamp burns hands, a lamp without a cable can fall, and a stage manager who does not know you are up there may call a cue that moves things.",
            },
            {
              do: "Write the fix on the cue sheet",
              see: "Bea pencils a note beside light 15: 'Hold blackout until after the line, 4 seconds later.' The stage manager copies it into the prompt book.",
            },
          ],
          record: "In your own words: why does the cue sheet use pencil and not ink during tech?",
          after: "That is tech: find, flag, fix, record. Every cue changes at least once before opening.",
        },
      },
      { say: "Keep the cue sheet in pencil. Cues change many times in tech, and the stage manager's book should show only the current version." },
      { say: "Before dress, the technical director checks every moving piece, such as flown scenery and trapdoors. Test them before actors depend on them." },
      { note: { prompt: "In your own words: list the four steps of tech week in order and say what each is for.", example: "Paper tech decides cues before anyone is on stage..." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Treat tech week with patience. A calm producer, with a good schedule, makes the whole crew calm." },
    ],
    recap: [
      "Tech week runs paper tech, cue-to-cue, technical rehearsal, then dress.",
      "A cue sheet gives each cue a number, type, trigger and note; standby comes before go.",
      "Cue-to-cue is slow, so count minutes per cue and plan the session.",
      "Fix conflicts between cues in tech, and never cut safety to save time.",
    ],
    words: [
      { term: "paper tech", means: "planning the cues on paper before the actors arrive" },
      { term: "cue-to-cue", means: "running only the moments of cues to fix them" },
      { term: "cue sheet", means: "a list of each cue with its number, type and trigger" },
      { term: "standby", means: "the warning that a cue is about to be called" },
      { term: "dress rehearsal", means: "a full run with costumes and makeup" },
    ],
    homework: {
      deed: "Write a cue sheet of eight cues for a favorite short scene",
      how: "1. Choose a short scene from a play, film or story you know. 2. Write eight cues: a mix of light, sound and one scenery change. 3. For each cue note a number, a type, the trigger line and a time. 4. Find one pair of cues that clash and write how you would fix it. 5. Estimate how long a cue-to-cue of your eight cues would take at two minutes a cue.",
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'thea302-9',
    title: "On the job: licenses, contracts and insurance",
    minutes: 14,
    goals: [
      "Read a license quote and total what it really costs",
      "Know what a license lets you do and what needs permission",
      "Write an email that asks a board to approve the costs",
    ],
    steps: [
      {
        say: "Now we go to the job. A working producer spends as much time on paperwork as with actors. Today: the three documents that protect a show.",
        board: {
          title: "THEA 302 · Lesson 9: The paperwork",
          lines: [
            "License agreement: your right to perform the play",
            "Venue contract: your right to use the space",
            "Certificate of insurance: proof you are covered",
            "Read before you sign. Keep every copy",
          ],
        },
      },
      { say: "Here is a realistic case. Sofia is the treasurer of a community theater. She wants a modern comedy in May: four performances in a 90-seat hall." },
      { say: "A modern play is protected, so you need a license. Licensing companies, such as Dramatists Play Service, quote a price for your exact plans." },
      {
        say: "The quote arrives. Look at what each line is. Royalties and script rentals are costs. The deposit is different: it comes back if you follow the terms.",
        board: {
          title: "The licensing quote",
          lines: [
            "Royalty: $90 × 4 performances = $360",
            "Script rental: 10 scripts × $15 = $150",
            "Cost to budget: $360 + $150 = $510",
            "Refundable deposit: $100, cash needed up front",
            "Cash on signing: $510 + $100 = $610",
          ],
        },
      },
      { say: "Notice the two totals. The cost is $510. The cash you need first is $610. A treasurer must know both, or the bank balance will surprise her." },
      { say: "A license names the title, the dates, the number of performances, the venue and its seats. Perform outside those terms and the show is unlicensed." },
      { say: "Changes need permission too. Cutting lines, rewriting dialogue, changing a character's gender or adding songs usually needs written approval." },
      {
        check: {
          ask: "Your license covers four performances. Ticket sales are strong, and the director wants a fifth. What should you do?",
          replies: [
            "Add the fifth, since the audience is paying anyway",
            "Ask the licensing company for permission and pay for the extra performance first",
            "Add it and report four",
            "Move one actor to another night",
          ],
          right: 1,
          why: "The license sets the number of performances. Extra shows need the rights holder's permission and usually another fee. Hiding a show is a breach of the license.",
        },
      },
      {
        say: "Next the venue contract. It says when you may enter, when you must leave, who runs the lights, what you owe, and what happens if you cancel.",
        board: {
          title: "Check the venue contract",
          lines: [
            "Dates and hours, including load-in and strike",
            "Who provides lights, sound, a crew, a box office",
            "Fees, deposit and when each is due",
            "Cancellation terms and damage rules",
            "Insurance the venue requires",
          ],
        },
      },
      { say: "Many venues require a certificate of insurance: a page from an insurer showing your group has liability coverage. Ask the venue what it needs, early." },
      { say: "A school, a church or an established community group may already be covered. Ask your organization before you buy a policy of your own." },
      {
        check: {
          ask: "The venue asks for a certificate of insurance two weeks before load-in. You do not have one. What is the best first step?",
          replies: [
            "Wait until the venue asks again",
            "Arrive with the set and hope nobody checks",
            "Ask your organization if it is covered, and request the certificate now",
            "Borrow a certificate from another group",
          ],
          right: 2,
          why: "Certificates take days to issue. Start early, ask who already covers you, and use only a certificate made out in your own group's name.",
        },
      },
      {
        say: "Before you sign anything, read it with this short list. It takes ten minutes and can save a show.",
        board: {
          title: "Before you sign",
          lines: [
            "Do the dates and the number of shows match the plan?",
            "Is every fee and deposit listed, with a due date?",
            "What happens if the show is canceled?",
            "Who else has read it, and who signs?",
          ],
        },
      },
      { say: "Keep every document in one folder: the license, the venue contract, the certificate and the emails. When a question comes up, you point to the page." },
      { say: "You are not expected to be a lawyer. If a clause is unclear, ask an officer of your organization, and where real money is at stake, ask a lawyer." },
      {
        solve: {
          title: "Total cost of a license",
          prompt: "A license quote: royalty $75 a performance for 5 performances, and 12 scripts at $12 each. There is also a refundable $150 deposit. What total cost goes in the budget? Leave out the deposit.",
          answer: 519,
          unit: "dollars",
          hints: [
            "Royalties first: $75 times 5 performances.",
            "Scripts: 12 times $12. The deposit is not a cost.",
            "375 + 144.",
          ],
          solution: "Royalties: 75 × 5 = 375. Scripts: 12 × 12 = 144. Total cost: 375 + 144 = $519. The $150 deposit comes back, so it is cash you need up front, not a cost.",
          after: "Good. And the cash you need on signing is $519 plus the $150 deposit, which is $669.",
        },
      },
      {
        lab: {
          title: "Read the quote and the contract",
          at: 0,
          intro: "Come to the demonstration table. I laid out a licensing quote and a venue contract. Let us read them the way a producer must.",
          steps: [
            {
              do: "Read the license quote",
              see: "Title, four dates and a 90-seat hall are named. The quote lists royalties and ten script rentals, and a refundable deposit of $100.",
            },
            {
              do: "Check what needs permission",
              ask: "Which of these needs the rights holder's permission before you do it?",
              replies: [
                "Printing programs",
                "Cutting a scene and rewriting two characters",
                "Selling tickets online",
              ],
              right: 1,
              why: "Changing the text of a protected play needs written approval. Programs and online sales are ordinary production work.",
            },
            {
              do: "Place the deposit in the budget",
              ask: "How should the refundable $100 deposit appear?",
              replies: [
                "As a cost, like royalties",
                "As cash needed up front that comes back, not a cost",
                "It should not appear anywhere",
              ],
              right: 1,
              why: "A refundable deposit leaves your account for a while, so you need the cash, but it is not spent. Record it separately so the budget stays true.",
            },
            {
              do: "Scan the venue contract",
              see: "Load-in is Thursday at 6 PM and strike ends Sunday at 10 PM. The venue asks for a certificate of insurance and lists a cancellation fee.",
            },
          ],
          record: "In your own words: which clause in a contract would you want a second person to read with you?",
          after: "That is the paperwork. Dull to read, painful to ignore.",
        },
      },
      {
        code: {
          title: "Ask the board to approve the costs",
          kind: "write",
          prompt: "Write a short email to your board. Report the license quote: royalty $90 for four performances ($360), ten scripts at $15 ($150), total $510, plus a refundable $100 deposit. Ask them to approve the cost.",
          starter: "Hi, the play costs some money. Can we do it? Thanks.",
          tests: [
            { name: "About 70 to 170 words", words: [70, 170] },
            { name: "Gives the $510 total", uses: "\\$510" },
            { name: "Mentions the $100 deposit", uses: "\\$100" },
            { name: "Says the license covers four performances", uses: "(four|4) performances", flags: "i" },
            { name: "Asks for approval", uses: "(approve|approval|decide|decision)", flags: "i" },
            { name: "Four to twelve sentences", sentences: [4, 12] },
          ],
          hints: [
            "Open with who you are writing to and what the email is about.",
            "Give the numbers: $360 and $150 make $510. Then say the deposit is refundable.",
            "End with one clear request: approve the $510 by a date you name.",
          ],
          solution: "Hi Sofia and board, I have the licensing quote for the comedy. The royalty is $90 a performance for four performances, which is $360, and ten scripts at $15 each add $150. That makes $510 to put in the budget. The company also asks for a refundable $100 deposit, so we need $610 in cash up front, and $100 comes back. The license covers four performances in our 90-seat hall, and any extra show or change to the script needs written permission. Could you approve the $510 by Friday so I can sign and reserve the scripts? Thank you, Alex",
          review: "Look for correct totals, the deposit separated from the cost, the limits of the license, and one clear request with a deadline.",
          after: "That email can go to a real board. Short, exact, and it asks for one decision.",
        },
      },
      { note: { prompt: "In your own words: what are the three documents a production needs, and what does each one protect?", example: "The license protects the right to perform the play..." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
    ],
    recap: [
      "A license names the title, dates, performances and venue; extra shows and script changes need permission.",
      "A refundable deposit is cash needed up front, not a cost: know both totals.",
      "Check the venue contract for load-in, strike, fees, cancellation and insurance.",
      "Keep every signed paper in one folder, and ask for help with clauses you do not understand.",
    ],
    words: [
      { term: "license", means: "written permission to perform a protected play" },
      { term: "rights holder", means: "the person or company that controls a play's rights" },
      { term: "deposit", means: "money paid up front that is returned if terms are met" },
      { term: "certificate of insurance", means: "a page proving a group has liability coverage" },
      { term: "strike", means: "taking the show down after the last performance" },
    ],
    homework: {
      deed: "Find a play's licensing page and write what a production would need",
      how: "1. Pick a modern play you like. 2. Search for its licensing page (many are at a licensing company's website such as dramatists.com). 3. Note who licenses it and what the page says about fees, performances and scripts. 4. Write a half page: what you would ask, what you would need to decide, and the cash you would need up front. Do not apply for anything. This is research only.",
      link: "https://www.dramatists.com",
    },
  },

  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'thea302-10',
    title: "On the job: ledgers, receipts and paying people",
    minutes: 13,
    goals: [
      "Keep a simple ledger with a running balance",
      "Handle receipts, reimbursements and cash safely",
      "Know what to collect before paying a designer",
    ],
    steps: [
      {
        say: "A budget is a plan. A ledger is the record of what really happened. Today you keep one, the way the treasurer of a real company does.",
        board: {
          title: "THEA 302 · Lesson 10: The ledger",
          lines: [
            "Ledger: a dated list of every dollar in or out",
            "Columns: date, who, what, budget line, amount",
            "Running balance after every entry",
            "Receipt for every dollar that goes out",
          ],
        },
      },
      { say: "Our case is Marisol, treasurer of a school drama club. She keeps the club's ledger in Google Sheets, so every adult advisor can see it." },
      {
        say: "She starts with $500 in the account. She spends, receives money, and after every line she updates the balance. Watch the numbers.",
        board: {
          title: "Marisol's ledger",
          lines: [
            "Start: $500.00",
            "Paint, receipt: −$64.50. Balance $435.50",
            "Ticket sales: +$180.00. Balance $615.50",
            "Lumber, receipt: −$112.25. Balance $503.25",
            "Programs, no receipt: −$40.00. Balance $463.25",
          ],
        },
      },
      { say: "Look at the last line. Forty dollars left the account and nobody can prove what it bought. That line is the one an auditor will ask about." },
      { say: "Keep every receipt. Take a photo with your phone the day you get it, because paper fades and gets lost." },
      { say: "If a receipt is truly lost, write down what, when and how much, and have a second person initial it. Ask your organization what its rule is." },
      {
        check: {
          ask: "A volunteer buys $30 of fabric with her own money and brings you the receipt. What should happen?",
          replies: [
            "She keeps the receipt and forgets it",
            "You reimburse her from the account, record it, and file the receipt",
            "You record nothing and pay her in cash",
            "The next person who needs fabric uses it for free",
          ],
          right: 1,
          why: "A reimbursement needs the receipt, an entry in the ledger and a record of who was paid. Paying without a record is how money goes missing.",
        },
      },
      { say: "Keep the ledger where the advisors can read it, and never edit an old line. If you made a mistake, add a correcting entry." },
      { say: "Cash needs extra care. Two people should count it together, record the total, and deposit it quickly. Never leave cash overnight in a theater." },
      {
        say: "The same rule covers the box office. The person who takes the money should not be the only one who records it. Two sets of eyes protect everyone.",
        board: {
          title: "Handling money safely",
          lines: [
            "Two people count cash and sign the count",
            "Deposit soon. Do not store cash in the venue",
            "One person records; another checks",
            "Receipts for every payment out",
          ],
        },
      },
      {
        solve: {
          title: "Find the balance",
          prompt: "The ledger starts at $600.00. Gels cost $48.75. A donation brings in $150.00. Fabric costs $91.20. What is the balance now? Give dollars and cents.",
          answer: 610.05,
          tolerance: 0.01,
          unit: "dollars",
          hints: [
            "Take the entries in order. Start at 600.00 and subtract 48.75.",
            "551.25, then add the 150.00 donation.",
            "701.25, then subtract the 91.20 fabric.",
          ],
          solution: "600.00 − 48.75 = 551.25. Plus 150.00 = 701.25. Minus 91.20 = 610.05. The balance is $610.05.",
          after: "Check your own arithmetic against a spreadsheet's. If the two disagree, find the difference before moving on.",
        },
      },
      {
        say: "Here is the sort of line a ledger needs, so that a stranger can understand it a year from now.",
        board: {
          title: "A good ledger line",
          lines: [
            "Date: March 4",
            "Who: Hardware Store. What: 2×4 lumber, 10 pieces",
            "Budget line: Set. Amount out: $112.25",
            "Receipt: yes, photo in the shared folder",
          ],
        },
      },
      { say: "Now paying people. Some shows pay designers a stipend. In the U.S., an independent contractor usually gives you a form called a W-9 before you pay." },
      { say: "The payer may need to report payments above a limit that changes. Check IRS.gov, or ask an accountant or a school business office." },
      { say: "Sales tax on tickets varies by state, and some nonprofits are exempt. Check your state, or ask your organization before you set prices." },
      {
        check: {
          ask: "A lighting designer will be paid a $300 stipend as an independent contractor in the U.S. What should you collect first?",
          replies: [
            "Nothing, since $300 is small",
            "A signed W-9, and ask your organization or an accountant about reporting",
            "Their bank password",
            "A photo of them at work",
          ],
          right: 1,
          why: "A W-9 gives the payer the details needed for tax reporting. Never ask for a bank password. Rules differ by organization, so ask who handles taxes.",
        },
      },
      {
        lab: {
          title: "Reconcile the ledger",
          at: 0,
          intro: "Come to the table. I laid out a week of receipts and a ledger. A treasurer reconciles them, which means checking that they agree.",
          steps: [
            {
              do: "Match receipts to entries",
              see: "Six receipts lie on the table. The ledger has six payments. One payment of $40 has no receipt, and one receipt has no ledger entry.",
            },
            {
              do: "Handle the missing receipt",
              ask: "What is the right step for the $40 payment with no receipt?",
              replies: [
                "Delete the entry so the books look clean",
                "Ask who spent it, write a note of what, when and how much, and have it initialed",
                "Leave it and hope it is not noticed",
              ],
              right: 1,
              why: "Deleting an entry hides a problem. A signed note is an honest record, and the club's rules decide whether it is accepted.",
            },
            {
              do: "Add the unrecorded receipt",
              ask: "A $22 receipt for tape is not in the ledger. What should you do?",
              replies: [
                "Enter it, with its date and budget line, and update the balance",
                "Throw it away",
                "Add it to next month's ledger only",
              ],
              right: 0,
              why: "A real cost belongs in the ledger on the date it happened. Skipping it makes the balance look higher than it is.",
            },
            {
              do: "Tag each payment with a budget line",
              see: "Paint and lumber go to Set. Gels go to Lights. Tape goes to Props. Next week's budget meeting can now see which lines are over.",
            },
          ],
          record: "In your own words: why does a ledger entry need a budget line as well as an amount?",
          after: "That is reconciliation. When the receipts and the ledger agree, you can say the books are right.",
        },
      },
      { explain: { ask: "Explain in your own words why two people should count the cash from a performance.", look: ["two", "count", "honest", "protect"], model: "Two people counting together catch mistakes and protect everyone from suspicion. Whoever takes the money is not the only one who knows how much there was." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
    ],
    recap: [
      "A ledger lists every dollar in or out, with a running balance and a budget line on each entry.",
      "Keep a receipt for every payment, photograph it, and reimburse people with a record.",
      "Two people count cash together, and the person who takes money is not the only one who records it.",
      "Before paying a contractor in the U.S., ask for a W-9 and ask who handles tax reporting.",
    ],
    words: [
      { term: "ledger", means: "the dated record of every payment in and out" },
      { term: "reconcile", means: "check that receipts and records agree" },
      { term: "reimburse", means: "pay back someone who spent their own money for the show" },
      { term: "stipend", means: "a modest fixed payment for work on a show" },
      { term: "W-9", means: "a U.S. form a contractor fills out so a payer can report payments" },
    ],
    homework: {
      deed: "Keep a one-week ledger of your own spending with a running balance",
      how: "1. Open a spreadsheet and make columns: date, what, category, in, out, balance. 2. Write down every purchase you make for seven days, with a photo of the receipt if you have one. 3. After each entry, update the running balance from a starting number you choose. 4. At the end, check that your balance matches your own records. 5. Write two sentences about what you found hard to track.",
    },
  },

  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'thea302-11',
    title: "On the job: a sales campaign and a sponsor pitch",
    minutes: 14,
    goals: [
      "Track ticket sales against a weekly target",
      "Choose real tools to reach an audience",
      "Write a sponsor pitch that asks for a specific amount",
    ],
    steps: [
      {
        say: "In unit one you learned what an announcement must say. Now you run a campaign: a plan for reaching people, with numbers that tell you if it works.",
        board: {
          title: "THEA 302 · Lesson 11: A campaign",
          lines: [
            "Target: tickets needed by each week",
            "Channels: where people will see the show",
            "Sponsor: a business that supports the show",
            "Check sales weekly and change the plan",
          ],
        },
      },
      { say: "Here is the case. Opening is three weeks away. The show needs 300 tickets to break even, and you have sold 45. Do you panic? First, you count." },
      {
        say: "You need 300 − 45 = 255 more tickets in three weeks. That is 85 a week. Now you have a target, and a target can be tracked.",
        board: {
          title: "From a total to a weekly target",
          lines: [
            "Tickets needed: 300",
            "Sold so far: 45",
            "Still to sell: 300 − 45 = 255",
            "Weeks left: 3. Target: 255 ÷ 3 = 85 a week",
          ],
        },
      },
      { say: "Community shows often sell a lot in the last week. You cannot count on that. Set weekly targets, and compare the real number every week." },
      {
        say: "Next, channels. Think about where your audience already is, and go there. Do not just post once and wait.",
        board: {
          title: "Real tools for reaching people",
          lines: [
            "Ticket page or a form that takes reservations",
            "A QR code on posters that links to it",
            "Email to the cast's families and friends",
            "Calendar listings at the library or local news",
            "Short social posts with photos from rehearsal",
          ],
        },
      },
      { say: "Ask permission before you put a poster on a wall or a flyer in a shop. A flyer on a car window or a utility pole can break local rules." },
      { say: "Photos of cast members are fine to post when they agree. Ask first, and with minors, ask a parent or guardian." },
      {
        check: {
          ask: "Sales are 40 behind your weekly target. What is the best next step?",
          replies: [
            "Wait one more week and see",
            "Try one or two specific pushes, such as an email and a library poster, then measure",
            "Cut the ticket price to $1",
            "Post the same message ten times a day",
          ],
          right: 1,
          why: "Pick one or two specific actions and measure them. Repeating one message wears out an audience, and a $1 ticket may not cover costs.",
        },
      },
      {
        say: "Now sponsors. A sponsor is a local business that gives money for a thank-you the audience sees. A good pitch is short, specific and polite.",
        board: {
          title: "A sponsor menu",
          lines: [
            "Program ad: $50",
            "Name on the poster: $100",
            "Banner in the lobby: $150",
            "Goal: $800. Two banners ($300) leave $500",
            "$500 ÷ $50 = ten program ads",
          ],
        },
      },
      { say: "Measure each push on its own. If you send an email on Monday and tickets jump on Tuesday, you have learned something worth repeating." },
      { say: "Always offer something concrete and fair. A business wants to know who sees its name, how many people, and what you will do to thank it." },
      {
        check: {
          ask: "Which sponsor email is the best opening?",
          replies: [
            "Can we have some money?",
            "We are putting on a show and need cash. Please help.",
            "Our group plays to 300 neighbors in May. A $150 banner puts your name before every one.",
            "To whom it may concern: we are a group.",
          ],
          right: 2,
          why: "The best opening names the audience, the date and a specific ask with what the sponsor gets. Vague begging gives the reader nothing to say yes to.",
        },
      },
      { say: "After the show, thank each sponsor in writing and send a photo or a program. A sponsor who feels thanked is a sponsor next year." },
      {
        solve: {
          title: "Weekly sales target",
          prompt: "You need 420 tickets to break even. You have sold 60. Opening is 4 weeks away. How many tickets must you sell each week to reach 420?",
          answer: 90,
          unit: "tickets a week",
          hints: [
            "First find how many are still needed: 420 minus 60.",
            "That is 360 tickets.",
            "Divide 360 by 4 weeks.",
          ],
          solution: "Still to sell: 420 − 60 = 360. Weeks left: 4. 360 ÷ 4 = 90 tickets a week.",
          after: "That 90 is your number for next Monday's meeting. If you reach it, you are on track.",
        },
      },
      {
        code: {
          title: "Write the sponsor pitch",
          kind: "write",
          prompt: "Write a short email to a local business asking for a $150 banner sponsorship. Name the show, the date and the audience, say what the business gets, and thank them.",
          starter: "Hello, we need money for our show. Please give us some.",
          tests: [
            { name: "About 70 to 150 words", words: [70, 150] },
            { name: "Names the $150 amount", uses: "\\$150" },
            { name: "Says what the sponsor gets", uses: "(banner|poster|program|logo)", flags: "i" },
            { name: "Mentions the audience or the date", uses: "(audience|neighbors|people|families|May|June|April|opening)", flags: "i" },
            { name: "Thanks the reader", uses: "(thank|appreciate)", flags: "i" },
            { name: "Four to nine sentences", sentences: [4, 9] },
          ],
          hints: [
            "Start with who you are and the show, with the date.",
            "Say the amount, and what the business gets for it.",
            "End by thanking them and offering to answer questions.",
          ],
          solution: "Dear Ms. Alvarez, Our community theater is staging a comedy in May, with four performances for about three hundred neighbors. We are looking for a few local businesses to sponsor the show. For $150, your business name would appear on a banner in our lobby and in our printed program. Every person who comes will see it. We would also be glad to mention you from the stage on opening night. I would be happy to stop by and talk it over, or to answer questions by email. Thank you for considering it, and for supporting the arts in our town. Sincerely, Sam",
          review: "Look for a specific amount, a clear exchange (what the sponsor receives), the audience and date, and a polite close.",
          after: "That email could really be sent. Short, specific, and the reader knows exactly what you are asking.",
        },
      },
      { note: { prompt: "In your own words: what weekly target do you need for a show you imagine, and which two channels would you use first?", example: "I need 200 tickets in 4 weeks, so 50 a week..." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Selling is not shameful. If you believe in the show, you are giving people a chance to share it." },
    ],
    recap: [
      "Turn the total into a weekly target: (needed − sold) ÷ weeks left, and check it every week.",
      "Use real channels: a ticket page with a QR code, email, local calendars, and short posts.",
      "Ask permission before posting flyers, and ask people before posting their photos.",
      "A sponsor pitch names the audience, the date, a specific amount and what the sponsor gets.",
    ],
    words: [
      { term: "target", means: "the number you aim to reach by a date" },
      { term: "channel", means: "a way of reaching people, such as email or a poster" },
      { term: "sponsor", means: "a business or person that supports a show for a thank-you" },
      { term: "QR code", means: "a square code a phone camera scans to open a web page" },
      { term: "pitch", means: "a short, specific request that gives the reader a reason to say yes" },
    ],
    homework: {
      deed: "Write a one-page sales plan and a sponsor email for a pretend show",
      how: "1. Choose a pretend show with a date, a venue size and a break-even number. 2. Work out a weekly target for the last four weeks. 3. List four real channels with one action for each. 4. Write a sponsor email of about 100 words with a dollar amount. 5. Read it aloud and cut anything vague. Do not send it to a real business unless you are really working with a group.",
    },
  },

  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'thea302-12',
    title: "On the job: safety, access and the house",
    minutes: 14,
    goals: [
      "Prepare a house so every audience member can attend safely",
      "Write a clear content notice and incident report",
      "Do the safety checks before working on the lighting gallery",
    ],
    steps: [
      {
        say: "Opening night is a promise to a crowd of strangers. Today: what a house manager and producer do so each of them has a safe, welcome evening.",
        board: {
          title: "THEA 302 · Lesson 12: Safe, open, ready",
          lines: [
            "Access: everyone can get in and find a seat",
            "Notice: tell the audience what to expect",
            "Safety: exits, limits, effects, and work at height",
            "Report: write facts down when something goes wrong",
          ],
        },
      },
      { say: "Our case: a patron arrives in a wheelchair with a ticket, and the usher does not know where the accessible seats are. What went wrong?" },
      {
        say: "Something earlier. A producer asks the venue before tickets go on sale what accessible seating exists, and puts the answer on the ticket page.",
        board: {
          title: "Access, before opening night",
          lines: [
            "Ask the venue: step-free entrance, accessible seating",
            "Say it on the ticket page and the poster",
            "Offer a way to reserve: a phone number or email",
            "Train ushers to offer help and to ask, not assume",
          ],
        },
      },
      { say: "In the U.S., venues generally have duties about accessible seating. Ask what the venue has. Never touch or move a wheelchair unless asked." },
      {
        check: {
          ask: "A patron says the aisle seat you offered is difficult, and asks about a different spot. What is the best reply?",
          replies: [
            "Insist the first seat is fine",
            "Say you will check, and offer the accessible spaces and seats beside them for a companion",
            "Tell them the show is sold out",
            "Ask them to come back another night",
          ],
          right: 1,
          why: "Treat the request as simple and welcome. Know where accessible spaces are, and seat companions beside them. Never make a patron justify the request.",
        },
      },
      {
        say: "Now notices. If a show uses strobe lights, haze, loud sounds, gunshot effects or open flame, tell the audience before they sit, not after.",
        board: {
          title: "A content notice",
          lines: [
            "On the ticket page and in the lobby",
            "Say what: 'This show uses haze and strobe lights'",
            "Say when: 'a gunshot sound near the end of act 1'",
            "Give people a way to ask questions",
          ],
        },
      },
      { say: "Strobe lighting can be a risk for people with photosensitive conditions. A notice lets them choose. Without it, a surprise can hurt someone." },
      { say: "Haze can set off fire alarms, so ask the venue first. Real candles and open flame need permission from the venue and the fire authority." },
      { say: "Real flame is rarely worth the risk. Battery candles look good on stage, and the audience cannot tell the difference." },
      {
        say: "Fire safety is the house manager's first job. Exits stay clear and lit, and the posted limit is never exceeded, even for the director's friend.",
        board: {
          title: "House safety checklist",
          lines: [
            "Every exit open, lit and free of boxes",
            "Aisles clear of bags, cables and chairs",
            "Seats sold never exceed the posted limit",
            "Everyone knows who calls 911 and who clears the house",
          ],
        },
      },
      { say: "Walk the exits yourself an hour before the doors open. A stack of scenery in front of an exit is common, and it is exactly what you are checking for." },
      {
        check: {
          ask: "An hour before doors, a crew member stacks flats in front of a side exit to save space. What do you do?",
          replies: [
            "Leave them, since that door is rarely used",
            "Have them moved at once so the exit is clear, and tell the stage manager",
            "Cover them with a black cloth",
            "Lock that exit",
          ],
          right: 1,
          why: "An exit is never blocked or locked while the public is in the building. Move the flats immediately and make sure the crew knows why.",
        },
      },
      {
        lab: {
          title: "Work safely at the gallery",
          at: 2,
          intro: "Come up to the lighting gallery. Bea is going to refocus a lamp, and she wants you to see how a technician decides it is safe to start.",
          steps: [
            {
              do: "Look over the gallery",
              see: "A ladder leans against the rail. A lamp hangs on its pipe, and a thin steel cable runs from its yoke to the pipe. Bea has a headset and a tool pouch with a lanyard.",
            },
            {
              do: "Decide how to start",
              ask: "Before Bea climbs the ladder, what should happen?",
              replies: [
                "A second person foots the ladder and the stage manager is told",
                "She climbs fast so it is over quickly",
                "She asks an actor to hold the lamp",
              ],
              right: 0,
              why: "Work at height needs a second person and notice to the stage manager. Speed causes falls, and an actor is not trained for crew work.",
            },
            {
              do: "Check the lamp",
              ask: "Why does Bea check the safety cable before touching the lamp?",
              replies: [
                "It makes the lamp brighter",
                "If the clamp fails, the cable stops the lamp from falling on people below",
                "It is only for the inspector",
              ],
              right: 1,
              why: "The cable is a backup. A hot, heavy lamp falling from a gallery can seriously hurt someone, so the cable and a safe tool pouch are not optional.",
            },
            {
              do: "Write the incident report for a near miss",
              ask: "A wrench slipped and landed on the stage. Nobody was hurt. Which report line is best?",
              replies: [
                "Bea was careless again",
                "7:12 PM: a wrench fell to the stage. No one was hurt. Tools now use lanyards.",
                "Nothing happened, so nothing to write",
              ],
              right: 1,
              why: "A good incident report states time, facts, who was hurt and what changed. It never blames a person, and near misses belong in the record.",
            },
          ],
          record: "In your own words: why does a near miss deserve a written report?",
          after: "That is real safety work: ask, check, write it down, and change something.",
        },
      },
      { say: "An incident report says who, what, when, where, what was done and who was told. Stick to facts, and keep it with the show report." },
      { explain: { ask: "Explain in your own words how a producer prepares for an audience member who uses a wheelchair.", look: ["ask", "venue", "seating", "ticket"], model: "The producer asks the venue about step-free entrances and accessible seating, says it on the ticket page, gives a way to reserve and trains ushers to offer help respectfully." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "Care for the audience is not an extra. It is the reason the show exists, so the show begins with a welcome." },
    ],
    recap: [
      "Ask the venue about access early, say it on the ticket page, and train ushers to offer help respectfully.",
      "Tell the audience about strobe, haze, loud sounds and flame before they sit.",
      "Keep exits clear and lit, never exceed the posted limit, and ask permission for haze or flame.",
      "Work at height with a second person, check safety cables, and write incident reports as facts.",
    ],
    words: [
      { term: "house manager", means: "the person in charge of the audience and the lobby" },
      { term: "content notice", means: "a warning about effects or subjects an audience should know of" },
      { term: "accessible seating", means: "spaces and seats set aside for people who use wheelchairs" },
      { term: "incident report", means: "a written record of facts after an injury or near miss" },
      { term: "near miss", means: "an event that could have caused harm but did not" },
    ],
    homework: {
      deed: "Walk a public venue and write a one-page access and safety review",
      how: "1. Visit a library, school auditorium or community room you are allowed in. 2. Note the exits, step-free routes, signs and where a wheelchair could sit. 3. List three things that work well and three that you would ask the manager about. 4. Draft a two-sentence content notice for an imaginary show with haze and a loud bang. 5. Do not touch equipment or enter staff-only areas.",
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'thea302-13',
    title: "Your project, step one: plan a staged reading",
    minutes: 13,
    goals: [
      "Choose a short scene you may legally perform",
      "Write a one-page production plan with a date, budget and venue",
      "Count the rehearsal time your plan really gives you",
    ],
    steps: [
      {
        say: "Now it is your turn to produce. Over four lessons you will plan, prepare, test and present a real staged reading. Today is the plan.",
        board: {
          title: "THEA 302 · Lesson 13: Plan your project",
          lines: [
            "Project: a staged reading of one short scene",
            "Readers hold scripts. No set, no memorizing",
            "Audience: a few people you invite, or a recording",
            "You are the producer, and possibly the director",
          ],
        },
      },
      { say: "Write your decisions down as you go. A plan that lives only in your head cannot be checked by anyone, including you." },
      { say: "Why a reading? Real theaters use readings to test new plays. It teaches the whole producer's job in a small, cheap, safe size." },
      { say: "Keep it small on purpose. A finished small reading is worth far more than a big show that never happens." },
      {
        say: "First choose the scene. Pick something you may perform freely, with two to four characters, that runs about eight to twelve minutes.",
        board: {
          title: "Choosing the scene",
          lines: [
            "Public domain, so no license is needed",
            "Two to four characters, eight to twelve minutes",
            "Words you can read aloud and enjoy",
            "Write down the exact source and edition",
          ],
        },
      },
      { say: "Many Shakespeare plays are public domain, and Project Gutenberg has free texts. A modern translation may still be protected, so check the edition." },
      {
        check: {
          ask: "You want a scene from a 1990s play that is still in print. What should you do before you rehearse?",
          replies: [
            "Nothing, since a reading is not a real show",
            "Choose a public-domain scene, or ask the rights holder: small readings may need permission",
            "Print it and hand copies to the audience",
            "Change the names and call it your own",
          ],
          right: 1,
          why: "Protected plays need permission even for small events. For a first project, choose a public-domain scene and save yourself the paperwork.",
        },
      },
      {
        say: "Now the plan itself, on one page. Every line is something you have already learned. This page is the same plan a real producer writes, only smaller.",
        board: {
          title: "The one-page plan",
          lines: [
            "Scene, source, and who is reading each part",
            "Reading date, counted back into a calendar",
            "Budget in lines, even if it is a few dollars",
            "Place, and what makes it safe and welcoming",
            "Who is invited, and how you will tell them",
          ],
        },
      },
      { say: "Choose a date you will not move. Two to three weeks away works well. A date with no date on the calendar is only a wish." },
      {
        say: "Count backward from the reading date, as you did in unit one. Each task must be done before the thing that needs it.",
        board: {
          title: "A calendar counted back",
          lines: [
            "Reading day: perform, close the books",
            "Day before: a last timed run-through",
            "Week before: invitations out, two rehearsals",
            "Weeks before: first read, readers chosen",
            "At the start: scene chosen, rights checked",
          ],
        },
      },
      { say: "Budget honestly even if it is nearly nothing. Copies of the script, a few sheets of paper for posters, and maybe water for the readers. List them." },
      { say: "Pick a space you may use: a living room, a library room you have booked, or a school room with permission. Keep walkways and exits clear." },
      { say: "No candles, no climbing, and no stunts. A reading needs voices and scripts. Leave anything dangerous out, and tell your readers so." },
      {
        solve: {
          title: "Rehearsal time per minute of show",
          prompt: "Your scene runs 10 minutes. You plan 4 rehearsals of 45 minutes each. How many minutes of rehearsal go into each minute of performance?",
          answer: 18,
          unit: "minutes",
          hints: [
            "Find the total rehearsal time first: 4 times 45.",
            "That is 180 minutes in all.",
            "Divide 180 by the 10 minutes of show.",
          ],
          solution: "4 rehearsals × 45 minutes = 180 minutes. The scene lasts 10 minutes. 180 ÷ 10 = 18 minutes of rehearsal for each minute of show.",
          after: "Eighteen is a generous amount for a short reading. If your number looks thin to you, add a rehearsal.",
        },
      },
      {
        check: {
          ask: "Which is the best order for the first steps of your plan?",
          replies: [
            "Send invitations, then choose the scene, then fix a date",
            "Choose a legal scene, fix the date, then count the calendar backward",
            "Buy supplies, then find a date, then find readers",
            "Find a venue, then think about whether you need the rights",
          ],
          right: 1,
          why: "The scene decides the rights, the date fixes the deadline, and the calendar counts back from it. Invitations and supplies come after you know what you are doing.",
        },
      },
      {
        code: {
          title: "Write your one-page plan",
          kind: "write",
          prompt: "Write your plan in a paragraph or two: the scene and its source, the date, who reads, the rehearsal plan, the budget, the place and who is invited. Invent details if you must; make them realistic.",
          starter: "I will do a reading with my friends sometime soon.",
          tests: [
            { name: "About 90 to 220 words", words: [90, 220] },
            { name: "Names the scene or source", uses: "(scene|source|public domain|Shakespeare|Gutenberg|play)", flags: "i" },
            { name: "Gives a date or a time frame", uses: "(week|date|Saturday|Sunday|Friday|days)", flags: "i" },
            { name: "Mentions rehearsal", uses: "rehears", flags: "i" },
            { name: "Mentions the budget or cost", uses: "(budget|\\$|cost)", flags: "i" },
            { name: "Mentions the place", uses: "(room|library|living room|home|space|venue)", flags: "i" },
          ],
          hints: [
            "Start with the scene, its source and how long it runs.",
            "Give the reading date and say how many rehearsals you will have before it.",
            "Finish with the budget, the place and who you will invite.",
          ],
          solution: "I will stage a ten-minute scene from Shakespeare's A Midsummer Night's Dream, a public-domain text from Project Gutenberg, with three readers. The reading will be on a Saturday three weeks from now at my aunt's living room, for about ten invited guests. Week one is for choosing readers and printing copies. Weeks two and three each have two rehearsals of forty-five minutes, so four in all, and the last one is a timed run. My budget is $15: $8 for printing, $5 for water and snacks, and $2 held back as contingency. I will clear the walkway and keep all candles out of the room. I will invite guests one week before by message.",
          review: "Look for a legal scene, a fixed date, a calendar of rehearsals, a budget with a small contingency, a safe place and a clear audience.",
          after: "That is a real plan. Keep it. Next lesson you will start building from it.",
        },
      },
      { note: { prompt: "In your own words: what is your project, who is your audience, and what date will you hold it?", example: "My reading will be on..." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
    ],
    recap: [
      "Choose a small, legal scene: public domain, two to four characters, about ten minutes.",
      "A one-page plan covers scene, date, budget, place and audience.",
      "Fix the date first and count the calendar backward from it.",
      "Keep it safe and small: clear walkways, no flame, and permission for the space.",
    ],
    words: [
      { term: "staged reading", means: "a performance with scripts in hand and little or no set" },
      { term: "public domain", means: "work whose copyright has ended, free to perform" },
      { term: "scope", means: "how much a project will include" },
      { term: "one-page plan", means: "a short plan covering scene, date, budget, place and audience" },
    ],
    homework: {
      deed: "Choose your scene and write your one-page plan for a staged reading",
      how: "1. Find a short public-domain scene with two to four characters, about ten minutes long, for example from a free text on Project Gutenberg. 2. Write down the exact source. 3. Choose a reading date two to three weeks away. 4. Write the one-page plan: readers, calendar counted back, budget, place, and invited people. 5. Keep it in one file or notebook, because you will use it all four weeks.",
      link: "https://www.gutenberg.org",
    },
  },

  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'thea302-14',
    title: "Your project, step two: build the packet and rehearse",
    minutes: 14,
    goals: [
      "Cut a script to a target length by timing it",
      "Make a prompt-book page with cues and props",
      "Send a clear invitation and begin rehearsing",
    ],
    steps: [
      {
        say: "You have a plan. Now you do the work. Today you make your production packet, and you hold your first rehearsal.",
        board: {
          title: "THEA 302 · Lesson 14: Do it",
          lines: [
            "Script copy, with your cuts marked",
            "Call sheet for each rehearsal",
            "Prompt-book page: cues, props and notes",
            "Invitation sent to your audience",
          ],
        },
      },
      { say: "Start with the script. Print a clean copy for each reader. Number the pages and put each character's name in the margin at their first line." },
      { say: "Read the whole scene aloud once, with a timer. Time it honestly. The first reading is almost always longer than you hoped." },
      {
        say: "If it runs long, cut. Cut slow stretches and repeated ideas, and never cut what the story needs. Work out how much to remove from the numbers.",
        board: {
          title: "Cutting to time",
          lines: [
            "Read it aloud, with a timer",
            "Minutes per page = total minutes ÷ pages",
            "Pages to cut = pages − (goal ÷ minutes per page)",
            "Mark cuts in pencil. Do not throw anything away",
          ],
        },
      },
      {
        solve: {
          title: "How many pages to cut?",
          prompt: "Your scene is 12 pages. A timed read took 13 minutes 30 seconds (13.5 minutes). The goal is 10 minutes. About how many pages must you cut? Round to one decimal place.",
          answer: 3.1,
          tolerance: 0.2,
          unit: "pages",
          hints: [
            "Minutes per page: 13.5 divided by 12.",
            "That is 1.125 minutes a page. At that pace, 10 minutes holds 10 ÷ 1.125 pages.",
            "10 ÷ 1.125 is about 8.9 pages. Subtract from 12.",
          ],
          solution: "Minutes per page: 13.5 ÷ 12 = 1.125. Ten minutes holds 10 ÷ 1.125 = 8.89 pages. Pages to cut: 12 − 8.89 = about 3.1 pages.",
          after: "Cutting changes the pace, so time it again after you cut. The number is a guide, not a promise.",
        },
      },
      {
        say: "Now the call sheet for rehearsal one, like the one you made in unit two. It is short, and it saves every confused text message.",
        board: {
          title: "Call sheet, rehearsal one",
          lines: [
            "Date, place and the time people arrive",
            "Who is called, and for which part of the scene",
            "What to bring: script, pencil, water",
            "One phone number for late news",
          ],
        },
      },
      { say: "In the first rehearsal, sit and read together. Ask what each character wants. Then stand and read, moving only when it feels natural." },
      { say: "A reading does not need heavy blocking. Decide where readers sit or stand, where they look, and where they enter and exit, and write it in your copy." },
      {
        check: {
          ask: "In your first rehearsal, the scene is running long and a reader keeps losing their place. What is the most useful fix?",
          replies: [
            "Add another scene",
            "Mark the reader's lines in color and read it twice slowly before cutting more",
            "Let them memorize it overnight",
            "Cancel the rehearsal",
          ],
          right: 1,
          why: "Marked lines help a reader find their place, and a slow second pass shows which problems are real. A reading is meant to be read, not memorized.",
        },
      },
      {
        lab: {
          title: "Build a prompt-book page",
          at: 1,
          intro: "Come to the wings. Marcus is going to mark up one page of your scene the way he marks every show. Watch how he decides what goes where.",
          steps: [
            {
              do: "Open the prompt book",
              see: "Marcus pastes your page on the right and leaves the left blank for notes. He pencils three marks: a lamp dims at the first line, a bell sound on the line about a bell, and a letter handed over mid-scene.",
            },
            {
              do: "Place the standby",
              ask: "Where does the standby for the bell cue go?",
              replies: [
                "A few lines before the cue",
                "Right after the cue happens",
                "At the bottom of the page",
              ],
              right: 0,
              why: "A standby is a warning, so it comes before the cue, giving the person time to be ready. After the cue, the warning is useless.",
            },
            {
              do: "Preset the props",
              ask: "A reader must hand over a letter in the middle of the scene. Where does the letter wait before the reading?",
              replies: [
                "In the reader's pocket, hidden from you",
                "On a table in easy reach of where the reader will be, in its place",
                "In another room",
              ],
              right: 1,
              why: "A prop that is preset in a known place is never lost. Put it where the person can reach it without searching.",
            },
            {
              do: "Check for hazards",
              see: "Marcus checks that the chair is steady, the cord of the lamp is out of the walkway, and the readers' exits are clear. He writes 'cord taped' beside the lamp cue.",
            },
          ],
          record: "In your own words: what three things would go on the prompt-book page for your own scene?",
          after: "Your scene is smaller than a play, but the page works the same way. Mark the cues, place the props, check the floor.",
        },
      },
      {
        say: "Invite your audience now, while rehearsals are still weeks away. A good invitation answers every question a guest would otherwise ask.",
        board: {
          title: "An invitation",
          lines: [
            "What: a staged reading of a short scene",
            "When and where, and how long it runs",
            "Cost: free, or what you ask, if anything",
            "How to reply, and a note on access",
          ],
        },
      },
      {
        check: {
          ask: "Which invitation gives a guest what they need?",
          replies: [
            "Come see my thing sometime soon!",
            "A 10-minute reading, Saturday 4 PM, 12 Elm St, free. Reply Thursday. Step-free.",
            "There is a show. Details later.",
            "Everyone is invited to everything.",
          ],
          right: 1,
          why: "A good invitation gives the what, when, where, length, cost and how to reply, plus access. A guest should never have to ask.",
        },
      },
      { say: "Keep rehearsals short and calm. Forty-five minutes of focused work is worth more than two tired hours, and readers who are happy come back." },
      { say: "Between rehearsals, ask readers to read their lines aloud once on their own. A little work at home saves a lot of time in the room." },
      { say: "Add one line of welcome, such as a note on access: steps or no steps, seating, parking. A guest should never have to guess." },
      { say: "Ask your readers to put their phones on silent and arrive early. Agree on these rules before the first rehearsal, not after a problem." },
      { explain: { ask: "Explain in your own words how you decide how many pages to cut from a scene that runs too long.", look: ["time", "page", "goal", "cut"], model: "Time a read, divide the minutes by the pages to get minutes per page, divide your goal by that to see how many pages fit, and cut the difference, then time it again." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
    ],
    recap: [
      "Time a read of the scene, then cut by the numbers and mark cuts in pencil.",
      "Send a call sheet for every rehearsal: date, place, who, time, what to bring.",
      "A prompt-book page marks cues with a standby before each go, presets props and checks the floor.",
      "Invite your audience early with what, when, where, cost and how to reply.",
    ],
    words: [
      { term: "cut", means: "removing lines or stretches of a script to shorten it" },
      { term: "prompt book", means: "the marked copy of a script with every cue and note" },
      { term: "preset", means: "to put a prop in its place before the show starts" },
      { term: "packet", means: "the set of papers a production runs on: script, call sheet, cues" },
    ],
    homework: {
      deed: "Time and cut your scene, make your packet, and send your invitations",
      how: "1. Read your scene aloud with a phone timer and write down the time. 2. If it is over your goal, work out pages to cut and mark cuts in pencil. 3. Make a call sheet for your first rehearsal and a prompt-book page with at least three cues or props. 4. Write and send your invitation to people you know, with date, place, time and how to reply. 5. Hold your first read-through, even by video call.",
    },
  },

  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'thea302-15',
    title: "Your project, step three: test, take notes, improve",
    minutes: 13,
    goals: [
      "Run a timed run-through and compare it with your goal",
      "Gather and sort notes from people who watch",
      "Turn notes into a short, ordered fix list",
    ],
    steps: [
      {
        say: "A production gets good in the testing, not in the planning. Today you run your scene as the audience will see it, and you learn what to fix.",
        board: {
          title: "THEA 302 · Lesson 15: Check and improve",
          lines: [
            "Run-through: the whole scene, start to finish, timed",
            "Viewers: two people who have not seen it",
            "Notes: what they saw and heard",
            "Fix list: ordered, with who and by when",
          ],
        },
      },
      {
        say: "Run the scene without stopping, even if someone makes a mistake. A reading is a live event, and you need to know how it feels with no pauses.",
        board: {
          title: "A good run-through",
          lines: [
            "In the real space, with the real seating",
            "Start to finish, no stops",
            "Timer running, scripts and props as on the day",
            "Write the time down before you talk",
          ],
        },
      },
      { say: "Do the run in the place where the reading will happen, and stand where guests will sit, to see what they will see." },
      { say: "With the readers' permission, record the run on a phone and watch part of it. You will hear what the audience hears." },
      { say: "Keep a short log: the date, the time of the run and what you changed. Next week it will show which changes helped." },

      { say: "Time the run-through, write down the time, and compare it with your goal. Compare the number every time you run it." },
      {
        solve: {
          title: "A trimmed run time",
          prompt: "Your second run took 11 minutes 20 seconds. There are 8 pauses between speeches, each 5 seconds. You trim each pause to 3 seconds. What is the new run time in seconds?",
          answer: 664,
          unit: "seconds",
          hints: [
            "Change 11 minutes 20 seconds to seconds: 11 × 60 + 20.",
            "That is 680 seconds. Each pause shrinks by 2 seconds.",
            "8 pauses × 2 seconds is 16 seconds saved.",
          ],
          solution: "11 min 20 s = 11 × 60 + 20 = 680 seconds. Each of 8 pauses loses 2 seconds, so 16 seconds are saved. 680 − 16 = 664 seconds.",
          after: "That is about 11 minutes 4 seconds. You are close, but still over ten minutes. Keep trimming, or cut a line.",
        },
      },
      { say: "Now invite two honest viewers. A relative who loves you may say it was wonderful. Pick someone who will tell you what they could not follow." },
      {
        say: "Ask them specific questions, and write the answers down without arguing. When someone is explaining a note to you, the best reply is only thank you.",
        board: {
          title: "Ask your viewers",
          lines: [
            "Where did you get lost or bored?",
            "What could you not hear or see?",
            "What was your favorite moment?",
            "Was anything unsafe or uncomfortable?",
          ],
        },
      },
      {
        check: {
          ask: "A viewer says, 'I could not hear the reader on the left in the first half.' What do you do?",
          replies: [
            "Explain that the reader has a quiet voice",
            "Write it down, thank them, and work on projection and where that reader stands",
            "Ignore it, since one person said it",
            "Turn the volume of a speaker up to the maximum",
          ],
          right: 1,
          why: "You are testing for the whole audience. A note you cannot hear is a real problem, and projection and position are fixes. Arguing never helps.",
        },
      },
      {
        say: "Now sort the notes. Not every note has the same weight. Safety first, then clarity and audibility, then pace and then taste.",
        board: {
          title: "Sort the notes",
          lines: [
            "1. Safety: fix first, always",
            "2. Hearing and seeing: the audience must follow",
            "3. Pace and timing: trim, tighten, rehearse",
            "4. Taste: one person's opinion, weigh it",
          ],
        },
      },
      { say: "A note about taste, such as 'I'd make the ending funnier,' is one viewer's wish. Listen, think, and decide. You are the producer, not a secretary." },
      { say: "If three viewers say the same thing, trust it. If only one says it and it is a matter of opinion, you can choose to leave it." },
      { say: "Do not change everything the night before. Fix the few things that matter, and let the rest be. Late changes cause the mistakes." },
      {
        check: {
          ask: "Notes: (a) a cord crosses the walkway; (b) one reader is hard to hear; (c) someone wants a new ending. What goes first on the fix list?",
          replies: [
            "The ending, since it is the biggest change",
            "The reader, since it affects the audience",
            "The extension cord, since safety comes before everything",
            "None of them, until the performance",
          ],
          right: 2,
          why: "A cord across a walkway can make someone fall. Fix safety first, then what the audience cannot hear, and weigh the ending last.",
        },
      },
      {
        code: {
          title: "Write your fix list",
          kind: "write",
          prompt: "Viewers said: a lamp cord crosses the walkway; the reader at the back was hard to hear; the middle felt long; one person wants a funnier ending; the pause before the last line was great. Write a numbered fix list with safety first, each with who and by when.",
          starter: "Fix the ending and make it funnier.",
          tests: [
            { name: "About 50 to 160 words", words: [50, 160] },
            { name: "At least three numbered fixes", count: "\\b[1-5][.)]", min: 3 },
            { name: "Puts the cord first", uses: "1[.)][^\\n]{0,100}(cord|cable|walkway)", flags: "i" },
            { name: "Covers the quiet reader", uses: "(hear|voice|speak|louder|projection)", flags: "i" },
            { name: "Says who or by when", uses: "(by |before |next rehearsal|me,| I )", flags: "i" },
            { name: "Does not simply obey the ending note", lacks: "make the ending funnier", flags: "i" },
          ],
          hints: [
            "Number each fix, and put the one about people's safety at number 1.",
            "Next, the reader who cannot be heard, then the length of the middle.",
            "For the ending, say you will keep it or think it over. Add a name or a day to each fix.",
          ],
          solution: "1. Tape down or reroute the lamp cord so it no longer crosses the walkway (me, before Friday).\n2. Ask the back reader to speak up and stand closer to the audience (Sam, at the next rehearsal).\n3. Trim two pauses in the middle so the scene feels shorter (me, by Saturday).\nI will keep the long pause before the last line. I will not change the ending, because one viewer's taste is a note and not an order.",
          review: "Look for safety first, a note on audibility, a fix for pace, names or dates, and a clear decision about taste notes.",
          after: "A good fix list is short and ordered, and everyone knows who does what. That is a producer's note.",
        },
      },
      { note: { prompt: "In your own words: what are your top three fixes, and which note will you leave alone and why?", example: "My top fix is..." } },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
    ],
    recap: [
      "Run the whole scene without stopping, time it, and compare it with the goal.",
      "Ask honest viewers specific questions, write down notes, and just say thank you.",
      "Sort notes: safety, hearing and seeing, pace, then taste.",
      "Make a short ordered fix list with a name and a date on each fix, and do not change everything at the last minute.",
    ],
    words: [
      { term: "run-through", means: "performing the whole piece without stopping" },
      { term: "notes", means: "comments from viewers about what to improve" },
      { term: "fix list", means: "an ordered list of changes, each with who and when" },
      { term: "audibility", means: "whether the audience can hear the speaker" },
    ],
    homework: {
      deed: "Run and time your scene, get notes from two viewers and write a fix list",
      how: "1. Run the whole scene without stopping, with a timer, and write down the time. 2. Invite two honest viewers, in person or by video, and ask the four questions from the board. 3. Write down every note without arguing. 4. Sort the notes into safety, hearing and seeing, pace, and taste. 5. Write a numbered fix list, safety first, with a name and a day on each fix, and do the first fixes.",
    },
  },

  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'thea302-16',
    title: "Your project, step four: present it and tell its story",
    minutes: 14,
    goals: [
      "Run your reading and welcome your guests safely",
      "Close the books and hold a short post-mortem",
      "Describe the project honestly on a résumé and in an interview",
    ],
    steps: [
      {
        say: "This is the day the plan has been pointing to. Today you present your reading, close the books, and learn to tell the story of what you made.",
        board: {
          title: "THEA 302 · Lesson 16: Present and show it",
          lines: [
            "Welcome: arrive early, prepare the room, greet guests",
            "Perform: begin on time, end on time, say thank you",
            "Close: the books, the thank-yous, the post-mortem",
            "Tell it: portfolio, résumé and interview",
          ],
        },
      },
      { say: "Be early. Arrive an hour before, set out chairs, check the walkway and the lamp, and put a copy of each reader's script at their seat." },
      { say: "If you use any lights, haze or sounds, tell guests at the door, as you learned in unit three. A notice costs nothing." },
      { say: "Tell your readers when you will start and stop. A short warm-up, together, helps. A glass of water helps more." },
      {
        say: "Greet each guest and say how long it runs. Start on time. Afterward, thank readers and guests, and ask two quick feedback questions.",
        board: {
          title: "The day of your reading",
          lines: [
            "Early: room, chairs, walkway, scripts, water",
            "Welcome: greet, say length, note any effects",
            "Begin on time. End on time",
            "Thank everyone. Ask two questions for feedback",
          ],
        },
      },
      { say: "If something goes wrong, keep going. A dropped script or a wrong line can be absorbed. Only stop if someone could be hurt." },
      {
        check: {
          ask: "Ten minutes before the reading, a guest in a wheelchair arrives and the only free spot is behind a chair. What do you do?",
          replies: [
            "Ask them to wait outside",
            "Welcome them, move a chair for a clear spot and view, and ask what would help",
            "Say nothing and start the show",
            "Ask them to sit on a sofa instead",
          ],
          right: 1,
          why: "Treat the request as ordinary and move the furniture. Let the guest choose where to sit and ask what would help, instead of assuming.",
        },
      },
      {
        say: "After the reading come the books. Add up what you spent against your budget. Even a tiny budget gets a closing line, because the habit is the point.",
        board: {
          title: "Close the books",
          lines: [
            "Budget $25. Spent $18.50 on copies, water, tape",
            "Variance = actual − budget = −$6.50",
            "Under budget by $6.50",
            "Thank-yous: readers, hosts, guests",
          ],
        },
      },
      {
        solve: {
          title: "Closing the books",
          prompt: "Your budget was $30. You spent $24.75 on copies, water and tape. By how many dollars were you under budget?",
          answer: 5.25,
          tolerance: 0.01,
          unit: "dollars",
          hints: [
            "Subtract what you spent from the budget.",
            "30.00 minus 24.75.",
            "The difference is 5.25.",
          ],
          solution: "Budget $30.00 minus actual $24.75 = $5.25. The variance is −$5.25, so you were $5.25 under budget.",
          after: "Write that on your plan with the date. A closed budget is something you can show anyone.",
        },
      },
      { say: "Hold a post-mortem soon after, while memories are fresh. Ask three questions: what worked, what would you change, and what will you do next time." },
      { say: "Keep it kind and specific. Name things, not people. Write down three things to keep and three to change, and file them with your plan." },
      { say: "Now put the project to work. Make a one-page portfolio: your plan, call sheet, prompt-book page, a photo if guests agree, and the closed budget." },
      {
        say: "On a résumé, a line starts with a strong verb, says what you did, and gives a real number. Only write what is true. Interviewers will ask.",
        board: {
          title: "A résumé line",
          lines: [
            "Verb: produced, scheduled, coordinated",
            "What: a staged reading of a public-domain scene",
            "Numbers: 12 guests, 4 readers, a $25 budget",
            "Avoid 'responsible for' and 'helped with'",
          ],
        },
      },
      { say: "In an interview, tell it in four beats: situation, task, what you did, result. Keep it under two minutes and be honest about what you learned." },
      {
        check: {
          ask: "Which résumé line is best for your project?",
          replies: [
            "Was responsible for a play",
            "Produced a staged reading for 12 guests on a $25 budget, with three timed rehearsals",
            "Helped with theater stuff",
            "Worked on a very successful production",
          ],
          right: 1,
          why: "The best line starts with a verb, names the work and gives numbers that are true. Vague or boastful lines give an interviewer nothing to ask.",
        },
      },
      {
        code: {
          title: "Write your résumé lines",
          kind: "write",
          prompt: "Write two résumé bullets about your project. Begin each with a strong verb, name what you did and use at least two real numbers across the two lines.",
          starter: "I helped with a play.",
          tests: [
            { name: "About 35 to 90 words", words: [35, 90] },
            { name: "Two bullet lines", count: "(^|\\n)\\s*[-•*]", min: 2 },
            { name: "Uses a strong verb", uses: "(produced|organized|managed|coordinated|stage-managed|directed|scheduled|ran|led)", flags: "i" },
            { name: "Uses numbers", count: "\\d+", min: 2 },
            { name: "Avoids weak phrases", lacks: "(responsible for|helped with|worked on)", flags: "i" },
          ],
          hints: [
            "Start each line with a dash, then a verb such as Produced or Scheduled.",
            "Say what you made and for whom, with the number of guests or readers.",
            "Add a number for the budget, the rehearsals or the minutes you cut. Use only true ones.",
          ],
          solution: "- Produced and stage-managed a staged reading of a public-domain scene for 12 guests, working from a one-page plan and a $15 budget.\n- Scheduled and ran three rehearsals with a cast of four, cutting the scene from 13 minutes to 10 by timing each run.",
          review: "Look for strong verbs, specific work, true numbers and no weak phrases. Bullets must match what the student actually did.",
          after: "Those two lines are honest and specific. Put them on your résumé the day the project is finished.",
        },
      },
      { note: { prompt: "In your own words: what is one thing you would keep, one you would change, and what will you produce next?", example: "Next I would..." } },
      { say: "Where next? Join a school or community show as an assistant stage manager or house manager, or ask a local theater whether it needs volunteers." },
      { pause: "Any questions so far? Ask me anything — hold V to talk, or type it." },
      { say: "You started this class with a plan and you finish it with something done. Keep what you made, and keep making things." },
    ],
    recap: [
      "Be early, prepare the room, welcome guests, begin and end on time, and thank everyone.",
      "Close the books with actual against budget, and hold a short post-mortem: keep three, change three.",
      "Make a one-page portfolio: plan, call sheet, prompt-book page and closed budget.",
      "Write résumé lines with a strong verb and true numbers, and tell the story in four beats.",
    ],
    words: [
      { term: "portfolio", means: "a collection of your work to show to others" },
      { term: "post-mortem", means: "a review after the show of what worked and what to change" },
      { term: "résumé", means: "a one-page summary of your work and skills" },
      { term: "house manager", means: "the person who welcomes and looks after the audience" },
    ],
    homework: {
      deed: "Hold your reading, close the books, and write your portfolio and résumé lines",
      how: "1. Hold your staged reading with your readers and guests you know, in a place you have permission to use, or record a complete run if you cannot gather people. 2. Close the budget: actual against budget, with the variance. 3. Hold a ten-minute post-mortem and write three things to keep and three to change. 4. Gather a one-page portfolio: plan, call sheet, prompt-book page and the closed budget. 5. Write two true résumé bullets and say your four-beat interview story out loud once.",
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
  {
    ask: "A prop line was budgeted at $300. The actual cost came in at $345. What is the variance?",
    replies: ["+$45, over budget", "−$45, under budget", "+$15, over budget", "$0, on budget"],
    right: 0,
    why: "Variance is actual minus budget: 345 − 300 = +45. A plus sign means over budget.",
  },
  {
    ask: "Tickets must earn $2,900 and each sells for $12. How many tickets must you sell to cover that?",
    replies: ["241", "242", "240", "243"],
    right: 1,
    why: "$2,900 ÷ 12 = 241.67. You cannot sell part of a ticket, and 241 falls short, so round up to 242.",
  },
  {
    ask: "Three actors are in scene 4 only, which starts at 8:00 PM. How should the call sheet treat them?",
    replies: [
      "Call them at 6:00 with the whole cast",
      "Call them after the scene ends",
      "Call them shortly before 8:00, for example 7:50",
      "Let them choose their own arrival",
    ],
    right: 2,
    why: "Call people shortly before they are needed. Calling everyone at the start wastes their evening, and calling them after the scene defeats the purpose.",
  },
  {
    ask: "Break-even is 150 tickets. You have 2 performances of 100 seats. What share of all seats must you sell?",
    replies: ["50%", "60%", "66%", "75%"],
    right: 3,
    why: "Seats: 2 × 100 = 200. 150 ÷ 200 = 0.75, or 75 percent.",
  },
  {
    ask: "Your license covers three performances. Which of these needs the rights holder's permission?",
    replies: ["Printing the programs", "A fourth performance", "Selling tickets online", "Painting the set"],
    right: 1,
    why: "A license sets the number of performances. An extra show needs the rights holder's approval and usually another fee.",
  },
  {
    ask: "The ledger shows a $40 payment, but no receipt can be found. What is the best step?",
    replies: [
      "Note what, when and how much, and have a second person initial it",
      "Delete the entry so the books look clean",
      "Leave it and say nothing",
      "Move it to next month's ledger",
    ],
    right: 0,
    why: "Deleting hides a problem. A signed note is an honest record, and your organization's rules decide whether it is accepted.",
  },
  {
    ask: "In the U.S., you will pay a set designer a stipend as an independent contractor. What should you ask for first?",
    replies: [
      "A bank password",
      "A copy of the script",
      "A photo of the set",
      "A signed W-9, and ask who handles tax reporting",
    ],
    right: 3,
    why: "A W-9 gives the payer what is needed for tax reporting. Never ask for a password, and ask your organization who handles taxes.",
  },
  {
    ask: "An hour before doors, flats are leaning in front of a side exit. What should the house manager do?",
    replies: [
      "Leave them, since nobody uses that door",
      "Cover them with a black cloth",
      "Have them moved at once so the exit is clear",
      "Lock that exit so no one trips",
    ],
    right: 2,
    why: "An exit must never be blocked or locked while the public is in the building. Move the flats now.",
  },
  {
    ask: "You plan a small staged reading of a short scene. What belongs in the first plan?",
    replies: [
      "Only the cast list",
      "A scene whose rights you checked, a date, a calendar counted back, a budget and a safe space",
      "A full set and a big sound system",
      "A ticket price and nothing else",
    ],
    right: 1,
    why: "A real plan covers rights, a fixed date, a backward calendar, a budget and a safe place. The rest follows from those.",
  },
  {
    ask: "Which résumé line about a small production is best?",
    replies: [
      "Responsible for a play",
      "Helped with theater stuff",
      "Produced a staged reading for 12 guests on a $25 budget, with three timed rehearsals",
      "Was part of a show last year",
    ],
    right: 2,
    why: "The best line starts with a verb, names the work and gives numbers that are true. Vague lines give an interviewer nothing to ask about.",
  },
];
