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
  {
    id: 'germ302-5',
    title: 'Du, Sie and ihr in email, phone and group chat',
    minutes: 13,
    goals: [
      'Match the greeting and the closing of an email to du or Sie',
      'Choose du, Sie or ihr for one person and for a group',
      'Fix a slip with du or Sie calmly and move on',
    ],
    steps: [
      {
        say: 'Guten Abend! You know the du and Sie rule. Today it goes to work where nobody can see your face: email, the phone and the group chat.',
        board: {
          title: 'GERM 302 · Lesson 5: Du, Sie, ihr in writing',
          lines: [
            'Email: Hallo or Sehr geehrte',
            'Phone: say who you are, then Sie',
            'Groups: ihr for friends, Sie for strangers',
            'A slip: say sorry once',
          ],
        },
      },
      {
        say: 'An email shows its level in the first line and the last. Match them. A du opening with a Sie closing sounds like two different writers.',
      },
      {
        say: 'Look at the board. The opening and the closing travel together, like a pair of shoes.',
        board: {
          title: 'Email: opening and closing',
          lines: [
            'Du: Hallo Anna, / Liebe Anna,',
            'Du closing: Liebe Grüße / Viele Grüße',
            'Sie: Sehr geehrte Frau Weber,',
            'Sie: Sehr geehrter Herr Becker,',
            'Sie closing: Mit freundlichen Grüßen',
          ],
        },
      },
      {
        say: 'If you do not know the name, write Sehr geehrte Damen und Herren. Many offices also write Guten Tag, Frau Weber: friendlier, still Sie.',
      },
      {
        phrase: { text: 'Sehr geehrte Frau Weber,', say: 'zair guh-AIR-tuh frow VAY-buh', means: 'Dear Ms. Weber, (formal)' },
      },
      {
        phrase: { text: 'Mit freundlichen Grüßen', say: 'mit FROYNT-lih-hen GREW-sen', means: 'Kind regards (formal)' },
      },
      {
        phrase: { text: 'Liebe Grüße', say: 'LEE-buh GREW-suh', means: 'Best wishes (to a friend)' },
      },
      {
        say: 'Online, many groups say du at once: a sports club, a student chat, a game. And du has a plural for friends: ihr.',
      },
      {
        say: 'Now count heads. You is not always one person.',
        board: {
          title: 'Du, Sie or ihr?',
          lines: [
            'One friend: Kommst du?',
            'Two or more friends: Kommt ihr?',
            'One stranger: Kommen Sie?',
            'Two or more strangers: Kommen Sie? (the same)',
            'Sie never has a plural form',
          ],
        },
      },
      {
        check: {
          ask: 'You ask three strangers at a tour desk whether they need help. Which question fits?',
          replies: ['Braucht ihr Hilfe?', 'Brauchen Sie Hilfe?', 'Brauchst du Hilfe?'],
          right: 1,
          why: 'Strangers get Sie, whether one or ten. Ihr is only the plural of du, for people you would say du to one by one.',
        },
      },
      {
        speak: { text: 'Kommt ihr heute Abend?', say: 'komt eer HOY-tuh AH-bent', means: 'Are you all coming tonight?' },
      },
      {
        say: 'On the phone, give your name first. Hier spricht Sam Reed is polite and clear. Hier ist Sam is for friends.',
      },
      {
        phrase: { text: 'Hier spricht Sam Reed.', say: 'heer SHPRIHHT sam reed', means: 'This is Sam Reed speaking.' },
      },
      {
        say: 'Slips happen, and they are small. Fix them lightly and keep going.',
        board: {
          title: 'When you slip',
          lines: [
            'Oh, Entschuldigung, ich meinte Sie.',
            'Say it once. Do not explain.',
            'Then continue in the right form.',
            'Sie is safe until someone offers the du.',
          ],
        },
      },
      {
        speak: { text: 'Entschuldigung, ich meinte Sie.', say: 'ent-SHOOL-dee-goong, ihh MINE-tuh zee', means: 'Sorry, I meant Sie.' },
      },
      {
        check: {
          ask: 'Which email matches from the first line to the last?',
          replies: [
            'Sehr geehrte Frau Weber, … Liebe Grüße',
            'Hallo Anna, … Mit freundlichen Grüßen',
            'Sehr geehrte Frau Weber, … Mit freundlichen Grüßen',
          ],
          right: 2,
          why: 'Sie opening, Sie closing. The other two mix a formal half with a friendly half, and the reader notices.',
        },
      },
      {
        say: 'A real case. You write to a landlord, Herr Becker, about a flat you saw online. Stranger, money, a formal first contact: full Sie.',
      },
      {
        say: 'Here is the whole email. Short and polite is the goal.',
        board: {
          title: 'A model email (Sie)',
          lines: [
            'Sehr geehrter Herr Becker,',
            'ich interessiere mich für die Wohnung.',
            'Könnte ich die Wohnung am Samstag besichtigen?',
            'Mit freundlichen Grüßen',
            'Sam Reed',
          ],
        },
      },
      {
        say: 'To a friend with a room it is lighter: Hallo Jonas, ich interessiere mich für das Zimmer. Kann ich es Samstag sehen? Liebe Grüße, Sam.',
      },
      {
        speak: {
          text: 'Könnte ich die Wohnung am Samstag besichtigen?',
          say: 'KUHN-tuh ihh dee VOH-noong ahm ZAHMS-tahk buh-ZIHH-tee-gen',
          means: 'Could I view the flat on Saturday?',
        },
      },
      {
        lab: {
          title: 'Two ads, two voices',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has the classifieds open: two flats to rent, and you must write to both.',
          steps: [
            {
              do: 'Take the classifieds from the rack',
              see: 'Frau Seidel taps the column Wohnungen. One ad is from a Hausverwaltung, a property manager. The other is from a WG, a shared flat of three students.',
            },
            {
              do: 'Read the property manager’s ad',
              ask: 'How do you open your email to the Hausverwaltung Keller?',
              replies: ['Hi Keller-Leute,', 'Sehr geehrte Damen und Herren,', 'Liebe Hausverwaltung,'],
              right: 1,
              why: 'A company you do not know gets the formal opening for a group of people. Hi and Liebe are for friends.',
            },
            {
              do: 'Read the WG ad: Wir sind drei Leute und suchen dich!',
              ask: 'The ad says dich. How do you reply?',
              replies: [
                'Hallo zusammen, ich interessiere mich für euer Zimmer.',
                'Sehr geehrte Mitbewohner, ich bitte um einen Termin.',
                'Guten Tag, Herr Zimmer, wann sind Sie frei?',
              ],
              right: 0,
              why: 'The ad uses du, so the three of them are ihr and their room is euer Zimmer. A formal reply would sound very stiff.',
            },
            {
              do: 'Choose your closings',
              see: 'Frau Seidel nods: Viele Grüße for the WG, Mit freundlichen Grüßen for the Hausverwaltung. One person, two voices, and both are right.',
            },
          ],
          record: 'Write the opening and closing you would use for a bank, a friend, a professor and a sports club.',
          after: 'You wrote to a company and to three friends in the right voice. That is the skill, and you can use it today.',
        },
      },
      {
        translate: {
          ask: 'Write in German: Are you (all) coming tonight? (to friends)',
          accept: [
            'Kommt ihr heute Abend?',
            'kommt ihr heute abend mit',
            'kommt ihr heute abend',
            'kommt ihr heute Abend mit',
          ],
          hint: 'Kommt …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Could I speak to Ms. Weber, please? (formal)',
          accept: [
            'Könnte ich bitte Frau Weber sprechen?',
            'koennte ich bitte frau weber sprechen',
            'könnte ich frau weber sprechen',
            'kann ich bitte frau weber sprechen',
            'könnte ich bitte mit frau weber sprechen',
          ],
          hint: 'Könnte ich bitte …',
        },
      },
      {
        listen: {
          text: 'Mit freundlichen Grüßen',
          ask: 'Which message would end with this line?',
          replies: ['A text to a close friend', 'A formal email to a stranger', 'A birthday card to your sister'],
          right: 1,
          why: 'Mit freundlichen Grüßen is the standard formal closing, used for Sie. Friends get Liebe Grüße or Viele Grüße.',
        },
      },
      {
        explain: {
          ask: 'Explain how to choose between Hallo Anna, Guten Tag Frau Weber and Sehr geehrte Frau Weber.',
          look: ['du', 'Sie', 'formal', 'friend'],
          model: 'Hallo Anna is du, for friends and peers. Sehr geehrte Frau Weber is formal Sie, for strangers and official letters. Guten Tag, Frau Weber is Sie but friendlier.',
        },
      },
      {
        pause: 'Fragen? Any questions about email, the phone or ihr? Hold V to talk, or type it.',
      },
      {
        say: 'This week, look at every German message you meet. Which opening, which closing? Your eye will learn the pattern before your head does.',
      },
    ],
    recap: [
      'An email’s opening and closing go together: Hallo + Liebe Grüße for du; Sehr geehrte + Mit freundlichen Grüßen for Sie.',
      'Ihr is the plural of du, for friends. A group of strangers gets Sie, the same form as for one person.',
      'On the phone, give your name first: Hier spricht … Fix a slip once: Entschuldigung, ich meinte Sie.',
      'When unsure, write formal. You can always warm up after the other person does.',
    ],
    words: [
      { term: 'Sehr geehrte Frau …', means: 'Dear Ms. … (formal)', say: 'zair guh-AIR-tuh frow' },
      { term: 'Mit freundlichen Grüßen', means: 'kind regards (formal)', say: 'mit FROYNT-lih-hen GREW-sen' },
      { term: 'Liebe Grüße', means: 'best wishes (to a friend)', say: 'LEE-buh GREW-suh' },
      { term: 'ihr', means: 'you (plural, friends)', say: 'EER' },
      { term: 'euer', means: 'your (plural, friends)', say: 'OY-uh' },
      { term: 'Hier spricht …', means: 'This is … speaking', say: 'heer SHPRIHHT' },
      { term: 'die Wohnung', means: 'the flat', say: 'dee VOH-noong' },
      { term: 'besichtigen', means: 'to view (a place)', say: 'buh-ZIHH-tee-gen' },
      { term: 'die WG', means: 'shared flat', say: 'dee vay-GAY' },
      { term: 'Entschuldigung', means: 'sorry, excuse me', say: 'ent-SHOOL-dee-goong' },
    ],
    homework: {
      deed: 'Write the same short email twice, once with du and once with Sie',
      how: '1. Pick a real small request: asking to borrow a book, asking about a class time, or asking about a flat.\n2. Write it to a friend (du): Hallo …, Liebe Grüße.\n3. Write it again to an official person (Sie): Sehr geehrte/r …, Mit freundlichen Grüßen.\n4. Read both aloud and record yourself on your phone.\n5. Save both versions in one file to show.',
      link: 'https://learngerman.dw.com',
    },
  },
  {
    id: 'germ302-6',
    title: 'Denn, eben, eigentlich, schon: more little words',
    minutes: 13,
    goals: [
      'Use denn, eigentlich and schon to sound curious or reassuring',
      'Put a little word in the right place in the sentence',
      'Spot when a sentence is better without one',
    ],
    steps: [
      {
        say: 'Guten Abend! You met doch, mal, ja and halt. Today you add four more: denn, eben, eigentlich and schon, and you practice all of them.',
        board: {
          title: 'GERM 302 · Lesson 6: More little words',
          lines: [
            'denn: curious, friendly questions',
            'eigentlich: actually, by the way',
            'eben: just like halt',
            'schon: it is fine, really',
          ],
        },
      },
      {
        say: 'Start with denn. In a question it makes you sound curious and friendly. Wo wohnst du? is a form; Wo wohnst du denn? is a person.',
      },
      {
        say: 'The little word sits after the verb and the pronoun, in the middle of the sentence.',
        board: {
          title: 'Denn in questions',
          lines: [
            'Wo wohnst du denn?',
            'Was machst du denn hier?',
            'Kommst du denn mit?',
            'Wie heißt du denn?',
            'Not at the end: Wo wohnst du, denn? is wrong',
          ],
        },
      },
      {
        phrase: { text: 'Wo wohnst du denn?', say: 'voh VOHNST doo DEN', means: 'So where do you live, then?' },
      },
      {
        say: 'Careful: denn also means because: Ich bleibe, denn es regnet. In a question it is the little word, in the middle, and you do not translate it.',
      },
      {
        say: 'Eigentlich means actually. It changes the subject gently or admits a doubt. Was machst du eigentlich beruflich? Eigentlich wollte ich gehen.',
      },
      {
        phrase: {
          text: 'Was machst du eigentlich beruflich?',
          say: 'vahs MAHKHST doo Y-gent-lihh buh-ROOF-lihh',
          means: 'What do you actually do for work?',
        },
      },
      {
        say: 'Eben works like halt. Schon is a gentle yes, with a small but behind it.',
        board: {
          title: 'Eben and schon',
          lines: [
            'Das ist eben so. = That is just how it is.',
            'Das geht schon. = That will work, don’t worry.',
            'Ich komme schon! = I am coming!',
            'Es ist schon spät. = It is already late.',
            'Das ist schon okay. = It is fine, really.',
          ],
        },
      },
      {
        phrase: { text: 'Das geht schon.', say: 'dahs GATE shohn', means: 'That will work, don’t worry.' },
      },
      {
        phrase: { text: 'Ich komme schon!', say: 'ihh KOM-uh shohn', means: 'I am coming!' },
      },
      {
        check: {
          ask: 'A friend says: Ich schaffe das nie! You want to reassure him. Which reply fits?',
          replies: ['Du schaffst das schon!', 'Du schaffst das eigentlich!', 'Du schaffst das denn!'],
          right: 0,
          why: 'Schon after a statement of hope means it will be fine. Eigentlich and denn do not fit a reassurance.',
        },
      },
      {
        say: 'Now put two together. Komm doch mal vorbei! means Come by sometime, why not. It is one of the most useful sentences in German.',
      },
      {
        say: 'The order matters. Doch comes before mal, and both sit in the middle.',
        board: {
          title: 'Two little words',
          lines: [
            'Komm doch mal vorbei!',
            'Schau doch mal! = Just look!',
            'Ruf mich doch mal an! = Call me sometime!',
            'Not: Komm mal doch vorbei',
          ],
        },
      },
      {
        speak: { text: 'Komm doch mal vorbei!', say: 'kom dokh mahl for-BY', means: 'Come by sometime!' },
      },
      {
        say: 'A warning: do not sprinkle them everywhere. One little word per sentence is plenty. Too many make you sound like a bad imitation.',
      },
      {
        say: 'And in formal writing, drop most of them. A business email, a form or a complaint stays plain: Könnten Sie mir bitte helfen?',
      },
      {
        speak: { text: 'Was machst du denn hier?', say: 'vahs MAHKHST doo DEN heer', means: 'So what are you doing here?' },
      },
      {
        check: {
          ask: 'Which is the natural, friendly question to someone you just met at a party?',
          replies: ['Wie alt sind Sie denn eigentlich?', 'Und was machst du denn so?', 'Wie heißt du, denn?'],
          right: 1,
          why: 'Und was machst du denn so? is warm small talk. The first is too personal and formal at once, the third puts denn in the wrong spot.',
        },
      },
      {
        say: 'Practice by fixing flat sentences. A flat sentence is correct and cold. Your job is to warm it up with one word, and to know when not to.',
      },
      {
        speak: { text: 'Das ist eben so.', say: 'dahs ist AY-ben zoh', means: 'That is just how it is.' },
      },
      {
        translate: {
          ask: 'Write in German: So where do you live, then? (to a friend)',
          accept: [
            'Wo wohnst du denn?',
            'wo wohnst du denn',
            'wo wohnst du denn eigentlich',
            'wo wohnst du eigentlich',
          ],
          hint: 'Wo wohnst …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Come by sometime! (to a friend)',
          accept: [
            'Komm doch mal vorbei!',
            'komm mal vorbei',
            'komm doch mal vorbei',
            'komm doch vorbei',
            'komm doch mal bei mir vorbei',
            'komm mal bei mir vorbei',
          ],
          hint: 'Komm … vorbei',
        },
      },
      {
        listen: {
          text: 'Was machst du eigentlich beruflich?',
          ask: 'What is the speaker asking?',
          replies: ['What you do for a living', 'Where you work this afternoon', 'Whether you like your boss'],
          right: 0,
          why: 'Beruflich means professionally, and eigentlich softens it: what do you actually do for work? It is a question about your job.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what denn, eigentlich and schon add to a sentence.',
          look: ['curious', 'actually', 'fine', 'question'],
          model: 'Denn makes a question sound curious. Eigentlich means actually and changes the subject gently. Schon says it will be fine, with a small but behind it.',
        },
      },
      {
        pause: 'Fragen? Any questions about the little words, or about where they go? Hold V to talk, or type it.',
      },
      {
        say: 'Listen for these four at the stammtisch tonight. Tally them. You will hear them in the first two minutes.',
      },
    ],
    recap: [
      'Denn in a question sounds curious, in the middle: Wo wohnst du denn? It is not the because-denn.',
      'Eigentlich means actually and moves the talk gently. Schon says it will be fine. Eben is like halt.',
      'Little words go after the verb and the pronoun: Komm doch mal vorbei! Doch comes before mal.',
      'One little word is enough, and formal writing needs almost none.',
    ],
    words: [
      { term: 'denn', means: 'then (in questions); because', say: 'DEN' },
      { term: 'eigentlich', means: 'actually', say: 'Y-gent-lihh' },
      { term: 'schon', means: 'already; it will be fine', say: 'SHOHN' },
      { term: 'eben', means: 'just, exactly; that is how it is', say: 'AY-ben' },
      { term: 'vorbeikommen', means: 'to come by', say: 'for-BY-kom-en' },
      { term: 'beruflich', means: 'for work, professionally', say: 'buh-ROOF-lihh' },
      { term: 'Komm doch mal vorbei!', means: 'Come by sometime!', say: 'kom dokh mahl for-BY' },
      { term: 'Das geht schon.', means: 'That will work, don’t worry.', say: 'dahs GATE shohn' },
      { term: 'Was machst du denn so?', means: 'So what do you do?', say: 'vahs MAHKHST doo DEN zoh' },
      { term: 'Das ist eben so.', means: 'That is just how it is.', say: 'dahs ist AY-ben zoh' },
    ],
    homework: {
      deed: 'Warm up ten flat German sentences with one little word each',
      how: '1. Write ten plain sentences: five questions (Wo wohnst du? Was machst du?) and five statements (Das geht. Ich komme.).\n2. Add one little word to each: denn, eigentlich, schon, eben, doch or mal.\n3. Cross out any that sound too much like a joke, and keep the best six.\n4. Say all six aloud and record them on your phone.\n5. Look up one of the words in a dictionary to check you used it right.',
      link: 'https://www.dwds.de',
    },
  },
  {
    id: 'germ302-7',
    title: 'Idioms in use: Kinderspiel, Nase voll, Feuer und Flamme',
    minutes: 14,
    goals: [
      'Match five new idioms to the situations where they fit',
      'Avoid translating English sayings word for word',
      'Use an idiom once in a real sentence and say it naturally',
    ],
    steps: [
      {
        say: 'Guten Abend! You know five idioms from the first unit. Today are five more, and the real skill: knowing when a saying fits and when to leave it alone.',
        board: {
          title: 'GERM 302 · Lesson 7: Idioms in use',
          lines: [
            'Five new sayings',
            'Which situation fits which',
            'Never translate English word for word',
            'Use one, once, well',
          ],
        },
      },
      {
        say: 'An idiom is a fixed phrase whose meaning is not in its words. Learners often love them and overuse them. Natives use one, once, at the right moment.',
      },
      {
        say: 'Here are five that Germans really say, in everyday life.',
        board: {
          title: 'Five more idioms',
          lines: [
            'Das ist ein Kinderspiel. = It’s easy as pie.',
            'Ich habe die Nase voll. = I’m fed up.',
            'Hals- und Beinbruch! = Break a leg!',
            'Ich bin Feuer und Flamme. = I’m all fired up.',
            'Da liegt der Hund begraben. = That’s the real problem.',
          ],
        },
      },
      {
        phrase: { text: 'Das ist ein Kinderspiel.', say: 'dahs ist INE KIN-duh-shpeel', means: 'That is child’s play.' },
      },
      {
        phrase: { text: 'Ich habe die Nase voll.', say: 'ihh HAH-buh dee NAH-zuh FOHL', means: 'I am fed up.' },
      },
      {
        say: 'Hals- und Beinbruch literally wishes you a broken neck and leg. You say it before an exam, a show or a big test, as a joke wish for luck.',
      },
      {
        phrase: { text: 'Hals- und Beinbruch!', say: 'HAHLS oont BINE-brookh', means: 'Break a leg!' },
      },
      {
        say: 'Feuer und Flamme sein is about enthusiasm. Ich bin Feuer und Flamme für die Idee means you love the idea, you are all in.',
      },
      {
        phrase: { text: 'Ich bin Feuer und Flamme.', say: 'ihh bin FOY-uh oont FLAH-muh', means: 'I am all fired up.' },
      },
      {
        say: 'Da liegt der Hund begraben points at the hidden cause of a problem. The car will not start, and the battery is the dog buried there.',
      },
      {
        say: 'Before you use one, run three quick checks.',
        board: {
          title: 'Using an idiom well',
          lines: [
            'Does it fit the moment, the person, the mood?',
            'One idiom, once, with a smile',
            'Not in a formal email or an interview',
            'Plain German is always fine',
            'Heard a new one? Ask: Was heißt das?',
          ],
        },
      },
      {
        say: 'Formal settings rarely want one. In a job interview or a letter to an office, plain German is safer, and nobody will find it dull.',
      },
      {
        say: 'When you hear an idiom you do not know, ask Was heißt das? People like explaining their sayings, and that is how you collect new ones.',
      },
      {
        speak: { text: 'Was heißt das?', say: 'vahs HYST dahs', means: 'What does that mean?' },
      },
      {
        check: {
          ask: 'Your friend has a driving test tomorrow. Which idiom do you say?',
          replies: ['Ich habe die Nase voll!', 'Das ist ein Kinderspiel.', 'Hals- und Beinbruch!'],
          right: 2,
          why: 'Hals- und Beinbruch is the good-luck wish before a test or a show. The first means you are fed up, the second says it is easy.',
        },
      },
      {
        say: 'Now the trap. English sayings do not travel word for word.',
        board: {
          title: 'Do not translate word for word',
          lines: [
            'It’s raining cats and dogs: not in German',
            'Es regnet in Strömen. (it rains in streams)',
            'Wrong: Es regnet Katzen und Hunde.',
            'Learn the German saying whole',
            'Ask: Wie sagt man das auf Deutsch?',
          ],
        },
      },
      {
        say: 'When you want to say it is raining hard, say Es regnet in Strömen. Nobody will think less of a plain sentence. Everyone will smile at a wrong idiom.',
      },
      {
        speak: { text: 'Es regnet in Strömen.', say: 'es RAYG-net in SHTRUH-men', means: 'It is pouring.' },
      },
      {
        check: {
          ask: 'A colleague has to wait three hours again for a late train. He says: Ich habe die Nase voll! What does he mean?',
          replies: ['He has a cold.', 'He is fed up.', 'He loves the train.'],
          right: 1,
          why: 'Die Nase voll haben means you have had enough of something. Nothing to do with a cold, despite the nose.',
        },
      },
      {
        lab: {
          title: 'Uwe’s stories at the stammtisch',
          at: 2,
          intro: 'Come to the stammtisch. Uwe is telling stories, and each one needs the right reaction. Pick the idiom that fits.',
          steps: [
            {
              do: 'Sit down and listen',
              see: 'Uwe tells three short stories about his week, and the regulars wait to see what you say after each.',
            },
            {
              do: 'Uwe: Mein Auto springt nicht an. Es ist die Batterie!',
              ask: 'Uwe says the battery is the cause. What do you answer?',
              replies: ['Da liegt der Hund begraben!', 'Ich bin Feuer und Flamme!', 'Das ist ein Kinderspiel!'],
              right: 0,
              why: 'The battery is the hidden cause of the trouble, which is exactly where the dog is buried.',
            },
            {
              do: 'Uwe: Morgen spiele ich in der Kneipenband!',
              ask: 'Uwe is nervous about the show. What do you wish him?',
              replies: ['Ich habe die Nase voll!', 'Hals- und Beinbruch!', 'Es regnet in Strömen!'],
              right: 1,
              why: 'A band playing, a show: Hals- und Beinbruch is the classic wish. The others mean you are fed up, or that it is raining.',
            },
            {
              do: 'Uwe: Meine Tochter hat eine neue Idee für das Fest!',
              ask: 'Uwe is thrilled about the plan. Which words fit his mood?',
              replies: [
                'Ich bin Feuer und Flamme, sagt er',
                'Ich habe die Nase voll, sagt er',
                'Das ist nicht mein Bier, sagt er',
              ],
              right: 0,
              why: 'Feuer und Flamme means thrilled. The others mean fed up and not my problem, which are the opposite of his mood.',
            },
          ],
          record: 'Write one idiom and a true sentence from your own week where you could use it.',
          after: 'Three stories, three idioms, and none of them translated word for word. That is how natives use them.',
        },
      },
      {
        translate: {
          ask: 'Write in German: Break a leg! (before an exam)',
          accept: ['Hals- und Beinbruch!', 'hals und beinbruch', 'hals- und beinbruch', 'viel glück', 'viel erfolg'],
          hint: 'Hals- …',
        },
      },
      {
        translate: {
          ask: 'Write in German: I am fed up.',
          accept: [
            'Ich habe die Nase voll.',
            'ich habe die nase voll',
            'ich hab die nase voll',
            'ich habe genug',
            'ich habe es satt',
          ],
          hint: 'Ich habe die …',
        },
      },
      {
        speak: { text: 'Ich bin Feuer und Flamme.', say: 'ihh bin FOY-uh oont FLAH-muh', means: 'I am all fired up.' },
      },
      {
        listen: {
          text: 'Das ist ein Kinderspiel.',
          ask: 'What does she say about the task?',
          replies: ['It is easy', 'It is for children', 'It is too hard'],
          right: 0,
          why: 'Kinderspiel is child’s play, the same picture as in English: it is very easy. It does not mean the task is for children.',
        },
      },
      {
        note: {
          prompt: 'Write one idiom from today and the exact situation in your life where you could say it.',
          example: 'Ich habe die Nase voll: when the bus is late again.',
        },
      },
      {
        pause: 'Fragen? Any questions about idioms, or about when a saying fits? Hold V to talk, or type it.',
      },
      {
        say: 'Remember: one idiom in a conversation is a spice. Two is a performance. Use it when it truly fits, and enjoy the smile you get.',
      },
    ],
    recap: [
      'Five more idioms: Kinderspiel, Nase voll, Hals- und Beinbruch, Feuer und Flamme, Da liegt der Hund begraben.',
      'Match the saying to the situation: a test gets Hals- und Beinbruch, hidden trouble gets Da liegt der Hund begraben.',
      'Do not translate English sayings word for word. Es regnet in Strömen is the German for pouring rain.',
      'One idiom at the right moment beats five in a row.',
    ],
    words: [
      { term: 'das Kinderspiel', means: 'child’s play, something easy', say: 'dahs KIN-duh-shpeel' },
      { term: 'die Nase voll haben', means: 'to be fed up', say: 'dee NAH-zuh FOHL HAH-ben' },
      { term: 'Hals- und Beinbruch!', means: 'break a leg!', say: 'HAHLS oont BINE-brookh' },
      { term: 'Feuer und Flamme sein', means: 'to be all fired up', say: 'FOY-uh oont FLAH-muh zine' },
      { term: 'der Hund', means: 'the dog', say: 'dair HOONT' },
      { term: 'begraben', means: 'buried', say: 'buh-GRAH-ben' },
      { term: 'der Strom, die Ströme', means: 'stream, streams', say: 'dair SHTROHM, dee SHTRUH-muh' },
      { term: 'Es regnet in Strömen.', means: 'It is pouring.', say: 'es RAYG-net in SHTRUH-men' },
      { term: 'die Batterie', means: 'the battery', say: 'dee bah-teh-REE' },
      { term: 'der Spruch', means: 'saying', say: 'dair SHPROOKH' },
    ],
    homework: {
      deed: 'Make five idiom cards with a real sentence from your own life',
      how: '1. Take five index cards or sheets of paper.\n2. On the front of each, write one idiom from today in German.\n3. On the back, write the meaning in English and one true sentence from your own week where you could say it.\n4. Say each card aloud twice.\n5. Use one of them in a real message to a friend or language partner, and keep a screenshot of it.',
      link: 'https://www.dwds.de',
    },
  },
  {
    id: 'germ302-8',
    title: 'Same thing, three names: Germany, Austria, Switzerland',
    minutes: 14,
    goals: [
      'Name common things the way each country does',
      'Read a menu or a shop sign from Austria or Switzerland',
      'Ask for standard German politely when you meet dialect',
    ],
    steps: [
      {
        say: 'Guten Abend! In lesson 3 you met the three homes of German. Today you use what you learned at a bakery, on a train and in a café.',
        board: {
          title: 'GERM 302 · Lesson 8: Three countries in use',
          lines: [
            'At the bakery and in the café',
            'On the train and at the shop',
            'Reading signs in three countries',
            'Asking for Hochdeutsch',
          ],
        },
      },
      {
        say: 'Start with breakfast. The same roll has three names. In much of Germany it is a Brötchen. In Austria and parts of Bavaria it is a Semmel.',
      },
      {
        say: 'Look at the board. Food is where the differences show most.',
        board: {
          title: 'Food words',
          lines: [
            'Germany: Brötchen · Sahne · Quark',
            'Austria: Semmel · Obers · Topfen',
            'Switzerland: Brötli · Rahm · Quark',
            'Apricot: Aprikose (DE) · Marille (AT)',
            'Ice cream: Eis (DE, AT) · Glace (CH)',
          ],
        },
      },
      {
        say: 'You do not need to use the local word. You must understand it. If you read Topfen on an Austrian menu, think quark and go on.',
      },
      {
        say: 'Even inside Germany people argue about the roll: Brötchen, Semmel, Schrippe, Weck. So a different word is normal, not a mistake.',
      },
      {
        phrase: { text: 'die Semmel', say: 'dee ZEM-el', means: 'the roll (Austria)' },
      },
      {
        phrase: { text: 'das Obers', say: 'dahs OH-bers', means: 'the cream (Austria)' },
      },
      {
        say: 'Switzerland has its own snacks: Znüni around nine in the morning, Zvieri in the late afternoon. Both are said in dialect.',
      },
      {
        say: 'Next, the train station. Tickets and bikes have different names.',
        board: {
          title: 'Travel words',
          lines: [
            'Ticket: Fahrkarte (DE) · Billett (CH)',
            'Bike: Fahrrad (DE, AT) · Velo (CH)',
            'Plastic bag: Tüte (DE) · Sackerl (AT)',
            'Switzerland writes ss, never ß',
            'Strasse in Zürich, Straße in Berlin',
          ],
        },
      },
      {
        phrase: { text: 'das Billett', say: 'dahs bil-YET', means: 'the ticket (Switzerland)' },
      },
      {
        phrase: { text: 'das Velo', say: 'dahs VAY-loh', means: 'the bicycle (Switzerland)' },
      },
      {
        check: {
          ask: 'You are in Zürich and the conductor says: Ihr Billett, bitte. What does he want?',
          replies: ['Your passport', 'Your ticket', 'Your bicycle'],
          right: 1,
          why: 'Billett is the Swiss word for ticket, borrowed from French. The Swiss say Velo for the bike, so do not confuse the two.',
        },
      },
      {
        say: 'Greetings differ too. Switzerland says Grüezi to a stranger and Uf Wiederluege or Adieu on leaving. Austria uses Servus for hello and goodbye.',
      },
      {
        speak: {
          text: 'Grüezi, ein Billett nach Bern, bitte.',
          say: 'GREW-et-see, ine bil-YET nahkh BAIRN, BIT-uh',
          means: 'Hello, a ticket to Bern, please.',
        },
      },
      {
        say: 'Spelling tells you where you are. Germany and Austria write ß, Switzerland never does, so a ß on a page rules out a Swiss paper.',
      },
      {
        speak: { text: 'Ich hätte gern eine Semmel.', say: 'ihh HET-uh gairn I-nuh ZEM-el', means: 'I would like a roll.' },
      },
      {
        say: 'If you meet dialect, do not panic. Swiss and Austrian people will usually switch to standard German for a visitor if you ask politely.',
      },
      {
        say: 'Here is the polite request. Keep it short and smile.',
        board: {
          title: 'Asking for standard German',
          lines: [
            'Könnten Sie bitte Hochdeutsch sprechen?',
            'Könnten Sie bitte langsamer sprechen?',
            'Entschuldigung, ich verstehe den Dialekt nicht.',
            'Danke! Jetzt verstehe ich Sie gut.',
          ],
        },
      },
      {
        speak: {
          text: 'Könnten Sie bitte Hochdeutsch sprechen?',
          say: 'KUHN-ten zee BIT-uh HOHKH-doych SHPREH-hhen',
          means: 'Could you please speak standard German?',
        },
      },
      {
        check: {
          ask: 'A Swiss waiter answers in dialect and you do not follow. What is the best move?',
          replies: [
            'Switch to English at once',
            'Say nothing and nod',
            'Ask politely for Hochdeutsch or a slower pace',
          ],
          right: 2,
          why: 'A polite request keeps you in German, and most people will happily help. Silence means you lose the conversation.',
        },
      },
      {
        lab: {
          title: 'Three newspapers, three homes',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has laid out a German, an Austrian and a Swiss paper. Which is which?',
          steps: [
            {
              do: 'Pick up the three front pages',
              see: 'Frau Seidel smiles: Die Süddeutsche aus München, Der Standard aus Wien und die NZZ aus Zürich. Look at the words for clues.',
            },
            {
              do: 'The first page says Jänner in the date',
              ask: 'Which country is this paper most likely from?',
              replies: ['Switzerland', 'Austria', 'Germany'],
              right: 1,
              why: 'Jänner for January is the Austrian form. Germany says Januar, and Switzerland uses Januar too.',
            },
            {
              do: 'A price says CHF 4.50 and a street is called Bahnhofstrasse',
              ask: 'Which country is it from?',
              replies: ['Austria', 'Germany', 'Switzerland'],
              right: 2,
              why: 'CHF is the Swiss franc, and the Swiss spell strasse with ss. Germany and Austria use the euro.',
            },
            {
              do: 'An ad offers: Brötchen und Quark, 2 Euro',
              ask: 'Which paper does the ad most likely come from?',
              replies: ['The German one', 'The Swiss one', 'It cannot come from any of them'],
              right: 0,
              why: 'Brötchen and Quark are the German words, and euros are used in Germany. Austria would say Semmel and Topfen, but this is a hint, not a proof.',
            },
          ],
          record: 'List three clues in a text that tell you which country it comes from.',
          after: 'Dates, prices, spellings and food words are your clues. You just read three countries at once.',
        },
      },
      {
        translate: {
          ask: 'Write in German: Hello, a ticket to Bern, please. (in Switzerland)',
          accept: [
            'Grüezi, ein Billett nach Bern, bitte.',
            'grüezi ein billett nach bern bitte',
            'gruezi ein billett nach bern bitte',
            'guten tag, ein billett nach bern, bitte',
            'ein billett nach bern bitte',
          ],
          hint: 'Grüezi, ein …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Could you please speak a little slower?',
          accept: [
            'Könnten Sie bitte etwas langsamer sprechen?',
            'koennten sie bitte etwas langsamer sprechen',
            'könnten sie bitte langsamer sprechen',
            'können sie bitte langsamer sprechen',
            'könnten sie bitte ein bisschen langsamer sprechen',
          ],
          hint: 'Könnten Sie bitte …',
        },
      },
      {
        listen: {
          text: 'Ich nehme eine Semmel und einen Kaffee mit Obers.',
          ask: 'Where might you hear this order?',
          replies: ['In Austria', 'In Switzerland', 'In northern Germany'],
          right: 0,
          why: 'Semmel and Obers are Austrian words, and a Viennese café would use both. A northern German would say Brötchen and Sahne.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find out which country a German text comes from.',
          look: ['spelling', 'money', 'words', 'date'],
          model: 'Look at the words, such as Semmel or Billett, at the spelling of ss or ß, at the money, euro or CHF, and at the date. Those are the clues.',
        },
      },
      {
        pause: 'Fragen? Any questions about the three countries or the words? Hold V to talk, or type it.',
      },
      {
        say: 'The three countries share one language, and each wears it differently. Learn to enjoy that. It is part of why German is fun.',
      },
    ],
    recap: [
      'Food, tickets and bags have different names in each country: Brötchen, Semmel, Brötli. Understand them all.',
      'Switzerland writes ss, not ß, and uses the franc; Austria says Jänner; both use their own greetings.',
      'Dialect is not a barrier: ask politely for Hochdeutsch or for slower speech.',
      'Dates, prices, spelling and food words are clues to where a text is from.',
    ],
    words: [
      { term: 'die Semmel', means: 'the roll (Austria)', say: 'dee ZEM-el' },
      { term: 'das Brötchen', means: 'the roll (Germany)', say: 'dahs BRUHT-hhen' },
      { term: 'das Obers', means: 'the cream (Austria)', say: 'dahs OH-bers' },
      { term: 'der Topfen', means: 'quark (Austria)', say: 'dair TOP-fen' },
      { term: 'die Marille', means: 'the apricot (Austria)', say: 'dee mah-RIL-uh' },
      { term: 'das Billett', means: 'the ticket (Switzerland)', say: 'dahs bil-YET' },
      { term: 'das Velo', means: 'the bicycle (Switzerland)', say: 'dahs VAY-loh' },
      { term: 'die Glace', means: 'ice cream (Switzerland)', say: 'dee GLAHS' },
      { term: 'das Sackerl', means: 'the bag (Austria)', say: 'dahs ZAH-kerl' },
      { term: 'Hochdeutsch', means: 'standard German', say: 'HOHKH-doych' },
      { term: 'der Dialekt', means: 'dialect', say: 'dair dee-ah-LEKT' },
      { term: 'Grüezi', means: 'hello (Switzerland)', say: 'GREW-et-see' },
    ],
    homework: {
      deed: 'Build a three-country table of twelve words and check each one',
      how: '1. Draw a table with three columns: Deutschland, Österreich, Schweiz.\n2. Fill twelve rows with things from today: roll, cream, ticket, bag, bike, January, ice cream and more.\n3. Check each word on one real site from each country, for example tagesschau.de, orf.at and srf.ch, or in a dictionary.\n4. Mark three words you want to understand but never use yourself.\n5. Photograph or save the table to show.',
      link: 'https://www.srf.ch',
    },
  },
  {
    id: 'germ302-9',
    title: 'Your first week at a German workplace',
    minutes: 13,
    goals: [
      'Ask how a team talks to each other, du or Sie',
      'Use the small words of the office day and call in sick',
      'Write a short hello to a team in German',
    ],
    steps: [
      {
        say: 'Guten Abend! Unit 3 is about real work. Today: a new job in German, from the first handshake to a first email to the whole team.',
        board: {
          title: 'GERM 302 · Lesson 9: The first week at work',
          lines: [
            'Meeting a team: du or Sie?',
            'The small words of the office day',
            'Asking for help, calling in sick',
            'A first email to the team',
          ],
        },
      },
      {
        say: 'The case: you start a three-month internship at a software firm in Stuttgart. It is Monday, 9 AM. A woman says: Willkommen im Team!',
      },
      {
        say: 'Your first hour is names and tone. Ask once, early, and then follow the team.',
        board: {
          title: 'Names and tone',
          lines: [
            'Ich bin neu hier. Ich heiße Sam Reed.',
            'Duzt man sich hier?',
            'With du: first names. With Sie: Frau, Herr.',
            'With a doctorate: Frau Dr. Keller',
            'Follow what your manager does',
          ],
        },
      },
      {
        phrase: { text: 'Ich bin neu hier.', say: 'ihh bin NOY heer', means: 'I am new here.' },
      },
      {
        phrase: { text: 'Duzt man sich hier?', say: 'DOOTST mahn zihh heer', means: 'Do people use du here?' },
      },
      {
        say: 'Many German firms, especially tech and creative ones, use du with everyone, even the boss. Banks, ministries and old firms often keep Sie.',
      },
      {
        say: 'Next, the words of an ordinary office day.',
        board: {
          title: 'The office day',
          lines: [
            'Guten Morgen! (until about ten)',
            'Mahlzeit! (around lunchtime, in many offices)',
            'die Besprechung = the meeting',
            'die Kaffeeküche = the coffee kitchen',
            'Schönen Feierabend! = Enjoy your evening!',
          ],
        },
      },
      {
        phrase: { text: 'Schönen Feierabend!', say: 'SHUH-nen FY-uh-ah-bent', means: 'Enjoy your evening off!' },
      },
      {
        check: {
          ask: 'At 12:30 in a German office hallway a colleague says something to you in passing. Which greeting is common then?',
          replies: ['Gute Nacht!', 'Mahlzeit!', 'Guten Abend!'],
          right: 1,
          why: 'Mahlzeit is a lunchtime greeting in many offices, a little like Enjoy your meal. Nobody expects a long answer: say Mahlzeit back.',
        },
      },
      {
        phrase: { text: 'Mahlzeit!', say: 'MAHL-tsite', means: 'Enjoy your meal! (a lunchtime greeting)' },
      },
      {
        say: 'Now trouble and help. Ask a colleague for help early. Germans respect a short, clear question much more than a long silence.',
      },
      {
        say: 'Help and sick days. Learn these before you need them.',
        board: {
          title: 'Asking and calling in sick',
          lines: [
            'Entschuldigung, wo finde ich den Drucker?',
            'Kannst du mir kurz helfen? (du)',
            'Könnten Sie mir kurz helfen? (Sie)',
            'Ich bin heute krank und kann nicht kommen.',
            'Tell the office early, and ask what proof they need',
          ],
        },
      },
      {
        speak: { text: 'Wo finde ich den Drucker?', say: 'voh FIN-duh ihh dain DROO-ker', means: 'Where do I find the printer?' },
      },
      {
        speak: { text: 'Kannst du mir kurz helfen?', say: 'kahnst doo meer koorts HEL-fen', means: 'Can you help me for a moment?' },
      },
      {
        speak: {
          text: 'Ich bin heute krank und kann nicht kommen.',
          say: 'ihh bin HOY-tuh krahnk oont kahn nihht KOM-en',
          means: 'I am sick today and cannot come.',
        },
      },
      {
        say: 'Report sick on the first morning. A doctor’s note is due after a few days, or from day one if the employer asks. Read your contract.',
      },
      {
        check: {
          ask: 'Your manager, Frau Keller, uses Sie with you. You need a moment of her time. What do you say?',
          replies: ['Könnten Sie mir kurz helfen?', 'Kannst du mir kurz helfen?', 'Hilf mir mal!'],
          right: 0,
          why: 'She uses Sie, so you do too: Könnten Sie … The second is du, and the third is an order. Wait until she offers the du.',
        },
      },
      {
        say: 'Now the result. Your manager asks for a short hello to the whole team. Three or four lines: who you are, why you are there, a friendly end.',
      },
      {
        say: 'Here is a team email. Note that it names women and men.',
        board: {
          title: 'A first email to the team',
          lines: [
            'Liebe Kolleginnen und Kollegen,',
            'ich bin Sam und seit Montag Praktikant im Team.',
            'Ich freue mich auf die Zusammenarbeit.',
            'Bei Fragen bin ich gern erreichbar.',
            'Viele Grüße, Sam',
          ],
        },
      },
      {
        say: 'Kolleginnen und Kollegen names both women and men. Many offices write it that way. If your team uses Sie, close with Mit freundlichen Grüßen instead.',
      },
      {
        translate: {
          ask: 'Write in German: I am new here.',
          accept: ['Ich bin neu hier.', 'ich bin hier neu', 'ich bin neu im team', 'ich bin neu'],
          hint: 'Ich bin …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Do people use du here?',
          accept: [
            'Duzt man sich hier?',
            'duzt man sich hier',
            'sagt man hier du',
            'sagt man hier du oder sie',
            'duzen sich die leute hier',
            'duzen sich hier alle',
          ],
          hint: 'Duzt …',
        },
      },
      {
        listen: {
          text: 'Schönen Feierabend!',
          ask: 'When is this said?',
          replies: ['At the start of the morning', 'At a birthday party', 'At the end of the working day'],
          right: 2,
          why: 'Feierabend is the free evening after work. Schönen Feierabend! wishes you a good one, and colleagues say it as they leave.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find out whether to use du or Sie at a new job.',
          look: ['ask', 'manager', 'follow', 'Duzt'],
          model: 'You ask once, early: Duzt man sich hier? Then you follow what your manager and colleagues do. If in doubt, use Sie until someone offers the du.',
        },
      },
      {
        pause: 'Fragen? Any questions about the first week at a German workplace? Hold V to talk, or type it.',
      },
      {
        say: 'Tomorrow, listen to how people greet each other in the morning. The rhythm of an office is learned by ear before it is learned by rule.',
      },
    ],
    recap: [
      'Ask once, early: Duzt man sich hier? Then follow your manager’s lead: first names with du, Frau or Herr with Sie.',
      'Office words: Mahlzeit at lunchtime, Besprechung for a meeting, Schönen Feierabend at the end of the day.',
      'Ask for help with a short, clear question. Report sick on the first morning and ask what proof is needed.',
      'A team hello names women and men: Liebe Kolleginnen und Kollegen.',
    ],
    words: [
      { term: 'das Team', means: 'the team', say: 'dahs TEEM' },
      { term: 'der Kollege, die Kollegin', means: 'colleague', say: 'dair koh-LAY-guh, dee koh-LAY-gin' },
      { term: 'die Besprechung', means: 'the meeting', say: 'dee buh-SHPREHH-oong' },
      { term: 'der Feierabend', means: 'the free evening after work', say: 'dair FY-uh-ah-bent' },
      { term: 'Mahlzeit!', means: 'enjoy your meal (a lunchtime greeting)', say: 'MAHL-tsite' },
      { term: 'der Praktikant', means: 'the intern', say: 'dair prahk-tee-KAHNT' },
      { term: 'krank', means: 'sick', say: 'KRAHNK' },
      { term: 'der Drucker', means: 'the printer', say: 'dair DROO-ker' },
      { term: 'die Zusammenarbeit', means: 'the cooperation', say: 'dee tsoo-ZAH-men-ar-bite' },
      { term: 'erreichbar', means: 'reachable', say: 'air-RYHH-bar' },
    ],
    homework: {
      deed: 'Write a first-day hello email to a team, in German, and rehearse it',
      how: '1. Imagine a real workplace you might join: a summer job, an internship, a club.\n2. Write a four-line email to the team: who you are, why you are there, one friendly sentence, a closing.\n3. Write it once for a du team and once for a Sie team.\n4. Add three questions you would ask on day one, such as Duzt man sich hier?\n5. Read it aloud, record a one-minute voice memo, and keep the file and the text to show.',
    },
  },
  {
    id: 'germ302-10',
    title: 'On the phone: appointments, spelling and messages',
    minutes: 14,
    goals: [
      'Make or move an appointment in German by phone',
      'Spell your name and take in a day and a time',
      'Leave a clear message on an answering machine',
    ],
    steps: [
      {
        say: 'Guten Abend! The phone is the hardest place for any language: no face, no gestures. Today you get a plan for a real call.',
        board: {
          title: 'GERM 302 · Lesson 10: The phone',
          lines: [
            'Calling a practice or an office',
            'Spelling your name',
            'Days and times for an appointment',
            'A message on the machine',
          ],
        },
      },
      {
        say: 'The case: your dentist visit is on Tuesday, but you have class. You call the Praxis, the practice, to move it: speak, spell, agree a time.',
      },
      {
        phrase: { text: 'Praxis Dr. Berger, guten Tag.', say: 'PRAHK-sis dok-TOR BAIR-ger GOO-ten TAHK', means: 'Dr. Berger’s practice, hello.' },
      },
      {
        say: 'A German office answers with the name of the place and then Guten Tag. Answer with your own name, and then your wish in one sentence.',
      },
      {
        say: 'Your wish, in one clear sentence. Use Sie, of course.',
        board: {
          title: 'Your wish',
          lines: [
            'Mein Name ist Sam Reed.',
            'Ich möchte einen Termin vereinbaren.',
            'Ich muss meinen Termin verschieben.',
            'Hätten Sie einen Termin am Donnerstag?',
            'Passt Ihnen Freitag um halb vier?',
          ],
        },
      },
      {
        phrase: {
          text: 'Ich möchte meinen Termin verschieben.',
          say: 'ihh MUHKH-tuh MINE-en tair-MEEN fair-SHEE-ben',
          means: 'I would like to move my appointment.',
        },
      },
      {
        phrase: {
          text: 'Hätten Sie einen Termin am Donnerstag?',
          say: 'HET-en zee INE-en tair-MEEN ahm DON-ers-tahk',
          means: 'Do you have an appointment on Thursday?',
        },
      },
      {
        say: 'Next they will ask for your name: Wie schreibt man das? So you must spell it in German letter names. Practice your own name until it is smooth.',
      },
      {
        phrase: { text: 'Wie schreibt man das?', say: 'vee SHRY-bt mahn dahs', means: 'How do you spell that?' },
      },
      {
        say: 'A few letters trip English speakers. Say them the German way.',
        board: {
          title: 'Letters that trip you',
          lines: [
            'E = eh · I = ee · J = yot',
            'G = gay · V = fow · W = vay',
            'Y = EWP-si-lon · Z = tset',
            'Q = koo · R = err (rolled or soft)',
            'Ä = ah-Umlaut · ß = ess-tset',
          ],
        },
      },
      {
        speak: { text: 'Weber: W, E, B, E, R', say: 'VAY-ber: vay, eh, bay, eh, err', means: 'Weber, spelled out' },
      },
      {
        say: 'Times: offices often use the 24-hour clock. Vierzehn Uhr dreißig is 14:30, which is 2:30 PM. Everyday speech says halb drei.',
      },
      {
        say: 'Days and times, the way an assistant says them.',
        board: {
          title: 'Days and times',
          lines: [
            'Dienstag um halb vier = Tuesday at 3:30',
            'vierzehn Uhr dreißig = 14:30 = 2:30 PM',
            'am Vormittag = in the morning',
            'am Nachmittag = in the afternoon',
            'nächste Woche = next week',
          ],
        },
      },
      {
        check: {
          ask: 'The assistant says: Wir hätten Donnerstag um vierzehn Uhr dreißig. What time is that?',
          replies: ['1:30 PM', '2:30 PM', '2:30 AM'],
          right: 1,
          why: 'Vierzehn is 14, and 14:30 is 2:30 PM. Add twelve to the afternoon hours, and say halb drei for the same time in everyday speech.',
        },
      },
      {
        say: 'If nobody answers, you reach the Anrufbeantworter, the answering machine. Say who you are, why you call, your number and thanks, slowly.',
      },
      {
        say: 'A message that anyone can follow.',
        board: {
          title: 'A message on the machine',
          lines: [
            'Guten Tag, hier spricht Sam Reed.',
            'Ich möchte meinen Termin am Dienstag verschieben.',
            'Meine Nummer ist …',
            'Bitte rufen Sie mich zurück.',
            'Vielen Dank. Auf Wiederhören!',
          ],
        },
      },
      {
        speak: { text: 'Bitte rufen Sie mich zurück.', say: 'BIT-uh ROO-fen zee mihh tsoo-REWK', means: 'Please call me back.' },
      },
      {
        say: 'Notice Auf Wiederhören. You cannot see each other on the phone, so it says hear again, not see again. Auf Wiedersehen is heard too.',
      },
      {
        check: {
          ask: 'Why do many people say Auf Wiederhören, rather than Auf Wiedersehen, at the end of a phone call?',
          replies: [
            'It is only for formal emails',
            'It is only for friends',
            'You cannot see each other, so it says hear again',
          ],
          right: 2,
          why: 'Wiedersehen means see again, and on the phone nobody sees anyone. Wiederhören means hear again, the classic wish at the end of a call, though Auf Wiedersehen is heard too.',
        },
      },
      {
        speak: { text: 'Vielen Dank. Auf Wiederhören!', say: 'FEE-len DAHNK. owf VEE-der-huh-ren', means: 'Thank you. Goodbye!' },
      },
      {
        lab: {
          title: 'Calling the practice',
          at: 0,
          intro: 'Come to the demonstration table. A telephone stands here, and the practice is on the line. Move your appointment.',
          steps: [
            {
              do: 'Pick up the receiver',
              see: 'A voice answers: Praxis Dr. Berger, guten Tag. You have a moment to speak, so use your one clear sentence.',
            },
            {
              do: 'Say who you are and what you want',
              ask: 'Which opening is best?',
              replies: [
                'Hallo, ich will einen anderen Termin.',
                'Ich bin Sam. Wann haben Sie Zeit?',
                'Mein Name ist Sam Reed. Ich möchte meinen Termin verschieben.',
              ],
              right: 2,
              why: 'Name, then wish, in polite Sie, is the clean opening. The first sounds demanding, and the second asks the office’s question back.',
            },
            {
              do: 'The assistant: Wie schreibt man Ihren Namen?',
              ask: 'What is she asking?',
              replies: ['The spelling of your name', 'Your date of birth', 'Your address'],
              right: 0,
              why: 'Schreiben is to write, so Wie schreibt man das? asks how the word is spelled. Spell it letter by letter, in German.',
            },
            {
              do: 'She offers: Donnerstag um halb zehn, passt das?',
              ask: 'You have class then. How do you decline politely?',
              replies: [
                'Nein, das geht nicht.',
                'Leider nicht. Hätten Sie am Nachmittag etwas frei?',
                'Ich habe keine Zeit am Donnerstag.',
              ],
              right: 1,
              why: 'Leider nicht and a new request keeps the call friendly and moving. The others only close doors.',
            },
            {
              do: 'Repeat and say goodbye',
              see: 'You repeat the new day and time, she writes it down, and you say Vielen Dank und auf Wiederhören. She says: Sie bekommen eine Bestätigung per SMS.',
            },
          ],
          record: 'Write the day, the time and the place of your next real appointment, the German way.',
          after: 'You asked, spelled, agreed and said goodbye in German. Repeating the time back is the habit that saves most mistakes.',
        },
      },
      {
        translate: {
          ask: 'Write in German: I would like to move my appointment.',
          accept: [
            'Ich möchte meinen Termin verschieben.',
            'ich möchte meinen termin verschieben',
            'ich moechte meinen termin verschieben',
            'ich würde gern meinen termin verschieben',
            'ich muss meinen termin verschieben',
          ],
          hint: 'Ich möchte …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Please call me back.',
          accept: [
            'Bitte rufen Sie mich zurück.',
            'rufen sie mich bitte zurück',
            'rufen sie mich bitte zurueck',
            'bitte rufen sie mich zurueck',
            'könnten sie mich bitte zurückrufen',
            'bitte rufen sie mich an',
          ],
          hint: 'Bitte rufen …',
        },
      },
      {
        listen: {
          text: 'Dienstag um vierzehn Uhr dreißig, passt das?',
          ask: 'What does the assistant offer?',
          replies: ['Tuesday at 3:00 PM', 'Thursday at 2:30 PM', 'Tuesday at 2:30 PM'],
          right: 2,
          why: 'Dienstag is Tuesday and vierzehn Uhr dreißig is 14:30, so 2:30 PM. Always repeat day and time back to check it.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of a phone call in German in your own words, in order.',
          example: 'Name, wish, spell, agree on time, repeat, Auf Wiederhören.',
        },
      },
      {
        pause: 'Fragen? Any questions about phone calls, spelling or times? Hold V to talk, or type it.',
      },
      {
        say: 'After a real call, write the day and time down at once, and keep the confirmation. A message or a text from the office is normal and worth saving.',
      },
    ],
    recap: [
      'Name, wish, spell, agree, repeat: that is a whole phone call. Use Sie and one clear sentence.',
      'Spell names with the German letter names, and take in times in the 24-hour style: vierzehn Uhr dreißig is 2:30 PM.',
      'On a machine: your name, your reason, your number, thanks. End with Auf Wiederhören.',
      'Repeat the day and time back before you hang up, and keep the confirmation.',
    ],
    words: [
      { term: 'der Termin', means: 'appointment', say: 'dair tair-MEEN' },
      { term: 'vereinbaren', means: 'to arrange', say: 'fair-INE-bar-en' },
      { term: 'verschieben', means: 'to move, to postpone', say: 'fair-SHEE-ben' },
      { term: 'die Praxis', means: 'the (medical) practice', say: 'dee PRAHK-sis' },
      { term: 'buchstabieren', means: 'to spell', say: 'bookh-shtah-BEE-ren' },
      { term: 'der Anrufbeantworter', means: 'the answering machine', say: 'dair AHN-roof-buh-ahnt-vor-ter' },
      { term: 'zurückrufen', means: 'to call back', say: 'tsoo-REWK-roo-fen' },
      { term: 'die Bestätigung', means: 'the confirmation', say: 'dee buh-SHTAY-tee-goong' },
      { term: 'Auf Wiederhören!', means: 'goodbye (on the phone)', say: 'owf VEE-der-huh-ren' },
      { term: 'leider', means: 'unfortunately', say: 'LY-der' },
    ],
    homework: {
      deed: 'Leave a German voicemail for a partner, with a spelled name and a time',
      how: '1. Write a short script: who you are, why you call, a day and time, your name spelled out, a thank-you.\n2. Use Sie: pretend you are calling an office to move an appointment.\n3. Read it aloud twice. Then record a voice message on your phone.\n4. Send it to a language partner, tutor or friend who can check it, or keep it to show.\n5. Do not call a real doctor or office for practice. Use a friend, or the Tandem app.',
      link: 'https://www.tandem.net',
    },
  },
  {
    id: 'germ302-11',
    title: 'At a German university: Sprechstunde and Hausarbeit',
    minutes: 13,
    goals: [
      'Write to a professor and speak in office hours with Sie',
      'Name the main parts of a German course',
      'Show your sources and ask early for more time',
    ],
    steps: [
      {
        say: 'Guten Abend! Many students go abroad for a semester. Today you learn the German you need to talk to professors and hand in work.',
        board: {
          title: 'GERM 302 · Lesson 11: At the university',
          lines: [
            'The words of a German course',
            'Writing to a professor',
            'Speaking in office hours',
            'Sources and honesty',
          ],
        },
      },
      {
        say: 'The case: a semester in Heidelberg. A fifteen-page Hausarbeit is due in six weeks and you are lost, so you go to the Sprechstunde.',
      },
      {
        say: 'First the words. A German course has a few standard pieces.',
        board: {
          title: 'University words',
          lines: [
            'die Vorlesung = a lecture (a large class)',
            'das Seminar = a small discussion class',
            'die Hausarbeit = a term paper',
            'die Prüfung = the exam',
            'die Sprechstunde = office hours',
          ],
        },
      },
      {
        phrase: { text: 'die Hausarbeit', say: 'dee HOWS-ar-bite', means: 'the term paper' },
      },
      {
        phrase: { text: 'die Sprechstunde', say: 'dee SHPREHH-shtoon-duh', means: 'office hours' },
      },
      {
        say: 'With a professor you use Sie and the title: Frau Professor Keller, Herr Professor Becker. With a doctorate: Frau Dr. Keller. No first names.',
      },
      {
        say: 'Many professors list their hours online. Some ask you to register first: Bitte melden Sie sich vorher per E-Mail an. If so, do exactly that.',
      },
      {
        say: 'The email that gets you an answer. Short, formal, one question.',
        board: {
          title: 'Email to a professor',
          lines: [
            'Sehr geehrte Frau Professor Keller,',
            'ich besuche Ihr Seminar am Mittwoch.',
            'Ich hätte eine Frage zur Hausarbeit.',
            'Wann ist Ihre Sprechstunde?',
            'Mit freundlichen Grüßen, Sam Reed (Matrikelnummer …)',
          ],
        },
      },
      {
        phrase: {
          text: 'Ich hätte eine Frage zur Hausarbeit.',
          say: 'ihh HET-uh INE-uh FRAH-guh tsoor HOWS-ar-bite',
          means: 'I have a question about the term paper.',
        },
      },
      {
        phrase: { text: 'Wann ist Ihre Sprechstunde?', say: 'vahn ist EE-ruh SHPREHH-shtoon-duh', means: 'When are your office hours?' },
      },
      {
        check: {
          ask: 'Which is the best opening for an email to a professor you have never met?',
          replies: ['Hi Professor Keller!', 'Sehr geehrte Frau Professor Keller,', 'Hallo Frau Keller, was geht?'],
          right: 1,
          why: 'A formal title and Sehr geehrte show respect in a first email. Hi and Was geht are for friends and would feel careless.',
        },
      },
      {
        say: 'In the office hour say who you are, which class, and your question, in one breath. Then listen. Short, clear questions get the best answers.',
      },
      {
        say: 'In the Sprechstunde, in order.',
        board: {
          title: 'In the office hour',
          lines: [
            'Guten Tag, Frau Professor. Ich bin Sam Reed.',
            'Ich bin in Ihrem Seminar am Mittwoch.',
            'Mein Thema ist … Ist das zu breit?',
            'Könnten Sie das bitte noch einmal erklären?',
            'Vielen Dank für Ihre Zeit.',
          ],
        },
      },
      {
        speak: {
          text: 'Guten Tag, Frau Professor. Ich bin Sam Reed.',
          say: 'GOO-ten TAHK, frow pro-FES-or. ihh bin sam reed',
          means: 'Hello, Professor. I am Sam Reed.',
        },
      },
      {
        speak: {
          text: 'Könnten Sie das bitte noch einmal erklären?',
          say: 'KUHN-ten zee dahs BIT-uh nokh INE-mahl air-KLAY-ren',
          means: 'Could you please explain that once more?',
        },
      },
      {
        speak: { text: 'Vielen Dank für Ihre Zeit.', say: 'FEE-len DAHNK fewr EE-ruh TSITE', means: 'Thank you for your time.' },
      },
      {
        say: 'Now an honesty rule. Every idea and quotation in a Hausarbeit must show its source. Copying without saying so is Plagiat, taken seriously.',
      },
      {
        say: 'Sources are how you show that you did the work.',
        board: {
          title: 'Sources and honesty',
          lines: [
            'die Quelle = the source',
            'das Zitat = the quotation',
            'das Plagiat = copying without saying so',
            'Another person’s words: quotation marks',
            'Give author, year and page',
          ],
        },
      },
      {
        check: {
          ask: 'You copy a paragraph from a website, change two words and hand it in. Is that fine?',
          replies: [
            'Yes, websites are free to copy',
            'Yes, if you change two words',
            'No, it is a Plagiat unless you quote and cite it',
          ],
          right: 2,
          why: 'Changing a few words does not make it yours. Put quotes around it and name the source, or put the idea in your own words and still name the source.',
        },
      },
      {
        say: 'If you cannot make a deadline, ask before it, not after. Write early, say why in one sentence, and then ask what is possible.',
      },
      {
        phrase: {
          text: 'Wäre eine Verlängerung der Abgabefrist möglich?',
          say: 'VAIR-uh INE-uh fair-LENG-uh-roong dair AHP-gah-buh-frist MUHK-lihh',
          means: 'Would an extension of the deadline be possible?',
        },
      },
      {
        translate: {
          ask: 'Write in German: I have a question about the term paper. (to a professor)',
          accept: [
            'Ich hätte eine Frage zur Hausarbeit.',
            'ich habe eine frage zur hausarbeit',
            'ich haette eine frage zur hausarbeit',
            'ich hätte eine frage zu meiner hausarbeit',
            'ich habe eine frage zu meiner hausarbeit',
          ],
          hint: 'Ich hätte …',
        },
      },
      {
        translate: {
          ask: 'Write in German: When are your office hours? (to a professor)',
          accept: [
            'Wann ist Ihre Sprechstunde?',
            'wann ist ihre sprechstunde',
            'wann haben sie sprechstunde',
            'wann ist ihre sprechstunde denn',
            'wann findet ihre sprechstunde statt',
          ],
          hint: 'Wann …',
        },
      },
      {
        listen: {
          text: 'Bitte melden Sie sich vorher per E-Mail an.',
          ask: 'What must you do?',
          replies: ['Phone the next day', 'Write an email first', 'Come without an appointment'],
          right: 1,
          why: 'Sich anmelden is to register, and per E-Mail says how. Come to the office hour only after you have written, if she asks it.',
        },
      },
      {
        explain: {
          ask: 'Explain how to prepare for a first office hour with a professor.',
          look: ['Sie', 'email', 'question', 'Sprechstunde'],
          model: 'I write a short formal email in Sie to ask when the Sprechstunde is, if I must register. Then I prepare one clear question, say who I am and thank her.',
        },
      },
      {
        pause: 'Fragen? Any questions about German universities, professors or sources? Hold V to talk, or type it.',
      },
      {
        say: 'Next time you read an article, circle its sources. A good paper is built on them, and now you know the German words for it.',
      },
    ],
    recap: [
      'Vorlesung, Seminar, Hausarbeit, Prüfung and Sprechstunde are the pieces of a German course.',
      'Professors get Sie and their title. An email: Sehr geehrte Frau Professor …, one question, Mit freundlichen Grüßen.',
      'In the office hour: who you are, which class, one clear question, and thanks.',
      'Name every source. Plagiat is copying without saying so. Ask early if you need more time.',
    ],
    words: [
      { term: 'die Vorlesung', means: 'the lecture', say: 'dee FOR-lay-zoong' },
      { term: 'das Seminar', means: 'the seminar', say: 'dahs zeh-mee-NAR' },
      { term: 'die Hausarbeit', means: 'the term paper', say: 'dee HOWS-ar-bite' },
      { term: 'die Prüfung', means: 'the exam', say: 'dee PREW-foong' },
      { term: 'die Sprechstunde', means: 'office hours', say: 'dee SHPREHH-shtoon-duh' },
      { term: 'die Quelle', means: 'the source', say: 'dee KVEL-uh' },
      { term: 'das Zitat', means: 'the quotation', say: 'dahs tsee-TAHT' },
      { term: 'das Plagiat', means: 'plagiarism', say: 'dahs plah-gee-AHT' },
      { term: 'die Abgabefrist', means: 'the deadline', say: 'dee AHP-gah-buh-frist' },
      { term: 'sich anmelden', means: 'to register', say: 'zihh AHN-mel-den' },
    ],
    homework: {
      deed: 'Write a German email to a professor and a short cited paragraph',
      how: '1. Choose a real or imagined question about a course, such as the topic of a paper.\n2. Write a formal email in German: Sehr geehrte Frau Professor … or Herr Professor …, your class, one question, Mit freundlichen Grüßen.\n3. Check the spelling of every word in a dictionary.\n4. Write a three-sentence paragraph on any topic, with one quotation in quotation marks and its source named.\n5. Save both files to show. If you have a German teacher, ask for feedback.',
      link: 'https://www.duden.de',
    },
  },
  {
    id: 'germ302-12',
    title: 'A dinner invitation: manners and a thank-you',
    minutes: 13,
    goals: [
      'Arrive, greet and give a small gift the German way',
      'Behave and speak well at the table, and decline kindly',
      'Write a short thank-you after a visit',
    ],
    steps: [
      {
        say: 'Guten Abend! A home is where German is most personal. Today: an invitation to dinner, from the doorbell to the thank-you note.',
        board: {
          title: 'GERM 302 · Lesson 12: A dinner invitation',
          lines: [
            'At the door, on time, with a gift',
            'At the table: Guten Appetit, Prost',
            'Seconds and saying no kindly',
            'The thank-you message',
          ],
        },
      },
      {
        say: 'The case: Jonas, a friend from class, invites you to dinner at his parents’ flat on Saturday at seven. His mother, Frau Weber, opens the door.',
      },
      {
        say: 'Be on time. In Germany pünktlich is a form of respect. Arrive at seven, or a few minutes after, not early, and message if you will be late.',
      },
      {
        check: {
          ask: 'You arrive at 6:40 for a dinner at 7:00. What is best?',
          replies: [
            'Ring the bell at once',
            'Walk around, then ring at about seven',
            'Message that you will come at eight',
          ],
          right: 1,
          why: 'Arriving early can embarrass a host who is still cooking. A short walk and a ring at seven, or a few minutes after, is the polite habit.',
        },
      },
      {
        say: 'At the door, the first minute is all small words.',
        board: {
          title: 'At the door',
          lines: [
            'Guten Abend, Frau Weber. Danke für die Einladung!',
            'Das ist für Sie. (a small gift)',
            'Soll ich die Schuhe ausziehen?',
            'Hausschuhe = house slippers',
            'Vielen Dank, dass ich kommen durfte.',
          ],
        },
      },
      {
        phrase: { text: 'Danke für die Einladung!', say: 'DAHN-kuh fewr dee INE-lah-doong', means: 'Thank you for the invitation!' },
      },
      {
        phrase: { text: 'Soll ich die Schuhe ausziehen?', say: 'zol ihh dee SHOO-uh OWS-tsee-en', means: 'Should I take off my shoes?' },
      },
      {
        say: 'Many homes ask guests to take off their shoes, so asking is polite. Flowers or chocolates are normal gifts. Wine fits when you know they drink it.',
      },
      {
        say: 'At the table, wait until all have food. Someone says Guten Appetit; you answer Danke, gleichfalls. Glasses: look into the eyes and say Prost.',
      },
      {
        say: 'The table has its own small script.',
        board: {
          title: 'At the table',
          lines: [
            'Guten Appetit! – Danke, gleichfalls!',
            'Prost! (look into the eyes)',
            'Es schmeckt sehr gut.',
            'Ich nehme gern noch etwas.',
            'Danke, ich bin satt.',
          ],
        },
      },
      {
        phrase: { text: 'Guten Appetit!', say: 'GOO-ten ah-peh-TEET', means: 'Enjoy your meal!' },
      },
      {
        phrase: { text: 'Es schmeckt sehr gut.', say: 'es SHMEKT zair GOOT', means: 'It tastes very good.' },
      },
      {
        speak: { text: 'Ich nehme gern noch etwas.', say: 'ihh NAY-muh gairn nokh ET-vahs', means: 'I would gladly have some more.' },
      },
      {
        speak: { text: 'Danke, ich bin satt.', say: 'DAHN-kuh, ihh bin ZAHT', means: 'Thank you, I am full.' },
      },
      {
        speak: { text: 'Danke, gleichfalls!', say: 'DAHN-kuh, GLYHH-fahls', means: 'Thanks, you too!' },
      },
      {
        check: {
          ask: 'Frau Weber offers you more potatoes. You are full. What do you say?',
          replies: [
            'Nein, das ist mir zu viel.',
            'Ich esse das nicht.',
            'Danke, ich bin satt. Es hat sehr gut geschmeckt.',
          ],
          right: 2,
          why: 'Danke, ich bin satt and a compliment is polite and clear. A bare no, or a refusal of the food, feels cold to a host.',
        },
      },
      {
        say: 'A dinner often lasts two or three hours, so do not rush. Stay for dessert and for a coffee, if one is offered.',
      },
      {
        say: 'Conversation: at a German table people talk about food, travel, study, work and family. They tend to avoid asking about money or pay.',
      },
      {
        lab: {
          title: 'Dinner with the regulars',
          at: 2,
          intro: 'Come to the stammtisch. Uwe’s wife has made a big pot of Eintopf, a thick stew, and everyone is waiting for you to sit.',
          steps: [
            {
              do: 'Sit down and wait',
              see: 'The regulars wait with their spoons. Then Uwe lifts his glass and says Prost! to all.',
            },
            {
              do: 'Uwe lifts his glass: Prost!',
              ask: 'What do you do?',
              replies: ['Drink at once, looking away', 'Look him in the eyes and say Prost', 'Say nothing and wait'],
              right: 1,
              why: 'Eye contact and Prost is the custom when glasses meet. Looking away is a small rudeness that people do notice.',
            },
            {
              do: 'Frau Seidel offers more soup',
              ask: 'You would love more. What do you say?',
              replies: ['Gib mir mehr, bitte!', 'Ich nehme das, ja.', 'Ja, gern. Es schmeckt wunderbar!'],
              right: 2,
              why: 'Ja, gern and a compliment is warm and polite. The others sound like orders.',
            },
            {
              do: 'It is late. Time to go.',
              ask: 'Which goodbye is right for the hosts?',
              replies: ['Tschüss, das war okay.', 'Vielen Dank für den schönen Abend!', 'Gute Nacht, ich muss weg.'],
              right: 1,
              why: 'Thank them for the evening before you go. A word of thanks matters more than the length of the speech.',
            },
          ],
          record: 'Write three things you would say at a German table, and when.',
          after: 'You waited, toasted, said yes to seconds and thanked the hosts. Those four moments carry most of the etiquette.',
        },
      },
      {
        say: 'The next day, send a thank-you. It takes two minutes. It is remembered long after the dinner, and it makes the next invitation likely.',
      },
      {
        say: 'A thank-you that sounds like you.',
        board: {
          title: 'A thank-you message',
          lines: [
            'Liebe Frau Weber,',
            'vielen Dank für den schönen Abend und das Essen.',
            'Die Suppe war ausgezeichnet.',
            'Ich freue mich, Sie bald wiederzusehen.',
            'Viele Grüße, Sam',
          ],
        },
      },
      {
        translate: {
          ask: 'Write in German: Thank you for the invitation!',
          accept: [
            'Danke für die Einladung!',
            'vielen dank für die einladung',
            'vielen dank fuer die einladung',
            'danke fuer die einladung',
            'danke für die einladung',
          ],
          hint: 'Danke für …',
        },
      },
      {
        translate: {
          ask: 'Write in German: It tastes very good.',
          accept: [
            'Es schmeckt sehr gut.',
            'es schmeckt super',
            'es schmeckt sehr lecker',
            'es schmeckt wunderbar',
            'es schmeckt prima',
            'das schmeckt sehr gut',
            'das schmeckt wunderbar',
          ],
          hint: 'Es schmeckt …',
        },
      },
      {
        listen: {
          text: 'Guten Appetit!',
          ask: 'What do you answer?',
          replies: ['Gute Nacht!', 'Bitte schön!', 'Danke, gleichfalls!'],
          right: 2,
          why: 'Gleichfalls means likewise: you wish the same back. Bitte schön answers a thank-you, not a Guten Appetit.',
        },
      },
      {
        explain: {
          ask: 'Explain what you do from the doorbell to the goodbye at a German dinner.',
          look: ['pünktlich', 'gift', 'Appetit', 'thank'],
          model: 'I arrive on time with a small gift and ask about shoes. At the table I wait for Guten Appetit and say Prost with eye contact. I thank the hosts at the end and the next day.',
        },
      },
      {
        pause: 'Fragen? Any questions about visits, tables or thank-you notes? Hold V to talk, or type it.',
      },
      {
        say: 'Next invitation, watch what your hosts do and copy them. Manners everywhere are learned by watching first, and nobody minds a polite guest who asks.',
      },
    ],
    recap: [
      'Be pünktlich, bring a small gift, and ask about shoes: Soll ich die Schuhe ausziehen?',
      'At the table wait for Guten Appetit, answer Danke, gleichfalls, and say Prost with eye contact.',
      'Accept seconds with Gern, decline with Danke, ich bin satt, and always praise the food.',
      'A short thank-you the next day is the finishing touch: Vielen Dank für den schönen Abend.',
    ],
    words: [
      { term: 'die Einladung', means: 'the invitation', say: 'dee INE-lah-doong' },
      { term: 'pünktlich', means: 'on time', say: 'PEWNKT-lihh' },
      { term: 'das Gastgeschenk', means: 'the host gift', say: 'dahs GAHST-guh-shenk' },
      { term: 'Guten Appetit!', means: 'enjoy your meal', say: 'GOO-ten ah-peh-TEET' },
      { term: 'gleichfalls', means: 'likewise', say: 'GLYHH-fahls' },
      { term: 'Prost!', means: 'cheers', say: 'PROHST' },
      { term: 'satt', means: 'full (not hungry)', say: 'ZAHT' },
      { term: 'schmecken', means: 'to taste', say: 'SHMEK-en' },
      { term: 'noch etwas', means: 'some more', say: 'nokh ET-vahs' },
      { term: 'die Schuhe ausziehen', means: 'to take off the shoes', say: 'dee SHOO-uh OWS-tsee-en' },
    ],
    homework: {
      deed: 'Write and send a real thank-you message in German',
      how: '1. Think of someone who hosted you, helped you or taught you recently: a friend, a teacher, a language partner.\n2. Write a short thank-you in German of three or four lines. Use du or Sie as you would in speech, and match the opening and closing.\n3. Add one true detail, such as the food or what you learned.\n4. Check the spelling in a dictionary, then send it by message or on a card.\n5. Keep a copy or a photo to show.',
    },
  },
  {
    id: 'germ302-13',
    title: 'Your project, step 1: plan three real conversations',
    minutes: 13,
    goals: [
      'Find a real partner and ask for a conversation safely',
      'Set a small German goal you can check afterward',
      'Make a one-page phrase card for the talk',
    ],
    steps: [
      {
        say: 'Guten Abend! This is your capstone. For four lessons you carry one real project: three ten-minute conversations with a real German speaker.',
        board: {
          title: 'GERM 302 · Lesson 13: Plan your project',
          lines: [
            'Plan today, do, check, show',
            'A partner, a goal, a phrase card',
            'Permission and safety',
            'Something to keep',
          ],
        },
      },
      {
        say: 'Why conversations? Everything in this class, du and Sie, little words, idioms, three countries, only becomes real when a person answers you.',
      },
      {
        say: 'Here is what you will have in four lessons.',
        board: {
          title: 'What you will keep',
          lines: [
            'A partner and a schedule',
            'A one-page phrase card',
            'Three talks, with recordings or notes',
            'A log: what worked, what to fix',
            'A one-page summary to show',
          ],
        },
      },
      {
        say: 'Step one is a partner: a free exchange like the Tandem app, a German-speaking friend, or a conversation hour at a university near you.',
      },
      {
        say: 'Stay safe with strangers. Keep your address, phone and money details private. Meet in a public place with a friend told, or talk online.',
      },
      {
        say: 'Ask for what you need, in plain German.',
        board: {
          title: 'Asking a partner',
          lines: [
            'Ich lerne Deutsch und möchte gern üben.',
            'Wollen wir uns duzen?',
            'Hast du am Samstag zehn Minuten Zeit?',
            'Darf ich unser Gespräch aufnehmen?',
            'Bitte korrigiere mich, wenn ich Fehler mache.',
          ],
        },
      },
      {
        phrase: { text: 'Ich möchte gern Deutsch üben.', say: 'ihh MUHKH-tuh gairn DOYCH EW-ben', means: 'I would like to practice German.' },
      },
      {
        phrase: {
          text: 'Darf ich unser Gespräch aufnehmen?',
          say: 'dahrf ihh OON-zer guh-SHPRAYHH OWF-nay-men',
          means: 'May I record our conversation?',
        },
      },
      {
        say: 'Recording needs permission. Ask first, and do not record if the answer is no. In Germany, secret recording of a private talk can be a crime.',
      },
      {
        check: {
          ask: 'Your partner agrees to talk but says she is nervous about being recorded. What do you do?',
          replies: [
            'Record in secret, it is only for you',
            'Skip the recording and take notes afterward',
            'Record anyway and delete it later',
          ],
          right: 1,
          why: 'Her no is final. Notes written right after the talk give you most of the value of a recording, and keep her trust.',
        },
      },
      {
        check: {
          ask: 'Which goal is best for a first ten-minute talk?',
          replies: [
            'Speak perfectly from the start',
            'Learn every word of the topic first',
            'Ten minutes, mostly German, asking back at least five times',
          ],
          right: 2,
          why: 'A small goal you can check afterward is the best kind. Perfect German is not checkable, and no one learns every word first.',
        },
      },
      {
        phrase: { text: 'Hast du am Samstag Zeit?', say: 'hahst doo ahm ZAHMS-tahk TSITE', means: 'Do you have time on Saturday?' },
      },
      {
        phrase: { text: 'Bitte korrigiere mich.', say: 'BIT-uh kor-ee-GEE-ruh mihh', means: 'Please correct me.' },
      },
      {
        say: 'Your goal should be small, clear and checkable. Write it in German.',
        board: {
          title: 'Your goal',
          lines: [
            'Ich möchte zehn Minuten nur auf Deutsch sprechen.',
            'Ich möchte du und Sie richtig benutzen.',
            'Ich möchte doch, mal und denn richtig benutzen.',
            'Small, clear, checkable',
            'Not: Ich möchte fließend sprechen.',
          ],
        },
      },
      {
        speak: {
          text: 'Ich möchte zehn Minuten nur auf Deutsch sprechen.',
          say: 'ihh MUHKH-tuh tsayn mee-NOO-ten noor owf DOYCH SHPREH-hhen',
          means: 'I want to speak only German for ten minutes.',
        },
      },
      {
        say: 'Pick three topics you can talk about, such as your studies, your town and your week. For each, write four German words you will probably need.',
      },
      {
        say: 'Now the phrase card, one page with large letters.',
        board: {
          title: 'The phrase card',
          lines: [
            'Greeting, and du or Sie',
            'The five moves: greet, share, ask back, react, close',
            'Rescue: Wie bitte? Langsamer, bitte. Wie sagt man …?',
            'Two little words and one idiom you will try',
            'Your goal, at the top',
          ],
        },
      },
      {
        say: 'A note in front of you is not cheating. It is preparation, and professional speakers do it too. Make it big enough to read at a glance.',
      },
      {
        speak: { text: 'Wie bitte? Noch einmal, bitte.', say: 'vee BIT-uh? nokh INE-mahl BIT-uh', means: 'Pardon? Once more, please.' },
      },
      {
        speak: { text: 'Wollen wir uns duzen?', say: 'VOL-en veer OONS DOOT-sen', means: 'Shall we use du?' },
      },
      {
        translate: {
          ask: 'Write in German: May I record our conversation?',
          accept: [
            'Darf ich unser Gespräch aufnehmen?',
            'darf ich unser gespraech aufnehmen',
            'darf ich das gespräch aufnehmen',
            'darf ich unser gespräch aufzeichnen',
            'darf ich dich aufnehmen',
            'kann ich unser gespräch aufnehmen',
          ],
          hint: 'Darf ich …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Please correct me when I make mistakes. (to a friend)',
          accept: [
            'Bitte korrigiere mich, wenn ich Fehler mache.',
            'korrigiere mich bitte, wenn ich fehler mache',
            'bitte korrigier mich, wenn ich fehler mache',
            'korrigier mich bitte, wenn ich fehler mache',
            'bitte korrigiere mich wenn ich fehler mache',
            'korrigiere mich bitte wenn ich fehler mache',
          ],
          hint: 'Bitte korrigiere …',
        },
      },
      {
        listen: {
          text: 'Hast du am Samstag zehn Minuten Zeit zum Reden?',
          ask: 'What is she asking?',
          replies: [
            'Whether you have ten minutes to talk on Saturday',
            'Whether you can come for ten hours',
            'Whether you are free on Sunday',
          ],
          right: 0,
          why: 'Samstag is Saturday, zehn Minuten is ten minutes, and zum Reden is for talking. She is inviting you to a short chat.',
        },
      },
      {
        note: {
          prompt: 'Write your goal in German, and three topics you could talk about for ten minutes.',
          example: 'Ich möchte zehn Minuten nur Deutsch sprechen. Themen: mein Studium, meine Stadt, meine Woche.',
        },
      },
      {
        pause: 'Fragen? Any questions about finding a partner, your goal or the phrase card? Hold V to talk, or type it.',
      },
      {
        say: 'Planning is half the project. A clear partner and a small goal turn a nervous idea into a date in your calendar.',
      },
    ],
    recap: [
      'The project: three real ten-minute conversations in German, with a partner, a log and a one-page summary.',
      'Keep it safe: private details private, meet in public, and ask permission before any recording.',
      'Write a small, checkable goal in German, plus three topics and four words for each.',
      'Your phrase card carries the five moves, rescue phrases, one idiom and your goal.',
    ],
    words: [
      { term: 'das Gespräch', means: 'the conversation', say: 'dahs guh-SHPRAYHH' },
      { term: 'der Gesprächspartner', means: 'the conversation partner', say: 'dair guh-SHPRAYHHS-part-ner' },
      { term: 'das Ziel', means: 'the goal', say: 'dahs TSEEL' },
      { term: 'das Thema, die Themen', means: 'the topic, topics', say: 'dahs TAY-mah, dee TAY-men' },
      { term: 'üben', means: 'to practice', say: 'EW-ben' },
      { term: 'aufnehmen', means: 'to record', say: 'OWF-nay-men' },
      { term: 'die Erlaubnis', means: 'the permission', say: 'dee air-LOWP-nis' },
      { term: 'korrigieren', means: 'to correct', say: 'kor-ee-GEE-ren' },
      { term: 'der Fehler', means: 'the mistake', say: 'dair FAY-ler' },
      { term: 'der Plan', means: 'the plan', say: 'dair PLAHN' },
    ],
    homework: {
      deed: 'Find a conversation partner and schedule your first German talk',
      how: '1. Choose where to look: the Tandem app, a German-speaking friend, a university conversation hour, or a club.\n2. Write a short German message: who you are, Ich möchte gern Deutsch üben, and a time for ten minutes. Keep your address and phone number private, and meet online or in a public place.\n3. Write your goal in one German sentence and list three topics with four words each.\n4. Make the one-page phrase card with the five moves and the rescue phrases.\n5. Put the talk in your calendar, and keep the message, the goal and the card to show.',
      link: 'https://www.tandem.net',
    },
  },
  {
    id: 'germ302-14',
    title: 'Your project, step 2: hold the first ten-minute talk',
    minutes: 14,
    goals: [
      'Start, steer and end a real conversation with the five moves',
      'Stay in German when you are stuck',
      'Record what happened in a short log right after',
    ],
    steps: [
      {
        say: 'Guten Abend! Today you rehearse with Uwe, and then you do the real thing: your first ten-minute talk, with a real person.',
        board: {
          title: 'GERM 302 · Lesson 14: Hold the first talk',
          lines: [
            'Before: five calm minutes',
            'During: five moves, rescue phrases',
            'Rehearsal at the stammtisch',
            'After: the log',
          ],
        },
      },
      {
        say: 'Before the talk, set the scene. Small things lower the fear.',
        board: {
          title: 'Before: five minutes',
          lines: [
            'Phrase card in front of you',
            'A quiet place, water, a charged phone',
            'Ask first, then start the recording',
            'Say your goal: ten minutes of German',
            'Breathe in, breathe out',
          ],
        },
      },
      {
        say: 'During the talk, slow is fine and short sentences are fine. A mistake you finish is better than a perfect sentence you never say.',
      },
      {
        say: 'Use the five moves: greet, share, ask back, react, close. Always ask back, so the other person talks and you learn from what she says.',
      },
      {
        phrase: { text: 'Und bei dir?', say: 'oont by DEER', means: 'And with you?' },
      },
      {
        phrase: { text: 'Echt? Das klingt gut.', say: 'EHHT? dahs KLINGT GOOT', means: 'Really? That sounds good.' },
      },
      {
        say: 'Your partner may be nervous too. Say so with a smile: Ich bin ein bisschen nervös. Most people answer with kindness.',
      },
      {
        phrase: { text: 'Ich bin ein bisschen nervös.', say: 'ihh bin ine BIS-hhen ner-VUHS', means: 'I am a little nervous.' },
      },
      {
        say: 'Ten minutes is shorter than it feels. Set a timer, and when it rings, close or stay on, as you both like.',
      },
      {
        say: 'Take two quick notes while you talk: new words you hear and words you missed. One line each, so you stay in the talk.',
      },
      {
        say: 'When you are stuck, you have tools. Use them calmly.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Wie bitte? · Langsamer, bitte.',
            'Kannst du das anders sagen?',
            'Ich suche das Wort für …',
            'Es ist wie … (describe around the word)',
            'Moment, ich überlege kurz.',
          ],
        },
      },
      {
        say: 'Describing around a word is a real skill. Es ist wie ein Stuhl, aber klein, for a stool. Nobody minds, and it shows you can think in German.',
      },
      {
        speak: { text: 'Kannst du das anders sagen?', say: 'kahnst doo dahs AHN-ders ZAH-gen', means: 'Can you say that differently?' },
      },
      {
        speak: { text: 'Ich suche das Wort für …', say: 'ihh ZOO-khuh dahs VORT fewr', means: 'I am looking for the word for …' },
      },
      {
        speak: { text: 'Moment, ich überlege kurz.', say: 'moh-MENT, ihh ew-ber-LAY-guh koorts', means: 'One moment, I am thinking.' },
      },
      {
        phrase: { text: 'Es war schön, mit dir zu reden.', say: 'es vahr SHUHN, mit deer tsoo RAY-den', means: 'It was nice talking with you.' },
      },
      {
        lab: {
          title: 'Rehearsal at the stammtisch',
          at: 2,
          intro: 'Come to the stammtisch table. Uwe will be your practice partner for a short rehearsal of the first talk.',
          steps: [
            {
              do: 'Sit down with Uwe',
              see: 'Uwe grins: Na, wer bist du denn? It is your turn, and nobody is recording. Start with the first move.',
            },
            {
              do: 'Greet and share',
              ask: 'Which opening is a good first move?',
              replies: [
                'Hallo, ich bin Sam. Ich komme aus Ohio. Und du?',
                'Hallo.',
                'Ich weiß nicht, was ich sagen soll.',
              ],
              right: 0,
              why: 'Greeting, a fact about yourself and a question back is the whole first move. A bare Hallo leaves Uwe to do all the work.',
            },
            {
              do: 'Uwe speaks very fast and you miss it',
              ask: 'What do you say?',
              replies: ['Was?!', 'Langsamer, bitte. Noch einmal?', 'Ich verstehe alles.'],
              right: 1,
              why: 'Asking for a slower repeat in German is a normal move, and Uwe will happily oblige. Pretending to understand ends the learning.',
            },
            {
              do: 'You forget the word for stool',
              ask: 'Which move keeps you in German?',
              replies: ['Switch to English', 'Say nothing', 'Ich suche das Wort. Es ist wie ein Stuhl, aber klein.'],
              right: 2,
              why: 'Describing around the word stays in German and usually gets you the word. Switching languages ends the practice.',
            },
            {
              do: 'The talk has run ten minutes',
              ask: 'Which closing fits a new friend?',
              replies: ['Auf Wiedersehen, Herr Uwe.', 'Es war schön, mit dir zu reden. Bis bald!', 'Fertig!'],
              right: 1,
              why: 'You use du at this table, and a warm goodbye with a thank-you leaves a good last impression.',
            },
          ],
          record: 'Write one sentence for each of the five moves, as you would say them tomorrow.',
          after: 'You greeted, asked for slower speech, described around a word and closed warmly. That is your talk in miniature.',
        },
      },
      {
        say: 'Now the log. Write it right after the talk, while you remember. Date, partner, minutes, and three things that went well. Start with the good.',
      },
      {
        say: 'The log, as one page.',
        board: {
          title: 'Your log',
          lines: [
            'Date, partner, how many minutes',
            'Three things that went well',
            'Three words you needed and did not have',
            'Two mistakes you noticed',
            'One thing to try next time',
          ],
        },
      },
      {
        check: {
          ask: 'Your mind goes blank for five seconds in the middle of the talk. What is the best move?',
          replies: ['Switch to English', 'Say: Moment, ich überlege kurz', 'End the call politely'],
          right: 1,
          why: 'A short phrase gives you time to think and keeps the talk in German. Five seconds of silence feels long to you and short to your partner.',
        },
      },
      {
        check: {
          ask: 'After the talk you feel it went badly. What should you write first in your log?',
          replies: ['Three things that went well', 'A list of all your mistakes', 'Nothing, the talk is over'],
          right: 0,
          why: 'Starting with what went well keeps you honest and willing to try again. The mistakes come next, but only the two you will fix.',
        },
      },
      {
        translate: {
          ask: 'Write in German: Can you say that differently? (to a friend)',
          accept: [
            'Kannst du das anders sagen?',
            'kannst du das anders sagen',
            'kannst du das noch einmal anders sagen',
            'kannst du das bitte anders sagen',
            'kannst du das mit anderen worten sagen',
          ],
          hint: 'Kannst du …',
        },
      },
      {
        translate: {
          ask: 'Write in German: Slower, please, and once more.',
          accept: [
            'Langsamer, bitte, noch einmal.',
            'langsamer bitte noch einmal',
            'noch einmal, bitte, und langsamer',
            'bitte noch einmal langsamer',
            'noch einmal langsamer bitte',
            'bitte langsamer und noch einmal',
          ],
          hint: 'Langsamer …',
        },
      },
      {
        listen: {
          text: 'Moment, ich überlege kurz.',
          ask: 'What does she mean?',
          replies: ['I am thinking for a moment', 'I will leave soon', 'I do not understand you'],
          right: 0,
          why: 'Überlegen is to think something over. Moment, ich überlege kurz buys a few seconds, and native speakers say it all the time.',
        },
      },
      {
        explain: {
          ask: 'Explain what you do when you get stuck in a real conversation, and why.',
          look: ['Wie bitte', 'describe', 'German', 'slow'],
          model: 'I ask for it slower or once more, I describe around the word, or I say Moment, ich überlege kurz. I stay in German, because that keeps the practice going.',
        },
      },
      {
        pause: 'Fragen? Any questions about the talk, the rescue phrases or the log? Hold V to talk, or type it.',
      },
      {
        say: 'Now go and have the talk. It will be imperfect and it will be real. Fill in the log within the hour.',
      },
    ],
    recap: [
      'Prepare: card in front of you, quiet place, permission asked, goal said aloud.',
      'In the talk use the five moves and always ask back. A finished sentence with a mistake beats a perfect silence.',
      'When stuck: Wie bitte? Langsamer, bitte. Es ist wie … Moment, ich überlege kurz.',
      'Write the log right after, starting with what went well.',
    ],
    words: [
      { term: 'das Protokoll', means: 'the log, the record', say: 'dahs proh-toh-KOL' },
      { term: 'überlegen', means: 'to think over', say: 'ew-ber-LAY-gen' },
      { term: 'anders', means: 'differently', say: 'AHN-ders' },
      { term: 'suchen', means: 'to look for', say: 'ZOO-khen' },
      { term: 'das Wort, die Wörter', means: 'the word, words', say: 'dahs VORT, dee VUR-ter' },
      { term: 'beschreiben', means: 'to describe', say: 'buh-SHRY-ben' },
      { term: 'langsamer', means: 'slower', say: 'LAHNG-zah-mer' },
      { term: 'Und bei dir?', means: 'And with you?', say: 'oont by DEER' },
      { term: 'Echt?', means: 'Really?', say: 'EHHT' },
      { term: 'schön', means: 'nice, lovely', say: 'SHUHN' },
    ],
    homework: {
      deed: 'Hold your first ten-minute German talk and fill in your log',
      how: '1. Meet your partner online or in public at the time you set. Greet, then ask if you may record.\n2. Keep your phrase card in front of you. Say your goal aloud before you begin.\n3. Talk for about ten minutes, using the five moves. Ask back at least five times.\n4. Right after, fill in the log: date, minutes, three things that went well, three missing words, two mistakes, one idea for next time.\n5. Keep the recording, if she agreed, or your notes, and the log to show.',
    },
  },
  {
    id: 'germ302-15',
    title: 'Your project, step 3: check yourself and improve',
    minutes: 14,
    goals: [
      'Listen to your own talk in three passes and mark what to fix',
      'Spot the verb, case and du-Sie slips that learners repeat',
      'Ask your partner to correct you, and plan a second talk',
    ],
    steps: [
      {
        say: 'Guten Abend! After the first talk you become your own teacher. Listening to yourself is uncomfortable, and it is the fastest way to improve.',
        board: {
          title: 'GERM 302 · Lesson 15: Check and improve',
          lines: [
            'Three passes of listening',
            'The three classic patterns',
            'Asking your partner to correct you',
            'A second talk with two goals',
          ],
        },
      },
      {
        say: 'Do it in three passes. Pass one, just listen. Pass two, mark what you hear that is wrong. Pass three, count what went well. Begin with the good.',
      },
      {
        say: 'Here is the method, step by step.',
        board: {
          title: 'Three passes',
          lines: [
            'Pass 1: listen once, with no pen',
            'Pass 2: mark mistakes, with the time',
            'Pass 3: count the good moments',
            'Pick two mistakes, not twenty',
            'Write the right sentence under each',
          ],
        },
      },
      {
        say: 'Learners repeat a few mistakes. Fix the pattern, not each sentence. Three turn up again and again: the verb, the case and the du or Sie.',
      },
      {
        say: 'Three patterns from your earlier classes.',
        board: {
          title: 'Three classic patterns',
          lines: [
            'Perfekt: Ich bin gegangen, not habe gegangen',
            'weil sends the verb last: weil ich müde bin',
            'Accusative: Ich möchte einen Kaffee',
            'Du or Sie: keep the whole sentence on one side',
            'Check: the verb, the ending, the article',
          ],
        },
      },
      {
        check: {
          ask: 'You hear yourself say: Ich habe gestern nach Hause gegangen. What is the fix?',
          replies: [
            'Ich habe gestern nach Hause gehen.',
            'Ich war gestern nach Hause gegangen.',
            'Ich bin gestern nach Hause gegangen.',
          ],
          right: 2,
          why: 'Gehen is a verb of motion and takes sein in the Perfekt: ich bin gegangen. The others change the verb in the wrong way.',
        },
      },
      {
        check: {
          ask: 'You hear: Ich bleibe zu Hause, weil ich bin müde. What is the fix?',
          replies: [
            'Ich bleibe zu Hause, weil bin ich müde.',
            'Ich bleibe zu Hause, weil ich müde bin.',
            'Ich bleibe zu Hause, weil ich bin müde.',
          ],
          right: 1,
          why: 'After weil the verb goes to the end of its clause: weil ich müde bin. This is the weil rule from GERM 202, and speech makes everyone forget it.',
        },
      },
      {
        check: {
          ask: 'Your talk had the same flat question five times: Wo wohnst du? Was machst du? What is an honest, quick improvement?',
          replies: [
            'Add denn to every word you say',
            'Warm up two or three with denn or eigentlich',
            'Stop asking questions',
          ],
          right: 1,
          why: 'One little word in a few questions is plenty. Too many little words sound unnatural, and no questions means no conversation.',
        },
      },
      {
        say: 'Now ask your partner for help. Bitte korrigiere mich, wenn ich Fehler mache. Most partners are glad to do it, and a human ear catches what you cannot.',
      },
      {
        phrase: {
          text: 'Bitte korrigiere mich, wenn ich Fehler mache.',
          say: 'BIT-uh kor-ee-GEE-ruh mihh, ven ihh FAY-ler MAH-khuh',
          means: 'Please correct me when I make mistakes.',
        },
      },
      {
        phrase: { text: 'Wie sagt man das richtig?', say: 'vee zahkt mahn dahs RIHH-tihh', means: 'How do you say that correctly?' },
      },
      {
        phrase: { text: 'Ich übe noch.', say: 'ihh EW-buh nokh', means: 'I am still practicing.' },
      },
      {
        phrase: { text: 'Das ist falsch, oder?', say: 'dahs ist FAHLSH, OH-der', means: 'That is wrong, isn’t it?' },
      },
      {
        speak: { text: 'Wie sagt man das richtig?', say: 'vee zahkt mahn dahs RIHH-tihh', means: 'How do you say that correctly?' },
      },
      {
        speak: { text: 'Ich übe noch.', say: 'ihh EW-buh nokh', means: 'I am still practicing.' },
      },
      {
        speak: { text: 'Was meinst du damit?', say: 'vahs MINST doo dah-MIT', means: 'What do you mean by that?' },
      },
      {
        say: 'Keep your mistakes in the log. A mistake written down is one you can see coming next time.',
      },
      {
        say: 'If pass two feels discouraging, play pass three again. The good moments are real, and they are why the mistakes show up at all.',
      },
      {
        say: 'Then set two goals for talk two, and only two. For example: put the verb last after weil, and use one little word in three questions.',
      },
      {
        say: 'Your second talk, planned from your own mistakes.',
        board: {
          title: 'Plan for talk two',
          lines: [
            'Goal 1: one pattern you fix (verb, case, du-Sie)',
            'Goal 2: one new habit (a little word, an idiom)',
            'Same partner, or a new one',
            'Ten minutes, the same five moves',
            'Log it the same way',
          ],
        },
      },
      {
        say: 'Talk two should feel easier, because you know your own weak spots. That is the proof that the checking worked.',
      },
      {
        translate: {
          ask: 'Write in German: How do you say that correctly? (to a friend)',
          accept: [
            'Wie sagt man das richtig?',
            'wie sagt man das richtig',
            'wie sagt man das auf deutsch richtig',
            'wie sagt man das korrekt',
            'wie sagt man das richtig auf deutsch',
          ],
          hint: 'Wie sagt …',
        },
      },
      {
        translate: {
          ask: 'Write in German: I am still practicing.',
          accept: [
            'Ich übe noch.',
            'ich übe noch',
            'ich uebe noch',
            'ich lerne noch',
            'ich übe noch ein bisschen',
            'ich übe weiter',
          ],
          hint: 'Ich …',
        },
      },
      {
        listen: {
          text: 'Das war fast richtig! Nur das Verb steht am Ende.',
          ask: 'What is she telling you?',
          replies: [
            'It was completely wrong',
            'It was almost right, but the verb goes at the end',
            'It was right but too slow',
          ],
          right: 1,
          why: 'Fast richtig is almost right, and am Ende is at the end. She is correcting the verb position, a very common slip.',
        },
      },
      {
        note: {
          prompt: 'Write the two mistakes you will fix, each with the correct sentence under it.',
          example: 'Fehler: weil ich bin müde. Richtig: weil ich müde bin.',
        },
      },
      {
        pause: 'Fragen? Any questions about checking your talk or the patterns? Hold V to talk, or type it.',
      },
      {
        say: 'You are now a language learner with a method. Listen, mark two things, fix them, talk again, and your German will move.',
      },
    ],
    recap: [
      'Listen in three passes: just listen, mark mistakes with a time, count what went well. Begin with the good.',
      'Fix patterns, not single sentences: the verb (sein in the Perfekt, verb last after weil), the case, and du or Sie.',
      'Ask your partner: Bitte korrigiere mich, wenn ich Fehler mache. Wie sagt man das richtig?',
      'Plan the second talk with only two goals, one to fix and one new habit.',
    ],
    words: [
      { term: 'der Fehler', means: 'the mistake', say: 'dair FAY-ler' },
      { term: 'korrigieren', means: 'to correct', say: 'kor-ee-GEE-ren' },
      { term: 'richtig', means: 'correct, right', say: 'RIHH-tihh' },
      { term: 'falsch', means: 'wrong', say: 'FAHLSH' },
      { term: 'das Muster', means: 'the pattern', say: 'dahs MOOS-ter' },
      { term: 'verbessern', means: 'to improve', say: 'fair-BES-ern' },
      { term: 'die Aufnahme', means: 'the recording', say: 'dee OWF-nah-muh' },
      { term: 'zuhören', means: 'to listen', say: 'TSOO-huh-ren' },
      { term: 'fast', means: 'almost', say: 'FAHST' },
      { term: 'Ich übe noch.', means: 'I am still practicing.', say: 'ihh EW-buh nokh' },
    ],
    homework: {
      deed: 'Review your first talk, fix two patterns, and hold a second talk',
      how: '1. Listen to your recording, or read your notes, three times: just listen, mark mistakes with the time, count the good moments.\n2. Pick two repeated mistakes. Write the correct sentence under each in your log.\n3. Ask your partner: Bitte korrigiere mich, wenn ich Fehler mache.\n4. Hold a second ten-minute talk, aiming at your two goals: one fix and one new habit.\n5. Log it like the first, and note whether the same mistakes came back.',
    },
  },
  {
    id: 'germ302-16',
    title: 'Your project, step 4: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Finish the project with a third talk and a one-page summary',
      'Describe your German honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Guten Abend! You come to the end of the project. Today you pull it together: a third talk, a one-page summary and the words to say it out loud.',
        board: {
          title: 'GERM 302 · Lesson 16: Finish and show',
          lines: [
            'The third talk and the summary',
            'Your résumé line',
            'Your interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Your project has real parts now: a partner, three talks, a log and two fixed patterns. A page that shows them is what makes it count.',
      },
      {
        say: 'The one-page summary has five parts.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Who: your partner, and how you met',
            'What: three talks, minutes and topics',
            'Proof: a short recording or your notes',
            'Progress: two mistakes fixed, two new habits',
            'Next: your next goal in German',
          ],
        },
      },
      {
        say: 'Write it in English, then add five sentences in German. The German part is your proof, and anyone who reads German can check it.',
      },
      {
        phrase: {
          text: 'Ich habe drei Gespräche auf Deutsch geführt.',
          say: 'ihh HAH-buh dry guh-SHPRAY-hhuh owf DOYCH guh-FEWRT',
          means: 'I held three conversations in German.',
        },
      },
      {
        phrase: {
          text: 'Mein Ziel war, zehn Minuten nur Deutsch zu sprechen.',
          say: 'mine TSEEL vahr, tsayn mee-NOO-ten noor DOYCH tsoo SHPREH-hhen',
          means: 'My goal was to speak only German for ten minutes.',
        },
      },
      {
        phrase: {
          text: 'Ich habe meine Fehler aufgeschrieben und verbessert.',
          say: 'ihh HAH-buh MINE-uh FAY-ler OWF-guh-shree-ben oont fair-BES-ert',
          means: 'I wrote down my mistakes and improved.',
        },
      },
      {
        phrase: {
          text: 'Als Nächstes möchte ich mehr lesen.',
          say: 'ahls NAYHH-stes MUHKH-tuh ihh MAIR LAY-zen',
          means: 'Next I would like to read more.',
        },
      },
      {
        say: 'Now the résumé. List German under Languages, honest and specific: your own level, such as B1, with one real example, beats fluent.',
      },
      {
        say: 'Here is how it can look on one line, and in the project section.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: English (native), German (B1, self-assessed)',
            'Project: three ten-minute talks with a native speaker',
            'Proof on request: log and one-page summary',
            'Write fluent only when you can prove it',
            'A test can come later, if someone asks',
          ],
        },
      },
      {
        say: 'Real certificates exist when you need proof: the Goethe-Zertifikat, telc, the Austrian ÖSD and, for admission to a German university, the TestDaF.',
      },
      {
        say: 'In an interview, tell it as a story: what you wanted, what you did, what you learned. A short, honest story beats a long claim.',
      },
      {
        say: 'Here is a thirty-second answer to adapt.',
        board: {
          title: 'A thirty-second answer',
          lines: [
            'I wanted to speak German with real people.',
            'I held three ten-minute talks with a native speaker.',
            'I listened to myself and fixed two patterns.',
            'Now I can hold a conversation at about my level, B1.',
            'Next I want to read the news in German.',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the most credible on a résumé?',
          replies: [
            'German: fluent',
            'German: B1, self-assessed; three ten-minute talks with a native speaker',
            'German: native-like, studied in school',
          ],
          right: 1,
          why: 'It is honest, it names a level and it gives evidence. Fluent and native-like claim a lot and prove nothing.',
        },
      },
      {
        check: {
          ask: 'You are asked for proof of your project. What is the best thing to show?',
          replies: [
            'A picture of a German flag',
            'A promise that you did it',
            'A one-page log with dates, minutes and corrections',
          ],
          right: 2,
          why: 'A dated log shows real work. A promise or a flag shows nothing, and a log is quick for a reader to check.',
        },
      },
      {
        say: 'What next? Pick from three roads: more speaking, more reading, or a test. Each gives a different practice, and you can start all three slowly.',
      },
      {
        say: 'Next steps, free or nearly free.',
        board: {
          title: 'What to learn next',
          lines: [
            'Speaking: a weekly partner, a Stammtisch, a club',
            'Reading: the news, a book you love',
            'Listening: Easy German, DW’s learngerman.dw.com',
            'A test, when you are ready: Goethe-Zertifikat',
            'Keep a log: ten minutes a day',
          ],
        },
      },
      {
        say: 'Thank your partner at the end, in a short message, like the one from lesson 12. She helped you, and she may want to keep talking.',
      },
      {
        speak: { text: 'Es war schön, mit dir zu reden.', say: 'es vahr SHUHN, mit deer tsoo RAY-den', means: 'It was nice talking with you.' },
      },
      {
        speak: { text: 'Ich möchte weiter Deutsch sprechen.', say: 'ihh MUHKH-tuh VY-ter DOYCH SHPREH-hhen', means: 'I want to keep speaking German.' },
      },
      {
        speak: {
          text: 'Ich spreche Deutsch auf dem Niveau B1.',
          say: 'ihh SHPREH-hhuh DOYCH owf dame nee-VOH bay-EINS',
          means: 'I speak German at about the B1 level.',
        },
      },
      {
        translate: {
          ask: 'Write in German: I held three conversations in German.',
          accept: [
            'Ich habe drei Gespräche auf Deutsch geführt.',
            'ich hatte drei gespräche auf deutsch',
            'ich habe drei gespräche auf deutsch gehabt',
            'ich habe drei gespraeche auf deutsch gefuehrt',
            'ich habe drei gespräche auf deutsch geführt',
          ],
          hint: 'Ich habe drei …',
        },
      },
      {
        translate: {
          ask: 'Write in German: It was nice talking with you. (to a friend)',
          accept: [
            'Es war schön, mit dir zu reden.',
            'es war schön mit dir zu reden',
            'es war schön, mit dir zu sprechen',
            'es war schoen, mit dir zu reden',
            'es hat mich gefreut, mit dir zu reden',
            'es war nett, mit dir zu reden',
          ],
          hint: 'Es war …',
        },
      },
      {
        listen: {
          text: 'Ich spreche Deutsch auf dem Niveau B1.',
          ask: 'What is she telling you?',
          replies: [
            'She is learning German next year',
            'She speaks German at about the B1 level',
            'She teaches the B1 exam',
          ],
          right: 1,
          why: 'Niveau is level, and B1 is the intermediate level of the common European scale. It is a description of what she can do now.',
        },
      },
      {
        explain: {
          ask: 'Explain in thirty seconds how you would tell an employer about your German project.',
          look: ['three', 'talks', 'B1', 'proof'],
          model: 'I held three ten-minute conversations in German with a native speaker, recorded or logged each, fixed two patterns after listening, and I can show a log. I assess myself at about B1.',
        },
      },
      {
        pause: 'Fragen? Any questions about the summary, the résumé or what to learn next? Hold V to talk, or type it.',
      },
      {
        say: 'You finished a real project in a real language. Keep the log, keep talking, and the next ten minutes will be easier than the first.',
      },
    ],
    recap: [
      'Finish with a third talk and a one-page summary: who, what, proof, progress, next.',
      'On a résumé, be honest and specific: German (B1, self-assessed) plus the project, with proof on request.',
      'In an interview tell a story: what you wanted, what you did, what you learned. Proof beats a claim.',
      'Keep going: speaking, reading, listening, and a test such as the Goethe-Zertifikat when you are ready.',
    ],
    words: [
      { term: 'das Niveau', means: 'the level', say: 'dahs nee-VOH' },
      { term: 'das Zertifikat', means: 'the certificate', say: 'dahs tsair-tee-fee-KAHT' },
      { term: 'der Lebenslauf', means: 'the résumé', say: 'dair LAY-bens-lowf' },
      { term: 'die Zusammenfassung', means: 'the summary', say: 'dee tsoo-ZAH-men-fah-soong' },
      { term: 'die Erfahrung', means: 'the experience', say: 'dee air-FAH-roong' },
      { term: 'weiter', means: 'further, on', say: 'VY-ter' },
      { term: 'als Nächstes', means: 'next, as the next thing', say: 'ahls NAYHH-stes' },
      { term: 'die Muttersprache', means: 'the native language', say: 'dee MOO-ter-shprah-khuh' },
      { term: 'der Muttersprachler', means: 'the native speaker', say: 'dair MOO-ter-shprahkh-ler' },
      { term: 'geführt', means: 'held, led (from führen)', say: 'guh-FEWRT' },
    ],
    homework: {
      deed: 'Hold your third German talk and finish your one-page summary',
      how: '1. Hold a third ten-minute talk with your partner or a new one. Use your two goals from lesson 15 and log it.\n2. Write the one-page summary: who, what, proof, progress, next, with five German sentences.\n3. Write your résumé line for German and a thirty-second interview answer, honest and specific.\n4. Send your partner a short thank-you message in German.\n5. Save the summary, log and résumé line in one folder, with a recording only if she agreed.',
      link: 'https://learngerman.dw.com',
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
  {
    ask: 'You email a professor you have never met. Which closing matches a formal opening like Sehr geehrte Frau Professor Keller?',
    replies: ['Liebe Grüße, Sam', 'Mit freundlichen Grüßen, Sam Reed', 'Bis später, Sam', 'Küsschen, Sam'],
    right: 1,
    why: 'A formal Sie opening takes the formal closing: Mit freundlichen Grüßen. The other three belong to friends and would feel careless.',
  },
  {
    ask: 'You ask three close friends whether they are coming along tonight. Which question is right?',
    replies: [
      'Kommen Sie heute Abend mit?',
      'Kommst du heute Abend mit?',
      'Kommen ihr heute Abend mit?',
      'Kommt ihr heute Abend mit?',
    ],
    right: 3,
    why: 'Friends in the plural are ihr, and the verb ending follows: kommt ihr. Sie is for strangers, du is for one friend, and kommen ihr mixes forms.',
  },
  {
    ask: 'Which question sounds friendly and curious, with the little word in the right place?',
    replies: ['Wo wohnst du denn?', 'Wo denn wohnst du?', 'Denn wo wohnst du?', 'Wo wohnst denn du?'],
    right: 0,
    why: 'Denn sits in the middle, after the verb and the pronoun: Wo wohnst du denn? It makes the question warm and curious, not a form to fill in.',
  },
  {
    ask: 'Your colleague says about the broken printer: Da liegt der Hund begraben! What does he mean?',
    replies: [
      'There is a dog in the garden',
      'He is hungry',
      'He has found the real cause of the problem',
      'He wants to leave early',
    ],
    right: 2,
    why: 'Da liegt der Hund begraben points at the hidden cause of a problem. Never translate it word for word.',
  },
  {
    ask: 'Which word do Austrians use for the cream you put in coffee?',
    replies: ['Rahm', 'Obers', 'Sahne', 'Quark'],
    right: 1,
    why: 'Obers is Austrian. Sahne is the German word, and Rahm is Swiss. Quark is a different thing, a fresh cheese, called Topfen in Austria.',
  },
  {
    ask: 'The assistant says: Ihr Termin ist Donnerstag um vierzehn Uhr dreißig. When is it?',
    replies: ['Thursday at 2:30 AM', 'Thursday at 4:30 PM', 'Thursday at 2:30 PM', 'Tuesday at 2:30 PM'],
    right: 2,
    why: 'Vierzehn is 14, so 14:30 is 2:30 in the afternoon. Donnerstag is Thursday, not Tuesday, which is Dienstag.',
  },
  {
    ask: 'How do you say goodbye at the end of a formal phone call?',
    replies: ['Guten Appetit!', 'Hals- und Beinbruch!', 'Auf Wiederhören!', 'Gute Reise!'],
    right: 2,
    why: 'On the phone you cannot see each other, so you say Auf Wiederhören, hear again. The other wishes are for meals, exams and trips.',
  },
  {
    ask: 'In a Hausarbeit you want to use one sentence from a book. What should you do?',
    replies: [
      'Copy it without marks',
      'Change two words and skip the source',
      'Use it with no source, because it is short',
      'Put it in quotation marks and name the source',
    ],
    right: 3,
    why: 'Another person’s words need quotation marks and a named source. Anything else is Plagiat, even if it is short.',
  },
  {
    ask: 'After your first recorded talk, what is the most useful step before the second one?',
    replies: [
      'Delete the recording and forget it',
      'Listen, mark two repeated mistakes, and plan to fix them',
      'Wait a year',
      'Count only the new words',
    ],
    right: 1,
    why: 'Listening and picking two patterns turns the talk into a plan. Two goals are enough, and fixing a pattern helps more than fixing every sentence.',
  },
  {
    ask: 'How should you describe your German on a résumé after this project?',
    replies: [
      'Fluent, with nothing to show',
      'Native-like, because you studied it',
      'Do not mention it',
      'Your honest level, such as B1, self-assessed, plus three talks with a native speaker',
    ],
    right: 3,
    why: 'An honest level with evidence is credible. Claims like fluent or native-like invite a test you may not pass.',
  },
];
