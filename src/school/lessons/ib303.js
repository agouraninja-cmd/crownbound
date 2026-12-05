// IB 303 — Cross-Cultural Management. Professor Mirembe Kasozi, the Talent Room
// in the Guild Hall (stations: the demonstration table, the interview table;
// Odette the recruiting assistant; the Hawthorne lamp, the pyramid of needs).
// Culture frameworks and their limits; communicating across languages;
// negotiating abroad; leading global and remote teams. Why firms go global and
// legal systems abroad are IB 301's ground, currency IB 302's, market entry and
// localizing IB 304's: only pointed at here. Culture is taught as tendencies
// to test, never as rules about a person. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ib303-1',
    title: 'Culture frameworks and their limits',
    minutes: 13,
    goals: [
      'Name the main culture frameworks and what they measure',
      'Separate what you observe from what you interpret and judge',
      'Use a framework as a hypothesis to test, not a label to apply',
    ],
    steps: [
      {
        say: 'Welcome to IB 303. In HR I watched good teams stumble over things nobody said out loud. This class is about those things.',
        board: {
          title: 'IB 303 · Lesson 1: Culture Frameworks',
          lines: [
            'What culture is; the iceberg',
            'Hofstede, Hall and the Culture Map',
            'Describe, interpret, evaluate',
            'The limits: tendencies, not people',
          ],
        },
      },
      { say: 'Try this. You ask a colleague abroad whether a deadline is possible, and she says, “That will be difficult.” Is that a yes, a no, or a maybe?' },
      { say: 'Depends on where she works, who is listening, and how she was raised. That is the whole subject in one sentence. Let us give it some tools.' },
      {
        say: 'Culture is the set of values, beliefs and habits a group shares and teaches. It is learned, not inherited. Picture an iceberg.',
        board: {
          title: 'The culture iceberg',
          lines: [
            'Above the water: language, dress, food, greetings',
            'Below: ideas of time, authority, fairness, respect',
            'Below: what counts as polite, or as rude',
            'Most misunderstandings start below the water',
          ],
        },
      },
      { say: 'Researchers built frameworks to compare groups on a few dimensions. The best known is Geert Hofstede’s, from surveys of one firm’s staff worldwide.' },
      {
        say: 'Hofstede’s dimensions, as they have grown over the years. You will see these names everywhere.',
        board: {
          title: 'Hofstede’s dimensions',
          lines: [
            'Power distance: comfort with unequal power',
            'Individualism ↔ collectivism: “I” or “we” first',
            'Uncertainty avoidance: ease with the unknown',
            'Masculinity ↔ femininity: achievement or care first',
            'Long-term orientation · Indulgence ↔ restraint',
          ],
        },
      },
      { say: 'Take power distance. Where it is high, people accept that bosses decide and titles matter. Where it is low, people expect to question the boss.' },
      { say: 'The anthropologist Edward Hall gave us another. In low-context talk, meaning is in the words. In high-context talk, it is in tone and relationship.' },
      {
        say: 'Neither is better. They are two ways to carry a message.',
        board: {
          title: 'Hall: low-context vs. high-context',
          lines: [
            'Low-context: say it plainly, in words; put it in writing',
            'High-context: much is left unsaid; read the setting',
            '“That will be difficult” may be a polite no',
            'Where you grew up sets your default',
          ],
        },
      },
      { say: 'Erin Meyer’s Culture Map (2014) has eight scales: how people communicate, evaluate, persuade, lead, decide, trust, disagree and schedule.' },
      {
        check: {
          ask: 'In one team, juniors never question the boss’s numbers in meetings, even when they look wrong. Which framework idea might help you form a guess?',
          replies: ['Low uncertainty avoidance', 'High power distance', 'Long-term orientation', 'Individualism'],
          right: 1,
          why: 'Reluctance to challenge a boss fits high power distance. But it is only a guess to test. It might also be one boss, one habit or a fear of being embarrassed.',
        },
      },
      {
        lab: {
          title: 'Describe, interpret, evaluate',
          at: 0,
          intro: 'Come to the demonstration table. Odette has a card from a real kind of meeting. We will pull apart what happened from what we think it meant.',
          steps: [
            {
              do: 'Read the card',
              see: 'Odette asks a supplier’s manager whether the shipment can leave Friday. He pauses and says, “We will see.” The meeting moves on.',
            },
            {
              do: 'Pick the description',
              ask: 'Which of these is a pure description, just what happened?',
              replies: ['He said “We will see” about Friday', 'He is being evasive', 'He does not want to commit'],
              right: 0,
              why: 'A description is something a camera could record. The other two add a reading of his motives, which is interpretation.',
            },
            {
              do: 'Pick the evaluation',
              ask: 'Which one is an evaluation, a judgment of good or bad?',
              replies: ['He paused before answering', 'His answer was unprofessional', 'His answer may mean “Friday is hard”'],
              right: 1,
              why: '“Unprofessional” is a verdict. “May mean Friday is hard” is an interpretation, and a useful one, but it must be checked. The pause is plain description.',
            },
            {
              do: 'Choose the next move',
              ask: 'What is the best thing to do next?',
              replies: ['Ask: “What would you need to say yes to Friday?”', 'Assume he means yes and book the truck', 'Assume he is hiding something'],
              right: 0,
              why: 'A question tests your guess without judging him. It also gives him a way to answer honestly that does not force him to say a flat no.',
            },
          ],
          record: 'In your own words: why separate description from interpretation before you act?',
          after: 'Describe first, interpret second, judge last, and only after you have asked. Most conflicts skip straight to the judging.',
        },
      },
      { say: 'Now the part that matters most. Every one of these frameworks describes tendencies of groups, not the person in front of you.' },
      { say: 'Two people from the same country can differ more than two country averages do. Region, age, profession, company and personality all count.' },
      {
        say: 'There are more limits. Know them before you quote a framework to anyone.',
        board: {
          title: 'The limits of frameworks',
          lines: [
            'They describe averages, not individuals',
            'Hofstede’s first data came from one firm, long ago',
            'A country is not one culture: regions, groups, ages',
            'Cultures change; so do the people in them',
            '“Culture” can hide a plain process or personal problem',
          ],
        },
      },
      {
        check: {
          ask: 'A manager reads that a country scores high on collectivism and decides never to praise anyone there as an individual. What is wrong with that?',
          replies: [
            'Nothing; the score is a rule',
            'He treats an average as a fact about every person',
            'He should praise them more loudly',
            'Collectivism has no effect at work',
          ],
          right: 1,
          why: 'A score is a tendency of a group. Many people in a collectivist setting also like personal recognition. Ask, or watch how this person reacts.',
        },
      },
      { say: 'The difference to keep: a stereotype is a fixed belief applied to everyone. A generalization is a starting guess you check against the real person.' },
      {
        code: {
          title: 'Turn a stereotype into a hypothesis',
          kind: 'write',
          prompt: 'A manager says: “People from that office are always late to meetings.” In 3 to 5 sentences, rewrite it as a hypothesis: say it as a tendency, name another possible cause, and say how you would check.',
          starter: 'People from that office are always late to meetings.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Drops “always” and “all”', lacks: '\\b(always|never|all of them|all people|every one)\\b', flags: 'i' },
            { name: 'Uses softer language (may, might, some, tend, often)', uses: '\\b(may|might|some|tend|tends|often|could|perhaps)\\b', flags: 'i' },
            { name: 'Names another possible cause (time zone, schedule, tools, traffic)', uses: '\\b(time zone|schedule|calendar|tool|link|traffic|meeting time|another meeting|technical|connection)\\b', flags: 'i' },
            { name: 'Says how to check (ask, observe, talk, find out)', uses: '\\b(ask|asking|observe|talk|find out|check|learn|listen|compare)\\b', flags: 'i' },
          ],
          hints: [
            'Replace “always” with “some” or “may often.” Then ask: what else could explain the lateness?',
            'End with an action: “I will ask two of them what makes the start time hard.”',
          ],
          solution: 'Some people from that office may often arrive late to meetings. The cause might be the time zone, or a clash with another meeting, rather than anything about culture. I will check the dates when it happens and ask two of them what makes the start time hard. Then I can decide what to change.',
          review: 'Looks for softened language instead of always or all, at least one other possible cause that is not about the group’s culture, and a concrete way to check, such as asking the people or comparing the data.',
          after: 'That is the move: turn a verdict into a question, then go and answer it.',
        },
      },
      {
        explain: {
          ask: 'A colleague says, “Frameworks are just stereotypes.” What would you say, fairly?',
          look: ['tendency', 'average', 'hypothesis', 'test', 'individual', 'check'],
          model: 'There is some truth. Used as a rule about a person, a framework is a stereotype. Used as a starting hypothesis about a group, to be tested on the individual, it can help you ask better questions.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Culture is shared, learned values and habits. Most of it sits below the surface. Hofstede, Hall and Meyer give names to the main differences.',
      'Describe what you saw, then interpret, and judge last. Test a guess by asking, rather than acting on it.',
      'Frameworks describe group averages, not individuals. A hypothesis is a guess to test; a stereotype is applied to everyone.',
    ],
    words: [
      { term: 'culture', means: 'the values, beliefs and habits a group shares and teaches' },
      { term: 'power distance', means: 'how much people accept that power is unequal' },
      { term: 'individualism', means: 'putting personal goals and choices ahead of the group’s' },
      { term: 'collectivism', means: 'putting the group’s goals and loyalty first' },
      { term: 'high-context', means: 'communication where much of the meaning is in the setting and relationship' },
      { term: 'low-context', means: 'communication where the meaning is mostly in the words' },
      { term: 'stereotype', means: 'a fixed belief about a group, applied to every member' },
      { term: 'hypothesis', means: 'a guess you test against the evidence' },
    ],
    homework: {
      deed: 'Describe, interpret and evaluate one real misunderstanding',
      how: 'Recall one time you misread someone from a different background, or were misread. Write three short lists: what happened (description only), what you thought it meant (interpretation), and what you judged. Then write one question you could have asked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ib303-2',
    title: 'Communicating across languages',
    minutes: 13,
    goals: [
      'Rewrite a message in plain English for a global reader',
      'Check understanding without asking “Do you understand?”',
      'Work well with an interpreter and use machine translation wisely',
    ],
    steps: [
      {
        say: 'Last time we looked at culture. Now the part you can fix tomorrow morning: the words you write and say.',
        board: {
          title: 'IB 303 · Lesson 2: Communicating Across Languages',
          lines: [
            'Plain English for readers around the world',
            'Dates, numbers and units',
            'Checking understanding',
            'Interpreters and machine translation',
          ],
        },
      },
      { say: 'Odette sends this: “Let’s touch base about the ballpark figure; it’s a slam dunk.” How much of that does a reader who learned English in school get?' },
      { say: 'Most global business runs in English, often between two people who both speak it as a second language. They are skilled, but idioms slow them down.' },
      {
        say: 'Write for the reader. These rules take no extra talent, only care.',
        board: {
          title: 'Plain English for a global reader',
          lines: [
            'Short sentences; one idea each',
            'Common words; no idioms or slang',
            'No sports or war metaphors (“slam dunk,” “a battle”)',
            'Spell out acronyms the first time',
            'Say what you want, and by when',
          ],
        },
      },
      {
        lab: {
          title: 'Odette’s email, line by line',
          at: 1,
          intro: 'Come to the interview table. Odette wants to send an email to a supplier abroad. Help her fix it before she presses send.',
          steps: [
            {
              do: 'Read the first line',
              ask: '“Let’s touch base about the ballpark figure.” Best plain rewrite?',
              replies: ['“Let us talk about the rough number.”', '“Let’s sync up on the ballpark.”', '“Please advise re: the figure.”'],
              right: 0,
              why: 'It uses common words and says exactly what she wants. “Sync up” and “ballpark” are still idioms, and “re:” is clipped and cold.',
            },
            {
              do: 'Read the second line',
              ask: '“We’ll table this until Monday.” Why is it risky?',
              replies: [
                'In U.S. English it means postpone; in British English it means bring up for discussion',
                'It is a spelling mistake',
                'It means the same everywhere',
              ],
              right: 0,
              why: 'The same words can mean opposite things on two sides of the Atlantic. “Let us postpone this until Monday” leaves no doubt.',
            },
            {
              do: 'Read the date',
              see: 'She wrote “Deadline: 04/05/26.” Read the U.S. way it is April 5; read the way most of the world reads it, it is May 4.',
            },
            {
              do: 'Pick the clearest date',
              ask: 'Which version cannot be misread?',
              replies: ['04/05/26', '5 April 2026', '05-04-26'],
              right: 1,
              why: 'Writing the month as a word removes the guess. The year-first form, 2026-04-05, is also unambiguous and is the international standard.',
            },
            {
              do: 'Read the closing line',
              ask: '“Please reply ASAP.” Which is clearest?',
              replies: ['“Please reply when you can.”', '“Please reply by 5 PM Berlin time on Friday.”', '“Reply soon.”'],
              right: 1,
              why: 'A real deadline with a time and zone has one meaning. “ASAP” and “soon” mean different things to different people, and different time zones.',
            },
          ],
          record: 'In your own words: why is a time zone part of a deadline?',
          after: 'Better. Not shorter, not “dumbed down,” just clearer. Smart readers appreciate it.',
        },
      },
      {
        say: 'Numbers and units need the same care.',
        board: {
          title: 'Dates, times, numbers, units',
          lines: [
            'Dates: 5 April 2026, or 2026-04-05',
            'Times: 3:00 PM Eastern Standard Time (UTC−5), or 15:00',
            'Units: give both when needed: 5 miles (8 km)',
            'Money: name the currency: 50 US dollars, not “$50”',
            'Numbers: 1,000.50 reads as 1.000,50 in much of Europe',
          ],
        },
      },
      { say: 'Speaking is the same. Slow down, not louder. Finish your sentences. Use plain verbs. And pause, so the listener can catch up.' },
      { say: 'Here is a trap. If you ask “Do you understand?” you will often hear “yes,” which can mean “I heard you,” or “I do not want to embarrass either of us.”' },
      {
        check: {
          ask: 'You explain a plan to a colleague who is still learning English. Which is the best way to check she understood?',
          replies: [
            '“Do you understand?”',
            '“Any questions?”',
            '“So we are sure we agree, could you tell me the plan in your own words?”',
            '“Did I speak too fast?”',
          ],
          right: 2,
          why: 'Asking her to restate puts the burden on you, not her, and you hear what she actually took away. Yes-or-no questions invite a polite yes.',
        },
      },
      { say: 'Many people read a second language better than they hear it. So send the agenda before a call, and a written summary after: decisions, owners, dates.' },
      {
        say: 'A simple pattern for every international meeting. Copy it into your own checklist.',
        board: {
          title: 'The meeting pattern',
          lines: [
            'Before: send the agenda and any slides',
            'During: slow, short sentences; recap at the end',
            'After: written summary — decisions, owners, dates',
            'Invite replies in writing, so no one has to speak up',
          ],
        },
      },
      { say: 'You may need an interpreter, for speech, or a translator, for writing. Interpreting may be consecutive, in turns, or simultaneous, by headset.' },
      {
        say: 'Working with an interpreter has a few simple habits.',
        board: {
          title: 'Working with an interpreter',
          lines: [
            'Brief them first: topic, names, key terms',
            'Speak in short pieces; stop for them to speak',
            'Look at the person, not the interpreter',
            'Say “I,” and avoid jokes and idioms',
            'Allow extra time: everything takes about twice as long',
          ],
        },
      },
      {
        check: {
          ask: 'During a consecutive interpretation, your partner asks you a question. Where should you look and speak?',
          replies: ['At the interpreter', 'At your partner', 'At your notes', 'At the ceiling, to concentrate'],
          right: 1,
          why: 'You are talking to your partner; the interpreter is a bridge. Eye contact with your partner keeps the relationship direct.',
        },
      },
      { say: 'Machine translation is fine for the gist and a first draft. It struggles with idioms, tone and technical terms. For contracts, use a professional.' },
      { say: 'A good test is back-translation: have a second tool or person translate it back into your language and see if it still says what you meant.' },
      {
        code: {
          title: 'Rewrite for a global reader',
          kind: 'write',
          prompt: 'Rewrite the email below in plain English for a reader abroad. Keep 3 to 6 sentences. Drop the idioms, use an unambiguous date with a month name, and give a time with its time zone.',
          starter: 'Hi team, let’s touch base ASAP on the sales numbers. We’re swamped, so please hit the ground running and give me a ballpark by EOD. It’ll be a piece of cake!',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Drops the idioms', lacks: '\\b(touch base|asap|swamped|hit the ground|ballpark|eod|piece of cake|slam dunk)\\b', flags: 'i' },
            { name: 'Has a date with a month name and a day', uses: '\\b(\\d{1,2}(st|nd|rd|th)?\\s+(of\\s+)?(January|February|March|April|May|June|July|August|September|October|November|December)|(January|February|March|April|May|June|July|August|September|October|November|December)\\s+\\d{1,2}(st|nd|rd|th)?)\\b', flags: 'i' },
            { name: 'Has a time of day', uses: '\\b\\d{1,2}(:\\d\\d)?\\s*(AM|PM)\\b|\\b\\d{1,2}:\\d\\d\\b', flags: 'i' },
            { name: 'Names a time zone', uses: '\\b(UTC|GMT|EST|EDT|CST|CDT|PST|PDT|CET|CEST|IST|Eastern|Central|Pacific|Berlin|London|Tokyo|Mumbai|Manila|New York|time zone)\\b', flags: 'i' },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Replace “touch base” with “talk,” “ballpark” with “rough number,” and “EOD” with a real time.',
            'Try: “Please send me your rough estimate by 5:00 PM Berlin time on 12 June.”',
          ],
          solution: 'Hello team. I would like to talk about the sales numbers this week. We have a lot of work, so please start right away. Please send me a rough estimate by 5:00 PM Berlin time on 12 June. Thank you for your help.',
          review: 'Looks for short plain sentences, no idioms or abbreviations like ASAP and EOD, a date with the month written as a word, and a time with a time zone. A friendly tone is welcome.',
          after: 'Look at what you did: the same request, with nothing left to guess. That is a message that travels.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you often say that would confuse a non-native speaker. Then rewrite it plainly.',
          example: 'Often said: “Let’s circle back.” Plain: “Let us talk about this again on Thursday.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write for the reader: short sentences, common words, no idioms or sports metaphors, acronyms spelled out, a real deadline with a time zone.',
      'Write dates with the month as a word, give units and the currency, and check understanding by asking the person to restate, not “Do you understand?”',
      'With an interpreter, brief them, speak in short pieces and face your partner. Use machine translation for gist, a professional for contracts.',
    ],
    words: [
      { term: 'idiom', means: 'a phrase whose meaning is not its words, such as “ballpark figure”' },
      { term: 'plain English', means: 'clear writing with short sentences and common words' },
      { term: 'ISO date', means: 'the international date order, year-month-day: 2026-04-05' },
      { term: 'interpreter', means: 'a person who turns speech from one language into another' },
      { term: 'translator', means: 'a person who turns writing from one language into another' },
      { term: 'consecutive interpreting', means: 'the interpreter speaks after the speaker pauses' },
      { term: 'back-translation', means: 'translating a text back to check it still says what you meant' },
    ],
    homework: {
      deed: 'Rewrite one real message in plain English',
      how: 'Take a real email or text you wrote this week (not one with private details). Mark every idiom, abbreviation and unclear date. Rewrite it for a reader abroad. Run both versions through a translation tool into another language and back, and compare.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ib303-3',
    title: 'Negotiating abroad',
    minutes: 14,
    goals: [
      'Prepare with a BATNA and the zone of possible agreement',
      'List what to find out before negotiating with a team abroad',
      'Explain why bribery rules apply and how to handle gifts',
    ],
    steps: [
      {
        say: 'A four-hour first meeting ends with no signature. The visiting team thinks it failed. The hosts think it went very well. Who is right?',
        board: {
          title: 'IB 303 · Lesson 3: Negotiating Abroad',
          lines: [
            'The core: interests, BATNA, the zone',
            'What changes from place to place',
            'Preparing, and who sits at the table',
            'Gifts, bribes and the law',
          ],
        },
      },
      { say: 'Possibly both. One side saw the meeting as the start of a relationship. The other saw it as the deal. That mismatch is behind many failed talks.' },
      { say: 'The core of negotiation is the same everywhere: interests, options and a line where you walk away. What changes is the style and the pace.' },
      {
        say: 'Learn these four terms. Then everything else follows.',
        board: {
          title: 'The core of any negotiation',
          lines: [
            'Interests: why each side wants what it wants',
            'BATNA: your best alternative to a negotiated deal',
            'Reservation point: the worst deal you would accept',
            'ZOPA: the zone where both sides could say yes',
          ],
        },
      },
      { say: 'BATNA is Fisher and Ury’s term, from Getting to Yes. Your power to say no comes from it. So before you talk, make it as strong as you can.' },
      {
        check: {
          ask: 'You need a part from a foreign supplier, and your only other source is expensive and slow. What should you do before the talks?',
          replies: [
            'Nothing; talk first',
            'Improve your alternative: get quotes from other suppliers',
            'Hide that your alternative is weak',
            'Open with your final price',
          ],
          right: 1,
          why: 'A better BATNA strengthens your hand in the talks. Do it before you sit down, not during. And do not bluff about it; it can be tested.',
        },
      },
      { say: 'The zone of possible agreement is where a deal can happen. If you would pay up to $120 and the seller would take $100, the zone is $100 to $120.' },
      {
        solve: {
          title: 'Find the middle of the zone',
          prompt: 'Your best alternative is to buy at home for $118 a unit, all costs in. You estimate the foreign supplier cannot go below $104. What price is exactly in the middle of the zone of possible agreement?',
          answer: 111,
          unit: 'dollars per unit',
          accept: ['$111'],
          hints: [
            'The zone runs from the seller’s floor to your ceiling.',
            'That is from $104 to $118.',
            'The middle is (104 + 118) ÷ 2.',
          ],
          solution: 'The zone runs from $104 (the supplier’s floor) to $118 (your best alternative). The midpoint is (104 + 118) ÷ 2 = $111. Any price from 104 to 118 beats walking away for both sides.',
          after: 'Remember, your estimate of their floor is a guess. Part of a negotiation is finding out how good it is.',
        },
      },
      { say: 'Where cultures differ is in sequence and style: relationship first, or terms first; who decides; how directly “no” is said; and what a contract means.' },
      { say: 'For some businesspeople a signed contract ends the talk. For others, it is the start of a relationship that will keep adjusting. Neither is wrong.' },
      {
        say: 'Before any trip, find out these five things. Ask your local partner, an advisor or a lawyer in that country.',
        board: {
          title: 'Prepare: five questions',
          lines: [
            '1. Who decides, and who will sit at the table?',
            '2. Is trust built before the deal, or through it?',
            '3. How is “no” said, and how is “yes” said?',
            '4. What does the contract mean to them?',
            '5. What is the schedule? Who sets the pace?',
          ],
        },
      },
      {
        check: {
          ask: 'After two days of dinners and tours, your CFO wants to leave because nobody has mentioned price. What is the best move?',
          replies: [
            'Leave and send a written offer',
            'Treat it as relationship building, and ask the hosts what comes next',
            'Raise price at dinner',
            'Insist on signing today',
          ],
          right: 1,
          why: 'It may be how they build the trust that comes before terms. Ask your host about their process, and show you are serious by staying and listening. Do not assume.',
        },
      },
      { say: 'Hierarchy matters too. If their delegation includes a managing director and finance chief, send people of matching seniority who can actually decide.' },
      { say: 'Learn names and how to say them. In several East Asian business settings, cards are given and received with both hands and read before being put away.' },
      {
        lab: {
          title: 'Odette’s plan for a first meeting',
          at: 1,
          intro: 'Come to the interview table. Odette is flying out to meet a possible partner. We will check her plan before she books the tickets.',
          steps: [
            {
              do: 'Read her agenda',
              ask: 'Her agenda says, “9:00 AM, sign the contract.” What is the risk?',
              replies: ['The other side may feel rushed if they expect to build trust first', 'Contracts are always signed first', 'There is no risk'],
              right: 0,
              why: 'It may be right in some places and a surprise in others. She should ask her local contact how first meetings usually go.',
            },
            {
              do: 'Read the team list',
              see: 'Odette’s team: two junior analysts and a sales rep. Their list: a managing director, a finance chief and two directors.',
            },
            {
              do: 'Fix the team',
              ask: 'What should she do about the mismatch?',
              replies: ['Add a senior person with authority to decide', 'Send the same team; titles do not matter', 'Ask them to cut their delegation'],
              right: 0,
              why: 'A senior group wants to talk to people who can commit. Without them, nothing can be settled, and the other side may feel the firm is not serious.',
            },
            {
              do: 'Read the gift note',
              ask: 'She plans a $2,000 watch for the official who will approve their permit. What should she do?',
              replies: ['Do not; it could be a bribe under the FCPA. Ask Legal', 'Give it if the official accepts', 'Give it after the permit is approved'],
              right: 0,
              why: 'Giving something of value to a foreign official to win or keep business is illegal. Timing it after approval does not clean it up. Check with Legal first.',
            },
          ],
          record: 'In your own words: which of Odette’s mistakes came from assuming, rather than asking?',
          after: 'She is better prepared now. Notice most of the fixes were questions asked early, not tricks at the table.',
        },
      },
      {
        say: 'The gift question is serious, because the law is. Here is what you must know.',
        board: {
          title: 'Bribery law',
          lines: [
            'U.S. Foreign Corrupt Practices Act (1977): illegal for U.S.',
            '   firms and people to give a foreign official anything',
            '   of value to win or keep business',
            'The UK Bribery Act (2010) also covers private-sector bribes',
            'Modest, open, lawful hospitality is fine. In doubt, ask Legal.',
          ],
        },
      },
      { say: 'The FCPA has a narrow exception for small “facilitating” payments. Many firms ban even those, and other countries’ laws do not allow them at all.' },
      { say: 'Last, put in the contract which country’s law governs and where disputes are settled. Arbitration is a common choice; IB 301 covers legal systems.' },
      {
        say: 'On concessions: opening offers that look high may be normal where bargaining is expected. Move slowly, and trade rather than give.',
        board: {
          title: 'Making concessions',
          lines: [
            'Leave room: do not open at your final number',
            'Trade, do not give: “If you… then I…”',
            'Make smaller moves as you near your limit',
            'Keep the relationship intact; avoid ultimatums',
          ],
        },
      },
      {
        explain: {
          ask: 'Why might the same first meeting feel like progress to one side and a waste of time to the other?',
          look: ['relationship', 'trust', 'deal', 'terms', 'expect', 'ask'],
          model: 'One side may see a first meeting as building the relationship and trust that come before terms. The other expects to get to the deal. Neither is wrong. Asking beforehand how things usually go avoids the surprise.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Know your interests, your BATNA and the zone of possible agreement. Strengthen your alternative before you talk.',
      'Find out who decides, how trust is built, how no is said and what a contract means. Match their seniority. Ask rather than assume.',
      'Never give a foreign official anything of value to win business: the FCPA forbids it. Keep hospitality modest and open, and ask Legal.',
    ],
    words: [
      { term: 'BATNA', means: 'best alternative to a negotiated agreement: what you do if there is no deal' },
      { term: 'reservation point', means: 'the worst deal you would accept' },
      { term: 'ZOPA', means: 'zone of possible agreement: where both sides could say yes' },
      { term: 'interest', means: 'the real need behind what someone asks for' },
      { term: 'FCPA', means: 'the U.S. Foreign Corrupt Practices Act, which bans bribing foreign officials' },
      { term: 'concession', means: 'something you give up to move a negotiation along' },
      { term: 'governing law', means: 'the country’s law a contract says will decide disputes' },
    ],
    homework: {
      deed: 'Write a one-page negotiation plan for a deal abroad',
      how: 'Pick a made-up deal, such as buying 1,000 items from a supplier in another country. Write: your interests, your BATNA, a guess at their floor and the zone, five questions you would ask a local advisor, and one gift or hospitality rule you would follow.',
      link: 'https://www.justice.gov/criminal/criminal-fraud/foreign-corrupt-practices-act',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ib303-4',
    title: 'Leading global and remote teams',
    minutes: 14,
    goals: [
      'Convert times between zones and find a fair meeting time',
      'Choose live or written communication for the task',
      'Draft a working agreement for a team spread across the world',
    ],
    steps: [
      {
        say: 'Odette runs a project with people in New York, Berlin and Manila. There is no hour when all three are at their best. Welcome to leading global teams.',
        board: {
          title: 'IB 303 · Lesson 4: Global and Remote Teams',
          lines: [
            'Time zones and fair meeting times',
            'Live vs. written communication',
            'Trust at a distance',
            'The team working agreement',
          ],
        },
      },
      { say: 'Remote and global teams face three gaps: distance, which is time zones; culture; and trust that cannot be built over coffee in the hallway.' },
      { say: 'Start with time. Pick UTC as the common reference. Each place has an offset: local time equals UTC plus its offset.' },
      {
        say: 'Here are offsets in January. Write them down; you will use them in a minute.',
        board: {
          title: 'Offsets in January',
          lines: [
            'New York UTC−5 · London UTC+0 · Berlin UTC+1',
            'Mumbai UTC+5:30 · Manila UTC+8 · Tokyo UTC+9',
            'Local time = UTC + offset',
            'Daylight saving shifts these on different dates',
          ],
        },
      },
      { say: 'Mind daylight saving. The U.S. changes clocks on the second Sunday in March; Europe on the last Sunday. For a few weeks the gap is an hour different.' },
      {
        lab: {
          title: 'The three clocks',
          at: 0,
          intro: 'Come to the demonstration table. Odette has set up three clocks: New York, Berlin and Manila. It is January. Let us find a time.',
          steps: [
            {
              do: 'Set New York to 9:00 AM',
              see: '9:00 AM in New York is 14:00 UTC. Berlin reads 3:00 PM and Manila 10:00 PM. Mumbai, if she added it, would read 7:30 PM.',
            },
            {
              do: 'Set Manila to 9:00 AM',
              ask: 'It is 9:00 AM in Manila. What time is it in New York?',
              replies: ['8:00 PM the evening before', '9:00 PM the same evening', '4:00 AM the same day'],
              right: 0,
              why: 'Manila is UTC+8, so 9:00 AM there is 01:00 UTC. New York is UTC−5: 01:00 − 5 hours = 8:00 PM the day before.',
            },
            {
              do: 'Look for a shared hour',
              ask: 'Is there any hour inside 9-to-5 for all three cities?',
              replies: [
                'No. Someone has to stretch, so rotate who',
                'Yes, 8:00 AM New York',
                'Yes, if Manila always takes late calls',
              ],
              right: 0,
              why: 'New York 9–5 is 14:00–22:00 UTC. Berlin is 08:00–16:00. Manila is 01:00–09:00. All three never meet. Whoever takes the odd hour is giving something.',
            },
            {
              do: 'Read the new rule',
              see: 'Odette posts it: “Our one all-hands call moves around each month. Everyone takes the early or late hour in turn. Every call is recorded, with notes.”',
            },
          ],
          record: 'In your own words: why rotate the awkward meeting time instead of fixing it for one person?',
          after: 'Nothing is more corrosive than one office always paying the cost. Sharing the pain is how you show respect.',
        },
      },
      {
        solve: {
          title: 'Find the overlap',
          prompt: 'In January, New York is UTC−5 and Berlin is UTC+1. Both offices work 9:00 AM to 5:00 PM local time. How many hours of the workday do they share?',
          answer: 2,
          unit: 'hours',
          hints: [
            'Convert both workdays to UTC.',
            'New York: 14:00 to 22:00 UTC. Berlin: 08:00 to 16:00 UTC.',
            'They overlap from 14:00 to 16:00 UTC.',
          ],
          solution: 'New York 9–5 is 14:00–22:00 UTC. Berlin 9–5 is 08:00–16:00 UTC. The overlap is 14:00–16:00 UTC, which is 2 hours (9–11 AM in New York, 3–5 PM in Berlin).',
          after: 'Two hours is precious. Spend it on what needs a live conversation, and do the rest in writing.',
        },
      },
      {
        solve: {
          title: 'Convert a call time',
          prompt: 'A call is set for 9:00 AM in New York in January (UTC−5). Mumbai is UTC+5:30. What time is it in Mumbai when the call starts? Answer like 7:30 PM.',
          answer: '7:30 PM',
          accept: ['7:30pm', '7:30 p.m.', '19:30', '1930', '7.30 PM', '7:30 in the evening'],
          hints: [
            'Convert 9:00 AM New York to UTC first.',
            '9:00 + 5 hours = 14:00 UTC.',
            '14:00 + 5:30 = 19:30, or 7:30 PM.',
          ],
          solution: 'New York is UTC−5, so 9:00 AM there is 14:00 UTC. Mumbai is UTC+5:30, so add 5 hours 30 minutes: 14:00 + 5:30 = 19:30, which is 7:30 PM.',
          after: 'Good. Half-hour zones catch people out. Use a world clock tool and check the date: it can change the day.',
        },
      },
      { say: 'Now the work itself. Choose a medium to fit the task. Live is for talk, written is for records.' },
      {
        say: 'A simple rule for a team that spans the world.',
        board: {
          title: 'Live vs. written',
          lines: [
            'Live (call, video): conflict, brainstorming, bad news,',
            '   getting to know each other',
            'Written (doc, chat, email): status, decisions, how-tos,',
            '   anything someone must find later',
            'If it is not written down, half the team never heard it',
          ],
        },
      },
      {
        check: {
          ask: 'Which task is best done in writing, so people in every time zone can take part?',
          replies: [
            'Telling a colleague her role is being cut',
            'A brainstorm on a new product idea',
            'Choosing between two vendors, with a shared comparison and comments',
            'Resolving a tense disagreement',
          ],
          right: 2,
          why: 'A shared document lets each person read, think and comment in their own hours. Bad news and a tense disagreement are best live, with care.',
        },
      },
      { say: 'Trust is the hard part. You cannot see people working. So lead on results: clear goals, regular one-to-one check-ins, and work made visible.' },
      { say: 'Watch for proximity bias, the habit of favoring those you see. People in the office can end up with the best projects without anyone meaning it.' },
      { say: 'The best tool is a team working agreement: one page the team writes together. Writing it surfaces differences before they cause friction.' },
      {
        say: 'What goes in it? The practical things that people from different backgrounds would otherwise guess at.',
        board: {
          title: 'A team working agreement',
          lines: [
            'Core overlap hours, in UTC and in each local time',
            'How fast to reply, by channel',
            'Where decisions are recorded',
            'Who takes the awkward meeting time, and when',
            'Holidays and weekends, in one shared calendar',
          ],
        },
      },
      { say: 'Holidays differ: Lunar New Year, Diwali, Eid, Thanksgiving. In some countries the weekend is Friday and Saturday. Use one shared calendar.' },
      {
        check: {
          ask: 'Your team in New York and Manila always holds calls at 9 PM Manila time, which is morning in New York. Manila staff are tired. What is the best fix?',
          replies: [
            'Nothing; they signed up for it',
            'Rotate the call time and record each one',
            'Move all calls to New York’s late afternoon',
            'Stop meeting',
          ],
          right: 1,
          why: 'Rotation spreads the cost, and a recording lets those who miss it catch up. A fixed inconvenience for one office eventually costs you your best people there.',
        },
      },
      {
        code: {
          title: 'Draft three team norms',
          kind: 'write',
          prompt: 'Your team has people in New York, Berlin and Manila. In 3 to 5 sentences, write three working norms: one on time zones and meeting times, one on written records, and one that shares the burden fairly.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Mentions time zones or meeting times', uses: '\\b(time zones?|UTC|local time|meeting times?|overlap|core hours)\\b', flags: 'i' },
            { name: 'Mentions written records (notes, written, document, summary, recorded)', uses: '\\b(notes|written|document|summary|recorded|recording|wiki|record)\\b', flags: 'i' },
            { name: 'Shares the burden (rotate, alternate, take turns, share)', uses: '\\b(rotate|rotates|rotating|rotation|alternate|alternates|alternating|take turns|taking turns|in turn|by turns|burden|equally|fairly)\\b', flags: 'i' },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Norm 1: “We will hold calls in our two-hour overlap, shown in UTC and local times.”',
            'Norm 2: “Every decision goes in a shared document.” Norm 3: “The odd-hour call rotates each month.”',
          ],
          solution: 'We will hold team calls in our shared overlap hours and list each meeting in UTC and in everyone’s local time. Every decision and action item will be written in a shared document within a day, so people who missed the call can catch up. When a meeting must be at an awkward hour, we will rotate it each month so the burden is shared.',
          review: 'Looks for a norm on meeting times across time zones, a norm that decisions are written down, and a norm that rotates the awkward hour. Specific is better than general: “within a day,” “each month.”',
          after: 'You have just written the first page of a team’s culture. Put it in front of the team and let them change it.',
        },
      },
      {
        note: {
          prompt: 'Write one thing a leader could do this week to make a remote teammate feel included in a team that meets live.',
          example: 'Send the agenda a day early and ask for comments in writing before the call.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Local time = UTC + offset. Check daylight saving dates. When no hour fits everyone, rotate who takes the awkward one and record every call.',
      'Use live talk for conflict, ideas and bad news, and writing for decisions and records. Lead on results, and watch for proximity bias.',
      'A team working agreement sets overlap hours, reply times, where decisions live, how the burden rotates, and a shared holiday calendar.',
    ],
    words: [
      { term: 'UTC', means: 'Coordinated Universal Time, the common reference for time zones' },
      { term: 'offset', means: 'how far a time zone is ahead of or behind UTC' },
      { term: 'overlap hours', means: 'the hours when everyone’s working day shares the same moments' },
      { term: 'asynchronous', means: 'communication where people reply in their own time, not live' },
      { term: 'synchronous', means: 'communication that happens live, at the same moment' },
      { term: 'proximity bias', means: 'favoring the people you see in person over remote ones' },
      { term: 'working agreement', means: 'a short page of norms a team writes for itself' },
    ],
    homework: {
      deed: 'Plan a fair meeting time for three real cities',
      how: 'Pick three cities on different continents. With a world clock site, find the overlap in 9-to-5 hours (there may be none). Propose a rotating schedule that shares the early and late hours. Write the schedule in UTC and in each local time.',
      link: 'https://www.timeanddate.com/worldclock/meeting.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A supplier’s manager says, “We will see,” when asked if a shipment can leave Friday. Which response best fits what this class taught?',
    replies: [
      'Assume it is a yes',
      'Assume he is being dishonest',
      'Ask what he would need in order to say yes to Friday',
      'Drop the question',
    ],
    right: 2,
    why: 'The words could mean several things. A gentle question tests your guess without judging him, and lets him answer honestly.',
  },
  {
    ask: 'In which statement does a person use a framework correctly?',
    replies: [
      '“That country scores high on collectivism, so everyone there will behave this way.”',
      '“That score is a tendency. I will watch and ask what this colleague prefers.”',
      '“Frameworks are useless, so I ignore them.”',
      '“Their culture explains every problem we have.”',
    ],
    right: 1,
    why: 'A framework is a hypothesis about a group. Test it on the individual. The others treat an average as a rule, or reject a useful starting point.',
  },
  {
    ask: 'In a high-context style of communicating, where is much of the meaning?',
    replies: [
      'In the setting, tone and relationship, not just the words',
      'Only in the written words',
      'In the loudness of the speaker',
      'In the length of the message',
    ],
    right: 0,
    why: 'High-context communication leaves much unsaid and relies on shared understanding. Low-context communication puts the meaning in the words.',
  },
  {
    ask: 'Which date cannot be read two ways?',
    replies: ['06/07/26', '07-06-26', '6/7/2026', '6 July 2026'],
    right: 3,
    why: 'With the month as a word there is nothing to guess. A numeric date reads as June 7 in the U.S. and as July 6 in much of the world.',
  },
  {
    ask: 'You want to know that a colleague who is still learning English understood your plan. What do you ask?',
    replies: [
      '“Do you understand?”',
      '“Is it clear?”',
      '“Could you tell me the plan in your own words?”',
      '“Any problems?”',
    ],
    right: 2,
    why: 'Asking for a restatement shows what she actually took away. Yes-or-no questions often get a polite yes that hides confusion.',
  },
  {
    ask: 'Which choice is the wisest use of machine translation?',
    replies: [
      'Translating a safety notice and posting it with no check',
      'Translating a contract and signing it',
      'Replacing the interpreter at a board meeting',
      'Getting the gist of a supplier’s email, then confirming key points',
    ],
    right: 3,
    why: 'Machine translation is good for the gist and for drafts. For contracts and safety text, or for high-stakes talks, use qualified people.',
  },
  {
    ask: 'You would pay up to $90 a unit. A supplier’s lowest price is $70. Where does a deal become possible?',
    replies: ['Anywhere from $70 to $90', 'Only at exactly $80', 'Anywhere above $90', 'Only below $70'],
    right: 0,
    why: 'The zone of possible agreement runs from the seller’s floor to your ceiling: $70 to $90. Within it, both sides are better off than walking away.',
  },
  {
    ask: 'To strengthen your position before negotiating, what is the first step?',
    replies: [
      'Open with an extreme demand',
      'Hide your interests',
      'Improve your BATNA, such as getting quotes from other suppliers',
      'Wait for the other side to speak first',
    ],
    right: 2,
    why: 'Your BATNA is the source of your power to say no. Strengthen it before the talks, and do not bluff about it.',
  },
  {
    ask: 'A U.S. manager wants to give a valuable gift to a foreign official who will approve a permit. What is the best response?',
    replies: [
      'Give the gift after the approval, to be safe',
      'Do not give it; ask Legal, because the FCPA may forbid it',
      'Give it if the official accepts',
      'Give a cash equivalent instead',
    ],
    right: 1,
    why: 'Giving anything of value to a foreign official to win or keep business is illegal under the FCPA. Timing or disguising it does not help.',
  },
  {
    ask: 'In January, New York is UTC−5 and Berlin is UTC+1. A call is at 10:00 AM in New York. What time is it in Berlin?',
    replies: ['4:00 PM', '4:00 AM', '11:00 AM', '3:00 PM'],
    right: 0,
    why: 'Berlin is six hours ahead of New York in January. 10:00 AM + 6 hours = 4:00 PM.',
  },
];
