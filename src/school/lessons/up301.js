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
];
