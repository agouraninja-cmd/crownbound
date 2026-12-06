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

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ib303-5',
    title: 'Reading a cross-cultural situation',
    minutes: 13,
    goals: [
      'Work a real-looking team conflict through describe, interpret, evaluate',
      'List the non-cultural causes before blaming culture',
      'Write a short, fair diagnosis with a question to test it',
    ],
    steps: [
      {
        say: 'Welcome to unit 2: practice. In unit 1 you learned the tools. Now we use them on messier cases until you are sure of them.',
        board: {
          title: 'IB 303 · Lesson 5: Reading a Situation',
          lines: [
            'A worked case, then one for you',
            'Culture, or something else?',
            'Five causes to check first',
            'A fair diagnosis in writing',
          ],
        },
      },
      { say: 'Here is the case. A design team in Toronto and a build team in Seoul share a project. Toronto says Seoul “never pushes back” and then misses dates.' },
      { say: 'Seoul says Toronto “changes the plan in every call” and never writes it down. Both sides have started to complain about the other in private.' },
      { say: 'The tempting move is to reach for Hofstede: high power distance in one office, low in the other. Case closed. Please do not close it yet.' },
      {
        say: 'Before you blame culture, check five ordinary causes. They explain more conflicts than culture does.',
        board: {
          title: 'Check these before “culture”',
          lines: [
            'Process: who decides, and is it written down?',
            'Tools: is the plan in one place everyone can see?',
            'Time: do calls fall at 11 PM for one side?',
            'Language: is the meeting in someone’s second language?',
            'People and pressure: one boss, one deadline, one habit',
          ],
        },
      },
      { say: 'Look at the case again. Changes are made live, in English, late in Seoul’s evening, and never written down. That alone would make anyone miss dates.' },
      {
        check: {
          ask: 'In the case, which fix should come first?',
          replies: [
            'A workshop on Korean culture for the Toronto team',
            'A written change log and a summary after every call',
            'Telling Seoul to speak up more',
            'Moving the project to one office',
          ],
          right: 1,
          why: 'The process gap is plain and cheap to fix. Culture may still play a part, but you cannot see it until the ordinary causes are out of the way.',
        },
      },
      { say: 'Now culture, as a hypothesis. Meyer would ask: how does each side disagree? Some argue openly; others raise doubts privately, before a meeting.' },
      { say: 'If Seoul raises doubts one to one, a live call is the worst place to hear them. A day to reply in writing might bring the push-back Toronto wants.' },
      {
        say: 'So the diagnosis has three parts, and it names a test.',
        board: {
          title: 'A fair diagnosis',
          lines: [
            'What happened: facts both sides would agree to',
            'Ordinary causes found: process, tools, time',
            'A cultural hypothesis, said as “may”',
            'The test: what we will try, and how we will know',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the clues',
          at: 0,
          intro: 'Come to the demonstration table. Odette has written each clue from the case on a card. Let us sort them into piles.',
          steps: [
            {
              do: 'Turn over the first card',
              ask: '“Calls start at 9 PM Seoul time.” Which pile?',
              replies: ['Time and scheduling', 'Culture', 'Personality'],
              right: 0,
              why: 'It is a plain fact about the schedule. A team tired at 9 PM will say less, whatever its culture.',
            },
            {
              do: 'Turn over the second card',
              ask: '“Seoul’s lead emails questions the next morning.” What might it suggest?',
              replies: [
                'They prefer to raise doubts in writing, after thinking',
                'They are not interested',
                'They are hiding problems',
              ],
              right: 0,
              why: 'It may show a preference for considered, written disagreement. It is a hypothesis: ask the lead whether that is so.',
            },
            {
              do: 'Turn over the last card',
              see: 'Odette reads: “No one has written down who can approve a change.” She puts it on top of the process pile, the tallest one.',
            },
          ],
          record: 'In your own words: which pile was tallest, and what does that tell you?',
          after: 'Most piles look like this. Fix the process, and then see what is left for culture to explain.',
        },
      },
      { say: 'Now your turn, a second case. A sales rep in Mexico City misses a forecast deadline. Her manager in Chicago calls her “unreliable” in a team email.' },
      { say: 'Before you write, ask the same questions. When does her data arrive? Was the date explained? Is the forecast template in her first language?' },
      {
        say: 'Then the hypothesis. Meyer’s scheduling scale is one place to look.',
        board: {
          title: 'Meyer’s scheduling scale',
          lines: [
            'Linear time: a deadline is fixed; one thing at a time',
            'Flexible time: plans adapt as things change',
            'Neither is lazy, neither is rigid',
            'Say which kind of date this is, and why',
          ],
        },
      },
      {
        code: {
          title: 'Write a fair diagnosis',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, diagnose the Mexico City case for the Chicago manager. Say what happened plainly, name one ordinary cause to check, give one cultural hypothesis with “may” or “might”, and say how you would test it.',
          starter: 'She is unreliable because of her culture.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'No verdict words (unreliable, lazy, rude)', lacks: '\\b(unreliable|lazy|rude|careless|incompetent)\\b', flags: 'i' },
            { name: 'Names an ordinary cause (deadline, process, tool, data, workload, time zone)', uses: '\\b(deadline|process|tool|system|data|workload|time zone|calendar|template|instructions?)\\b', flags: 'i' },
            { name: 'A hypothesis said softly (may, might)', uses: '\\b(may|might|perhaps|possibly)\\b', flags: 'i' },
            { name: 'Says how to test it (ask, talk, check, try)', uses: '\\b(ask|talk|check|try|test|find out|compare)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a fact: “The forecast due Friday arrived on Tuesday.” No adjectives about her.',
            'Then: “The data she needs may arrive late from the system. She might also see the date as a target, not a hard deadline. I will ask her…”',
          ],
          solution: 'The forecast due on Friday arrived the next Tuesday. First I will check whether the sales data she needs reaches her in time, because the system sends it on Thursday night. There may also be a different sense of how firm the deadline was, since it was set by email with no reason given. I will ask her what made Friday hard and what she would need to meet it. Then we can agree on a date and say why it matters.',
          review: 'Looks for plain facts with no labels about the person, an ordinary cause such as data, tools or workload checked first, a cultural idea offered only as a possibility, and a concrete test, such as a question to ask her.',
          after: 'That is a diagnosis a colleague can read without feeling accused, and a manager can act on.',
        },
      },
      {
        check: {
          ask: 'Why should the manager not call her “unreliable” in a team email?',
          replies: [
            'It is a public judgment before the facts are known',
            'Email is too slow',
            'Only HR may send such emails',
            'It is a description, not a judgment',
          ],
          right: 0,
          why: 'It skips straight to evaluation, in front of others. In many settings public criticism also costs a person face, which can damage trust for months.',
        },
      },
      { say: 'One last habit. Share your diagnosis with both sides before you act on it. If either says “that is not what happened,” you have learned something.' },
      {
        explain: {
          ask: 'Explain why you check process, tools and time before you blame culture.',
          look: ['ordinary', 'cheap', 'fix', 'process', 'hypothesis', 'blame'],
          model: 'Ordinary causes are common, visible and cheap to fix. Blaming culture first can be unfair and hides the real problem. Once they are fixed, what is left may be cultural, and you can test it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check five ordinary causes first: process, tools, time, language, and people under pressure.',
      'Offer a cultural explanation as a hypothesis, with “may,” and name how you will test it.',
      'A fair diagnosis states facts both sides accept, the causes found, and the next test.',
    ],
    words: [
      { term: 'diagnosis', means: 'a reasoned account of what is causing a problem' },
      { term: 'change log', means: 'a written list of every change to a plan, who made it and when' },
      { term: 'root cause', means: 'the underlying reason a problem keeps happening' },
      { term: 'losing face', means: 'losing respect or standing in front of others' },
    ],
    homework: {
      deed: 'Write a fair one-paragraph diagnosis of a real group problem',
      how: '1. Pick a real friction in a group you belong to: a class project, a team at work, a club. 2. Write the facts only, as a camera would. 3. Check the five ordinary causes and note which apply. 4. Write one cultural or style hypothesis with “may.” 5. Write the question you would ask to test it. Keep names out if you share it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ib303-6',
    title: 'Feedback and disagreement across cultures',
    minutes: 13,
    goals: [
      'Spot upgraders and downgraders in feedback',
      'Give critical feedback that lands well with a direct or indirect reader',
      'Disagree in a way that keeps the relationship',
    ],
    steps: [
      {
        say: 'Feedback is where cross-cultural teams bleed the most. Today we practise giving it, receiving it and disagreeing, in two styles.',
        board: {
          title: 'IB 303 · Lesson 6: Feedback and Disagreement',
          lines: [
            'Direct and indirect negative feedback',
            'Upgraders and downgraders',
            'Private first, specific always',
            'Disagreeing without breaking trust',
          ],
        },
      },
      { say: 'Erin Meyer calls this the evaluating scale. At one end, criticism is blunt and given in front of others. At the other, it is soft and given privately.' },
      { say: 'She noticed the words people use. Upgraders make criticism stronger: “absolutely,” “totally,” “completely wrong.” Downgraders soften it.' },
      {
        say: 'Here they are side by side. Train your ear to hear them.',
        board: {
          title: 'Upgraders and downgraders',
          lines: [
            'Upgraders: totally, absolutely, strongly, clearly',
            'Downgraders: kind of, a little, maybe, slightly',
            '“This is totally wrong” — a strong upgrader',
            '“Maybe we could look at it again” — may mean “redo it”',
            'Hear the volume, not only the words',
          ],
        },
      },
      { say: 'Mix-ups come both ways. A direct manager’s “this is wrong” can feel like an insult. An indirect manager’s “a little more work” can sound optional.' },
      {
        check: {
          ask: 'Your manager, who tends to give feedback gently, says your report “might benefit from a little more data.” What is the safest reading?',
          replies: [
            'It is optional; leave it',
            'It may be a real request; ask what data and by when',
            'She is angry with you',
            'She wants a whole new report',
          ],
          right: 1,
          why: 'Downgraders can carry a firm request. Do not guess: ask a specific question that lets her say how serious it is.',
        },
      },
      { say: 'Whatever the style, three habits travel well. Be specific about the work, not the person. Do it privately first. And show you want them to succeed.' },
      {
        say: 'A simple shape for critical feedback, often called situation, behavior, impact.',
        board: {
          title: 'Situation · Behavior · Impact',
          lines: [
            'Situation: “In Tuesday’s client call…”',
            'Behavior: “…the price slide showed last year’s rates.”',
            'Impact: “…so the client asked twice which was right.”',
            'Then ask: “What would help next time?”',
          ],
        },
      },
      { say: 'For a reader who prefers indirect feedback, keep the same facts but frame them gently, and in private. Do not hide the point so well it disappears.' },
      { say: 'For a reader who prefers direct feedback, cut the padding. Too much praise around the point can sound insincere or confusing.' },
      {
        lab: {
          title: 'Odette’s feedback cards',
          at: 1,
          intro: 'Come to the interview table. Odette has three lines a manager wrote. Help her judge each one before it is sent.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Your slides were completely useless.” What is wrong with it?',
              replies: ['It judges the work with an upgrader and gives nothing specific', 'It is too long', 'Nothing; it is honest'],
              right: 0,
              why: '“Completely useless” is a verdict. It names no slide, no problem and no fix, so the reader can only feel hurt.',
            },
            {
              do: 'Read card two',
              ask: '“Overall great work, maybe a tiny thing on page 4, no worries.” What is the risk?',
              replies: ['The real problem may be missed entirely', 'It is too harsh', 'It is too specific'],
              right: 0,
              why: 'Every word softens the point. If page 4 has a real error, the reader may never fix it.',
            },
            {
              do: 'Read card three',
              see: '“In the budget on page 4, the totals do not match the table. Could you fix them by Thursday? The rest of the analysis is clear.”',
            },
          ],
          record: 'Write which card you would rather receive, and why.',
          after: 'Card three works in most places: specific, private, a date, and a true word of credit.',
        },
      },
      { say: 'Disagreeing is the twin skill. Some teams see open debate as respect; others see it as an attack.' },
      { say: 'You can disagree with the idea and still protect the person. The skill is the same whether you are the boss or the newest hire.' },
      {
        say: 'Phrases that disagree without attacking. They work in most settings.',
        board: {
          title: 'Disagreeing well',
          lines: [
            '“I see it a little differently. Can I explain why?”',
            '“What would we lose if we tried the other way?”',
            '“Let me check I understand your view first.”',
            'Offer a written option for those who dislike live debate',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate challenges your plan hard in a meeting, in front of everyone. In her setting, open debate is a sign of respect. What is a good reply?',
          replies: [
            'Go quiet and complain later',
            '“Good point. Here is why I chose this; what would you change?”',
            'Report her to HR',
            'Agree at once to end the debate',
          ],
          right: 1,
          why: 'Engage with the idea and invite her view. Treating vigorous debate as a personal attack would misread her and lose a useful challenge.',
        },
      },
      { say: 'And receiving feedback? Thank the person, ask one question to understand, and decide later what to do. Do not argue in the moment.' },
      {
        code: {
          title: 'Rewrite the feedback',
          kind: 'write',
          prompt: 'Rewrite this feedback for a colleague who prefers indirect, private feedback. Use 3 to 5 sentences. Keep the real problem clear, name it specifically, and end with a question.',
          starter: 'Your report is totally wrong and the numbers are a complete mess.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'No harsh upgraders (totally, completely, mess, useless)', lacks: '\\b(totally|completely|mess|useless|terrible|awful)\\b', flags: 'i' },
            { name: 'Names something specific (page, table, total, figure, section)', uses: '\\b(page|table|total|totals|figure|figures|section|chart|column|row)\\b', flags: 'i' },
            { name: 'Ends with a question', uses: '\\?\\s*$' },
            { name: 'Keeps the point: says something needs fixing or checking', uses: '\\b(fix|correct|check|update|recheck|look again|revise)\\b', flags: 'i' },
          ],
          hints: [
            'Open with something true and kind, then name the exact place: “the totals in the table on page 3.”',
            'Finish with: “Could we look at it together before Friday?”',
          ],
          solution: 'Thank you for pulling the report together so quickly. When I read the table on page 3, the totals did not seem to match the monthly figures. It may be a formula issue, and it would be good to check it before the client sees it. Could we look at it together before Friday?',
          review: 'Looks for a gentle frame without hiding the problem: a specific place in the work, a clear request to fix or check it, no harsh upgraders, and a closing question that invites them in.',
          after: 'Soft in tone, clear in content. The colleague knows exactly what to fix.',
        },
      },
      {
        note: {
          prompt: 'Which do you prefer to receive, direct or indirect feedback? Write one sentence on how you would tell a new manager that.',
          example: 'I prefer direct feedback. I would say: “Please tell me plainly when something is wrong; I will not take it personally.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Upgraders strengthen criticism and downgraders soften it. Listen for both, and ask when unsure how serious it is.',
      'Situation, behavior, impact keeps feedback about the work. Give it privately first, and specifically.',
      'Disagree with the idea, not the person, and offer a written way in for those who dislike live debate.',
    ],
    words: [
      { term: 'upgrader', means: 'a word that makes criticism stronger, such as “totally”' },
      { term: 'downgrader', means: 'a word that softens criticism, such as “a little”' },
      { term: 'SBI', means: 'situation, behavior, impact: a shape for specific feedback' },
      { term: 'direct feedback', means: 'criticism said plainly, often without softening' },
      { term: 'indirect feedback', means: 'criticism framed gently, often in private' },
    ],
    homework: {
      deed: 'Give one piece of specific, kind feedback using SBI',
      how: '1. Choose a small, real thing someone did that you can comment on: a friend’s draft, a teammate’s slide, a family recipe. 2. Write it as situation, behavior, impact, with one true word of credit. 3. Ask first whether they want feedback. 4. Give it privately, then ask what would help. 5. Write two lines on how it landed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ib303-7',
    title: 'Running a global meeting, start to finish',
    minutes: 13,
    goals: [
      'Pick a meeting time that is fair to every office',
      'Run the meeting so second-language speakers can take part',
      'Write a summary with decisions, owners and dates',
    ],
    steps: [
      {
        say: 'In lesson 2 you met the meeting pattern: before, during, after. Today we run one all the way through, for a team in London and São Paulo.',
        board: {
          title: 'IB 303 · Lesson 7: A Global Meeting',
          lines: [
            'Before: the time, the agenda, the pre-read',
            'During: turns, pace, a recap',
            'After: the written summary',
            'Common mistakes, and how to catch them',
          ],
        },
      },
      { say: 'The team: Tom and two analysts in London, Mariana and a buyer in São Paulo. The job: choose a packaging supplier for March.' },
      { say: 'First the time. In January, London is UTC+0. São Paulo is UTC−3; Brazil stopped using daylight saving in 2019. Work out the overlap.' },
      {
        solve: {
          title: 'London and São Paulo',
          prompt: 'In January, London is UTC+0 and São Paulo is UTC−3. Both offices work 9:00 AM to 5:00 PM local time. How many hours of the workday do they share?',
          answer: 5,
          unit: 'hours',
          hints: [
            'Convert both workdays to UTC.',
            'London: 09:00–17:00 UTC. São Paulo: 12:00–20:00 UTC.',
            'They overlap from 12:00 to 17:00 UTC.',
          ],
          solution: 'London 9–5 is 09:00–17:00 UTC. São Paulo 9–5 is 12:00–20:00 UTC. The overlap is 12:00–17:00 UTC: 5 hours, which is 12–5 PM in London and 9 AM–2 PM in São Paulo.',
          after: 'Five hours is plenty. Avoid the last hour of London’s day: tired people say yes to things.',
        },
      },
      { say: 'Mind the summer. From the last Sunday in March, London moves to UTC+1, and the gap to São Paulo grows from three hours to four.' },
      {
        say: 'Next, the agenda. Send it two working days ahead, with the pre-read. Many people prepare their words in advance if they know the questions.',
        board: {
          title: 'A good agenda',
          lines: [
            'Purpose in one line: what we must decide',
            'Each item: owner, minutes, decide or discuss',
            'Questions sent ahead, so people can prepare',
            'Time shown in both cities, with the date',
          ],
        },
      },
      {
        check: {
          ask: 'Which agenda line helps a second-language speaker most?',
          replies: [
            '“Item 3: misc.”',
            '“Item 3 (15 min, decide): Which supplier for March? Please bring your top choice.”',
            '“Item 3: let’s riff on suppliers.”',
            '“Item 3: TBD.”',
          ],
          right: 1,
          why: 'It says how long, what kind of item, and the question to answer. She can think it through, and look up words, before the call.',
        },
      },
      { say: 'During the call, the chair’s job is turns. Fast native speakers fill silence. So give a pause of a few seconds after each question before moving on.' },
      { say: 'Invite people by name, kindly, with warning: “Mariana, after Tom, I would like your view on cost.” Then she is ready, not ambushed.' },
      { say: 'Use the chat as a second channel. Some people type faster and more clearly than they speak. Read the chat aloud so it counts as much as voices.' },
      {
        say: 'The chair’s habits during the call, in one place.',
        board: {
          title: 'During the call',
          lines: [
            'Speak slowly, in short sentences; no idioms',
            'Pause after each question; count to five',
            'Invite by name, with warning',
            'Read the chat aloud',
            'Turn on captions if the tool offers them',
          ],
        },
      },
      {
        check: {
          ask: 'You ask, “Any thoughts?” and two seconds later no one has spoken. What should you do?',
          replies: [
            'Move on; silence means agreement',
            'Wait a few more seconds, then invite someone by name or ask for replies in the chat',
            'Answer the question yourself',
            'End the meeting',
          ],
          right: 1,
          why: 'Silence is often people forming a sentence in a second language. It is not agreement. Give it time, then open another door.',
        },
      },
      {
        say: 'The mistakes people really make, and how to catch them.',
        board: {
          title: 'Common meeting mistakes',
          lines: [
            'The decision is assumed but never said aloud',
            'Owners are “we” or “the team,” not a name',
            'Dates are “next week” across two calendars',
            'The summary is sent two days late, or never',
            'Catch them: read the decisions back before ending',
          ],
        },
      },
      {
        lab: {
          title: 'Chair the last five minutes',
          at: 0,
          intro: 'Come to the demonstration table. Odette is playing the team. The meeting has five minutes left. You are the chair.',
          steps: [
            {
              do: 'Look at the clock',
              ask: 'Five minutes left. What do you do?',
              replies: ['Stop the discussion and read back the decisions and owners', 'Start the last agenda item', 'Let people leave early'],
              right: 0,
              why: 'Reading back the decisions catches misunderstandings while everyone is still there to correct them.',
            },
            {
              do: 'Read back a decision',
              see: 'You say: “We chose Supplier B. Mariana sends the order by Friday the 16th.” Odette, as Mariana, says: “I thought Tom was sending it.” Caught in time.',
            },
            {
              do: 'Close the call',
              ask: 'How do you invite late doubts?',
              replies: ['“If anything worries you, email me by tomorrow noon.”', '“Speak now or forever hold your peace.”', 'Say nothing'],
              right: 0,
              why: 'A written channel with a time gives people who prefer to think first a real chance to object.',
            },
          ],
          record: 'Write the one sentence you will use to read back decisions at your next meeting.',
          after: 'That read-back took thirty seconds and saved a week. Make it a habit.',
        },
      },
      { say: 'The minutes after a call matter as much as the call. Memories fade fastest in a second language, so write while it is fresh.' },
      { say: 'Now the summary. Send it the same day. Decisions first, then actions with a named owner and a date with the month, then open questions.' },
      {
        code: {
          title: 'Write the summary email',
          kind: 'write',
          prompt: 'Write the summary email for the London–São Paulo call. Use 4 to 8 sentences. State one decision, at least two actions each with a person’s name and a date with a month name, and invite questions in writing.',
          starter: 'Thanks all, great call! We’ll circle back on the stuff we discussed next week.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'States a decision (decided, agreed, chose)', uses: '\\b(decided|agreed|chose|decision)\\b', flags: 'i' },
            { name: 'At least two dates with a month name', count: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b', min: 2, flags: 'i' },
            { name: 'No vague timing (next week, circle back, soon, ASAP)', lacks: '\\b(next week|circle back|soon|asap)\\b', flags: 'i' },
            { name: 'Invites questions or concerns', uses: '\\b(questions?|concerns?|reply|email me|let me know)\\b', flags: 'i' },
          ],
          hints: [
            'Start: “Today we decided to use Supplier B for March.” Then one sentence per action.',
            '“Mariana will send the order by 16 January. Tom will confirm delivery by 20 January.”',
          ],
          solution: 'Thank you for today’s call. We decided to use Supplier B for the March order. Mariana will send the order by 16 January. Tom will confirm the delivery dates with the supplier by 20 January. The open question is the shipping cost, which I will check. If you have questions or concerns, please reply to this email by noon London time tomorrow.',
          review: 'Looks for the decision stated first, each action with a named owner and a dated deadline written with the month, nothing vague, and a written route for questions.',
          after: 'Anyone who missed the call now knows exactly what happened. That is the point.',
        },
      },
      {
        explain: {
          ask: 'Why does a global meeting need a written summary even when everyone attended?',
          look: ['second language', 'decisions', 'owners', 'dates', 'record', 'misunderstanding'],
          model: 'People hear a second language less surely than they read it, and memories differ. A written summary of decisions, owners and dates gives everyone the same record and catches misunderstandings.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Find the overlap in UTC, avoid the edges of anyone’s day, and show times in every city with the date.',
      'Send the agenda and questions ahead; give turns, pauses and the chat a real place in the call.',
      'Read back decisions before the end, and send a same-day summary: decisions, named owners, dates with the month.',
    ],
    words: [
      { term: 'pre-read', means: 'material sent before a meeting so people can prepare' },
      { term: 'chair', means: 'the person who runs a meeting' },
      { term: 'action item', means: 'a task from a meeting, with an owner and a due date' },
      { term: 'read-back', means: 'repeating decisions aloud at the end to confirm them' },
    ],
    homework: {
      deed: 'Run or join one meeting and send a decisions-and-owners summary',
      how: '1. Pick a real meeting: a class group, a club, a work call, even a family plan. 2. Send a short agenda first if you can. 3. Near the end, read back the decisions and who will do what. 4. The same day, send a summary: decisions, each action with a name and a dated deadline, and an invitation to reply with concerns. Keep a copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ib303-8',
    title: 'Practice negotiation: trading, not giving',
    minutes: 14,
    goals: [
      'Find the zone of possible agreement from both sides’ limits',
      'Build a package of trades across several issues',
      'Prepare for a negotiation with a different pace and style',
    ],
    steps: [
      {
        say: 'In lesson 3 you met BATNA, reservation point and ZOPA. Today you use them, with numbers, and then in a practice round with Odette.',
        board: {
          title: 'IB 303 · Lesson 8: Practice Negotiation',
          lines: [
            'The zone, worked with numbers',
            'Several issues, not just price',
            'Trade, never give',
            'A practice round',
          ],
        },
      },
      { say: 'The case: you buy packaging from a supplier in Vietnam. You would pay at most $0.48 a box. You learn their lowest is about $0.40.' },
      {
        solve: {
          title: 'How wide is the zone?',
          prompt: 'Your reservation point is $0.48 a box. The supplier’s is $0.40 a box. How wide is the zone of possible agreement, in cents a box?',
          answer: 8,
          unit: 'cents',
          accept: ['8 cents', '$0.08', '0.08'],
          hints: [
            'The zone runs from the seller’s lowest to the buyer’s highest.',
            '48 − 40.',
          ],
          solution: 'The zone runs from $0.40 to $0.48 a box. 48 − 40 = 8 cents a box. Any price in it beats walking away for both sides.',
          after: 'Eight cents a box, on a million boxes, is $80,000. Small numbers add up.',
        },
      },
      { say: 'Where does the zone tell you to aim? Open near their limit, not yours, with reasons. Keep your own limit private, and never lie about it.' },
      { say: 'Price is only one issue. Deals are made of several: price, volume, payment terms, delivery dates, quality checks, contract length.' },
      {
        say: 'The secret is that each side values the issues differently. Trade what is cheap for you and valuable to them.',
        board: {
          title: 'Trade, never give',
          lines: [
            'List every issue, not just price',
            'Rank them: what matters most to you? To them?',
            'Offer “if you…, then we…”',
            'Never give a concession for nothing',
            'Put the whole package together before agreeing',
          ],
        },
      },
      { say: 'Suppose the supplier needs cash flow, and you can pay in 15 days instead of 60. That costs you little and helps them a lot. Trade it for price.' },
      {
        solve: {
          title: 'Value a trade',
          prompt: 'You buy 500,000 boxes a year. The supplier drops the price from $0.46 to $0.44 a box if you pay in 15 days instead of 60. How much do you save a year, in dollars?',
          answer: 10000,
          unit: 'dollars',
          accept: ['$10,000', '10,000'],
          hints: [
            'The saving per box is 0.46 − 0.44.',
            '$0.02 × 500,000.',
          ],
          solution: 'The saving is $0.02 a box. $0.02 × 500,000 = $10,000 a year. Paying earlier costs you a little interest on the money, so compare the two.',
          after: 'A trade that pays $10,000 for faster paperwork is the kind you hunt for.',
        },
      },
      {
        check: {
          ask: 'The supplier asks for a longer contract. What is the best reply?',
          replies: [
            '“Sure, no problem.”',
            '“If we sign for two years, could the price fall to $0.43?”',
            '“No, never.”',
            '“We will think about it” and say nothing more',
          ],
          right: 1,
          why: 'An “if…then” turns their request into a trade. Giving it free teaches them that asking costs nothing.',
        },
      },
      { say: 'Now style and pace. If the other side expects a relationship first, plan for a long first meeting, and maybe a meal, before any numbers.' },
      { say: 'If they open high, it may be normal bargaining, not greed. Plan your own opening with room to move, and decide your steps before you sit down.' },
      {
        say: 'Watch how you move, too. Your concessions send signals.',
        board: {
          title: 'How to concede',
          lines: [
            'Small steps, each smaller than the last',
            'Each one traded for something',
            'Big jumps say “there is lots more room”',
            'Silence after an offer is fine; let it work',
          ],
        },
      },
      {
        say: 'Prepare on one page before every round. This is what professional buyers do.',
        board: {
          title: 'One-page prep',
          lines: [
            'My BATNA and reservation point; my guess at theirs',
            'Issues ranked, mine and theirs',
            'Opening, target, and planned concessions',
            'Who decides on their side? Who on mine?',
            'Style: pace, relationship, how “no” is said',
          ],
        },
      },
      {
        lab: {
          title: 'A practice round with Odette',
          at: 1,
          intro: 'Come to the interview table. Odette plays the supplier’s sales manager. You are the buyer. Your one-page prep is in front of you.',
          steps: [
            {
              do: 'Open the talk',
              ask: 'Odette begins with questions about your company and family business history. What do you do?',
              replies: ['Answer warmly and ask about hers; numbers can wait', 'Steer straight to price', 'Check your phone'],
              right: 0,
              why: 'She is building the relationship that will carry the deal. Rushing it may cost more than any cent.',
            },
            {
              do: 'Hear her opening',
              see: 'Odette says $0.52 a box, for one year, payment in 60 days. That is above your ceiling of $0.48. You stay calm: openings often start high.',
            },
            {
              do: 'Make your move',
              ask: 'Which reply trades rather than gives?',
              replies: [
                '“If we pay in 15 days and sign for two years, could you do $0.44?”',
                '“Fine, $0.50.”',
                '“That is an insult.”',
              ],
              right: 0,
              why: 'You offer two things cheap for you and valuable to her, and ask for price in return.',
            },
          ],
          record: 'Write the deal you would accept, and the point at which you would use your BATNA.',
          after: 'Calm, prepared, and every concession traded. That is most of negotiation, in any country.',
        },
      },
      {
        check: {
          ask: 'Halfway through, the other team says they must consult their director before agreeing. What does it most likely mean?',
          replies: [
            'They are refusing',
            'Decisions on their side may be made higher up or by consensus; plan for time',
            'They want you to raise your offer at once',
            'The talk has failed',
          ],
          right: 1,
          why: 'In many firms the people at the table do not have final say. Ask who decides and when, and leave room in your schedule.',
        },
      },
      { say: 'When you agree, write it down the same day: every issue, the price, the dates. A summary both sides confirm prevents most later disputes.' },
      { say: 'And keep the law in view. Gifts and hospitality follow the rules from lesson 3: modest, open, and approved by your company.' },
      {
        note: {
          prompt: 'Write two issues, besides price, you could trade in a deal you know (a phone plan, a job offer, a rent).',
          example: 'Job offer: start date and remote days. I could start earlier in return for two remote days a week.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The zone of possible agreement runs from the seller’s lowest to the buyer’s highest; work it out before you talk.',
      'List every issue, rank them for both sides, and trade what is cheap for you and valuable to them.',
      'Never give a concession for nothing: use “if you…, then we….” Plan for the other side’s pace and decision-making.',
    ],
    words: [
      { term: 'package deal', means: 'an agreement on several issues at once, traded together' },
      { term: 'payment terms', means: 'when and how a buyer must pay, such as within 30 days' },
      { term: 'opening offer', means: 'the first proposal in a negotiation, usually with room to move' },
      { term: 'logrolling', means: 'trading issues each side values differently so both gain' },
    ],
    homework: {
      deed: 'Write a one-page prep for a real, small negotiation in your life',
      how: '1. Pick something real: a phone or internet bill, a schedule at work, a used item you are buying, chores at home. 2. Write your BATNA and your limit. 3. List at least three issues besides price, ranked for you and guessed for them. 4. Write two “if you…, then we…” trades. 5. If it is safe and fair, have the talk, and note what happened.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ib303-9',
    title: 'On the job: preparing someone to work abroad',
    minutes: 14,
    goals: [
      'Describe the stages of adjusting to a new country, and reverse culture shock',
      'Use the four parts of cultural intelligence to plan preparation',
      'Write a clear pre-departure briefing for an employee and family',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as people are paid to do it. Each lesson is a case. Today: HR sends an engineer, Daniel, from Ohio to a plant in Monterrey, Mexico.',
        board: {
          title: 'IB 303 · Lesson 9: Sending Someone Abroad',
          lines: [
            'The case: a two-year assignment',
            'Culture shock and how people adjust',
            'Cultural intelligence: four parts',
            'The pre-departure briefing',
          ],
        },
      },
      { say: 'A person sent abroad by their employer for a set time is often called an expatriate, or expat. The assignment is expensive, and many end early.' },
      { say: 'The usual reasons are not skill. They are a family that cannot settle, a spouse with no work, and a person who never adjusts to the new place.' },
      {
        say: 'Adjustment is often drawn as a curve. Kalervo Oberg made the term culture shock known in 1960. Treat the shape as a warning, not a law.',
        board: {
          title: 'The adjustment curve',
          lines: [
            'Honeymoon: everything is new and exciting',
            'Culture shock: frustration, fatigue, homesickness',
            'Adjustment: routines form, skills grow',
            'Mastery: able to work and live well',
            'Not everyone follows it; timing varies widely',
          ],
        },
      },
      { say: 'Then there is reverse culture shock, coming home. People expect home to be easy, and are surprised when it feels strange. Plan the return too.' },
      {
        check: {
          ask: 'Three months in, Daniel emails that he is tired, irritable and misses home, though work is going fine. What is the best reading?',
          replies: [
            'He chose the wrong career',
            'A common stage of adjustment; offer support and check in',
            'He should come home at once',
            'It means the plant is badly run',
          ],
          right: 1,
          why: 'It sounds like the culture shock stage, which is normal. Support helps: a mentor, a check-in call, the employee assistance program. Watch for signs it is more serious.',
        },
      },
      { say: 'What predicts who adjusts well? Researchers Christopher Earley and Soon Ang called it cultural intelligence, or CQ, and broke it into four parts.' },
      {
        say: 'The four parts give you a plan for preparation.',
        board: {
          title: 'Cultural intelligence (CQ)',
          lines: [
            'Drive: interest and confidence to adapt',
            'Knowledge: how the place works: law, work, customs',
            'Strategy: planning, then checking your guesses',
            'Action: adjusting what you say and do',
            'All four can be learned',
          ],
        },
      },
      { say: 'Preparation covers the whole family: language lessons, a look-see visit, school places, a spouse’s work permit, health care and housing.' },
      { say: 'Paperwork matters too: a work visa, tax in two countries, and social security.' },
      { say: 'HR works with an immigration lawyer and a tax adviser for this. It never guesses, because a mistake can leave a person working illegally.' },
      {
        check: {
          ask: 'Daniel’s partner will move with him. Which question should HR settle before they go?',
          replies: [
            'Which airline they prefer',
            'Whether the partner can legally work or study there, and what help is offered',
            'What color the new house should be',
            'Nothing; partners sort themselves out',
          ],
          right: 1,
          why: 'A partner with nothing to do and no permit is a common cause of early returns. Check the visa rules with counsel and offer real help.',
        },
      },
      {
        lab: {
          title: 'Odette’s pre-departure checklist',
          at: 1,
          intro: 'Come to the interview table. Odette is building Daniel’s checklist. Help her put the right things in it.',
          steps: [
            {
              do: 'Read the first draft',
              see: 'It lists: visa, flights, housing, salary. Nothing about the family, language, a contact in Monterrey or the trip home.',
            },
            {
              do: 'Add what is missing',
              ask: 'Which item best prevents an early return?',
              replies: ['Support for his spouse and children', 'A bigger moving allowance', 'A nicer office'],
              right: 0,
              why: 'Family trouble is a leading reason assignments fail. School, a spouse’s work or study, and a local contact for the family matter most.',
            },
            {
              do: 'Pick a local mentor',
              ask: 'Who makes the best local buddy for his first months?',
              replies: ['A respected colleague at the plant who has offered to help', 'His boss in Ohio', 'Nobody; he should learn alone'],
              right: 0,
              why: 'A local buddy explains the unwritten rules and is there on a bad day. It works best when the buddy has chosen to help.',
            },
          ],
          record: 'Write the three items you think matter most on such a checklist, and why.',
          after: 'Now it is a plan for a person and a family, not just a shipment.',
        },
      },
      { say: 'Last, the handoff. Daniel gets a written briefing: the role, the first month, his contacts, support, and when he will next check in with HR.' },
      {
        say: 'A briefing that works has five parts.',
        board: {
          title: 'The pre-departure briefing',
          lines: [
            'Why he is going, and what success looks like',
            'The first 30 days: who to meet, what to learn',
            'Support: buddy, HR contact, assistance program',
            'Practical: visa, tax adviser, housing, school',
            'Check-ins: dates, and the plan for coming home',
          ],
        },
      },
      {
        code: {
          title: 'Write Daniel’s briefing email',
          kind: 'write',
          prompt: 'Write the opening of Daniel’s briefing email from HR, in 5 to 8 sentences. Say what success looks like, name his local buddy, name the support for his family, and give a check-in date with the month.',
          starter: 'Hi Daniel, good luck down there, you’ll be fine!',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Says what success looks like (goal, success, aim)', uses: '\\b(success|goal|goals|aim|objective)\\b', flags: 'i' },
            { name: 'Names a buddy or mentor', uses: '\\b(buddy|mentor)\\b', flags: 'i' },
            { name: 'Mentions the family (spouse, partner, children, family, school)', uses: '\\b(spouse|partner|children|kids|family|school)\\b', flags: 'i' },
            { name: 'A check-in date with a month name', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b' },
          ],
          hints: [
            'Start with the purpose: “Your goal in the first year is to bring the new line to full output.”',
            'Then: “Your buddy is Ana Ruiz… For your family, the relocation firm will… We will check in on 15 March.”',
          ],
          solution: 'Hello Daniel. Your main goal in the first year is to bring the new packaging line to full output and train two local leads. Your buddy at the plant is Ana Ruiz, a shift manager who offered to help you settle in. For your family, our relocation partner will help with school places and with your partner’s work permit. You also have free, confidential counseling through our employee assistance program. I will call you on 15 March to see how the first month went.',
          review: 'Looks for a clear purpose, a named local contact, real support for the family, and a dated check-in. A warm but professional tone is right.',
          after: 'He knows why he is going, who to call and when you will check in. That is a good start.',
        },
      },
      {
        note: {
          prompt: 'Which of the four parts of CQ is your strongest, and which would you work on before moving abroad?',
          example: 'Drive is strong: I love new places. Knowledge is weak: I would read about the work customs and the law before going.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Assignments abroad often fail for family and adjustment reasons, not skill. Prepare the whole family.',
      'Adjustment often runs from honeymoon through culture shock to mastery; plan for reverse culture shock on the return.',
      'Cultural intelligence has four learnable parts: drive, knowledge, strategy and action.',
      'Hand off with a written briefing: purpose, first 30 days, support, practical steps and check-in dates.',
    ],
    words: [
      { term: 'expatriate', means: 'an employee sent to work in another country for a set time' },
      { term: 'culture shock', means: 'the stress and confusion of adjusting to a new culture' },
      { term: 'reverse culture shock', means: 'the strain of readjusting when you return home' },
      { term: 'cultural intelligence (CQ)', means: 'the ability to work well across cultures: drive, knowledge, strategy, action' },
      { term: 'look-see visit', means: 'a short trip to the new location before deciding to move' },
      { term: 'employee assistance program', means: 'a confidential, employer-paid service for counseling and support' },
    ],
    homework: {
      deed: 'Write a one-page settling-in plan for a real or imagined move',
      how: '1. Pick a real move you or someone you know made or might make: a new city, school, job or country. 2. Write the plan under five headings: purpose, the first 30 days, support people, practical tasks, and check-in dates. 3. Add one line for the return or the next move. 4. If it is real, share it with someone who would help you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ib303-10',
    title: 'On the job: fair hiring across cultures',
    minutes: 14,
    goals: [
      'Spot how interview style can favor some backgrounds unfairly',
      'Build a structured interview that is fair across cultures',
      'Know the U.S. law on national origin and accent in hiring',
    ],
    steps: [
      {
        say: 'Today’s case is my old job. A software firm is hiring for a team in three countries, and the hiring panel keeps choosing people just like itself.',
        board: {
          title: 'IB 303 · Lesson 10: Fair Hiring Across Cultures',
          lines: [
            'How style is mistaken for skill',
            'The structured interview',
            'Scoring with anchors',
            'The law, in the U.S.',
          ],
        },
      },
      { say: 'Candidates are often judged on style. In some places people are raised to talk up their own wins. In others, modesty and “we” are expected.' },
      { say: 'A modest candidate says, “Our team cut costs.” A panel used to self-promotion hears “she did not do much.”' },
      { say: 'That is a culture gap scored as a skill gap. The panel thinks it measured ability. It measured how alike the candidate was to the panel.' },
      {
        say: 'Other style differences panels often misread.',
        board: {
          title: 'Style is not skill',
          lines: [
            'Talking up wins, or crediting the team',
            'Eye contact: steady, or lowered out of respect',
            'Pace: quick answers, or a pause to think',
            'Accent and grammar in a second language',
            'Small talk: expected, or skipped',
          ],
        },
      },
      {
        check: {
          ask: 'A candidate keeps saying “we” about a project. What is the fairest next move?',
          replies: [
            'Mark her down for not leading',
            'Ask: “What part of that did you do yourself?”',
            'Assume she did everything',
            'End the interview early',
          ],
          right: 1,
          why: 'A follow-up question gets the facts without penalizing her modesty. Ask it of every candidate, so all are treated the same.',
        },
      },
      { say: 'The fix that research supports best is the structured interview: the same job-related questions for every candidate, scored on the same scale.' },
      {
        say: 'Here is how a structured interview is built.',
        board: {
          title: 'The structured interview',
          lines: [
            'Questions come from the job’s real tasks',
            'Every candidate gets the same questions, in order',
            'Each answer scored 1–5 against written anchors',
            'Panelists score alone, then discuss',
            'Notes on answers, not on looks or accent',
          ],
        },
      },
      { say: 'An anchor describes what a 1, a 3 and a 5 answer sounds like. It keeps a score about the content, not about how confident someone sounded.' },
      {
        lab: {
          title: 'Score with anchors',
          at: 1,
          intro: 'Come to the interview table. Odette has two written answers to the same question and a scoring sheet. Score them with the anchors.',
          steps: [
            {
              do: 'Read the question and anchors',
              see: 'Question: “Tell us about a time a project fell behind.” Anchor 5: names the cause, what they did, and the result with a number. Anchor 1: no example.',
            },
            {
              do: 'Score answer A',
              ask: 'A, loud and confident: “I always deliver. I am a natural leader.” Its score?',
              replies: ['1: no example at all', '5: very confident', '3: sounded good'],
              right: 0,
              why: 'Confidence is not an answer. With no example, it scores 1 against the anchors, however strong it sounded.',
            },
            {
              do: 'Score answer B',
              ask: 'B, quietly: “Our testing lagged. I set up daily checks; we shipped a week late, not a month.” Its score?',
              replies: ['5: cause, action and result', '2: too quiet', '1: said “our”'],
              right: 0,
              why: 'It has the cause, what she did and the result with a number. The anchors reward content, so the quiet answer wins.',
            },
          ],
          record: 'Write one thing the anchors caught that a gut feeling would have missed.',
          after: 'That is why we score against anchors. The best candidate is not always the loudest.',
        },
      },
      { say: 'Now the law. In the U.S., Title VII of the Civil Rights Act forbids job discrimination based on national origin, among other grounds.' },
      {
        say: 'What that means in the hiring room, in the U.S.',
        board: {
          title: 'National origin and accent (U.S.)',
          lines: [
            'Do not ask where someone was born or their “heritage”',
            'Accent may count only if it truly hurts the job',
            '“English-only” rules need a real business reason',
            'You may ask: “Are you authorized to work here?”',
            'Rules differ by country; check with HR or counsel',
          ],
        },
      },
      {
        check: {
          ask: 'A panelist writes, “Strong answers, but his accent might bother clients.” What should HR do?',
          replies: [
            'Agree and reject him',
            'Remove the note; judge whether he can be understood doing the job, not the accent itself',
            'Ask him to lose the accent',
            'Hire him but hide him from clients',
          ],
          right: 1,
          why: 'Under EEOC guidance an accent may count only if it materially interferes with the job. A guess about clients’ tastes is not a lawful reason.',
        },
      },
      { say: 'In other countries the rules differ. The EU, the UK and Canada all have their own anti-discrimination laws. A global firm follows each place’s law.' },
      { say: 'And a diverse panel helps. People from different backgrounds notice different things, and they check each other’s first impressions.' },
      {
        code: {
          title: 'Write two structured questions',
          kind: 'write',
          prompt: 'For a customer support job on a global team, write two structured interview questions, each followed by a one-sentence anchor for a top answer. Ask about real past behavior, and ask nothing about origin, age or family.',
          starter: 'Where are you from originally? Do you have kids?',
          tests: [
            { name: 'Asks about real past behavior (tell us about a time / describe a time)', count: '\\b(tell (us|me) about a time|describe a time|give an example of a time)\\b', min: 2, flags: 'i' },
            { name: 'Gives anchors (a top answer, a strong answer, a 5)', uses: '\\b(top answer|strong answer|a 5|score of 5|best answer)\\b', flags: 'i' },
            { name: 'Asks nothing about origin, age or family', lacks: '\\b(where are you from|born|nationality|heritage|kids|children|married|age|how old)\\b', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
          ],
          hints: [
            'Question one: “Tell us about a time you helped an upset customer who spoke a different first language than you.”',
            'Anchor: “A top answer names the problem, what they did, and how the customer was left.”',
          ],
          solution: 'Question 1: Tell us about a time you helped an upset customer whose first language was different from yours. A top answer names the problem, the steps they took to be understood, and how the customer was left. Question 2: Describe a time you had to hand off work to a colleague in another time zone. A top answer shows a clear written handoff, a check that it was understood, and the result.',
          review: 'Looks for two behavioral questions about real past events tied to the job, a written anchor for a strong answer to each, and no question touching origin, age, marriage or children.',
          after: 'Those two questions give every candidate the same fair chance to show the skill.',
        },
      },
      {
        explain: {
          ask: 'Explain how a structured interview makes hiring fairer across cultures.',
          look: ['same questions', 'anchors', 'content', 'style', 'bias', 'job'],
          model: 'Every candidate gets the same job-related questions and is scored against written anchors. That keeps the score on what was said about the work, not on confidence, accent or style, which vary by culture.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Panels often score cultural style as skill: modesty, pace, eye contact and accent. Ask follow-ups of everyone instead.',
      'A structured interview uses the same job-related questions for all, scored alone against written anchors.',
      'In the U.S., Title VII bars national origin discrimination; an accent counts only if it materially interferes with the job.',
    ],
    words: [
      { term: 'structured interview', means: 'an interview with the same job-related questions for all, scored on one scale' },
      { term: 'anchor', means: 'a written description of what an answer at each score sounds like' },
      { term: 'behavioral question', means: 'a question about what a person actually did in a past situation' },
      { term: 'Title VII', means: 'the U.S. law barring job discrimination by race, color, religion, sex or national origin' },
      { term: 'national origin', means: 'where a person or their ancestors come from, a protected ground in U.S. law' },
      { term: 'EEOC', means: 'the U.S. Equal Employment Opportunity Commission, which enforces job discrimination law' },
    ],
    homework: {
      deed: 'Write a fair three-question interview guide with anchors',
      how: '1. Pick a real role you know: a club officer, a part-time job, a volunteer post. 2. Write three behavioral questions from its real tasks. 3. For each, write anchors for a 1, a 3 and a 5. 4. Check every question against the EEOC’s list of topics to avoid. 5. Save it as a one-page guide.',
      link: 'https://www.eeoc.gov/national-origin-discrimination',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ib303-11',
    title: 'On the job: a remote team in trouble',
    minutes: 14,
    goals: [
      'Diagnose a struggling team across two offices',
      'Fix handoffs and ownership with a simple responsibility chart',
      'Report the problem and the plan to a manager in writing',
    ],
    steps: [
      {
        say: 'Today’s case: a software team split between Berlin and Bengaluru. Releases slip, and each office blames the other. You are asked to fix it.',
        board: {
          title: 'IB 303 · Lesson 11: A Team in Trouble',
          lines: [
            'The facts and the overlap',
            'Handoffs and ownership',
            'A blameless retrospective',
            'The report to your manager',
          ],
        },
      },
      { say: 'The Berlin manager writes: “Bengaluru never tells us when they are stuck.” The Bengaluru lead writes: “Berlin changes priorities overnight.”' },
      { say: 'Start where lesson 5 taught you: facts first, the five ordinary causes next. Begin with time. How much of the day do they share?' },
      {
        solve: {
          title: 'Berlin and Bengaluru',
          prompt: 'In January, Berlin is UTC+1 and Bengaluru is UTC+5:30. Berlin works 9:00 AM–5:00 PM; Bengaluru works 9:00 AM–6:00 PM local time. How many hours do their workdays overlap?',
          answer: 4.5,
          tolerance: 0.01,
          unit: 'hours',
          accept: ['4 1/2', '4h30', '4:30'],
          hints: [
            'Berlin 9–5 is 08:00–16:00 UTC.',
            'Bengaluru 9–6 is 03:30–12:30 UTC.',
            'The overlap runs from 08:00 to 12:30 UTC.',
          ],
          solution: 'Berlin 9–5 = 08:00–16:00 UTC. Bengaluru 9–6 = 03:30–12:30 UTC. Overlap = 08:00–12:30 UTC = 4.5 hours: 9:00 AM–1:30 PM in Berlin, 1:30–6:00 PM in Bengaluru.',
          after: 'Four and a half hours, all in Bengaluru’s afternoon. Problems found in Berlin’s afternoon wait until the next day.',
        },
      },
      { say: 'Now look at the work itself. Odette pulls a week of the team’s tickets and chat. Three things stand out.' },
      { say: 'Notice that none of them is about national character. Each is about time, ownership or a habit, and each can be fixed.' },
      {
        say: 'What the records show.',
        board: {
          title: 'What the records show',
          lines: [
            'Priorities change in Berlin chat after Bengaluru’s day ends',
            'Blocked tickets sit with no owner named',
            'No written handoff at the end of each day',
            'Status asked as “Any problems?” and answered “No”',
          ],
        },
      },
      {
        check: {
          ask: 'Bengaluru answers “No” to “Any problems?” and then a task slips. What change fits best?',
          replies: [
            'Ask louder in the next call',
            'A daily written handoff with a fixed “blocked by” field',
            'Stop asking anything',
            'Ask Bengaluru to work Berlin hours',
          ],
          right: 1,
          why: 'A fixed field makes saying “I am blocked” routine, not a confession. Some people find it hard to raise a problem to a senior colleague live; writing lowers the bar.',
        },
      },
      { say: 'Next, ownership. Many teams use a RACI chart: for each task, who is Responsible, who is Accountable, who is Consulted and who is Informed.' },
      {
        say: 'One rule makes RACI work.',
        board: {
          title: 'RACI, in brief',
          lines: [
            'Responsible: does the work',
            'Accountable: owns the result; only ONE person',
            'Consulted: asked before the decision',
            'Informed: told after the decision',
            'Priority changes: who decides, and by when',
          ],
        },
      },
      { say: 'Here, the chart showed no one accountable for priorities. So anyone in Berlin changed them. The fix: one product owner, and changes by 3 PM Berlin.' },
      { say: 'The team also needs a safe place to learn from this together. That place is a retrospective.' },
      {
        lab: {
          title: 'A blameless retrospective',
          at: 0,
          intro: 'Come to the demonstration table. Odette is running a retrospective, a meeting to look back and improve. You help her keep it fair.',
          steps: [
            {
              do: 'Set the rule',
              see: 'Odette writes the ground rule: “We look at the system, not at who is to blame.” Comments may be posted in writing before the call, in either office’s morning.',
            },
            {
              do: 'Read the first comment',
              ask: 'A Berlin engineer posts: “Bengaluru is lazy about updates.” What does Odette do?',
              replies: ['Ask him to restate it as what happened and its effect', 'Post it on the board as it is', 'Delete it silently'],
              right: 0,
              why: 'She keeps his concern but asks for facts: “Updates were missing on three tickets, and we lost a day.” That can be fixed; “lazy” cannot.',
            },
            {
              do: 'Choose the actions',
              ask: 'Which action has the best chance of working?',
              replies: ['Daily handoff note, owner Priya, starting Monday the 12th', 'Everyone should communicate better', 'Try harder next sprint'],
              right: 0,
              why: 'A specific change with an owner and a start date can be checked at the next retrospective. Vague wishes cannot.',
            },
          ],
          record: 'Write one ground rule you would use to keep a retrospective blameless.',
          after: 'Three concrete changes, each with an owner. That is a retrospective that will matter.',
        },
      },
      { say: 'Now the report up. Your manager does not want the whole story; she wants the cause, the fix, the owner and how you will know it worked.' },
      {
        say: 'A short status report has a shape people expect.',
        board: {
          title: 'A short status report',
          lines: [
            'Bottom line first: what is wrong and what we will do',
            'Cause: facts, not blame',
            'Actions: owner and date for each',
            'Measure: how we will know in two weeks',
            'What I need from you, if anything',
          ],
        },
      },
      {
        code: {
          title: 'Report to your manager',
          kind: 'write',
          prompt: 'Write the report to your manager in 5 to 8 sentences. Put the bottom line first, give the cause without blaming either office, list actions with owners and dates, and say how you will measure success.',
          starter: 'The Bengaluru team is the problem and needs to do better.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'No blame words (lazy, fault, blame, problem team)', lacks: '\\b(lazy|fault|blame|the problem|incompetent|do better)\\b', flags: 'i' },
            { name: 'Names a cause (handoff, owner, priority, overlap, process)', uses: '\\b(handoff|owner|ownership|priorit(y|ies)|overlap|process)\\b', flags: 'i' },
            { name: 'An action with a date with a month name', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b' },
            { name: 'Says how success is measured (measure, track, on time, percent)', uses: '\\b(measure|track|on time|percent|%|by the end of|we will know)\\b', flags: 'i' },
          ],
          hints: [
            'Start: “Releases slipped because priorities changed after Bengaluru’s day ended and blocked work had no owner. We have three fixes.”',
            'Then: “Priya will start a daily handoff note on 12 January… We will track on-time releases for two sprints.”',
          ],
          solution: 'Releases slipped because priorities changed after Bengaluru’s working day and blocked tasks had no clear owner. We have agreed on three fixes. Lena will act as the one product owner, and priority changes will close at 3 PM Berlin time from 12 January. Priya will start a daily written handoff with a blocked-by field on the same day. We will track on-time releases for the next two sprints and report the result on 26 January. I need your support to keep other managers from changing priorities directly.',
          review: 'Looks for the bottom line first, a cause stated as a fact about the process rather than about people, dated actions with owners, a measure of success, and a clear ask if one is needed.',
          after: 'Your manager can read that in thirty seconds and back you. That is the goal of a report.',
        },
      },
      {
        check: {
          ask: 'Why give each action a single named owner?',
          replies: [
            'So someone can be blamed later',
            'So it is clear who will do it and it can be checked',
            'Because RACI forbids teams',
            'It looks more formal',
          ],
          right: 1,
          why: 'Shared ownership often means no ownership. One name makes the action happen and gives the team someone to ask.',
        },
      },
      {
        explain: {
          ask: 'Why is a daily written handoff often better than a live “Any problems?” for a team across two offices?',
          look: ['written', 'time zone', 'blocked', 'routine', 'senior', 'record'],
          model: 'It works across time zones, makes reporting a block routine rather than awkward, and leaves a record. Some people will not raise a problem live to a senior colleague, but will write it in a fixed field.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Facts and ordinary causes first: overlap hours, ownership, handoffs and how status is asked.',
      'A RACI chart names who does, who owns, who is consulted and who is informed; only one person is accountable.',
      'Run retrospectives without blame, and end with actions that each have an owner and a date.',
      'Report up with the bottom line first, the cause, the actions, the measure and your ask.',
    ],
    words: [
      { term: 'RACI chart', means: 'a table naming who is Responsible, Accountable, Consulted and Informed for each task' },
      { term: 'handoff', means: 'passing work and its status from one person or shift to the next' },
      { term: 'retrospective', means: 'a team meeting to look back on recent work and improve' },
      { term: 'blameless', means: 'focused on the system and process, not on blaming people' },
      { term: 'product owner', means: 'the one person who decides a team’s priorities' },
    ],
    homework: {
      deed: 'Make a RACI chart for one real group task',
      how: '1. Pick a real shared task: a group assignment, a club event, a family trip, a work project. 2. List its five to eight main tasks down the side. 3. Put the people across the top. 4. Mark R, A, C or I in each box, with exactly one A a row. 5. Share it with the group and note what changed.',
      link: 'https://www.atlassian.com/team-playbook/plays/retrospective',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ib303-12',
    title: 'On the job: ethics when customs and rules collide',
    minutes: 14,
    goals: [
      'Tell a local custom you can follow from one you must refuse',
      'Know the main laws on bribery, labor and personal data abroad',
      'Decline politely and escalate through the right channel',
    ],
    steps: [
      {
        say: 'Sooner or later a local custom will clash with the law or your company’s code. Today we practise what to do in that moment.',
        board: {
          title: 'IB 303 · Lesson 12: When Customs Collide',
          lines: [
            'Respect, or refuse?',
            'Bribery: the FCPA and the UK Bribery Act',
            'Labor and supply chains',
            'Personal data across borders',
          ],
        },
      },
      { say: 'Respect for other ways of working is the heart of this class. But respect has limits. Some things are wrong, or illegal, wherever they are normal.' },
      {
        say: 'A simple test for any request that makes you uneasy.',
        board: {
          title: 'Four questions',
          lines: [
            'Is it legal, here and at home?',
            'Does it fit our code of conduct?',
            'Would I be fine reading about it in the news?',
            'Who should I ask before I act?',
          ],
        },
      },
      { say: 'Many differences pass that test easily: a long lunch, a gift of sweets at a holiday, a meeting that starts late. Adapt, and enjoy them.' },
      { say: 'Bribery does not pass. You met the U.S. FCPA in lesson 3. The UK Bribery Act 2010 is stricter: it bans bribes to private firms as well as officials.' },
      {
        say: 'What the two laws mean for you.',
        board: {
          title: 'Bribery laws abroad',
          lines: [
            'FCPA: no value to foreign officials to win business',
            'UK Bribery Act: also bribes between companies',
            'UK: small “facilitation” payments are illegal too',
            'UK: firms can be guilty for failing to prevent bribes',
            'Most firms: modest gifts, recorded and approved',
          ],
        },
      },
      {
        check: {
          ask: 'A customs officer hints that a small cash payment would release your shipment today instead of next week. What should you do?',
          replies: [
            'Pay; it is small and common',
            'Decline, keep a record, and call your legal or compliance team',
            'Pay with company money so it is not personal',
            'Ask a local agent to pay it for you',
          ],
          right: 1,
          why: 'Many firms ban such payments, and UK law and many others forbid them. Paying through an agent is still paying. If anyone’s safety is threatened, safety comes first; then report it.',
        },
      },
      { say: 'Labor is the second area. A supplier’s low price may hide child labor, forced labor or unsafe factories.' },
      { say: 'Your company can be held responsible for what its suppliers do. So it checks them, and so should you.' },
      { say: 'The International Labour Organization’s core standards ban forced and child labor.' },
      { say: 'U.S. law bars imports made with forced labor, and such goods can be stopped at the border.' },
      { say: 'Third, personal data. The EU’s GDPR protects the personal data of people in the EU.' },
      { say: 'Moving that data outside the EU needs proper safeguards. Many other countries have similar laws.' },
      {
        lab: {
          title: 'Three requests on Odette’s desk',
          at: 0,
          intro: 'Come to the demonstration table. Odette has three requests from overseas colleagues. Decide for each: adapt, refuse, or ask first.',
          steps: [
            {
              do: 'Read request one',
              ask: 'A partner invites the team to a holiday dinner, with a small box of sweets for each guest. What do you do?',
              replies: ['Adapt: go, accept, note it per policy', 'Refuse; all gifts are bribes', 'Ask for a bigger gift'],
              right: 0,
              why: 'A modest, open gift at a holiday, with no decision pending, is normal courtesy. Follow your company’s gift policy and record it if asked.',
            },
            {
              do: 'Read request two',
              ask: 'A supplier asks you to hire the minister’s nephew “to smooth the permit.” What do you do?',
              replies: ['Refuse and report it to compliance', 'Hire him; he may be good', 'Hire him without telling anyone'],
              right: 0,
              why: 'A job for an official’s relative to win a permit can be a bribe under the FCPA and the UK Act. Refuse, record it and report it.',
            },
            {
              do: 'Read request three',
              ask: 'A colleague abroad asks you to email him the full customer list with home addresses. What do you do?',
              replies: ['Ask first: check the data rules and send only what is needed, securely', 'Send it at once', 'Post it in a shared chat'],
              right: 0,
              why: 'Personal data across borders needs a lawful basis and safeguards. Ask your privacy team, and share the least data the task needs.',
            },
          ],
          record: 'Write which of the three was hardest for you, and why.',
          after: 'Adapt, refuse, or ask first. Most of the job is knowing which, and asking early.',
        },
      },
      { say: 'Refusing well matters. Refuse the act, not the person, and offer a path that keeps the relationship.' },
      { say: 'Try: “Our rules do not allow it, but here is what I can do.”' },
      {
        say: 'And know where to escalate.',
        board: {
          title: 'Speaking up',
          lines: [
            'Your manager, unless they are part of it',
            'Legal, compliance or the ethics office',
            'A speak-up hotline, often anonymous',
            'Retaliation for a good-faith report is not allowed',
            'Write down what happened, when and who was there',
          ],
        },
      },
      {
        code: {
          title: 'Decline a gift politely',
          kind: 'write',
          prompt: 'A supplier who is bidding for your contract sends an expensive watch. Write a short reply, 3 to 6 sentences, that thanks them warmly, declines the gift, gives your company’s rule as the reason, and keeps the relationship.',
          starter: 'No thanks, this looks like a bribe.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Thanks them', uses: '\\b(thank|grateful|appreciate)\\b', flags: 'i' },
            { name: 'Declines clearly (cannot accept, must decline, return)', uses: '\\b(cannot accept|can’t accept|can\'t accept|must decline|unable to accept|return(ing)? the|send it back)\\b', flags: 'i' },
            { name: 'Gives the rule as the reason (policy, rules, code)', uses: '\\b(policy|policies|rules|code of conduct|code)\\b', flags: 'i' },
            { name: 'Does not accuse them (bribe, corrupt)', lacks: '\\b(bribe|bribery|corrupt|illegal)\\b', flags: 'i' },
          ],
          hints: [
            'Start: “Thank you so much for your kind thought.”',
            'Then: “Our company’s gift policy does not allow me to accept it while the bid is open, so I am returning the watch. I look forward to…”',
          ],
          solution: 'Thank you so much for your kind and generous thought. Our company’s gift policy does not allow me to accept a gift like this while a bid is open, so I am returning the watch today. I hope you understand that the rule applies to every supplier equally. I very much look forward to our meeting next week.',
          review: 'Looks for warm thanks, a clear decline, the company’s rule as the reason, no accusation, and a line that keeps the relationship going.',
          after: 'Firm on the rule, warm to the person. That reply protects you both.',
        },
      },
      {
        check: {
          ask: 'Why give “our policy” as the reason rather than saying the gift looks like a bribe?',
          replies: [
            'It is more honest',
            'It refuses the act without accusing the person, so the relationship survives',
            'The policy is secret',
            'Bribes are allowed under policy',
          ],
          right: 1,
          why: 'The rule is real and applies to everyone. Pointing to it lets both sides keep face, while the gift is still refused.',
        },
      },
      {
        note: {
          prompt: 'Write the sentence you would use to refuse a request that breaks your company’s rules, warmly.',
          example: '“I understand, and I wish I could. Our rules do not allow it, but let me see what I can do another way.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Adapt to customs that are legal and fit your code; refuse what breaks the law, wherever it is normal.',
      'The FCPA bans bribing foreign officials; the UK Bribery Act also covers private bribes and facilitation payments.',
      'Check suppliers for forced and child labor, and move personal data only with the right safeguards.',
      'Refuse the act, not the person; record it and escalate through your manager, compliance or a hotline.',
    ],
    words: [
      { term: 'UK Bribery Act', means: 'the 2010 British law against bribery, public and private' },
      { term: 'facilitation payment', means: 'a small payment to speed a routine official act' },
      { term: 'code of conduct', means: 'a company’s written rules for how its people must behave' },
      { term: 'GDPR', means: 'the EU’s General Data Protection Regulation, its main privacy law' },
      { term: 'forced labor', means: 'work people are made to do against their will, under threat' },
      { term: 'speak-up hotline', means: 'a channel, often anonymous, to report wrongdoing at work' },
      { term: 'compliance', means: 'the team that helps a company follow the law and its own rules' },
    ],
    homework: {
      deed: 'Read a real company’s code of conduct and summarize its gift rules',
      how: '1. Find the public code of conduct of a large company you know (search its name and “code of conduct”). 2. Find its rules on gifts, hospitality and bribery. 3. Write five bullet points in plain English: what is allowed, what is banned, the limits, and who to ask. 4. Note how to report a concern there.',
      link: 'https://www.justice.gov/criminal/criminal-fraud/fcpa-resource-guide',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ib303-13',
    title: 'Your project: plan a team working agreement',
    minutes: 13,
    goals: [
      'Choose one real group whose members differ in place, language or style',
      'Set the scope of a one-page working agreement for that group',
      'Write a short preference survey and a plan with dates',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you write a working agreement for a real group you belong to. You keep it, and you can show it.',
        board: {
          title: 'Your Project: A Team Working Agreement',
          lines: [
            'One real group, one page of shared rules',
            'Lesson 13 plan, 14 draft, 15 test, 16 show',
            'Built from what members tell you',
            'Hours, channels, meetings, decisions, feedback',
            'Agreed by the group, not imposed on it',
          ],
        },
      },
      { say: 'A working agreement, often called a team charter, is a short page a team writes for itself: how we talk, meet, decide and disagree.' },
      { say: 'Global teams at many companies write one in their first weeks. It turns the hidden differences you studied into plain, shared rules.' },
      {
        say: 'Pick a group that is truly yours. Good ones have three to eight people who differ in some way.',
        board: {
          title: 'Good groups',
          lines: [
            'A class project team, or a study group',
            'A team at work, or a volunteer crew',
            'A club, a band, a sports team’s organizers',
            'An online group with members in other countries',
            'A family planning a reunion across cities',
          ],
        },
      },
      { say: 'The differences need not be national. Age, first language, time zone, job, or a love of email versus calls all count. You have the tools for each.' },
      {
        check: {
          ask: 'Which group makes the best project?',
          replies: [
            'A famous company you have never worked with',
            'Your four-person study group, two of them in another time zone',
            'Every student at your school',
            'A group you only read about in the news',
          ],
          right: 1,
          why: 'It is real, small and yours, and its members can tell you what they need. You can finish it and show it was used.',
        },
      },
      { say: 'Now the scope. One page, five sections. Small and used beats long and ignored.' },
      {
        say: 'The five sections, each built on a lesson you already had.',
        board: {
          title: 'The five sections',
          lines: [
            'Hours: time zones and the overlap window (lessons 4, 7)',
            'Channels: what goes where, how fast to reply',
            'Meetings: agenda, turns, written summary (lesson 7)',
            'Decisions: who owns which, RACI (lesson 11)',
            'Feedback and disagreement (lesson 6)',
          ],
        },
      },
      { say: 'You do not write the rules alone. You ask first. A short survey lets quiet members speak as loudly as confident ones, as lesson 7 taught.' },
      {
        say: 'Four questions are enough. Keep them short and in plain English.',
        board: {
          title: 'A four-question survey',
          lines: [
            'Where are you, and what hours can you work?',
            'Which channel do you prefer, and how fast can you reply?',
            'How do you like to get feedback: direct or gentle?',
            'What is one thing that frustrates you in this group?',
          ],
        },
      },
      {
        check: {
          ask: 'Why send the survey in writing, with a few days to answer, rather than ask live in a meeting?',
          replies: [
            'It looks more official',
            'People in other time zones and second-language speakers can answer fully',
            'Meetings are never useful',
            'So no one has to read the answers',
          ],
          right: 1,
          why: 'Writing gives time to think and works across time zones. It also lets people who rarely speak up in a group give a real answer.',
        },
      },
      { say: 'Respect people’s privacy. Ask for answers they are happy to share, and offer an anonymous form. Use first names only in anything you show later.' },
      { say: 'A free form tool works well: Google Forms or Microsoft Forms. Or simply a group message with the four questions.' },
      { say: 'Last, set dates. Survey out this week, a draft next week, a one-week trial after that, and the final page shared in four weeks.' },
      {
        note: {
          prompt: 'Write your group, its members by first name, and how they differ from each other.',
          example: 'Our robotics club planning team: Ana (Manila), Ben and me (Chicago), Dev (London). Two time zones apart, one prefers calls, three prefer chat.',
        },
      },
      { pause: 'Questions? Then write your project plan.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, name your group and how its members differ, say what the working agreement will cover, how you will ask members first, and give at least one date with a month name.',
          starter: 'I will make some rules for my group.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'About 50 to 150 words', words: [50, 150] },
            { name: 'Says how you will ask members (survey, form, ask, questions)', uses: '\\b(survey|form|ask|questions?)\\b', flags: 'i' },
            { name: 'Names at least two sections (hours, channels, meetings, decisions, feedback)', count: '\\b(hours|channels?|meetings?|decisions?|feedback)\\b', min: 2, flags: 'i' },
            { name: 'A date with a month name', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b' },
          ],
          hints: [
            'Start with the group: who is in it, and how they differ (place, language, time zone, style).',
            'Then: “I will send a four-question survey by 14 December… The agreement will cover hours, channels, meetings, decisions and feedback.”',
          ],
          solution: 'My project is a working agreement for our five-person robotics club planning team. Two of us are in Chicago, one in London and one in Manila, and we prefer different channels. I will send a four-question survey on a free form by 14 December, with an anonymous option. The agreement will cover our hours, channels, meetings, decisions and feedback on one page. I will share a draft by 21 December and test it for one week.',
          review: 'Looks for a real, small group, how its members differ, the sections to be covered, a survey that asks members first, and dates.',
          after: 'A group, a scope, a survey and dates. That plan can be finished in three lessons.',
        },
      },
    ],
    recap: [
      'A working agreement is one page a team writes for itself: how it talks, meets, decides and disagrees.',
      'Choose a real group of three to eight people who differ in place, language, time zone or style.',
      'Ask members first, in writing, with a short survey and an anonymous option.',
      'Keep it to five sections and set dates: survey, draft, trial, final.',
    ],
    words: [
      { term: 'working agreement', means: 'a short set of rules a team writes for how it will work together' },
      { term: 'team charter', means: 'another name for a working agreement, often with the team’s purpose added' },
      { term: 'scope', means: 'what a project will cover, and what it will leave out' },
      { term: 'survey', means: 'a short set of questions sent to people to learn their views' },
      { term: 'anonymous', means: 'given without a name, so the answer cannot be traced to a person' },
    ],
    homework: {
      deed: 'Plan your working agreement and send a four-question survey',
      how: '1. Choose a real group of three to eight people you belong to. 2. Write your plan: the group, how members differ, the five sections, and dates. 3. Build a four-question survey in Google Forms or Microsoft Forms, with an anonymous option. 4. Send it with a short, friendly note on why you are asking. 5. Save the plan and a screenshot of the sent survey.',
      link: 'https://support.google.com/docs/answer/6281888',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ib303-14',
    title: 'Your project: draft the agreement',
    minutes: 14,
    goals: [
      'Turn survey answers into clear, shared rules',
      'Find the group’s overlap window and set reply times',
      'Write the first draft of the agreement on one page',
    ],
    steps: [
      {
        say: 'Your survey answers are in. Today you turn them into a first draft. A draft is meant to be changed, so aim for clear, not perfect.',
        board: {
          title: 'Lesson 14: Draft the Agreement',
          lines: [
            'Read the answers for patterns',
            'Hours: find the overlap window',
            'Channels and reply times',
            'Meetings, decisions, feedback',
            'One page, plain English',
          ],
        },
      },
      { say: 'Read every answer once before you write anything. Look for patterns: what most people want, and where a few differ strongly.' },
      { say: 'Where people differ, do not just follow the majority. The quiet member in another time zone may be the one the rules must protect.' },
      {
        lab: {
          title: 'Sorting the survey answers',
          at: 0,
          intro: 'Come to the demonstration table. Odette has a sample team’s survey answers on cards. Help her sort them into the agreement.',
          steps: [
            {
              do: 'Lay out the cards',
              see: 'Five cards. Three people prefer chat, one prefers email, one prefers calls. Two are in Toronto, two in Lagos, one in Toronto works nights.',
            },
            {
              do: 'Read the frustration card',
              ask: 'One card says: “Decisions get made in calls I cannot join.” Which section does this belong in?',
              replies: ['Decisions, and meetings', 'Hours only', 'Leave it out; it is a complaint'],
              right: 0,
              why: 'It is a rule about where decisions are made. A fix might be: no final decision until it is posted in writing for 24 hours.',
            },
            {
              do: 'Settle the channel split',
              ask: 'Most prefer chat, one prefers email. What is a fair rule?',
              replies: ['Chat for quick questions, email for decisions and documents', 'Chat only; the majority wins', 'Email only, to be safe'],
              right: 0,
              why: 'Matching the channel to the kind of message serves everyone. Decisions in email also leave the written record a global team needs.',
            },
          ],
          record: 'Write one rule from the cards that protects the person most likely to be left out.',
          after: 'Patterns first, then the person most likely to be left out. That is how fair rules are written.',
        },
      },
      { say: 'That sample team, in Toronto and Lagos, is our case for the rest of today. Then you do the same for your own group.' },
      { say: 'Start with hours, because everything else depends on them. Convert each person’s working hours to UTC, as in lesson 4, and find the overlap.' },
      {
        solve: {
          title: 'Toronto and Lagos',
          prompt: 'In January, Toronto is UTC−5 and Lagos is UTC+1; Nigeria does not change its clocks. Both work 9:00 AM to 5:00 PM local time. How many hours of the workday do they share?',
          answer: 2,
          unit: 'hours',
          hints: [
            'Toronto 9–5 is 14:00–22:00 UTC.',
            'Lagos 9–5 is 08:00–16:00 UTC. Where do the two ranges meet?',
          ],
          solution: 'Toronto 9–5 = 14:00–22:00 UTC. Lagos 9–5 = 08:00–16:00 UTC. The overlap is 14:00–16:00 UTC: 2 hours, which is 9–11 AM in Toronto and 3–5 PM in Lagos.',
          after: 'Two hours. Guard them for live talk, and do everything else in writing.',
        },
      },
      {
        say: 'A short overlap shapes the rest of the page.',
        board: {
          title: 'Hours and channels',
          lines: [
            'Overlap window: kept for calls and urgent questions',
            'Outside it: written updates, no expected reply',
            'Each channel has a job: chat, email, shared doc',
            'Reply times: e.g. chat same day, email within 2 days',
            'Times written with the zone: 14:00 UTC',
          ],
        },
      },
      {
        check: {
          ask: 'A member messages at 10 PM her time and expects an answer by morning from someone who is asleep. Which rule prevents this?',
          replies: [
            'A stated reply time, such as one working day for chat',
            'A rule that everyone works the same hours',
            'Banning messages after 5 PM',
            'Asking her to stop messaging',
          ],
          right: 0,
          why: 'A clear reply time sets fair expectations. People can still write whenever suits them, but no one is expected to answer outside their day.',
        },
      },
      { say: 'Next, meetings. Use lesson 7: agenda two days ahead, invite each person by name, and a written summary the same day with owners and dates.' },
      { say: 'Rotate the inconvenient time if the overlap is small or none. Then the same people do not always join late at night.' },
      {
        say: 'The other three sections, in brief.',
        board: {
          title: 'Meetings, decisions, feedback',
          lines: [
            'Meetings: agenda 2 days ahead, summary same day',
            'Rotate the late-night slot if the overlap is short',
            'Decisions: one owner for each kind; consult first',
            'Feedback: the style members asked for',
            'Disagree with the idea, never the person',
          ],
        },
      },
      { say: 'Then decisions. Name who owns which kind of decision, as with the single A in a RACI chart, and how others are consulted first.' },
      { say: 'Last, feedback and disagreement. Write how the group asked to receive it, and one phrase that disagrees with an idea, not a person.' },
      { say: 'Keep it to one page. If a rule needs a paragraph, it is probably two rules.' },
      {
        say: 'Write the page in plain English, as in lesson 2. Check these before you share it.',
        board: {
          title: 'Plain-English check',
          lines: [
            'Short sentences, one rule each',
            'Dates with the month as a word: 9 January',
            'Times with the zone, or in UTC',
            'No idioms or slang',
            'A review date at the bottom',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the clearest rule for a global team?',
          replies: [
            'Let’s touch base early and often.',
            'Weekly call: Tuesdays 14:00–15:00 UTC; summary posted by 18:00 UTC.',
            'Calls when needed, ASAP.',
            'We will keep the ball rolling.',
          ],
          right: 1,
          why: 'It gives the day, the time with its zone, and what happens after. The others use idioms or leave everything open.',
        },
      },
      {
        code: {
          title: 'Draft two sections',
          kind: 'write',
          prompt: 'Write the Hours and Channels sections of a draft agreement for the Toronto and Lagos team, in 4 to 8 short sentences. Give the overlap window in UTC, a job for at least two channels, and a reply time.',
          starter: 'We will talk whenever and reply ASAP.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Gives a time in UTC', uses: '\\d{1,2}:\\d{2}.{0,20}UTC', flags: 'i' },
            { name: 'Names at least two channels (chat, email, call, document)', count: '\\b(chat|email|call|calls|document|doc)\\b', min: 2, flags: 'i' },
            { name: 'States a reply time (hours, day, days)', uses: '\\b(within|by)\\b.{0,30}\\b(hours?|day|days)\\b', flags: 'i' },
            { name: 'No ASAP or idioms (touch base, ASAP, ball rolling)', lacks: '\\b(ASAP|touch base|ball rolling|loop in)\\b', flags: 'i' },
          ],
          hints: [
            'Start: “Our overlap window is 14:00–16:00 UTC, Monday to Friday. We keep it for calls and urgent questions.”',
            'Then give each channel a job and a reply time: “Use chat for quick questions; reply within one working day.”',
          ],
          solution: 'Our overlap window is 14:00–16:00 UTC, Monday to Friday. We keep it for calls and urgent questions. Outside it, we write updates and no one is expected to reply. Use chat for quick questions, and reply within one working day. Use email for decisions and documents, and reply within two working days. Shared documents live in one team folder.',
          review: 'Looks for the overlap window with its zone, a clear job for each channel, fair reply times and plain English.',
          after: 'Two sections done, and anyone in either city can follow them.',
        },
      },
      {
        explain: {
          ask: 'Why should a working agreement protect the member most likely to be left out, rather than just follow the majority?',
          look: ['time zone', 'quiet', 'majority', 'fair', 'left out', 'decisions'],
          model: 'A majority rule can always favor the same people, such as those in the main time zone or the most confident speakers. Writing rules that include the person most likely to miss out keeps everyone able to contribute, and the team gets their ideas.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read every survey answer first; look for patterns and for the person most likely to be left out.',
      'Find the overlap window in UTC; keep it for live talk and do the rest in writing.',
      'Give each channel a job and a reply time; rotate inconvenient meeting times.',
      'Write one page in plain English: short rules, dates with month names, times with zones.',
    ],
    words: [
      { term: 'overlap window', means: 'the hours when all members of a team are at work at once' },
      { term: 'reply time', means: 'how soon a team agrees to answer a message in each channel' },
      { term: 'draft', means: 'a first version written to be read, discussed and changed' },
      { term: 'UTC', means: 'Coordinated Universal Time, the world’s reference clock' },
    ],
    homework: {
      deed: 'Write the first draft of your group’s working agreement',
      how: '1. Read your survey answers and note the patterns and the strongest differences. 2. Convert everyone’s hours to UTC and find the overlap window. 3. Write the five sections on one page: hours, channels, meetings, decisions, feedback. 4. Run the plain-English check. 5. Add a review date and save it as version 1.',
      link: 'https://www.timeanddate.com/worldclock/meeting.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ib303-15',
    title: 'Your project: test and improve the agreement',
    minutes: 13,
    goals: [
      'Ask your group for honest feedback on the draft',
      'Run a one-week trial and keep a simple log',
      'Revise the agreement and record what changed and why',
    ],
    steps: [
      {
        say: 'A draft that only you have read is a guess. Today you test it with the people it is for, and make it better.',
        board: {
          title: 'Lesson 15: Test and Improve',
          lines: [
            'Ask for feedback that people will really give',
            'Try it for one week',
            'Keep a short log of what happened',
            'Revise: version 2 and a change log',
          ],
        },
      },
      { say: 'First, share the draft. In many settings people will not criticize a draft live, in front of the group, and certainly not one from a leader.' },
      { say: 'Ask in writing, give a few days, and ask specific questions. “Any comments?” gets silence. “What would you change in the Hours section?” gets answers.' },
      {
        say: 'Questions that get honest feedback.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Which rule would be hardest for you to keep?',
            'What is missing that would help you?',
            'Which line could be read two ways?',
            'Offer a private or anonymous way to answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is most likely to get honest feedback from a member who tends to avoid open criticism?',
          replies: [
            '“Everyone happy with this? Speak now in the call.”',
            '“By Friday, privately if you like: which rule would be hardest for you to keep?”',
            '“I assume silence means yes.”',
            '“Tell me what is wrong with it.”',
          ],
          right: 1,
          why: 'It is specific, private and gives time. Silence is not agreement, especially across cultures where open objection can feel rude.',
        },
      },
      {
        lab: {
          title: 'A feedback talk with a quiet member',
          at: 1,
          intro: 'Come to the interview table. Odette plays Ana, a member in Manila who has said nothing about your draft. You ask her one to one.',
          steps: [
            {
              do: 'Open the talk',
              see: 'You thank Ana for her time and say the draft is not final; you want to fix what does not work for her. She smiles and says, “It is very good.”',
            },
            {
              do: 'Ask a better question',
              ask: 'What do you ask next?',
              replies: ['“Which rule would be hardest for you to keep?”', '“So you agree with all of it?”', '“Great, thanks!”'],
              right: 0,
              why: 'A specific, open question makes it easy to name a problem without seeming to criticize the whole draft.',
            },
            {
              do: 'Listen to her answer',
              see: 'Ana says the weekly call is at 11 PM her time. She did not want to complain, because everyone else likes the slot.',
            },
            {
              do: 'Respond',
              ask: 'What is the best response?',
              replies: ['Thank her, and propose rotating the call time', 'Tell her the majority already agreed', 'Ask her to stay up for now'],
              right: 0,
              why: 'She took a risk to tell you. Thanking her and acting on it shows the agreement is truly shared, and others will speak up next time.',
            },
          ],
          record: 'Write the one question you will ask the quietest member of your own group.',
          after: 'One kind question found the biggest flaw in the draft. That is why you ask one to one.',
        },
      },
      { say: 'Next, try it. Agree as a group to use the draft for one week. A rule that sounds fine on paper can fail on a busy Tuesday.' },
      { say: 'Keep a short log during the week. Write facts, not blame, as in lesson 5: what happened, which rule it touched, and what it suggests.' },
      {
        say: 'A trial log needs only four columns.',
        board: {
          title: 'The trial log',
          lines: [
            'Date',
            'What happened, as a camera would see it',
            'Which rule it touched',
            'Keep, change or drop the rule?',
          ],
        },
      },
      { say: 'Count a few simple things too: replies on time, people at each call, summaries sent the same day. Small numbers are honest evidence.' },
      {
        check: {
          ask: 'In the trial, 3 of 4 calls had a summary sent the same day. What does that tell you?',
          replies: [
            'The rule failed and should be dropped',
            'The rule mostly works; find out what happened the fourth time',
            'Nothing; numbers do not matter',
            'Everyone ignored the agreement',
          ],
          right: 1,
          why: 'Seventy-five percent is a good start. The one miss is where you learn: maybe no one was named to write it that day.',
        },
      },
      { say: 'Now revise. Change rules that failed, add what was missing, and cut anything nobody used. Shorter is often better.' },
      { say: 'Keep a change log at the bottom: the date, what changed, and why. It shows members their feedback mattered, and it shows your work later.' },
      {
        say: 'A change log entry has three parts.',
        board: {
          title: 'A change log',
          lines: [
            'Date: 4 January',
            'Change: weekly call now rotates between two times',
            'Why: one member had calls at 11 PM her time',
          ],
        },
      },
      { say: 'Then share version 2 and ask for a clear yes. A simple “Reply ‘agreed’ or tell me what still needs to change” is enough.' },
      {
        code: {
          title: 'Ask for feedback on your draft',
          kind: 'write',
          prompt: 'Write the message you will send your group with the draft, in 4 to 7 sentences. Say it is a draft, ask at least two specific questions, offer a private way to reply, and give a reply date with a month name.',
          starter: 'Here is the agreement. Any comments?',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says it is a draft', uses: '\\bdraft\\b', flags: 'i' },
            { name: 'At least two questions', count: '\\?', min: 2 },
            { name: 'Offers a private or anonymous reply', uses: '\\b(private|privately|anonymous|anonymously|directly to me|one to one)\\b', flags: 'i' },
            { name: 'A reply date with a month name', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b' },
            { name: 'Does not ask “any comments”', lacks: 'any comments', flags: 'i' },
          ],
          hints: [
            'Start: “Thank you for your survey answers. Here is a first draft of our working agreement, built from them.”',
            'Then two specific questions, such as “Which rule would be hardest for you to keep?”, a private option, and “Please reply by 2 January.”',
          ],
          solution: 'Thank you for your survey answers. Attached is a first draft of our working agreement, built from what you told me. Which rule would be hardest for you to keep? Is any line unclear, or could it be read two ways? You can reply in the group chat or privately to me, whichever you prefer. Please reply by 2 January, and we will try the draft for one week after that.',
          review: 'Looks for a clear statement that it is a draft, specific questions, a private option and a date, in a warm, plain tone.',
          after: 'Specific questions and a private door. You will get far more honest answers than “any comments.”',
        },
      },
      {
        note: {
          prompt: 'Write the one rule in your draft you most expect to change after the trial, and why.',
          example: 'The reply time for chat. Two of us work shifts, so “same day” may be too fast.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask for feedback in writing, with specific questions, time to answer and a private option.',
      'Talk one to one with the quietest member; silence is not agreement.',
      'Try the draft for a week and keep a factual log, with a few simple counts.',
      'Revise, keep a dated change log, and ask the group for a clear yes to version 2.',
    ],
    words: [
      { term: 'trial', means: 'a short, agreed period of using something to see if it works' },
      { term: 'log', means: 'a dated record of what happened, written as it happens' },
      { term: 'change log', means: 'a list of changes to a document, each with a date and a reason' },
      { term: 'version', means: 'one numbered state of a document as it is revised' },
    ],
    homework: {
      deed: 'Get feedback, run a one-week trial, and write version 2',
      how: '1. Send your draft with specific questions, a private option and a reply date. 2. Talk one to one with the quietest member. 3. Use the agreement for one week and keep a four-column log. 4. Revise it into version 2 with a dated change log. 5. Share version 2 and ask each member to reply “agreed” or say what still needs to change.',
      link: 'https://www.atlassian.com/team-playbook/plays/working-agreements',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ib303-16',
    title: 'Your project: finish, show and talk about it',
    minutes: 13,
    goals: [
      'Finish the agreement and share it where the group will use it',
      'Describe the project in a résumé line and an interview story',
      'Choose what to learn next in cross-cultural work',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish the agreement, put it where it will be used, and learn to talk about it to an employer.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The final page, agreed by the group',
            'Put it where people will see it',
            'A résumé line and a portfolio page',
            'A two-minute interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Finish the page: version number, the date it was agreed, the members’ first names, and the review date. Then pin it where the group works.' },
      { say: 'A pinned message in the group chat, the top of a shared folder, or the first page of the project document. If no one sees it, no one keeps it.' },
      { say: 'Set the review for about three months, or when someone joins. Teams change, and a working agreement should change with them.' },
      {
        check: {
          ask: 'A new member joins your group a month later. What should happen with the agreement?',
          replies: [
            'Nothing; it was already agreed',
            'Walk her through it and ask what she would add or change',
            'Send it and ask her to sign',
            'Start a new one from scratch',
          ],
          right: 1,
          why: 'An agreement she had no part in is only a rule imposed on her. Asking her view keeps it shared, and she may see what the group missed.',
        },
      },
      { say: 'Now, showing your work. For a portfolio, keep the final page, the survey questions, the change log, and one paragraph on what you learned.' },
      { say: 'Protect people. Use first names or roles only, leave out anything personal from the survey, and ask the group before you show it outside.' },
      {
        say: 'A strong résumé line follows a simple pattern.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a strong verb: led, wrote, designed',
            'Say what you did and for whom',
            'Add a true result, with a number if you have one',
            'Example: Led a 5-person team across 3 time zones…',
            '…to write a working agreement; same-day summaries rose',
          ],
        },
      },
      { say: 'Only claim what is true. If the result was small, say it plainly. Employers check, and an honest small result is still a real result.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Responsible for team communication',
            'Wrote a working agreement adopted by a 4-person team in 2 countries',
            'Excellent cross-cultural skills',
            'Helped out with a group project',
          ],
          right: 1,
          why: 'It starts with a verb, says what was made and for whom, and gives true numbers. The others are vague claims a reader cannot check.',
        },
      },
      { say: 'Interviewers often ask: “Tell me about a time you worked with people different from you.” This project is your answer.' },
      {
        say: 'Tell it with the STAR method.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: the group and how it differed',
            'Task: what you set out to do',
            'Action: survey, draft, trial, revision',
            'Result: what changed, and what you learned',
          ],
        },
      },
      {
        lab: {
          title: 'A practice interview',
          at: 1,
          intro: 'Come to the interview table. Odette will play a hiring manager for a role on a global team. Answer with your project.',
          steps: [
            {
              do: 'Hear the question',
              see: 'Odette asks: “Tell me about a time you worked with people whose habits were different from yours. What did you do?”',
            },
            {
              do: 'Choose your opening',
              ask: 'Which opening is strongest?',
              replies: ['“My study group had members in three time zones, and our calls kept failing.”', '“I am very good with all cultures.”', '“I have traveled a lot.”'],
              right: 0,
              why: 'It starts the Situation with a real, specific group and problem. Claims about yourself without a story are hard to believe.',
            },
            {
              do: 'Give the result',
              ask: 'Which result is best?',
              replies: ['“Summaries went out the same day for six weeks, and a quiet member began to speak up.”', '“Everything was perfect after that.”', '“It went fine.”'],
              right: 0,
              why: 'A true, specific result is believable. “Perfect” sounds false, and “fine” tells the interviewer nothing.',
            },
          ],
          record: 'Write the result of your own project in one true sentence.',
          after: 'Specific, honest and short. That story will serve you in many interviews.',
        },
      },
      { say: 'What next? Keep a habit: when you join any new team, suggest a short working agreement in the first two weeks.' },
      {
        say: 'Ways to keep growing after this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'Start or continue a language, even 10 minutes a day',
            'Read Erin Meyer’s The Culture Map',
            'Volunteer with international students or new arrivals',
            'IB 304: taking a business into a new country',
          ],
        },
      },
      { say: 'Above all, stay curious. Every person you work with is more than their culture. Ask, listen, and adjust. That is the skill this class has taught.' },
      {
        code: {
          title: 'Your résumé line and STAR story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a blank line, then a STAR story in 4 to 7 sentences. Begin the résumé line with a strong verb, and give at least one number.',
          starter: 'Responsible for helping with team stuff.',
          tests: [
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Led|Wrote|Designed|Created|Organized|Built|Ran|Drafted|Coordinated)\\b' },
            { name: 'At least one number', uses: '\\d' },
            { name: 'Five to nine sentences in all', sentences: [5, 9] },
            { name: 'Mentions the steps (survey, draft, trial, feedback)', count: '\\b(survey|draft|trial|feedback)\\b', min: 2, flags: 'i' },
            { name: 'No vague “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Résumé line: “Led a 5-person volunteer team across 3 time zones to write and adopt a working agreement.”',
            'Story: Situation (the group), Task (the goal), Action (survey, draft, one-week trial, feedback), Result (one true change).',
          ],
          solution: 'Led a 5-person volunteer team across 3 time zones to write and adopt a one-page working agreement.\n\nOur club’s planning team was split between Chicago, London and Manila, and calls kept failing. I set out to agree on shared rules for how we talk and decide. I sent a short survey, wrote a draft, and asked each member for feedback, including one to one. We ran a one-week trial, and I changed the call time so it rotated. Meeting summaries then went out the same day for six weeks in a row.',
          review: 'Looks for a résumé line with a strong verb and a true number, and a STAR story with a clear situation, task, actions and an honest, specific result.',
          after: 'That is a line and a story you can use at your next interview.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what is the most important thing a working agreement does for a team that spans cultures?',
          look: ['shared', 'expectations', 'differences', 'written', 'fair', 'agree'],
          model: 'It turns hidden differences in how people work into shared, written expectations that everyone helped make. That stops small mix-ups from turning into blame, and it gives quieter or distant members an equal voice.',
        },
      },
      { pause: 'Any last questions, about the project or the class? Ask me anything.' },
    ],
    recap: [
      'Finish the page with a version, date and review date, and pin it where the group works.',
      'Show the work with first names only, and ask the group first.',
      'Use a résumé line with a strong verb and a true number, and a STAR story.',
      'Keep learning: a language, The Culture Map, volunteering, and IB 304.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work kept to show others' },
      { term: 'STAR method', means: 'Situation, Task, Action, Result: a way to tell a work story in an interview' },
      { term: 'behavioral question', means: 'an interview question about what you actually did in a past situation' },
      { term: 'review date', means: 'the date a team agrees to look at a document again and update it' },
    ],
    homework: {
      deed: 'Finish and pin your working agreement; write your résumé line and STAR story',
      how: '1. Add the version, the agreed date, first names and a review date to the final page. 2. Pin it where your group works, and screenshot it. 3. Write your résumé line and a STAR story. 4. Say the story aloud in under two minutes and record it on your phone. 5. Save the page, the change log and the story in one folder.',
      link: 'https://www.careeronestop.org/JobSearch/Interview/interview-tips.aspx',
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
  {
    ask: 'Two offices blame each other for missed dates. Before you look for a cultural cause, what should you check first?',
    replies: [
      'Which country is more polite',
      'Ordinary causes: time zones, tools, unclear process and who owns what',
      'Each person’s personality type',
      'Which office is larger',
    ],
    right: 1,
    why: 'Process, tools, time and ownership explain many conflicts. Check them first, then treat culture as a hypothesis to test, not a verdict.',
  },
  {
    ask: 'Your manager, who tends to give feedback gently, says your report “might benefit from a little more data.” What is the safest reading?',
    replies: [
      'It is optional; ignore it',
      'She is unhappy with you as a person',
      'She wants a shorter report',
      'It is likely a real request; add the data and confirm',
    ],
    right: 3,
    why: 'Downgraded feedback can carry a firm request. Treat it as real, act on it, and check with her if unsure.',
  },
  {
    ask: 'You chair a call across London and São Paulo. You ask, “Any thoughts?” and no one speaks for two seconds. What should you do?',
    replies: [
      'Wait a few more seconds, then invite someone by name, kindly',
      'Move on at once; silence means yes',
      'Answer the question yourself',
      'End the call early',
    ],
    right: 0,
    why: 'Second-language speakers often need a moment to form an answer. A longer pause and a gentle invitation by name bring in voices that fast talk shuts out.',
  },
  {
    ask: 'A supplier will cut its price if you pay in 15 days instead of 60. Paying early costs you little. What negotiating idea is this?',
    replies: [
      'Splitting the difference',
      'Opening with an extreme demand',
      'Trading an issue that is cheap for you and valuable to them',
      'Revealing your reservation point',
    ],
    right: 2,
    why: 'Each side values issues differently. Giving what costs you little in return for what you value creates value for both sides.',
  },
  {
    ask: 'An employee sent abroad is doing well at work but feels tired, irritable and homesick three months in. What is the most likely explanation?',
    replies: [
      'He has the wrong skills for the job',
      'He should be sent home at once',
      'He is being dishonest about the work',
      'An ordinary low point in adjusting, often called culture shock',
    ],
    right: 3,
    why: 'A dip a few months in is common. Support, a local buddy and family help usually see a person through it; it is not a sign of failure.',
  },
  {
    ask: 'What makes a structured interview fairer across cultures?',
    replies: [
      'It lets each panelist ask what they like',
      'The same job-related questions for everyone, scored against set anchors',
      'It rewards the most confident speaker',
      'It skips questions about past work',
    ],
    right: 1,
    why: 'Same questions and anchored scores judge the content of answers, not a style of self-promotion that varies by culture.',
  },
  {
    ask: 'In a RACI chart for one task, how many people should be marked Accountable?',
    replies: ['Exactly one', 'Everyone on the team', 'Two, to share the load', 'None; the manager decides later'],
    right: 0,
    why: 'One accountable owner makes it clear who decides and who answers for the result. Shared accountability often means no one acts.',
  },
  {
    ask: 'A customs officer hints that a small cash payment would release your shipment today. What should you do?',
    replies: [
      'Pay, since it is small',
      'Have a local agent pay it',
      'Decline, keep a record, and contact your legal or compliance team',
      'Pay and record it as a fee',
    ],
    right: 2,
    why: 'Facilitation payments are illegal under the UK Bribery Act and banned by many firms. Paying through an agent is still paying. Safety first if threatened, then report.',
  },
  {
    ask: 'You draft a working agreement for your group. How do you get honest feedback from a member who avoids open criticism?',
    replies: [
      'Ask in the group call whether everyone agrees',
      'Assume silence means yes',
      'Send it and ask for signatures',
      'Ask specific questions in writing, with time and a private way to reply',
    ],
    right: 3,
    why: 'Specific, written, private questions make it easy to name a problem. Silence or a polite yes in a group often hides real concerns.',
  },
  {
    ask: 'Which résumé line best describes a cross-cultural project?',
    replies: [
      'Excellent with all cultures',
      'Led a 5-person team in 3 time zones to write and adopt a working agreement',
      'Responsible for communication',
      'Worked on a team',
    ],
    right: 1,
    why: 'A strong verb, what was done, for whom, and true numbers. The others are vague claims an employer cannot check.',
  },
];
