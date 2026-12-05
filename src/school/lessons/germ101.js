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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'germ101-5',
    title: 'Reading aloud: cousins, compounds and false friends',
    minutes: 13,
    goals: [
      'Recognize English cousins in German and use the sound shifts to guess them',
      'Split a long compound into pieces and find its article from the last piece',
      'Spot five false friends that look English and mean something else',
    ],
    steps: [
      {
        say: 'Guten Tag! In Lesson 1 you learned to read German aloud. Today you put that skill to work on words you have never met.',
        board: {
          title: 'GERM 101 · Lesson 5: Cousins and compounds',
          lines: [
            'Cousins: German words you half know',
            'Sound shifts that repeat',
            'Long words are short words glued together',
            'False friends that bite',
          ],
        },
      },
      {
        say: 'German and English are cousins. Thousands of words are almost the same. Read these with German sounds and you will understand most of them.',
        board: {
          title: 'Cousins you can read already',
          lines: [
            'Hand, Arm, Finger, Winter, Sommer: nearly the same',
            'Haus = house · Maus = mouse · Brot = bread',
            'Bruder = brother · Mutter = mother · Vater = father',
            'Say them with German sounds: Winter = VIN-tuh',
            'Capitals tell you it is a noun',
          ],
        },
      },
      { phrase: { text: 'Winter, Sommer, Finger', say: 'VIN-tuh, ZOM-muh, FING-uh', means: 'winter, summer, finger' } },
      { say: 'Notice that every noun starts with a capital. That alone tells you which words in a sentence are things, even before you know what they mean.' },
      {
        say: 'Where the spelling differs, it often differs in the same way. Learn five shifts and you can guess hundreds of words.',
        board: {
          title: 'Five shifts that repeat',
          lines: [
            'p → pf: Apfel (apple), Pfeffer (pepper)',
            't → ss or ß: Wasser (water), Fuß (foot)',
            'k → ch: Buch (book), machen (to make)',
            'd → t: Tag (day), Tochter (daughter)',
            't → z: Zeit (time), Zahn (tooth), zehn (ten)',
          ],
        },
      },
      { say: 'Pf is one blended sound: put the p and the f together. Apfel is AHP-fuhl, with both letters heard. Zahn starts with ts: TSAHN.' },
      { phrase: { text: 'Apfel, Pfeffer, Wasser', say: 'AHP-fuhl, PFEF-uh, VAH-suh', means: 'apple, pepper, water' } },
      { phrase: { text: 'Tochter, Zahn, Fuß', say: 'TOKH-tuh, TSAHN, FOOS', means: 'daughter, tooth, foot' } },
      {
        check: {
          ask: 'Which German word is the cousin of the English word “foot”?',
          replies: ['Fund', 'Fuß', 'Fisch'],
          right: 1,
          why: 'The t of “foot” became ß in German: Fuß, said FOOS. Fund means a find, and Fisch means fish.',
        },
      },
      {
        say: 'Now the long words. German glues short words together. The result can look huge, but you can always take it apart again.',
        board: {
          title: 'Short words glued: compounds',
          lines: [
            'Bahn + Hof = Bahnhof (train station)',
            'Flug + Hafen = Flughafen (airport)',
            'Kranken + Haus = Krankenhaus (hospital)',
            'Hand + Schuh = Handschuh (glove)',
            'The LAST piece names the thing and gives der, die or das',
          ],
        },
      },
      { say: 'To read one, find the pieces, say each one, then run them together. Bahn-hof. A linking letter, like the n in Kranken, may sit between.' },
      { say: 'The last piece decides the article. Die Hand is feminine, but Schuh is der, so a glove is der Handschuh. Haus is das, so it is das Krankenhaus.' },
      { phrase: { text: 'der Bahnhof, der Flughafen', say: 'dair BAHN-hohf, dair FLOOK-hah-fen', means: 'the train station, the airport' } },
      { speak: { text: 'das Krankenhaus, der Handschuh', say: 'dahs KRAHN-ken-hows, dair HAHNT-shoo', means: 'the hospital, the glove' } },
      {
        check: {
          ask: 'Hand (die Hand) + Schuh (der Schuh) make Handschuh. Which article does it take?',
          replies: ['die', 'der', 'das'],
          right: 1,
          why: 'The last piece decides: Schuh is der, so it is der Handschuh, even though Hand is die.',
        },
      },
      {
        say: 'One more trap. Some words look English and mean something else. Linguists call them false friends. They are the reason beginners say odd things.',
        board: {
          title: 'False friends',
          lines: [
            'Gift = poison (a present is a Geschenk)',
            'bekommen = to get (to become is werden)',
            'Rock = skirt (it can also mean rock music)',
            'Chef = boss (a cook is a Koch)',
            'also = so, therefore (“also” in English is auch)',
          ],
        },
      },
      { say: 'Gift is the one to remember. On a bottle, Gift means poison. Nobody wants a bottle of Gift for a birthday.' },
      { say: 'And Handy, with its English look, is a German invention. It means a cell phone. Nobody in Britain or America would say it.' },
      {
        check: {
          ask: 'A bottle in a shop window has the sign “Gift! Nicht trinken.” What does it tell you?',
          replies: ['It is a present: take it', 'Poison: do not drink it', 'It is juice: drink it now'],
          right: 1,
          why: 'Gift is poison, and nicht trinken means do not drink. When a sign looks English but feels wrong, stop and look it up.',
        },
      },
      { say: 'Before the lab, a rule of thumb. If a German word looks English but the sentence feels wrong, suspect a false friend and look it up.' },
      {
        lab: {
          title: 'Sorting the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. Today the word cards are the long ones and the tricky ones. Take them apart.',
          steps: [
            { do: 'Turn over “Apfel”', see: 'You read AHP-fuhl. The pf is one blended sound, the p and f together. It is the cousin of “apple.”' },
            {
              do: 'Turn over “Kühlschrank”',
              ask: 'Which pieces is it made of?',
              replies: ['kühl + Schrank, cool + cupboard', 'Kuh + Lschrank', 'Kühls + Chrank'],
              right: 0,
              why: 'Kühl means cool and Schrank means cupboard, so a Kühlschrank is a refrigerator. Schrank is der, so it is der Kühlschrank.',
            },
            {
              do: 'Turn over “Rock” on a clothes tag',
              ask: 'What is it?',
              replies: ['A rock you can throw', 'A skirt', 'A winter coat'],
              right: 1,
              why: 'Rock is a skirt. A false friend: it also means rock music, but never a stone.',
            },
            { do: 'Turn over “Bahnhof”', see: 'You read BAHN-hohf. Bahn is track and Hof is yard, so it is the train station. Hof is der, so it is der Bahnhof.' },
          ],
          record: 'Write three long German words you can now take apart, with their pieces and their article.',
          after: 'Gut gemacht! You can read words you have never seen. That is a real skill, and it works on signs, menus and tickets.',
        },
      },
      { translate: { ask: 'Write in German: the train station', accept: ['der Bahnhof', 'Bahnhof'], hint: 'Two pieces glued: Bahn and a yard.' } },
      { translate: { ask: 'Write in German: poison', accept: ['Gift', 'das Gift'], hint: 'It looks English, but it is not a present.' } },
      {
        listen: {
          text: 'Das Wasser ist kalt.',
          ask: 'What did you hear?',
          replies: ['The water is cold', 'The winter is cold', 'The water is hot'],
          right: 0,
          why: 'Wasser is water, and kalt is cousin to cold. The shift is t to ss, the same shift you saw in Fuß.',
        },
      },
      { speak: { text: 'Das Wasser ist kalt.', say: 'dahs VAH-suh ist KAHLT', means: 'The water is cold.' } },
      { speak: { text: 'Der Bahnhof ist groß.', say: 'dair BAHN-hohf ist GROHS', means: 'The station is big.' } },
      { speak: { text: 'Mein Chef heißt Herr Braun.', say: 'mine SHEF HICEST hehr BROWN', means: 'My boss is called Mr. Braun.' } },
      {
        note: {
          prompt: 'In your own words: how can you read a long word you have never seen? Give one example.',
          example: 'Find the pieces, say each one, glue them: Flug + Hafen = Flughafen.',
        },
      },
      { pause: 'Fragen? Any questions about cousins, compounds or false friends? Ask me.' },
    ],
    recap: [
      'Many words are English cousins, and five shifts repeat: p to pf, t to ss, k to ch, d to t, t to z. Say them with German sounds.',
      'A compound is short words glued. Say the pieces, then run them together. The last piece gives der, die or das.',
      'Gift is poison, bekommen is to get, Rock is a skirt, Chef is a boss, also is so. Check anything that looks English.',
    ],
    words: [
      { term: 'der Apfel', means: 'the apple', say: 'dair AHP-fuhl' },
      { term: 'der Bahnhof', means: 'the train station', say: 'dair BAHN-hohf' },
      { term: 'der Flughafen', means: 'the airport', say: 'dair FLOOK-hah-fen' },
      { term: 'das Krankenhaus', means: 'the hospital', say: 'dahs KRAHN-ken-hows' },
      { term: 'der Handschuh', means: 'the glove', say: 'dair HAHNT-shoo' },
      { term: 'der Kühlschrank', means: 'the refrigerator', say: 'dair KEWL-shrahnk' },
      { term: 'das Gift', means: 'poison', say: 'dahs GIFT' },
      { term: 'bekommen', means: 'to get, to receive', say: 'buh-KOM-men' },
      { term: 'der Rock', means: 'the skirt', say: 'dair ROK' },
      { term: 'der Chef', means: 'the boss', say: 'dair SHEF' },
      { term: 'das Handy', means: 'the cell phone', say: 'dahs HEN-dee' },
      { term: 'kalt', means: 'cold', say: 'KAHLT' },
    ],
    homework: {
      deed: 'Take apart ten German compound words from a real source',
      how: '1. Open a German page: a news site, a train timetable, a supermarket flyer or a product label. 2. Find ten long words. 3. For each one, write its pieces, its meaning in English, and its article from the last piece. 4. Look each one up on LEO and fix any you got wrong. 5. Keep the list. Mark any that surprised you, such as false friends.',
      link: 'https://dict.leo.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'germ101-6',
    title: 'Du or Sie in real life: five scenes',
    minutes: 13,
    goals: [
      'Choose du or Sie from the situation, not from a rule you memorized',
      'Use Herr or Frau with a last name, and the matching “your”: dein or Ihr',
      'Handle the moment when someone offers you du',
    ],
    steps: [
      {
        say: 'Guten Tag! In Lesson 2 you learned that German has two words for “you.” Today you practice choosing between them in real scenes.',
        board: {
          title: 'GERM 101 · Lesson 6: Du or Sie, five scenes',
          lines: [
            'Read the person, then choose',
            'Herr and Frau, and dein or Ihr',
            'The gray areas',
            'When someone offers du',
          ],
        },
      },
      {
        say: 'Think of du and Sie as distance. Sie keeps a polite distance. Du closes it. Here is where most people land.',
        board: {
          title: 'The usual choice',
          lines: [
            'du: family, friends, children, teenagers with each other',
            'Sie: shops, offices, officials, your professor',
            'Sie: adults you do not know',
            'Gray: coworkers, a friend’s parents, online, a party',
            'Gray: listen first, copy what you hear',
          ],
        },
      },
      { say: 'Scene one: your professor. Sie, with Herr or Frau and the last name. Guten Tag, Frau Tiedemann. And call any adult woman Frau, never Fräulein.' },
      { say: 'Scene two: a classmate your age. Du and a first name, almost always. Hallo Tim! Wie geht’s dir? Students tend to use du with each other.' },
      { say: 'Scene three: a stranger asking you the way. Sie. Scene four: a child. Du. Those four are easy. Scene five is where it gets interesting.' },
      { say: 'Scene five is a friend’s mother. In Germany she is usually Sie, with Frau and her last name, until she says otherwise. Better formal than rude.' },
      {
        say: 'The same choice decides your word for “your.” For a name it is dein for du and Ihr, with a capital I, for Sie. Mein is simply “my.”',
        board: {
          title: 'My, your, your',
          lines: [
            'mein Name = my name',
            'dein Name = your name (du)',
            'Ihr Name = your name (Sie)',
            'Wie ist dein Name? · Wie ist Ihr Name?',
            'Later you learn endings: for now use these with Name',
          ],
        },
      },
      { phrase: { text: 'Wie ist dein Name? Wie ist Ihr Name?', say: 'VEE ist DINE NAH-muh? VEE ist EER NAH-muh?', means: 'What is your name? (du) (Sie)' } },
      { phrase: { text: 'Guten Tag, Frau Meinert. Wie geht es Ihnen?', say: 'GOO-ten TAHK, frow MINE-ert. VEE gayt ess EE-nen?', means: 'Hello, Mrs. Meinert. How are you?' } },
      { phrase: { text: 'Hallo Tim! Wie geht’s dir?', say: 'HAH-loh TIM! VEE GAYTS DEER?', means: 'Hi Tim! How are you?' } },
      { speak: { text: 'Guten Tag, Frau Tiedemann.', say: 'GOO-ten TAHK, frow TEE-duh-mahn', means: 'Hello, Professor Tiedemann.' } },
      { speak: { text: 'Mein Name ist Alex. Und Ihr Name?', say: 'mine NAH-muh ist AH-leks. oont EER NAH-muh?', means: 'My name is Alex. And your name? (formal)' } },
      {
        check: {
          ask: 'You meet your friend’s father, Herr Fischer, for the first time. How do you greet him?',
          replies: ['Hallo Fischer, wie geht’s dir?', 'Guten Tag, Herr Fischer. Wie geht es Ihnen?', 'Tschüss, Herr Fischer!'],
          right: 1,
          why: 'An adult you have just met gets Sie with Herr and the last name. Hallo and dir are too casual, and tschüss is a goodbye.',
        },
      },
      {
        say: 'What about work? It depends on the workplace. Many German companies, especially young ones, use du from day one. Older firms and banks often use Sie.',
        board: {
          title: 'The gray areas',
          lines: [
            'New job: listen to how people greet each other',
            'Your boss says Sie? You say Sie',
            'Everyone says du? Use du, and do not stay formal alone',
            'Writing to a company you do not know: Sie',
            'Unsure? Start with Sie, and let them lead',
          ],
        },
      },
      { say: 'And the offer. You will hear: Sollen wir uns duzen? It means “shall we say du?” Learn it as one chunk. The older or senior person usually offers.' },
      { phrase: { text: 'Sollen wir uns duzen? Ja, gern!', say: 'ZOH-len veer ooss DOOT-sen? YAH, GAIRN', means: 'Shall we use du? Yes, gladly!' } },
      { speak: { text: 'Ja, gern! Ich heiße Alex.', say: 'YAH, GAIRN! ihh HICE-uh AH-leks', means: 'Yes, gladly! My name is Alex.' } },
      { say: 'Say it out loud once. Ja, gern. It sounds friendly, and it is the answer people hope for.' },
      { say: 'Once du is offered, it stays. You use first names, and you do not slide back to Sie later. That feels cold.' },
      { say: 'The same goes upward: never offer du to your boss first. Let the older or more senior person decide. And when you are corrected, just thank them.' },
      {
        check: {
          ask: 'On your first day at a startup, everyone you meet says du and uses first names. What do you do?',
          replies: ['Stay with Sie all week to be safe', 'Use du with everyone, even the CEO, only on day five', 'Use du as they do, and listen for exceptions'],
          right: 2,
          why: 'You copy the local custom. If everyone says du, staying with Sie sounds stiff. Listen for the odd person who uses Sie and follow them.',
        },
      },
      {
        lab: {
          title: 'Four customers at the bakery',
          at: 1,
          intro: 'Come over to the bakery counter. A few people come in while you wait. Greet each one the right way.',
          steps: [
            {
              do: 'A man of about sixty in a suit walks in',
              ask: 'How do you greet him?',
              replies: ['Hallo, wie geht’s dir?', 'Guten Tag. Wie geht es Ihnen?', 'Tschüss, wie geht es dir?'],
              right: 1,
              why: 'A stranger and an older man: Guten Tag and Sie. Dir is for friends, and tschüss is a goodbye.',
            },
            {
              do: 'A girl of ten asks you: “Wie heißt du?”',
              ask: 'What do you ask her back?',
              replies: ['Wie heißen Sie?', 'Wie heißt du?', 'Wie ist Ihr Name?'],
              right: 1,
              why: 'A child always gets du: Wie heißt du? Wie heißen Sie and Wie ist Ihr Name are formal.',
            },
            {
              do: 'Frau Meinert asks her helper: “Wie ist Ihr Name?”',
              ask: 'Why does she use Ihr?',
              replies: ['The helper is a stranger to her', 'Ihr is how you say “my”', 'It is a pet name'],
              right: 0,
              why: 'Ihr is the formal “your.” She has not met this helper, so she keeps her distance, just as you would.',
            },
            {
              do: 'A woman your age in line says: “Sollen wir uns duzen?”',
              ask: 'What is a good answer?',
              replies: ['Nein, guten Abend, Frau Julia', 'Ja, gern! Ich bin Alex.', 'Tschüss, Julia!'],
              right: 1,
              why: 'She offered du, and you accept with Ja, gern! and give your first name. From now on you are on du terms.',
            },
          ],
          record: 'Write three people you met this week and which of du or Sie you would use with each.',
          after: 'Sehr gut. Notice you did not look up a rule. You looked at the person and chose.',
        },
      },
      { translate: { ask: 'Write in German, formal: What is your name?', accept: ['Wie heißen Sie?', 'Wie ist Ihr Name?', 'Wie heissen Sie'], hint: 'Two ways: Wie heißen … ? or Wie ist … Name?' } },
      { translate: { ask: 'Write in German, to a friend: How are you?', accept: ['Wie geht es dir?', 'Wie geht’s dir?', 'Wie geht\'s dir?', 'Wie geht’s?', 'Wie geht\'s?'], hint: 'Wie geht … ? Which word is for a friend?' } },
      {
        listen: {
          text: 'Guten Tag, Herr Braun. Wie geht es Ihnen?',
          ask: 'What does the speaker call Mr. Braun?',
          replies: ['She says du to him', 'She says Sie to him', 'She says goodbye'],
          right: 1,
          why: 'Herr Braun with Wie geht es Ihnen? is the formal Sie. She keeps the polite distance.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide between du and Sie when you meet someone new.',
          look: ['stranger', 'friend', 'Sie', 'listen'],
          model: 'I look at who it is. A stranger, an older person, a shop or an office gets Sie. A friend, family member or child gets du. When I am unsure I use Sie and listen to what they use.',
        },
      },
      { pause: 'Fragen? Any questions about du and Sie? It takes a while to feel natural. Ask me.' },
    ],
    recap: [
      'Sie is for strangers, shops, officials and your professor, with Herr or Frau and the last name. Du is for friends, family and children.',
      'The same choice decides “your”: dein for du, Ihr for Sie. In gray areas, listen first and copy what you hear.',
      'Sollen wir uns duzen? offers du. Answer Ja, gern! Once you are on du, stay on du.',
    ],
    words: [
      { term: 'Herr', means: 'Mr.; sir', say: 'HEHR' },
      { term: 'Frau', means: 'Mrs., Ms.; woman', say: 'FROW' },
      { term: 'mein Name', means: 'my name', say: 'mine NAH-muh' },
      { term: 'dein Name', means: 'your name (du)', say: 'dine NAH-muh' },
      { term: 'Ihr Name', means: 'your name (Sie)', say: 'eer NAH-muh' },
      { term: 'duzen', means: 'to say du to someone', say: 'DOOT-sen' },
      { term: 'Sollen wir uns duzen?', means: 'shall we use du?', say: 'ZOH-len veer ooss DOOT-sen' },
      { term: 'gern', means: 'gladly, with pleasure', say: 'GAIRN' },
      { term: 'der Freund, die Freundin', means: 'friend (male, female)', say: 'dair FROYNT, dee FROYN-din' },
      { term: 'der Kollege, die Kollegin', means: 'coworker (male, female)', say: 'dair koh-LAY-guh, dee koh-LAY-gin' },
    ],
    homework: {
      deed: 'Watch a beginner German scene and note du or Sie for every speaker pair',
      how: '1. Open a beginner video lesson, such as Nicos Weg on Learn German at DW. 2. Watch one short scene. 3. For every pair of people who talk, write down who they are and whether they use du or Sie. 4. Write the clue that told you: a greeting, a title, a verb ending, a word for “your.” 5. Keep your table.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'germ101-7',
    title: 'Verb endings on your own: six verbs, six people',
    minutes: 13,
    goals: [
      'Conjugate regular verbs in all six persons without looking at a table',
      'Catch the extra e in verbs like arbeiten, and the ß in heißen',
      'Make a yes-or-no question and say “not” with nicht',
    ],
    steps: [
      {
        say: 'Guten Tag! In Lesson 3 you met the endings. Today you drill them until you do not have to think. First one worked example, then you try.',
        board: {
          title: 'GERM 101 · Lesson 7: Endings on your own',
          lines: [
            'Stem + ending: lernen → lern-',
            'Six persons, six endings',
            'The extra e: arbeiten',
            'Questions and nicht',
          ],
        },
      },
      {
        say: 'Take lernen, to learn. Drop the -en to get the stem, lern-. Then add the ending that matches the person. This works for hundreds of verbs.',
        board: {
          title: 'lernen: to learn',
          lines: [
            'ich lerne · wir lernen',
            'du lernst · ihr lernt',
            'er / sie / es lernt',
            'sie / Sie lernen',
            'Ich lerne Deutsch.',
          ],
        },
      },
      { say: 'The pattern: -e, -st, -t, -en, -t, -en. With regular verbs, wir, sie and Sie share the infinitive form. Only sein breaks it: wir sind.' },
      { phrase: { text: 'Ich lerne Deutsch. Du lernst Deutsch.', say: 'ihh LAIR-nuh DOYTCH. doo LAIRNST DOYTCH', means: 'I learn German. You learn German.' } },
      { speak: { text: 'Wir lernen Deutsch.', say: 'veer LAIR-nen DOYTCH', means: 'We are learning German.' } },
      { say: 'Say it slowly. Ich lerne, du lernst. The ending is a small sound, so do not swallow it. Every person gets its own ending.' },
      {
        say: 'Now a wrinkle. When the stem ends in d or t, you cannot say du arbeitst. It is too hard to pronounce, so German adds an e: du arbeitest.',
        board: {
          title: 'arbeiten: to work (the extra e)',
          lines: [
            'ich arbeite · wir arbeiten',
            'du arbeitest · ihr arbeitet',
            'er / sie / es arbeitet',
            'sie / Sie arbeiten',
            'Same for finden, warten, antworten',
          ],
        },
      },
      { say: 'Only du, er, sie, es and ihr get the extra e. And one more you know: heißen has no extra s, because the ß already is one. Du heißt, with a plain t.' },
      { say: 'English marks only he, she and it, with an s. German marks every person, so the verb itself tells you who is speaking.' },
      { phrase: { text: 'Du arbeitest hier. Er arbeitet in Berlin.', say: 'doo AR-by-test HEER. air AR-by-tet in bair-LEEN', means: 'You work here. He works in Berlin.' } },
      { speak: { text: 'Wir studieren Biologie.', say: 'veer shtoo-DEE-ren bee-oh-loh-GEE', means: 'We study biology.' } },
      {
        check: {
          ask: 'Which is correct? “Du ___ in Berlin.” (arbeiten)',
          replies: ['arbeite', 'arbeitst', 'arbeitest', 'arbeitet'],
          right: 2,
          why: 'The stem arbeit- ends in t, so du gets -est. Arbeite goes with ich, and arbeitet goes with er, sie, es and ihr.',
        },
      },
      { say: 'Studieren means to study at a university. For a school subject you are learning, German uses lernen: ich studiere Biologie, but ich lerne Deutsch.' },
      {
        say: 'Two more regular verbs to try: studieren and spielen. And a word you will use constantly: gern. It goes after the verb and means “like to.”',
        board: {
          title: 'More verbs, plus gern and nicht',
          lines: [
            'studieren: ich studiere · du studierst',
            'spielen: ich spiele · du spielst',
            'Ich spiele gern Fußball. = I like to play soccer.',
            'nicht = not: Ich bin nicht müde.',
            'Ich arbeite nicht hier. = I do not work here.',
          ],
        },
      },
      { say: 'Questions next. For a yes-or-no question, put the verb first: Du wohnst hier becomes Wohnst du hier? Your voice rises at the end.' },
      { phrase: { text: 'Wohnst du hier? Arbeiten Sie hier?', say: 'VOHNST doo HEER? AR-by-ten zee HEER?', means: 'Do you live here? Do you work here? (du, Sie)' } },
      { phrase: { text: 'Ich spiele gern Fußball.', say: 'ihh SHPEE-luh GAIRN FOOS-bahl', means: 'I like to play soccer.' } },
      { speak: { text: 'Ich bin nicht müde.', say: 'ihh bin NIHHT MEW-duh', means: 'I am not tired.' } },
      {
        check: {
          ask: 'How do you turn “Du wohnst in Chicago” into a yes-or-no question?',
          replies: ['Du wohnst in Chicago?', 'Wohnst du in Chicago?', 'Wo wohnst du in Chicago?'],
          right: 1,
          why: 'Put the verb first: Wohnst du in Chicago? Wo wohnst du? is a different question, it asks where.',
        },
      },
      {
        say: 'Last trap: the little word sie. Sie ist is “she is,” sie sind is “they are,” and a capital Sie sind is formal “you are.” The verb tells you.',
        board: {
          title: 'Three sie',
          lines: [
            'sie ist = she is · sie arbeitet = she works',
            'sie sind = they are · sie arbeiten = they work',
            'Sie sind = you are (formal) · Sie arbeiten = you work',
            'Look at the verb first, then the capital',
          ],
        },
      },
      { say: 'Time to work alone. I give you a gap and you fill it. If you are unsure, say the sentence aloud. Your ear is often right before your head is.' },
      {
        solve: {
          title: 'Fix the ending',
          prompt: 'You write: “Wir ___ nicht in Berlin.” Type the verb wohnen in the correct form for wir. Use one word.',
          answer: 'wohnen',
          hints: ['With a regular verb like wohnen, wir takes the same form as the infinitive.', 'The infinitive is wohnen. Wir takes -en.'],
          solution: 'Wir takes -en, the same as the infinitive. So the sentence is: Wir wohnen nicht in Berlin.',
          after: 'Richtig! With regular verbs, wir, sie and Sie keep the infinitive form.',
        },
      },
      {
        solve: {
          title: 'Another one on your own',
          prompt: 'Type the correct form of arbeiten for ihr. One word. Remember the extra e.',
          answer: 'arbeitet',
          hints: ['The stem ends in t, so you need an extra e before the ending.', 'Ihr takes -t, so the form is arbeit + e + t.'],
          solution: 'Stem arbeit-, then an e to help the sound, then the ihr ending -t: ihr arbeitet.',
        },
      },
      { translate: { ask: 'Write in German: We learn German.', accept: ['Wir lernen Deutsch.'], hint: 'Wir, then lernen in its wir form.' } },
      { translate: { ask: 'Write in German: He does not work here.', accept: ['Er arbeitet nicht hier.', 'Er arbeitet hier nicht.'], hint: 'Er arbeitet … Where does nicht go?' } },
      {
        listen: {
          text: 'Arbeitest du hier?',
          ask: 'What question did you hear?',
          replies: ['Do you work here?', 'Does he work here?', 'Do you live here?'],
          right: 0,
          why: 'Arbeitest has the du ending, and the verb comes first, so it is a yes-or-no question: Do you work here?',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you find the right ending for a verb? Include the extra e.',
          example: 'Drop -en, add the ending for the person. If the stem ends in t or d, du, er and ihr get an extra e.',
        },
      },
      { pause: 'Fragen? Any questions about endings, questions or nicht? Ask me.' },
    ],
    recap: [
      'Drop -en to get the stem and add -e, -st, -t, -en, -t, -en. With regular verbs, wir, sie and Sie share the infinitive.',
      'A stem ending in t or d adds an extra e: du arbeitest, er arbeitet. Heißen has no extra s: du heißt.',
      'For a yes-or-no question put the verb first. Nicht says not. Gern after the verb says “like to.”',
    ],
    words: [
      { term: 'lernen', means: 'to learn', say: 'LAIR-nen' },
      { term: 'arbeiten', means: 'to work', say: 'AR-by-ten' },
      { term: 'studieren', means: 'to study at a university', say: 'shtoo-DEE-ren' },
      { term: 'spielen', means: 'to play', say: 'SHPEE-len' },
      { term: 'Deutsch', means: 'German', say: 'DOYTCH' },
      { term: 'nicht', means: 'not', say: 'NIHHT' },
      { term: 'auch', means: 'also, too', say: 'OWKH' },
      { term: 'hier', means: 'here', say: 'HEER' },
      { term: 'dort', means: 'there', say: 'DORT' },
      { term: 'der Fußball', means: 'soccer', say: 'dair FOOS-bahl' },
    ],
    homework: {
      deed: 'Write ten sentences about people you know, one for each person form',
      how: '1. Pick three verbs from today: lernen, arbeiten, studieren or spielen. 2. Write ten sentences about real people you know, using ich, du, er, sie, wir, ihr and Sie at least once each. 3. Circle each verb ending. 4. Check every verb on a conjugation page on LEO or Wiktionary and fix mistakes. 5. Say the ten sentences aloud once.',
      link: 'https://dict.leo.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'germ101-8',
    title: 'Numbers in the wild: prices, phones, platforms',
    minutes: 14,
    goals: [
      'Read and say prices, phone numbers, addresses and platform numbers',
      'Write the number you hear without mixing up 13 and 30, or 72 and 27',
      'Say a number back to be sure you heard it right',
    ],
    steps: [
      {
        say: 'Guten Tag! You can count to a hundred. Now you use those numbers where they matter: at a till, on the phone and on a platform.',
        board: {
          title: 'GERM 101 · Lesson 8: Numbers in the wild',
          lines: [
            'Prices: Euro and Cent',
            'Phone numbers and country codes',
            'Addresses, platforms and postcodes',
            'Check the number: say it back',
          ],
        },
      },
      {
        say: 'Prices first. The euro is der Euro, and cents are Cent. You say the euros, then the word Euro, then the cents. A comma, not a dot, separates them.',
        board: {
          title: 'Prices',
          lines: [
            '2,50 € = zwei Euro fünfzig',
            '0,80 € = achtzig Cent',
            '1,00 € = ein Euro (ein, not eins)',
            '19,90 € = neunzehn Euro neunzig',
            'Das macht 4,50 € = vier Euro fünfzig',
          ],
        },
      },
      { say: 'The comma matters: 2,50 is two euros fifty. A dot in a number marks thousands, so 1.000 is one thousand. More on that in Lesson 12.' },
      { say: 'Cents on their own are just a number and the word Cent. Eighty cents is achtzig Cent. And the word Cent does not change in the plural.' },
      { phrase: { text: 'zwei Euro fünfzig', say: 'TSVY OY-roh FEWNF-tsihh', means: '2.50 euros' } },
      { phrase: { text: 'neunzehn Euro neunzig', say: 'NOYN-tsayn OY-roh NOYN-tsihh', means: '19.90 euros' } },
      { speak: { text: 'Das macht vier Euro fünfzig.', say: 'dahs MAHKHT FEER OY-roh FEWNF-tsihh', means: 'That comes to 4.50 euros.' } },
      { say: 'Say it as one flow, not word by word. Clerks speak fast, and the pattern is the same every time: euros, the word Euro, cents.' },
      {
        check: {
          ask: 'The baker says “siebzehn Euro dreißig.” How much is that?',
          replies: ['70.13 euros', '17.30 euros', '17.13 euros'],
          right: 1,
          why: 'Siebzehn is 17 and dreißig is 30, so 17.30. Siebzig would be 70. Listen to the endings: -zehn is the teens, -zig is the tens.',
        },
      },
      {
        say: 'Now phone numbers. Germans read them in pairs or in single digits. Area codes begin with a zero. The number 030 is Berlin and 089 is Munich.',
        board: {
          title: 'Phone numbers',
          lines: [
            '030 12 34 56: the area code, then pairs',
            'Digits: null, eins, zwei (zwo), drei …',
            'Germany +49 · Austria +43 · Switzerland +41',
            '+49 = plus neunundvierzig',
            'Check the last pair by saying it back',
          ],
        },
      },
      { say: 'Country codes use numbers you know. Plus neunundvierzig is Germany, plus dreiundvierzig Austria, plus einundvierzig Switzerland. Ones first.' },
      { say: 'Why pairs? On a bad line a pair is easier to catch than six single digits. And zwei often becomes zwo, so it is not mixed up with drei.' },
      { phrase: { text: 'plus neunundvierzig', say: 'PLOOSS NOYN-oont-FEER-tsihh', means: 'plus 49 (the country code of Germany)' } },
      { phrase: { text: 'null drei null, zwölf, vierunddreißig', say: 'NOOL DRY NOOL, TSVUHLF, FEER-oont-DRY-tsihh', means: '030 12 34' } },
      {
        solve: {
          title: 'Write what you hear',
          prompt: 'A caller says the last pair of her number: “sechsundachtzig.” Type it as digits.',
          answer: 86,
          hints: ['Ones first: sechs is the ones, achtzig is the tens.', 'Sechs is 6 and achtzig is 80, so put the 8 first and the 6 after it.'],
          solution: 'Sechs und achtzig: six and eighty. The tens digit is 8 and the ones digit is 6, so the number is 86.',
          after: 'Genau! Write the tens first, even though you hear the ones first.',
        },
      },
      {
        say: 'Addresses put the street first, then the number: Hauptstraße 12. A postcode, die Postleitzahl, has five digits. Berlin’s center begins with 10.',
        board: {
          title: 'Addresses and platforms',
          lines: [
            'Hauptstraße 12 = Hauptstraße zwölf',
            'die Postleitzahl: 10115 Berlin',
            'Gleis 7 = Gleis sieben (platform 7)',
            'die Vorwahl = the area code',
            'die Hausnummer = the house number',
          ],
        },
      },
      { say: 'Platforms are Gleise. If the clerk says Gleis dreizehn, you walk to 13, not to 30. One syllable decides it: -zehn is the teens, -ßig is the tens.' },
      { speak: { text: 'Hauptstraße zwölf', say: 'HOWPT-shtrah-suh TSVUHLF', means: 'Hauptstraße 12' } },
      { speak: { text: 'Gleis dreizehn, nicht dreißig.', say: 'GLICE DRY-tsayn, NIHHT DRY-tsihh', means: 'Platform 13, not 30.' } },
      { say: 'Postcodes are read digit by digit or in groups, and either is understood. If you are unsure, say each digit and the clerk will follow.' },
      {
        solve: {
          title: 'The baker’s total',
          prompt: 'Frau Meinert says: “Ein Brot, drei Euro vierzig, und zwei Brötchen, ein Euro zehn.” How many cents is that in all? Type the number.',
          answer: 450,
          unit: 'cents',
          hints: ['Change both prices to cents: 3,40 € and 1,10 €.', '340 cents plus 110 cents.'],
          solution: 'Drei Euro vierzig is 3.40 euros, which is 340 cents. Ein Euro zehn is 1.10, which is 110 cents. 340 + 110 = 450 cents, or 4.50 euros.',
        },
      },
      {
        check: {
          ask: 'You see +43 at the start of a phone number. Which country is it?',
          replies: ['Germany', 'Austria', 'Switzerland'],
          right: 1,
          why: '+43 is Austria, said plus dreiundvierzig. Germany is +49 and Switzerland is +41.',
        },
      },
      { say: 'At a ticket window every number counts: a wrong platform means a missed train. Say each number back before you walk away.' },
      {
        lab: {
          title: 'At the ticket window: numbers',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen reads out numbers all day. Write down each one as you hear it.',
          steps: [
            {
              do: 'He says: “Ihr Zug fährt von Gleis dreizehn ab.”',
              ask: 'Which platform?',
              replies: ['Platform 30', 'Platform 13', 'Platform 3'],
              right: 1,
              why: 'Dreizehn is 13: drei plus zehn. Dreißig would be 30 and drei alone is 3.',
            },
            {
              do: 'He says: “Das macht neunzehn Euro neunzig.”',
              ask: 'How much is that?',
              replies: ['9.19 euros', '90.19 euros', '19.90 euros'],
              right: 2,
              why: 'Neunzehn Euro is 19 euros and neunzig is 90 cents: 19,90 €. Say it back to be sure.',
            },
            {
              do: 'After 030 he says: “zwölf, vierunddreißig, sechsundfünfzig”',
              ask: 'What do you write?',
              replies: ['030 12 34 56', '030 21 43 65', '003 12 34 56'],
              right: 0,
              why: 'Zwölf is 12, vierunddreißig is 34 and sechsundfünfzig is 56. In pairs, so: 030 12 34 56.',
            },
            { do: 'Say it back to him', see: 'You say: “Also null drei null, zwölf, vierunddreißig, sechsundfünfzig?” He nods: “Genau!” Reading numbers back is how clerks avoid mistakes.' },
          ],
          record: 'Write your own phone number the German way, in pairs, in words. Say it aloud.',
          after: 'Sehr gut. Numbers are the first thing a clerk will test you on, and you are ready.',
        },
      },
      { translate: { ask: 'Write in German: 2.50 euros', accept: ['zwei Euro fünfzig', 'Zwei Euro fünfzig'], hint: 'Euros first, then the word Euro, then the cents.' } },
      { translate: { ask: 'Write in German: platform 7', accept: ['Gleis sieben', 'Gleis 7'], hint: 'Gleis, and then the number.' } },
      {
        listen: {
          text: 'Das macht dreiundachtzig Cent.',
          ask: 'How much was it?',
          replies: ['83 cents', '38 cents', '13 cents'],
          right: 0,
          why: 'Drei und achtzig: three and eighty, so 83. Achtunddreißig would be 38.',
        },
      },
      {
        explain: {
          ask: 'Explain how you avoid mixing up numbers like 13 and 30 when you listen.',
          look: ['teen', 'zehn', 'zig', 'back'],
          model: 'I listen to the ending. Zehn is the teens, as in dreizehn, 13. Zig or ßig is the tens, as in dreißig, 30. I also say the number back to the person to check.',
        },
      },
      { pause: 'Fragen? Any questions about prices, phone numbers or addresses? Ask me.' },
    ],
    recap: [
      'Say euros, then Euro, then cents. In German a comma separates them: 2,50 is zwei Euro fünfzig.',
      'Phone numbers go in pairs or single digits. Plus neunundvierzig is Germany, plus dreiundvierzig Austria, plus einundvierzig Switzerland.',
      'Listen to the ending: -zehn is the teens and -zig the tens. Always say a number back to check it.',
    ],
    words: [
      { term: 'der Euro', means: 'the euro', say: 'dair OY-roh' },
      { term: 'der Cent', means: 'the cent', say: 'dair SENT' },
      { term: 'das Gleis', means: 'the platform, the track', say: 'dahs GLICE' },
      { term: 'die Postleitzahl', means: 'the postcode', say: 'dee POST-lite-tsahl' },
      { term: 'die Vorwahl', means: 'the area code', say: 'dee FOR-vahl' },
      { term: 'die Hausnummer', means: 'the house number', say: 'dee HOWS-noo-muh' },
      { term: 'die Nummer', means: 'the number', say: 'dee NOO-muh' },
      { term: 'Komma', means: 'comma (decimal point)', say: 'KOM-mah' },
      { term: 'plus', means: 'plus', say: 'PLOOSS' },
    ],
    homework: {
      deed: 'Read ten real numbers aloud in German: prices, phone, address',
      how: '1. Collect ten numbers: three prices from a receipt or a German supermarket flyer online, a phone number, a street number, a postcode, a bus or train number and two ages. 2. Write each one out in German words. 3. Record yourself saying all ten on your phone. 4. Play it back with your eyes closed and write down what you hear as digits. 5. Compare with the originals and count the mistakes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'germ101-9',
    title: 'At the front desk: welcoming a German-speaking guest',
    minutes: 13,
    goals: [
      'Welcome a German-speaking visitor formally and ask for their name',
      'Get a name spelled, ask for a moment, and say honestly how much German you speak',
      'Hand a visitor over to a colleague with a clear written note',
    ],
    steps: [
      {
        say: 'Guten Tag! This is the first of four lessons on the job. We are at a front desk, where a few words of German can make a visitor feel at home.',
        board: {
          title: 'GERM 101 · Lesson 9: At the front desk',
          lines: [
            'The case: a guest from Stuttgart',
            'Greeting and asking a name',
            'Honesty about your German',
            'The handoff note',
          ],
        },
      },
      { say: 'The case. You work the desk of a small hotel in the U.S. At three, Herr Braun walks in. He is from Stuttgart and speaks German and some English.' },
      {
        say: 'He is a guest and a stranger, so you use Sie and his last name. Here is the whole opening, in the order you will say it.',
        board: {
          title: 'The opening at the desk',
          lines: [
            'Guten Tag, Herr Braun! Willkommen!',
            'Wie kann ich Ihnen helfen? (How can I help you?)',
            'Wie ist Ihr Name, bitte?',
            'Wie schreibt man das?',
            'Einen Moment, bitte.',
          ],
        },
      },
      { phrase: { text: 'Willkommen! Wie kann ich Ihnen helfen?', say: 'vil-KOM-men! VEE kahn ihh EE-nen HEL-fen?', means: 'Welcome! How can I help you?' } },
      { phrase: { text: 'Wie ist Ihr Name, bitte?', say: 'VEE ist EER NAH-muh, BIT-tuh?', means: 'What is your name, please?' } },
      { phrase: { text: 'Hier ist Ihr Schlüssel, Herr Braun.', say: 'HEER ist EER SHLEW-sel, hehr BROWN', means: 'Here is your key, Mr. Braun.' } },
      { say: 'Say Willkommen with a smile. It is a warm word, and a guest hears your tone before he understands your words.' },
      { say: 'Learn Wie kann ich Ihnen helfen as one chunk. Kann is a new verb, studied in GERM 103. For today it is just a very useful sentence.' },
      {
        say: 'The desk has its own tools: a sign-in sheet or a booking screen, a name badge, a notepad. Names are where mistakes happen, so slow down on them.',
        board: {
          title: 'Names on paper',
          lines: [
            'Write the name exactly as it is spelled',
            'ä, ö, ü, ß stay as they are: Müller, Weiß',
            'Not sure? Ask: Wie schreibt man das, bitte?',
            'Read it back: Braun, B-R-A-U-N?',
            'Never guess a spelling to save time',
          ],
        },
      },
      { say: 'Why so careful? A misspelled name on a booking can mean a lost room or a wrong badge. Guests notice, and they remember.' },
      { say: 'Some guests will be glad of your German. Be honest about your level. A short, true sentence is better than a long, shaky one that promises too much.' },
      { phrase: { text: 'Ich spreche ein bisschen Deutsch.', say: 'ihh SHPREH-hhuh ine BIS-hhen DOYTCH', means: 'I speak a little German.' } },
      { speak: { text: 'Sprechen Sie Englisch?', say: 'SHPREH-hhen zee ENG-lish', means: 'Do you speak English?' } },
      { say: 'Notice the order: first your little German, then the offer of English. You show effort, and you keep the guest comfortable.' },
      {
        check: {
          ask: 'A guest asks “Sprechen Sie Deutsch?” You know a little. Which answer is honest and polite?',
          replies: ['Ja, fließend!', 'Ein bisschen. Sprechen Sie Englisch?', 'Nein. Tschüss!'],
          right: 1,
          why: 'Ein bisschen is “a little,” and you offer a way to go on in English. Fließend means fluent, which would not be true.',
        },
      },
      { say: 'A word on professional standards. A front desk keeps guest information private. Never say a guest’s name or room aloud where others can hear.' },
      {
        check: {
          ask: 'A walk-in asks you in the lobby: “Is Herr Braun staying here? What is his room?” What do you do?',
          replies: ['Tell her the room so she can find him', 'Read the guest list aloud', 'Say you cannot share guest information, and offer to take a message'],
          right: 2,
          why: 'Guest privacy comes first. You can take a message for him, but you do not confirm who is staying or give a room number.',
        },
      },
      {
        say: 'Last, the handoff. When your shift ends, a colleague takes over and cannot read your mind. A good note says who, what language, what you promised.',
        board: {
          title: 'A handoff note (in English)',
          lines: [
            'Guest: Herr Braun (B-R-A-U-N), from Stuttgart',
            'Language: German first, some English',
            'Promised: a key and a call to his room at 6 p.m.',
            'Note: speak slowly, use Sie and Herr Braun',
          ],
        },
      },
      { say: 'Now you try it at the window. Say each line aloud before you choose, so your mouth knows the words.' },
      {
        lab: {
          title: 'The guest arrives at the window',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen will play Herr Braun, arriving at three. Take care of him as you would at the desk.',
          steps: [
            {
              do: 'He walks up at 3 p.m.',
              ask: 'How do you welcome him?',
              replies: ['Gute Nacht, Herr Braun!', 'Guten Tag, Herr Braun! Willkommen!', 'Hallo Braun, wie geht’s dir?'],
              right: 1,
              why: 'Afternoon is Guten Tag, and a guest gets Sie and Herr with his last name. Gute Nacht is a goodnight, and dir is for friends.',
            },
            {
              do: 'He says “Braun,” but you miss the first letters',
              ask: 'What do you say?',
              replies: ['Wie schreibt man das, bitte?', 'Wie heißt du?', 'Gute Nacht!'],
              right: 0,
              why: 'Wie schreibt man das, bitte? is the polite way to ask for a spelling. Never guess a name.',
            },
            {
              do: 'You need a minute to find his booking',
              ask: 'What do you say?',
              replies: ['Auf Wiedersehen!', 'Einen Moment, bitte.', 'Gute Nacht.'],
              right: 1,
              why: 'Einen Moment, bitte means “one moment, please.” It is what staff say all over the German-speaking world.',
            },
            { do: 'Give him his key', see: 'You say “Hier ist Ihr Schlüssel, Herr Braun. Bitte schön!” He answers: “Vielen Dank!” You nod: “Gern geschehen!” (You are welcome.)' },
          ],
          record: 'Write the three German sentences you would say to a guest at your own workplace or school.',
          after: 'Sehr gut. You were polite, you checked the name and you kept it formal. That is what a visitor remembers.',
        },
      },
      { speak: { text: 'Einen Moment, bitte.', say: 'INE-en moh-MENT, BIT-tuh', means: 'One moment, please.' } },
      { speak: { text: 'Willkommen! Wie kann ich Ihnen helfen?', say: 'vil-KOM-men! VEE kahn ihh EE-nen HEL-fen?', means: 'Welcome! How can I help you?' } },
      { translate: { ask: 'Write in German: Welcome!', accept: ['Willkommen!', 'Herzlich willkommen!'], hint: 'One word that starts with W.' } },
      { translate: { ask: 'Write in German, formal: What is your name, please?', accept: ['Wie ist Ihr Name, bitte?', 'Wie heißen Sie, bitte?'], hint: 'Wie ist … Name, bitte? Which word is for Sie?' } },
      {
        listen: {
          text: 'Guten Tag, mein Name ist Braun. Ich komme aus Stuttgart.',
          ask: 'Where does the guest come from?',
          replies: ['Berlin', 'Switzerland', 'Stuttgart'],
          right: 2,
          why: 'Ich komme aus Stuttgart: he comes from Stuttgart. Mein Name ist Braun gives the name you must write down.',
        },
      },
      {
        note: {
          prompt: 'Write a short handoff note in English for a colleague taking over a German-speaking guest of your own.',
          example: 'Frau Keller (K-E-L-L-E-R), German, some English, wants a quiet room, call at 6.',
        },
      },
      { pause: 'Fragen? Any questions about the front desk, the opening or the handoff note? Ask me.' },
    ],
    recap: [
      'A guest gets Sie, Herr or Frau and the last name: Guten Tag, Herr Braun! Willkommen! Wie kann ich Ihnen helfen?',
      'Get names right: Wie schreibt man das, bitte? Read it back. Einen Moment, bitte buys you time.',
      'Be honest: Ich spreche ein bisschen Deutsch. Keep guest details private, and hand over with a clear note.',
    ],
    words: [
      { term: 'willkommen', means: 'welcome', say: 'vil-KOM-men' },
      { term: 'der Gast', means: 'the guest', say: 'dair GAHST' },
      { term: 'der Name', means: 'the name', say: 'dair NAH-muh' },
      { term: 'das Zimmer', means: 'the room', say: 'dahs TSIM-muh' },
      { term: 'helfen', means: 'to help', say: 'HEL-fen' },
      { term: 'Einen Moment, bitte.', means: 'one moment, please', say: 'INE-en moh-MENT, BIT-tuh' },
      { term: 'ein bisschen', means: 'a little', say: 'ine BIS-hhen' },
      { term: 'sprechen', means: 'to speak', say: 'SHPREH-hhen' },
      { term: 'Englisch', means: 'English', say: 'ENG-lish' },
      { term: 'der Schlüssel', means: 'the key', say: 'dair SHLEW-sel' },
      { term: 'die Nachricht', means: 'the message', say: 'dee NAHKH-rihht' },
      { term: 'Gern geschehen', means: 'you are welcome', say: 'GAIRN guh-SHAY-en' },
    ],
    homework: {
      deed: 'Make a front-desk German card and practice it with a handoff note',
      how: '1. On a card or in a file, write six lines in German for greeting a guest: welcome, how can I help, name please, spell it, one moment, and a polite goodbye. 2. Ask a friend or family member to play a guest with a made-up German name, and run the whole scene aloud once. 3. Write a short English handoff note for a colleague: the name spelled, the language and what you promised. 4. Keep the card and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'germ101-10',
    title: 'Your first email: Sehr geehrte Frau, Hallo Anna',
    minutes: 13,
    goals: [
      'Choose the right opening and closing for a formal, friendly or casual email',
      'Frame an English message with a correct German greeting and sign-off',
      'Check names, titles and capital letters before you press send',
    ],
    steps: [
      {
        say: 'Guten Tag! At first you will not write whole emails in German. You write the frame: a correct greeting and a correct goodbye. It already impresses.',
        board: {
          title: 'GERM 101 · Lesson 10: Your first email',
          lines: [
            'The case: a first message to a visitor',
            'Opening, closing and subject line',
            'Titles, capitals and names',
            'Check before you send',
          ],
        },
      },
      { say: 'The case. Frau Dr. Keller, from a firm in Munich, will visit your office next month. Your manager asks you to send her the first message.' },
      { say: 'The details are in English. You write the German frame: the opening, the thanks and the closing. Many professionals work exactly like this.' },
      {
        say: 'A formal German email has a clear shape. Know the parts and you can write one in a minute.',
        board: {
          title: 'The shape of a formal email',
          lines: [
            'Betreff: Ihr Besuch (the subject line)',
            'Sehr geehrte Frau Dr. Keller,',
            '(your message, short)',
            'Vielen Dank!',
            'Mit freundlichen Grüßen / Alex Lee',
          ],
        },
      },
      {
        say: 'The opening depends on who reads it. Women get geehrte, with an e. Men get geehrter, with an r. A doctor’s title goes after Herr or Frau.',
        board: {
          title: 'Choosing the opening',
          lines: [
            'Sehr geehrte Frau Keller, / Sehr geehrte Frau Dr. Keller,',
            'Sehr geehrter Herr Braun,',
            'Sehr geehrte Damen und Herren, (unknown reader)',
            'Guten Tag, Frau Keller, (a little warmer)',
            'Hallo Anna, / Liebe Anna, (a friend)',
          ],
        },
      },
      { phrase: { text: 'Sehr geehrte Frau Keller,', say: 'zair guh-AIR-tuh frow KEL-uh', means: 'Dear Mrs. Keller,' } },
      { phrase: { text: 'Sehr geehrter Herr Braun,', say: 'zair guh-AIR-tuh hehr BROWN', means: 'Dear Mr. Braun,' } },
      { say: 'And when you do not know the person or the sex, use Sehr geehrte Damen und Herren. It is the standard opening to a company, and it is always safe.' },
      {
        say: 'The goodbye follows the same ladder. Mit freundlichen Grüßen is the formal one. Viele Grüße is friendly. With friends, Liebe Grüße or Bis bald.',
        board: {
          title: 'Choosing the closing',
          lines: [
            'Mit freundlichen Grüßen: formal, safe',
            'Viele Grüße: friendly, common at work',
            'Liebe Grüße · Bis bald: friends',
            'Vielen Dank! sits above it',
            'Then your name, and your role',
          ],
        },
      },
      { phrase: { text: 'Mit freundlichen Grüßen', say: 'mit FROYNT-lih-hhen GREW-sen', means: 'Yours sincerely (with friendly greetings)' } },
      { phrase: { text: 'Viele Grüße. Bis bald!', say: 'FEE-luh GREW-suh. biss BAHLT!', means: 'Many greetings. See you soon!' } },
      { say: 'Notice Grüßen, with an umlaut and a ß. A formal closing with a spelling mistake in it is the error a German reader notices first.' },
      { say: 'Formal “you” words keep a capital: Sie, Ihnen, Ihr, Ihre. A lowercase sie is she or they. For du, lowercase du, dir and dein is standard today.' },
      { say: 'Traditionally the line after the comma starts in lowercase, unless it is a noun or Sie. Many emails now use a capital. Follow your company’s style.' },
      {
        check: {
          ask: 'You write to a company department and do not know who will read it. Which opening do you use?',
          replies: ['Hallo zusammen,', 'Sehr geehrter Herr,', 'Sehr geehrte Damen und Herren,'],
          right: 2,
          why: 'For an unknown reader the formal standard is Sehr geehrte Damen und Herren. Hallo is too casual, and Herr alone assumes a man.',
        },
      },
      {
        check: {
          ask: 'You are writing to Dr. Eva Keller. Which opening is right?',
          replies: ['Sehr geehrte Frau Dr. Keller,', 'Sehr geehrter Frau Keller,', 'Hallo Eva,'],
          right: 0,
          why: 'Frau takes geehrte, and a doctor’s title goes between Frau and the last name. Geehrter is for men, and Hallo Eva is for friends.',
        },
      },
      { say: 'Now the care. Check the name, title and sex of the reader in an earlier signature or on the company site. A wrong title is noticed at once.' },
      { say: 'A translator can help phrase a sentence, as Lesson 12 shows. But never send a text you cannot read, and attach only what your manager approved.' },
      { speak: { text: 'Vielen Dank!', say: 'FEE-len DAHNK!', means: 'Thank you very much!' } },
      { speak: { text: 'Mit freundlichen Grüßen, Alex Lee', say: 'mit FROYNT-lih-hhen GREW-sen, AH-leks LEE', means: 'Yours sincerely, Alex Lee' } },
      { speak: { text: 'Sehr geehrte Damen und Herren,', say: 'zair guh-AIR-tuh DAH-men oont HEH-ren', means: 'Dear Sir or Madam,' } },
      { translate: { ask: 'Write in German: Thank you very much!', accept: ['Vielen Dank!', 'Vielen Dank', 'Danke schön', 'Danke sehr'], hint: 'Not plain danke: a longer way, with vielen.' } },
      { translate: { ask: 'Write the formal opening for a letter to Mr. Braun.', accept: ['Sehr geehrter Herr Braun,', 'Sehr geehrter Herr Braun'], hint: 'Sehr … Herr Braun. Which ending is for a man?' } },
      {
        listen: {
          text: 'Sehr geehrte Frau Becker, vielen Dank!',
          ask: 'What kind of message begins like this?',
          replies: ['A formal email to Mrs. Becker', 'A quick text to a close friend', 'A goodbye on the phone'],
          right: 0,
          why: 'Sehr geehrte Frau Becker is a formal opening, and vielen Dank is a polite thanks. You would not write it to a friend.',
        },
      },
      {
        code: {
          title: 'Write the frame of a formal email',
          kind: 'write',
          prompt: 'Write a short formal email to Frau Becker: her opening, one sentence that gives your name and says you are an intern (Praktikant), a thank-you, a closing and your name.',
          starter: '',
          tests: [
            { name: 'Opens with Sehr geehrte Frau Becker', uses: 'Sehr geehrte Frau Becker' },
            { name: 'Gives your name with Mein Name ist or Ich bin', uses: 'Mein Name ist|Ich bin|mein Name ist' },
            { name: 'Says Vielen Dank', uses: 'Vielen Dank' },
            { name: 'Closes with Mit freundlichen Grüßen', uses: 'Mit freundlichen Grüßen' },
            { name: 'Stays formal: no du, dir or dein', lacks: '\\b(du|dir|dein|deine)\\b', flags: 'i' },
            { name: 'Between 20 and 70 words', words: [20, 70] },
          ],
          hints: [
            'Start with Sehr geehrte Frau Becker, on its own line. Then one short sentence about yourself.',
            'Add Vielen Dank! Then Mit freundlichen Grüßen on its own line and your name under it.',
          ],
          solution: 'Sehr geehrte Frau Becker,\n\nmein Name ist Alex Lee. Ich bin Praktikant und ich lerne Deutsch.\n\nVielen Dank für Ihre Hilfe!\n\nMit freundlichen Grüßen\nAlex Lee',
          review: 'The professor checks the opening matches Frau, the closing is formal, Sie forms are capitalized and every verb ending is right.',
          after: 'Sehr gut. That is a real German email frame, ready for your own message.',
        },
      },
      {
        note: {
          prompt: 'Write the three parts of the German frame you would use for a formal email: opening, thanks and closing.',
          example: 'Sehr geehrte Frau Keller, / Vielen Dank! / Mit freundlichen Grüßen, Alex Lee',
        },
      },
      { pause: 'Fragen? Any questions about openings, closings or titles? Ask me.' },
    ],
    recap: [
      'Formal: Sehr geehrte Frau or Sehr geehrter Herr plus the last name, or Sehr geehrte Damen und Herren, then Mit freundlichen Grüßen.',
      'Friendly: Hallo Anna or Liebe Anna, and Viele Grüße or Bis bald. Formal “you” words keep a capital: Sie, Ihnen, Ihr.',
      'Check the name, the title and the sex of the reader before sending, and never send a text you cannot read.',
    ],
    words: [
      { term: 'Sehr geehrte Frau', means: 'Dear Mrs. or Ms.', say: 'zair guh-AIR-tuh FROW' },
      { term: 'Sehr geehrter Herr', means: 'Dear Mr.', say: 'zair guh-AIR-tuh HEHR' },
      { term: 'Damen und Herren', means: 'ladies and gentlemen', say: 'DAH-men oont HEH-ren' },
      { term: 'Mit freundlichen Grüßen', means: 'yours sincerely', say: 'mit FROYNT-lih-hhen GREW-sen' },
      { term: 'Viele Grüße', means: 'best wishes', say: 'FEE-luh GREW-suh' },
      { term: 'Liebe Anna', means: 'dear Anna', say: 'LEE-buh AH-nah' },
      { term: 'Vielen Dank', means: 'thank you very much', say: 'FEE-len DAHNK' },
      { term: 'die E-Mail', means: 'the email', say: 'dee EE-mayl' },
      { term: 'der Betreff', means: 'the subject line', say: 'dair buh-TREF' },
      { term: 'der Praktikant', means: 'the intern', say: 'dair prahk-tee-KAHNT' },
      { term: 'die Praktikantin', means: 'the intern (female)', say: 'dee prahk-tee-KAHN-tin' },
      { term: 'Bis bald', means: 'see you soon', say: 'biss BAHLT' },
    ],
    homework: {
      deed: 'Write three German email frames and send one to yourself',
      how: '1. Open an email draft or a document. 2. Write three frames: a formal one to a company contact, a friendly one to a colleague, and a casual one to a friend. Each has an opening, one thank-you line and a closing with your name. 3. Check capitals: Sie, Ihnen, Ihr, and every noun. 4. Send the formal one to your own address, and read it aloud. 5. Keep all three as templates.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'germ101-11',
    title: 'Taking a booking: names, numbers and “noch einmal, bitte”',
    minutes: 14,
    goals: [
      'Answer the phone formally and take a name, a phone number and a number of people',
      'Read details back and ask for a repeat without panic',
      'Keep a simple booking sheet and treat the caller’s data with care',
    ],
    steps: [
      {
        say: 'Guten Tag! The phone is the hardest place for a beginner: no face, no gestures, a fast voice. Professionals cope by slowing down and reading back.',
        board: {
          title: 'GERM 101 · Lesson 11: Taking a booking',
          lines: [
            'The case: a caller for a guided tour',
            'Answering and asking the details',
            'Reading back, and asking for a repeat',
            'The sheet, and the caller’s privacy',
          ],
        },
      },
      { say: 'The case. You work for a small city-tour company in the U.S. A caller from Hamburg wants to book a tour, and you must take her details.' },
      {
        say: 'In Germany people answer the phone with their own name. You can too. Then ask for the four things you need.',
        board: {
          title: 'On the phone',
          lines: [
            'Hier spricht Alex Lee. Guten Tag!',
            'Wie kann ich Ihnen helfen?',
            'Wie ist Ihr Name, bitte?',
            'Wie ist Ihre Telefonnummer?',
            'Wie viele Personen?',
          ],
        },
      },
      { phrase: { text: 'Hier spricht Alex Lee. Guten Tag!', say: 'HEER SHPRIHHT AH-leks LEE. GOO-ten TAHK!', means: 'Alex Lee speaking. Hello!' } },
      { phrase: { text: 'Wie ist Ihre Telefonnummer?', say: 'VEE ist EE-ruh tay-lay-FOHN-noo-muh?', means: 'What is your phone number?' } },
      { phrase: { text: 'Wie viele Personen?', say: 'VEE FEE-luh pair-ZOH-nen?', means: 'How many people?' } },
      { say: 'The new words are Personen, people, and viele, many. Ihre is the formal “your” in front of a feminine noun, like Telefonnummer. Learn it as a chunk.' },
      {
        say: 'Keep a booking sheet, in a spreadsheet such as Excel or Google Sheets, with one row per call. Four columns do the job.',
        board: {
          title: 'The booking sheet',
          lines: [
            'Name | Telefon | Personen | Notiz',
            'Braun | 0176 12 34 56 | 4 | quiet group',
            'Type the digits exactly: no spaces lost',
            'Format phone numbers as text, or the 0 disappears',
            'One row per booking, nothing on scrap paper',
          ],
        },
      },
      { say: 'That last tip is real. A spreadsheet treats a phone number as a number and drops its leading zero. Format the column as text and 0176 stays 0176.' },
      { say: 'Names are slippery. Meier, Meyer, Maier and Mayer are all real surnames, and all sound the same. So always ask for the spelling and read it back.' },
      { say: 'Practice the letter names from Lesson 3 for this: ee for I, ÜP-si-lon for Y, veh for W. On the phone you will hear them all the time.' },
      {
        say: 'Now the read-back. It is the single habit that most improves how you work on the phone. Say what you wrote and ask whether it is right.',
        board: {
          title: 'Reading back',
          lines: [
            'Ich wiederhole: Braun, B-R-A-U-N.',
            'Telefon: null eins sieben sechs, zwölf, vierunddreißig…',
            'Vier Personen. Ist das richtig?',
            'Noch einmal, bitte. (once more, please)',
            'Langsamer, bitte. (slower, please)',
          ],
        },
      },
      { phrase: { text: 'Ich wiederhole: vier Personen.', say: 'ihh VEE-duh-HOH-luh: FEER pair-ZOH-nen', means: 'I repeat: four people.' } },
      { speak: { text: 'Noch einmal, bitte.', say: 'NOKH INE-mahl, BIT-tuh', means: 'Once more, please.' } },
      { speak: { text: 'Ist das richtig?', say: 'ist DAHS RIHH-tihh?', means: 'Is that right?' } },
      {
        check: {
          ask: 'Why do you read the phone number back to the caller?',
          replies: ['It makes the call longer', 'To catch a mistake while she is still on the line', 'German law requires it'],
          right: 1,
          why: 'A read-back catches a wrong digit while the caller can still correct it. A callback later costs far more.',
        },
      },
      { say: 'End a call with thanks and the phone goodbye: Auf Wiederhören, “until we hear each other again.” On the phone it replaces Auf Wiedersehen.' },
      { speak: { text: 'Vielen Dank für Ihren Anruf. Auf Wiederhören!', say: 'FEE-len DAHNK fewr EE-ren AHN-roof. owf VEE-duh-HUH-ren', means: 'Thank you for your call. Goodbye!' } },
      {
        check: {
          ask: 'You end a phone call with a stranger. Which goodbye fits best?',
          replies: ['Tschüss!', 'Gute Nacht!', 'Auf Wiederhören!', 'Hallo!'],
          right: 2,
          why: 'Auf Wiederhören is the phone goodbye, polite and standard. Tschüss is casual, and Gute Nacht is for bedtime.',
        },
      },
      { say: 'A word on privacy. A name and number are personal data. Keep the sheet private, share it only with the team and do not keep it longer than you need.' },
      { say: 'In Europe a strict law, the GDPR, protects personal data, and your company’s policy applies. If you are unsure what to keep, ask your manager.' },
      {
        lab: {
          title: 'The call at the ticket window',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen will play the caller and give you her details. Write each one down.',
          steps: [
            {
              do: 'She says her name and spells it aloud',
              ask: 'She spells: emm, eh, ee, eh, err. How do you write the name?',
              replies: ['Meyer', 'Meier', 'Mayer'],
              right: 1,
              why: 'Emm, eh, ee, eh, err spells M-E-I-E-R. The letter y would be said ÜP-si-lon, and a would be ah.',
            },
            {
              do: 'She reads out her phone number in pairs',
              ask: 'She says: null eins sieben sechs, zwölf, vierunddreißig, sechsundfünfzig. What do you write?',
              replies: ['0176 12 34 56', '0176 21 43 65', '0716 12 34 56'],
              right: 0,
              why: 'Null eins sieben sechs is 0176, then zwölf is 12, vierunddreißig is 34 and sechsundfünfzig is 56.',
            },
            {
              do: 'You ask “Wie viele Personen?” and she answers “für vier”',
              ask: 'How many people?',
              replies: ['Fourteen', 'Forty', 'Four'],
              right: 2,
              why: 'Vier is 4. Vierzehn would be 14 and vierzig would be 40. Say it back to be sure.',
            },
            { do: 'Read it all back to her', see: 'You say: “Ich wiederhole: Meier, M-E-I-E-R. Vier Personen. Ist das richtig?” She answers: “Ja, genau. Vielen Dank!”' },
          ],
          record: 'Write the four things you took down, as they would appear in the booking sheet.',
          after: 'Genau! You took a complete booking in German and read it back. That is what a careful professional does.',
        },
      },
      { translate: { ask: 'Write in German: Once more, please.', accept: ['Noch einmal, bitte.', 'Noch einmal bitte'], hint: 'Noch … , bitte. Three little words.' } },
      { translate: { ask: 'Write in German: How many people?', accept: ['Wie viele Personen?', 'Wie viele Leute?'], hint: 'Wie … Personen? Which word means many?' } },
      {
        listen: {
          text: 'null eins sieben sechs, zwölf, vierunddreißig.',
          ask: 'Which number did you hear?',
          replies: ['0176 12 34', '0176 21 43', '0716 12 34'],
          right: 0,
          why: 'Zwölf is 12 and vierunddreißig is 34. Reading in pairs keeps the digits in the right order.',
        },
      },
      {
        explain: {
          ask: 'Explain how you take a booking on the phone without mistakes. Name two habits.',
          look: ['spell', 'repeat', 'read back', 'sheet'],
          model: 'I ask for the spelling of the name and I read back the name, the phone number and the number of people. If I miss something I say noch einmal, bitte. Then I type it in the sheet right away.',
        },
      },
      { pause: 'Fragen? Any questions about the phone, the read-back or the sheet? Ask me.' },
    ],
    recap: [
      'Answer with your name: Hier spricht Alex Lee. Ask: Name, Telefonnummer, wie viele Personen. End with Auf Wiederhören.',
      'Spell the name, then read it all back: Ich wiederhole … Ist das richtig? Ask for a repeat: Noch einmal, bitte. Langsamer, bitte.',
      'Keep one row per booking in a sheet, format phone numbers as text, and treat names and numbers as private data.',
    ],
    words: [
      { term: 'der Anruf', means: 'the phone call', say: 'dair AHN-roof' },
      { term: 'die Buchung', means: 'the booking', say: 'dee BOO-khoong' },
      { term: 'die Person, die Personen', means: 'the person, the people', say: 'dee pair-ZOHN, dee pair-ZOH-nen' },
      { term: 'viele', means: 'many', say: 'FEE-luh' },
      { term: 'wiederholen', means: 'to repeat', say: 'VEE-duh-HOH-len' },
      { term: 'Noch einmal, bitte.', means: 'once more, please', say: 'NOKH INE-mahl, BIT-tuh' },
      { term: 'Langsamer, bitte.', means: 'slower, please', say: 'LAHNG-zah-muh, BIT-tuh' },
      { term: 'richtig', means: 'right, correct', say: 'RIHH-tihh' },
      { term: 'Auf Wiederhören', means: 'goodbye (on the phone)', say: 'owf VEE-duh-HUH-ren' },
      { term: 'die Tabelle', means: 'the table, the spreadsheet', say: 'dee tah-BEL-luh' },
    ],
    homework: {
      deed: 'Build a booking sheet and practice three German phone calls',
      how: '1. In a spreadsheet, make four columns: Name, Telefon, Personen, Notiz. Format the Telefon column as text. 2. Ask a friend or family member to be the caller three times, with made-up German names, numbers and group sizes. If nobody is free, record yourself reading three made-up calls and listen back as the clerk. 3. For each call, ask the four questions, read everything back and fill in a row. 4. Keep the sheet and a screenshot of it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'germ101-12',
    title: 'Dictionaries and translators: use them, check them',
    minutes: 14,
    goals: [
      'Read a dictionary entry: gender, plural and which meaning fits',
      'Know where machine translation goes wrong and how to test it',
      'Report what you understood, and what you did not, in a short note',
    ],
    steps: [
      {
        say: 'Guten Tag! You will never know every word, and neither do professionals. What matters is how you look things up and how honest you are about it.',
        board: {
          title: 'GERM 101 · Lesson 12: Dictionaries and translators',
          lines: [
            'The case: a label you cannot fully read',
            'Reading a dictionary entry',
            'Where translators go wrong',
            'The three-part note',
          ],
        },
      },
      { say: 'The case. A cleaner arrives from a German supplier. Its label says “Achtung! Nicht trinken.” and one line you cannot read. What does it say?' },
      {
        say: 'You have three kinds of help. A dictionary is exact about single words. A translator is fast for the gist. A German speaker is the best check.',
        board: {
          title: 'Your tools',
          lines: [
            'Dictionary: LEO, dict.cc, Wiktionary',
            'Machine translation: DeepL, Google Translate',
            'A German speaker or a professional translator',
            'Use the dictionary for words, the translator for gist',
            'Use a person for anything that matters',
          ],
        },
      },
      {
        say: 'Learn to read an entry. It gives gender, plural and often several meanings. Look at Bank: two different words with the same spelling.',
        board: {
          title: 'Reading an entry: Bank',
          lines: [
            'Bank f (pl. Bänke): bench',
            'Bank f (pl. Banken): bank, where money is kept',
            'm = der · f = die · n = das · pl. = plural',
            'Read the sample sentences to choose the meaning',
            'Learn the noun with its article and plural',
          ],
        },
      },
      { say: 'Always learn a noun with its article and its plural. The plural of a German word is not always a simple -s. Bänke and Banken show that.' },
      { say: 'And never take the first meaning blindly. Context picks the meaning. A sample sentence near the entry usually settles it in seconds.' },
      {
        say: 'A translator is a powerful tool and a sharp one. Know where it cuts you.',
        board: {
          title: 'Where machines go wrong',
          lines: [
            'du or Sie: it guesses the register',
            'Names, titles, and short fragments with no context',
            'Idioms and jokes: word for word, nonsense',
            'Numbers and dates: the German habits are different',
            'Gender of people: he, she, or neither',
          ],
        },
      },
      {
        say: 'Numbers and dates need their own warning. Germany writes the day first, and a dot and a comma swap roles in numbers. Invoices go wrong this way.',
        board: {
          title: 'German numbers and dates',
          lines: [
            '03.04. = 3 April (day first, then month)',
            '1.250,50 = 1,250.50 (dot for thousands)',
            '2,5 = 2.5 (comma for the decimal)',
            '14:30 Uhr = 2:30 p.m. (24-hour clock)',
            'In an email, write the month out: 3. April',
          ],
        },
      },
      { say: 'A translator gives you the gist. It does not give you a guarantee. So treat its output as a guess to check, never as a fact.' },
      { say: 'Privacy matters too. Do not paste confidential text into a free web translator: a contract, a medical note, personal data. Check the rules at work.' },
      { say: 'For safety, law, medicine or a contract, do not guess at all. Ask for the English safety data sheet, a German speaker or a professional translator.' },
      {
        check: {
          ask: 'A German invoice says the payment is due on “03.04.” Which date is it?',
          replies: ['March 4', 'April 3', 'April 30'],
          right: 1,
          why: 'Germany writes the day first: 3 April. Reading it as month first, as in the U.S., gives March 4 and a late payment.',
        },
      },
      {
        check: {
          ask: 'The dictionary lists Bank f twice, with the plurals Bänke and Banken. What does it tell you?',
          replies: ['It is a printing error', 'There are two words, so read the sample sentences to pick one', 'Both plurals mean bank'],
          right: 1,
          why: 'One spelling, two words: a bench (Bänke) and a bank for money (Banken). The example sentences show which one fits.',
        },
      },
      {
        say: 'Now back to the label. You are sure of two words, Achtung and nicht trinken. You are not sure of the last line. A good report says exactly that.',
        board: {
          title: 'The three-part note',
          lines: [
            'Sure: Achtung = careful; nicht trinken = do not drink',
            'What I am not sure of: the last line',
            'Suggest: ask a German speaker, or find the English data sheet',
          ],
        },
      },
      { phrase: { text: 'Was bedeutet das?', say: 'VAHS buh-DOY-tet DAHS?', means: 'What does that mean?' } },
      { phrase: { text: 'Wie sagt man das auf Deutsch?', say: 'VEE ZAHKT mahn DAHS owf DOYTCH?', means: 'How do you say that in German?' } },
      { phrase: { text: 'Was heißt „Gift“ auf Englisch?', say: 'VAHS HICEST GIFT owf ENG-lish?', means: 'What is “Gift” in English?' } },
      { phrase: { text: 'Ich verstehe das nicht.', say: 'ihh fer-SHTAY-uh DAHS NIHHT', means: 'I do not understand that.' } },
      { speak: { text: 'Achtung! Nicht trinken!', say: 'AHKH-toong! NIHHT TRIN-ken!', means: 'Careful! Do not drink!' } },
      { speak: { text: 'Ich bin nicht sicher.', say: 'ihh bin NIHHT ZIH-hhuh', means: 'I am not sure.' } },
      { speak: { text: 'Was bedeutet das?', say: 'VAHS buh-DOY-tet DAHS?', means: 'What does that mean?' } },
      { translate: { ask: 'Write in German: What does that mean?', accept: ['Was bedeutet das?', 'Was heißt das?'], hint: 'Was … das? A verb that means “to mean.”' } },
      { translate: { ask: 'Write in German: I am not sure.', accept: ['Ich bin nicht sicher.', 'Ich bin mir nicht sicher.'], hint: 'Ich bin … sicher. Where does nicht go?' } },
      {
        listen: {
          text: 'Achtung! Nicht trinken!',
          ask: 'What does the label say?',
          replies: ['Careful! Do not drink!', 'Attention! Drink now!', 'Warm! Do not touch!'],
          right: 0,
          why: 'Achtung is attention or careful, and nicht trinken is do not drink. You know both words from lessons and labels.',
        },
      },
      {
        code: {
          title: 'Report on the label to your manager',
          kind: 'write',
          prompt: 'Write a short note to your manager about the label “Achtung! Nicht trinken.” plus a line you cannot read. Say what you understood, what you are not sure of, and what you suggest.',
          starter: 'I understood:\n\nI am not sure about:\n\nI suggest:',
          tests: [
            { name: 'Says what you understood: Achtung means warning or attention', uses: 'attention|warning|careful', flags: 'i' },
            { name: 'Says do not drink', uses: 'drink', flags: 'i' },
            { name: 'Says what you are not sure of', uses: 'not sure|unsure', flags: 'i' },
            { name: 'Suggests a next step: ask, speaker, translator or data sheet', uses: 'ask|speaker|translator|data sheet|professional|check with', flags: 'i' },
            { name: 'Between 25 and 100 words', words: [25, 100] },
          ],
          hints: [
            'Start with what you are sure of: Achtung and nicht trinken, in English.',
            'Then name the line you cannot read, and suggest that someone who speaks German checks it before anyone uses the product.',
          ],
          solution: 'I understood the top of the label: Achtung means attention or warning, and Nicht trinken means do not drink. I am not sure about the last line because I could not read it. I would not guess about safety words. I suggest that we ask a German speaker or find the English safety data sheet.',
          review: 'The professor looks for honesty about what is not known and a safe next step, not for a guess at the unreadable line.',
          after: 'That is the note a manager wants: clear about what you know and what you do not, and cautious about safety.',
        },
      },
      {
        explain: {
          ask: 'Explain when you would trust a translator and when you would ask a person instead.',
          look: ['gist', 'safety', 'contract', 'person'],
          model: 'I use a translator for the gist of an ordinary text and check single words in a dictionary. For safety, medicine, law or a contract I ask a German speaker or a professional translator, and I never paste private text into it.',
        },
      },
      { pause: 'Fragen? Any questions about dictionaries, translators or the note? Ask me.' },
    ],
    recap: [
      'A dictionary entry gives gender, plural and meanings: learn each noun with its article and plural, and pick the meaning from a sample sentence.',
      'A translator gives the gist, not a guarantee. Check du or Sie, names, idioms, and German dates and numbers: 03.04. is April 3.',
      'Report in three parts: what you are sure of, what you are not sure of, and what you suggest. For safety, law and contracts, ask a person.',
    ],
    words: [
      { term: 'das Wörterbuch', means: 'the dictionary', say: 'dahs VUR-tuh-bookh' },
      { term: 'übersetzen', means: 'to translate', say: 'ew-buh-ZET-sen' },
      { term: 'die Übersetzung', means: 'the translation', say: 'dee ew-buh-ZET-soong' },
      { term: 'bedeuten', means: 'to mean', say: 'buh-DOY-ten' },
      { term: 'sicher', means: 'sure, safe', say: 'ZIH-hhuh' },
      { term: 'falsch', means: 'wrong', say: 'FAHLSH' },
      { term: 'Achtung', means: 'attention, careful', say: 'AHKH-toong' },
      { term: 'das Beispiel', means: 'the example', say: 'dahs BY-shpeel' },
      { term: 'der Plural', means: 'the plural', say: 'dair PLOO-rahl' },
      { term: 'das Datum', means: 'the date', say: 'dahs DAH-toom' },
      { term: 'die Uhr', means: 'o’clock; the clock', say: 'dee OOR' },
    ],
    homework: {
      deed: 'Look up eight words and test a translator on three of your sentences',
      how: '1. Choose eight German nouns from this class. Look each one up on LEO or Wiktionary and write its article, plural and the meaning that fits. 2. Write three German sentences of your own, such as an introduction, a price and a question. 3. Put them through a translator, and compare with what you meant. 4. List every mistake or oddity it made, such as du or Sie, a date or a number. 5. Use only text with no private details. Keep your list.',
      link: 'https://dict.leo.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'germ101-13',
    title: 'Project 1 · Plan your German introduction',
    minutes: 13,
    goals: [
      'Choose a real listener and decide between du and Sie for the whole project',
      'Plan eight things to say in about sixty seconds, using only what you know',
      'Set a definition of done and put four work sessions on your calendar',
    ],
    steps: [
      {
        say: 'Guten Tag! This is the start of your project: a one-minute recording of you introducing yourself in German. You plan it today.',
        board: {
          title: 'GERM 101 · Lesson 13: Plan it',
          lines: [
            'The project: a 60-second German introduction',
            'Lesson 13: plan · Lesson 14: write and record',
            'Lesson 15: check and improve',
            'Lesson 16: finish and show',
          ],
        },
      },
      { say: 'Why this project? It uses the class: sounds, du or Sie, sein, the regular verbs and polite phrases. And at the end you keep it.' },
      { say: 'It is also useful. A short recorded introduction is just what a language partner or a host family is glad to receive.' },
      {
        say: 'Good projects begin with a clear finish line. Write down what done looks like before you write a word of German.',
        board: {
          title: 'What “done” looks like',
          lines: [
            'A recording of about 60 seconds, audio or video',
            'A script of eight to ten short sentences',
            'At least one real person who understood it',
            'You glance at the page, you do not read it',
            'Saved in a file you can show',
          ],
        },
      },
      { say: 'Next, the listener. Who will hear this? A language partner, a teacher, a pen pal, a host family, or you in a year. The listener decides du or Sie.' },
      {
        say: 'Pick one and stay with it all the way through. Mixing du and Sie in one introduction is the most common mistake we will look for in Lesson 15.',
        board: {
          title: 'Choose the listener',
          lines: [
            'A German teacher or a stranger: Sie',
            'A language partner or pen pal your age: du',
            'A host family: Sie, until they offer du',
            'Just for yourself: du, speaking to yourself',
            'Write your choice at the top of the page',
          ],
        },
      },
      { say: 'Now the content. You have only a few weeks of German, so use only what you know. A short, correct introduction beats a long, clumsy one.' },
      {
        say: 'Here are the pieces. Six small parts add up to about eight to ten sentences, which is about a minute at a beginner’s pace.',
        board: {
          title: 'The pieces',
          lines: [
            '1. Greeting and your name · 2. Your age',
            '3. Where you are from and where you live',
            '4. What you study, do or learn',
            '5. One thing you like to do (with gern)',
            '6. A question back, and goodbye',
          ],
        },
      },
      {
        say: 'Here is a model, so you can see the size of it. Mia talks to a friend, so she uses du. Yours will have your own life in it.',
        board: {
          title: 'Mia’s model (du)',
          lines: [
            'Hallo! Ich heiße Mia. Ich bin zwanzig Jahre alt.',
            'Ich komme aus Kanada, aber ich wohne in Berlin.',
            'Ich studiere Biologie. Ich lerne auch Deutsch.',
            'Ich spiele gern Fußball. Und du?',
            'Tschüss!',
          ],
        },
      },
      { phrase: { text: 'Hallo! Ich heiße Mia.', say: 'HAH-loh! ihh HICE-uh MEE-ah', means: 'Hello! My name is Mia.' } },
      { phrase: { text: 'Ich komme aus Kanada, aber ich wohne in Berlin.', say: 'ihh KOM-muh ows KAH-nah-dah, AH-buh ihh VOH-nuh in bair-LEEN', means: 'I am from Canada, but I live in Berlin.' } },
      { phrase: { text: 'Ich lerne auch Deutsch.', say: 'ihh LAIR-nuh OWKH DOYTCH', means: 'I am also learning German.' } },
      { phrase: { text: 'Und du? Tschüss!', say: 'oont DOO? CHEWSS!', means: 'And you? Bye!' } },
      { say: 'Decide now what stays out: your address, your phone number, and the name of your school or workplace. A first name is enough.' },
      { say: 'You need no special tools. A phone’s voice recorder or camera is plenty, plus a quiet room and your script on paper beside you.' },
      { say: 'Last, the schedule: four sittings of twenty to forty minutes. Put them in your calendar today. A plan without dates is a wish.' },
      {
        check: {
          ask: 'You will send your recording to a German teacher you have never met. Which form do you plan to use?',
          replies: ['Du, because it is friendlier', 'Sie, with Frau or Herr and the last name', 'Neither: skip greetings'],
          right: 1,
          why: 'A teacher you do not know gets Sie. Choose it now and keep it through the whole script.',
        },
      },
      {
        check: {
          ask: 'Which of these belongs in a recording you plan to share with someone you have just met?',
          replies: ['Your home address', 'Your phone number', 'Your first name and what you study', 'Your bank details'],
          right: 2,
          why: 'A first name and a subject are safe and friendly. Keep your address, phone number and money details out.',
        },
      },
      {
        check: {
          ask: 'About how long is an introduction that lasts a minute at a beginner’s pace?',
          replies: ['One or two sentences', 'Eight to ten short sentences', 'Thirty sentences'],
          right: 1,
          why: 'Beginners speak slowly and clearly. Eight to ten short sentences fill about a minute, and shorter is easier to get right.',
        },
      },
      { speak: { text: 'Ich lerne gern Deutsch.', say: 'ihh LAIR-nuh GAIRN DOYTCH', means: 'I like learning German.' } },
      { speak: { text: 'Ich studiere Biologie.', say: 'ihh shtoo-DEE-ruh bee-oh-loh-GEE', means: 'I study biology.' } },
      { speak: { text: 'Und Sie?', say: 'oont ZEE?', means: 'And you? (formal)' } },
      { translate: { ask: 'Write in German, to a teacher: And you?', accept: ['Und Sie?'], hint: 'A teacher gets the formal you, with a capital.' } },
      { translate: { ask: 'Write in German: I live in Berlin, but I come from Canada.', accept: ['Ich wohne in Berlin, aber ich komme aus Kanada.'], hint: 'Wohne … aber komme … Two clauses with a comma.' } },
      {
        listen: {
          text: 'Ich bin Mia. Ich komme aus Kanada, aber ich wohne in Berlin.',
          ask: 'Where does Mia live now?',
          replies: ['Canada', 'Berlin', 'Vienna'],
          right: 1,
          why: 'Aber ich wohne in Berlin: but I live in Berlin. Where she comes from and where she lives are two phrases.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In English, write your plan in a few lines: who will listen, whether you will use du or Sie, the pieces you will say, and when you will work on it.',
          starter: '',
          tests: [
            { name: 'Names the listener', uses: 'listener|audience|teacher|friend|partner|family|myself', flags: 'i' },
            { name: 'Chooses du or Sie', uses: '\\b(du|Sie)\\b' },
            { name: 'Lists what you will say: name, age, where from', uses: 'name', flags: 'i' },
            { name: 'Gives dates or days for the four sittings', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|tonight|\\d', flags: 'i' },
            { name: 'Between 40 and 150 words', words: [40, 150] },
          ],
          hints: [
            'Start with your listener and du or Sie. Then list what you will say: name, age, where from, what you do, one thing you like.',
            'End with your four work sessions, with days and times from your own calendar.',
          ],
          solution: 'My listener is my German pen pal, Lena, so I will use du. I will say my name, my age, where I come from and where I live, what I study, one thing I like to do, and a question back to her. My recording will be about one minute and I will keep it on my phone. I will work in four sittings: Sunday for the script, Wednesday for the first recording, Friday for checking, and next Sunday to finish.',
          review: 'The professor looks for a real listener, one clear choice of du or Sie, a list of what goes in, and dates that are really on a calendar.',
          after: 'Good. That is a plan you can follow. Put the four dates in your calendar now.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you choose the listener and du or Sie before you write anything.',
          look: ['listener', 'du', 'Sie', 'whole'],
          model: 'The listener decides whether I use du or Sie, and I must stay with one all the way through. If I choose first, every sentence of the script can follow the same choice.',
        },
      },
      { pause: 'Fragen? Any questions about the project, the listener or the plan? Ask me.' },
    ],
    recap: [
      'The project is a 60-second German introduction, planned, written, recorded, checked and shown over four sittings.',
      'Choose the listener first. Then choose du or Sie and keep it for the whole script.',
      'Say six things in eight to ten short sentences, keep private details out, and put four sittings in your calendar.',
    ],
    words: [
      { term: 'der Plan', means: 'the plan', say: 'dair PLAHN' },
      { term: 'das Ziel', means: 'the goal', say: 'dahs TSEEL' },
      { term: 'die Aufnahme', means: 'the recording', say: 'dee OWF-nah-muh' },
      { term: 'das Video', means: 'the video', say: 'dahs VEE-day-oh' },
      { term: 'die Stimme', means: 'the voice', say: 'dee SHTIM-muh' },
      { term: 'der Satz', means: 'the sentence', say: 'dair ZAHTS' },
      { term: 'der Text', means: 'the text, the script', say: 'dair TEKST' },
      { term: 'aber', means: 'but', say: 'AH-buh' },
      { term: 'gern', means: 'gladly; like to', say: 'GAIRN' },
      { term: 'Und du? Und Sie?', means: 'and you? (du, Sie)', say: 'oont DOO? oont ZEE?' },
    ],
    homework: {
      deed: 'Plan your German introduction: listener, du or Sie, pieces and four dates',
      how: '1. Choose your listener. If you can, pick a real person: a language partner, a pen pal or a teacher. 2. Write at the top whether you will use du or Sie. 3. List the six pieces you will say, with a few notes for each in English. 4. Write what “done” means for you. 5. Put four sittings of 20 to 40 minutes into your calendar. 6. Save the page. It is your plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'germ101-14',
    title: 'Project 2 · Write it, say it, record a first take',
    minutes: 14,
    goals: [
      'Write your script in short sentences and match every verb to its person',
      'Mark the sounds that trip you and practice them aloud by shadowing',
      'Record a first take and keep it as a draft',
    ],
    steps: [
      {
        say: 'Guten Tag! Today your plan becomes a script, and your script becomes your voice. The first take is only a draft, and that makes it easy to begin.',
        board: {
          title: 'GERM 101 · Lesson 14: Write it, say it',
          lines: [
            'Write the script from your plan',
            'Mark the sounds that trip you',
            'Practice aloud: shadowing',
            'Record a first take',
          ],
        },
      },
      {
        say: 'Writing first. Keep every sentence short, and use only words you really know. When you need a new word, look it up in a dictionary, not a translator.',
        board: {
          title: 'Writing the script',
          lines: [
            'One idea in each sentence, short',
            'Verbs: ich -e, du -st, er -t. Match every one',
            'Nouns get capitals. Check ß and umlauts',
            'Write numbers as words: zwanzig',
            'New word? Dictionary, with article',
          ],
        },
      },
      { say: 'Read it once silently. Then read it aloud. Anything that makes you stumble is either too long or too hard. Cut it, or make it simpler.' },
      {
        say: 'Now mark up the page, as an actor does. Write the sounds in pencil above the words that trip you. Your first lessons told you how.',
        board: {
          title: 'Mark the sounds',
          lines: [
            'ch: ich (hh) · Nacht (kh)',
            'ü, ö, ä: müde, schön, Mädchen',
            'z, w, s: Zeit (ts), Wasser (v), Sonne (z)',
            'Stress in capitals: stu-DEE-ren, BAIR-leen',
            'Underline the numbers: slow down there',
          ],
        },
      },
      { say: 'That is not cheating. Actors and singers mark their scripts with the sounds and the breath. Rehearsal is how a good take is made.' },
      { phrase: { text: 'Ich heiße Mia Berger.', say: 'ihh HICE-uh MEE-ah BAIR-guh', means: 'My name is Mia Berger.' } },
      { phrase: { text: 'Ich studiere Biologie.', say: 'ihh shtoo-DEE-ruh bee-oh-loh-GEE', means: 'I study biology.' } },
      { phrase: { text: 'Ich spiele gern Fußball.', say: 'ihh SHPEE-luh GAIRN FOOS-bahl', means: 'I like to play soccer.' } },
      { phrase: { text: 'Ich lerne gern Deutsch.', say: 'ihh LAIR-nuh GAIRN DOYTCH', means: 'I like learning German.' } },
      {
        say: 'Now practice with shadowing. Play a short German audio, a beginner dialogue, and repeat each sentence right after the speaker, copying the rhythm.',
        board: {
          title: 'Shadowing in four steps',
          lines: [
            'Listen to one short sentence',
            'Pause, and repeat it, copying the rhythm',
            'Compare: where did yours differ?',
            'Repeat until close, then the next one',
            'Five minutes a day is enough',
          ],
        },
      },
      { say: 'Choose audio at your level: a beginner dialogue with a transcript, at normal speed or a little slower. DW’s beginner course has many.' },
      { say: 'Shadowing trains your ear and your mouth together. It is also how you find out which of your own sentences you cannot yet say smoothly.' },
      { say: 'When you record, do not read the script word for word. Glance at it, then say each sentence to your listener. Slow and clear beats fast.' },
      { say: 'Two or three takes are enough today. Keep the best, and save the file with a name like mein-deutsch-v1.' },
      { say: 'A first take always has stumbles. Count them. We fix them in Lesson 15, so do not stop to fix them now.' },
      { say: 'At the table you can test a recorder. Try it there, then use the same habits at home.' },
      {
        lab: {
          title: 'Testing a recording',
          at: 0,
          intro: 'Come over to the demonstration table. There is a practice recorder here. Test it the way you will at home.',
          steps: [
            { do: 'Say a sentence at arm’s length', see: 'The playback is faint, the room echoes and the hiss of the recorder is louder than your voice.' },
            { do: 'Say it a hand’s width from your mouth', see: 'Much clearer. But a p, as in “Pause,” pops hard on the microphone.' },
            {
              do: 'Turn the microphone slightly to one side',
              ask: 'Why does that help?',
              replies: ['Your breath misses the microphone, so the p stops popping', 'It makes you louder', 'It hides your mistakes'],
              right: 0,
              why: 'Plosive sounds like p throw a puff of air. Speaking a little to the side keeps the puff off the microphone.',
            },
            {
              do: 'Play it back with your eyes closed',
              ask: 'What do you listen for first?',
              replies: ['Whether a stranger could understand every word', 'Whether you sound like a native', 'How fast you went'],
              right: 0,
              why: 'Clarity comes first. If a stranger understands every word, the recording works, and polish can follow.',
            },
          ],
          record: 'Write two things you will do differently when you record at home.',
          after: 'Gut. A quiet room, a hand’s width and a slight turn, and your first take will already sound better.',
        },
      },
      {
        check: {
          ask: 'Which line of a script has a verb mistake?',
          replies: ['Ich heiße Mia.', 'Ich bin zwanzig Jahre alt.', 'Ich wohnt in Berlin.', 'Ich komme aus Kanada.'],
          right: 2,
          why: 'Ich takes -e: ich wohne. The other three lines are correct, and wohnt belongs with er, sie, es or ihr.',
        },
      },
      {
        check: {
          ask: 'What is shadowing?',
          replies: ['Reading a script in the dark', 'Repeating a sentence right after a speaker, copying the rhythm', 'Recording yourself with a friend'],
          right: 1,
          why: 'Shadowing means repeating just after a speaker, copying rhythm and sound. It is a fast way to train your mouth.',
        },
      },
      {
        check: {
          ask: 'Your first take has three stumbles. What do you do?',
          replies: ['Delete everything and quit', 'Keep it as a draft, count the stumbles, and fix them in the next round', 'Post it as it is'],
          right: 1,
          why: 'A first take is a draft. Counting stumbles gives you a target for version two.',
        },
      },
      { speak: { text: 'Ich komme aus Kanada, aber ich wohne in Berlin.', say: 'ihh KOM-muh ows KAH-nah-dah, AH-buh ihh VOH-nuh in bair-LEEN', means: 'I am from Canada, but I live in Berlin.' } },
      { speak: { text: 'Ich spiele gern Fußball.', say: 'ihh SHPEE-luh GAIRN FOOS-bahl', means: 'I like to play soccer.' } },
      { speak: { text: 'Und du? Tschüss!', say: 'oont DOO? CHEWSS!', means: 'And you? Bye!' } },
      { translate: { ask: 'Write in German: I like to play soccer.', accept: ['Ich spiele gern Fußball.', 'Ich spiele gerne Fußball.'], hint: 'Ich spiele … Fußball. Which little word means “gladly”?' } },
      { translate: { ask: 'Write in German: I study biology.', accept: ['Ich studiere Biologie.'], hint: 'Studieren in its ich form, then the subject with a capital.' } },
      {
        listen: {
          text: 'Ich lerne Deutsch und ich spiele gern Fußball.',
          ask: 'Which activity does she say she likes to do (gern)?',
          replies: ['Learn German', 'Play soccer', 'Study biology'],
          right: 1,
          why: 'Gern stands right after spiele, so the thing she likes is playing soccer. She also learns German, but she does not say gern about it.',
        },
      },
      {
        note: {
          prompt: 'Write the first three sentences of your own script in German, and mark the sounds that trip you.',
          example: 'Hallo! Ich heiße Alex. Ich bin zwanzig Jahre alt.',
        },
      },
      { pause: 'Fragen? Any questions about writing, marking, shadowing or recording? Ask me.' },
    ],
    recap: [
      'Write short sentences with words you know, match each verb to its person, and look up new words in a dictionary.',
      'Mark the sounds that trip you, in pencil, and practice by shadowing a short German audio a few minutes a day.',
      'Record two or three takes in a quiet room, a hand’s width from your mouth, slightly to the side. Keep the best as a draft.',
    ],
    words: [
      { term: 'üben', means: 'to practice', say: 'EW-ben' },
      { term: 'langsam', means: 'slow', say: 'LAHNG-zahm' },
      { term: 'deutlich', means: 'clear', say: 'DOYT-lihh' },
      { term: 'laut', means: 'loud', say: 'LOWT' },
      { term: 'leise', means: 'quiet, soft', say: 'LY-zuh' },
      { term: 'die Aussprache', means: 'the pronunciation', say: 'dee OWS-shprah-khuh' },
      { term: 'nachsprechen', means: 'to repeat after someone', say: 'NAHKH-shpreh-hhen' },
      { term: 'die Pause', means: 'the pause, the break', say: 'dee POW-zuh' },
      { term: 'der Versuch', means: 'the try, the take', say: 'dair fer-ZOOKH' },
    ],
    homework: {
      deed: 'Write your script, mark the sounds and record a first take',
      how: '1. Write your script from your plan: eight to ten short sentences. 2. Check every verb ending against its person. 3. Look up each new word in a dictionary such as LEO, and write its article. 4. Mark the hard sounds in pencil. 5. Shadow a short German audio for five minutes. 6. Record two or three takes on your phone, in a quiet room. 7. Keep the best, and count its stumbles.',
      link: 'https://dict.leo.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'germ101-15',
    title: 'Project 3 · Check it and make it better',
    minutes: 13,
    goals: [
      'Check a script and a recording against a short list of what really goes wrong',
      'Ask for feedback safely and turn it into specific changes',
      'Record a second version that is clearer than the first',
    ],
    steps: [
      {
        say: 'Guten Tag! A first take exists to show you its problems. Today you find them, fix the important ones and record version two.',
        board: {
          title: 'GERM 101 · Lesson 15: Check it',
          lines: [
            'A checklist for your own work',
            'Five common beginner mistakes',
            'A second pair of ears',
            'Version two',
          ],
        },
      },
      { say: 'Professionals check their own work against a list before anyone else sees it. Pilots do it, nurses do it, and so will you.' },
      {
        say: 'Go through the list line by line. Tick what is right and mark what is wrong. Fix first whatever would stop a listener understanding you.',
        board: {
          title: 'Your checklist',
          lines: [
            'Sounds: ch, ü, z, w, s, sch',
            'Spelling: capitals on nouns, ß, umlauts',
            'Verbs: every ending matches its person',
            'Du or Sie: one choice all the way through',
            'Numbers and names: right, and clear',
          ],
        },
      },
      { say: 'Do the check on two different days if you can. A fresh ear catches what a tired one misses. Listen to your recording again the next morning.' },
      {
        say: 'Here are mistakes that beginners really make, with the fix. English habits creep in, and with practice you learn to hear them.',
        board: {
          title: 'Five real mistakes',
          lines: [
            'Ich bin zwanzig Jahre → … Jahre alt',
            'Ich komme von Kanada → Ich komme aus Kanada',
            'Ich wohnt in Berlin → Ich wohne in Berlin',
            'ich studiere biologie → Biologie, with a capital',
            'du and Sie in one text → choose one',
          ],
        },
      },
      { say: 'Why alt? In German you are twenty years old, so alt is part of the sentence. And why aus? From a country is always aus, never von.' },
      { say: 'Now a second pair of ears: a German speaker, a teacher or a language partner. Or a tool, like a dictionary, to point out problems.' },
      { say: 'A tool suggests, and you decide. Check what it says in a dictionary, paste no private details, and never accept a change you do not understand.' },
      {
        say: 'Ask for feedback in German. It is a small sign of respect, and it tells your helper what you need.',
        board: {
          title: 'Asking for help',
          lines: [
            'Ist das richtig? (Is that right?)',
            'Was ist falsch? (What is wrong?)',
            'Bitte korrigieren Sie meine Fehler.',
            'Wie sagt man das richtig?',
            'Vielen Dank für Ihre Hilfe!',
          ],
        },
      },
      { phrase: { text: 'Ist das richtig? Was ist falsch?', say: 'ist DAHS RIHH-tihh? VAHS ist FAHLSH?', means: 'Is that right? What is wrong?' } },
      { phrase: { text: 'Bitte korrigieren Sie meine Fehler.', say: 'BIT-tuh koh-ree-GEE-ren zee MY-nuh FAY-luh', means: 'Please correct my mistakes.' } },
      { phrase: { text: 'Wie sagt man das richtig?', say: 'VEE ZAHKT mahn DAHS RIHH-tihh?', means: 'How do you say that correctly?' } },
      { phrase: { text: 'Vielen Dank für Ihre Hilfe!', say: 'FEE-len DAHNK fewr EE-ruh HIL-fuh', means: 'Thank you very much for your help!' } },
      { say: 'Choose helpers with care. Share only your script or a short clip with people you trust, and never give out your address or phone number.' },
      { say: 'When the feedback comes, thank the person. Then fix what blocks understanding first, and polish second. One or two changes a round is plenty.' },
      { say: 'Then record version two, and compare it with version one. Count the stumbles again. Fewer is progress, and you can hear it.' },
      {
        check: {
          ask: 'Your script says “Ich komme von Kanada.” What is the best correction?',
          replies: ['Ich komme aus Kanada.', 'Ich kommen von Kanada.', 'Ich bin von Kanada kommen.'],
          right: 0,
          why: 'Coming from a country takes aus: Ich komme aus Kanada. Von is “from” in other uses, such as a letter from someone.',
        },
      },
      {
        check: {
          ask: 'A reviewer finds ten small things in your script. Which do you fix first?',
          replies: ['Whatever would stop a listener understanding you', 'Anything that is easy', 'The commas only', 'Nothing, a tool is always right'],
          right: 0,
          why: 'Fix first what blocks understanding, such as a wrong verb or a wrong word. Polish comes after.',
        },
      },
      {
        check: {
          ask: 'A writing tool wants to change a word you do not understand. What do you do?',
          replies: ['Accept it, because it is a tool', 'Look it up and decide, because a tool only suggests', 'Delete the whole script'],
          right: 1,
          why: 'You are the author. Look the change up, understand it, and then accept it or leave it.',
        },
      },
      {
        code: {
          title: 'Fix the draft',
          kind: 'write',
          prompt: 'This draft has five mistakes. Rewrite it correctly in German: the capital at the start, alt, aus, the verb ending and the noun’s capital.',
          starter: 'ich heiße Mia. Ich bin zwanzig Jahre. Ich komme von Kanada. Ich wohnt in Berlin. Ich studiere biologie.',
          tests: [
            { name: 'Starts with a capital: Ich heiße Mia', uses: 'Ich heiße Mia' },
            { name: 'Says Jahre alt', uses: 'Jahre alt' },
            { name: 'Says aus Kanada, not von Kanada', uses: 'aus Kanada' },
            { name: 'Has no von Kanada', lacks: 'von Kanada' },
            { name: 'Says wohne in Berlin and not ich wohnt', uses: 'Ich wohne in Berlin' },
            { name: 'Biologie with a capital', uses: 'Biologie' },
          ],
          hints: [
            'There are five fixes: a capital I at the start, alt after Jahre, aus instead of von, and wohne for ich.',
            'The fifth is Biologie with a capital B. Every German noun starts with one.',
          ],
          solution: 'Ich heiße Mia. Ich bin zwanzig Jahre alt. Ich komme aus Kanada. Ich wohne in Berlin. Ich studiere Biologie.',
          review: 'The professor checks that each fix is made and that the sentences stay short and correct.',
          after: 'Sehr gut. You found all the mistakes. Now find yours.',
        },
      },
      { speak: { text: 'Ich bin zwanzig Jahre alt.', say: 'ihh bin TSVAHN-tsihh YAH-ruh AHLT', means: 'I am twenty years old.' } },
      { speak: { text: 'Ich komme aus Kanada.', say: 'ihh KOM-muh ows KAH-nah-dah', means: 'I come from Canada.' } },
      { speak: { text: 'Ich wohne in Berlin.', say: 'ihh VOH-nuh in bair-LEEN', means: 'I live in Berlin.' } },
      { translate: { ask: 'Write in German: Please correct my mistakes.', accept: ['Bitte korrigieren Sie meine Fehler.', 'Korrigieren Sie bitte meine Fehler.'], hint: 'Bitte … Sie meine Fehler. Which verb means to correct?' } },
      { translate: { ask: 'Write in German: Is that right?', accept: ['Ist das richtig?', 'Ist das korrekt?'], hint: 'Ist das … ? A word for correct.' } },
      {
        listen: {
          text: 'Ich wohne, nicht ich wohnt.',
          ask: 'Which form does the speaker say is right?',
          replies: ['ich wohnt', 'ich wohne', 'ich wohnst'],
          right: 1,
          why: 'Ich takes -e, so the right form is ich wohne. Wohnt belongs with er, sie, es and ihr.',
        },
      },
      {
        explain: {
          ask: 'Explain how you check your own script before you show it to anyone.',
          look: ['checklist', 'verb', 'aloud', 'dictionary'],
          model: 'I go through my checklist: sounds, spelling, verb endings, du or Sie, numbers. I read it aloud, look up anything I am unsure of in a dictionary, and fix what would stop a listener understanding me first.',
        },
      },
      { pause: 'Fragen? Any questions about checking, feedback or version two? Ask me.' },
    ],
    recap: [
      'Check against a list: sounds, spelling, verb endings, du or Sie, numbers. Fix first whatever blocks understanding.',
      'Ask for feedback politely in German, share only with people you trust, and decide for yourself about any suggestion a tool makes.',
      'Record version two, compare it with version one, and count the stumbles again. Fewer means progress.',
    ],
    words: [
      { term: 'der Fehler', means: 'the mistake', say: 'dair FAY-luh' },
      { term: 'korrigieren', means: 'to correct', say: 'koh-ree-GEE-ren' },
      { term: 'verbessern', means: 'to improve', say: 'fer-BES-sern' },
      { term: 'richtig', means: 'right, correct', say: 'RIHH-tihh' },
      { term: 'falsch', means: 'wrong', say: 'FAHLSH' },
      { term: 'die Hilfe', means: 'the help', say: 'dee HIL-fuh' },
      { term: 'das Feedback', means: 'the feedback', say: 'dahs FEED-bek' },
      { term: 'besser', means: 'better', say: 'BES-suh' },
    ],
    homework: {
      deed: 'Check your script, get one outside opinion and record version two',
      how: '1. Go through the checklist with your script and your recording, line by line. Mark each problem. 2. Fix the ones that would stop a listener understanding you. 3. Ask one person for feedback: a German speaker, a teacher or a language partner. If nobody is free, compare your recording with a dictionary’s audio, such as on LEO. Do not share private details. 4. Write down every change you made. 5. Record version two and count its stumbles. Keep both versions.',
      link: 'https://dict.leo.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'germ101-16',
    title: 'Project 4 · Finish it, show it, and what comes next',
    minutes: 14,
    goals: [
      'Finish and save your best take, and show it safely to a real person',
      'Name the project honestly on a résumé, in a portfolio and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you finish your project and show it. After this, it belongs to you, and so does what you say about it.',
        board: {
          title: 'GERM 101 · Lesson 16: Finish and show',
          lines: [
            'Finish: the final take',
            'Show: who sees it, and how',
            'Name it: résumé, portfolio, interview',
            'Next: where German goes from here',
          ],
        },
      },
      { say: 'You have a plan, a script and two versions. Today you pick the best, save it properly and show it to someone.' },
      {
        say: 'Finishing is a few small, plain steps. Do them, and your project will still be there next year.',
        board: {
          title: 'Finishing',
          lines: [
            'Pick the best take: clear, not perfect',
            'Name the file: mein-deutsch-final',
            'Save a copy, with the script beside it',
            'Write one line: what you would do next',
          ],
        },
      },
      { say: 'Perfect is not the goal. A beginner who is clear, polite and correct on the basics has done the job. That is what a first level of German means.' },
      { say: 'A standard scale rates languages. Its first level, A1, is introducing yourself with everyday phrases. You have begun that. Only an exam proves it.' },
      {
        say: 'Now showing it. Choose one real person. And protect yourself while you do.',
        board: {
          title: 'Showing it safely',
          lines: [
            'Send it to one person who agreed to see it',
            'Use a private link, not a public post',
            'Leave out address, phone, school or workplace',
            'Ask before anyone else appears in it',
            'You can always delete it later',
          ],
        },
      },
      { say: 'Ask for one useful thing: Was war gut? Was kann ich besser machen? What was good, and what can I do better? Then thank them.' },
      { phrase: { text: 'Guten Tag, ich heiße Alex. Ich lerne Deutsch.', say: 'GOO-ten TAHK, ihh HICE-uh AH-leks. ihh LAIR-nuh DOYTCH', means: 'Hello, my name is Alex. I am learning German.' } },
      { phrase: { text: 'Ich bin Anfänger.', say: 'ihh bin AHN-feng-uh', means: 'I am a beginner.' } },
      { phrase: { text: 'Mein Deutsch ist noch nicht gut.', say: 'mine DOYTCH ist NOKH NIHHT GOOT', means: 'My German is not good yet.' } },
      { phrase: { text: 'Vielen Dank und bis bald!', say: 'FEE-len DAHNK oont biss BAHLT!', means: 'Thank you very much, and see you soon!' } },
      { say: 'Now name it in three places: résumé, portfolio, interview. Be honest about your level in all three. “Fluent” as a beginner can end an interview.' },
      {
        say: 'On a résumé it is a short line, and the project is proof of the line. Be exact.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: German (beginner; working toward A1)',
            'Project: recorded a 60-second German introduction',
            'Skills: pronunciation, formal and informal address',
            'Never: “fluent,” “conversational,” unless it is true',
          ],
        },
      },
      { say: 'In a portfolio, give the project a page. The recording, the script, two lines on what you planned, what you fixed and what you learned, and the date.' },
      {
        say: 'In an interview you have thirty seconds. Tell it in four beats: why, what, how, result. Practice it aloud until it is smooth.',
        board: {
          title: 'Tell it in four beats',
          lines: [
            'Why: I wanted to learn German for …',
            'What: a one-minute recorded introduction',
            'How: planned, wrote, recorded, got feedback, improved',
            'Result: a clear beginner introduction and a better ear',
          ],
        },
      },
      { say: 'If the interviewer speaks German, say the sentence you know best: Guten Tag, ich heiße Alex. Ich lerne Deutsch. Short and true is enough.' },
      { say: 'What next? GERM 102 teaches haben, the accusative and daily life. Ten minutes of German a day keeps what you have alive.' },
      { say: 'A real goal is the Goethe-Zertifikat A1, an official beginner exam. Check the Goethe-Institut’s site for where and when.' },
      {
        check: {
          ask: 'Which résumé line shows your German honestly after this class?',
          replies: ['German: fluent', 'German: beginner, working toward A1', 'German: native level'],
          right: 1,
          why: 'Beginner and “working toward A1” are true: only an exam proves a level. Overstating a language is easy to catch and costs you trust.',
        },
      },
      {
        check: {
          ask: 'How do you share your recording safely?',
          replies: ['Post it publicly with your address in the caption', 'Send a private link to one person who agreed to see it', 'Put your phone number in the video so people can reply'],
          right: 1,
          why: 'Share with one person you chose, by a private link, and keep your address and phone number out of it.',
        },
      },
      {
        check: {
          ask: 'In the four-beat story of your project, which sentence is the Result?',
          replies: ['I wanted to learn German for work', 'I recorded a one-minute introduction', 'I made a clear beginner introduction and improved my pronunciation'],
          right: 2,
          why: 'The Result says what you achieved and learned. The wish is the Why, and the recording is the What.',
        },
      },
      {
        lab: {
          title: 'Showing it at the bakery counter',
          at: 1,
          intro: 'Come over to the bakery counter. Frau Meinert is a patient listener. Give her your introduction, live.',
          steps: [
            {
              do: 'Greet Frau Meinert and say your name',
              ask: 'Which opening is best?',
              replies: ['Hallo, Meinert! Ich bin Alex.', 'Guten Tag, Frau Meinert. Ich heiße Alex.', 'Gute Nacht. Alex.'],
              right: 1,
              why: 'She is an adult you do not know, so Guten Tag, Frau Meinert, with your name. Hallo is too casual, and Gute Nacht is a goodnight.',
            },
            { do: 'Say your introduction in three sentences', see: 'You say: “Ich bin zwanzig Jahre alt. Ich wohne in Chicago. Ich lerne Deutsch.” She smiles and nods: “Sehr gut!”' },
            {
              do: 'She asks you something you half catch',
              ask: 'What do you say?',
              replies: ['Wie bitte? Langsamer, bitte.', 'Auf Wiedersehen!', 'Gute Nacht.'],
              right: 0,
              why: 'Wie bitte? Langsamer, bitte. is the honest, polite way to ask her to repeat it slowly.',
            },
            {
              do: 'She says: “Schön, Sie kennenzulernen!”',
              ask: 'How do you answer?',
              replies: ['Gute Nacht!', 'Wie bitte?', 'Freut mich!'],
              right: 2,
              why: 'Freut mich! (Nice to meet you!) is the standard answer to Schön, Sie kennenzulernen.',
            },
          ],
          record: 'Write the one thing Frau Meinert’s reaction taught you about your introduction.',
          after: 'Wunderbar. You spoke German to a real listener and understood enough to answer. That is the whole point.',
        },
      },
      { speak: { text: 'Ich bin Anfänger.', say: 'ihh bin AHN-feng-uh', means: 'I am a beginner.' } },
      { speak: { text: 'Ich lerne gern Deutsch.', say: 'ihh LAIR-nuh GAIRN DOYTCH', means: 'I like learning German.' } },
      { speak: { text: 'Vielen Dank und bis bald!', say: 'FEE-len DAHNK oont biss BAHLT!', means: 'Thank you very much, and see you soon!' } },
      { translate: { ask: 'Write in German: I am a beginner.', accept: ['Ich bin Anfänger.', 'Ich bin Anfängerin.'], hint: 'Ich bin … A word for beginner that starts with A.' } },
      { translate: { ask: 'Write in German: My German is not good yet.', accept: ['Mein Deutsch ist noch nicht gut.'], hint: 'Mein Deutsch ist … nicht gut. What word means yet?' } },
      {
        listen: {
          text: 'Mein Deutsch ist noch nicht gut.',
          ask: 'What does the speaker say?',
          replies: ['My German is very good', 'I do not speak English', 'My German is not good yet'],
          right: 2,
          why: 'Noch nicht gut means not good yet. An honest sentence like this is exactly right at A1.',
        },
      },
      {
        code: {
          title: 'Write your portfolio caption',
          kind: 'write',
          prompt: 'In English, write three or four sentences for your portfolio: what the project is, what you did, and what level it shows.',
          starter: 'My project: ',
          tests: [
            { name: 'Says it is in German', uses: 'German' },
            { name: 'Says it was recorded', uses: 'record', flags: 'i' },
            { name: 'States the level honestly: beginner or A1', uses: 'beginner|A1', flags: 'i' },
            { name: 'Does not overclaim fluency', lacks: '(?<!not )(?<!not yet )\\b(fluent|native)\\b', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Start with what the project is: a recorded introduction in German of about a minute.',
            'Then say what you did, planned, wrote, recorded, got feedback, and end with your honest level: beginner, A1.',
          ],
          solution: 'I made a one-minute recorded introduction in German. I planned it, wrote the script, recorded three takes and got feedback from a German speaker. My level is beginner, working toward A1, and the recording shows I can say my name, where I live and what I study. Next I want to learn to talk about my day.',
          review: 'The professor looks for plain facts, an honest level and something concrete you did, not a claim of skill.',
          after: 'That is a caption an employer can trust. Honest and specific is better than impressive.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line and your thirty-second interview answer about the project.',
          example: 'German (beginner; working toward A1). I recorded a one-minute introduction, got feedback, and improved my pronunciation.',
        },
      },
      { pause: 'Fragen? Any questions about showing it, naming it or what to learn next? Ask me.' },
    ],
    recap: [
      'Finish by picking the clearest take, saving it with its script, and showing it to one real person by a private link.',
      'Name it honestly: beginner, working toward A1, which means introducing yourself with everyday phrases. Never claim fluent or conversational.',
      'Tell the project in four beats: why, what, how, result. Then keep going: ten minutes of German a day, and GERM 102 next.',
    ],
    words: [
      { term: 'der Anfänger', means: 'the beginner', say: 'dair AHN-feng-uh' },
      { term: 'die Anfängerin', means: 'the beginner (female)', say: 'dee AHN-feng-uh-rin' },
      { term: 'das Niveau', means: 'the level', say: 'dahs nee-VOH' },
      { term: 'der Lebenslauf', means: 'the résumé', say: 'dair LAY-bens-lowf' },
      { term: 'das Vorstellungsgespräch', means: 'the job interview', say: 'dahs FOR-shtel-oongs-guh-SHPRAYHH' },
      { term: 'die Prüfung', means: 'the exam', say: 'dee PREW-foong' },
      { term: 'das Ziel', means: 'the goal', say: 'dahs TSEEL' },
      { term: 'weiter', means: 'further, on', say: 'VY-tuh' },
      { term: 'noch nicht', means: 'not yet', say: 'NOKH NIHHT' },
      { term: 'Freut mich', means: 'nice to meet you', say: 'FROYT mihh' },
    ],
    homework: {
      deed: 'Finish and show your German introduction, and write your résumé line',
      how: '1. Pick your best take and save it with a clear name, with the script beside it. 2. Send it by private link to one real person who agreed to see it, and ask what was good and what to improve. 3. Write your résumé line and a one-paragraph portfolio caption. 4. Practice your thirty-second interview answer aloud, in four beats. 5. Write your next goal, such as GERM 102 and ten minutes of German a day. Keep it all in one folder.',
      link: 'https://www.goethe.de',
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
  {
    ask: 'Kranken + Haus make Krankenhaus (hospital). Haus is das. Which article does the compound take?',
    replies: ['die, from Kranken', 'der, from Bahn', 'das, from Haus', 'no article, because it is long'],
    right: 2,
    why: 'The last piece decides the article. Haus is das, so it is das Krankenhaus.',
  },
  {
    ask: 'A German writes “Mein Chef heißt Herr Braun.” Who is Herr Braun?',
    replies: ['My cook', 'My boss', 'My doctor', 'My neighbor'],
    right: 1,
    why: 'Chef is a false friend: it means boss. A cook is a Koch. When a word looks English, check it before you trust it.',
  },
  {
    ask: 'A woman your age says “Sollen wir uns duzen?” What is she doing?',
    replies: ['Offering du: you can answer “Ja, gern!” and use first names', 'Asking for your phone number', 'Saying goodbye', 'Asking you to repeat yourself'],
    right: 0,
    why: 'Sollen wir uns duzen? means “shall we use du?” Ja, gern! accepts, and from then on you stay on du.',
  },
  {
    ask: 'Complete the sentence for ihr (you, plural): “Tom und Anna, ihr ___ hier.” (arbeiten)',
    replies: ['arbeite', 'arbeitest', 'arbeitst', 'arbeitet'],
    right: 3,
    why: 'Ihr takes -t, and because the stem arbeit- ends in t, an extra e is added: ihr arbeitet.',
  },
  {
    ask: 'At the bakery you hear “Das macht dreizehn Euro dreißig.” How much is that?',
    replies: ['30.13 euros', '13.30 euros', '3.13 euros', '13.13 euros'],
    right: 1,
    why: 'Dreizehn is 13 and dreißig is 30, so 13,30 €. Say the amount back to be sure.',
  },
  {
    ask: 'You are writing to Herr Dr. Braun, a man you have never met. Which opening is right?',
    replies: ['Sehr geehrter Herr Dr. Braun,', 'Sehr geehrte Herr Dr. Braun,', 'Hallo Dr.,', 'Liebe Herr Braun,'],
    right: 0,
    why: 'A man takes geehrter, and the title goes between Herr and the last name. Hallo and Liebe are for people you know.',
  },
  {
    ask: 'In your booking sheet, the number 0176 12 34 56 shows up as 176123456. What happened?',
    replies: ['The caller gave the wrong number', 'The sheet is broken and the data is lost', 'It read the number as a number and dropped the 0: format the column as text', 'Phone numbers cannot be stored in sheets'],
    right: 2,
    why: 'A spreadsheet treats a number as a number and drops the leading zero. Formatting the column as text keeps the 0.',
  },
  {
    ask: 'A German invoice shows a due date of 05.06. Which date is it?',
    replies: ['May 6', 'June 50', 'May 5', 'June 5'],
    right: 3,
    why: 'German dates put the day first: 5 June. Read like a U.S. date it would be May 6 and the payment would be wrong.',
  },
  {
    ask: 'When you check your script, you see “Ich komme von Kanada.” What is the correction?',
    replies: ['Ich komme aus Kanada.', 'Ich kommen von Kanada.', 'Ich bin von Kanada kommen.', 'Ich komme in Kanada.'],
    right: 0,
    why: 'Coming from a country takes aus: Ich komme aus Kanada. The verb stays komme with ich.',
  },
  {
    ask: 'After this class, which résumé line shows your German honestly?',
    replies: ['German: fluent', 'German: beginner, working toward A1', 'German: native level', 'German: C2'],
    right: 1,
    why: 'Beginner and “working toward A1” are true: only an exam proves a level. Overstating a language is easy to catch and costs you trust.',
  },
];
