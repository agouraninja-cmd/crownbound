// GERM 302 — Conversation & Culture. Professor Emre Aydemir, the Stammtisch
// Room, the German House (Manytongues, the Language Campus). The room speaks
// de-DE. The eighth German class: sounding like yourself. du and Sie and how the
// switch is offered and accepted; the little words doch, mal, ja, halt and a
// handful of idioms; Germany, Austria and Switzerland, three homes of German
// (greetings, words, a few habits of grammar); and one whole conversation at the
// Stammtisch, with the phrases for when you get stuck. The stations: the
// demonstration table (0), the newspaper rack with Frau Seidel (1), the
// stammtisch table with Uwe (2).
//
// Pronunciation lines ("say") follow GERM 101: stressed syllable in capitals,
// ah eh ee oh oo for the vowels, "uh" for the weak final -e and -er, hh for the
// soft ch of "ich", kh for the hard ch of "Bach", EW for ü and UH for ö. The
// shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ302-1',
    title: 'Wollen wir uns duzen? Offering and accepting the du',
    minutes: 13,
    goals: [
      'Choose du or Sie for a person and a place',
      'Offer, accept or politely turn down the du',
      'Keep the forms matched: du with dich and dein, Sie with Ihnen and Ihr',
    ],
    steps: [
      {
        say: 'Guten Abend! Welcome to GERM 302. Uwe is at the stammtisch, and he says du to everyone. Today you learn when you may do the same.',
        board: {
          title: 'GERM 302 · Lesson 1: Wollen wir uns duzen?',
          lines: [
            'Who gets du, and who gets Sie',
            'Who offers the du, and how',
            'Saying yes, or politely no',
            'Do not mix the two',
          ],
        },
      },
      { say: 'You have known du and Sie since GERM 101. The rule you know is the easy half. The hard half is the moment of the switch.' },
      {
        say: 'Look at the board. Du is for people close to you or at your level. Sie is for distance, and it is always safe.',
        board: {
          title: 'Du or Sie?',
          lines: [
            'du: family, friends, children, classmates',
            'du: clubs, online, many workplaces, a stammtisch',
            'Sie: strangers, shops, offices, customers',
            'Sie: older people, a boss, until you agree',
            'When in doubt: Sie. Nobody is offended by Sie.',
          ],
        },
      },
      { say: 'Workplaces differ. A start-up may use du from the first day. A bank or a ministry may not for years. Listen to how people speak to each other.' },
      {
        say: 'The switch has a custom. Usually the older person, the one with more rank, or the host offers the du. The younger person waits to be asked.',
        board: {
          title: 'Offering the du',
          lines: [
            'Wollen wir uns duzen?',
            'Wir können uns gern duzen.',
            'Darf ich Ihnen das Du anbieten? (very polite)',
            'Ich bin Anna. (and a handshake)',
          ],
        },
      },
      { phrase: { text: 'Wollen wir uns duzen?', say: 'VOL-en veer OONS DOOT-sen', means: 'Shall we use du?' } },
      { phrase: { text: 'Darf ich Ihnen das Du anbieten?', say: 'dahrf ihh EE-nen dahs DOO AHN-bee-ten', means: 'May I offer you the du?' } },
      { speak: { text: 'Gern! Ich bin Tom.', say: 'GAIRN! ihh bin TOM', means: 'Gladly! I am Tom.' } },
      {
        say: 'To accept, say Gern or Sehr gern, and give your first name. From then on it is du, for good. There is almost no way back.',
        board: {
          title: 'Saying yes or no',
          lines: [
            'Yes: Gern! Ich bin … / Sehr gern, ich heiße …',
            'No: Ich bleibe lieber beim Sie, wenn das okay ist.',
            'Or: Bleiben wir lieber beim Sie?',
            'After the du, drink to it: Prost!',
          ],
        },
      },
      { say: 'Declining is allowed, and plenty of people do it. A calm, friendly Ich bleibe lieber beim Sie is polite, not rude.' },
      { speak: { text: 'Ich bleibe lieber beim Sie, wenn das okay ist.', say: 'ihh BLY-buh LEE-buh bime ZEE, ven dahs oh-KAY ist', means: 'I would rather stay with Sie, if that is okay.' } },
      {
        check: {
          ask: 'You are 20 and your professor is 55. At a party she says: Wir können uns gern duzen. What do you answer?',
          replies: ['Nein, bitte nicht!', 'Sehr gern, ich bin Mia.', 'Frau Professor, was machen Sie?'],
          right: 1,
          why: 'She offered, so you can accept: Sehr gern, and your first name. Now it is du, in both directions. A refusal would be a choice, but a harsh one.',
        },
      },
      {
        say: 'Now the forms. Switch the whole sentence, not one word. The verb, the pronoun and the possessive all change together.',
        board: {
          title: 'Du and Sie: the whole sentence',
          lines: [
            'Wie heißt du? / Wie heißen Sie?',
            'Kommst du mit? / Kommen Sie mit?',
            'Kannst du mir helfen? / Können Sie mir helfen?',
            'dein, dir, dich / Ihr, Ihnen, Sie',
            'Komm! / Kommen Sie! · plural friends: ihr',
          ],
        },
      },
      { say: 'Sie also takes capitals: Sie, Ihnen, Ihr. And with Sie you add the title and last name: Frau Weber, Herr Becker. Never Frau Anna.' },
      { say: 'The mix is the trap. Wie heißt Sie? is wrong, and so is Kommen du? Choose a side at the start of the sentence and stay on it.' },
      { speak: { text: 'Wollen wir uns duzen?', say: 'VOL-en veer OONS DOOT-sen', means: 'Shall we use du?' } },
      { phrase: { text: 'Wie heißt du?', say: 'vee HYSST doo', means: 'What is your name? (du)' } },
      { phrase: { text: 'Wie heißen Sie?', say: 'vee HY-sen zee', means: 'What is your name? (Sie)' } },
      {
        check: {
          ask: 'You meet your friend’s grandmother. She is 80 and you have never met. Which question fits?',
          replies: ['Wie geht es dir?', 'Wie geht’s dir, Oma?', 'Wie geht es Ihnen?'],
          right: 2,
          why: 'A stranger and an elderly person get Sie. Wie geht es Ihnen? is the safe form until she says Du, and many grandmothers do that soon.',
        },
      },
      {
        say: 'One more custom: Brüderschaft trinken. Two people link arms, drink and say du. Today most just raise a glass, but you may still see it.',
      },
      {
        lab: {
          title: 'Du or Sie at the stammtisch',
          at: 2,
          intro: 'Come to the stammtisch table. Uwe is here with his regulars. Choose how to speak to each person who comes by.',
          steps: [
            { do: 'Sit down at the table', see: 'Uwe grins: Setz dich! Wir sagen alle du. Everyone here says du. In this room you may say du back.' },
            {
              do: 'A waiter you do not know brings the beer',
              ask: 'How do you thank a stranger who serves you?',
              replies: ['Danke, kannst du das bitte so lassen?', 'Danke schön, könnten Sie mir noch Wasser bringen?', 'Hey, was machst du?'],
              right: 1,
              why: 'A waiter is a stranger doing a job, so Sie is the safe choice. The first and third replies say du to a stranger.',
            },
            { do: 'An older regular, Herr Brandt, sits down', see: 'He says Guten Abend and nothing about du. You say Guten Abend, Herr Brandt and wait. If he offers the du, you accept.' },
            {
              do: 'Uwe says: Ich bin Uwe, und du?',
              ask: 'Which reply sounds natural at this table?',
              replies: ['Ich bin Sam, freut mich.', 'Mein Name ist Sam, sehr erfreut.', 'Ich bin Sam, und Sie?'],
              right: 0,
              why: 'Uwe used du and his first name, so you do the same: Ich bin Sam, freut mich. Sehr erfreut is stiffly formal, and Sie would sound cold.',
            },
          ],
          record: 'Write three people you know and whether you would say du or Sie to each, and why.',
          after: 'Watch who offers, accept with a name, and keep the whole sentence on one side. That is the rule in real life.',
        },
      },
      { translate: { ask: 'Write in German: Shall we use du? (the offer)', accept: ['Wollen wir uns duzen?', 'wollen wir uns nicht duzen', 'sollen wir uns duzen', 'duzen wir uns', 'können wir uns duzen', 'koennen wir uns duzen', 'wir können uns duzen', 'wir können uns gern duzen', 'wir koennen uns duzen', 'wir koennen uns gern duzen', 'wollen wir du sagen', 'sagen wir du'], hint: 'Wollen wir uns …' } },
      { translate: { ask: 'Write in German: What is your name? (to a friend)', accept: ['Wie heißt du?', 'wie heisst du', 'wie heißt du denn', 'wie ist dein name'], hint: 'Wie heißt …' } },
      { translate: { ask: 'Write in German: Can you help me? (to your boss, formal)', accept: ['Können Sie mir helfen?', 'koennen sie mir helfen', 'könnten sie mir helfen', 'koennten sie mir helfen', 'können sie mir bitte helfen', 'koennen sie mir bitte helfen', 'könnten sie mir bitte helfen', 'koennten sie mir bitte helfen'], hint: 'Können … Sie … ?' } },
      {
        listen: {
          text: 'Wir können uns gern duzen.',
          ask: 'What is she offering?',
          replies: ['To meet tomorrow', 'To use first names and du', 'To pay for the coffee'],
          right: 1,
          why: 'Duzen is to say du to someone. Wir können uns gern duzen means we can use du with each other, gladly. It is an offer, not a plan.',
        },
      },
      {
        explain: {
          ask: 'Explain who usually offers the du, and what you say to accept or to decline.',
          look: ['older', 'host', 'Gern', 'Sie'],
          model: 'Usually the older person, the higher rank or the host offers. You accept with Gern and your first name. To decline: Ich bleibe lieber beim Sie, politely.',
        },
      },
      { pause: 'Fragen? Any questions about du, Sie or the switch? Hold V to talk, or type it.' },
      { say: 'In any new setting this week, listen first. Who says du? Who says Sie? Your ear will tell you the rule of that room.' },
    ],
    recap: [
      'Du for family, friends, children and peers; Sie for strangers, offices, older people and bosses. When in doubt: Sie.',
      'The older person, the higher rank or the host usually offers: Wollen wir uns duzen? You accept with Gern and a first name.',
      'You may decline kindly: Ich bleibe lieber beim Sie, wenn das okay ist. After the du, it stays du.',
      'Switch the whole sentence: verb, pronoun, possessive. Sie takes capitals and Frau or Herr with the last name; du takes first names.',
    ],
    words: [
      { term: 'duzen', means: 'to say du to someone', say: 'DOOT-sen' },
      { term: 'siezen', means: 'to say Sie to someone', say: 'ZEET-sen' },
      { term: 'Wollen wir uns duzen?', means: 'Shall we use du?', say: 'VOL-en veer OONS DOOT-sen' },
      { term: 'das Du anbieten', means: 'to offer the du', say: 'dahs DOO AHN-bee-ten' },
      { term: 'gern', means: 'gladly', say: 'GAIRN' },
      { term: 'Ich bleibe lieber beim Sie.', means: 'I would rather stay with Sie.', say: 'ihh BLY-buh LEE-buh bime ZEE' },
      { term: 'Wie heißt du?', means: 'What is your name? (du)', say: 'vee HYSST doo' },
      { term: 'Wie heißen Sie?', means: 'What is your name? (Sie)', say: 'vee HY-sen zee' },
      { term: 'Ihnen', means: 'you (Sie, to / for)', say: 'EE-nen' },
      { term: 'dir', means: 'you (du, to / for)', say: 'DEER' },
      { term: 'Brüderschaft trinken', means: 'to drink to the du', say: 'BREW-duh-shahft TRIN-ken' },
      { term: 'der Chef, die Chefin', means: 'the boss', say: 'dair SHEF, dee SHEF-in' },
    ],
    homework: {
      deed: 'Write down how you would greet six people in German, du or Sie',
      how: 'Make a list of six real people or roles in your life: a friend, a teacher, a clerk, a neighbor, a boss, a child. For each, write the du or Sie question Wie geht es dir? or Wie geht es Ihnen? and say it aloud. Then practice offering and accepting the du with a partner or a mirror.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ302-2',
    title: 'Doch, mal, ja, halt: the little words, and idioms',
    minutes: 14,
    goals: [
      'Answer a negative question with doch',
      'Soften a request with mal and give it color with doch, ja and halt',
      'Understand five common idioms and what they really mean',
    ],
    steps: [
      {
        say: 'Guten Abend! Listen to Uwe for one minute and you hear a pattern: doch, mal, ja, halt. Tiny words, and they make German sound like German.',
        board: {
          title: 'GERM 302 · Lesson 2: Little words',
          lines: [
            'doch: yes to a no, and an urge',
            'mal: a gentle request',
            'ja, halt: shared facts and shrugs',
            'Idioms: Daumen drücken, Bahnhof…',
          ],
        },
      },
      { say: 'These are called particles. In the middle of a sentence they do not change the facts. They change the feeling. They are small, and hard to translate.' },
      {
        say: 'First doch, and its job as an answer. Someone asks a negative question. If your answer is a yes, German uses doch instead of ja.',
        board: {
          title: 'Doch as an answer',
          lines: [
            'Hast du keine Zeit? (Do you have no time?)',
            'Doch, ich habe Zeit. (Yes, I do.)',
            'Nein, ich habe keine Zeit. (No, I do not.)',
            'doch = “yes, contrary to the no in your question”',
          ],
        },
      },
      { phrase: { text: 'Hast du keine Zeit? – Doch!', say: 'hahst doo KY-nuh TSITE? – DOKH', means: 'Do you have no time? – Yes, I do!' } },
      {
        check: {
          ask: 'Du kommst nicht mit? You are coming after all. What do you answer?',
          replies: ['Ja, ich komme nicht.', 'Nein, ich komme.', 'Doch, ich komme mit.'],
          right: 2,
          why: 'The question is negative and your answer is a yes, so you contradict it with doch. Ja would agree with the nicht, and Nein, ich komme is confused.',
        },
      },
      {
        say: 'Doch also appears in the middle of a sentence. There it softens a request, or reminds someone of something they already know.',
        board: {
          title: 'Doch inside a sentence',
          lines: [
            'Komm doch mit! (Come along, why not!)',
            'Das weißt du doch. (You know that, after all.)',
            'Das ist doch klar. (That is obvious, isn’t it?)',
          ],
        },
      },
      { phrase: { text: 'Komm doch mit!', say: 'kom dokh MIT', means: 'Come along, why don’t you!' } },
      { say: 'Say it with a warm, friendly voice, and the doch turns an order into an invitation. Without the doch it sounds like a command.' },
      { speak: { text: 'Komm doch mit!', say: 'kom dokh MIT', means: 'Come along, why don’t you!' } },
      {
        say: 'Now mal. It means just or for a moment, and it makes a request lighter. Helfen Sie mir mal is softer than Helfen Sie mir.',
        board: {
          title: 'Mal: a gentle request',
          lines: [
            'Kannst du mir mal helfen?',
            'Komm mal her.',
            'Schau mal! (Look!)',
            'Probier mal. (Just try it.)',
          ],
        },
      },
      { speak: { text: 'Kannst du mir mal helfen?', say: 'kahnst doo meer mahl HEL-fen', means: 'Could you help me for a moment?' } },
      { say: 'Then ja and halt. Ja, unstressed, says we both know this. Halt is a shrug: just that way. Halt is heard more in the south, eben in the north.' },
      {
        say: 'Ja can also show surprise. Look at the board: it can mean as you know, or how nice, depending on the sentence and the voice.',
        board: {
          title: 'Ja and halt',
          lines: [
            'Das ist ja toll! (How great!)',
            'Du weißt ja, wie das ist. (You know how it is.)',
            'Das ist halt so. (That is just how it is.)',
            'Es regnet halt. (It is raining, what can you do.)',
          ],
        },
      },
      { say: 'Das ist ja toll! shows pleased surprise. Du weißt ja, wie das ist asks for a shared understanding: you know how it is.' },
      { phrase: { text: 'Das ist ja toll!', say: 'dahs ist yah TOL', means: 'Oh, that is great!' } },
      { phrase: { text: 'Das ist halt so.', say: 'dahs ist hahlt ZOH', means: 'That is just how it is.' } },
      { speak: { text: 'Das ist halt so.', say: 'dahs ist hahlt ZOH', means: 'That is just how it is.' } },
      {
        check: {
          ask: 'Which sentence sounds like a gentle request?',
          replies: ['Hilf mir!', 'Hilf mir mal!', 'Hilf mir halt!'],
          right: 1,
          why: 'Mal makes the order light: just help me for a moment. Hilf mir! is a plain command, and halt would sound like a shrug, not a request.',
        },
      },
      {
        say: 'Last, idioms. They are fixed phrases, and the literal meaning is usually silly. Learn five common ones as whole sentences.',
        board: {
          title: 'Five idioms',
          lines: [
            'Ich drücke dir die Daumen. = I’m rooting for you.',
            'Ich verstehe nur Bahnhof. = It’s all Greek to me.',
            'Das ist mir Wurst. = I don’t care.',
            'Das ist nicht mein Bier. = Not my problem.',
            'Schwein gehabt! = Lucky me! / Lucky you!',
          ],
        },
      },
      { say: 'Daumen drücken is pressing your thumbs. Germans say it before an exam or an interview. Bahnhof, the train station, is the thing you cannot follow.' },
      { phrase: { text: 'Ich drücke dir die Daumen.', say: 'ihh DREW-kuh deer dee DOW-men', means: 'I’ll keep my fingers crossed for you.' } },
      { say: 'Do not translate an idiom word for word. Learn it with its meaning, and use it whole, the way you would say it is raining cats and dogs.' },
      { speak: { text: 'Ich verstehe nur Bahnhof.', say: 'ihh fair-SHTAY-uh noor BAHN-hohf', means: 'It’s all Greek to me.' } },
      {
        lab: {
          title: 'Uwe talks',
          at: 2,
          intro: 'Come to the stammtisch table. Uwe tells a story, and the little words fall everywhere. Catch each one as it goes by.',
          steps: [
            { do: 'Uwe: Das ist doch klar!', see: 'He says it with a little shrug. It is obvious, he says, as if you should know. Doch here reminds you, with a smile.' },
            {
              do: 'Uwe: Hast du kein Bier? – He raises a full glass',
              ask: 'His glass is full. What does he answer?',
              replies: ['Ja, ich habe keins.', 'Doch, ich habe eins.', 'Nein, ich habe eins.'],
              right: 1,
              why: 'The question was negative, and the answer is a yes: he has one. So Doch, ich habe eins. Nein would deny it, and Ja would agree with the keins.',
            },
            { do: 'Uwe: Er hat die Prüfung bestanden. Schwein gehabt!', see: 'He taps the table. Schwein gehabt, literally had pig, means: what a lucky break!' },
            {
              do: 'Uwe: Mein Chef redet von Zahlen. Ich verstehe nur Bahnhof.',
              ask: 'What does Uwe mean?',
              replies: ['He cannot follow the numbers', 'He is at a train station', 'He wants to go home by train'],
              right: 0,
              why: 'Nur Bahnhof is the idiom: I understand nothing of it. It has nothing to do with trains, just as it’s all Greek to me has nothing to do with Greece.',
            },
          ],
          record: 'Write one sentence with doch, one with mal and one with ja or halt, about your own day, in German.',
          after: 'You hear them now. A little word placed well is the difference between a textbook sentence and real German.',
        },
      },
      { translate: { ask: 'Write in German: Come along! (friendly, with doch)', accept: ['Komm doch mit!', 'kommt doch mit', 'kommen sie doch mit'], hint: 'Komm … mit' } },
      { translate: { ask: 'Write in German: Can you help me for a moment? (du, with mal)', accept: ['Kannst du mir mal helfen?', 'kannst du mal helfen', 'kannst du mir bitte mal helfen', 'kannst du mir mal kurz helfen', 'kannst du mir kurz mal helfen', 'könntest du mir mal helfen', 'koenntest du mir mal helfen', 'könntest du mir bitte mal helfen', 'koenntest du mir bitte mal helfen'], hint: 'Kannst du … helfen' } },
      {
        listen: {
          text: 'Ich drücke dir die Daumen!',
          ask: 'What does the speaker mean?',
          replies: ['I am rooting for you', 'I am going to hit you', 'I will bring you a thumb'],
          right: 0,
          why: 'Daumen drücken is the German fingers-crossed. The speaker wishes you luck, before an exam or a meeting.',
        },
      },
      {
        note: {
          prompt: 'Write the doch, mal, ja, halt rule that was hardest for you, in your own words, with a sentence of your own.',
          example: 'doch answers a negative question when the answer is yes: Hast du keinen Hunger? Doch!',
        },
      },
      { pause: 'Fragen? Any questions about particles or idioms? Hold V to talk, or type it.' },
      { say: 'Do not use them all at once. Pick one particle a week, listen for it everywhere, then try it once a day. Native speakers learned them the same way.' },
    ],
    recap: [
      'Doch answers a negative question with a yes: Hast du keine Zeit? Doch! Inside a sentence it adds an urge or a reminder: Komm doch mit.',
      'Mal softens a request: Kannst du mir mal helfen? Ja says as you know or how nice; halt shrugs: Das ist halt so.',
      'Inside a sentence, particles change the feeling, not the facts. They are small and usually have no direct English word.',
      'Idioms are whole phrases: Daumen drücken, nur Bahnhof verstehen, Das ist mir Wurst, nicht mein Bier, Schwein gehabt.',
    ],
    words: [
      { term: 'doch', means: 'yes (to a no); but, after all', say: 'DOKH' },
      { term: 'mal', means: 'just, for a moment (softener)', say: 'MAHL' },
      { term: 'ja', means: 'you know; wow (particle)', say: 'YAH' },
      { term: 'halt', means: 'just (that is how it is)', say: 'HAHLT' },
      { term: 'eben', means: 'just (northern halt)', say: 'AY-ben' },
      { term: 'die Daumen drücken', means: 'to keep fingers crossed', say: 'dee DOW-men DREW-ken' },
      { term: 'nur Bahnhof verstehen', means: 'to not understand a thing', say: 'noor BAHN-hohf fair-SHTAY-en' },
      { term: 'Das ist mir Wurst.', means: 'I don’t care.', say: 'dahs ist meer VOORST' },
      { term: 'Das ist nicht mein Bier.', means: 'That is not my problem.', say: 'dahs ist nihht mine BEER' },
      { term: 'Schwein gehabt!', means: 'lucky!', say: 'SHVINE guh-HAHPT' },
      { term: 'klar', means: 'clear, obvious', say: 'KLAHR' },
      { term: 'toll', means: 'great', say: 'TOL' },
    ],
    homework: {
      deed: 'Listen to ten minutes of German and tally the little words',
      how: 'Play a short episode of Easy German, or any German interview. With paper and pencil, make a tally: every doch, mal, ja, halt and eben you hear. Write down three sentences where one of them appeared, and say each aloud.',
      link: 'https://www.easygerman.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ302-3',
    title: 'Germany, Austria, Switzerland: three homes of German',
    minutes: 14,
    goals: [
      'Greet people the way each of the three countries does',
      'Recognize a handful of words that differ in Germany, Austria and Switzerland',
      'Know what is standard German and what is dialect, and what to expect as a visitor',
    ],
    steps: [
      {
        say: 'Guten Tag, Grüß Gott, grüezi! Frau Seidel has newspapers from three countries today. German is spoken in all three, and it is not the same in each.',
        board: {
          title: 'GERM 302 · Lesson 3: Three homes of German',
          lines: [
            'Germany, Austria, Switzerland',
            'Greetings in each',
            'Words that change from place to place',
            'Standard German and dialect',
          ],
        },
      },
      { say: 'German is official in Germany, Austria, Switzerland, Liechtenstein and Luxembourg, and in eastern Belgium and South Tyrol in northern Italy.' },
      {
        say: 'Look at the board. A quick sketch of the three homes. The capitals and the money are the first things any visitor needs.',
        board: {
          title: 'Three countries',
          lines: [
            'Deutschland: Berlin · 16 Bundesländer · euro',
            'Österreich: Wien · 9 Bundesländer · euro',
            'die Schweiz: Bern · 26 Kantone · Franken (CHF)',
            'Switzerland has four national languages:',
            'Deutsch, Französisch, Italienisch, Rätoromanisch',
          ],
        },
      },
      { say: 'Say where you come from with aus: aus Deutschland, aus Österreich, aus der Schweiz. It is die Schweiz, and aus takes the dative: der.' },
      { phrase: { text: 'Ich komme aus Österreich.', say: 'ihh KOM-uh ows UHS-tuh-ryhh', means: 'I come from Austria.' } },
      { phrase: { text: 'Ich komme aus der Schweiz.', say: 'ihh KOM-uh ows dair SHVITES', means: 'I come from Switzerland.' } },
      {
        say: 'Greetings change on the way south. In the north you may hear Moin all day. In Bavaria and Austria it is Grüß Gott, and in Switzerland, grüezi.',
        board: {
          title: 'Hello and goodbye',
          lines: [
            'Deutschland: Guten Tag · Moin (north) · Tschüss',
            'Bayern, Österreich: Grüß Gott · Servus',
            'Servus means both hello and goodbye',
            'Schweiz: Grüezi · Adieu · Ciao',
          ],
        },
      },
      { speak: { text: 'Ich komme aus Deutschland.', say: 'ihh KOM-uh ows DOYTCH-lahnt', means: 'I come from Germany.' } },
      { phrase: { text: 'Grüß Gott!', say: 'GREWSS GOT', means: 'Hello! (Bavaria, Austria)' } },
      { phrase: { text: 'Grüezi!', say: 'GREW-uh-tsee', means: 'Hello! (Switzerland)' } },
      { speak: { text: 'Servus!', say: 'ZER-voos', means: 'Hello! / Goodbye! (Austria, Bavaria)' } },
      { speak: { text: 'Moin!', say: 'MOYN', means: 'Hi! (northern Germany)' } },
      {
        check: {
          ask: 'You walk into a small bakery in Vienna. What do you say?',
          replies: ['Moin!', 'Grüß Gott!', 'Merci beaucoup!'],
          right: 1,
          why: 'In Austria Grüß Gott or Guten Tag fits. Moin is northern German, and Merci beaucoup is French thanks, not a hello in Vienna.',
        },
      },
      {
        say: 'Words differ too. The same thing may have three names. All of them are good German, and you will hear the local one in a shop.',
        board: {
          title: 'One thing, three names',
          lines: [
            'Germany · Austria · Switzerland',
            'Tomate · Paradeiser · Tomate',
            'Kartoffel · Erdapfel · Kartoffel',
            'Januar · Jänner · Januar',
            'Fahrrad · Fahrrad · Velo (bicycle)',
          ],
        },
      },
      { say: 'Many are food. Eis is ice cream in Germany and Austria, Glace in Switzerland. Austria says Marille for apricot. The Swiss say Billett for ticket.' },
      {
        say: 'Time speaks locally too. In parts of southern and eastern Germany and in Austria, viertel drei means a quarter of the way to three: 2:15, not 2:45.',
        board: {
          title: 'The quarter hours',
          lines: [
            'halb drei = 2:30 (everywhere)',
            'viertel drei = 2:15 (south and east, Austria)',
            'dreiviertel drei = 2:45 (south and east, Austria)',
            'Elsewhere: Viertel nach zwei / Viertel vor drei',
          ],
        },
      },
      { say: 'One grammar habit: in the south, Austria and Switzerland people say ich bin gesessen for I sat. The north says ich habe gesessen.' },
      {
        check: {
          ask: 'On a tram in Zürich an inspector asks for your Billett. What does he want to see?',
          replies: ['Your ID card', 'Your ticket', 'Your bill'],
          right: 1,
          why: 'Billett is the Swiss word for a ticket. Germany usually says Fahrkarte, and the Rechnung is the bill.',
        },
      },
      {
        say: 'The biggest surprise: in German Switzerland people speak Schweizerdeutsch, dialects unlike the German you know. They write standard German.',
      },
      { say: 'A Swiss person will usually switch to Hochdeutsch, standard German, if you do not follow the dialect. Do not be shy to ask.' },
      { say: 'Swiss spelling drops the ß altogether and writes ss. So Straße becomes Strasse there. Same word, same sound, just spelled with ss.' },
      {
        lab: {
          title: 'Three front pages',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has laid out three front pages. Guess where each one was printed.',
          steps: [
            { do: 'Read the first page’s date line', see: 'Wien, 12. Jänner. The month is Jänner, not Januar. That is the Austrian word, so this paper is printed in Austria.' },
            {
              do: 'Read the price on the second page',
              ask: 'It reads: CHF 4.50. Where was it printed?',
              replies: ['Germany', 'Switzerland', 'Austria'],
              right: 1,
              why: 'CHF stands for Swiss francs. Germany and Austria use the euro.',
            },
            { do: 'Read a headline on the third page', see: 'A story on a village festival in Bayern, with Grüß Gott in the caption. That is the Bavarian greeting, and it points to the south.' },
            {
              do: 'Frau Seidel asks: Wie spät ist es? and points at the clock',
              ask: 'A Viennese guest says: viertel drei. What time?',
              replies: ['2:45', '2:15', '3:15'],
              right: 1,
              why: 'In Austria viertel drei is a quarter toward three: 2:15. Dreiviertel drei would be 2:45.',
            },
          ],
          record: 'Write three words that differ in the three countries, and one greeting for each country.',
          after: 'A date, a currency and a greeting tell you where a page was printed. Real readers do this without thinking.',
        },
      },
      { translate: { ask: 'Write in German: I come from Switzerland.', accept: ['Ich komme aus der Schweiz.', 'ich bin aus der schweiz'], hint: 'Ich komme aus der …' } },
      { translate: { ask: 'Write the Austrian word for January.', accept: ['Jänner', 'jaenner'], hint: 'It begins with J and has an ä.' } },
      {
        listen: {
          text: 'Grüezi, ein Billett nach Bern, bitte.',
          ask: 'What did the traveler ask for?',
          replies: ['A ticket to Bern', 'A room in Bern', 'A map of Bern'],
          right: 0,
          why: 'Grüezi is a Swiss hello, Billett is a ticket, nach Bern says the destination. So a ticket to Bern, please.',
        },
      },
      {
        explain: {
          ask: 'Explain what a visitor to Switzerland should expect about spoken and written German there.',
          look: ['dialect', 'Schweizerdeutsch', 'Hochdeutsch', 'write'],
          model: 'People speak Swiss German dialects, but write standard German. Ask, and they will usually switch to Hochdeutsch. They write ss for ß.',
        },
      },
      { pause: 'Fragen? Any questions about the three countries? Hold V to talk, or type it.' },
      { say: 'You learn one German, and then you learn its neighbors. A trip to any of the three will feel familiar, and a little different.' },
    ],
    recap: [
      'German is spoken in Germany (Berlin, euro), Austria (Wien, euro) and Switzerland (Bern, Franken), with Liechtenstein too.',
      'Greetings: Moin in the north, Grüß Gott and Servus in Bavaria and Austria, Grüezi in Switzerland. Servus is also goodbye.',
      'Words differ: Paradeiser, Erdapfel and Jänner in Austria; Velo, Billett and Glace in Switzerland. Viertel drei is 2:15 in the south and east.',
      'Switzerland speaks dialect and writes standard German with ss for ß. Most people will switch to Hochdeutsch if you ask.',
    ],
    words: [
      { term: 'Deutschland', means: 'Germany', say: 'DOYTCH-lahnt' },
      { term: 'Österreich', means: 'Austria', say: 'UHS-tuh-ryhh' },
      { term: 'die Schweiz', means: 'Switzerland', say: 'dee SHVITES' },
      { term: 'Grüß Gott', means: 'hello (Bavaria, Austria)', say: 'GREWSS GOT' },
      { term: 'Grüezi', means: 'hello (Switzerland)', say: 'GREW-uh-tsee' },
      { term: 'Servus', means: 'hello and goodbye (south)', say: 'ZER-voos' },
      { term: 'Moin', means: 'hi (northern Germany)', say: 'MOYN' },
      { term: 'der Paradeiser', means: 'tomato (Austria)', say: 'dair pah-rah-DY-zuh' },
      { term: 'der Jänner', means: 'January (Austria)', say: 'dair YEN-uh' },
      { term: 'das Velo', means: 'bicycle (Switzerland)', say: 'dahs VAY-loh' },
      { term: 'das Billett', means: 'ticket (Switzerland)', say: 'dahs BIL-et' },
      { term: 'Hochdeutsch', means: 'standard German', say: 'HOHKH-doytch' },
    ],
    homework: {
      deed: 'Read German news from all three countries and compare',
      how: 'Open one German news site, one Austrian and one Swiss: for example tagesschau.de, orf.at and srf.ch. For each, write the greeting or date style you notice, two words you do not know, and one price or number with its currency. Compare in five lines.',
      link: 'https://www.srf.ch',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ302-4',
    title: 'A real conversation: an evening at the Stammtisch',
    minutes: 14,
    goals: [
      'Run a conversation through its five moves: greet, share, ask back, react and close',
      'Recover when you do not understand or cannot find a word',
      'Toast and say goodbye the way people really do at a table',
    ],
    steps: [
      {
        say: 'Guten Abend! This is the last lesson of the last German class. Tonight there is no new grammar. You sit at the Stammtisch and talk.',
        board: {
          title: 'GERM 302 · Lesson 4: The Stammtisch evening',
          lines: [
            'Five moves: greet, share, ask back, react, close',
            'When you are stuck: the rescue phrases',
            'Toasting: Prost!',
            'A whole ten-minute conversation',
          ],
        },
      },
      { say: 'A conversation is not a list of sentences. It is a ball you pass: say something, ask back, react. That rhythm beats perfect grammar.' },
      {
        say: 'Look at the board. Five moves cover almost any talk. Learn the little phrase for each move, and the conversation runs by itself.',
        board: {
          title: 'The five moves',
          lines: [
            '1 Greet: Hallo! Wie geht’s?',
            '2 Share: Ich komme aus … Ich studiere …',
            '3 Ask back: Und du? Und bei dir?',
            '4 React: Echt? Cool! Schade! Das klingt gut.',
            '5 Close: Es war schön, dich kennenzulernen.',
          ],
        },
      },
      { phrase: { text: 'Und du? Und bei dir?', say: 'oont DOO? oont by DEER', means: 'And you? And with you?' } },
      { speak: { text: 'Echt? Das klingt gut!', say: 'EHHT? dahs klingt GOOT', means: 'Really? That sounds good!' } },
      { say: 'Asking back is the key. Und du? passes the ball. Without it a conversation dies after two sentences. With it, the other person does half the work.' },
      {
        say: 'Here is a model: the first minute at the table. Uwe starts. You answer in the way you have learned. Read it aloud, both parts.',
        board: {
          title: 'A model start',
          lines: [
            'Uwe: Na, wer bist du denn?',
            'Du: Hallo! Ich bin Sam. Ich komme aus Ohio.',
            'Uwe: Schön! Und was machst du hier?',
            'Du: Ich studiere Deutsch. Und du?',
            'Uwe: Ich arbeite bei einer Bäckerei. Prost!',
          ],
        },
      },
      { say: 'Notice the little word denn in the first question. It softens it, like so, who are you? Then everything is du, as at this table.' },
      { phrase: { text: 'Ich komme aus Ohio und studiere Deutsch.', say: 'ihh KOM-uh ows oh-HY-oh oont shtoo-DEE-ruh DOYTCH', means: 'I am from Ohio and I study German.' } },
      {
        check: {
          ask: 'Uwe says: Ich arbeite bei einer Bäckerei. Which move comes next from you?',
          replies: ['Ich gehe jetzt nach Hause.', 'Echt? Cool! Und seit wann?', 'Das ist mir Wurst.'],
          right: 1,
          why: 'React and ask something back: Echt? Cool! Und seit wann? Going home ends the talk, and Das ist mir Wurst says that you do not care.',
        },
      },
      {
        say: 'Now the part that decides everything: what to do when you are lost. Every learner is lost. Fluent speakers just have phrases for it.',
        board: {
          title: 'Rescue phrases',
          lines: [
            'Wie bitte? · Noch einmal, bitte.',
            'Langsamer, bitte.',
            'Was heißt “tired” auf Deutsch?',
            'Wie sagt man … auf Deutsch?',
            'Ich weiß das Wort nicht. Es ist wie …',
          ],
        },
      },
      {
        check: {
          ask: 'You do not know the word for a scooter, and the other person looks puzzled. What helps most?',
          replies: ['Say it louder in English', 'Walk away', 'Say: Ein Ding mit zwei Rädern. Wie sagt man das?'],
          right: 2,
          why: 'Describe it with words you know, ein Ding mit zwei Rädern, and ask Wie sagt man das? You get the word, and the talk goes on.',
        },
      },
      { say: 'Do not freeze. Say Moment, ich überlege, which gives you thinking time, and say Also or Na ja as filler. Every German does it too.' },
      { phrase: { text: 'Wie bitte? Langsamer, bitte.', say: 'vee BIT-uh? LAHNG-zah-muh, BIT-uh', means: 'Pardon? Slower, please.' } },
      { phrase: { text: 'Moment, ich überlege kurz.', say: 'moh-MENT, ihh ew-buh-LAY-guh KOORTS', means: 'One moment, I am thinking.' } },
      { speak: { text: 'Wie sagt man “rollercoaster” auf Deutsch?', say: 'vee ZAHKT mahn ROH-ler-koh-ster owf DOYTCH', means: 'How do you say “rollercoaster” in German?' } },
      { say: 'You can also talk around a missing word: it is a thing you sit in, like a car but bigger. People will give you the word, and you learn it.' },
      {
        say: 'Tonight ends in a toast. At the Stammtisch you clink glasses, say Prost, and look the other person in the eye. It is the custom, and polite.',
        board: {
          title: 'Toasts and goodbyes',
          lines: [
            'Prost! · Zum Wohl! (Cheers!)',
            'Es war schön, dich kennenzulernen.',
            'Wir sehen uns! · Bis bald!',
            'Mach’s gut! · Schönen Abend noch!',
          ],
        },
      },
      { speak: { text: 'Es war schön, dich kennenzulernen.', say: 'ess vahr SHUHN, dihh KEN-en-tsoo-LAIR-nen', means: 'It was nice to meet you.' } },
      {
        lab: {
          title: 'Ten minutes with Uwe',
          at: 2,
          intro: 'Come to the stammtisch table and sit down. Uwe has a beer and plenty of time. Talk with him. I will be right here.',
          steps: [
            {
              do: 'Uwe: Woher kommst du?',
              ask: 'Which reply moves the conversation forward?',
              replies: ['Ich komme aus Ohio. Und du?', 'Aus Ohio.', 'Ich weiß nicht.'],
              right: 0,
              why: 'A full short sentence plus Und du? passes the ball back. The bare Aus Ohio stops the talk, and I don’t know is no answer.',
            },
            {
              do: 'Uwe speaks very fast about a football match',
              ask: 'You did not catch a word. What do you say?',
              replies: ['Wie bitte? Langsamer, bitte.', 'Das ist mir Wurst.', 'Ich bleibe lieber beim Sie.'],
              right: 0,
              why: 'Wie bitte? and Langsamer, bitte are exactly for this. The other two answers say things you do not mean.',
            },
            { do: 'Uwe: Wie war dein Wochenende?', see: 'You answer in the past, with a time word: Am Samstag war ich im Park, und ich habe Fußball gespielt. Und bei dir? The ball goes back.' },
            {
              do: 'You want to say “rollercoaster” and have no word',
              ask: 'What do you do?',
              replies: ['Freeze and say nothing', 'Switch to English and keep going', 'Say: Wie sagt man “rollercoaster” auf Deutsch?'],
              right: 2,
              why: 'Asking is the best rescue, and it keeps the conversation in German. Uwe will say Achterbahn, and you will keep the word.',
            },
            { do: 'Raise your glass together', see: 'Prost! You look him in the eye as the glasses clink. Uwe nods. Es war schön, dich kennenzulernen. Wir sehen uns! A real evening, done in German.' },
          ],
          record: 'Write the whole evening in German as you remember it, in about six lines, in your own words.',
          after: 'Ten minutes, with real phrases and real rescues. This is what speaking German is like, mistakes and all.',
        },
      },
      { translate: { ask: 'Write in German: Pardon? Slower, please.', accept: ['Wie bitte? Langsamer, bitte.', 'wie bitte bitte langsamer', 'wie bitte langsamer', 'wie bitte noch einmal langsamer bitte', 'wie bitte etwas langsamer bitte'], hint: 'Wie …, langsamer, …' } },
      { translate: { ask: 'Write in German: It was nice to meet you.', accept: ['Es war schön, dich kennenzulernen.', 'es war schoen dich kennenzulernen', 'es war schön dich kennenzulernen', 'es war schön, dich kennen zu lernen', 'schön, dich kennenzulernen', 'es war nett, dich kennenzulernen', 'es war schön, sie kennenzulernen', 'es war schoen sie kennenzulernen', 'schoen dich kennenzulernen', 'es war nett sie kennenzulernen', 'es hat mich gefreut dich kennenzulernen'], hint: 'Es war schön, dich …' } },
      { translate: { ask: 'Write in German: And you? (to a friend)', accept: ['Und du?', 'und bei dir', 'und dir'], hint: 'Two words, or und bei …' } },
      {
        listen: {
          text: 'Entschuldigung, ich habe das nicht verstanden.',
          ask: 'What does the speaker say?',
          replies: ['I did not understand that', 'I did not know him', 'I have not been there'],
          right: 0,
          why: 'Ich habe das nicht verstanden is I did not understand that, and Entschuldigung is excuse me. A polite way to ask someone to repeat.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line opening conversation in German, with the five moves. Write both voices.',
          example: 'Hallo! Ich bin Sam. Ich komme aus Ohio. Und du? Echt? Cool!',
        },
      },
      { pause: 'Fragen? Any last questions, about anything in German? Hold V to talk, or type it.' },
      { say: 'Listening counts as much as speaking. At the table, nod, say Ach so or Genau, and let the other person finish before you reply.' },
      { say: 'You have come a long way, from Hallo and the sounds of ö and ü to a whole evening at the Stammtisch. Keep going. Find real people, and talk.' },
    ],
    recap: [
      'A conversation has five moves: greet, share about yourself, ask back (Und du?), react (Echt? Cool!), and close.',
      'When you are lost say Wie bitte? Langsamer, bitte. Was heißt … auf Deutsch? Wie sagt man …? and talk around the missing word.',
      'Fillers such as also, na ja and Moment, ich überlege buy you time. Mistakes matter far less than keeping the talk going.',
      'Toast with Prost and eye contact; close with Es war schön, dich kennenzulernen. Wir sehen uns!',
    ],
    words: [
      { term: 'Und du?', means: 'And you?', say: 'oont DOO' },
      { term: 'Echt?', means: 'Really?', say: 'EHHT' },
      { term: 'Wie bitte?', means: 'Pardon?', say: 'vee BIT-uh' },
      { term: 'Noch einmal, bitte.', means: 'Once more, please.', say: 'nokh INE-mahl BIT-uh' },
      { term: 'langsamer', means: 'slower', say: 'LAHNG-zah-muh' },
      { term: 'Wie sagt man …?', means: 'How do you say …?', say: 'vee ZAHKT mahn' },
      { term: 'Ich weiß das Wort nicht.', means: 'I don’t know the word.', say: 'ihh VISE dahs VORT nihht' },
      { term: 'Prost!', means: 'Cheers!', say: 'PROHST' },
      { term: 'Zum Wohl!', means: 'Cheers! (to your health)', say: 'tsoom VOHL' },
      { term: 'kennenlernen', means: 'to get to know', say: 'KEN-en-lair-nen' },
      { term: 'Wir sehen uns!', means: 'See you!', say: 'veer ZAY-en OONS' },
      { term: 'Mach’s gut!', means: 'Take care!', say: 'MAHKHS GOOT' },
    ],
    homework: {
      deed: 'Hold a ten-minute conversation in German with a real person',
      how: 'Find a conversation partner on Tandem or italki, a German-speaking friend, or a language club. Plan the five moves first and write the rescue phrases on a card in front of you. Talk for ten minutes. Afterward, write down three new words you learned.',
      link: 'https://www.tandem.net',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are 22, at a job interview. The interviewer, 50, says: Setzen Sie sich bitte. How do you reply?',
    replies: ['Danke, kannst du das Fenster zumachen?', 'Danke schön. Wie geht es Ihnen?', 'Danke dir! Wie geht’s?', 'Hey, danke, setz dich auch!'],
    right: 1,
    why: 'An interviewer is a stranger and an authority. Stay with Sie: Danke schön. Wie geht es Ihnen? The other replies use du or mix it in.',
  },
  {
    ask: 'A colleague, 45, says: Wollen wir uns duzen? You are happy to. What do you say?',
    replies: ['Nein, ich bin höflich.', 'Doch, ich verstehe nicht.', 'Ich bin Sie.', 'Sehr gern! Ich bin Mia.'],
    right: 3,
    why: 'Accept with Gern or Sehr gern and give your first name. From then on it is du in both directions.',
  },
  {
    ask: 'Which pair is correct, with du or Sie matched? (Can you help me?)',
    replies: ['Können Sie mir helfen? / Kannst du mir helfen?', 'Kannst Sie mir helfen? / Können du mir helfen?', 'Kannst du mir helfen? / Können dich mir helfen?', 'Können Sie dir helfen? / Kannst du Ihnen helfen?'],
    right: 0,
    why: 'Sie takes können and du takes kannst; me stays mir in both. The other pairs mix du forms with Sie forms.',
  },
  {
    ask: 'Hast du keinen Hunger? You are in fact hungry. What answer is right?',
    replies: ['Ja, ich habe keinen.', 'Nein, ich habe Hunger.', 'Doch, ich habe Hunger!', 'Doch, ich habe keinen.'],
    right: 2,
    why: 'The question is negative, and you answer yes to the thing, so you use doch: Doch, ich habe Hunger! Nein would mean you are not hungry.',
  },
  {
    ask: 'Which sentence is a gentle, light request?',
    replies: ['Gib mir das Salz!', 'Gib mir endlich das Salz!', 'Kannst du mir mal das Salz geben?', 'Das Salz ist halt hier.'],
    right: 2,
    why: 'Kannst du mir mal … is the gentle request with mal. The first is a plain order, endlich adds impatience, and halt would only make a shrug.',
  },
  {
    ask: 'A friend is about to take a driving test. What do you say?',
    replies: ['Das ist mir Wurst.', 'Ich drücke dir die Daumen!', 'Schwein gehabt!', 'Ich verstehe nur Bahnhof.'],
    right: 1,
    why: 'Ich drücke dir die Daumen is the German fingers-crossed before a test. Schwein gehabt is said after good luck, and the others mean I don’t care or I can’t follow.',
  },
  {
    ask: 'On a Swiss bus a man holds out his ticket. Which word is he most likely to use for it?',
    replies: ['Fahrkarte', 'Rechnung', 'Fahrschein', 'Billett'],
    right: 3,
    why: 'Billett is the Swiss word for a ticket. Fahrkarte and Fahrschein are what you hear in Germany, and Rechnung is a bill.',
  },
  {
    ask: 'Which one is the Austrian word for January?',
    replies: ['Jänner', 'Januar', 'Januarie', 'Jannar'],
    right: 0,
    why: 'Austria says Jänner. The standard word in Germany and Switzerland is Januar.',
  },
  {
    ask: 'In German-speaking Switzerland you speak standard German and the person answers in dialect. What is the best move?',
    replies: ['Leave, because the Swiss never speak standard German', 'Say that Swiss German does not exist', 'Ask politely and they will usually switch to Hochdeutsch', 'Write down everything in French'],
    right: 2,
    why: 'People speak dialect among themselves but write standard German, and they will usually switch to Hochdeutsch with a visitor who asks.',
  },
  {
    ask: 'You do not know the German word for something. Which is the best move in a conversation?',
    replies: ['Wie sagt man “bicycle” auf Deutsch?', 'Freeze until the other person leaves', 'Switch to English for the whole sentence', 'Say Prost and leave'],
    right: 0,
    why: 'Asking Wie sagt man … auf Deutsch? keeps you in German and gives you the word. Freezing or switching languages ends the practice.',
  },
];
