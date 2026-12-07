// UP 301 — Community Engagement & Public Process. Professor Linus Hoekstra, the Model City
// (the Sawtooth Studios). Who is at the table (stakeholders and power), the ladder of
// participation, running a workshop, and the staff report and public hearing. Its stations:
// 0 the demonstration table (cards and notices), 1 the model city (a workshop on a vacant
// lot; Delphine), 2 the map table (layers; Marco). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'up301-1',
    title: 'Who is at the table? Stakeholders and power',
    minutes: 12,
    goals: [
      'List who is affected by a project, including the people who stay quiet',
      'Place stakeholders on a power and interest grid',
      'Measure how far a hearing’s speakers differ from the neighborhood',
    ],
    steps: [
      {
        say: 'Welcome to the advanced track. A plan can be perfect on paper and still fail, if the people it touches had no part in it. We start with who they are.',
        board: {
          title: 'UP 301 · Lesson 1: Who is at the table?',
          lines: [
            'Stakeholder: anyone affected by a project or able to affect it',
            'The loud, the powerful, and the quiet',
            'A grid to sort them',
            'Today: find who is missing',
          ],
        },
      },
      { say: 'Delphine over there said it best. Tell her early what you plan for her street and she will help. Surprise her at the end and she will fight you.' },
      {
        say: 'A stakeholder is anyone who is affected by a project, or who can help or block it. That is a wider circle than the people who write to you.',
        board: {
          title: 'Four kinds of stakeholder',
          lines: [
            'Decide: council, commission, agencies with permits',
            'Pay or build: applicant, funders, contractors',
            'Live with it: neighbors, renters, shops, riders, kids',
            'Speak for it: associations, advocates, nonprofits',
          ],
        },
      },
      { say: 'Take a bus-lane project. The council decides. The transit agency builds. The shops on the street live with it, and so do the riders.' },
      { say: 'Then the advocates: a cycling group, a business association, a neighborhood council. They speak well. They may speak for many people or for a few.' },
      {
        say: 'To sort them, planners use a grid. One axis is power: can they stop or shape it? The other is interest: how much does it matter to them?',
        board: {
          title: 'The power and interest grid',
          lines: [
            'High power, high interest: manage closely',
            'High power, low interest: keep satisfied',
            'Low power, high interest: keep informed, and bring in',
            'Low power, low interest: monitor',
          ],
        },
      },
      { say: 'Watch the third box. Often the most affected sit here: renters, workers, kids. The grid says keep them informed. A good planner goes further.' },
      {
        check: {
          ask: 'A city plans to remove 40 curbside parking spaces on a shopping street. Which group is a stakeholder?',
          replies: ['Only the shop owners', 'Only the council members who vote', 'Shop owners, delivery drivers, shoppers, people who bike there, and residents nearby'],
          right: 2,
          why: 'A stakeholder is anyone affected or able to affect the project. Many of these people never attend a meeting, which is why you have to look for them.',
        },
      },
      {
        say: 'Now who shows up. Researchers who read Massachusetts planning boards’ minutes found speakers were mostly older homeowners who opposed new housing.',
        board: {
          title: 'Who comes to meetings',
          lines: [
            'More likely: older, homeowners, long-time residents',
            'Less likely: renters, young people, shift workers',
            'Also missing: parents, non-English speakers',
            'And people who do not live here yet',
          ],
        },
      },
      { say: 'That is no insult to people who attend. It is a reason not to mistake the room for the neighborhood. Who is in the room is not who is affected.' },
      { say: 'Those not yet here count too. A plan for 500 new homes affects the families who will move in, and they cannot attend a hearing on it.' },
      {
        lab: {
          title: 'Who gets the notice?',
          at: 2,
          intro: 'Come to the map table, where Marco has a project site up: a new four-story apartment building. Let’s see who hears about it.',
          steps: [
            {
              do: 'Draw the legal notice circle around the site',
              see: 'A circle of 300 feet appears. Many cities mail a notice to the owners of record inside a radius like this. Thirty-eight parcels fall inside.',
            },
            {
              do: 'Switch on the layer of who lives there',
              see: 'Within the circle, 60 percent of households rent. But the notice went to the landlords, and two of the landlords live in other cities.',
            },
            {
              do: 'Add the bus line and the nearby school',
              see: 'The bus stop at the corner serves riders from across the east side. The school, just outside the circle, has 400 students. Neither riders nor students’ families are on the mailing list.',
            },
            {
              do: 'Judge the notice',
              ask: 'Who is least likely to learn about this project from the mailed notice?',
              replies: ['Property owners inside the circle', 'Renters, students’ families and riders who use the street', 'The planner who wrote it'],
              right: 1,
              why: 'The notice goes to owners of record in a fixed circle. Renters, families and everyone who uses the street without owning there are affected but easy to miss.',
            },
          ],
          record: 'In your own words: name two kinds of people affected by a project who a mailed notice would likely miss.',
          after: 'A legal notice meets the law. It does not mean the neighborhood knows. Go where people already are.',
        },
      },
      { say: 'Here is the number that tells the story. Count who speaks, count who lives there, and compare.' },
      {
        solve: {
          title: 'The gap between the room and the neighborhood',
          prompt: 'A neighborhood is 60% renters. At a hearing, 25 residents speak, and 4 of them are renters. What share of speakers are renters, and by how many percentage points does that fall below the renter share of the neighborhood? Give the points.',
          answer: 44,
          tolerance: 0.5,
          unit: 'percentage points',
          hints: [
            'Renter share of speakers: 4 out of 25, as a percent.',
            '4 ÷ 25 = 16 percent. Subtract that from 60.',
          ],
          solution: '4 ÷ 25 = 0.16, so 16 percent of speakers were renters. The neighborhood is 60 percent renters. 60 − 16 = 44 percentage points.',
          after: 'Forty-four points. The hearing heard mostly from owners, in a neighborhood of renters.',
        },
      },
      {
        check: {
          ask: 'You find renters are missing from your comments. What is the best response?',
          replies: ['Go to where renters are, such as laundromats, bus stops and tenant groups', 'Treat the owners’ comments as the whole neighborhood', 'Wait; they will come if they care'],
          right: 0,
          why: 'People who do not come may be busy, unaware or not expecting to be heard. Meeting them in their own places, at their own times, is how you hear them.',
        },
      },
      {
        note: {
          prompt: 'Think of a project near you. Name one person it affects who would never attend a meeting, and why.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what we do with the people we find, and how much say they really get.' },
    ],
    recap: [
      'A stakeholder is anyone affected by a project or able to affect it, including people who never come to a meeting.',
      'The power and interest grid sorts them. Low power and high interest are often the most affected, so bring them in.',
      'Meetings draw older homeowners more than renters. The room is not the neighborhood.',
      'Compare who speaks with who lives there, and go to the people who are missing.',
    ],
    words: [
      { term: 'stakeholder', means: 'anyone affected by a project or able to affect it' },
      { term: 'power and interest grid', means: 'a chart sorting stakeholders by how much power and how much stake they have' },
      { term: 'notice radius', means: 'the distance around a site within which a city mails notice of a project' },
      { term: 'outreach', means: 'going to people where they are instead of waiting for them to come' },
      { term: 'representative', means: 'matching the makeup of the community, not just the people who show up' },
    ],
    homework: {
      deed: 'Map the stakeholders of one local project',
      how: 'Pick a real project near you: a new building, a bike lane, a park. List who decides, who pays, who lives with it and who speaks for it. Add two groups who are affected but quiet. Draw a four-box power and interest grid on paper and place each one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'up301-2',
    title: 'The ladder of participation: from telling to sharing',
    minutes: 13,
    goals: [
      'Name the rungs of the ladder and what each promises the public',
      'Tell a real chance to shape a decision from a token one',
      'Rewrite a notice so it is honest about what residents can change',
    ],
    steps: [
      {
        say: 'Having a meeting is not the same as sharing power. Today you learn to tell the difference, and to say honestly which kind you are offering.',
        board: {
          title: 'UP 301 · Lesson 2: The ladder',
          lines: [
            'Arnstein’s ladder (1969): eight rungs',
            'The modern spectrum: inform to empower',
            'Token or real? A test',
            'Say what is on the table',
          ],
        },
      },
      { say: 'In 1969 Sherry Arnstein, an American planner, published a short paper with a ladder in it. It is still one of the most cited papers in planning.' },
      {
        say: 'Her ladder has eight rungs, in three groups. The bottom is nonparticipation. The middle is tokenism. The top is real power in citizens’ hands.',
        board: {
          title: 'Arnstein’s ladder, 1969',
          lines: [
            'Citizen power: 8 control · 7 delegated power · 6 partnership',
            'Tokenism: 5 placation · 4 consultation · 3 informing',
            'Nonparticipation: 2 therapy · 1 manipulation',
            'Her point: a rung is about power, not about meetings',
          ],
        },
      },
      { say: 'Tokenism means people can be heard but have no assurance anyone listens. Informing, consulting and placating are the three steps of that middle.' },
      { say: 'Placation is a seat for a few residents on a committee where the people in power still hold the votes.' },
      {
        say: 'Planners today often use a simpler scale from the International Association for Public Participation, IAP2. Five levels, each with a promise.',
        board: {
          title: 'The IAP2 spectrum: five promises',
          lines: [
            'Inform: we will keep you informed',
            'Consult: we will listen and tell you how input counted',
            'Involve: we will work with you on the alternatives',
            'Collaborate: we will build on your advice as far as we can',
            'Empower: we will do what you decide',
          ],
        },
      },
      { say: 'Each level is a promise. Promise Consult, then ignore the comments, and you have broken it. That does more harm than promising less.' },
      { say: 'The top level is not always right. A safety rule or a state law may not be up for a vote. The honest answer is to say so, and open up the rest.' },
      {
        lab: {
          title: 'Sorting notices onto the ladder',
          at: 0,
          intro: 'Come to the demonstration table. Four notices are laid out. For each one, decide which promise it makes.',
          steps: [
            {
              do: 'Read the first notice',
              ask: '"The city has chosen Design B for the park. Come see it Thursday." Which level is this?',
              replies: ['Inform', 'Consult', 'Collaborate'],
              right: 0,
              why: 'The decision is already made. The notice tells people what happened. That is informing: useful, but it asks for nothing.',
            },
            {
              do: 'Read the second notice',
              ask: '"Rank these three designs. We will report the results to council." Which level is this?',
              replies: ['Inform', 'Consult', 'Empower'],
              right: 1,
              why: 'People give opinions and staff report them. No one promises to follow the ranking. That is consulting.',
            },
            {
              do: 'Read the third notice',
              ask: '"A resident committee will work with staff each month. Its design goes to council as the staff proposal." Which level?',
              replies: ['Inform', 'Consult', 'Collaborate'],
              right: 2,
              why: 'Residents and staff work side by side on the design, and their product is what council sees. That is real shared work: collaborating.',
            },
            {
              do: 'Read the fourth notice',
              see: '"Residents vote on how to spend $1 million of the park budget." This is participatory budgeting, begun in Porto Alegre, Brazil, in 1989 and used in many cities now. The public decides: Empower.',
            },
          ],
          record: 'In your own words: what makes a notice a promise, and what happens when it is broken?',
          after: 'The words of a notice are a promise. Choose the level you can keep, and say it out loud.',
        },
      },
      {
        say: 'Now a test for token participation. Ask: can what people say change the outcome? If it cannot, call it informing, not engagement.',
        board: {
          title: 'Token or real? Three questions',
          lines: [
            '1. Can what people say change the outcome?',
            '2. Was input asked before the decision, not after?',
            '3. Will you tell people how their input was used?',
            'Three yeses: real. Any no: say what you offer',
          ],
        },
      },
      { say: 'Other signs of tokenism: input collected after the decision, a committee that meets but has no say, and comment cards that no one reads.' },
      {
        check: {
          ask: 'A city holds an open house showing its finished design, then collects comment cards. The design cannot change. What is it?',
          replies: ['Collaboration', 'Informing, with a comment box', 'Empowerment', 'Involvement'],
          right: 1,
          why: 'If nothing people say can change the design, the meeting only tells them what was decided. Calling it engagement would break the promise it implies.',
        },
      },
      {
        check: {
          ask: 'A state law fixes the height limit, but the city can still shape the street design. What is the honest way to run the meeting?',
          replies: ['Say the height is fixed by law, and invite real choices on the design', 'Hold a vote on everything, including the height limit', 'Say nothing about the limit and hope no one asks'],
          right: 0,
          why: 'Honesty about what is off the table protects the promise on what is on it. A fake vote on a fixed rule, or hiding it, destroys trust the moment it is found out.',
        },
      },
      { say: 'A cheap fix is a plain line on every notice: what is decided, what is open, and how input will be used. It builds trust right away.' },
      {
        code: {
          title: 'Rewrite the notice',
          kind: 'write',
          prompt: 'The city’s notice reads: "Come learn about the Elm Street redesign. The plan is final." Rewrite it as an honest invitation to consult: say what residents can change, how to give input and by when.',
          starter: 'Come learn about the Elm Street redesign. The plan is final.',
          tests: [
            { name: '40 to 120 words', words: [40, 120] },
            { name: 'Names Elm Street', uses: 'Elm Street' },
            { name: 'Speaks to the reader (you or your)', uses: '\\b(you|your)\\b', flags: 'i' },
            { name: 'Says what can change', uses: '\\b(change|shape|choose|decide)\\b', flags: 'i' },
            { name: 'Gives a how (comment, come, send or attend)', uses: '\\b(comment|come|send|attend|email|write)\\b', flags: 'i' },
            { name: 'Gives a time limit (by, before or until)', uses: '\\b(by|before|until)\\b', flags: 'i' },
            { name: 'Does not call anything final', lacks: '\\bfinal', flags: 'i' },
          ],
          hints: [
            'Start with an invitation: "You are invited to help shape the Elm Street redesign."',
            'Say one or two things that are open, such as where trees go or whether the bike lane moves. Then say how, where and by what date to respond.',
          ],
          solution: 'You are invited to help shape the Elm Street redesign. The city has not chosen a design yet. You can change where the bike lane goes, where trees are planted, and whether parking stays on one side. Come to the library on Thursday at 6 p.m., or send your comments online by March 15, before the council votes in April.',
          review: 'Look for: an invitation, a plain statement of what is open, how and where to respond, a deadline, and honest scope. No claim that it is final.',
          after: 'That tells people what is open and when to speak. It makes a promise the city can keep.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it worse to promise a high level of participation and not deliver than to promise a low one honestly?',
          look: ['promise', 'trust', 'honest', 'decision'],
          model: 'A promise sets expectations. If you promise to listen and then ignore people, they lose trust and may refuse to take part again. An honest low level, like informing, keeps trust because you do exactly what you said.',
        },
      },
      { pause: PAUSE },
      { say: 'Choose the level before you plan anything else. The workshop, the schedule and the staffing all follow from it.' },
      { say: 'Next, once you have decided on a level: how to run the room.' },
    ],
    recap: [
      'Arnstein’s ladder has eight rungs, from manipulation to citizen control. Tokenism lets people speak without power.',
      'IAP2’s five levels, Inform, Consult, Involve, Collaborate and Empower, are each a promise to the public.',
      'Test for token: can what people say change the outcome? If not, it is informing.',
      'Say plainly what is decided, what is open, and how input will be used.',
    ],
    words: [
      { term: 'tokenism', means: 'letting people speak without giving them any real say in the decision' },
      { term: 'inform', means: 'the lowest level of participation: telling the public what was decided' },
      { term: 'consult', means: 'asking for input, then reporting back how it was used' },
      { term: 'collaborate', means: 'working with the public on the design, building on their advice' },
      { term: 'participatory budgeting', means: 'residents vote directly on part of a public budget' },
    ],
    homework: {
      deed: 'Grade a real public notice against the ladder',
      how: 'Find a public notice or meeting announcement from your city, school or county. Read it as Arnstein would. Which level does it promise? What is decided and what is open? Write two sentences on whether the promise is clear, and rewrite its first line to be more honest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'up301-3',
    title: 'Running a workshop: formats, facilitation, hard rooms',
    minutes: 13,
    goals: [
      'Choose a format that fits what you need from people',
      'Plan an agenda with times that add up',
      'Respond calmly to a dominating voice and an angry one',
    ],
    steps: [
      {
        say: 'You cannot lead a room by reading a speech to it. Today: how to plan and run a workshop that people leave glad they came.',
        board: {
          title: 'UP 301 · Lesson 3: Running a workshop',
          lines: [
            'Start with purpose: what do you need?',
            'Choose a format to fit',
            'Facilitate: structure, time, fairness',
            'Hard rooms: anger and dominance',
          ],
        },
      },
      { say: 'First question is never where. It is what you need to learn or decide. The format follows from that, not from habit.' },
      {
        say: 'Here are the usual formats and what each is good for.',
        board: {
          title: 'Formats',
          lines: [
            'Town hall: one speaks, many listen. Poor for dialogue',
            'Open house: stations, drop in. Good for information',
            'Small tables of 6 to 8: real conversation',
            'Charrette: days of drawing with the public',
            'Pop-up: a table at the bus stop or market',
          ],
        },
      },
      { say: 'The town hall is the one that everyone knows and no one likes. People wait in line for a turn at the microphone and few change their minds.' },
      { say: 'Small tables work better. Six to eight people, a facilitator, a note-taker and a map. Everyone gets a turn. Quiet people talk more in a small group.' },
      { say: 'And go to them. A pop-up table at a bus stop reaches people who would never come to a Tuesday night meeting.' },
      {
        say: 'Plan to remove the reasons people cannot come. Each one is a barrier, and each barrier has a fix.',
        board: {
          title: 'Barriers and fixes',
          lines: [
            'Evening, kids at home: childcare, a kids’ table',
            'Hungry after work: food',
            'Language: interpreters, translated handouts',
            'Getting there: near a bus stop, step-free',
            'Time: more than one session, plus online',
          ],
        },
      },
      {
        check: {
          ask: 'You want to learn what residents of a large block want from a new park, and many do not speak English. Which plan fits best?',
          replies: ['A single town hall at city hall in English', 'Pop-ups in the neighborhood with interpreters, plus a small-table session with childcare', 'A mailed survey in English only'],
          right: 1,
          why: 'Going to the people, with interpreters and childcare, removes barriers. A single English town hall leaves out the very residents you want to hear.',
        },
      },
      {
        say: 'Now the agenda. A workshop has a shape: welcome, ground rules, work, report back, next steps. And it has a clock that must add up.',
        board: {
          title: 'A 90-minute workshop',
          lines: [
            '15 min: welcome, purpose, ground rules',
            '60 min: table work in rounds',
            '15 min: each table reports back; next steps',
            'Dot voting: 3 dots each, 5 tables of 8',
            '8 × 5 = 40 people × 3 dots = 120 dots to count',
          ],
        },
      },
      { say: 'Ground rules are few: one person speaks at a time, keep to time, all ideas are written down, no one is mocked. Say them, then keep to them.' },
      {
        solve: {
          title: 'Minutes in a round',
          prompt: 'A 90-minute workshop spends 15 minutes on the welcome and 15 on the final report-back. The rest is split equally among 3 table rounds. How many minutes is each round?',
          answer: 20,
          unit: 'minutes',
          hints: [
            'First subtract the welcome and the report-back from 90.',
            '90 − 30 = 60 minutes of table work. Divide by 3 rounds.',
          ],
          solution: '15 + 15 = 30 minutes are taken. 90 − 30 = 60 minutes left for table work. 60 ÷ 3 = 20 minutes a round.',
          after: 'Twenty minutes a round. If you don’t do this sum beforehand, the clock does it for you, at the end.',
        },
      },
      {
        lab: {
          title: 'A workshop on a vacant lot',
          at: 1,
          intro: 'Come to the model city. Delphine and her neighbors are at a table with blocks, planning the vacant lot on Alder Street. You are the facilitator.',
          steps: [
            {
              do: 'Open with the purpose and the rules',
              see: 'You say what is on the table: what goes on the lot. What is not: the budget, which is fixed. The group nods. The note-taker starts writing on a flip chart.',
            },
            {
              do: 'Hand out the blocks',
              see: 'Delphine places a grocery block at the corner. A teenager puts a basketball court block at the back. A man at the table starts to talk about parking.',
            },
            {
              do: 'Handle the man who keeps talking',
              ask: 'The man has talked for six minutes and others are shifting. What do you do?',
              replies: ['Thank him, write his point on the chart and invite someone who has not spoken', 'Let him finish; it is his lot too', 'Tell him he is out of order'],
              right: 0,
              why: 'Writing the point down shows you heard it. Then you turn to the quiet ones. Everyone gets a share without anyone being shut down.',
            },
            {
              do: 'Meet Delphine’s challenge',
              ask: 'Delphine says: "You have already decided. Why are we here?" What is the best first reply?',
              replies: ['That is not true. Nothing has been decided.', 'Please hold comments until the end.', 'It sounds like you have been through this before. Here is what is decided and open.'],
              right: 2,
              why: 'Acknowledge the feeling, then give the plain facts. Arguing or pushing her off makes it worse. The list of decided and open items builds trust.',
            },
            {
              do: 'Count the dots and read back the results',
              see: 'Twelve neighbors put three dots each on their favorites, 36 dots in all. The grocery got 14. The court got 10. The table agrees to read this back to the room.',
            },
          ],
          record: 'In your own words: what are two things a facilitator can do to give everyone a share of the talk?',
          after: 'Good facilitation looks like not much at all. The work is in the plan and in staying calm.',
        },
      },
      { say: 'In an angry room, do not defend. Listen, say back what you heard, and find the true part. "You are worried about losing your parking" is a start.' },
      { say: 'If it gets loud, take a break or move to small tables. Anger tends to cool in a group of six and swell in a room of a hundred.' },
      {
        check: {
          ask: 'A resident shouts that the city never listens. Which response is most likely to calm the room?',
          replies: ['"That is unfair. We hold meetings all the time."', '"You have been ignored before. Tell me what happened; I will explain tonight’s process."', '"Please lower your voice."'],
          right: 1,
          why: 'Naming the experience shows you took it seriously. A defense invites an argument, and an order to lower the voice tends to raise it.',
        },
      },
      {
        note: {
          prompt: 'Write a one-sentence ground rule you would set at a hard meeting, and why it matters.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: after the room, the report and the hearing, where it all gets written down.' },
    ],
    recap: [
      'Start with what you need from people, and pick the format to fit. Small tables beat town halls for real talk.',
      'Remove barriers: childcare, food, interpreters, a bus stop, more than one time.',
      'Make the agenda add up, set ground rules, record ideas visibly, and keep to time.',
      'In a hard room, listen, say back what you heard, and take a break or move to small groups.',
    ],
    words: [
      { term: 'facilitator', means: 'the person who guides a meeting’s process, without taking a side' },
      { term: 'charrette', means: 'an intensive design workshop where the public and designers draw together' },
      { term: 'ground rules', means: 'short shared rules for how a meeting will run' },
      { term: 'dot voting', means: 'each person places a few stickers on the ideas they favor most' },
      { term: 'pop-up', means: 'a small outreach table set up where people already are' },
    ],
    homework: {
      deed: 'Plan a 60-minute workshop on paper',
      how: 'Pick a local issue, such as a park, a crosswalk or a vacant lot. On one page write the purpose, the format you would use and why, who you would invite, and a timed agenda that adds up to 60 minutes. List three barriers to coming and how you would remove each. Show it to one person and ask what they would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'up301-4',
    title: 'The staff report and the public hearing',
    minutes: 13,
    goals: [
      'Lay out a staff report and say what belongs in each part',
      'Write a recommendation that rests on the code, the plan and the facts',
      'Follow the order of a hearing and speak in it effectively',
    ],
    steps: [
      {
        say: 'The room is only half the work. Decisions are made on paper and in public. Today: the staff report, and the hearing where it is heard.',
        board: {
          title: 'UP 301 · Lesson 4: Report and hearing',
          lines: [
            'The staff report: the record that decides',
            'Findings: facts tied to criteria',
            'The hearing: its order and its rules',
            'How to speak so you are heard',
          ],
        },
      },
      { say: 'Marco’s rule hangs on his wall: the staff advise, and the commission decides. The report is how staff do the advising.' },
      {
        say: 'A staff report is short, plain and factual. It says what is asked, what the rules say, what people said, and what staff recommend.',
        board: {
          title: 'Parts of a staff report',
          lines: [
            'Summary: the request in a few lines',
            'Background and site: what is there now',
            'Analysis: the proposal against the code and the plan',
            'Public comment: what was heard, both sides',
            'Recommendation: approve, deny or approve with conditions',
          ],
        },
      },
      { say: 'It must be fair. Report the comments that oppose the staff’s view as well as those that support it. A one-sided report loses the commission’s trust.' },
      {
        say: 'The heart is the findings. A finding ties a fact to a rule: this is true of the project, and the rule asks for it.',
        board: {
          title: 'A finding, worked',
          lines: [
            'Fact: the site is 400 feet from a bus line, every 15 minutes',
            'Rule: the plan calls for new homes near frequent transit',
            'Finding: the proposal is consistent with the plan because …',
            'Conditions: what must be done to meet the rule',
          ],
        },
      },
      { say: 'Notice the word because. A bare opinion, such as I think this is a good project, is not a finding. A finding shows its reasons.' },
      {
        code: {
          title: 'Write a recommendation',
          kind: 'write',
          prompt: 'A developer asks to build a 24-unit apartment building on a vacant corner lot at Maple and 5th. The code allows apartments there, the plan calls for homes near transit, and neighbors worry about traffic. Write staff’s recommendation: approve with one condition.',
          starter: 'I think this is a good idea.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'States a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Gives a reason with because', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Refers to the code or the plan', uses: '\\b(code|plan)\\b', flags: 'i' },
            { name: 'Names a condition', uses: '\\bcondition', flags: 'i' },
            { name: 'Answers the traffic concern', uses: '\\btraffic\\b', flags: 'i' },
            { name: 'Keeps personal opinion out', lacks: '\\b(I think|I feel|I believe|I like)\\b', flags: 'i' },
          ],
          hints: [
            'Open: "Staff recommends approval of the 24-unit building at Maple and 5th, with one condition."',
            'Give reasons that cite the code and the plan, then answer the traffic worry. Name the condition: for example, a traffic study or a bike-parking requirement.',
          ],
          solution: 'Staff recommends approval of the 24-unit apartment building at Maple and 5th, with one condition. The proposal meets the zoning code, which allows apartments on this lot. It also fits the plan, because the site is near a frequent bus line and the plan calls for new homes there. To address neighbors’ traffic concerns, staff recommends a condition that the applicant fund a signal study at the corner.',
          review: 'Look for: a clear recommendation, reasons tied to the code and the plan with because, an answer to the traffic concern, one named condition, and no personal opinion.',
          after: 'That reads like a real report. A reader can see why, and check it against the rule.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the analysis of a staff report?',
          replies: ['I really like the design and hope you will too.', 'The neighbors are just against change.', 'The code allows apartments here; the 45-foot height is under the 50-foot limit.'],
          right: 2,
          why: 'A report states facts and ties them to the code. Likes, hopes and judgments about people are opinion and have no place in the analysis.',
        },
      },
      { say: 'Write for a reader who has ten minutes before the meeting. Short sentences, plain words, numbers with units, and no jargon you have not explained.' },
      { say: 'A good report also lists conditions: things the applicant must do, such as fund a crosswalk. Conditions let a commission say yes and meet concerns.' },
      {
        check: {
          ask: 'Staff recommend approval, but the commission votes to deny. What happened?',
          replies: ['The commission used its power; staff only advise', 'The staff overruled the commission', 'The vote is invalid'],
          right: 0,
          why: 'Staff advise and the commission decides. A commission may follow or reject a recommendation, and its reasons go in the record.',
        },
      },
      {
        say: 'Now the hearing. Know which kind you are at. In many states, plans and code changes are legislative and decided with broad discretion.',
        board: {
          title: 'Two kinds of hearing (check your state)',
          lines: [
            'Legislative: a plan, a code change, a citywide rezoning',
            '  Broad choice; the public’s views weigh in',
            'Quasi-judicial: a variance, a conditional use',
            '  Decided on the record and the criteria in the code',
            'Some states treat a one-parcel rezoning as this kind too',
          ],
        },
      },
      { say: 'Practice varies by state. In a quasi-judicial hearing, commissioners often must disclose private talks and may decide only on the evidence heard.' },
      {
        lab: {
          title: 'The order of a hearing',
          at: 0,
          intro: 'Come to the demonstration table. Five cards are out of order. They are the steps of a typical planning commission hearing.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'The chair opens the item. Who speaks first?',
              replies: ['The public', 'The commissioners debating', 'Staff, presenting the report'],
              right: 2,
              why: 'Staff go first, so that everyone shares the same facts before they speak.',
            },
            {
              do: 'Read the second and third cards',
              see: 'Next the applicant presents and answers questions. Then the chair opens public comment: each speaker gets a few minutes, often three, and gives a name.',
            },
            {
              do: 'Read the fourth card',
              ask: 'Public comment is closed. What comes next?',
              replies: ['A vote with no discussion', 'The applicant may respond; then commissioners ask questions and debate', 'Staff reads the report again'],
              right: 1,
              why: 'After the public is heard and the comment closed, the applicant often gets a short rebuttal, and then commissioners deliberate and make a motion.',
            },
            {
              do: 'Read the last card',
              see: 'A commissioner makes a motion, another seconds it, they discuss, and the chair calls the vote. A majority carries it. The decision can often be appealed to the city council.',
            },
          ],
          record: 'In your own words: why do staff go first and the vote go last?',
          after: 'The order is the fairness. Everyone hears the facts, then the public, then the decision.',
        },
      },
      { say: 'If you speak at a hearing, give your name and your position in the first sentence, then one or two reasons with a fact or story, then your request.' },
      {
        solve: {
          title: 'Public comment on the clock',
          prompt: 'Twenty-four people sign up to speak at 3 minutes each on one item. The commission has set aside 60 minutes for the public comment. By how many minutes does the comment run over?',
          answer: 12,
          unit: 'minutes',
          hints: [
            'Total time needed is 24 speakers times 3 minutes.',
            '24 × 3 = 72 minutes. Subtract the 60 minutes set aside.',
          ],
          solution: '24 × 3 = 72 minutes of comment. 72 − 60 = 12 minutes over.',
          after: 'Twelve minutes over. Chairs often cut the time to two minutes, or ask groups to name one spokesperson.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a staff report show its reasons rather than just give an opinion?',
          look: ['code', 'plan', 'reasons', 'commission'],
          model: 'The commission decides on the code and the plan, not on staff’s taste. If the report ties each fact to a rule and says because, the commission and the public can check the logic and disagree with it openly.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole path: find who is affected, choose the right level, run a fair room, and write it down so the decision can be trusted.' },
    ],
    recap: [
      'A staff report is plain and fair: summary, background, analysis, public comment and a recommendation.',
      'Findings tie facts to the code and plan with because. An opinion with no reasons is not a finding.',
      'Check your state: legislative hearings leave wide discretion, and quasi-judicial ones decide on the record.',
      'A hearing runs staff, applicant, public comment, rebuttal, discussion and vote.',
    ],
    words: [
      { term: 'staff report', means: 'the planners’ written summary and recommendation for a decision-making body' },
      { term: 'finding', means: 'a statement tying a fact about a project to a rule it must meet' },
      { term: 'condition of approval', means: 'a requirement attached to an approval' },
      { term: 'legislative hearing', means: 'one on a plan or rule, decided with broad discretion' },
      { term: 'quasi-judicial hearing', means: 'one on a particular case, decided on evidence and the code’s criteria' },
      { term: 'rebuttal', means: 'a short reply the applicant may give after public comment' },
    ],
    homework: {
      deed: 'Read a real staff report and watch a hearing',
      how: 'Find a staff report from your city’s planning commission agenda online. Read its summary, analysis and recommendation. Then watch ten minutes of the video of that hearing if one exists. Write down: did the report’s findings cite the code or plan, and did the commission follow the recommendation?',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'up301-5',
    title: 'Finding the missing: a stakeholder case, worked',
    minutes: 13,
    goals: [
      'Build a stakeholder list for a real-looking street project',
      'Compute a representation ratio for a group in the comments',
      'Catch the two mistakes that make a comparison misleading',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Now you use them on a case, the way a planner does on a Monday morning. Bring a pencil.',
        board: {
          title: 'UP 301 · Lesson 5: A case, worked',
          lines: [
            'Case: a bike lane on Mill Street',
            'Step 1: list the stakeholders',
            'Step 2: place them on the grid',
            'Step 3: check who is in your comments',
          ],
        },
      },
      { say: 'Here is the case. Mill Street runs 1.2 miles. A bike lane would replace about 60 parking spaces. Along it are shops, a school and a bus route.' },
      { say: 'There are also two apartment buildings, a small church and a fire station. The city wants comments before it draws the final plan.' },
      {
        say: 'Step one: list everyone. Do it by kind, so you do not forget a kind. Decide, pay, live with it, speak for it.',
        board: {
          title: 'Mill Street stakeholders',
          lines: [
            'Decide: council, public works, the fire chief',
            'Pay or build: city budget, a paving contractor',
            'Live with it: shops, renters, bus riders, families at school',
            'Speak for it: bike club, business group, tenants’ union',
          ],
        },
      },
      { say: 'Look at the fire station. Firefighters need to get a truck down that street. That is a stakeholder with real power, and one that is easy to forget.' },
      { say: 'The church matters too. Its congregation parks on the street on Sunday. If no one asks them, they will learn about it on a Sunday morning.' },
      {
        say: 'Step two: place each one on the grid. Power is the ability to stop or shape the plan. Interest is how much it matters to them.',
        board: {
          title: 'Placing them',
          lines: [
            'Fire chief: high power, medium interest',
            'Shop owners: medium power, high interest',
            'Renters in the apartments: low power, high interest',
            'Bus riders: low power, medium interest',
          ],
        },
      },
      { say: 'The two low-power groups are the ones to go find. A grid does not tell you to ignore them. It tells you where you must work harder.' },
      {
        say: 'Step three: after comments come in, check who sent them. A simple number does it: the representation ratio.',
        board: {
          title: 'Representation ratio',
          lines: [
            'Share of comments from a group',
            '÷ share of residents who are in that group',
            'Near 1: the group is heard in proportion',
            'Well below 1: the group is underheard',
          ],
        },
      },
      { say: 'Worked example. Renters are 40 percent of residents. You got 50 comments and 5 came from renters. That is 10 percent. 0.10 divided by 0.40 is 0.25.' },
      {
        check: {
          ask: 'Renters are 40% of residents but wrote 20% of the comments. What is the ratio, and what does it say?',
          replies: ['2.0: renters are overheard', '0.5: renters are underheard', '1.0: renters are heard in proportion'],
          right: 1,
          why: '20 percent divided by 40 percent is 0.5. Renters wrote half as much as their share of the neighborhood would predict, so they are underheard.',
        },
      },
      {
        solve: {
          title: 'Your turn: one group, one ratio',
          prompt: 'Latino residents are 35% of the Mill Street neighborhood. You received 70 comments, and 7 came from Latino residents. Compute the representation ratio. Round to two decimals.',
          answer: 0.29,
          tolerance: 0.01,
          hints: [
            'First find the group’s share of the comments: 7 out of 70.',
            '7 ÷ 70 = 0.10. Now divide that by the group’s share of residents, 0.35.',
          ],
          solution: '7 ÷ 70 = 0.10, so the group wrote 10 percent of the comments. 0.10 ÷ 0.35 = 0.286, which rounds to 0.29. The group is badly underheard.',
          after: 'A ratio of 0.29 says: go find this group before you decide.',
        },
      },
      { say: 'Now two mistakes. The first is comparing to the wrong people. Compare to residents of the project area, not to the whole city.' },
      { say: 'The second is counting messages instead of people. One person who sends five emails is one voice, not five. Count people.' },
      {
        say: 'Keep this list taped to your monitor. It will save you in front of a commission.',
        board: {
          title: 'Two mistakes to avoid',
          lines: [
            'Wrong comparison group: use the project area, not the city',
            'Counting messages: count people, once each',
            'Use census data for the area, and say where it is from',
          ],
        },
      },
      {
        check: {
          ask: 'One resident emails the planner six times about parking. How many commenters is that?',
          replies: ['Six, one for each email', 'One person, though the emails can all be read', 'Zero, because repeated emails do not count'],
          right: 1,
          why: 'Count each person once when you measure who you are hearing from. Read every email, because the extra ones may add new points.',
        },
      },
      {
        lab: {
          title: 'The quiet blocks',
          at: 2,
          intro: 'Come to the map table. Marco has put the Mill Street comments on the map as dots. Let’s see where nobody wrote in.',
          steps: [
            {
              do: 'Show the comment dots',
              see: 'Dots crowd the east end near the shops. The west end, with the two apartment buildings, has almost none.',
            },
            {
              do: 'Switch on the layer of who lives there',
              see: 'The west end is mostly renters, and many households speak Spanish at home. The east end is mostly owners.',
            },
            {
              do: 'Decide what the map is telling you',
              ask: 'What is the best next step?',
              replies: ['Finish the plan; the comments are in', 'Send more notices to the east end', 'Go to the west end in person, with Spanish materials, before deciding'],
              right: 2,
              why: 'The empty blocks are not a sign of no opinion. They are a sign nobody reached them. Meet people where they are before you decide.',
            },
          ],
          record: 'In your own words: what does an empty part of a comment map mean?',
          after: 'A blank spot on the map is a question, not an answer.',
        },
      },
      { say: 'Tell the result in two lines, as you would in a note to your boss. What you found, and what you will do about it.' },
      {
        explain: {
          ask: 'Explain in your own words how the representation ratio shows who is missing from the comments.',
          look: ['share', 'residents', 'comments', 'below', 'underheard'],
          model: 'You divide the group’s share of the comments by its share of the residents. A ratio near 1 means the group is heard in proportion. A ratio well below 1 means it is missing.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we choose how much say people really get, and we write it down as a promise.' },
    ],
    recap: [
      'List stakeholders by kind: decide, pay, live with it, speak for it. Do not forget the fire station or the church.',
      'Representation ratio = a group’s share of comments ÷ its share of residents. Well below 1 means underheard.',
      'Compare to residents of the project area, and count people, not messages.',
      'An empty part of the map means nobody reached them. Go there before you decide.',
    ],
    words: [
      { term: 'representation ratio', means: 'a group’s share of comments divided by its share of residents' },
      { term: 'project area', means: 'the neighborhood a project actually affects' },
      { term: 'underheard', means: 'a group that wrote far less than its share of the community' },
      { term: 'power', means: 'the ability to stop or shape a decision' },
    ],
    homework: {
      deed: 'Compute who is missing from a real public comment record',
      how: '1. Find a real project with public comments posted online, such as a planning commission agenda packet for your city.\n2. Pick one group you can identify, for example renters, using the Census Bureau’s data for the nearest neighborhood.\n3. Count only the comments where the writer says they are in that group (for example, “as a renter…”). Do not guess from names, and say how many you could not tell.\n4. Compute the ratio and write two sentences on what you would do next.',
      link: 'https://data.census.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'up301-6',
    title: 'Choosing the promise: a participation plan',
    minutes: 13,
    goals: [
      'Match each decision to the honest level of participation',
      'Write a promise that says what can and cannot change',
      'Budget a small outreach plan, with its real costs',
    ],
    steps: [
      {
        say: 'You know the ladder. Today you use it to plan. The craft is matching how much say people get to how much choice really exists.',
        board: {
          title: 'UP 301 · Lesson 6: The promise',
          lines: [
            'What is fixed, and what is open?',
            'Pick a level for each open choice',
            'Write the promise down',
            'Budget what it costs',
          ],
        },
      },
      { say: 'Our case is a pocket park. The city has $400,000 and a fixed lot. The layout, the play equipment and the plants are all still open.' },
      {
        say: 'Start with a list: what is already decided, and what is still open? This single list is the most useful page in the plan.',
        board: {
          title: 'Pocket park: fixed and open',
          lines: [
            'Fixed: the lot, the $400,000, safety rules, accessibility law',
            'Open: layout, play equipment, plants, seating',
            'Open but limited: lighting, since it affects neighbors’ homes',
          ],
        },
      },
      { say: 'This matters for trust. If you ask about something already decided, people find out, and after that they will not believe you.' },
      { say: 'Now give each open choice a level from the IAP2 spectrum. Inform, consult, involve, collaborate, empower. The level is the promise you make.' },
      {
        say: 'For this park, a fair plan uses more than one level. The lot and budget are told. The plants are consulted. The layout is a real working group.',
        board: {
          title: 'A level for each choice',
          lines: [
            'Lot and budget: inform',
            'Plants and seating: consult (a survey)',
            'Layout: involve (a design workshop, twice)',
            'Final design: council decides; the report shows what changed',
          ],
        },
      },
      { say: 'Notice that nobody gets empowered here, because council holds the final vote. That is fine. The honest thing is to say so.' },
      {
        check: {
          ask: 'The city will pick the final design, but residents will choose between three layouts in a vote the city will follow. Which level is this?',
          replies: ['Inform', 'Consult', 'Empower'],
          right: 2,
          why: 'Empower means the public makes the decision and the agency carries it out. If the city will follow the vote, that is the promise, and it must be kept.',
        },
      },
      {
        say: 'Then write the promise in plain words. Three parts: what you can shape, what you cannot, and when you will report back.',
        board: {
          title: 'A promise has three parts',
          lines: [
            'You can shape: ...',
            'You cannot change: ...',
            'We will report back by: ...',
          ],
        },
      },
      { say: 'Do not write "we value your input." Everyone writes that, and no one believes it. Write what you will do with the input.' },
      {
        code: {
          title: 'Write the promise',
          kind: 'write',
          prompt: 'Write the promise for the pocket park in three or four sentences. Say what residents can shape, what is fixed, how they can take part, and when you will report back.',
          starter: 'We value your input on the park project.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says what residents can shape', uses: 'you can' , flags: 'i' },
            { name: 'Says what cannot change', uses: 'cannot|can’t|can not|is fixed|are fixed|are set|is set', flags: 'i' },
            { name: 'Names when you will report back', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|spring|summer|fall|winter|week|weeks|month|months)\\b', flags: 'i' },
            { name: 'Does not use "we value your input"', lacks: 'we value your input', flags: 'i' },
          ],
          hints: [
            'Start with what they can shape: the layout, the play equipment and the plants.',
            'Then say what is set: the lot and the $400,000. Use the words "you cannot change".',
            'End with a time: "By June we will post a report of what we heard and what changed."',
          ],
          solution: 'You can shape the park’s layout, play equipment and plants. You cannot change the lot or the $400,000 budget, which are set. Tell us what matters at two workshops this spring. By June we will post a report showing what we heard and what changed.',
          review: 'The professor looks for a promise that names what can change, what cannot, and a date for the report back, and avoids empty phrases.',
          after: 'That is a promise someone can hold you to. That is what makes it worth making.',
        },
      },
      { say: 'A promise costs money to keep. Planners budget it line by line, and the usual lines are interpreters, childcare, food and printing.' },
      {
        say: 'Interpreters and childcare are how a workshop becomes open to people who could not otherwise come. Cities often pay for them from the outreach budget.',
        board: {
          title: 'Costs of one workshop (practice rates)',
          lines: [
            '2 interpreters × 3 hours × $60 an hour',
            '2 childcare workers × 3 hours × $20 an hour',
            'Food: $150',
            'Room: free, a library meeting room',
          ],
        },
      },
      {
        solve: {
          title: 'Budget the workshops',
          prompt: 'Using the rates on the board, what do three identical workshops cost in all? Each has 2 interpreters at $60 an hour for 3 hours, 2 childcare workers at $20 an hour for 3 hours, and $150 of food.',
          answer: 1890,
          unit: 'dollars',
          accept: ['$1,890', '1890.00'],
          hints: [
            'Interpreters: 2 × 3 × 60.',
            'Childcare: 2 × 3 × 20. Add the $150 of food, then multiply by 3.',
          ],
          solution: 'Interpreters: 2 × 3 × $60 = $360. Childcare: 2 × 3 × $20 = $120. Food $150. One workshop is $630, and three are $1,890.',
          after: 'Put this on paper before the work begins. A promise with no budget is a wish.',
        },
      },
      {
        check: {
          ask: 'A manager asks you to cut the interpreters to save money. What is the best answer?',
          replies: ['Cut them; people can bring a friend to translate', 'Keep them, and cut something else, because without them some neighbors cannot take part', 'Cut them and say the workshop is open to all'],
          right: 1,
          why: 'If part of the neighborhood cannot follow the meeting, the promise of participation is empty for them. Cut a lower-value cost first.',
        },
      },
      { say: 'Finally, a timeline works backward from the council date. Start at the vote and count back through each step.' },
      {
        note: {
          prompt: 'Pick a project near you. Write one thing that is fixed and one that is open, and the level you would offer on the open one.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the hard part: standing in front of the room when it goes wrong.' },
    ],
    recap: [
      'List what is fixed and what is open. Only ask about what can still change.',
      'Give each open choice a level, and use more than one level when the choices differ.',
      'A promise has three parts: what you can shape, what you cannot, and when you report back.',
      'Budget the promise line by line: interpreters, childcare, food and printing.',
    ],
    words: [
      { term: 'promise', means: 'a plain statement of what the public can shape and what the city will do with it' },
      { term: 'fixed', means: 'already decided and not open to change' },
      { term: 'outreach budget', means: 'money set aside for notices, interpreters, childcare and events' },
      { term: 'report back', means: 'telling people how their input was used' },
    ],
    homework: {
      deed: 'Write a promise for a real or imagined local project',
      how: '1. Pick a local project, real or realistic: a crosswalk, a park, a bus stop.\n2. List what is fixed and what is open.\n3. Write a three-part promise: what people can shape, what they cannot, and when you will report back.\n4. Read it aloud to one person and ask whether they would believe it.',
      link: 'https://www.iap2.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'up301-7',
    title: 'Facilitation practice: hard moments, rehearsed',
    minutes: 13,
    goals: [
      'Use four standard moves to handle a difficult moment',
      'Divide a speaking period so everyone on the list is heard',
      'Rehearse your first sentence for the hardest moments',
    ],
    steps: [
      {
        say: 'You learned the formats. Now the moments that make people dread meetings. The skill is not to avoid them. It is to be ready for them.',
        board: {
          title: 'UP 301 · Lesson 7: Hard moments',
          lines: [
            'Four moves: slow, restate, redirect, protect',
            'The speaker who will not stop',
            '"You have already decided"',
            'Rehearse your first sentence',
          ],
        },
      },
      { say: 'Almost every hard moment comes from one of two things. Someone feels unheard, or feels the process is rigged. Both are fixable if you stay calm.' },
      {
        say: 'Four moves cover most of it. Slow down. Restate what you heard. Redirect to the next step. Protect the room and the quieter people.',
        board: {
          title: 'Four moves',
          lines: [
            'Slow: lower your voice, pause, no rush to answer',
            'Restate: "What I hear is..."',
            'Redirect: "Here is how your point gets used"',
            'Protect: keep everyone safe and heard',
          ],
        },
      },
      { say: 'Restating is the strongest move. When people hear their own point said back accurately, much of the anger leaves. It is listening, not agreeing.' },
      { say: 'Do not argue facts in the moment. Say once what the record shows, write the question on the wall, and answer it in writing later.' },
      {
        check: {
          ask: 'A resident says loudly, "Nobody here has read the traffic study!" You have. What is the best first move?',
          replies: ['Say "I have, and you are wrong about it"', 'Restate the concern, then offer to post the study and answer questions on it later', 'Ignore the comment and move on'],
          right: 1,
          why: 'Restate first, so the person feels heard. Then give them a way to check the facts. Arguing in front of the room usually makes things worse.',
        },
      },
      {
        say: 'The speaker who will not stop is a different problem. Use a visible timer and the same rule for everyone, set at the start.',
        board: {
          title: 'The long speaker',
          lines: [
            'Set the limit at the start, same for all',
            'Give a 30-second warning, kindly',
            'Thank them and offer another way: write it down',
            'Invite someone who has not spoken yet',
          ],
        },
      },
      { say: 'Fairness is arithmetic. If twenty-eight people want to speak and you have a fixed time, divide it. Everyone gets the same slice.' },
      {
        solve: {
          title: 'Divide the time fairly',
          prompt: '28 people have signed up to speak, and public comment can last 42 minutes. If everyone gets an equal amount of time with no gaps, how many minutes does each speaker get?',
          answer: 1.5,
          unit: 'minutes',
          accept: ['1.5 minutes', '1:30', '90 seconds'],
          hints: [
            'Total time divided by the number of speakers.',
            '42 ÷ 28.',
          ],
          solution: '42 ÷ 28 = 1.5 minutes, which is 90 seconds each.',
          after: 'And announce it before the first speaker, so nobody feels singled out.',
        },
      },
      {
        say: 'The hardest sentence in the room is "You have already decided." Do not defend yourself. Answer with what is truly decided and what is not.',
        board: {
          title: 'When they say "you decided"',
          lines: [
            'Do not say "no, we have not"',
            'Say what is fixed, plainly',
            'Say what is open, and show where it is open',
            'Say how their input will be shown in the report',
          ],
        },
      },
      { say: 'If it is true that the main decision is made, say so. People forgive a hard truth told early. They do not forgive one discovered late.' },
      {
        lab: {
          title: 'Three hard moments',
          at: 1,
          intro: 'Come to the model city. Delphine is playing a resident, and she is not going to be gentle. Choose your first sentence each time.',
          steps: [
            {
              do: 'Hear Delphine: "You have already decided. Why are we here?"',
              ask: 'The lot and budget are fixed, but the layout is open. What do you say first?',
              replies: ['"We have not decided anything"', '"The lot and budget are set. The layout is open, and here is how your input shapes it."', '"If you do not want to be here, you are free to leave"'],
              right: 1,
              why: 'Name what is fixed and what is open, in plain words. Pretending nothing is decided is a lie she will notice, and it ends her trust.',
            },
            {
              do: 'A man has spoken for six minutes, past the limit',
              ask: 'What do you do?',
              replies: ['Let him finish, because stopping him is rude', 'Thank him, restate his main point, offer to take his written notes, and invite someone new', 'Cut his microphone without a word'],
              right: 1,
              why: 'The limit was announced for everyone. A kind interruption that honors his point and offers another channel keeps the room fair.',
            },
            {
              do: 'A resident shouts that the city never listens',
              ask: 'What is your best first response?',
              replies: ['Raise your voice to be heard', '"Tell me what happened last time" and restate what you hear', 'Defend the city’s record'],
              right: 1,
              why: 'Asking what happened and then restating it shows you are listening now. Defending the record tells them you are not.',
            },
          ],
          record: 'In your own words: write the first sentence you would say when a room turns hostile.',
          after: 'You do not need a perfect answer. You need a calm first sentence.',
        },
      },
      { say: 'Safety comes first. If someone threatens a person, stop the meeting. Take a break and call for security. Fairness never means tolerating harm.' },
      { say: 'Work in pairs. One person facilitates, and the other watches the room, keeps time and takes notes. Doing all of it alone is very hard.' },
      {
        check: {
          ask: 'You are alone at a 40-person meeting and it is getting heated. What would have helped most?',
          replies: ['A louder voice', 'A co-facilitator to watch the room and keep time while you lead', 'A shorter agenda'],
          right: 1,
          why: 'Two people can lead and read the room. One person trying to do both usually misses something, and mistakes grow in a tense room.',
        },
      },
      {
        note: {
          prompt: 'Write the first sentence you would say if someone told you, "The city never listens." Make it calm and honest.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we turn what people said into something a decision-maker can use.' },
    ],
    recap: [
      'Four moves: slow, restate, redirect, protect. Restating what you heard is the strongest one.',
      'Do not argue facts in the room. Say what the record shows once, and answer in writing later.',
      'Divide speaking time equally, and announce the limit before the first speaker.',
      'Say plainly what is fixed and what is open. Work in pairs, so one person watches the room.',
    ],
    words: [
      { term: 'restate', means: 'say back what you heard, accurately, so the speaker feels heard' },
      { term: 'redirect', means: 'move from an argument to the next useful step' },
      { term: 'co-facilitator', means: 'a second leader who watches the room and keeps time' },
      { term: 'ground rules', means: 'a few agreed rules for the meeting, set at the start' },
    ],
    homework: {
      deed: 'Rehearse your first sentence for three hard moments',
      how: '1. Write three hard things someone might say at a public meeting.\n2. For each, write your first sentence using the four moves: slow, restate, redirect, protect.\n3. Say each aloud and record yourself on your phone.\n4. Listen once and fix any sentence that sounds defensive.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'up301-8',
    title: 'From comments to themes: writing what you heard',
    minutes: 13,
    goals: [
      'Code comments into themes and count the people behind each',
      'Report counts honestly, without calling a comment tally a vote',
      'Choose a quote that is fair to the whole set',
    ],
    steps: [
      {
        say: 'A hundred comments are not a report. Today you learn to turn them into something a council member can read in two minutes and trust.',
        board: {
          title: 'UP 301 · Lesson 8: Comments to themes',
          lines: [
            'Read everything once, then code',
            'Count people, not messages',
            'A tally is not a vote',
            'Quote fairly',
          ],
        },
      },
      { say: 'Start by reading every comment once without sorting. You want a feel for the whole before you begin counting. Skimming is how bias gets in.' },
      {
        say: 'Then code. A code is a short label for what a comment is about: safety, cost, parking, noise. One comment can have more than one.',
        board: {
          title: 'Coding comments',
          lines: [
            'Make a short list of codes from what you read',
            'Tag each comment with one or more codes',
            'Add a code when you find something new',
            'Write each code’s meaning, so it stays steady',
          ],
        },
      },
      { say: 'Keep a code book, a short page that says what each code means. Without it you will code the same sentence two different ways on two different days.' },
      { say: 'A spreadsheet works well. One row per person, one column per code. A 1 means the person raised it.' },
      { say: 'Code only what the person wrote, not what you think they meant. If a comment is unclear, tag it "unclear" and keep it in the count.' },
      {
        say: 'Counting is where mistakes happen. If you count comments, a person who wrote three emails counts three times. Count people.',
        board: {
          title: 'Count people once',
          lines: [
            'Combine a person’s messages into one row',
            'Mark each theme they raised',
            'Count rows with a 1 in each column',
            'Report as: "21 of 48 people mentioned..."',
          ],
        },
      },
      {
        solve: {
          title: 'A share of people',
          prompt: '48 people sent 60 comments in all. 21 of the 48 people raised crossing safety at least once. What percent of people raised it? Round to the nearest whole percent.',
          answer: 44,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide people who raised it by all people, not by comments.',
            '21 ÷ 48 = 0.4375.',
          ],
          solution: '21 ÷ 48 = 0.4375, which is about 44 percent of people. Dividing by 60 comments would give 35 percent and mislead.',
          after: 'The denominator is the whole story. Say which one you used.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the most honest way to report a count?',
          replies: ['"Most residents oppose the lane."', '"Of 48 people who wrote in, 21 raised crossing safety."', '"The public wants safer crossings."'],
          right: 1,
          why: 'It gives the number, the group and what they said. The other two claim to speak for everyone, and comments do not support that.',
        },
      },
      {
        say: 'Now the biggest mistake: a comment tally is not a vote. People who write in are not a random sample. They are the ones who found out and cared.',
        board: {
          title: 'A tally is not a vote',
          lines: [
            'Writers are self-selected, not random',
            'Say "of those who commented", never "residents think"',
            'Show who commented next to who lives there',
            'Let the themes carry the weight, not the count alone',
          ],
        },
      },
      { say: 'Position counts are fine if labeled. "Of 40 comments, 22 opposed, 6 favored and 12 were mixed." Do not fold mixed into one side.' },
      {
        solve: {
          title: 'Mixed comments',
          prompt: 'Of 40 comments on a project, 22 oppose it and 6 favor it. The rest are mixed, with both good and bad points. What percent of the comments are mixed?',
          answer: 30,
          unit: 'percent',
          hints: [
            'Mixed comments = 40 minus 22 minus 6.',
            '12 mixed comments out of 40.',
          ],
          solution: '40 − 22 − 6 = 12 mixed comments. 12 ÷ 40 = 0.30, so 30 percent are mixed.',
          after: 'Thirty percent is a big group to hide. Mixed comments often hold the most useful advice.',
        },
      },
      { say: 'Quotes bring a report to life. Choose them fairly. Pick one that is typical of a theme, not only the angriest or the funniest.' },
      {
        say: 'Quote people exactly, and remove names unless they spoke at a public hearing, where speaking is on the record. When unsure, leave the name out.',
        board: {
          title: 'Quoting fairly',
          lines: [
            'Choose a typical quote, not the loudest',
            'Quote exactly; shorten with "..." and say so',
            'Leave names out unless it was public testimony',
            'Include at least one quote that disagrees with your view',
          ],
        },
      },
      {
        check: {
          ask: 'A planner picks, for each theme, only the strongest quote that supports the staff recommendation. What is wrong?',
          replies: ['Nothing; quotes should support the recommendation', 'It is cherry-picking, so the report no longer shows what people said', 'The quotes should be longer'],
          right: 1,
          why: 'A report must show the range of what people said. Picking only quotes that agree with you misleads the commission, and when people notice, trust is gone.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should count people and not messages, and why a comment tally is not a vote.',
          look: ['people', 'once', 'self-selected', 'random', 'denominator'],
          model: 'One person can send many messages, so you count each person once. People who comment chose to, so they are not a random sample, and the tally is not a vote of the neighborhood.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes practice. Next, we go to work, and watch how professionals do all this on real projects.' },
    ],
    recap: [
      'Read all the comments once, then code them with a short code book. One row per person.',
      'Count people, not messages, and name the denominator: "21 of 48 people".',
      'A comment tally is not a vote. Say "of those who commented", never "residents think".',
      'Quote fairly and exactly, including one that disagrees, and leave out names unless it was public testimony.',
    ],
    words: [
      { term: 'code', means: 'a short label for what a comment is about' },
      { term: 'code book', means: 'a page that says what each code means' },
      { term: 'denominator', means: 'the whole you divide by, such as all people who commented' },
      { term: 'self-selected', means: 'people who chose to take part, so not a random sample' },
      { term: 'cherry-picking', means: 'showing only the evidence that supports your view' },
    ],
    homework: {
      deed: 'Code ten real comments into themes in a spreadsheet',
      how: '1. Open the public comments for any recent city or school-board item (check the agenda packet on its website).\n2. Copy ten comments into a spreadsheet, one row each.\n3. Leave out the names. Make a short code book of three or four codes and tag each comment.\n4. Write one honest sentence reporting the biggest theme, with its count.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'up301-9',
    title: 'On the job: the notice and the outreach plan',
    minutes: 13,
    goals: [
      'Build a mailing list and cost a notice from a parcel list',
      'Write a hearing notice in plain language',
      'Say what language access and accessibility require in practice',
    ],
    steps: [
      {
        say: 'Welcome to the working world. Each lesson in this unit is one real case, with the tools and papers a city planner actually uses.',
        board: {
          title: 'UP 301 · Lesson 9: Notice and outreach',
          lines: [
            'Case: a church wants to rezone its lot',
            'The tools: parcel list, spreadsheet, notice',
            'Plain language, in more than one language',
            'The result: a plan you hand your supervisor',
          ],
        },
      },
      { say: 'Your case. A small church wants to rezone part of its parking lot so a nonprofit can build 40 apartments. Marco has asked you to prepare the notice.' },
      { say: 'The law sets a minimum. Many cities mail notice to owners within a set distance, often a few hundred feet. Check your state.' },
      {
        say: 'Your first tool is the county assessor’s parcel list. You export it and open it in a spreadsheet like Excel or Google Sheets.',
        board: {
          title: 'Building the mailing list',
          lines: [
            'Export parcels inside the notice radius',
            'Keep: owner name, mailing address, parcel number',
            'Remove duplicates: one owner, one letter',
            'Check for blanks and returned mail',
          ],
        },
      },
      { say: 'Owners often hold several parcels. Sort by name and address and remove repeats, or one landlord gets four letters and a tenant gets none.' },
      {
        solve: {
          title: 'Cost the mailing',
          prompt: 'The parcel list has 212 parcels in the notice radius. Removing repeat owners cuts it by 35. Each mailed notice costs $0.90 to print and mail. What does the mailing cost?',
          answer: 159.3,
          unit: 'dollars',
          accept: ['$159.30', '159.30'],
          hints: [
            'Unique owners: 212 minus 35.',
            '177 notices × $0.90.',
          ],
          solution: '212 − 35 = 177 owners. 177 × $0.90 = $159.30.',
          after: 'A small cost. The cost of not telling people is far larger.',
        },
      },
      { say: 'The law reaches owners. Tenants usually are not on the assessor’s list, so good planners add steps beyond the minimum.' },
      {
        say: 'A plan goes beyond the law in layers. Each layer reaches a different group, so no one tool has to do everything.',
        board: {
          title: 'Beyond the minimum',
          lines: [
            'A sign on the site, large, readable from the street',
            'Flyers to the building managers, to post for tenants',
            'Email to neighborhood groups, schools and the church’s members',
            'A web page that explains the project in plain words',
          ],
        },
      },
      {
        check: {
          ask: 'The mailed notice goes to owners within 300 feet. Which added step best reaches the tenants of the next block?',
          replies: ['A second letter to the same owners', 'Flyers delivered to the building managers to post, plus a sign on the site', 'A notice in the planning office only'],
          right: 1,
          why: 'Tenants rarely get mail addressed to owners. Posted flyers and a sign on the site reach the people who live and walk there.',
        },
      },
      {
        say: 'Now the notice itself. Use plain language. A notice is for a person who has ten seconds and no training in planning.',
        board: {
          title: 'What a notice must say',
          lines: [
            'What is proposed, in plain words',
            'Where, with the address',
            'When and where the hearing is',
            'How to comment, and by what date',
            'Who to call, with a number or email',
          ],
        },
      },
      { say: 'Avoid legal phrases such as "pursuant to" and "the applicant requests an amendment." Say what will be built and what the city will decide.' },
      {
        code: {
          title: 'Write the notice',
          kind: 'write',
          prompt: 'Rewrite the notice in plain words for a neighbor. Facts: 40 apartments, 210 Elm Street, hearing March 12 at 6:30 PM at City Hall, comments by March 10, planning@exampletown.gov, 555-0142.',
          starter: 'NOTICE IS HEREBY GIVEN pursuant to Section 17.40 that the applicant requests a zone map amendment for the subject parcel.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to twelve sentences', sentences: [4, 12] },
            { name: 'Gives a time, such as 6:30 PM', uses: '\\d{1,2}:\\d\\d\\s?(AM|PM)', flags: 'i' },
            { name: 'Says how to comment', uses: 'comment', flags: 'i' },
            { name: 'Gives an email or phone number', uses: '@|\\d{3}[-.]\\d{4}' },
            { name: 'No legal phrases', lacks: 'hereby|pursuant|applicant requests|subject parcel', flags: 'i' },
          ],
          hints: [
            'Open with what is proposed: a church wants to rebuild part of its parking lot as 40 apartments.',
            'Give the hearing date, time and place, then how to comment and by when.',
            'Finish with a contact: the email and the phone number.',
          ],
          solution: 'A church on Elm Street wants to rebuild part of its parking lot as 40 apartments. To allow that, the City must change the zoning of the lot at 210 Elm Street. The Planning Commission will hold a public hearing on March 12 at 6:30 PM in the City Hall council chamber, 100 Main Street. The room is step-free, and we will provide Spanish interpretation. You can speak at the hearing, or send a comment by March 10 to planning@exampletown.gov or call 555-0142. Comments are shared with the commission.',
          review: 'The professor looks for plain words, the five required facts, and an offer of access, with no legal phrasing.',
          after: 'A neighbor can read that in ten seconds and know what to do. That is the standard.',
        },
      },
      { say: 'Language access is part of notice. In the U.S., agencies that take federal money must take reasonable steps to serve people with limited English.' },
      {
        check: {
          ask: 'A hearing notice is mailed in English only to a neighborhood where many speak Spanish. What is the best fix?',
          replies: ['Add a Spanish version and a line on how to ask for an interpreter', 'Send the English notice a second time', 'Wait for Spanish speakers to call and ask'],
          right: 0,
          why: 'Reasonable steps means reaching people in the language they read, and saying plainly how to ask for help. Waiting puts the burden on the people being left out.',
        },
      },
      { say: 'In practice: translate key notices, offer an interpreter on request, and say in the notice how to ask. Check your agency’s language plan.' },
      {
        say: 'Accessibility is another duty. Public meetings must be open to people with disabilities, under the Americans with Disabilities Act.',
        board: {
          title: 'Accessible by design',
          lines: [
            'Step-free entrance and an accessible restroom',
            'Seating space for wheelchairs, not only chairs',
            'Large print and a sound system; captions if online',
            'The notice says how to ask for an accommodation',
          ],
        },
      },
      {
        lab: {
          title: 'Test the notice cards',
          at: 0,
          intro: 'Come to the demonstration table. Three draft notices lie on it. Let’s see which one a neighbor could use.',
          steps: [
            {
              do: 'Read notice A: full of legal phrases, no contact',
              ask: 'What is its worst fault?',
              replies: ['It is too short', 'It gives no way to comment or reach anyone', 'It has too many dates'],
              right: 1,
              why: 'A notice with no way to respond is only a record. A neighbor must know how to comment and whom to call.',
            },
            {
              do: 'Read notice B: plain, complete, English only',
              ask: 'The neighborhood is one-third Spanish speakers. What is missing?',
              replies: ['A Spanish version, and a line on how to ask for an interpreter', 'A longer description', 'A picture of the church'],
              right: 0,
              why: 'Plain words in a language people do not read still leave them out. Translation is part of the notice.',
            },
            {
              do: 'Read notice C: plain, complete, two languages, step-free',
              see: 'This one passes. A neighbor can see what is proposed, when to come, how to comment and that help is available.',
            },
          ],
          record: 'In your own words: list the five facts every hearing notice should carry.',
          after: 'Good notice is not fancy. It is complete, plain and in the language people read.',
        },
      },
      { say: 'Finally, tell your supervisor what you did. A short email, with what you will do, who it reaches and what it costs.' },
      {
        note: {
          prompt: 'Write the email to your supervisor in three or four sentences: what notice steps you plan, who each reaches, and the cost.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: the meeting itself, and everything that has to be in place before the first person walks in.' },
    ],
    recap: [
      'Start with the legal minimum, which varies by state, and add layers: signs, flyers to managers, email and a web page.',
      'Build the mailing list in a spreadsheet, and remove repeat owners.',
      'A notice states what, where, when, how to comment and who to call, in plain words.',
      'Language access and disability access are part of notice, not extras.',
    ],
    words: [
      { term: 'parcel list', means: 'the county’s list of properties, owners and mailing addresses' },
      { term: 'notice radius', means: 'the distance within which owners must be told, set by local law' },
      { term: 'plain language', means: 'writing a reader can understand the first time' },
      { term: 'language access', means: 'steps that let people who speak limited English take part' },
      { term: 'accommodation', means: 'a change that lets a person with a disability take part' },
    ],
    homework: {
      deed: 'Rewrite one real legal notice in plain language',
      how: '1. Find a real public hearing notice for your city, county or school district.\n2. Underline every phrase a neighbor would not understand.\n3. Rewrite it in about 100 words with the five facts: what, where, when, how to comment, whom to call.\n4. Ask one person to read both and say which they understand.',
      link: 'https://www.plainlanguage.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'up301-10',
    title: 'On the job: the day-of plan for a public meeting',
    minutes: 13,
    goals: [
      'Build a run-of-show with roles and times',
      'Prepare the room, the sign-in and the record before doors open',
      'Keep a record that is accurate and fair',
    ],
    steps: [
      {
        say: 'A good meeting is mostly won before anyone arrives. Today is the checklist that separates a calm meeting from a chaotic one.',
        board: {
          title: 'UP 301 · Lesson 10: The day-of plan',
          lines: [
            'The run-of-show: every minute planned',
            'Roles: who does what',
            'The room, sign-in and the tools',
            'The record: minutes and comment',
          ],
        },
      },
      { say: 'Our case is an evening workshop on the pocket park. About sixty people have said they will come, in the library community room. You run it.' },
      {
        say: 'The central document is the run-of-show. It is a table of times, activities, who leads and what is needed. Print it for everyone on your team.',
        board: {
          title: 'A run-of-show',
          lines: [
            '6:00 Welcome and ground rules (15 min)',
            '6:15 Short presentation (10 min)',
            '6:25 Three table rounds (20 min each)',
            '7:25 Report back, then wrap up (20 min)',
          ],
        },
      },
      { say: 'Notice what is missing: a long presentation. If staff talk for forty minutes, there is no workshop. Keep talk short; give the time to people.' },
      {
        solve: {
          title: 'How long is the evening?',
          prompt: 'A workshop has a 15-minute welcome, a 10-minute presentation, three table rounds of 20 minutes each, and a 20-minute report back and wrap up. How many minutes long is it in all?',
          answer: 105,
          unit: 'minutes',
          hints: [
            'Rounds: 3 × 20.',
            '15 + 10 + 60 + 20.',
          ],
          solution: 'The three rounds are 3 × 20 = 60 minutes. 15 + 10 + 60 + 20 = 105 minutes, or 1 hour 45 minutes.',
          after: 'Starting at 6:00, it ends at 7:45. Add ten minutes of slack, because meetings run late.',
        },
      },
      { say: 'Next, roles. Name one person for each job, in writing. A lead, a timekeeper, a note-taker at each table, and someone at the door.' },
      {
        say: 'The person at the door matters. They greet, hand out sign-in and speaker cards, and point people to interpreters and childcare.',
        board: {
          title: 'Roles for sixty people',
          lines: [
            'Lead facilitator and a co-facilitator',
            'Timekeeper with a visible clock',
            'Note-taker at each table',
            'Greeter at the door; interpreter; childcare',
          ],
        },
      },
      {
        check: {
          ask: 'Sixty people are coming and you have three tables of twenty. What is the main problem?',
          replies: ['Twenty is too few for a good conversation', 'Twenty is too many for everyone to speak; use more, smaller tables', 'Three tables are too hard to find'],
          right: 1,
          why: 'In a group of twenty, a few people speak and most stay quiet. Tables of six to eight give everyone a turn.',
        },
      },
      { say: 'Set up the room before doors open: small tables, a clear path for wheelchairs, a sign at the entrance and a table for materials.' },
      { say: 'Test the microphone, the projector and the online link if the meeting is also on video. Check captions. Many meetings fail on a dead microphone.' },
      {
        say: 'Sign-in is useful, and optional. Let people give a name, an email and the neighborhood or block, and make clear they may skip any of it.',
        board: {
          title: 'Sign-in sheet',
          lines: [
            'Name (optional), email (optional), block or street',
            'A box: I rent / I own / I work nearby',
            'A box: I need an interpreter or an accommodation next time',
            'A sentence on how the information will be used',
          ],
        },
      },
      { say: 'The renter and owner box lets you run the representation ratio from lesson five. You learn who came without having to guess.' },
      {
        check: {
          ask: 'Why make the sign-in sheet optional and explain how the information will be used?',
          replies: ['So that fewer people sign, which saves time', 'People may not trust giving details to a government, and honesty builds trust', 'Because the law forbids a required sign-in'],
          right: 1,
          why: 'Some residents have good reasons to avoid giving details to an agency. A voluntary sheet with a plain explanation earns more honest answers.',
        },
      },
      { say: 'Then the record. Take minutes that show what was discussed and decided, not a transcript. Photograph the flip charts before anyone clears the room.' },
      { say: 'If you record audio or video, say so at the start. Rules differ by state, and a public meeting is often recorded openly. Check before you begin.' },
      {
        explain: {
          ask: 'Explain why a workshop needs a run-of-show with named roles, and what the sign-in sheet is for.',
          look: ['time', 'roles', 'timekeeper', 'sign-in', 'who came'],
          model: 'A run-of-show plans every minute so staff do not talk too long, and named roles mean someone owns each job. The sign-in shows who came, so you can see who is missing.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: the report that goes to the commission, and the ethics of writing it honestly.' },
    ],
    recap: [
      'The run-of-show is a table of times, activities, leaders and needs. Keep talk short and give most of the time to people.',
      'Name one person for each job: lead, timekeeper, note-takers, greeter, interpreter, childcare.',
      'Small tables of six to eight let everyone speak. Test the room and the technology first.',
      'Keep minutes, photograph the charts and say if you record. Keep sign-in optional and explained.',
    ],
    words: [
      { term: 'run-of-show', means: 'a table of every activity with its time, leader and needs' },
      { term: 'timekeeper', means: 'the person who watches the clock and signals when time is up' },
      { term: 'sign-in sheet', means: 'a list where attendees can optionally give their names and details' },
      { term: 'minutes', means: 'a short written record of what was discussed and decided' },
    ],
    homework: {
      deed: 'Draw up a run-of-show for a 90-minute community meeting',
      how: '1. Imagine a meeting on a real local issue with 40 people.\n2. Write a table: time, activity, who leads, what is needed.\n3. Name the roles and plan the room on a sketch.\n4. Plan 80 minutes of activities plus a ten-minute buffer, and check the times add up to 90 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'up301-11',
    title: 'On the job: the staff report and conditions',
    minutes: 14,
    goals: [
      'Tie each finding to a fact and each condition to an impact',
      'Write a condition that is clear and can be checked',
      'Present a recommendation honestly, including the objections',
    ],
    steps: [
      {
        say: 'Unit one introduced the staff report. Now you write one the way it is done on the job, with findings and conditions.',
        board: {
          title: 'UP 301 · Lesson 11: Report and conditions',
          lines: [
            'Case: a home daycare asks for a permit',
            'Findings: reasons, each with a fact',
            'Conditions: rules that answer real impacts',
            'Tell it straight, objections included',
          ],
        },
      },
      { say: 'The case: a woman wants a conditional use permit to care for 12 children in her house on Birch Lane. Neighbors worry about cars at drop-off.' },
      { say: 'A conditional use is allowed in the zone if it meets standards. The commission can approve it, deny it or approve it with conditions.' },
      {
        say: 'Your report must show reasons. A finding states a standard in the code and then the facts that meet it, or do not.',
        board: {
          title: 'A finding, with its fact',
          lines: [
            'Standard: the use fits the neighborhood',
            'Fact: the house is on a collector street, 28 feet wide',
            'Fact: no outdoor play after 6 PM is proposed',
            'Finding: the use fits with the conditions below',
          ],
        },
      },
      { say: 'Every finding rests on facts you can point to: a measurement, a map, a letter, a count. "I feel it is fine" is not a finding.' },
      { say: 'The neighbors’ worry is real, and you must write it down. Put their concern in the report in their words, and answer it with a fact or a condition.' },
      {
        check: {
          ask: 'Neighbors worry the daycare will cause traffic. What belongs in the report?',
          replies: ['Nothing; traffic is not a planning matter', 'Their concern, an estimate of the trips, and a condition that answers it', 'A statement that the neighbors are wrong'],
          right: 1,
          why: 'A report shows the concern, the numbers and the response. Dismissing it, or calling neighbors wrong, tells the commission you are not weighing the evidence.',
        },
      },
      { say: 'Estimate the trips. It is simple arithmetic, and it turns a worry into a number the commission can weigh.' },
      {
        solve: {
          title: 'Estimate the daily trips',
          prompt: '12 children are in care. 3 pairs are siblings and share a car, so 9 cars come each day. Each car arrives and leaves twice a day, at drop-off and at pick-up, which is 4 vehicle trips. How many vehicle trips a day?',
          answer: 36,
          unit: 'trips',
          hints: [
            'Cars per day first: 12 children, 3 pairs shared.',
            '9 cars × 4 trips each.',
          ],
          solution: '12 children, with 3 pairs sharing a car, means 9 cars. 9 × 4 = 36 vehicle trips a day.',
          after: 'Thirty-six trips, spread across two short windows. That is a number a neighbor and a commissioner can discuss.',
        },
      },
      {
        say: 'Conditions are the rules that come with approval. A good condition answers a real impact, is specific, and can be checked.',
        board: {
          title: 'A good condition',
          lines: [
            'Answers a real impact you have named',
            'Specific: numbers, hours, places',
            'Can be checked by an inspector or by staff',
            'Uses "must", not "should" or "try to"',
          ],
        },
      },
      { say: 'A condition needs a reasonable link to the impact, which lawyers call a nexus. An unrelated rule can be struck down. Ask your city attorney.' },
      {
        code: {
          title: 'Write a condition',
          kind: 'write',
          prompt: 'Write one clear condition of approval to answer the drop-off traffic on Birch Lane. Use the hours 7:30 to 9:00 AM and 3:30 to 5:30 PM, and a cap of 12 children.',
          starter: 'I think the daycare should not cause too much traffic, so it would be nice if they were careful.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Uses "must" or "shall"', uses: '\\b(must|shall)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says the impact it answers', uses: 'to (limit|reduce|keep|protect|prevent|avoid)', flags: 'i' },
            { name: 'No vague opinion words', lacks: 'I think|I feel|nice|careful', flags: 'i' },
          ],
          hints: [
            'Start with the impact: "To limit traffic on Birch Lane, ..."',
            'Then the rule: drop-off and pick-up must happen only in the two windows.',
            'Add the cap: no more than 12 children may be in care at one time.',
          ],
          solution: 'To limit traffic on Birch Lane, drop-off and pick-up must take place only between 7:30 and 9:00 AM and between 3:30 and 5:30 PM, and no more than 12 children may be in care at one time.',
          review: 'The professor looks for a rule tied to a named impact, with numbers and the word must, that staff could check.',
          after: 'That is checkable. An inspector can verify hours and headcount.',
        },
      },
      { say: 'Now the ethics. Your recommendation is yours, and the commission may disagree. Your job is to inform them, not to win.' },
      {
        say: 'Tell the objections truthfully, including the ones that go against your recommendation. A report that hides them loses credibility.',
        board: {
          title: 'Honest reporting',
          lines: [
            'State the facts, then your recommendation, in that order',
            'Include comments against your view, fairly',
            'Correct a mistake in the report as soon as you find it',
            'Never shade the facts to please anyone',
          ],
        },
      },
      {
        check: {
          ask: 'You find the report understated the neighbors’ opposition by ten comments, and the hearing is tomorrow. What do you do?',
          replies: ['Say nothing; it is close enough', 'Correct it now, tell your supervisor and tell the commission the corrected number', 'Wait until after the vote'],
          right: 1,
          why: 'An error found before the decision should be fixed and disclosed at once. Waiting lets the vote rest on wrong facts and harms the whole process.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a finding and a condition?',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: the vote is done. What you do after matters as much as what came before.' },
    ],
    recap: [
      'A finding names a standard and the facts that meet it. Each fact is something you can point to.',
      'Put neighbors’ concerns in the report in their words, with numbers and a response.',
      'A good condition answers a real impact, is specific, can be checked and uses "must".',
      'Report honestly, including objections, and correct any error at once.',
    ],
    words: [
      { term: 'conditional use permit', means: 'permission for a use that fits only if it meets set conditions' },
      { term: 'finding', means: 'a written reason that links a code standard to facts' },
      { term: 'condition of approval', means: 'a rule that comes with a permit to answer an impact' },
      { term: 'vehicle trip', means: 'one vehicle arriving at or leaving a place' },
    ],
    homework: {
      deed: 'Write one finding and one condition for a real or realistic request',
      how: '1. Find a real conditional use or variance request on a city agenda, or invent a realistic one.\n2. Name one standard the commission must apply.\n3. Write one finding with two facts that support it.\n4. Write one condition that answers a neighbor’s concern, using numbers and "must".',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'up301-12',
    title: 'On the job: after the vote, and the ethics of the work',
    minutes: 13,
    goals: [
      'Close the loop with a short "you said, we did" report',
      'Answer an angry email without defending or promising too much',
      'Handle gifts, private pressure and public records properly',
    ],
    steps: [
      {
        say: 'The vote is not the end of the work. If people give their time and never hear what happened, they will not come next time.',
        board: {
          title: 'UP 301 · Lesson 12: After the vote',
          lines: [
            'Close the loop: you said, we did',
            'Answer the angry email',
            'Gifts and private pressure',
            'Everything you write may be public',
          ],
        },
      },
      { say: 'Closing the loop means telling people, in plain words, what you heard, what the decision was and how their input changed anything.' },
      {
        say: 'A one-page "you said, we did" is enough. Short, honest and posted where the people who took part will find it.',
        board: {
          title: 'You said, we did',
          lines: [
            'You said: the top three themes, with counts',
            'We did: what changed because of it',
            'We did not: what did not change, and why',
            'What happens next, with dates',
          ],
        },
      },
      { say: 'The "we did not" line matters most. People can accept a no if it comes with an honest reason. They cannot accept silence.' },
      { say: 'Send it to everyone who gave an email, post it on the project page, and give a copy to the groups that helped spread the word.' },
      {
        check: {
          ask: 'The workshop asked for a crosswalk, but the city could not afford it. What does a good "you said, we did" report say?',
          replies: ['Nothing about the crosswalk', 'You asked for a crosswalk; it was not funded this year, and here is the next step', 'The crosswalk was considered carefully'],
          right: 1,
          why: 'Name the request, the answer and the reason, then give the next step. A vague line sounds like a brush-off.',
        },
      },
      {
        say: 'Here is a recipe for the reply. Four moves, in this order, and no more than a short page.',
        board: {
          title: 'Reply to an angry email',
          lines: [
            'Thank them for writing',
            'Restate what they said, in your own words',
            'Point to where it sits in the record',
            'Say what happens next, and promise only what you can do',
          ],
        },
      },
      { say: 'Sooner or later, you will get an angry email. The skill is the same as in the room: do not defend, and do not promise what you cannot deliver.' },
      {
        code: {
          title: 'Reply to the angry email',
          kind: 'write',
          prompt: 'A resident writes: "The meeting was a sham. Nobody heard me about the crosswalk." Reply in four to eight sentences. Her comment is on page 14 of the report; the decision can be appealed under the deadline on the notice.',
          starter: 'Calm down. The decision was made fairly, and you are wrong about the process.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'Shows she was heard', uses: '\\b(hear|heard|understand)\\b', flags: 'i' },
            { name: 'Tells her what happens next', uses: '\\b(will|can)\\b', flags: 'i' },
            { name: 'Does not scold or defend', lacks: 'calm down|you are wrong|as I already|nothing more', flags: 'i' },
          ],
          hints: [
            'Thank her, and restate her concern in your own words.',
            'Point to where her comment sits: it is on page 14 of the report.',
            'Tell her what she can do next, and what you will do. Offer a call.',
          ],
          solution: 'Thank you for writing. I hear that you felt the meeting was rushed and that your concern about the crosswalk was not heard. Your comment is in the record, on page 14 of the report to the commission. The decision can be appealed under the deadline on the notice, and I can send you the form. I will also pass your request for a crosswalk study to the transportation department by Friday. If you would like to talk, I can call you this week.',
          review: 'The professor looks for thanks, her concern restated, a pointer to the record, honest next steps and no defensiveness or empty promise.',
          after: 'Notice it promises only what you can do: a form, a handoff and a call.',
        },
      },
      {
        check: {
          ask: 'An angry resident demands you promise the commission will reverse its vote. What is the honest reply?',
          replies: ['"I will make sure it is reversed."', '"I cannot promise that, but I can explain how to appeal and pass on your concern."', '"Nothing can be done."'],
          right: 1,
          why: 'You do not control the commission. Promise only what is yours to deliver, and show the real options. A false promise breaks trust twice.',
        },
      },
      { say: 'Now the ethics. Planners hold a public trust. The professional codes ask for honesty, fairness and care for people with the least voice.' },
      {
        say: 'Three situations come up often: gifts, private pressure and records. Each has a simple rule.',
        board: {
          title: 'Three rules',
          lines: [
            'Gifts: take nothing from an applicant; know your agency’s rules',
            'Pressure: keep contacts on a pending case open and recorded',
            'Records: your work emails may be public, so write accordingly',
          ],
        },
      },
      {
        say: 'Planners work under a code of ethics, such as the AICP code. The real one is longer. This is a short paraphrase to carry in your head.',
        board: {
          title: 'The planner’s code, in brief',
          lines: [
            'Serve the public interest, not one client',
            'Give people full, clear and accurate information',
            'Seek out the voices that are usually left out',
            'Be honest about what you do not know',
          ],
        },
      },
      { say: 'Open meeting laws limit officials too. Enough commissioners to decide should not debate a pending case in a private email chain. Check your state.' },
      {
        lab: {
          title: 'Three messages in the inbox',
          at: 0,
          intro: 'Come to the demonstration table. Three printed messages have arrived about the daycare case. Decide what to do with each.',
          steps: [
            {
              do: 'A developer offers you a free lunch',
              ask: 'What do you do?',
              replies: ['Accept, because lunch is only lunch', 'Decline, offer an open meeting at the office, and tell your supervisor', 'Accept but do not mention it'],
              right: 1,
              why: 'A gift from someone with a pending matter, even a lunch, can look like influence. Decline, keep contacts open and tell your supervisor.',
            },
            {
              do: 'A commissioner asks how the vote will go',
              ask: 'What is the right answer?',
              replies: ['Tell him your guess', 'Say you cannot guess, point to the public report, and note the contact', 'Ask the other commissioners and report back by email'],
              right: 1,
              why: 'You cannot know, and guessing in private can look like steering. Staff provide the public report. Passing views between commissioners in private can break open-meeting rules.',
            },
            {
              do: 'The angry email is copied to a reporter',
              ask: 'What should you assume?',
              replies: ['That your reply is private', 'That your reply may be read in public, so write it as if it will be', 'That you should not reply'],
              right: 1,
              why: 'Government emails are usually public records. Write every reply as if a stranger will read it, with honesty and respect.',
            },
          ],
          record: 'In your own words: what are the three rules about gifts, pressure and records?',
          after: 'Trust is slow to earn and quick to lose. These rules protect it.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would answer an angry email and what to assume about it afterward.',
          look: ['thank', 'hear', 'restate', 'promise', 'public'],
          model: 'Thank the person, restate their concern, point to where it sits in the record and say what you will actually do. Do not defend or over-promise, and write as if the email will be public.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes the trade. Next you will carry a project of your own from start to finish.' },
    ],
    recap: [
      'Close the loop with a one-page "you said, we did": what you heard, what changed, what did not and why, and what is next.',
      'Answer an angry email by thanking, restating, pointing to the record and promising only what you can do.',
      'Do not accept gifts from an applicant, keep contacts about a pending case open, and assume emails are public.',
      'Planners hold a public trust: honest facts, fair process, care for those with the least voice.',
    ],
    words: [
      { term: 'close the loop', means: 'tell people how their input was used and what was decided' },
      { term: 'public record', means: 'a document the public may request, such as most government emails' },
      { term: 'open meeting law', means: 'a state law that requires public bodies to deliberate in public' },
      { term: 'appeal', means: 'a request to a higher body to review a decision' },
    ],
    homework: {
      deed: 'Write a one-page "you said, we did" for a real or practice project',
      how: '1. Take any real project where comments were collected, or use your own practice themes.\n2. Write four short parts: you said, we did, we did not (and why), next steps.\n3. Keep it to one page of plain words.\n4. Ask someone not in planning to read it and tell you what is unclear.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'up301-13',
    title: 'Your project: plan a listening report',
    minutes: 13,
    goals: [
      'Choose one real local issue and a question about it',
      'Decide whom to hear and how, fairly and safely',
      'Write a one-paragraph brief you can really carry out',
    ],
    steps: [
      {
        say: 'Now it is yours. Over four lessons you will do what a community planner does, at your own size: listen to a neighborhood and report what you heard.',
        board: {
          title: 'UP 301 · Lesson 13: Plan your project',
          lines: [
            'The project: a listening report on one local issue',
            '13 plan · 14 listen · 15 check · 16 finish and show',
            'Each homework is that step, done in real life',
            'You keep it',
          ],
        },
      },
      { say: 'The product is one page: what the issue is, who you heard from, what they said, what you do not know, and what you suggest. Real people can read it.' },
      {
        say: 'Step one: choose the issue. Pick something real, local and small enough to finish, like a crosswalk, a bus stop, a park or a campus path.',
        board: {
          title: 'A good issue to choose',
          lines: [
            'Real and local, within a mile of where you live or study',
            'Has a decision-maker: a city, a school, a campus office',
            'Small enough for eight conversations',
            'Not a private dispute between named neighbors',
          ],
        },
      },
      { say: 'Avoid anything that is a personal feud, or that would put someone at risk for speaking. A public question like a bus stop is safe to ask about.' },
      { say: 'Next, a question. A good one is open and about experience: "How do you get to the park now?" Not "Do you like the plan?"' },
      {
        check: {
          ask: 'Which question is best for a listening project about a bus stop?',
          replies: ['"Don’t you agree the stop is dangerous?"', '"How do you use the stop now, and what is hard about it?"', '"Do you support the city’s plan?"'],
          right: 1,
          why: 'It is open and asks about experience. The first leads people to an answer, and the third asks for a yes or no and learns almost nothing.',
        },
      },
      {
        say: 'Now whom to hear. Go back to your stakeholder grid from unit one. Aim for variety, and especially for people who would not write to the city.',
        board: {
          title: 'Whom to hear',
          lines: [
            'Aim for 6 to 10 adults, in different situations',
            'Include at least two who are usually left out',
            'Public places, in daylight; at a shop, ask the manager',
            'Ask willing adults only; no children without a parent or school',
          ],
        },
      },
      { say: 'Be honest about who you are: a student doing a listening project, not the city. Never suggest the report is official or that you can promise anything.' },
      {
        say: 'Ethics are simple. Tell people the purpose, ask first, let them stop any time, keep names out unless they agree, and never record without a yes.',
        board: {
          title: 'Ground rules for you',
          lines: [
            'Say who you are and what the project is for',
            'Ask first; stopping is always fine',
            'Names stay private unless they say otherwise',
            'Do not record without a clear yes',
          ],
        },
      },
      { say: 'Plan the time as well. Each conversation is about twelve minutes, plus five to write your notes right afterward, while you remember.' },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'You plan 8 conversations. Each takes 12 minutes, plus 5 minutes to write notes afterward. How many minutes of conversations and notes is that in total?',
          answer: 136,
          unit: 'minutes',
          hints: [
            'One conversation with its notes is 12 + 5.',
            '17 × 8.',
          ],
          solution: '12 + 5 = 17 minutes for each. 17 × 8 = 136 minutes, a little over two hours, before any walking or waiting.',
          after: 'Two hours of listening, spread over a week. That is doable.',
        },
      },
      { say: 'Set a date. Work backward from the day you want to finish, and put each step on a calendar, so the plan does not live only in your head.' },
      {
        check: {
          ask: 'You plan to talk to people at a bus stop at 10 PM because that is when it is quiet. What is the better plan?',
          replies: ['Go at 10 PM; quiet is best', 'Go in daylight, in a public place, with a friend nearby, and tell someone where you are', 'Skip the bus stop and ask only friends'],
          right: 1,
          why: 'Your safety comes first. Daylight, a public place and someone who knows where you are keep you safe. Asking only friends would give you a biased picture.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your brief in one paragraph: the local issue, your question, whom you will hear (a number and which groups), and the days you will do it.',
          starter: 'I will ask people what they think.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the issue or question', uses: 'question|issue|project', flags: 'i' },
            { name: 'Names kinds of people to hear', uses: 'renter|neighbor|rider|parent|shop|student|resident|worker|senior|driver|owner', flags: 'i' },
            { name: 'Gives a number of people', uses: '\\b(five|six|seven|eight|nine|ten|[5-9]|10)\\b', flags: 'i' },
            { name: 'Names a day or week', uses: '\\b(week|weekend|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)\\b', flags: 'i' },
            { name: 'Says it is a student project', uses: 'student|class|school|college', flags: 'i' },
          ],
          hints: [
            'Say what the issue is and your open question in the first two sentences.',
            'Then say how many people and which groups, including people usually left out.',
            'End with when you will do it, and that this is a student project, not the city’s.',
          ],
          solution: 'My issue is the bus stop on Fifth and Maple, which has no shelter or bench. My question is: How do you use the stop now, and what is hard about it? I am a college student doing a class project, not working for the city. I will talk with eight adults: bus riders, two older residents, a shop worker, a parent and a student. I will ask in daylight at the stop and the nearby shops on Saturday and Sunday this week, and take notes right afterward.',
          review: 'The professor looks for one real issue, an open question, a plan for whom to hear including quiet voices, a time, and honesty about who the student is.',
          after: 'That is a plan you can carry out. Print it and keep it in your notes.',
        },
      },
      { say: 'Finally, think about what you do with it. A report should go to someone: the council office, the agency that runs the stop, or a neighborhood group.' },
      {
        note: {
          prompt: 'Name who will receive your finished report, and why they are the right person.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you go out and listen. Check your plan once more, and bring a notebook.' },
    ],
    recap: [
      'Choose a real, local, small issue with a decision-maker, and ask an open question about experience.',
      'Hear six to ten willing adults, in different situations, including people usually left out.',
      'Be honest that you are a student, ask first, keep names private and do not record without a clear yes.',
      'Plan the time and the safety, set dates, and know who will receive the report.',
    ],
    words: [
      { term: 'listening project', means: 'a small study where you ask people about an issue and report what you heard' },
      { term: 'open question', means: 'a question that invites a story, not a yes or no' },
      { term: 'brief', means: 'a short written plan of what you will do and why' },
      { term: 'consent', means: 'a person’s clear agreement to take part' },
    ],
    homework: {
      deed: 'Choose your issue and write your one-paragraph project brief',
      how: '1. Pick a real local issue with a decision-maker, small enough for about eight conversations.\n2. Write your open question and list whom you will hear, including two groups usually left out.\n3. Write the brief in one paragraph with dates, and say it is a student project. If this is for a class that has rules for research with people, check with your instructor first.\n4. Put the dates on your calendar and tell one person your plan and where you will be.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'up301-14',
    title: 'Your project: go and listen',
    minutes: 13,
    goals: [
      'Ask open questions without leading the person',
      'Take honest notes and combine them across people',
      'Count how many people raised each theme',
    ],
    steps: [
      {
        say: 'Today is about doing the listening itself. Most of the skill is staying quiet and curious, and writing down what people actually said.',
        board: {
          title: 'UP 301 · Lesson 14: Go and listen',
          lines: [
            'Open with who you are and why',
            'Ask, then listen more than you speak',
            'Write notes in their words',
            'Count themes by people',
          ],
        },
      },
      { say: 'Start every conversation the same way. Say your name, that you are a student doing a project, and that they may stop or skip any question.' },
      {
        say: 'Then ask your open question and wait. Silence is not a failure. People often say the most useful thing after a pause.',
        board: {
          title: 'Good listening',
          lines: [
            'Ask open: "How do you use it now?"',
            'Follow up: "What makes that hard?" "Tell me more."',
            'Do not suggest answers or argue',
            'Thank them, and ask if anyone else should be heard',
          ],
        },
      },
      { say: 'A leading question puts your answer in their mouth. "Isn’t the crossing dangerous?" gets a yes. "How is the crossing for you?" gets the truth.' },
      {
        check: {
          ask: 'Which follow-up question avoids leading the person?',
          replies: ['"So the stop is unsafe, right?"', '"What happens when you wait there?"', '"Wouldn’t a shelter fix that?"'],
          right: 1,
          why: 'It asks for what happened and suggests no answer. The other two put words in the person’s mouth and push toward your own view.',
        },
      },
      { say: 'Write notes right after, while you remember. Use their words in quotation marks for the strong lines, and your own short words for the rest.' },
      {
        say: 'Keep each person’s notes on one page, with the date, the place and a code like A, B or C instead of a name. One page, one person.',
        board: {
          title: 'One page a person',
          lines: [
            'Code letter, date, place, rough situation (rider, shop worker)',
            'What they said, in short lines',
            'A few exact quotes, marked',
            'Anything you were unsure of, marked "?"',
          ],
        },
      },
      {
        lab: {
          title: 'Practice a short conversation',
          at: 1,
          intro: 'Come to the model city. Delphine will play a neighbor at a bus stop, and you play the student. Let’s listen.',
          steps: [
            {
              do: 'Open the conversation',
              ask: 'Which opening is best?',
              replies: ['"Hi, I’m with the city. Tell me about the stop."', '"Hi, I’m a student doing a project on this stop. Could I ask a few questions?"', '"Do you have a minute for the bus stop?"'],
              right: 1,
              why: 'It is honest about who you are, says the purpose and gives her control. Claiming to be with the city is false and could harm trust.',
            },
            {
              do: 'Delphine says the bus never comes on time',
              ask: 'What do you ask next?',
              replies: ['"So a shelter would not help?"', '"What happens when it is late?"', '"Have you told the city?"'],
              right: 1,
              why: 'It asks for a real story and does not lead. You may learn she misses work or waits in the rain, which is more useful than a yes or no.',
            },
            {
              do: 'She asks, "Will the city do anything about this?"',
              ask: 'What is the honest reply?',
              replies: ['"Yes, I will make sure of it."', '"I can’t promise that. I will write down what you said and send it to the city."', '"Probably not."'],
              right: 1,
              why: 'You cannot promise what you do not control. Say what you will do: record her words and send them on.',
            },
          ],
          record: 'In your own words: write one open question and one follow-up you plan to use.',
          after: 'Listen twice as much as you speak, and promise only what you can do.',
        },
      },
      { say: 'Choose your times with care. A bus stop at rush hour and at midday gives you different people. Try at least two different times of day.' },
      { say: 'Reach for variety. After four conversations, look at your pages. If everyone is the same age or the same kind of rider, change where and when you ask.' },
      { say: 'Do not interpret in the moment. If someone says "it’s a mess," ask what they mean, and write what they say, not your guess.' },
      { say: 'A conversation may go badly. If someone is upset or says no, thank them and leave. If you feel unsafe, leave. No report is worth a risk.' },
      {
        say: 'When you have finished, make a table: one row per person, one column per theme, a 1 where they raised it. It is the method from lesson eight.',
        board: {
          title: 'Count themes by people',
          lines: [
            'List themes: shelter, lateness, safety at night, seating',
            'One row per person, a 1 for each theme raised',
            'Add the columns for the counts',
            'Report: "5 of 8 people mentioned lateness"',
          ],
        },
      },
      {
        solve: {
          title: 'People who raised either theme',
          prompt: 'You talked with 8 people. 5 mentioned lateness, 4 mentioned having no seating, and 2 mentioned both. How many people mentioned at least one of the two?',
          answer: 7,
          unit: 'people',
          hints: [
            'If you add 5 and 4, the two who mentioned both are counted twice.',
            '5 + 4 − 2.',
          ],
          solution: '5 + 4 = 9 counts the two who raised both twice. Subtract them once: 9 − 2 = 7 people.',
          after: 'Seven of eight. Say it that way, because it is honest and easy to follow.',
        },
      },
      {
        check: {
          ask: 'Six of your eight people raised safety at night. How should you report it?',
          replies: ['"Most residents fear the stop at night."', '"6 of the 8 people I spoke with raised safety at night."', '"Safety at night is the biggest problem in the city."'],
          right: 1,
          why: 'Eight conversations are not a poll of a neighborhood. Report exactly what you counted, and let the number and the group speak.',
        },
      },
      {
        note: {
          prompt: 'After your first conversation, write what surprised you. Keep this for your report.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we check your work: for bias, for gaps and for mistakes, before anyone reads it.' },
    ],
    recap: [
      'Open every conversation honestly: who you are, the purpose, and that they may stop at any time.',
      'Ask open questions and follow-ups that do not lead, and listen more than you speak.',
      'Take one page of notes a person, with a code, not a name, and mark exact quotes.',
      'Count themes by people, and report exactly what you counted: "6 of the 8 people".',
    ],
    words: [
      { term: 'leading question', means: 'a question that suggests the answer you want' },
      { term: 'follow-up', means: 'a question that asks for more about what the person just said' },
      { term: 'theme', means: 'a point several people raised' },
      { term: 'exact quote', means: 'a person’s words written down just as they said them' },
    ],
    homework: {
      deed: 'Hold at least three listening conversations and write the notes',
      how: '1. Carry your brief and a notebook. Go in daylight to a public place and tell someone where you are.\n2. Open each conversation with who you are and that they may stop. Ask your open question and follow-ups.\n3. Write one page of notes per person right afterward, using a code letter, not a name.\n4. Aim for eight conversations over the week. Tonight, make a table of themes for the ones you have.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'up301-15',
    title: 'Your project: check and improve your findings',
    minutes: 13,
    goals: [
      'Test your findings for bias and for missing voices',
      'Measure how well two readings of the same notes agree',
      'Write honestly about what your project cannot show',
    ],
    steps: [
      {
        say: 'You have notes and counts. Before you write a word of the report, you check it. This is the step that makes a report trustworthy.',
        board: {
          title: 'UP 301 · Lesson 15: Check your work',
          lines: [
            'Who did I hear, and who did I miss?',
            'Did I read my notes fairly?',
            'Check against public data',
            'Say what the project cannot show',
          ],
        },
      },
      { say: 'The first check is the one from lesson five. Compare who you heard with who lives or travels there. A ratio shows where you leaned.' },
      {
        solve: {
          title: 'Who did you lean toward?',
          prompt: 'Of your 10 conversations, 8 were with people over 50. In the neighborhood, 30% of adults are over 50. What is the ratio of that group’s share of your conversations to its share of the neighborhood? Round to two decimals.',
          answer: 2.67,
          tolerance: 0.02,
          hints: [
            'Your share: 8 out of 10.',
            '0.80 ÷ 0.30.',
          ],
          solution: '8 ÷ 10 = 0.80, so 80 percent of your conversations. 0.80 ÷ 0.30 = 2.67. The group is heard more than two and a half times its share.',
          after: 'A ratio above 1 means you leaned that way. Go back and talk to people younger.',
        },
      },
      { say: 'Do not fix a lean by inventing balance. Do not count one person twice or soften a theme. Fix it by going to talk with the missing group.' },
      { say: 'A ratio far above or far below 1 does not ruin the project. It tells you what to do next, or what to say in your limits section.' },
      {
        say: 'The second check is bias in your own reading. Everyone remembers what agrees with them. Have a plan to catch it.',
        board: {
          title: 'Catch your own bias',
          lines: [
            'Reread the notes for what you did not expect',
            'Look for the person who disagreed with you, and quote them',
            'Ask: if the opposite were true, what would I see?',
            'Have another person code a few pages',
          ],
        },
      },
      { say: 'Another reader helps most. Someone who does not know what you hoped to find will code the notes more neutrally than you can.' },
      { say: 'The last idea is a real research method. Give a friend your code book and five pages of notes without your codes. Compare their tags with yours.' },
      {
        solve: {
          title: 'Do two readers agree?',
          prompt: 'You and a friend each code the same 20 comments. You agree on the code for 17 of them. What percent agreement is that?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Agreements divided by comments.',
            '17 ÷ 20.',
          ],
          solution: '17 ÷ 20 = 0.85, which is 85 percent agreement.',
          after: 'Where you disagree, fix the code book. A clearer definition is the whole point.',
        },
      },
      {
        check: {
          ask: 'You and a friend agree on only 11 of 20 codes. What should you do?',
          replies: ['Use your codes; you did the interviews', 'Look at where you disagree and sharpen the code book, then recode', 'Drop the friend’s codes and say they were rushed'],
          right: 1,
          why: 'Low agreement means your codes are unclear. The fix is a better definition, not a louder opinion.',
        },
      },
      { say: 'The third check is public data. Compare what you heard with something outside your conversations. A count, a map, a schedule or a crash record.' },
      {
        say: 'Look for facts that agree or disagree with your themes. If people say the bus is late, the agency may publish on-time rates.',
        board: {
          title: 'Where to find a check',
          lines: [
            'Census Bureau: who lives in the area',
            'Transit agency: timetables, sometimes on-time data',
            'City open-data portal: crashes, permits, 311 requests',
            'Say where each fact came from',
          ],
        },
      },
      {
        check: {
          ask: 'Six of eight people say the bus runs late. The agency publishes data showing it runs on time 95% of the time. What do you write?',
          replies: ['Ignore the data; the people are right', 'Report both: what people said, what the data shows, and that they differ', 'Drop the finding; the data wins'],
          right: 1,
          why: 'Both are real. People may be describing a particular time or stop the average hides. Reporting both, without choosing, is honest and useful.',
        },
      },
      { say: 'Finally, the limits. Every report should say what it cannot show. Eight conversations is not a poll, and your sample was small and not random.' },
      {
        say: 'Say it plainly in a short paragraph. It does not weaken the report. It makes the rest more believable.',
        board: {
          title: 'A limits paragraph',
          lines: [
            'How many people, and how you found them',
            'Who was missing or heard too much',
            'What you could not check',
            'What a bigger study would do',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why a listening report must say what it cannot show, and how you checked it for bias.',
          look: ['limits', 'sample', 'bias', 'ratio', 'agreement'],
          model: 'A few conversations are not a random sample, so the report must say who was heard and who was missing. I checked bias with the representation ratio, another reader’s coding and public data.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last lesson: finish the report, show it, and put it to work.' },
    ],
    recap: [
      'Compare who you heard with who lives there. A ratio far from 1 shows where you leaned.',
      'Catch your own bias: look for what you did not expect, quote the person who disagreed, and have another person code a few pages.',
      'Agreement = same codes ÷ total comments. Low agreement means sharpen the code book.',
      'Check with public data, report both when they differ, and write a short limits paragraph.',
    ],
    words: [
      { term: 'bias', means: 'a lean that tilts your reading toward what you expected' },
      { term: 'percent agreement', means: 'the share of items two readers coded the same way' },
      { term: 'open data', means: 'public data a city or agency publishes for anyone to use' },
      { term: 'limits', means: 'what a project cannot show, stated honestly' },
    ],
    homework: {
      deed: 'Check your findings: ratio, a second reader and one public fact',
      how: '1. Compute one representation ratio comparing your conversations to the Census data for your area.\n2. Give a friend your code book and five pages of notes with the codes hidden and anything that could identify a person taken out, and compute your percent agreement.\n3. Find one public fact that agrees or disagrees with a theme, and write down where it came from.\n4. Write your limits paragraph in four sentences.',
      link: 'https://data.census.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'up301-16',
    title: 'Your project: finish it, show it, and name it',
    minutes: 13,
    goals: [
      'Write the one-page report in the standard order',
      'Deliver it to someone who can use it, and follow up',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'You have notes, counts and a check. Now you finish. A good report is short, and a short report is hard to write.',
        board: {
          title: 'UP 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'Deliver it, then follow up',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Use the order a staff report uses. Reasons come after facts, and the reader always knows what you want them to do.',
        board: {
          title: 'The one-page report',
          lines: [
            'The question, and who you are',
            'Who you heard, with the numbers',
            'What you heard: three themes, a quote each',
            'What you do not know (your limits)',
            'What you suggest, and the next step',
          ],
        },
      },
      { say: 'Lead with a short summary, three lines at most. A busy person may read only that, so put the main finding and the suggestion there.' },
      { say: 'In "what you heard," each theme gets a count and a quote. Use one quote that disagrees with your main point, so the page is fair.' },
      { say: 'Keep it to one page. If you cannot, you have not decided what matters. Cut the third example, the repeated point and the adjectives.' },
      {
        check: {
          ask: 'Which belongs in the "what you heard" section?',
          replies: ['"Residents are fed up with the city."', '"5 of 8 people said the bus is often late. One said, ‘I miss my first hour.’"', '"The city should build a shelter immediately."'],
          right: 1,
          why: 'It gives a count and a real quote. The first claims too much, and the third is a recommendation that belongs in a later section.',
        },
      },
      {
        say: 'Your suggestion should be small and clear: one or two things the decision-maker could do, tied to what you heard. Not a list of ten.',
        board: {
          title: 'A good suggestion',
          lines: [
            'Tied to a theme with a count',
            'Specific: what, where, by whom',
            'Small enough for the reader to do',
            'Says what you would check next',
          ],
        },
      },
      { say: 'Then deliver it to a real person: a council member’s office, a transit agency’s comment line, a campus office or a neighborhood group.' },
      { say: 'Write a short cover email: who you are, one line on what it is, and one request. "Could you tell me who should see this?" is a good one.' },
      {
        check: {
          ask: 'You will send the report to the city. How should the cover email describe you?',
          replies: ['As a city staff member', 'As a student who did a small listening project, with the limits stated', 'As the voice of the neighborhood'],
          right: 1,
          why: 'Honesty about who you are, and about how small the project was, is what makes a reader take it seriously.',
        },
      },
      { say: 'If you hear nothing in two weeks, write once more, short and polite. Many offices are slow, not unfriendly. Keep a copy of what you sent.' },
      { say: 'Also thank the people who talked to you. Offer to send them the report. You asked for their time, and a thank-you closes the loop.' },
      {
        say: 'Now put it to work for you. On a résumé, a project line starts with a verb, says what you did with numbers, and ends with what happened.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a strong verb: led, interviewed, analyzed',
            'Include numbers: 8 people, 4 themes, 1 report',
            'End with the result: sent to the city office',
            'One or two lines, not a paragraph',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project. Start with a strong verb, include numbers, and say where the report went.',
          starter: 'Responsible for helping with a project about my neighborhood.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^(Led|Designed|Interviewed|Surveyed|Wrote|Organized|Facilitated|Analyzed|Researched|Planned|Collected)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says where it went', uses: 'sent|submitted|presented|delivered|shared', flags: 'i' },
            { name: 'No weak phrases', lacks: 'responsible for|helped with|worked on|assisted', flags: 'i' },
          ],
          hints: [
            'Begin with "Interviewed" or "Led" and the number of people.',
            'Add what you produced: themes and a one-page report.',
            'End with who received it: "sent to my city council office".',
          ],
          solution: 'Interviewed 8 residents and bus riders about a proposed shelter, coded their comments into 4 themes, and wrote a one-page report that I sent to my city council office.',
          review: 'The professor looks for a strong verb, real numbers, a clear product and a recipient, with no weak phrases.',
          after: 'That line is true, specific and checkable. Keep the report in a folder you can show.',
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, what you did, what you found, what you learned. Practice it aloud until it takes a minute.' },
      {
        say: 'Finally, where next. Your project shows you can listen and report. A few steps would build on it.',
        board: {
          title: 'What to learn next',
          lines: [
            'GIS and maps (UP 201) to show who is where',
            'Volunteer: attend a planning commission meeting',
            'Apply: a city intern, or a neighborhood council',
            'Training: IAP2 offers courses in public participation',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the one-minute story of your project: the situation, what you did, what you found and what you learned.',
        },
      },
      { pause: PAUSE },
      { say: 'You have done a small version of the real work. The people on your pages were heard, and that is where good planning begins.' },
    ],
    recap: [
      'The one page runs: the question, who you heard, what you heard with counts and quotes, your limits, and your suggestion.',
      'Deliver it to a real person with a short, honest cover email, follow up once and thank those who talked to you.',
      'A résumé line starts with a strong verb, has numbers and ends with the result.',
      'Next steps: GIS, attend a commission meeting, apply for an internship, take participation training.',
    ],
    words: [
      { term: 'summary', means: 'a few lines at the top giving the main finding and suggestion' },
      { term: 'cover email', means: 'a short note that explains who you are and what you are sending' },
      { term: 'follow up', means: 'a short polite second message when you have not heard back' },
      { term: 'portfolio', means: 'a folder of work you can show a future employer' },
    ],
    homework: {
      deed: 'Finish your one-page report and send it to a real recipient',
      how: '1. Write the one-page report in the order from the board, with a three-line summary at the top.\n2. Ask one person to read it and tell you what is unclear. Fix it.\n3. Send it with a short, honest cover email to a council office, agency or neighborhood group, and thank your participants.\n4. Write your résumé line and your one-minute story, and save the report in a folder.',
      link: 'https://www.iap2.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A city plans to close a block to cars for a market. Who counts as a stakeholder?',
    replies: ['Shop owners, residents, drivers, delivery services, people with disabilities and the organizers', 'Only the market’s organizers', 'Only people who show up at the hearing', 'Only the council'],
    right: 0,
    why: 'A stakeholder is anyone affected by the project or able to affect it, whether or not they attend a meeting.',
  },
  {
    ask: 'On a power and interest grid, which group needs the most care not to be overlooked?',
    replies: ['High power, high interest', 'High power, low interest', 'Low power, low interest', 'Low power, high interest, such as renters and workers'],
    right: 3,
    why: 'People with a big stake and little power are often most affected, and the least likely to be heard unless you bring them in.',
  },
  {
    ask: 'A neighborhood is 70% renters. At a hearing, 5 of 20 speakers rent. What is the gap, in percentage points?',
    replies: ['25', '45', '50', '70'],
    right: 1,
    why: '5 ÷ 20 = 25 percent of speakers rent. The neighborhood is 70 percent renters. 70 − 25 = 45 percentage points.',
  },
  {
    ask: 'A city asks residents to rank three designs and says it will report the results to council. Which IAP2 level is it?',
    replies: ['Inform', 'Involve', 'Consult', 'Empower'],
    right: 2,
    why: 'Collecting opinions and reporting them is consulting. No one promises to follow the ranking, so it is below involving or empowering.',
  },
  {
    ask: 'Which is a sign of tokenism in Arnstein’s sense?',
    replies: ['A committee of residents that meets monthly but has no say over the plan', 'Residents vote directly on a budget', 'Residents and staff drawing the design together', 'A plan the neighbors designed and the city agreed to build'],
    right: 0,
    why: 'Tokenism lets people take part with no power to change the outcome. A committee that is heard but not heeded is the classic case.',
  },
  {
    ask: 'You want honest, two-way talk among 40 residents about a park. Which format fits best?',
    replies: ['A town hall with one microphone', 'A mailed notice', 'Tables of six to eight with facilitators and note-takers', 'A presentation with no questions'],
    right: 2,
    why: 'Small tables give everyone a chance to speak and be heard. A one-microphone town hall favors the loudest and most confident.',
  },
  {
    ask: 'A 120-minute workshop has a 20-minute welcome and a 20-minute report-back. The rest is split equally among 4 rounds. How long is a round?',
    replies: ['10 minutes', '20 minutes', '25 minutes', '40 minutes'],
    right: 1,
    why: '20 + 20 = 40 minutes are taken. 120 − 40 = 80 minutes of table work. 80 ÷ 4 rounds = 20 minutes a round.',
  },
  {
    ask: 'A resident shouts that the city never listens. What response is most likely to calm the room?',
    replies: ['Defend the city’s record', 'Ask him to leave', 'Ignore it and move on', 'Say back what you heard and say how input will be used tonight'],
    right: 3,
    why: 'Acknowledging the experience and giving plain facts lowers the heat. Defending or ordering people to be quiet raises it.',
  },
  {
    ask: 'Which statement is a finding that could go in a staff report?',
    replies: ['The project is bold and exciting.', 'The proposal is consistent with the plan because it adds homes within a quarter mile of frequent transit.', 'The neighbors will get used to it.', 'The developer is trustworthy.'],
    right: 1,
    why: 'A finding ties a fact to a rule with a reason. The other three are opinions or guesses about people.',
  },
  {
    ask: 'At a typical planning commission hearing, which comes first?',
    replies: ['The vote', 'The applicant’s rebuttal', 'Public comment', 'The staff presentation'],
    right: 3,
    why: 'Staff present the report first so that everyone shares the same facts. Public comment, the applicant’s reply, discussion and the vote follow.',
  },
  {
    ask: 'A neighborhood is 25% seniors. Seniors wrote 5 of the 50 comments you received. What is their representation ratio?',
    replies: ['0.4', '2.5', '0.1', '0.2'],
    right: 0,
    why: '5 of 50 is 10 percent of the comments. 10 divided by 25 is 0.4. Well below 1, so seniors are underheard.',
  },
  {
    ask: 'A city has a fixed site and budget, but the layout is open. Which promise to residents is honest?',
    replies: ['"Everything is open to your ideas."', '"Your input will decide everything."', '"The site and budget are set. You can shape the layout, and we will report back by June."', '"We value your input."'],
    right: 2,
    why: 'An honest promise says what is fixed, what is open and when you report back. The others promise too much or say nothing.',
  },
  {
    ask: 'One speaker keeps going past the time limit announced to everyone. What is the best move?',
    replies: ['Let him finish, since stopping him is rude', 'Thank him, restate his main point, offer to take his written notes and invite someone new', 'Turn off his microphone without a word', 'Argue the points he raised'],
    right: 1,
    why: 'The limit applies to all. A kind interruption that honors his point and offers another way to be heard keeps the room fair.',
  },
  {
    ask: '30 people sent 45 comments. 12 of the people raised parking. What share of people raised parking?',
    replies: ['27%', '12%', '8%', '40%'],
    right: 3,
    why: 'Count people. 12 out of 30 is 40 percent. Dividing by 45 comments would give 27 percent and misstate it.',
  },
  {
    ask: 'Many neighbors read Spanish, not English. Which notice step is best?',
    replies: ['Mail the English notice twice', 'Provide the notice and interpretation in Spanish, and say how to ask for it', 'Post the notice at city hall only', 'Wait for people to call'],
    right: 1,
    why: 'Reasonable access means reaching people in the language they read and saying plainly how to ask for help.',
  },
  {
    ask: 'A workshop starts at 6:30 PM with a 10-minute welcome, a 15-minute talk, three 20-minute rounds and a 10-minute wrap-up. When does it end?',
    replies: ['8:05 PM', '8:15 PM', '7:55 PM', '8:25 PM'],
    right: 0,
    why: '10 + 15 + 60 + 10 = 95 minutes. Adding 1 hour 35 minutes to 6:30 PM gives 8:05 PM.',
  },
  {
    ask: 'Which condition of approval for a home daycare is well written?',
    replies: ['"The owner shall be a good neighbor."', '"The commission believes there will be traffic."', '"To limit noise at night, the play yard must not be used after 6 PM."', '"The daycare must never cause complaints."'],
    right: 2,
    why: 'It answers a named impact, is specific and can be checked. The others are vague, an opinion or impossible to enforce.',
  },
  {
    ask: 'A developer with a project pending offers to buy you lunch. What do you do?',
    replies: ['Accept; it is only lunch', 'Accept and keep it quiet', 'Ask the other staff to join', 'Decline politely, offer to meet at the office, and tell your supervisor'],
    right: 3,
    why: 'A gift from someone with a pending matter can look like influence. Decline, keep contacts open and follow your agency’s rules.',
  },
  {
    ask: 'During your listening project, someone says, "Please don’t use my name." What do you do?',
    replies: ['Use it anyway; it makes the report stronger', 'Leave the name out and report the idea without identifying details', 'Throw away what they said', 'Ask them to sign a form'],
    right: 1,
    why: 'Their wish comes first. You can still use what they said, as long as nothing in it points to them.',
  },
  {
    ask: 'You and a friend code the same 24 comments and agree on 18. What is the percent agreement?',
    replies: ['18%', '25%', '75%', '133%'],
    right: 2,
    why: '18 divided by 24 is 0.75, or 75 percent. Where you disagreed, sharpen the code book.',
  },
];
