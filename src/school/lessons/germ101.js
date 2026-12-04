// GERM 101 — First Words. Professor Henrike Tiedemann, the Linden Room, the
// German House (Manytongues, the Language Campus). The room speaks de-DE.
// The first German class: the sounds of ä, ö, ü, ch and ß and the spelling that
// lets you read any word aloud, greetings with du and Sie, introducing yourself
// with sein and ich heiße, and the numbers to 100 — where 21 is one-and-twenty.
// The stations: the demonstration table (0), the bakery counter with Frau
// Meinert (1), the ticket window with Herr Petersen (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read:
// the stressed syllable in capitals; ah eh ee oh oo for the vowels; "uh" for the
// weak final -e and -er; kh for the hard ch of "Bach" and hh for the soft ch of
// "ich". Lesson 1 teaches the rest (ö and ü cannot be spelled in English
// letters, so their lines are an honest approximation: round your lips). The
// shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ101-1',
    title: 'Ä, ö, ü, ch and ß: say what you see',
    minutes: 13,
    goals: [
      'Say the umlauts ä, ö and ü, the two ch sounds and ß',
      'Read ei, ie, eu, au and the letters w, v, z, s, sch, st and sp correctly',
      'Sound out a German word you have never seen from its spelling alone',
    ],
    steps: [
      {
        say: 'Guten Tag! I am Professor Tiedemann. Welcome to the Linden Room and to GERM 101. Today you learn to read German aloud.',
        board: {
          title: 'GERM 101 · Lesson 1: Say what you see',
          lines: [
            'The umlauts: ä, ö, ü',
            'Two ch sounds, and ß',
            'ei, ie, eu, au',
            'w, v, z, s, sch, st, sp',
          ],
        },
      },
      { say: 'My father was a train conductor, so we start on time. And here is the good news: German is spelled far more regularly than English.' },
      { say: 'Once you know the rules, you can read any word aloud. And look at the wall: German writes every noun with a capital letter. That helps you read.' },
      {
        say: 'First the umlauts, the two dots. They are not decoration. They change the sound, and sometimes the meaning.',
        board: {
          title: 'The three umlauts',
          lines: [
            'ä = eh or ay, never ah: Käse, Mädchen',
            'ö = say “eh,” lips rounded like “oh”: schön, Köln',
            'ü = say “ee,” lips rounded like “oo”: müde, über',
            'No umlaut key? Write ae, oe, ue: schoen, muede',
            'Never drop the dots: schon (already) ≠ schön (lovely)',
          ],
        },
      },
      { phrase: { text: 'Mädchen, Käse, Bär', say: 'MAYT-hhen, KAY-zuh, BAIR', means: 'girl, cheese, bear' } },
      { phrase: { text: 'schön, Köln, Löwe', say: 'SHUHN, KUHLN, LUH-vuh', means: 'beautiful, Cologne, lion' } },
      { phrase: { text: 'müde, Brücke, über', say: 'MEW-duh, BREW-kuh, EW-buh', means: 'tired, bridge, over' } },
      { say: 'Ä is the easy one. Think of the e in “bed” when it is short and a longer “ay” when it is long. It is never “ah.”' },
      { say: 'For ö and ü, say the plain vowel first, then round your lips without moving your tongue. The respelling is only close. Your lips do the work.' },
      { speak: { text: 'schön, müde, Käse', say: 'SHUHN, MEW-duh, KAY-zuh', means: 'beautiful, tired, cheese' } },
      {
        check: {
          ask: 'How do you say “Löwe” (lion)?',
          replies: ['LOH-vuh, with a plain o', 'LUH-vuh, with a rounded ö', 'LAH-vuh, like ä'],
          right: 1,
          why: 'Ö is “eh” with rounded lips, so Löwe is LUH-vuh. And w is a v sound in German, which comes up in a minute.',
        },
      },
      {
        say: 'Now ch, which has two sounds. After a, o, u or au it is hard and scratchy, like Scottish “loch.” After any other letter it is soft.',
        board: {
          title: 'Two ch sounds, and ß',
          lines: [
            'After a, o, u, au: kh, from the throat: Bach, Buch, Nacht',
            'After e, i, ä, ö, ü, l, n, r: hh, soft: ich, Milch, Küche',
            'ß = ss, a plain s: Straße, heiß, groß',
            'ß after a long vowel or ei, au; a short vowel takes ss: Wasser',
            'Switzerland writes ss everywhere and has no ß',
          ],
        },
      },
      { phrase: { text: 'ich, Buch, Nacht', say: 'IHH, BOOKH, NAHKHT', means: 'I, book, night' } },
      { phrase: { text: 'Straße, heiß, groß', say: 'SHTRAH-suh, HICE, GROHS', means: 'street, hot, big' } },
      { speak: { text: 'ich, Milch, Buch, Nacht', say: 'IHH, MILHH, BOOKH, NAHKHT', means: 'I, milk, book, night' } },
      { say: 'Try the contrast slowly. Ich has a hiss at the front of your mouth. Buch has a scratch far back in the throat. Feel where each one lives.' },
      {
        check: {
          ask: 'Which ch do you say in “Küche” (kitchen)?',
          replies: ['The hard kh of “Buch”', 'The soft hh of “ich”', 'A k, as in “kitchen”'],
          right: 1,
          why: 'The ch comes right after ü, so it is the soft hh: KEW-hhuh. A hard ch only follows a, o, u or au.',
        },
      },
      {
        say: 'Letter pairs next. The second letter of ei and ie gives the sound. Ei says “eye.” Ie says “ee.” Eu and äu say “oy,” and au says “ow.”',
        board: {
          title: 'Four pairs to trust',
          lines: [
            'ei = “eye”: nein (no), Zeit (time)',
            'ie = “ee”: Brief (letter), Lied (song)',
            'eu, äu = “oy”: neu (new), Häuser (houses)',
            'au = “ow”: Haus (house), Frau (woman, Mrs.)',
            'Wein = VINE (wine), Wien = VEEN (Vienna)',
          ],
        },
      },
      {
        listen: {
          text: 'Wein',
          ask: 'Which word did you hear?',
          replies: ['Wien — Vienna', 'Wein — wine'],
          right: 1,
          why: 'You heard VINE, so it is Wein, wine. Wien, the city, is VEEN. One letter swap changes the word.',
        },
      },
      {
        say: 'Last, the consonants that fool English speakers. Many look familiar and sound different. Learn these seven and you have most of the work done.',
        board: {
          title: 'Consonants that surprise',
          lines: [
            'w = v: Wasser (VAH-suh) · v = f: Vater (FAH-tuh)',
            'z = ts: Zeit (TSITE) · j = y: ja (YAH)',
            's before a vowel = z: Sonne (ZOH-nuh)',
            'sch = sh: Schule (SHOO-luh)',
            'st, sp at the start of a word = sht, shp: Stein, Spiel',
          ],
        },
      },
      { say: 'And a final e is a weak “uh,” never “ee.” A final -er is also “uh”: Wasser is VAH-suh, and Vater is FAH-tuh.' },
      { speak: { text: 'Wasser, Zeit, Schule', say: 'VAH-suh, TSITE, SHOO-luh', means: 'water, time, school' } },
      {
        check: {
          ask: 'How do you say “Reise” (trip)?',
          replies: ['REE-see', 'RYE-suh', 'RYE-zuh', 'REE-zuh'],
          right: 2,
          why: 'Ei says “eye,” and the s sits before a vowel, so it buzzes like z. The final e is “uh”: RYE-zuh.',
        },
      },
      {
        lab: {
          title: 'Reading the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have a stack of word cards. Read each one aloud from the spelling alone.',
          steps: [
            { do: 'Turn over “Käse” (cheese)', see: 'You read KAY-zuh. The ä is “ay,” the s sits before a vowel so it buzzes as z, and the final e is a weak “uh.”' },
            {
              do: 'Turn over “Bücher” (books)',
              ask: 'How do you say it?',
              replies: ['BOO-kher', 'BEW-hhuh', 'BUCK-uh'],
              right: 1,
              why: 'Ü is rounded “ee.” The ch follows ü, so it is the soft hh, and -er is “uh”: BEW-hhuh.',
            },
            { do: 'Turn over “Wasser” (water)', see: 'You read VAH-suh. W says v, the double s is a plain s, and -er is a weak “uh.”' },
            {
              do: 'Turn over “Zeit” (time)',
              ask: 'How do you say it?',
              replies: ['ZITE', 'TSITE', 'TSEET'],
              right: 1,
              why: 'Z says ts, and ei says “eye.” So Zeit is TSITE.',
            },
            { do: 'Turn over “Straße” (street)', see: 'You read SHTRAH-suh. St at the start says sht, the ß is a plain s, the a is long, and the final e is “uh.”' },
          ],
          record: 'Write the sound rules that still trip you up, each with one German word as an example.',
          after: 'That is the whole trick. Read the spelling, trust the rules, and you can say any German word out loud, even before you know what it means.',
        },
      },
      { translate: { ask: 'Spell the word you hear as KAY-zuh (cheese).', accept: ['Käse', 'der käse', 'kaese', 'der kaese'], hint: 'It has an ä and ends in e.' } },
      { translate: { ask: 'Write in German: street', accept: ['Straße', 'die straße', 'strasse', 'die strasse'], hint: 'It starts with Str, and the ß sounds like ss.' } },
      {
        explain: {
          ask: 'Explain how you know whether a ch is the soft sound of “ich” or the hard sound of “Bach.”',
          look: ['a', 'o', 'u', 'soft', 'hard'],
          model: 'Look at the letter before it. After a, o, u or au it is the hard throat sound, as in Buch. After any other letter, such as i, e or ü, it is the soft sound, as in ich.',
        },
      },
      { pause: 'Fragen? Any questions about the sounds? Ask me. Hold V to talk, or type it.' },
      { say: 'Your ear will catch up with your eyes. Read a little German aloud every day, and in a week these rules will feel natural.' },
    ],
    recap: [
      'Ä is eh or ay; ö is eh with rounded lips; ü is ee with rounded lips. Never drop the dots.',
      'Ch is hard (kh) after a, o, u, au and soft (hh) after everything else. ß is a plain ss.',
      'Ei is “eye,” ie is “ee,” eu and äu are “oy,” au is “ow.”',
      'W says v, v says f, z says ts, s before a vowel says z, sch says sh, and st and sp at the start say sht and shp.',
    ],
    words: [
      { term: 'das Mädchen', means: 'the girl', say: 'dahs MAYT-hhen' },
      { term: 'der Käse', means: 'the cheese', say: 'dair KAY-zuh' },
      { term: 'schön', means: 'beautiful, lovely', say: 'SHUHN' },
      { term: 'müde', means: 'tired', say: 'MEW-duh' },
      { term: 'das Buch', means: 'the book', say: 'dahs BOOKH' },
      { term: 'die Nacht', means: 'the night', say: 'dee NAHKHT' },
      { term: 'ich', means: 'I', say: 'IHH' },
      { term: 'die Straße', means: 'the street', say: 'dee SHTRAH-suh' },
      { term: 'das Wasser', means: 'the water', say: 'dahs VAH-suh' },
      { term: 'die Zeit', means: 'time', say: 'dee TSITE' },
      { term: 'das Haus', means: 'the house', say: 'dahs HOWS' },
      { term: 'die Schule', means: 'the school', say: 'dee SHOO-luh' },
      { term: 'ja, nein', means: 'yes, no', say: 'YAH, NINE' },
    ],
    homework: {
      deed: 'Read ten German words aloud from real labels, then check each one',
      how: 'Find German on things around you: a product label, a car badge, a song title, a menu. Pick ten words. Before you speak, decide each ch, ß, umlaut and pair of letters by today’s rules, then say the word. Look each one up on LEO and play its audio. Count how many you got right.',
      link: 'https://dict.leo.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ101-2',
    title: 'Hallo, guten Tag, tschüss: du or Sie?',
    minutes: 13,
    goals: [
      'Greet people and say goodbye in a way that fits the hour and the person',
      'Ask how someone is and answer, with du or with Sie',
      'Ask someone to repeat or slow down when you do not understand',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you learn to start and end a conversation. It is the first thing a German speaker notices about you.',
        board: {
          title: 'GERM 101 · Lesson 2: Hallo and tschüss',
          lines: [
            'Greetings by the clock',
            'How are you? Wie geht’s?',
            'Du or Sie: two ways to say “you”',
            'Goodbyes, and help when you are lost',
          ],
        },
      },
      {
        say: 'Hallo works with almost anyone, anytime, between people who are casual. For the clock, German has four set greetings.',
        board: {
          title: 'Greetings by the clock',
          lines: [
            'Guten Morgen: until about 10 or 11 a.m.',
            'Guten Tag: late morning through the afternoon',
            'Guten Abend: from about 6 p.m. on',
            'Gute Nacht: only when someone goes to bed',
            'Hallo / Hi: casual, any time',
          ],
        },
      },
      { say: 'Morning lasts longer than you think. Many Germans switch from Guten Morgen to Guten Tag around ten or eleven. Listen to what people around you say.' },
      { phrase: { text: 'Guten Morgen! Guten Tag!', say: 'GOO-ten MOR-gen! GOO-ten TAHK!', means: 'Good morning! Hello (good day)!' } },
      { phrase: { text: 'Guten Abend! Gute Nacht!', say: 'GOO-ten AH-bent! GOO-tuh NAHKHT!', means: 'Good evening! Good night!' } },
      { say: 'Watch out: Gute Nacht is not a hello. It means goodbye for the night, like “sleep well.” Nobody says it when they walk into a room.' },
      { say: 'Regions have their own greetings too. Moin is common in the north. Servus and Grüß Gott are heard in Bavaria and Austria. Guten Tag works everywhere.' },
      {
        say: 'Now the big question. German has two words for “you,” and picking the right one is the real skill.',
        board: {
          title: 'Du or Sie?',
          lines: [
            'du: friends, family, children, many fellow students',
            'Sie: strangers, shops, officials, your professor',
            'Sie is always written with a capital S',
            'Not sure? Use Sie, until the other person offers du',
            'Frau / Herr + last name goes with Sie: Frau Meinert',
          ],
        },
      },
      { say: 'Sie takes the same verb as “they,” which matters later. For now, spot a capital S in the middle of a sentence: that is the formal “you.”' },
      { say: 'The choice changes the words that follow. You ask a friend “Wie geht es dir?” and a stranger “Wie geht es Ihnen?” You will hear both all day.' },
      { phrase: { text: 'Wie geht es dir? Wie geht es Ihnen?', say: 'VEE gayt ess DEER? VEE gayt ess EE-nen?', means: 'How are you? (du) How are you? (Sie)' } },
      { phrase: { text: 'Gut, danke. Und dir? Und Ihnen?', say: 'GOOT, DAHN-kuh. oont DEER? oont EE-nen?', means: 'Fine, thanks. And you? (du / Sie)' } },
      { speak: { text: 'Guten Tag! Wie geht es Ihnen?', say: 'GOO-ten TAHK! VEE gayt ess EE-nen?', means: 'Hello! How are you? (formal)' } },
      {
        check: {
          ask: 'You meet Lena, 19, in the campus library. Which greeting fits best?',
          replies: ['Guten Tag. Wie geht es Ihnen?', 'Hallo Lena! Wie geht’s dir?', 'Gute Nacht, Lena!'],
          right: 1,
          why: 'Lena is a student your age, so you use du. Hallo and “Wie geht’s dir?” fit. Gute Nacht is a goodbye for bedtime.',
        },
      },
      { say: 'Answers have degrees. Super or sehr gut is great, gut is fine, es geht is so-so, and nicht so gut is not good. Es geht is a very German answer.' },
      { speak: { text: 'Gut, danke. Und dir?', say: 'GOOT, DAHN-kuh. oont DEER?', means: 'Fine, thanks. And you?' } },
      {
        lab: {
          title: 'Good morning at the bakery',
          at: 1,
          intro: 'Come over to the bakery counter. Frau Meinert is an adult you have never met. Greet her the way you would in real life.',
          steps: [
            {
              do: 'Walk in at 8:30 in the morning',
              ask: 'What do you say to Frau Meinert?',
              replies: ['Gute Nacht!', 'Guten Morgen!', 'Auf Wiedersehen!'],
              right: 1,
              why: 'It is morning, so Guten Morgen. Gute Nacht is for bedtime, and Auf Wiedersehen is a goodbye.',
            },
            {
              do: 'She asks: “Wie geht es Ihnen?”',
              ask: 'How do you answer?',
              replies: ['Gut, danke. Und Ihnen?', 'Gut, danke. Und dir?', 'Gut, danke. Und du?'],
              right: 0,
              why: 'She said Ihnen, so you stay formal and send it back: Und Ihnen? Dir and du are for friends.',
            },
            {
              do: 'Her grandson, age 8, runs in',
              ask: 'How do you ask him how he is?',
              replies: ['Wie geht es Ihnen?', 'Wie geht es dir?', 'Guten Abend, wie geht es Ihnen?'],
              right: 1,
              why: 'Children always get du. Wie geht es dir?',
            },
            { do: 'Take your roll and leave', see: 'You say “Danke!” and she answers “Bitte schön!” At the door you add “Auf Wiedersehen!” and she says “Tschüss, bis morgen!”' },
          ],
          record: 'Write three people in your life and whether you would say du or Sie to each one.',
          after: 'Good. Notice that nobody asked you to pick a rule. You just looked at who was in front of you.',
        },
      },
      { say: 'Bitte is the busiest word in German. It means please, here you go and you’re welcome. The answer to Danke is Bitte, or Bitte schön.' },
      {
        say: 'Goodbyes work the same way. Auf Wiedersehen is formal and tschüss is casual, though many shop clerks say tschüss to everyone.',
        board: {
          title: 'Goodbyes, and when you are lost',
          lines: [
            'Auf Wiedersehen: formal. Tschüss: casual',
            'Bis morgen: see you tomorrow · Bis später: later',
            'Bitte: please, you’re welcome · Danke: thank you',
            'Entschuldigung: excuse me, sorry',
            'Wie bitte? Langsamer, bitte. Ich verstehe nicht.',
          ],
        },
      },
      { say: 'Shops are casual: a clerk may say Tschüss to a stranger, and you can say it back. When in doubt, Auf Wiedersehen never offends anyone.' },
      { phrase: { text: 'Auf Wiedersehen! Tschüss! Bis morgen!', say: 'owf VEE-duh-zayn! CHEWSS! biss MOR-gen!', means: 'Goodbye! Bye! See you tomorrow!' } },
      { phrase: { text: 'Wie bitte? Langsamer, bitte.', say: 'VEE BIT-tuh? LAHNG-zah-muh, BIT-tuh', means: 'Pardon? Slower, please.' } },
      { speak: { text: 'Ich verstehe nicht.', say: 'ihh fer-SHTAY-uh NIHHT', means: 'I do not understand.' } },
      {
        listen: {
          text: 'Tschüss! Bis morgen!',
          ask: 'What did you hear?',
          replies: ['Good morning! See you later!', 'Bye! See you tomorrow!', 'Good night! Sleep well!'],
          right: 1,
          why: 'Tschüss is a casual bye, and bis morgen means until tomorrow. Gute Nacht would have been the third one.',
        },
      },
      { translate: { ask: 'Write in German: Good evening', accept: ['Guten Abend', 'guten abend'], hint: 'It begins with Guten.' } },
      {
        translate: {
          ask: 'Write in German, formal: How are you? (to a stranger)',
          accept: ['Wie geht es Ihnen?', 'wie geht es ihnen', 'wie geht’s ihnen', 'wie geht\'s ihnen'],
          hint: 'Wie geht es … ? Which word fits for Sie?',
        },
      },
      {
        check: {
          ask: 'A man at the station talks fast and you miss it. Which phrase politely asks him to repeat?',
          replies: ['Tschüss!', 'Gute Nacht.', 'Wie bitte?', 'Es geht.'],
          right: 2,
          why: 'Wie bitte? means “pardon?” Say it with a rising voice. Tschüss ends the talk and es geht means so-so.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when do you say du and when Sie? Name two people for each.',
          example: 'Du: my roommate, my cousin. Sie: a clerk at a shop, my professor.',
        },
      },
      { pause: 'Fragen? Any questions about du and Sie? It is the one part of German that worries everyone. Ask me.' },
    ],
    recap: [
      'Guten Morgen, Guten Tag and Guten Abend follow the clock. Gute Nacht is only for saying goodnight.',
      'Du is for friends, family and kids. Sie, always capitalized, is for strangers and formal places. Unsure: Sie.',
      'Wie geht es dir? or Wie geht es Ihnen? Answer Gut, danke and ask back: Und dir? or Und Ihnen?',
      'Auf Wiedersehen is formal and tschüss is casual. Wie bitte? and Langsamer, bitte get you out of trouble.',
    ],
    words: [
      { term: 'Hallo', means: 'hello', say: 'HAH-loh' },
      { term: 'Guten Morgen', means: 'good morning', say: 'GOO-ten MOR-gen' },
      { term: 'Guten Tag', means: 'hello; good day', say: 'GOO-ten TAHK' },
      { term: 'Guten Abend', means: 'good evening', say: 'GOO-ten AH-bent' },
      { term: 'Gute Nacht', means: 'good night', say: 'GOO-tuh NAHKHT' },
      { term: 'Wie geht es Ihnen?', means: 'how are you? (formal)', say: 'VEE gayt ess EE-nen' },
      { term: 'Wie geht es dir?', means: 'how are you? (casual)', say: 'VEE gayt ess DEER' },
      { term: 'Auf Wiedersehen', means: 'goodbye (formal)', say: 'owf VEE-duh-zayn' },
      { term: 'Tschüss', means: 'bye (casual)', say: 'CHEWSS' },
      { term: 'danke', means: 'thank you', say: 'DAHN-kuh' },
      { term: 'bitte', means: 'please; you’re welcome', say: 'BIT-tuh' },
      { term: 'Entschuldigung', means: 'excuse me; sorry', say: 'ent-SHOOL-dee-goong' },
      { term: 'Wie bitte?', means: 'pardon?', say: 'VEE BIT-tuh' },
    ],
    homework: {
      deed: 'Greet five real or imagined people in German, choosing du or Sie each time',
      how: 'Write five short scenes: a teacher at 8 a.m., a friend at lunch, a shop clerk at 4 p.m., a neighbor at 8 p.m., your grandmother. For each, write the greeting by the clock, “how are you” in the right form, and a goodbye. Then say all five aloud. If you can, say one to a real person.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ101-3',
    title: 'Ich heiße…: introducing yourself with sein',
    minutes: 14,
    goals: [
      'Say your name, where you are from and where you live',
      'Use the verb sein (to be) with every pronoun',
      'Ask someone’s name and where they come from, with du and with Sie',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you learn to say who you are. By the end you can introduce yourself in German, and ask the other person back.',
        board: {
          title: 'GERM 101 · Lesson 3: Ich heiße…',
          lines: [
            'Your name: ich heiße, mein Name ist',
            'The verb sein: bin, bist, ist, sind',
            'Where from, where you live',
            'Spelling your name aloud',
          ],
        },
      },
      {
        say: 'There are two ways to give your name. Ich heiße means “I am called.” Mein Name ist means “my name is.” Both are everyday German.',
        board: {
          title: 'Name and origin',
          lines: [
            'Ich heiße Anna. · Mein Name ist Anna.',
            'Wie heißt du? (du) · Wie heißen Sie? (Sie)',
            'Woher kommst du? · Woher kommen Sie?',
            'Ich komme aus den USA. · Ich wohne in Chicago.',
            'Ich bin Student / Studentin.',
          ],
        },
      },
      { say: 'Wie heißt du? is literally “how are you called?” You answer with your name, just as you would in English.' },
      { phrase: { text: 'Ich heiße Anna. Und du?', say: 'ihh HICE-uh AH-nah. oont DOO?', means: 'My name is Anna. And you?' } },
      { phrase: { text: 'Wie heißen Sie?', say: 'VEE HICE-en zee', means: 'What is your name? (formal)' } },
      { say: 'Verbs change their ending with the person. For regular verbs: ich -e, du -st, er and sie -t, wir -en, ihr -t, sie and Sie -en.' },
      {
        say: 'Heißen follows that pattern, with one wrinkle. The stem already ends in the s-sound of ß, so du heißt has no extra s.',
        board: {
          title: 'Regular verbs: heißen, kommen, wohnen',
          lines: [
            'ich heiße · komme · wohne',
            'du heißt · kommst · wohnst',
            'er / sie / es heißt · kommt · wohnt',
            'wir heißen · kommen · wohnen',
            'ihr heißt · kommt · wohnt · sie / Sie heißen · kommen · wohnen',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is right for “You (casual) are called Tom”?',
          replies: ['Du heißt Tom.', 'Du heiße Tom.', 'Du heißen Tom.'],
          right: 0,
          why: 'Du takes -st, but the stem ends in ß, so only a t is added: du heißt. Ich heiße has the e, and heißen goes with wir, sie and Sie.',
        },
      },
      {
        say: 'Now sein, “to be.” It is irregular, like “am, are, is” in English. Learn it as a set. You will use it every day.',
        board: {
          title: 'sein: to be',
          lines: [
            'ich bin',
            'du bist',
            'er / sie / es ist',
            'wir sind',
            'ihr seid · sie / Sie sind',
          ],
        },
      },
      { say: 'Do not worry that it looks odd. English “am, are, is” is irregular too. Say ich bin, du bist, er ist until it runs without thinking.' },
      { phrase: { text: 'Ich bin Student. Du bist Studentin.', say: 'ihh bin shtoo-DENT. doo bist shtoo-DEN-tin', means: 'I am a student. You are a student.' } },
      { speak: { text: 'Ich bin Student.', say: 'ihh bin shtoo-DENT', means: 'I am a student.' } },
      { say: 'For a woman add -in: Studentin. The same goes for many jobs. Notice also that German does not say “a” before a job: ich bin Student.' },
      {
        check: {
          ask: 'Fill the gap: “Wir ___ Studenten.”',
          replies: ['bin', 'ist', 'sind', 'seid'],
          right: 2,
          why: 'Wir takes sind. Bin goes with ich, ist with er or sie or es, and seid with ihr.',
        },
      },
      {
        say: 'Now where you are from. Most countries take no article: ich komme aus Kanada. A few do. For the USA, memorize one chunk: aus den USA.',
        board: {
          title: 'Countries',
          lines: [
            'Deutschland · Österreich · Kanada · England · Mexiko',
            'die Schweiz: aus der Schweiz',
            'die USA: aus den USA, in den USA',
            'Ich komme aus + country',
            'Ich wohne in + city: in Chicago, in Berlin',
          ],
        },
      },
      { say: 'Keep two questions apart. Woher kommst du? asks the country you come from. Wo wohnst du? asks the place you live now.' },
      { phrase: { text: 'Ich komme aus den USA.', say: 'ihh KOM-muh ows dayn oo-ess-AH', means: 'I come from the USA.' } },
      { phrase: { text: 'Ich wohne in Chicago.', say: 'ihh VOH-nuh in shih-KAH-goh', means: 'I live in Chicago.' } },
      { speak: { text: 'Woher kommen Sie?', say: 'voh-HAIR KOM-men zee', means: 'Where do you come from? (formal)' } },
      { speak: { text: 'Ich komme aus den USA.', say: 'ihh KOM-muh ows dayn oo-ess-AH', means: 'I come from the USA.' } },
      {
        check: {
          ask: 'You ask a stranger on a train where she is from. Which question fits?',
          replies: ['Woher kommst du?', 'Woher kommen Sie?', 'Woher komme Sie?'],
          right: 1,
          why: 'A stranger gets Sie, which takes the -en verb: kommen Sie. Kommst goes with du, and komme goes with ich.',
        },
      },
      {
        lab: {
          title: 'Booking a ticket: who are you?',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen needs your details before he can sell you a ticket. Answer him in German.',
          steps: [
            {
              do: 'He asks: “Wie heißen Sie?”',
              ask: 'Which answer is correct?',
              replies: ['Du heißt Alex.', 'Ich bist Alex.', 'Ich heiße Alex.'],
              right: 2,
              why: 'He is asking about you, so ich heiße. Du heißt is for another person, and ich bist mixes up two forms of sein.',
            },
            {
              do: 'He asks: “Woher kommen Sie?”',
              ask: 'You are from Texas, in the USA.',
              replies: ['Ich komme aus den USA.', 'Ich kommt aus den USA.', 'Ich komme in den USA.'],
              right: 0,
              why: 'Ich komme: the ich ending is -e. And “from” is aus. In means “in,” as in ich wohne in Chicago.',
            },
            { do: 'He spells his own name aloud', see: 'Herr Petersen says: “P, E, T, E, R, S, E, N” — peh, eh, teh, eh, err, ess, eh, enn. He waits while you write it down.' },
            {
              do: 'He asks: “Sind Sie Student?”',
              ask: 'You are. How do you answer?',
              replies: ['Ja, ich bin Student.', 'Ja, ich sind Student.', 'Ja, ich ist Student.'],
              right: 0,
              why: 'With ich, sein is bin. Sind goes with wir, sie and Sie, and ist goes with er, sie and es.',
            },
          ],
          record: 'Write your own introduction in German: name, where you are from, where you live and what you do.',
          after: 'Ausgezeichnet! That is an introduction anyone in Germany would understand.',
        },
      },
      { say: 'A capital Sie in the middle of a sentence is the formal “you.” A small sie is “she” or “they.” Sie sind Studenten could be either, so context decides.' },
      {
        say: 'One more skill: spelling your name aloud. Germans do it all the time on the phone. Ask Wie schreibt man das? Here are the letter names.',
        board: {
          title: 'Das Alphabet',
          lines: [
            'A ah · B beh · C tseh · D deh · E eh · F eff · G geh',
            'H hah · I ee · J yot · K kah · L ell · M emm · N enn',
            'O oh · P peh · Q koo · R err · S ess · T teh · U oo',
            'V fow · W veh · X iks · Y ÜP-si-lon · Z tset',
            'ä ö ü = a-Umlaut, o-Umlaut, u-Umlaut · ß = ess-tsett',
          ],
        },
      },
      { phrase: { text: 'Wie schreibt man das?', say: 'vee SHRYPT man DAHS', means: 'How do you spell that?' } },
      { speak: { text: 'Freut mich! Schön, Sie kennenzulernen.', say: 'FROYT mihh! SHUHN, zee KEN-nen-tsoo-LAIR-nen', means: 'Nice to meet you! A pleasure to meet you.' } },
      { translate: { ask: 'Write in German: My name is Anna.', accept: ['Mein Name ist Anna.', 'mein name ist anna', 'ich heiße anna', 'ich heisse anna'], hint: 'Mein Name … Anna.' } },
      { translate: { ask: 'Write in German: I am from Canada.', accept: ['Ich komme aus Kanada.', 'ich komme aus kanada', 'ich bin aus kanada'], hint: 'Use komme, and “from” is aus.' } },
      {
        listen: {
          text: 'Ich komme aus Österreich, aber ich wohne in Berlin.',
          ask: 'Where does the speaker live?',
          replies: ['In Berlin', 'In Austria', 'In Chicago'],
          right: 0,
          why: 'Ich komme aus Österreich: she is from Austria. Aber ich wohne in Berlin: but she lives in Berlin. Where you come from and where you live are two phrases.',
        },
      },
      {
        explain: {
          ask: 'Explain how sein works, and why you cannot say “ich bist.”',
          look: ['bin', 'bist', 'ist', 'sind'],
          model: 'Sein is irregular: ich bin, du bist, er ist, wir sind, ihr seid, sie sind. Each pronoun has its own form, so ich must take bin. Bist belongs to du.',
        },
      },
      { pause: 'Fragen? Any questions about sein or the introductions? Ask me. Hold V to talk.' },
    ],
    recap: [
      'Ich heiße… or Mein Name ist… gives your name. Wie heißt du? and Wie heißen Sie? ask for one.',
      'Sein: ich bin, du bist, er ist, wir sind, ihr seid, sie and Sie sind. Regular verbs: -e, -st, -t, -en, -t, -en.',
      'Woher kommst du? or Woher kommen Sie? Answer: Ich komme aus… and Ich wohne in…',
      'Wie schreibt man das? gets your name spelled out. Learn the German letter names to answer it.',
    ],
    words: [
      { term: 'ich heiße', means: 'my name is (I am called)', say: 'ihh HICE-uh' },
      { term: 'Mein Name ist', means: 'my name is', say: 'mine NAH-muh ist' },
      { term: 'Woher kommen Sie?', means: 'where are you from? (formal)', say: 'voh-HAIR KOM-men zee' },
      { term: 'ich komme aus', means: 'I come from', say: 'ihh KOM-muh ows' },
      { term: 'ich wohne in', means: 'I live in', say: 'ihh VOH-nuh in' },
      { term: 'der Student, die Studentin', means: 'student (male, female)', say: 'dair shtoo-DENT, dee shtoo-DEN-tin' },
      { term: 'Deutschland', means: 'Germany', say: 'DOYTCH-lant' },
      { term: 'Österreich', means: 'Austria', say: 'UHS-tuh-ryhh' },
      { term: 'die Schweiz', means: 'Switzerland', say: 'dee SHVITES' },
      { term: 'die USA', means: 'the USA', say: 'dee oo-ess-AH' },
      { term: 'Freut mich', means: 'nice to meet you', say: 'FROYT mihh' },
      { term: 'Wie schreibt man das?', means: 'how do you spell that?', say: 'vee SHRYPT man DAHS' },
    ],
    homework: {
      deed: 'Write and say a four-sentence German introduction of yourself',
      how: 'Write four sentences: your name, where you come from, where you live, and what you do. Check that every verb matches its pronoun. Then spell your last name aloud using the German letter names. Say it to a mirror, or record it on your phone and listen back.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ101-4',
    title: 'Die Zahlen 0–100: einundzwanzig, one-and-twenty',
    minutes: 14,
    goals: [
      'Count from 0 to 100 and read a number you hear',
      'Build any number from 21 to 99, with the ones first',
      'Give your age and a phone number, and understand a price',
    ],
    steps: [
      {
        say: 'Guten Tag! Numbers decide whether you get the right train, the right change and the right phone number. Today you learn all of them up to a hundred.',
        board: {
          title: 'GERM 101 · Lesson 4: Die Zahlen',
          lines: [
            '0 to 12: learn by heart',
            '13 to 19: the teens',
            'The tens, and the odd ones: dreißig, sechzig',
            '21 to 99: einundzwanzig, the ones come first',
          ],
        },
      },
      {
        say: 'Start with zero to twelve. Say them like a song. There is no pattern here, so just repeat them until they are yours.',
        board: {
          title: 'Null bis zwölf',
          lines: [
            '0 null · 1 eins · 2 zwei · 3 drei · 4 vier',
            '5 fünf · 6 sechs · 7 sieben · 8 acht',
            '9 neun · 10 zehn · 11 elf · 12 zwölf',
            'sechs = ZEKS, sieben = ZEE-ben (z buzzes)',
            'zwei = TSVY, drei = DRY, acht = AHKHT',
          ],
        },
      },
      { say: 'Note sechs and sieben. They look alike and both start with a buzzing z sound: ZEKS and ZEE-ben. Say them side by side.' },
      { phrase: { text: 'eins, zwei, drei, vier, fünf', say: 'EYNS, TSVY, DRY, FEER, FEWNF', means: '1, 2, 3, 4, 5' } },
      { phrase: { text: 'sechs, sieben, acht, neun, zehn', say: 'ZEKS, ZEE-ben, AHKHT, NOYN, TSAYN', means: '6, 7, 8, 9, 10' } },
      { speak: { text: 'null, elf, zwölf', say: 'NOOL, ELF, TSVUHLF', means: '0, 11, 12' } },
      {
        say: 'From thirteen the teens are easy: the ones plus zehn. Two lose a letter, sechzehn drops the s and siebzehn drops the en. Say them aloud to feel it.',
        board: {
          title: 'The teens',
          lines: [
            '13 dreizehn · 14 vierzehn · 15 fünfzehn',
            '16 sechzehn (not sechszehn)',
            '17 siebzehn (not siebenzehn)',
            '18 achtzehn · 19 neunzehn',
            'dreizehn = DRY-tsayn, sechzehn = ZEHH-tsayn',
          ],
        },
      },
      { say: 'Notice the order: drei-zehn is “three-ten.” The ones come before the ten, in the teens already. That sets up the rest of the lesson.' },
      { phrase: { text: 'dreizehn, sechzehn, siebzehn', say: 'DRY-tsayn, ZEHH-tsayn, ZEEP-tsayn', means: '13, 16, 17' } },
      {
        say: 'Now the tens. They end in -zig, like English -ty. Two are odd: dreißig has an ß, and zwanzig is not zweizig. Sechzig and siebzig shorten.',
        board: {
          title: 'The tens',
          lines: [
            '20 zwanzig · 30 dreißig · 40 vierzig',
            '50 fünfzig · 60 sechzig · 70 siebzig',
            '80 achtzig · 90 neunzig',
            '100 hundert (also einhundert)',
            'zwanzig = TSVAHN-tsihh, dreißig = DRY-tsihh',
          ],
        },
      },
      { say: 'Never say zweizig or dreizig. And -zig follows an i, so its ch is the soft hh: tsihh. Say zwanzig and dreißig aloud three times.' },
      {
        check: {
          ask: 'How do you write 17 and 60 in German?',
          replies: ['siebenzehn, sechszig', 'siebzehn, sechzig', 'siebzehn, sechszig'],
          right: 1,
          why: 'Siebzehn drops the en of sieben, and sechzig drops the s of sechs. Both are short forms. Say them out loud and the spelling is easier to hold.',
        },
      },
      {
        say: 'Here is the surprise. For 21 to 99, German says the ones first, then und, then the ten. Twenty-one is “one-and-twenty,” written as one word.',
        board: {
          title: '21 to 99: ones first',
          lines: [
            '21 einundzwanzig (one-and-twenty)',
            '34 vierunddreißig · 67 siebenundsechzig',
            '99 neunundneunzig',
            'With und, it is ein, not eins: einundzwanzig',
            'Written as ONE word, however long',
          ],
        },
      },
      { say: 'It feels backward at first. English once said “four and twenty” too, as in the old rhyme. German kept the old order, and it is still alive.' },
      { phrase: { text: 'einundzwanzig, vierunddreißig', say: 'INE-oont-TSVAHN-tsihh, FEER-oont-DRY-tsihh', means: '21, 34' } },
      { phrase: { text: 'siebenundsechzig, neunundneunzig', say: 'ZEE-ben-oont-ZEHH-tsihh, NOYN-oont-NOYN-tsihh', means: '67, 99' } },
      { speak: { text: 'zweiundfünfzig, achtundachtzig', say: 'TSVY-oont-FEWNF-tsihh, AHKHT-oont-AHKHT-tsihh', means: '52, 88' } },
      {
        check: {
          ask: 'You hear “siebenundzwanzig.” What number is it?',
          replies: ['72', '27', '17'],
          right: 1,
          why: 'Ones first: sieben, seven, and zwanzig, twenty, makes 27. The number 72 would be zweiundsiebzig. Listen for the ones before the und.',
        },
      },
      {
        say: 'Age and phone numbers use these directly. “How old are you?” is Wie alt bist du? You answer Ich bin zwanzig Jahre alt, or just Ich bin zwanzig.',
        board: {
          title: 'Age and phone numbers',
          lines: [
            'Wie alt bist du? · Wie alt sind Sie?',
            'Ich bin zwanzig (Jahre alt).',
            'Meine Telefonnummer ist 030 12 34 56.',
            'null drei null, zwölf, vierunddreißig, sechsundfünfzig',
            'On the phone zwei is often zwo, so it is not heard as drei',
          ],
        },
      },
      { say: 'Phone numbers are read in pairs, or digit by digit. On the phone zwei often becomes zwo, so nobody mistakes it for drei. You will hear it.' },
      { say: 'Do not say “I have twenty” for your age. German uses sein: ich bin zwanzig. Haben, “to have,” is for the next class.' },
      { phrase: { text: 'Wie alt bist du?', say: 'vee AHLT bist DOO', means: 'How old are you?' } },
      { speak: { text: 'Ich bin zwanzig Jahre alt.', say: 'ihh bin TSVAHN-tsihh YAH-ruh AHLT', means: 'I am twenty years old.' } },
      {
        check: {
          ask: 'A friend reads out a phone number: “… zwo, vier.” Why “zwo” and not “zwei”?',
          replies: ['It is a different number, twenty', 'It is a typo for zwei', 'It keeps zwei from sounding like drei', 'It is only used in Austria'],
          right: 2,
          why: 'Zwei and drei sound alike on a poor line, so people say zwo for the two. It is common in Germany.',
        },
      },
      {
        lab: {
          title: 'Counting rolls and paying',
          at: 1,
          intro: 'Come over to the bakery counter. Frau Meinert is counting rolls and ringing up the price. Follow the numbers with her.',
          steps: [
            { do: 'Count the rolls in the basket with her', see: 'Together you count: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf. Twelve rolls.' },
            {
              do: 'She says: “Das macht sechs Euro fünfzig.”',
              ask: 'How much is that?',
              replies: ['5.60 euros', '6.50 euros', '16.00 euros'],
              right: 1,
              why: 'Sechs is six and fünfzig is fifty, so six euros fifty. Fünf is five and sechzehn is sixteen, so those are the lookalikes.',
            },
            {
              do: 'She calls the next ticket: “Siebenundzwanzig!”',
              ask: 'Which number is on that ticket?',
              replies: ['72', '17', '27'],
              right: 2,
              why: 'Sieben und zwanzig: seven and twenty, 27. The ones come first, and zwanzig is the twenty.',
            },
            {
              do: 'Your own ticket says 83. She reads it out',
              ask: 'How does she say 83?',
              replies: ['dreiundachtzig', 'achtunddreißig', 'achtzigdrei'],
              right: 0,
              why: '83 is drei, three, and achtzig, eighty: dreiundachtzig. Achtunddreißig would be 38.',
            },
          ],
          record: 'Write the numbers 13, 17, 30, 46 and 99 in German words, then say them aloud.',
          after: 'Genau! Numbers are the best proof of progress. Each new one you can say is a small win.',
        },
      },
      { translate: { ask: 'Write in German: 21', accept: ['einundzwanzig'], hint: 'Ones first, then und, then the ten, all one word.' } },
      { translate: { ask: 'Write in German: I am twenty.', accept: ['Ich bin zwanzig.', 'ich bin zwanzig', 'ich bin zwanzig jahre alt'], hint: 'Ich bin …' } },
      {
        listen: {
          text: 'Meine Nummer ist null drei null, zwölf, vierunddreißig, sechsundfünfzig.',
          ask: 'What are the last two digits she said?',
          replies: ['34', '56', '65'],
          right: 1,
          why: 'The last pair was sechsundfünfzig: six, and fifty, so 56. Vierunddreißig before it is 34.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you build 21 to 99 in German? Write three examples.',
          example: '45: fünf und vierzig = fünfundvierzig. The ones come first.',
        },
      },
      { pause: 'Fragen? Any questions about numbers? Ask me. The odd ones, dreißig and sechzig, are worth a second look.' },
    ],
    recap: [
      '0 to 12 are learned by heart; 13 to 19 are ones plus zehn, and sechzehn and siebzehn are shortened.',
      'The tens end in -zig; dreißig and zwanzig are odd; sechzig and siebzig are shortened.',
      '21 to 99: the ones, und, the ten, as one word. Einundzwanzig is one-and-twenty, and it is ein, not eins.',
      'Wie alt bist du? Ich bin zwanzig. Phone numbers come in pairs, and zwei is often zwo.',
    ],
    words: [
      { term: 'null', means: 'zero', say: 'NOOL' },
      { term: 'eins', means: 'one', say: 'EYNS' },
      { term: 'zwei', means: 'two', say: 'TSVY' },
      { term: 'drei', means: 'three', say: 'DRY' },
      { term: 'zwölf', means: 'twelve', say: 'TSVUHLF' },
      { term: 'zwanzig', means: 'twenty', say: 'TSVAHN-tsihh' },
      { term: 'dreißig', means: 'thirty', say: 'DRY-tsihh' },
      { term: 'einundzwanzig', means: 'twenty-one', say: 'INE-oont-TSVAHN-tsihh' },
      { term: 'hundert', means: 'one hundred', say: 'HOON-dert' },
      { term: 'Wie alt bist du?', means: 'how old are you?', say: 'vee AHLT bist DOO' },
      { term: 'Jahre alt', means: 'years old', say: 'YAH-ruh AHLT' },
      { term: 'die Telefonnummer', means: 'phone number', say: 'dee tay-lay-FOHN-noo-muh' },
      { term: 'das macht', means: 'that comes to', say: 'dahs MAHKHT' },
    ],
    homework: {
      deed: 'Say your age, your phone number and five prices in German',
      how: 'Write in German words: your age, the last four digits of your phone number, a street number, and three prices from a real receipt or shop window. Say each aloud, then count to 100 by tens and back down by fives. Check yourself against a German number converter such as the one on Learn German at DW.',
      link: 'https://learngerman.dw.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'How do you say “Brief” (letter)?',
    replies: ['BRYF, with ei as in “eye”', 'BREEF, with ie as in “see”', 'BRAYF, as in “brave”', 'BRIFF, as in “giff”'],
    right: 1,
    why: 'Ie says “ee.” Ei would say “eye,” so the second letter gives the sound: BREEF.',
  },
  {
    ask: 'In which word is the ch soft, like the hh of “ich”?',
    replies: ['Nacht', 'Buch', 'Milch', 'Bach'],
    right: 2,
    why: 'After l the ch is soft: Milch. After a, o and u the ch is the hard throat sound, as in Nacht, Buch and Bach.',
  },
  {
    ask: 'How do you say “Zeit” (time)?',
    replies: ['ZITE', 'TSEET', 'ZEET', 'TSITE'],
    right: 3,
    why: 'Z says ts, and ei says “eye.” So Zeit is TSITE.',
  },
  {
    ask: 'At 3 p.m. you walk into a shop and the owner is a stranger. Which greeting fits best?',
    replies: ['Guten Tag. Wie geht es Ihnen?', 'Gute Nacht. Wie geht’s?', 'Guten Morgen. Wie geht es dir?', 'Hallo, Frau, tschüss!'],
    right: 0,
    why: 'Afternoon is Guten Tag, and a stranger gets Sie: Wie geht es Ihnen? Gute Nacht is only for bedtime.',
  },
  {
    ask: 'Fill the gaps: “Ich ___ Tom, und du ___ Anna.”',
    replies: ['bist … bin', 'bin … bist', 'bin … ist', 'bin … sind'],
    right: 1,
    why: 'Ich takes bin, and du takes bist. Sein is irregular, so each person has its own form.',
  },
  {
    ask: 'You are talking to the ticket clerk, a stranger. Which question asks where he comes from?',
    replies: ['Woher kommst du?', 'Woher komme ich?', 'Woher kommt ihr?', 'Woher kommen Sie?'],
    right: 3,
    why: 'A stranger gets Sie, and Sie takes the -en ending: kommen Sie. Kommst goes with du, and kommt with ihr.',
  },
  {
    ask: 'What number is “vierundsechzig”?',
    replies: ['46', '14', '64', '60'],
    right: 2,
    why: 'Vier und sechzig: four and sixty, 64. The ones come first. Forty-six would be sechsundvierzig.',
  },
  {
    ask: 'What does ß sound like, as in “Straße”?',
    replies: ['A plain s, like ss', 'A sh sound', 'A b sound', 'A ts sound'],
    right: 0,
    why: 'ß is a plain ss, and it is a written letter in its own right. Straße is SHTRAH-suh. The sh comes from st at the start of the word.',
  },
  {
    ask: 'Which one is spelled correctly in German, and how is it said?',
    replies: ['sechszehn, ZEKS-tsayn', 'sechzehn, ZEHH-tsayn', 'sechszehn, ZEHH-tsayn', 'sechzehn, SEH-tsayn'],
    right: 1,
    why: 'Sechzehn drops the s of sechs. Z says ts, so it is ZEHH-tsayn. The short spelling matches the sound.',
  },
  {
    ask: 'You ask your friend Lena what her name is. Which is right?',
    replies: ['Wie heißen Sie?', 'Wie heiße ich?', 'Wie heißt du?', 'Wie bist du?'],
    right: 2,
    why: 'Lena is a friend, so du: Wie heißt du? After the ß of the stem, the du ending is just -t. Wie heißen Sie? is formal.',
  },
];
