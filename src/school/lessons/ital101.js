// ITAL 101 — First Words. Professor Ginevra Tagliaferri, the Piazza Room, the
// Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The first Italian class: the spelling that tells you how to say a word (c and
// g, sc, gli, gn, double letters, stress), the greetings of the day and tu or
// Lei, introducing yourself with mi chiamo and essere, and the numbers 0–100.
// The stations: the demonstration table (0), the espresso bar with Beppe the
// barista (1), the market stall with Signora Ornella (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read:
// the stressed syllable in capitals; ah eh ee oh oo for the vowels; ch as in
// "chin", j as in "jam", k, ky, ny for gn and ly for gli; a doubled consonant
// is written doubled because it is held. Italian s between two vowels is
// usually a z sound in the north (casa = KAH-zah), and lesson 1 says that the
// south says s. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital101-1',
    title: 'C, g, gli, gn and double letters: say what you see',
    minutes: 13,
    goals: [
      'Read an Italian word aloud from its spelling',
      'Choose the hard or soft sound of c and g, and say gli, gn and sc',
      'Hold a double consonant, and put the stress where it belongs',
    ],
    steps: [
      {
        say: 'Buongiorno! I am Professor Tagliaferri. Welcome to the Piazza Room and to ITAL 101. Today you learn to read Italian out loud.',
        board: {
          title: 'ITAL 101 · Lesson 1: Say what you see',
          lines: [
            'The vowels: a, e, i, o, u',
            'C and g: hard or soft?',
            'Sc, gli, gn, h, qu',
            'Double letters, and where the stress falls',
          ],
        },
      },
      { say: 'Good news first. Italian is spelled almost exactly as it is said. Nearly every letter you see is a letter you pronounce.' },
      {
        say: 'The vowels are pure, short and clear. Each one has one sound, and you never slide into a second one, as English does in “no.”',
        board: {
          title: 'The vowels',
          lines: [
            'a = ah     casa (house)',
            'e = eh     bene (well)',
            'i = ee     vino (wine)',
            'o = oh     sole (sun)',
            'u = oo     luna (moon)',
          ],
        },
      },
      { say: 'Keep each vowel clean. Say “oh” and stop, with no “oo” tacked on the end. A singer holds a vowel for a whole bar, and it never wobbles.' },
      { phrase: { text: 'a, e, i, o, u', say: 'AH, EH, EE, OH, OO', means: 'the five vowels' } },
      { speak: { text: 'a, e, i, o, u', say: 'AH, EH, EE, OH, OO', means: 'the five vowels' } },
      {
        say: 'Now the letter c. Before a, o or u it is hard, like k. Before e or i it is soft, like “ch” in “chair.” Same for g: hard, or soft like j.',
        board: {
          title: 'C and g: hard or soft',
          lines: [
            'ca co cu = KAH KOH KOO     casa, cosa',
            'ce ci = CHEH CHEE          cena, ciao',
            'ga go gu = GAH GOH GOO     gatto, gola',
            'ge gi = JEH JEE            gelato, giorno',
            'Hard before e or i: add an h → che chi · ghe ghi',
          ],
        },
      },
      { say: 'That h is the trick. Chi is KEE, with a hard k, and ghi is GEE. The h is not said. It just keeps the c or g hard.' },
      { phrase: { text: 'ciao, cena, gelato', say: 'CHOW, CHEH-nah, jeh-LAH-toh', means: 'hi, dinner, ice cream' } },
      { phrase: { text: 'chiesa, spaghetti', say: 'KYEH-zah, spah-GEHT-tee', means: 'church, spaghetti' } },
      { say: 'Say gelato slowly, and you can feel the rule: ge is soft, so it is JEH. Now the opposite: gatto, cat, is GAHT-toh, with a hard g before an a.' },
      { speak: { text: 'ciao, cena, gelato', say: 'CHOW, CHEH-nah, jeh-LAH-toh', means: 'hi, dinner, ice cream' } },
      {
        check: {
          ask: 'How do you say “cinema” (movie theater)?',
          replies: ['KEE-neh-mah', 'CHEE-neh-mah', 'SEE-neh-mah'],
          right: 1,
          why: 'Before i, the c is soft: CHEE-neh-mah. There is no h to keep it hard, and it is never an s sound.',
        },
      },
      {
        say: 'Three more spellings. Sc before e or i is “sh”: pesce, fish. Gn is “ny,” like “canyon.” And gli sounds like “lli” in “million.”',
        board: {
          title: 'Sc, gn, gli, and friends',
          lines: [
            'sce, sci = SHEH, SHEE        pesce (fish)',
            'sca, sco, schi = SKAH, SKOH, SKEE    scuola, schema',
            'gn = ny      gnocchi · bagno',
            'gli = lyee   famiglia, figlio',
            'h is silent: ho · qu = kw: quattro',
          ],
        },
      },
      { say: 'Do not say the g in gli or gn on its own. Gnocchi is NYOHK-kee, not “guh-nocky,” and figlio is FEE-lyoh. The pair of letters makes one new sound.' },
      { say: 'One more sound: s between two vowels is often said z in the north, so casa is KAH-zah. In the south it stays s. Either is understood.' },
      { phrase: { text: 'pesce, bagno, figlio', say: 'PEH-sheh, BAH-nyoh, FEE-lyoh', means: 'fish, bathroom, son' } },
      { speak: { text: 'famiglia, gnocchi', say: 'fah-MEE-lyah, NYOHK-kee', means: 'family, gnocchi' } },
      {
        check: {
          ask: 'You see “schiena” (back, the part of your body). What does “schi” sound like?',
          replies: ['SHEE, like “sheen”', 'SKEE, with a hard k', 'SEE, with the c silent'],
          right: 1,
          why: 'Sch before i or e is hard: SKYEH-nah. The h works as before, and it keeps the c hard. Sci with no h would be SHEE.',
        },
      },
      {
        say: 'Now the double letters. A double consonant is not said twice. You hold it, a beat longer. And holding it can change the word.',
        board: {
          title: 'Double letters are held',
          lines: [
            'pala (shovel)   ≠  palla (ball)',
            'caro (dear)     ≠  carro (cart)',
            'sete (thirst)   ≠  sette (seven)',
            'nono (ninth)    ≠  nonno (grandfather)',
            'Hold it: PEHN-neh (penne), as if you paused on the n',
          ],
        },
      },
      { say: 'Hear it in real life: caffè is caf-FÈ, with a held f and the stress on the last syllable. The held f is what makes it sound Italian.' },
      { phrase: { text: 'nono, nonno', say: 'NOH-noh, NOHN-noh', means: 'ninth, grandfather' } },
      { speak: { text: 'sete, sette', say: 'SEH-teh, SEHT-teh', means: 'thirst, seven' } },
      {
        listen: {
          text: 'nonno',
          ask: 'Which word did you hear?',
          replies: ['nono, ninth', 'nonno, grandfather'],
          right: 1,
          why: 'You heard the n held long: NOHN-noh, grandfather. With a single n, nono is just “ninth.”',
        },
      },
      {
        say: 'Last: stress. Usually it falls on the next-to-last syllable: CA-sa, ba-NA-na, po-mo-DO-ro. Say it by feel, and listen to a native speaker.',
        board: {
          title: 'Where to lean',
          lines: [
            'Usually the next-to-last syllable:',
            'CA-sa · ba-NA-na · ge-LA-to',
            'A written accent on the last vowel marks the exception:',
            'cit-TÀ · caf-FÈ · per-CHÉ · u-ni-ver-si-TÀ',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have a stack of word cards. Read each one aloud from the spelling alone, as a singer reads a score.',
          steps: [
            { do: 'Turn over “cena” (dinner)', see: 'You read CHEH-nah. The c is before an e, so it is soft, and the stress is on the next-to-last syllable.' },
            {
              do: 'Turn over “chiave” (key)',
              ask: 'How do you say it?',
              replies: ['CHYAH-veh', 'KYAH-veh', 'SHYAH-veh'],
              right: 1,
              why: 'The h keeps the c hard: KYAH-veh. Without that h, “ci” would be soft, as in ciao.',
            },
            { do: 'Turn over “spaghetti”', see: 'spah-GEHT-tee. In ghe and ghi the h keeps the g hard, and the double t is held a beat longer. Not “spa-JET-ee.”' },
            {
              do: 'Turn over “sette” and then “sete”',
              ask: 'Which one has the held, doubled t?',
              replies: ['sete, with one t', 'sette, with two t’s'],
              right: 1,
              why: 'Sette, seven, is written with two t’s and said with the t held: SEHT-teh. Sete, thirst, is SEH-teh.',
            },
            { do: 'Turn over “città” (city)', see: 'cheet-TAH. The accent is written because the stress falls on the last syllable, not the next-to-last. Soft c, then a held double t.' },
          ],
          record: 'Write the c/g rule in your own words, with one hard and one soft example each.',
          after: 'That is most of Italian pronunciation. Read anything on a menu and you will be understood.',
        },
      },
      { translate: { ask: 'Spell the word you hear as CHOW (hi, bye).', accept: ['ciao'], hint: 'It starts with c and ends with an o.' } },
      { translate: { ask: 'Write in Italian: family', accept: ['famiglia', 'la famiglia'], hint: 'fa-MI-gli-a' } },
      {
        explain: {
          ask: 'Explain how you decide whether a c or a g is hard or soft in an Italian word.',
          look: ['before', 'e', 'i', 'h'],
          model: 'Before a, o or u, c and g are hard (k, g). Before e or i they are soft (ch, j). Adding an h, as in che, chi, ghe, ghi, keeps them hard.',
        },
      },
      { pause: 'Domande? Any questions about the sounds? Ask me: hold V to talk, or type it.' },
      { say: 'Your mouth will learn faster than you think. Read aloud a little every day, and a menu becomes a song.' },
    ],
    recap: [
      'The vowels are pure: a ah, e eh, i ee, o oh, u oo, with no glide.',
      'C and g are hard before a, o, u and soft before e, i; an h (che, chi, ghe, ghi) keeps them hard.',
      'Sc before e or i is sh, gn is ny, gli is ly, h is silent. A double consonant is held longer and can change a word.',
      'Stress is usually on the next-to-last syllable; a written accent marks a final stress, as in città.',
    ],
    words: [
      { term: 'ciao', means: 'hi, bye', say: 'CHOW' },
      { term: 'casa', means: 'house, home', say: 'KAH-zah' },
      { term: 'cena', means: 'dinner', say: 'CHEH-nah' },
      { term: 'gelato', means: 'ice cream', say: 'jeh-LAH-toh' },
      { term: 'chiesa', means: 'church', say: 'KYEH-zah' },
      { term: 'pesce', means: 'fish', say: 'PEH-sheh' },
      { term: 'famiglia', means: 'family', say: 'fah-MEE-lyah' },
      { term: 'gnocchi', means: 'gnocchi (potato dumplings)', say: 'NYOHK-kee' },
      { term: 'nonno', means: 'grandfather', say: 'NOHN-noh' },
      { term: 'sette', means: 'seven', say: 'SEHT-teh' },
      { term: 'città', means: 'city', say: 'cheet-TAH' },
      { term: 'scuola', means: 'school', say: 'SKWOH-lah' },
    ],
    homework: {
      deed: 'Read ten Italian words aloud from a real menu or label',
      how: 'Find Italian on something around you: a pasta box, a restaurant menu online, a coffee label, an opera or song title. Pick ten words. Before you say each one, decide: hard or soft c and g? doubled letters to hold? Then hear it on a free dictionary site and note how many you got right.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital101-2',
    title: 'Ciao, buongiorno, arrivederci: tu or Lei?',
    minutes: 13,
    goals: [
      'Greet people at any hour of the day and say goodbye',
      'Ask how someone is, and answer, in the friendly and the formal way',
      'Choose between tu and Lei for the person in front of you',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you learn to open and close every conversation, from the first coffee to the last good night.',
        board: {
          title: 'ITAL 101 · Lesson 2: Greetings',
          lines: [
            'Ciao, buongiorno, buonasera',
            'Come stai? Come sta?',
            'Tu or Lei: friendly or formal',
            'Saying goodbye',
          ],
        },
      },
      { say: 'Ciao is the famous one. It means both hello and goodbye, but only with friends, family and people your age. Not with a stranger in a shop.' },
      { phrase: { text: 'Ciao!', say: 'CHOW', means: 'Hi! Bye! (friendly)' } },
      {
        say: 'With everyone else, greet by the time of day. And do it when you walk into a shop or a café. Italians notice if you do not.',
        board: {
          title: 'Greetings by the clock',
          lines: [
            'Buongiorno — good morning, and good day',
            'Buonasera — good evening (from mid-afternoon on)',
            'Buonanotte — good night (parting or going to bed)',
            'Salve — a neutral hello, between ciao and buongiorno',
          ],
        },
      },
      { phrase: { text: 'Buongiorno!', say: 'bwohn-JOR-noh', means: 'Good morning! Good day!' } },
      { phrase: { text: 'Buonasera!', say: 'bwoh-nah-SEH-rah', means: 'Good evening!' } },
      { speak: { text: 'Buongiorno! Buonasera!', say: 'bwohn-JOR-noh, bwoh-nah-SEH-rah', means: 'Good morning! Good evening!' } },
      { say: 'Where buongiorno ends and buonasera begins varies. It is usually after lunch or around four or five. Buonanotte is only for parting at bedtime.' },
      {
        check: {
          ask: 'It is 8 p.m. and you walk into a restaurant. What do you say to the host?',
          replies: ['Buongiorno', 'Buonasera', 'Buonanotte'],
          right: 1,
          why: 'Buonasera greets an evening arrival. Buonanotte is not a hello at all: it means good night, as you leave or go to bed.',
        },
      },
      {
        say: 'Now the big Italian choice: tu or Lei. Tu is for friends, family, children and, among young people, nearly everyone. Lei is formal.',
        board: {
          title: 'Tu or Lei?',
          lines: [
            'tu: friends, family, kids, your peers',
            'Lei: strangers, older people, officials, a boss',
            'Come stai?   (tu)  How are you?',
            'Come sta?    (Lei) How are you?',
            'Lei uses the verb ending of “he/she”: sta, not stai',
          ],
        },
      },
      { say: 'This Lei is not “she.” It is a polite “you,” capital L in a formal letter. When in doubt, begin with Lei, and you will be invited to say tu.' },
      { say: 'Here is the pair you will use all your life. The same words with a different ending: stai for a friend, sta for a person you respect.' },
      { phrase: { text: 'Come stai?', say: 'KOH-meh STAH-ee', means: 'How are you? (tu)' } },
      { phrase: { text: 'Come sta?', say: 'KOH-meh STAH', means: 'How are you? (Lei)' } },
      { say: 'And the answers. Sto bene means “I am well.” Ordinary answers: bene, benissimo (very well), così così (so-so) or non c’è male (not bad).' },
      { phrase: { text: 'Sto bene, grazie. E tu?', say: 'stoh BEH-neh, GRAHT-tsyeh. eh TOO', means: 'I’m well, thanks. And you?' } },
      { phrase: { text: 'Così così. E Lei?', say: 'koh-ZEE koh-ZEE. eh LEH-ee', means: 'So-so. And you? (Lei)' } },
      { speak: { text: 'Come sta? Sto bene, grazie.', say: 'KOH-meh STAH? stoh BEH-neh, GRAHT-tsyeh', means: 'How are you? I’m well, thanks.' } },
      {
        lab: {
          title: 'A coffee at the bar',
          at: 1,
          intro: 'Come over to the espresso bar. Beppe is behind the counter, and you will greet him the way an Italian would. Listen for tu and Lei.',
          steps: [
            { do: 'Walk in and say “Buongiorno!”', see: 'Beppe nods: “Buongiorno! Mi dica.” A greeting first, then the order. Walking up without a greeting comes across as rude.' },
            {
              do: 'Beppe says: “Come sta?”',
              ask: 'He asks you politely, with Lei. What do you answer?',
              replies: ['Sto bene, grazie. E Lei?', 'Sto bene, grazie. E tu?'],
              right: 0,
              why: 'Beppe used Lei, so you give it back: “E Lei?” Using tu to a stranger who was polite to you sounds too familiar.',
            },
            { do: 'A friend, Marco, walks in', see: 'Beppe says: “Ciao, Marco! Come stai?” Same question, but tu. They know each other, so the grammar relaxes.' },
            {
              do: 'Say goodbye to Beppe as you leave',
              ask: 'What is the best thing to say to a barista?',
              replies: ['Arrivederci!', 'Ciao ciao ciao!'],
              right: 0,
              why: 'Arrivederci works with anyone, and ArrivederLa is the very formal Lei form. Ciao is for people you are on friendly terms with.',
            },
          ],
          record: 'Write one line you would say to a barista and one you would say to a friend, using the right form of “you.”',
          after: 'That is a whole Italian greeting: hello, how are you, thanks, goodbye. Notice how quickly it came.',
        },
      },
      {
        say: 'Goodbyes come in sizes, too. Arrivederci is the standard one. Ci vediamo means “we’ll see each other,” and a presto means “see you soon.”',
        board: {
          title: 'Goodbyes',
          lines: [
            'Arrivederci — goodbye (any person)',
            'ArrivederLa — goodbye (very formal)',
            'A presto — see you soon',
            'A domani — see you tomorrow',
            'Buona giornata! Buona serata! — have a good day / evening',
          ],
        },
      },
      { phrase: { text: 'Arrivederci! A domani!', say: 'ahr-ree-veh-DEHR-chee! ah doh-MAH-nee', means: 'Goodbye! See you tomorrow!' } },
      { speak: { text: 'Grazie! Prego! Arrivederci!', say: 'GRAHT-tsyeh! PREH-goh! ahr-ree-veh-DEHR-chee', means: 'Thanks! You’re welcome! Goodbye!' } },
      { say: 'Grazie, thanks, and prego, you are welcome, are the words that keep a conversation warm. Prego also means “please, go ahead” when you hold a door.' },
      {
        check: {
          ask: 'A friend your age says “Ciao! Come stai?” What is the natural reply?',
          replies: ['Sto bene, grazie. E Lei?', 'Sto bene, grazie. E tu?', 'Arrivederci, grazie.'],
          right: 1,
          why: 'A friend speaks to you with tu, so you return it: “E tu?” E Lei would be too formal, and arrivederci is a goodbye.',
        },
      },
      { translate: { ask: 'Write in Italian: Good morning', accept: ['Buongiorno!', 'buongiorno', 'buon giorno'], hint: 'buon…' } },
      { translate: { ask: 'Write in Italian: How are you? (Lei)', accept: ['Come sta?', 'come sta', 'come sta lei'], hint: 'come + the “he/she” verb ending' } },
      {
        listen: {
          text: 'Buonasera, come sta?',
          ask: 'What did the woman at the desk say?',
          replies: ['Good morning, how are you?', 'Good evening, how are you? (formal)', 'Good night, see you soon.'],
          right: 1,
          why: 'Buonasera is good evening and “come sta” is the formal how are you, with Lei. Tu would be “come stai.”',
        },
      },
      {
        note: {
          prompt: 'Think of three people you met this week. For each, write whether you would use tu or Lei in Italy, and the greeting you would use.',
          example: 'My professor: Lei, “Buongiorno, come sta?” My roommate: tu, “Ciao, come stai?”',
        },
      },
      { pause: 'Domande? Any questions about tu and Lei? It is the question every student asks. Ask me.' },
      { say: 'Remember the rhythm: a greeting first, then a question about the other person, and only then business. Skipping the hello is the one real mistake.' },
      { say: 'Next time: you will say who you are. Until then, say buongiorno to someone today, even if it is only to your coffee.' },
    ],
    recap: [
      'Ciao is for friends and family; buongiorno, buonasera and arrivederci work with anyone. Buonanotte is for parting at night.',
      'Come stai? is tu (friendly); Come sta? is Lei (formal). Answer in kind: Sto bene, grazie. E tu? / E Lei?',
      'Tu for friends, family, children and peers; Lei for strangers, elders and officials. When unsure, start with Lei.',
      'Greet when you enter a shop, and say arrivederci when you leave.',
    ],
    words: [
      { term: 'buongiorno', means: 'good morning, good day', say: 'bwohn-JOR-noh' },
      { term: 'buonasera', means: 'good evening', say: 'bwoh-nah-SEH-rah' },
      { term: 'buonanotte', means: 'good night', say: 'bwoh-nah-NOHT-teh' },
      { term: 'arrivederci', means: 'goodbye', say: 'ahr-ree-veh-DEHR-chee' },
      { term: 'come stai?', means: 'how are you? (tu)', say: 'KOH-meh STAH-ee' },
      { term: 'come sta?', means: 'how are you? (Lei)', say: 'KOH-meh STAH' },
      { term: 'sto bene', means: 'I’m well', say: 'stoh BEH-neh' },
      { term: 'grazie', means: 'thank you', say: 'GRAHT-tsyeh' },
      { term: 'prego', means: 'you’re welcome', say: 'PREH-goh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
      { term: 'a domani', means: 'see you tomorrow', say: 'ah doh-MAH-nee' },
    ],
    homework: {
      deed: 'Greet and say goodbye in Italian to five people or things',
      how: 'Before bed, rehearse it: say buongiorno / buonasera and arrivederci aloud as if to a shopkeeper, then ciao and a presto as if to a friend. If you have a friend, text or say one real greeting in Italian. Then record yourself on your phone and play it back: do the double letters and the soft c sound right?',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital101-3',
    title: 'Mi chiamo…: introducing yourself with essere',
    minutes: 13,
    goals: [
      'Say your name, and ask someone theirs, in both forms',
      'Say where you are from and what nationality you are',
      'Use the present of essere: sono, sei, è, siamo, siete, sono',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you introduce yourself. By the end you will be able to say your name, where you are from and who someone else is.',
        board: {
          title: 'ITAL 101 · Lesson 3: Introductions',
          lines: [
            'Mi chiamo… / Come ti chiami?',
            'Piacere!',
            'Essere: sono, sei, è…',
            'Di dove sei? Sono di… / Sono americano',
          ],
        },
      },
      { say: 'The usual way to say your name is literally “I call myself”: mi chiamo. Add your name, and that is all.' },
      { phrase: { text: 'Mi chiamo Anna.', say: 'mee KYAH-moh AHN-nah', means: 'My name is Anna.' } },
      { phrase: { text: 'Come ti chiami?', say: 'KOH-meh tee KYAH-mee', means: 'What’s your name? (tu)' } },
      { phrase: { text: 'Come si chiama?', say: 'KOH-meh see KYAH-mah', means: 'What’s your name? (Lei)' } },
      { phrase: { text: 'Piacere!', say: 'pyah-CHEH-reh', means: 'Pleased to meet you!' } },
      { speak: { text: 'Mi chiamo… Piacere!', say: 'mee KYAH-moh… pyah-CHEH-reh', means: 'My name is… Pleased to meet you!' } },
      { say: 'Notice chiamo: the ch is hard, a k, because of the i after it. Mi is “me, myself.” Ti is “yourself,” and si is the formal “yourself.”' },
      {
        say: 'You can also use essere, the verb “to be.” Sono Anna: I am Anna. It is the most important Italian verb, and it is irregular. Learn it by heart.',
        board: {
          title: 'Essere: to be',
          lines: [
            'io sono   I am         noi siamo   we are',
            'tu sei    you are      voi siete   you (all) are',
            'lui/lei è he/she is    loro sono   they are',
            'Lei è     you are (formal)',
            'Note: è has an accent; e (no accent) means “and”',
          ],
        },
      },
      { say: 'Italian usually leaves out the pronoun. The verb tells you who. Sei can only be “you,” and sono is “I” (or “they”). Say io or tu only for emphasis.' },
      {
        check: {
          ask: 'A friend asks “Chi è?” (Who is that?) and you point at Luca. Which answer is right?',
          replies: ['Sei Luca.', 'È Luca.', 'Sono Luca.'],
          right: 1,
          why: '“He is Luca” is È Luca. Sei is “you are” and sono is “I am,” so only è points at someone else.',
        },
      },
      { say: 'A first-person pair to carry in your pocket: Sono americano, if you are a man. Sono americana, if you are a woman. The ending says who you are.' },
      { phrase: { text: 'Sono americano. Sono americana.', say: 'SOH-noh ah-meh-ree-KAH-noh. SOH-noh ah-meh-ree-KAH-nah', means: 'I’m American (man / woman).' } },
      {
        say: 'To say where you are from, use di: Sono di Chicago. For nationality, an adjective that matches you: -o if you are male and -a if you are female.',
        board: {
          title: 'Where are you from?',
          lines: [
            'Di dove sei? (tu) · Di dov’è? (Lei)',
            'Sono di Chicago.   I’m from Chicago.',
            'Sono americano / americana.',
            'inglese, canadese: the same for men and women',
            'messicano/a · cinese · tedesco/a · francese',
          ],
        },
      },
      { say: 'Italians love the question Di dove sei? because Italy is a country of towns, and where you are from says something about you.' },
      { phrase: { text: 'Di dove sei?', say: 'dee DOH-veh SEH-ee', means: 'Where are you from? (tu)' } },
      { speak: { text: 'Sono di Boston. Sono americano.', say: 'SOH-noh dee BOH-stohn. SOH-noh ah-meh-ree-KAH-noh', means: 'I’m from Boston. I’m American.' } },
      {
        check: {
          ask: 'Sofia is Canadian and so is Marco. How do you say it?',
          replies: ['Sofia è canadese e Marco è canadese.', 'Sofia è canadesa e Marco è canadeso.', 'Sofia è canadese e Marco è canadeso.'],
          right: 0,
          why: 'Adjectives ending in -e, like canadese and inglese, are the same for men and women. Only -o / -a adjectives change.',
        },
      },
      {
        lab: {
          title: 'Meeting the market',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella sells tomatoes here, and she wants to know all about you. Let us have a real first meeting.',
          steps: [
            { do: 'Say “Buongiorno, mi chiamo…”', see: 'Ornella smiles: “Piacere, Ornella.” She says only her first name, because at a market people do not use surnames.' },
            {
              do: 'She asks: “Di dov’è, Lei?”',
              ask: 'She means “Where are you from?” politely. Which answer fits?',
              replies: ['Sono di Boston.', 'Mi chiamo Boston.', 'Sei di Boston.'],
              right: 0,
              why: 'Di dov’è asks where you are from, and you answer Sono di + a city. Mi chiamo is only for names, and sei is the wrong person.',
            },
            { do: 'Ask her: “E Lei, di dov’è?”', see: 'Ornella laughs: “Sono di Napoli, ma abito qui da trent’anni.” From Naples, but she has lived here thirty years.' },
            {
              do: 'Introduce your friend with “È Maria.”',
              ask: 'How does she say “She’s American” about Maria?',
              replies: ['È americana.', 'È americano.', 'Sono americana.'],
              right: 0,
              why: 'Maria is a woman, so the adjective takes -a: americana. È is “she is.” Sono would mean “I am.”',
            },
          ],
          record: 'Write your own introduction in Italian in three sentences: name, where you are from, nationality.',
          after: 'Bravo! That is a real introduction. You could say that to anyone you meet in Italy.',
        },
      },
      { speak: { text: 'È Maria. È americana.', say: 'EH mah-REE-ah. EH ah-meh-ree-KAH-nah', means: 'She is Maria. She is American.' } },
      { translate: { ask: 'Write in Italian: My name is Paul.', accept: ['Mi chiamo Paul.', 'mi chiamo paul', 'mi chiamo paolo', 'sono paul', 'sono paolo', 'io sono paul', 'io sono paolo'], hint: 'mi chia… + your name' } },
      { translate: { ask: 'Write in Italian: I am from Dallas.', accept: ['Sono di Dallas.', 'sono di dallas', 'io sono di dallas'], hint: 'sono + di + the city' } },
      {
        listen: {
          text: 'Come si chiama?',
          ask: 'What did she ask?',
          replies: ['What is your name? (formal)', 'Where are you from?', 'How are you? (formal)'],
          right: 0,
          why: '“Come si chiama?” asks a formal “what is your name?” Where-from is “di dove sei,” and how-are-you is “come sta.”',
        },
      },
      { say: 'Negatives are easy: put non before the verb. Non sono italiano, I am not Italian. Non sono di Roma, I am not from Rome.' },
      {
        say: 'One more thing: spelling your name aloud. Italians spell with city names: A come Ancona, B come Bologna, C come Como, and so on.',
        board: {
          title: 'The letters, in Italian',
          lines: [
            'a  bi  ci  di  e  effe  gi  acca  i',
            'elle  emme  enne  o  pi  cu  erre',
            'esse  ti  u  vu  zeta',
            'Foreign: j i lunga · k cappa · w doppia vu',
            'x ics · y ipsilon. Say it: A come Ancona, B come Bologna',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you introduce yourself in Italian, and when you use sono versus mi chiamo.',
          look: ['mi chiamo', 'essere', 'sono', 'nome'],
          model: 'Mi chiamo + name says my name; sono + name works too. Sono di + city says where I’m from. Sono + americano or americana says my nationality, matching my gender.',
        },
      },
      { pause: 'Domande? Any questions about essere or about introductions? Ask me.' },
      { say: 'In a real first meeting, people shake hands, say piacere, and give just a first name. You have now said everything you need to.' },
      { say: 'Next time you count. Until then, introduce yourself to the mirror in Italian, out loud, three times.' },
    ],
    recap: [
      'Mi chiamo… (or Sono…) gives your name; ask Come ti chiami? (tu) or Come si chiama? (Lei). Reply with Piacere.',
      'Essere: sono, sei, è, siamo, siete, sono. The pronoun is usually left out.',
      'Di dove sei? / Di dov’è? Sono di… gives your city; nationalities in -o change to -a for a woman, -e ones do not.',
      'Italian spells letters with place names: A come Ancona, B come Bologna.',
    ],
    words: [
      { term: 'mi chiamo', means: 'my name is, I’m called', say: 'mee KYAH-moh' },
      { term: 'come ti chiami?', means: 'what’s your name? (tu)', say: 'KOH-meh tee KYAH-mee' },
      { term: 'piacere', means: 'pleased to meet you', say: 'pyah-CHEH-reh' },
      { term: 'sono', means: 'I am; they are', say: 'SOH-noh' },
      { term: 'sei', means: 'you are (tu)', say: 'SEH-ee' },
      { term: 'è', means: 'he/she is; you are (Lei)', say: 'EH' },
      { term: 'siamo', means: 'we are', say: 'SYAH-moh' },
      { term: 'di dove sei?', means: 'where are you from? (tu)', say: 'dee DOH-veh SEH-ee' },
      { term: 'americano', means: 'American (man)', say: 'ah-meh-ree-KAH-noh' },
      { term: 'americana', means: 'American (woman)', say: 'ah-meh-ree-KAH-nah' },
      { term: 'inglese', means: 'English (any gender)', say: 'een-GLEH-zeh' },
      { term: 'canadese', means: 'Canadian (any gender)', say: 'kah-nah-DEH-zeh' },
    ],
    homework: {
      deed: 'Introduce yourself in Italian aloud, in three sentences, to someone real',
      how: 'Write three sentences: your name, where you are from and your nationality. Say them aloud. Then say them to another person, a friend, a roommate or a language partner, or record them as a voice note. Write down one thing you got wrong and fix it.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital101-4',
    title: 'I numeri 0–100: ages, phones and prices',
    minutes: 14,
    goals: [
      'Count from 0 to 100, and say the numbers you meet every day',
      'Say your age and read out a phone number',
      'Understand a simple price in euros',
    ],
    steps: [
      {
        say: 'Buongiorno! Numbers are a tool. With them you can give your age, your phone number and your change. Let us start at zero.',
        board: {
          title: 'ITAL 101 · Lesson 4: I numeri',
          lines: [
            '0–10, then 11–20',
            'The tens: 30, 40 … 100',
            'Putting them together: 21, 38, 99',
            'Ages, phones and prices',
          ],
        },
      },
      {
        say: 'The first ten are the ones to know cold. Read them aloud as you see them.',
        board: {
          title: '0–10',
          lines: [
            '0 zero   1 uno    2 due    3 tre     4 quattro',
            '5 cinque 6 sei    7 sette  8 otto    9 nove',
            '10 dieci',
            'Held: sette, otto, quattro (the tt)',
            'Remember: sei is also “you are”',
          ],
        },
      },
      { say: 'Zero is zero, and the z sounds like a d-z. Uno is also the word for “a” before some nouns, and it shortens to un. Say each number crisply.' },
      { phrase: { text: 'uno, due, tre, quattro, cinque', say: 'OO-noh, DOO-eh, TREH, KWAHT-troh, CHEEN-kweh', means: 'one, two, three, four, five' } },
      { phrase: { text: 'sei, sette, otto, nove, dieci', say: 'SEH-ee, SEHT-teh, OHT-toh, NOH-veh, DYEH-chee', means: 'six, seven, eight, nine, ten' } },
      { speak: { text: 'uno, due, tre, quattro, cinque', say: 'OO-noh, DOO-eh, TREH, KWAHT-troh, CHEEN-kweh', means: 'one, two, three, four, five' } },
      {
        say: 'Eleven to sixteen end in -dici, like dieci. Seventeen, eighteen and nineteen turn around: diciassette, diciotto, diciannove.',
        board: {
          title: '11–20',
          lines: [
            '11 undici   12 dodici   13 tredici   14 quattordici',
            '15 quindici 16 sedici',
            '17 diciassette  18 diciotto  19 diciannove',
            '20 venti',
          ],
        },
      },
      { say: 'Hear the pattern: un-dici, do-dici, tre-dici. Then quattor-dici, quin-dici, se-dici. After sixteen the order flips, and ten comes first.' },
      { phrase: { text: 'undici, dodici, tredici, quindici', say: 'OON-dee-chee, DOH-dee-chee, TREH-dee-chee, KWEEN-dee-chee', means: 'eleven, twelve, thirteen, fifteen' } },
      { phrase: { text: 'diciotto, diciannove, venti', say: 'dee-CHOHT-toh, dee-chahn-NOH-veh, VEHN-tee', means: 'eighteen, nineteen, twenty' } },
      { speak: { text: 'undici, dodici, tredici, quindici', say: 'OON-dee-chee, DOH-dee-chee, TREH-dee-chee, KWEEN-dee-chee', means: 'eleven, twelve, thirteen, fifteen' } },
      {
        check: {
          ask: 'Which number is “diciotto”?',
          replies: ['Eight', 'Eighteen', 'Eighty'],
          right: 1,
          why: 'Dici- (ten) plus otto (eight) is eighteen. Eighty is ottanta. Hold the double t as you learned.',
        },
      },
      {
        say: 'The tens all end in -anta, except thirty. To make a number between, put the units after the ten: trenta + sei is trentasei. Easy.',
        board: {
          title: 'The tens, and putting together',
          lines: [
            '30 trenta  40 quaranta  50 cinquanta  60 sessanta',
            '70 settanta  80 ottanta  90 novanta  100 cento',
            '21 ventuno · 22 ventidue · 23 ventitré · 28 ventotto',
            '36 trentasei · 47 quarantasette · 99 novantanove',
            'Drop the vowel before uno and otto: ventuno, trentotto',
          ],
        },
      },
      {
        check: {
          ask: 'How do you say 28?',
          replies: ['ventiotto', 'ventotto', 'otto venti'],
          right: 1,
          why: 'Venti drops its last vowel before otto: ventotto. The same happens before uno: ventuno. Otto venti is not Italian.',
        },
      },
      { phrase: { text: 'trenta, quaranta, cinquanta', say: 'TREHN-tah, kwah-RAHN-tah, cheen-KWAHN-tah', means: 'thirty, forty, fifty' } },
      { phrase: { text: 'sessanta, settanta, ottanta, novanta', say: 'sehs-SAHN-tah, seht-TAHN-tah, oht-TAHN-tah, noh-VAHN-tah', means: 'sixty, seventy, eighty, ninety' } },
      { speak: { text: 'trentasei, quarantasette, novantanove', say: 'trehn-tah-SEH-ee, kwah-rahn-tah-SEHT-teh, noh-vahn-tah-NOH-veh', means: 'thirty-six, forty-seven, ninety-nine' } },
      { say: 'Tre carries an accent when it ends a bigger number: ventitré, trentatré. Twenty-one before a noun is usually shortened: ventun anni, twenty-one years.' },
      { speak: { text: 'cento', say: 'CHEHN-toh', means: 'one hundred' } },
      { say: 'Now use them. Italians say a price as euros, then cents: due euro e cinquanta. The word euro does not take an s in Italian.' },
      {
        lab: {
          title: 'Prices at the market',
          at: 2,
          intro: 'Come back to Signora Ornella’s stall. A market is a good place to practice numbers, because every price is a number said fast.',
          steps: [
            { do: 'Ask for a kilo of tomatoes', see: 'Ornella weighs them: “Due euro e cinquanta.” Two euros and fifty. In Italy a price is said as euros, then e, then cents.' },
            {
              do: 'She says: “Sono tre euro.”',
              ask: 'How much is that?',
              replies: ['3 euros', '30 euros', '13 euros'],
              right: 0,
              why: 'Tre is three. Thirty would be trenta, and thirteen tredici. Hear the shortness of tre.',
            },
            { do: 'Ask how many lemons are in the bag', see: 'Ornella counts them out loud: “Uno, due, tre, quattro, cinque, sei!” Six lemons. A market is full of numbers said at speed.' },
            {
              do: 'She reads her phone number: “tre-quattro-sei…”',
              ask: 'Which digits did she start with?',
              replies: ['3-4-6', '3-14-6', '30-4-6'],
              right: 0,
              why: 'Italians often read a phone number digit by digit, or in pairs. Tre, quattro, sei is 3, 4, 6. Mobile numbers begin with a 3.',
            },
          ],
          record: 'Write your age and the last four digits of your phone number in Italian words.',
          after: 'Bravissimo! You can now follow a price and a phone number said at real speed.',
        },
      },
      {
        say: 'Your age uses a verb you will meet properly next class: ho, which means “I have.” In Italian you have years. Ho venti anni, I am twenty.',
        board: {
          title: 'Age and phone numbers',
          lines: [
            'Quanti anni hai? (tu)  How old are you?',
            'Ho diciannove anni.    I’m nineteen.',
            'Qual è il tuo numero di telefono?',
            'Il mio numero è tre-tre-nove…',
            '€3,50 = tre euro e cinquanta',
          ],
        },
      },
      { say: 'Age is a small surprise: Italians do not say “I am nineteen.” They say “I have nineteen years,” ho diciannove anni. The verb is avere.' },
      { phrase: { text: 'Quanti anni hai?', say: 'KWAHN-tee AHN-nee AH-ee', means: 'How old are you? (tu)' } },
      { speak: { text: 'Ho diciannove anni.', say: 'oh dee-chahn-NOH-veh AHN-nee', means: 'I am nineteen years old.' } },
      { translate: { ask: 'Write in Italian (words): 15', accept: ['quindici'], hint: 'It begins with quin-.' } },
      { translate: { ask: 'Write in Italian (words): 22', accept: ['ventidue'], hint: 'venti + due, stuck together' } },
      {
        listen: {
          text: 'Ho trentasei anni.',
          ask: 'How old is the speaker?',
          replies: ['16', '30', '36'],
          right: 2,
          why: 'Trenta is thirty, and trentasei is thirty-six, so ho trentasei anni is “I’m 36.” Sedici is sixteen, which sounds nothing like it.',
        },
      },
      {
        explain: {
          ask: 'Explain how to build a number like 47 in Italian, and say what is special about 21 and 28.',
          look: ['quaranta', 'sette', 'vowel'],
          model: 'Say the ten, then the unit: quaranta + sette is quarantasette. For 21 and 28 the ten loses its last vowel before uno and otto: ventuno, ventotto.',
        },
      },
      { pause: 'Domande? Any questions about the numbers? Ask me.' },
      { say: 'Phone numbers: a mobile number usually has ten digits and starts with 3. People read digits singly or in pairs, so listen for either style.' },
      { say: 'Count the steps to your door in Italian this week. By Friday, the numbers will arrive in your head before the English does.' },
    ],
    recap: [
      '0–10 are zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci.',
      '11–19 end in -dici (17–19 reverse: diciassette, diciotto, diciannove); the tens are venti, trenta, quaranta … novanta; cento is 100.',
      'To build a number, say the ten, then the unit: trentasei. Ten drops its last vowel before uno and otto: ventuno, trentotto.',
      'Age: Ho venti anni. A price: tre euro e cinquanta. Phone numbers are read as single digits or pairs.',
    ],
    words: [
      { term: 'zero', means: 'zero', say: 'DZEH-roh' },
      { term: 'uno, due, tre', means: 'one, two, three', say: 'OO-noh, DOO-eh, TREH' },
      { term: 'quattro', means: 'four', say: 'KWAHT-troh' },
      { term: 'cinque', means: 'five', say: 'CHEEN-kweh' },
      { term: 'dieci', means: 'ten', say: 'DYEH-chee' },
      { term: 'quindici', means: 'fifteen', say: 'KWEEN-dee-chee' },
      { term: 'venti', means: 'twenty', say: 'VEHN-tee' },
      { term: 'trenta', means: 'thirty', say: 'TREHN-tah' },
      { term: 'cinquanta', means: 'fifty', say: 'cheen-KWAHN-tah' },
      { term: 'cento', means: 'one hundred', say: 'CHEHN-toh' },
      { term: 'anni', means: 'years (ages)', say: 'AHN-nee' },
      { term: 'euro', means: 'euro', say: 'EH-oo-roh' },
    ],
    homework: {
      deed: 'Count 0 to 100 aloud in Italian, then say your age and phone number',
      how: 'Count to twenty from memory, then by tens up to a hundred, then say five numbers in the middle (such as 47, 68, 91) in Italian. Write your age and your phone number in Italian words and say them aloud. Finish by reading three real euro prices from a menu online, as an Italian would.',
      link: 'https://www.wordreference.com/iten/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital101-5',
    title: 'Say it cold: held sounds, z and the usual mistakes',
    minutes: 12,
    goals: [
      'Read long Italian words with held c, g and z sounds',
      'Catch and fix the five mistakes English speakers make most',
      'Check your own pronunciation by recording it and comparing',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit one gave you the rules. This unit is practice: we put them under pressure, with longer words and the mistakes people really make.',
        board: {
          title: 'ITAL 101 · Lesson 5: Say it cold',
          lines: [
            'Held c and g before e, i',
            'Z and zz: the ts and dz sounds',
            'Five mistakes to catch in yourself',
            'Checking yourself by recording',
          ],
        },
      },
      { say: 'Try this. You see cappuccino, and your eye catches the double c. Do you know which sound it holds? Let us fill that gap first.' },
      {
        say: 'A double c or g before e or i is held: cci is a long CH, ggi is a long J. Before an h it is a long hard K or G.',
        board: {
          title: 'Held c and g',
          lines: [
            'cci, cce = held CH: cappuccino, eccellente',
            'ggi, gge = held J: maggio (May), leggere (to read)',
            'cchi, cche = held K: zucchero, occhi (eyes)',
            'The held sound is longer, never louder',
          ],
        },
      },
      { say: 'Hold the double sound as you would hold a note: kahp-poot-CHEE-noh pauses on the p and leans on the CH. It is longer, not louder.' },
      { phrase: { text: 'cappuccino', say: 'kahp-poot-CHEE-noh', means: 'a coffee with steamed milk' } },
      { phrase: { text: 'focaccia', say: 'foh-KAHCH-chah', means: 'flat oven-baked bread' } },
      { speak: { text: 'cappuccino, focaccia', say: 'kahp-poot-CHEE-noh, foh-KAHCH-chah', means: 'a milky coffee, flat bread' } },
      {
        check: {
          ask: 'How do you say “focaccia”?',
          replies: ['foh-KAHK-kyah', 'foh-SAH-chah', 'foh-KAHCH-chah', 'FOH-kah-chah'],
          right: 2,
          why: 'Cci before a vowel is a held CH: foh-KAHCH-chah. With no h, a c before i is never hard, and the double c is held.',
        },
      },
      {
        say: 'Z is the one letter that is not quite honest. It is a ts or a dz, and a double zz is a held ts. English has no single letter for either.',
        board: {
          title: 'Z and zz',
          lines: [
            'z = ts or dz: zucchero (DZOOK-keh-roh), zero',
            'zz = held TS: pizza (PEET-tsah), tazza (cup)',
            'Some are held DZ: mezzo (half) = MEHD-dzoh',
            'Regions vary, and both are understood',
          ],
        },
      },
      { say: 'Say the ts of “cats” and start a word with it. PEET-tsah is not “PEE-zuh.” Practice with pizza, then tazza, until it comes without thinking.' },
      { phrase: { text: 'ghiaccio', say: 'GYAHCH-choh', means: 'ice' } },
      { phrase: { text: 'zucchero', say: 'DZOOK-keh-roh', means: 'sugar' } },
      { phrase: { text: 'pizza, tazza', say: 'PEET-tsah, TAHT-tsah', means: 'pizza, cup' } },
      { speak: { text: 'ghiaccio, aglio', say: 'GYAHCH-choh, AH-lyoh', means: 'ice, garlic' } },
      { speak: { text: 'pizza, tazza, zucchero', say: 'PEET-tsah, TAHT-tsah, DZOOK-keh-roh', means: 'pizza, cup, sugar' } },
      {
        say: 'Now the mistakes. Most of them are English habits, not Italian being hard. Read the list, and notice which ones you already do.',
        board: {
          title: 'Five mistakes to catch',
          lines: [
            '1. Saying the silent h: ho is OH, not HOH',
            '2. Softening che, chi: chiesa is KYEH-zah',
            '3. Dropping a double letter: sete is not sette',
            '4. “Expresso”: the word is espresso, with no x',
            '5. A plain English z: pizza is PEET-tsah',
          ],
        },
      },
      {
        check: {
          ask: 'A friend reads “chiesa” (church) as CHYEH-zah. What went wrong?',
          replies: ['Nothing, that is right', 'The h keeps the c hard: it is KYEH-zah', 'The ch is silent', 'It should be SHYEH-zah'],
          right: 1,
          why: 'Chi has an h, so the c stays hard: KYEH-zah. A soft CH would need ci, as in ciao. The h is never said, but it does its job.',
        },
      },
      { say: 'When one of these slips out, say the word again slowly. That is the whole fix. A mistake you can name is a mistake you can stop making.' },
      {
        say: 'Next, a method for checking yourself, because you will often practice alone. Record a word, play it back, and compare it with a native speaker.',
        board: {
          title: 'Check yourself',
          lines: [
            '1. Say the word aloud and record it',
            '2. Hear a native speaker (WordReference, Forvo)',
            '3. Play both back to back',
            '4. Mark what differs: sound, held letter, vowel',
            '5. Say it three more times, then record again',
          ],
        },
      },
      { say: 'Do not aim for an Italian accent yet. Aim for two things: the double letters held, and the vowels pure. That alone already sounds Italian.' },
      {
        lab: {
          title: 'Beppe’s menu board',
          at: 1,
          intro: 'Come over to the espresso bar. Beppe has chalked his menu on the wall. Read each word aloud before he does, and catch what you can.',
          steps: [
            { do: 'Read “cappuccino”', see: 'You say kahp-poot-CHEE-noh. Beppe grins: the held p and the long CH are exactly what he listens for. One p and one c would sound foreign.' },
            {
              do: 'Read “ghiaccio” (ice)',
              ask: 'Which is right?',
              replies: ['GEE-ahch-choh', 'GYAHCH-choh', 'JAH-choh'],
              right: 1,
              why: 'Ghi keeps the g hard, so it starts GY. Then cc before i is a held CH: GYAHCH-choh. The h is the hard-g signal.',
            },
            { do: 'Read “zucchero” (sugar)', see: 'You say DZOOK-keh-roh: a z at the start, then a held hard K, because cch before e is the held hard sound.' },
            {
              do: 'Read “mozzarella”',
              ask: 'Where does the stress fall?',
              replies: ['On the first syllable, MOHT', 'On the next-to-last, REHL', 'On the last syllable, LAH'],
              right: 1,
              why: 'The usual rule: the next-to-last syllable, moht-tsah-REHL-lah, with the double l held and the zz a held ts.',
            },
            { do: 'Record yourself saying all four', see: 'You play it back. The held letters are the easiest thing to hear. If you cannot hear them, say the word again, slower.' },
          ],
          record: 'Write the three words you slipped on and the rule that fixes each one.',
          after: 'Good. Now you know where your mouth goes wrong. That is most of the work.',
        },
      },
      { translate: { ask: 'Write in Italian the word you hear as kahp-poot-CHEE-noh.', accept: ['cappuccino'], hint: 'Two p’s and two c’s.' } },
      { translate: { ask: 'Write in Italian: sugar', accept: ['zucchero', 'lo zucchero'], hint: 'It begins with zuc… and the c is doubled.' } },
      {
        listen: {
          text: 'ghiaccio',
          ask: 'What did you hear?',
          replies: ['ice', 'a face', 'a fish', 'garlic'],
          right: 0,
          why: 'Ghiaccio is ice, GYAHCH-choh. A face is faccia, with no gh, and a fish is pesce.',
        },
      },
      { say: 'Hearing is half the work. If you cannot tell sete from sette in someone else’s voice, you will not hear it in your own either.' },
      {
        explain: {
          ask: 'Explain how to say a word with a double consonant, and what goes wrong if you drop the doubling.',
          look: ['held', 'longer', 'double', 'meaning'],
          model: 'A double consonant is held a beat longer, not said twice. Dropping it sounds foreign and can change the word, as in sete (thirst) and sette (seven).',
        },
      },
      { pause: 'Domande? Any questions about the held sounds or the mistake list? Ask me: hold V to talk, or type it.' },
      { say: 'Pizza and cappuccino are Italian words used all over the world, and often said wrongly. You can now say them better than most people.' },
    ],
    recap: [
      'Cci, cce are a held CH; ggi, gge a held J; cchi, cche a held K. Hold them, do not shout them.',
      'Z is ts or dz; zz is a held ts: PEET-tsah, TAHT-tsah.',
      'The five common mistakes: a said h, a softened che or chi, a dropped double, “expresso,” and an English z.',
      'Check yourself by recording a word, hearing a native speaker, and comparing the two.',
    ],
    words: [
      { term: 'cappuccino', means: 'coffee with steamed milk', say: 'kahp-poot-CHEE-noh' },
      { term: 'focaccia', means: 'flat oven-baked bread', say: 'foh-KAHCH-chah' },
      { term: 'ghiaccio', means: 'ice', say: 'GYAHCH-choh' },
      { term: 'zucchero', means: 'sugar', say: 'DZOOK-keh-roh' },
      { term: 'pizza', means: 'pizza', say: 'PEET-tsah' },
      { term: 'tazza', means: 'cup', say: 'TAHT-tsah' },
      { term: 'mozzarella', means: 'mozzarella cheese', say: 'moht-tsah-REHL-lah' },
      { term: 'espresso', means: 'espresso', say: 'eh-SPREHS-soh' },
      { term: 'aglio', means: 'garlic', say: 'AH-lyoh' },
      { term: 'prosciutto', means: 'cured ham', say: 'proh-SHOOT-toh' },
      { term: 'maggio', means: 'May', say: 'MAHJ-joh' },
      { term: 'occhi', means: 'eyes', say: 'OHK-kee' },
    ],
    homework: {
      deed: 'Record twelve Italian words, compare them with a native voice, and log slips',
      how: '1. Pick twelve Italian words from this lesson’s word list. 2. Say each aloud and record the whole batch on your phone. 3. Look up each word on a pronunciation site and listen to the native voice. 4. Play your recording back. 5. Make a small table with three columns: the word, what you got right, and what slipped (held letter, vowel or stress). 6. Re-record only the words that slipped. Keep the table and both recordings.',
      link: 'https://forvo.com/languages/it/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ital101-6',
    title: 'Greetings in real situations: tu or Lei, start to finish',
    minutes: 12,
    goals: [
      'Pick the right greeting and tu or Lei for a shop, a friend’s family and a classmate',
      'Carry a short exchange from hello to goodbye without stalling',
      'Spot the common mistakes: wrong hour, wrong “you,” no greeting at all',
    ],
    steps: [
      {
        say: 'Buongiorno! In lesson 2 you learned the pieces. Today you build whole conversations, in three places, and catch the usual mistakes.',
        board: {
          title: 'ITAL 101 · Lesson 6: Three real scenes',
          lines: [
            'Scene 1: a shop (Lei)',
            'Scene 2: a friend’s grandmother (Lei)',
            'Scene 3: a classmate (tu)',
            'Then the mistakes everybody makes',
          ],
        },
      },
      { say: 'The method is the same every time. First ask who this is and how old. Then ask what hour it is. Then choose the greeting and the form of “you.”' },
      {
        say: 'Scene one. You walk into a pharmacy at ten in the morning. Greet first, and use Lei. Do not begin with your request, however much you need it.',
        board: {
          title: 'Scene 1: a shop',
          lines: [
            '“Buongiorno.”   (she answers the same)',
            '“Mi scusi, parla inglese?”   Do you speak English?',
            '“Un po’.”   A little.',
            '“Grazie, arrivederci!”',
          ],
        },
      },
      { say: 'Scusi is the Lei form, for getting someone’s attention or saying sorry. With a friend you say scusa. And per favore means please.' },
      { phrase: { text: 'Mi scusi, parla inglese?', say: 'mee SKOO-zee, PAR-lah een-GLEH-zeh', means: 'Excuse me, do you speak English?' } },
      { phrase: { text: 'Scusa! Per favore.', say: 'SKOO-zah! pehr fah-VOH-reh', means: 'Sorry! (tu) Please.' } },
      {
        check: {
          ask: 'You walk into a bakery at ten in the morning. What is the best first word?',
          replies: ['Ciao!', 'Un pane, per favore.', 'Buongiorno!', 'Buonanotte!'],
          right: 2,
          why: 'Greet first: buongiorno. Ciao is for friends, buonanotte is for parting at night, and the order comes after the greeting.',
        },
      },
      {
        say: 'Scene two. At six in the evening you reach a friend’s home, and his grandmother opens the door. She is older and a stranger, so you use Lei.',
        board: {
          title: 'Scene 2: a friend’s grandmother',
          lines: [
            'You: “Buonasera, signora. Piacere, mi chiamo …”',
            'She: “Molto piacere! Come stai?”   (tu to you)',
            'You: “Sto bene, grazie. E Lei?”   (Lei to her)',
            'Older people may use tu with you. You still use Lei.',
          ],
        },
      },
      { say: 'Read the room before you speak. A pharmacist, a bank clerk or a ticket seller is Lei; a child or a student your age is tu.' },
      { say: 'Age decides, and the older person goes first. She may say tu to you because you are young. You keep Lei until she asks you to say tu.' },
      { phrase: { text: 'Buonasera, signora. Molto piacere!', say: 'bwoh-nah-SEH-rah, see-NYOH-rah. MOHL-toh pyah-CHEH-reh', means: 'Good evening, ma’am. Very pleased to meet you!' } },
      { speak: { text: 'Buonasera, signora. Come sta?', say: 'bwoh-nah-SEH-rah, see-NYOH-rah. KOH-meh STAH', means: 'Good evening, ma’am. How are you?' } },
      {
        check: {
          ask: 'A friend’s grandmother says “Come stai?” to you. What is your best answer?',
          replies: ['Sto bene, grazie. E tu?', 'Sto bene, grazie. E Lei?', 'Ciao, arrivederci!', 'Buonanotte, signora!'],
          right: 1,
          why: 'She may use tu with you, but you keep Lei for her: “E Lei?” Tu would sound too familiar, and the last two are goodbyes.',
        },
      },
      {
        say: 'Scene three. A classmate, or anyone near your age in a casual place. Tu is normal, ciao is fine, and the short questions come easily.',
        board: {
          title: 'Scene 3: a classmate',
          lines: [
            '“Ciao! Come va?”   How’s it going?',
            '“Bene, e tu? Tutto bene?”   All good?',
            '“Sì, tutto bene, grazie.”',
            '“Ci vediamo! A dopo!”   See you! See you later!',
          ],
        },
      },
      { say: 'You will hear salve often, too. It sits between ciao and buongiorno, and it is safe with someone you are unsure how to address.' },
      { phrase: { text: 'Come va? Tutto bene?', say: 'KOH-meh VAH? TOOT-toh BEH-neh', means: 'How’s it going? All good?' } },
      { speak: { text: 'Ciao! Come va?', say: 'CHOW! KOH-meh VAH', means: 'Hi! How’s it going?' } },
      {
        check: {
          ask: 'You meet a classmate you know in the hall. Which greeting is natural?',
          replies: ['Ciao! Come va?', 'Buongiorno, signore, come sta?', 'Arrivederci, signora!', 'Buonanotte!'],
          right: 0,
          why: 'A classmate is a tu person: ciao and come va. Signore and come sta are formal, and the last two are goodbyes.',
        },
      },
      {
        say: 'Now the mistakes. Everyone makes these. The fix is half a second of thought before you speak: who, what hour, then the greeting.',
        board: {
          title: 'Five common mistakes',
          lines: [
            'No greeting when you enter a shop or café',
            'Buonanotte as a hello in the evening',
            'Ciao to a stranger, an official or a grandmother',
            'Tu to an older person who has not invited it',
            'Answering “Come sta?” with “E tu?”',
          ],
        },
      },
      { say: 'Italians forgive a wrong word, since you are a learner. What they notice is a missing greeting. So greet first, every time.' },
      { say: 'When someone says “Dammi del tu,” meaning use tu with me, you may switch. Until then, stay with Lei. It is never an insult to be too polite.' },
      {
        lab: {
          title: 'Three guests at the bar',
          at: 1,
          intro: 'Come to the bar. Beppe is busy, and three people come in one after another. Greet each one the way an Italian would.',
          steps: [
            {
              do: 'A classmate walks in at 8 a.m.',
              ask: 'You know her. Which greeting fits?',
              replies: ['Ciao! Come va?', 'Buonasera, come sta?', 'Arrivederci, signora!'],
              right: 0,
              why: 'A classmate is tu: ciao and come va. Buonasera is for the evening, and signora is for an older woman.',
            },
            {
              do: 'An older man walks in at 5 p.m.',
              ask: 'He is a stranger, about seventy. What do you say?',
              replies: ['Ciao, come stai?', 'Buonasera, signore. Come sta?', 'Buongiorno, ciao!'],
              right: 1,
              why: 'An older stranger gets Lei. At five in the afternoon buonasera is natural, and signore is polite.',
            },
            { do: 'He answers “Bene, grazie. E Lei?”', see: 'You say “Sto bene, grazie.” He nods. Two short sentences, and you have shared a polite moment. That is all the ritual asks.' },
            {
              do: 'You leave, saying goodbye to the old man',
              ask: 'Which goodbye is right?',
              replies: ['Arrivederci, signore!', 'Ci vediamo!', 'Buonanotte, ciao!'],
              right: 0,
              why: 'Arrivederci with signore is polite to anyone. Ci vediamo is for friends, and buonanotte is for the end of the night.',
            },
          ],
          record: 'Write a three-line greeting for each of the three guests.',
          after: 'Molto bene! You chose by who, what hour and which form of you. That is how Italians choose too.',
        },
      },
      { speak: { text: 'Molto piacere. Arrivederci!', say: 'MOHL-toh pyah-CHEH-reh. ahr-ree-veh-DEHR-chee', means: 'Very pleased. Goodbye!' } },
      { translate: { ask: 'Write in Italian: Excuse me, do you speak English? (Lei)', accept: ['Mi scusi, parla inglese?', 'Scusi, parla inglese?'], hint: 'scusi + the he/she form of “speak”' } },
      { translate: { ask: 'Write in Italian: All good? (to a friend)', accept: ['Tutto bene?'], hint: 'tutto…' } },
      {
        listen: {
          text: 'Buonasera, signora. Come sta?',
          ask: 'Who is being spoken to, and how?',
          replies: ['An older woman, formally', 'A friend, informally', 'A group, in the morning'],
          right: 0,
          why: 'Buonasera and signora point to an evening and a woman, and “come sta” is the Lei form. A friend would hear “ciao, come stai.”',
        },
      },
      {
        note: {
          prompt: 'Name a place you go every week. Write the greeting you would use there in Italy, and say whether it is tu or Lei.',
          example: 'The campus café: “Buongiorno!” to the barista, Lei. My lab partner: “Ciao, come va?”, tu.',
        },
      },
      { pause: 'Domande? Any questions about the three scenes? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Every greeting starts with two questions: who is this, and what hour is it? Then pick the greeting and tu or Lei.',
      'In a shop, to an elder or an official: buongiorno or buonasera, Lei, mi scusi, per favore, arrivederci.',
      'With a classmate or friend: ciao, come va?, tutto bene?, ci vediamo, a dopo.',
      'An older person may say tu to you; you keep Lei until invited. The worst mistake is no greeting at all.',
    ],
    words: [
      { term: 'scusi', means: 'excuse me, sorry (Lei)', say: 'SKOO-zee' },
      { term: 'scusa', means: 'sorry, excuse me (tu)', say: 'SKOO-zah' },
      { term: 'per favore', means: 'please', say: 'pehr fah-VOH-reh' },
      { term: 'come va?', means: 'how’s it going?', say: 'KOH-meh VAH' },
      { term: 'tutto bene?', means: 'all good?', say: 'TOOT-toh BEH-neh' },
      { term: 'molto piacere', means: 'very pleased to meet you', say: 'MOHL-toh pyah-CHEH-reh' },
      { term: 'signora', means: 'ma’am, Mrs.', say: 'see-NYOH-rah' },
      { term: 'signore', means: 'sir', say: 'see-NYOH-reh' },
      { term: 'salve', means: 'hello (neutral)', say: 'SAHL-veh' },
      { term: 'a dopo', means: 'see you later', say: 'ah DOH-poh' },
    ],
    homework: {
      deed: 'Script three Italian greetings and record each one aloud',
      how: '1. Pick three real people from your week: someone you would call tu, someone you would call Lei, and one in between. 2. For each, write the full exchange in Italian: the greeting for the hour, how are you, a reply, goodbye. 3. Mark tu or Lei beside each. 4. Read all three aloud and record yourself on your phone. 5. Listen back and fix one thing. Keep the page and the recording.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ital101-7',
    title: 'Essere in action: questions, yes, no and groups',
    minutes: 13,
    goals: [
      'Ask and answer yes-or-no questions with essere',
      'Say who someone is, or is not, for one person or a group',
      'Make an adjective agree with a man, a woman or a group',
    ],
    steps: [
      {
        say: 'Buongiorno! Essere is in nearly every sentence about who and what people are. Today you run through it until it comes without thinking.',
        board: {
          title: 'ITAL 101 · Lesson 7: Essere at work',
          lines: [
            'Questions: Sei americano?',
            'Sì / No, non sono…',
            'Groups: siamo, siete, sono',
            'Agreement: -o, -a, -i, -e',
          ],
        },
      },
      { say: 'A question in Italian needs no special word. The words stay the same, and only your voice rises at the end: Sei americano?' },
      {
        say: 'Listen for that rise. Without it, “Sei americano” is a statement. The words do not change, only the melody. Here are four pairs to say aloud.',
        board: {
          title: 'Questions and answers',
          lines: [
            'Sei americano?   Sì, sono americano.',
            'Sei americana?   No, non sono americana. Sono canadese.',
            'È italiano, Marco?   Sì, è italiano.',
            'Lei è di Roma?   No, non sono di Roma.',
          ],
        },
      },
      { say: 'Notice that sì has an accent. Without it, si means “himself” or “herself,” as in come si chiama. And non goes straight before the verb: non sono.' },
      { phrase: { text: 'Sei americano? Sì, sono americano.', say: 'SEH-ee ah-meh-ree-KAH-noh? SEE, SOH-noh ah-meh-ree-KAH-noh', means: 'Are you American? Yes, I am.' } },
      { phrase: { text: 'È italiano, Marco? Sì, è italiano.', say: 'EH ee-tah-LYAH-noh, MAR-koh? SEE, EH ee-tah-LYAH-noh', means: 'Is Marco Italian? Yes, he is.' } },
      { phrase: { text: 'No, non sono americano.', say: 'NOH, nohn SOH-noh ah-meh-ree-KAH-noh', means: 'No, I am not American.' } },
      { speak: { text: 'Sì, sono americana.', say: 'SEE, SOH-noh ah-meh-ree-KAH-nah', means: 'Yes, I am American. (a woman)' } },
      {
        say: 'Now groups. When you talk about more than one person, the endings change. Americano becomes americani, and americana becomes americane.',
        board: {
          title: 'Groups',
          lines: [
            'siamo americani   (we, men or a mixed group)',
            'siamo americane   (we, all women)',
            'siete italiani?   (you all)',
            'sono italiane   (they, all women)',
            'Mixed group, even one man: the -i form',
          ],
        },
      },
      { say: 'If even one man is in a group, the group is masculine plural. Adjectives in -e, like canadese, become -i for any group, men or women: canadesi.' },
      { phrase: { text: 'Siamo americani. Siete italiane?', say: 'SYAH-moh ah-meh-ree-KAH-nee. SYEH-teh ee-tah-LYAH-neh', means: 'We are American. Are you (all) Italian?' } },
      { speak: { text: 'No, non sono italiano. Sono americano.', say: 'NOH, nohn SOH-noh ee-tah-LYAH-noh. SOH-noh ah-meh-ree-KAH-noh', means: 'No, I am not Italian. I am American.' } },
      { speak: { text: 'Siamo canadesi.', say: 'SYAH-moh kah-nah-DEH-zee', means: 'We are Canadian.' } },
      {
        check: {
          ask: 'Anna and Giulia are both Italian. How do you say “They are Italian”?',
          replies: ['Sono italiani.', 'Sono italiane.', 'Siamo italiane.', 'Sono italiano.'],
          right: 1,
          why: 'Two women, so the ending is -e: italiane. Sono means “they are” here. Siamo is “we are,” and italiano is for one man.',
        },
      },
      { say: 'Names can fool you. In Italy, Andrea is a man’s name, and so are Luca, Mattia and Nicola. So you say Andrea è italiano. Do not guess from the ending.' },
      { say: 'The accent also matters. È is “is,” and e is “and.” Marco e Anna sono italiani, but Marco è italiano. Typing without the accent changes the meaning.' },
      { say: 'In a long sentence the verb is your anchor. Find it first (sono, è, siamo), and the person and the ending follow from it.' },
      { say: 'Two small helpers. Anche means “also”: Anch’io sono americano, me too. And ma means “but”: Marco è italiano, ma non è di Roma.' },
      {
        say: 'To pick the right form, ask three questions every time. They choose the verb and the ending in under a second.',
        board: {
          title: 'Three questions',
          lines: [
            '1. Who? io, tu, lui, lei, noi, voi, loro',
            '2. How many? One person, or a group?',
            '3. Man, woman or mixed? Choose -o, -a, -i or -e',
            'Then: sono, sei, è, siamo, siete, sono',
          ],
        },
      },
      {
        check: {
          ask: 'Andrea is an Italian man. How do you say “Andrea is Italian”?',
          replies: ['Andrea è italiana.', 'Andrea sono italiano.', 'Andrea sei italiano.', 'Andrea è italiano.'],
          right: 3,
          why: 'Andrea is a man’s name in Italy, so the adjective ends in -o. È is the he/she form. Sono and sei belong to “I” and “you.”',
        },
      },
      { say: 'Let us put it to work at the market stall, where Signora Ornella meets a great many tourists and asks them everything.' },
      {
        lab: {
          title: 'Tourists at the stall',
          at: 2,
          intro: 'Back at the market. Two young women, tourists, stop at the stall, and Ornella asks questions. Help answer, in Italian.',
          steps: [
            {
              do: 'Ornella asks the pair: “Siete americane?”',
              ask: 'Both are from Texas. What do they answer?',
              replies: ['Sì, siamo americane.', 'Sì, sono americane.', 'Sì, siete americani.'],
              right: 0,
              why: 'They speak about themselves, “we,” so siamo, and two women take -e: americane. Sono would mean “they are.”',
            },
            {
              do: 'She asks the man with them: “E Lei, è americano?”',
              ask: 'He is Canadian. What does he say?',
              replies: ['No, non è americano. È canadese.', 'No, non sono americano. Sono canadese.', 'Sì, sono canadese.'],
              right: 1,
              why: 'He speaks about himself, so sono. Non goes before the verb, and canadese is the same for a man or a woman.',
            },
            { do: 'She asks about a friend: “Andrea è tuo amico?”', see: 'You nod: “Sì, è un amico.” Remember that Andrea is a man’s name in Italy, so any adjective about him would end in -o.' },
            {
              do: 'You introduce your group to Ornella',
              ask: 'Two women and one man, all American. How do you say “We are American”?',
              replies: ['Siamo americani.', 'Siamo americane.', 'Sono americani.'],
              right: 0,
              why: 'A mixed group takes the masculine plural, americani. Siamo is “we are.” Sono would be “they are.”',
            },
          ],
          record: 'Write the four answers again in your own words, once with a woman, once with a man and once with a group.',
          after: 'Bravissimo! Every person, number and gender, from one small verb. That is a lot of grammar done.',
        },
      },
      { translate: { ask: 'Write in Italian: Are you Italian? (tu, to a woman)', accept: ['Sei italiana?'], hint: 'sei + the feminine nationality' } },
      { translate: { ask: 'Write in Italian: We are not American. (all women)', accept: ['Non siamo americane.'], hint: 'non goes before the verb' } },
      {
        listen: {
          text: 'Sono canadesi.',
          ask: 'Who is the speaker talking about?',
          replies: ['Herself: she is Canadian', 'A group: they are Canadian', 'You: you are Canadian'],
          right: 1,
          why: 'The -i ending means more than one person, so sono is “they are.” For one person it would be canadese, with -e.',
        },
      },
      {
        note: {
          prompt: 'Write four sentences about four people you know: name, nationality and city. Use è, sono and one non.',
          example: 'Marco è italiano. Anna e io siamo americani. Mia amica non è di Roma, è di Milano.',
        },
      },
      { pause: 'Domande? Any questions about groups or agreement? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'A yes-or-no question has the same words as a statement; only the voice rises. Answer with sì or no, and put non before the verb.',
      'For a group: siamo, siete, sono, with -i for men or a mixed group and -e for all women. Adjectives in -e become -i.',
      'Ask three questions to choose the form: who, how many, man or woman.',
      'Do not guess gender from a name: Andrea, Luca, Mattia and Nicola are men’s names in Italy. And è (is) is not e (and).',
    ],
    words: [
      { term: 'sì', means: 'yes', say: 'SEE' },
      { term: 'no', means: 'no', say: 'NOH' },
      { term: 'ma', means: 'but', say: 'MAH' },
      { term: 'anche', means: 'also, too', say: 'AHN-keh' },
      { term: 'amico', means: 'friend (man)', say: 'ah-MEE-koh' },
      { term: 'amica', means: 'friend (woman)', say: 'ah-MEE-kah' },
      { term: 'italiano', means: 'Italian (man)', say: 'ee-tah-LYAH-noh' },
      { term: 'italiana', means: 'Italian (woman)', say: 'ee-tah-LYAH-nah' },
      { term: 'americani', means: 'Americans (men or mixed)', say: 'ah-meh-ree-KAH-nee' },
      { term: 'americane', means: 'Americans (women)', say: 'ah-meh-ree-KAH-neh' },
      { term: 'siete', means: 'you are (all of you)', say: 'SYEH-teh' },
      { term: 'loro', means: 'they', say: 'LOH-roh' },
    ],
    homework: {
      deed: 'Write and say eight Italian sentences about four people',
      how: '1. Choose four people you know, or characters from a show. 2. For each, write two sentences with essere: where the person is from and what nationality, one of them negative (non è…). 3. Include one group sentence (siamo, sono) and check every -o, -a, -i or -e ending. 4. Say all eight aloud and record them. 5. Look up any word you are unsure of in a dictionary. Keep the page and the recording.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ital101-8',
    title: 'Numbers in the wild: sums, prices and phone numbers',
    minutes: 13,
    goals: [
      'Do small sums and read prices in Italian at speed',
      'Say a street address and read back a phone number',
      'Check what you heard by reading it back digit by digit',
    ],
    steps: [
      {
        say: 'Buongiorno! Numbers are easy on a page and hard at speed. Today you train for speed: sums, prices, addresses and phone numbers.',
        board: {
          title: 'ITAL 101 · Lesson 8: Numbers at speed',
          lines: [
            'Sums: più, meno, fa',
            'Prices: €4,90 = quattro euro e novanta',
            'Addresses: via Dante 38',
            'Phone numbers, and reading them back',
          ],
        },
      },
      { say: 'Start with arithmetic, because it makes you think in Italian numbers instead of translating. Più is plus, meno is minus and fa means “makes.”' },
      {
        say: 'Say the whole sum aloud, then say the answer. Slow down on the tens, and watch the vowel drop before uno and otto: ventuno, trentotto.',
        board: {
          title: 'Sums',
          lines: [
            'tre più quattro fa sette',
            'dieci meno due fa otto',
            'venti più trenta fa cinquanta',
            'cento meno uno fa novantanove',
          ],
        },
      },
      { phrase: { text: 'Tre più quattro fa sette.', say: 'TREH pyoo KWAHT-troh FAH SEHT-teh', means: 'Three plus four makes seven.' } },
      { speak: { text: 'Dieci meno due fa otto.', say: 'DYEH-chee MEH-noh DOO-eh FAH OHT-toh', means: 'Ten minus two makes eight.' } },
      {
        check: {
          ask: 'Which sum is right?',
          replies: ['trenta più trenta fa novanta', 'quaranta meno dieci fa trenta', 'venti più venti fa trenta', 'dieci meno uno fa dieci'],
          right: 1,
          why: '40 − 10 = 30, so quaranta meno dieci fa trenta. 30 + 30 is sessanta, 20 + 20 is quaranta, and 10 − 1 is nove.',
        },
      },
      { say: 'Italian has a habit worth knowing: ventuno becomes ventun before a noun, so “ventun euro” is twenty-one euros, and “un euro” is one.' },
      { say: 'Do a few sums in your head each day, in line or on a walk. Say them in Italian and answer them before you stop. That builds speed faster than a list.' },
      {
        say: 'Now prices. Italians write a comma where Americans write a point, so €4,90 is not four hundred ninety. It is four euros and ninety cents.',
        board: {
          title: 'Prices',
          lines: [
            '€4,90 = quattro euro e novanta',
            '€12,50 = dodici euro e cinquanta',
            '€0,80 = ottanta centesimi',
            'Italians write the comma where Americans write the point',
          ],
        },
      },
      { say: 'Cents are the part people mishear. Quaranta and quattordici, cinquanta and quindici, sound alike at speed, so listen for the -anta ending.' },
      { say: 'At the till people often shorten it: quattro e novanta, with euro understood. Listen for the number, then the e, then the cents.' },
      { phrase: { text: 'Sette euro e novanta.', say: 'SEHT-teh EH-oo-roh eh noh-VAHN-tah', means: 'Seven euros ninety.' } },
      { speak: { text: 'Dodici euro e cinquanta.', say: 'DOH-dee-chee EH-oo-roh eh cheen-KWAHN-tah', means: 'Twelve euros fifty.' } },
      {
        check: {
          ask: 'A price tag says €7,90. How do you say it?',
          replies: ['settanta euro e nove', 'sette euro e novanta', 'sette e nove euro', 'settantanove euro'],
          right: 1,
          why: 'The comma separates euros from cents: sette euro e novanta. Settanta is 70, and settantanove is 79.',
        },
      },
      {
        say: 'An address puts the street first and the number after: via Dante, 38 is read via Dante, trentotto. Via means street.',
        board: {
          title: 'Addresses and phones',
          lines: [
            'via Dante 38 = via Dante, trentotto',
            'The street comes first, the number after',
            'piazza = square · corso = a main avenue',
            'Phone: tre-tre-quattro, uno-due-tre … (digits)',
          ],
        },
      },
      { say: 'For a phone number, do not translate in your head. Write each digit as you hear it, then read it all back, as a receptionist does.' },
      { phrase: { text: 'Un euro e venti, grazie.', say: 'oon EH-oo-roh eh VEHN-tee, GRAHT-tsyeh', means: 'One euro twenty, thanks.' } },
      { phrase: { text: 'Via Dante, trentotto.', say: 'VEE-ah DAHN-teh, trehn-TOHT-toh', means: 'Via Dante, number 38.' } },
      { speak: { text: 'Tre-tre-quattro, uno-due-tre.', say: 'TREH-TREH-KWAHT-troh, OO-noh-DOO-eh-TREH', means: 'Three-three-four, one-two-three.' } },
      {
        solve: {
          title: 'Coffee and a brioche',
          prompt: 'Il caffè costa un euro e venti. La brioche costa un euro e ottanta. How many euros in all (in tutto)? Type the number.',
          answer: 3,
          unit: 'euro',
          hints: ['Un euro e venti is €1.20, and un euro e ottanta is €1.80.', 'Add the euros, then the cents: 1 + 1 = 2, and 20 + 80 cents = a whole euro.'],
          solution: 'Un euro e venti = €1.20. Un euro e ottanta = €1.80. €1.20 + €1.80 = €3.00, so tre euro.',
          after: 'Right: tre euro, in tutto. A morning at an Italian bar costs about that.',
        },
      },
      {
        solve: {
          title: 'Add by ear',
          prompt: 'You hear: quarantasette più trentuno. Type the answer as a number in digits.',
          answer: 78,
          hints: ['Quarantasette is quaranta plus sette. Trentuno is trenta plus uno.', 'Forty-seven plus thirty-one: add the tens, then the units.'],
          solution: 'Quarantasette = 47. Trentuno = 31. 47 + 31 = 78, which is settantotto.',
          after: 'Settantotto, yes. Hearing the number before you translate it is the skill.',
        },
      },
      {
        solve: {
          title: 'Change at the till',
          prompt: 'The total is quattordici euro. You hand over venti euro. How many euros of change (il resto) do you get back? Type the number.',
          answer: 6,
          unit: 'euro',
          hints: ['Quattordici is 14 and venti is 20.', 'Change is what you handed over minus the total: 20 − 14.'],
          solution: 'Quattordici = 14. Venti = 20. 20 − 14 = 6, so il resto è sei euro.',
        },
      },
      { say: 'Good. Those three problems are what a cashier does all day: add, subtract and hear a number correctly. Now to the market stall.' },
      { say: 'Next we practice at the market stall. Prices are said fast there, with the euro half swallowed, and that is where your ear learns.' },
      {
        lab: {
          title: 'Ornella’s price signs',
          at: 2,
          intro: 'Come to the stall. Signora Ornella has chalked her prices on little signs, and she says them quickly. Read them, then catch them.',
          steps: [
            {
              do: 'Read the sign: pomodori, €2,40',
              ask: 'How does Ornella say it?',
              replies: ['due euro e quaranta', 'due euro e quattro', 'ventiquattro euro'],
              right: 0,
              why: 'The comma splits euros from cents: due euro e quaranta. Ventiquattro would be 24, and quattro alone is only 4.',
            },
            { do: 'Read the sign: limoni, €1,90', see: 'You say un euro e novanta. Ornella nods. Note un, not uno, before euro, and euro never takes an s in Italian.' },
            {
              do: 'She says: “Sono sei euro e cinquanta in tutto.”',
              ask: 'How much do you owe?',
              replies: ['€6.50', '€16.50', '€60.50'],
              right: 0,
              why: 'Sei is six, and e cinquanta adds fifty cents. Sedici would be sixteen, and sessanta sixty.',
            },
            { do: 'She writes her number on a bag: 3 4 8, 1 2 0, 5 6 7', see: 'You read it back digit by digit: tre-quattro-otto, uno-due-zero, cinque-sei-sette. She nods. Reading it back is how you catch your own errors.' },
          ],
          record: 'Write three prices from a menu or store sign, as an Italian would say them.',
          after: 'Bravo! You heard prices at speed and checked a phone number. That is a real skill.',
        },
      },
      { translate: { ask: 'Write in Italian (words): 8 + 12 = 20', accept: ['otto più dodici fa venti'], hint: 'più … fa …' } },
      { translate: { ask: 'Write in Italian: four euros fifty', accept: ['quattro euro e cinquanta'], hint: 'euro does not take an s' } },
      {
        listen: {
          text: 'Sono dodici euro e cinquanta.',
          ask: 'How much is it?',
          replies: ['€12.50', '€2.50', '€12.15'],
          right: 0,
          why: 'Dodici is twelve and cinquanta is fifty, so €12.50. Due would be two, and quindici is fifteen.',
        },
      },
      {
        note: {
          prompt: 'Write your age, a street number you know and the last four digits of a phone number you know well, all in Italian words.',
          example: 'Ho venti anni. Via Dante, trentotto. Il numero finisce con uno-due-nove-cinque.',
        },
      },
      { pause: 'Domande? Any questions about sums, prices or phone numbers? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Più, meno and fa let you say sums: tre più quattro fa sette. Practice them in your head every day.',
      'A price is read around the comma: €4,90 is quattro euro e novanta, and euro takes no s. At the till, “quattro e novanta” is enough.',
      'An address puts the street first, then the number: via Dante, trentotto. A phone number is read digit by digit.',
      'Always read a number back to check what you heard.',
    ],
    words: [
      { term: 'più', means: 'plus, more', say: 'PYOO' },
      { term: 'meno', means: 'minus, less', say: 'MEH-noh' },
      { term: 'fa', means: 'makes (in a sum)', say: 'FAH' },
      { term: 'in tutto', means: 'in all, in total', say: 'een TOOT-toh' },
      { term: 'resto', means: 'change (money back)', say: 'REH-stoh' },
      { term: 'prezzo', means: 'price', say: 'PREHT-tsoh' },
      { term: 'via', means: 'street', say: 'VEE-ah' },
      { term: 'numero', means: 'number', say: 'NOO-meh-roh' },
      { term: 'cellulare', means: 'mobile phone', say: 'chehl-loo-LAH-reh' },
      { term: 'totale', means: 'total', say: 'toh-TAH-leh' },
    ],
    homework: {
      deed: 'Keep an Italian price log: five real prices, said aloud and checked',
      how: '1. Open the website of an Italian shop or a restaurant menu online. 2. Copy five real prices, such as €3,50 or €12,90. 3. Write each one in Italian words, the way you would say it at the till. 4. Say all five aloud, then record yourself. 5. Add up two of the prices in Italian: “tre euro e cinquanta più due euro fa …”. Keep the page and the recording.',
      link: 'https://www.wordreference.com/iten/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ital101-9',
    title: 'Hospitality: welcoming an Italian guest at the front desk',
    minutes: 13,
    goals: [
      'Welcome a guest, ask for a reservation and have a name spelled',
      'Give a room number and a key the way a hotel does',
      'Leave a clear handoff note for the next shift',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit three is the working world. Each lesson gives you one real job situation, its documents, and the words to handle it.',
        board: {
          title: 'ITAL 101 · Lesson 9: Welcoming a guest',
          lines: [
            'The case: a hotel front desk at 6 p.m.',
            'Welcome, reservation, spelling the name',
            'Room number, key, ID: what you say',
            'The handoff note to the next shift',
          ],
        },
      },
      { say: 'The case: you work the front desk of a small U.S. hotel. A guest in her sixties arrives, Signora Bianchi. She speaks Italian and a little English.' },
      { say: 'Rule one in any such job: use Lei with a guest. A hotel is a formal place, and she is older and a stranger. It costs nothing, and it is expected.' },
      {
        say: 'You greet by the hour and add benvenuta for a woman. The word changes for a man, and again for a group. Then you ask for the booking.',
        board: {
          title: 'The welcome',
          lines: [
            'Buonasera! Benvenuta!   (one woman)',
            'Benvenuto! (one man) · Benvenuti! (a group)',
            'Ha una prenotazione?   Do you have a reservation?',
            'A che nome?   Under what name?',
          ],
        },
      },
      { phrase: { text: 'Buonasera! Benvenuta!', say: 'bwoh-nah-SEH-rah! behn-veh-NOO-tah', means: 'Good evening! Welcome!' } },
      { phrase: { text: 'Ha una prenotazione? A che nome?', say: 'AH OO-nah preh-noh-tah-TSYOH-neh? ah keh NOH-meh', means: 'Do you have a reservation? Under what name?' } },
      { say: 'Her name is a job in itself. If it is wrong on the booking, her key may not be there. So you ask how it is written, and spell it back.' },
      {
        say: 'Spelling back works best with the place names you learned in lesson 3. Say them slowly, and let her correct you if you have it wrong.',
        board: {
          title: 'Spelling a name',
          lines: [
            'Come si scrive?   How is it written?',
            'B come Bologna, I come Imola, A come Ancona',
            'N come Napoli, C come Como, H come hotel, I come Imola',
            '= Bianchi',
            'Read it back, then ask: “Va bene?”',
          ],
        },
      },
      { phrase: { text: 'Come si scrive?', say: 'KOH-meh see SKREE-veh', means: 'How is it written?' } },
      {
        check: {
          ask: 'The guest says her surname is “Esposito.” What do you ask first?',
          replies: ['Come si scrive?', 'Come sta?', 'Di dov’è?', 'Quanti anni ha?'],
          right: 0,
          why: 'Come si scrive? gets the spelling, which is what the booking needs. How she is or where she is from can wait, and her age is not your business.',
        },
      },
      {
        say: 'Now the room. Camera is room, chiave is key, and ecco means “here is.” Rooms past a hundred need the hundreds, which come in ITAL 103.',
        board: {
          title: 'Room and key',
          lines: [
            'Camera ventitré.   Room 23.',
            'Ecco la chiave.   Here is the key.',
            'Un documento, per favore.   An ID, please.',
            'Buona serata!   Enjoy your evening!',
          ],
        },
      },
      { phrase: { text: 'Camera ventitré. Ecco la chiave.', say: 'KAH-meh-rah vehn-tee-TREH. EHK-koh lah KYAH-veh', means: 'Room 23. Here is the key.' } },
      { speak: { text: 'Buonasera! Benvenuta!', say: 'bwoh-nah-SEH-rah! behn-veh-NOO-tah', means: 'Good evening! Welcome!' } },
      { say: 'Notice the order of a good welcome: greeting, reservation, name, key. Each step is one short sentence. Nobody expects a speech at a front desk.' },
      { say: 'A safety habit from real hotels: do not say a room number aloud in a lobby where others can hear. Write it on the key sleeve and slide it across.' },
      { say: 'If the guest speaks too fast, you already know what to do: Può ripetere, per favore? You learned it for the phone, and it works at a desk too.' },
      { say: 'Your hotel’s policy decides what ID it asks for and what it keeps. Follow it, and never read a guest’s details aloud to anyone else.' },
      {
        say: 'Last, the handoff. Real front desks leave the next shift a note in plain English with exactly the facts a colleague needs. Keep it short.',
        board: {
          title: 'Handoff note',
          lines: [
            'Guest: Signora Bianchi (B-I-A-N-C-H-I)',
            'Room 23, key given at 6:10 p.m.',
            'Speaks Italian and some English: use Lei, go slowly',
            'Asked for: a quiet room (done)',
            'Her room number was written, not said aloud',
          ],
        },
      },
      {
        check: {
          ask: 'Signora Bianchi’s room is 23. What is the safe way to give it to her?',
          replies: ['Say “ventitré” loudly across the lobby', 'Write it on the key sleeve and slide it across', 'Tell her husband, who is standing nearby', 'Post it on the board by the door'],
          right: 1,
          why: 'Writing it keeps the number from anyone listening. Saying it aloud, or posting it, tells strangers where a guest is sleeping.',
        },
      },
      {
        lab: {
          title: 'The front desk',
          at: 0,
          intro: 'Come to the demonstration table. It is set up as a hotel desk, with a bell and a key rack. Signora Bianchi has just come in. Welcome her.',
          steps: [
            {
              do: 'Greet her at 6 p.m.',
              ask: 'She is a woman in her sixties and a guest. What do you say?',
              replies: ['Ciao! Come stai?', 'Buonasera! Benvenuta!', 'Buongiorno, benvenuti!'],
              right: 1,
              why: 'Evening, one woman, a guest: buonasera, benvenuta. Ciao is for friends, and benvenuti is for a group.',
            },
            {
              do: 'Ask whether she has a booking',
              ask: 'Which question does that?',
              replies: ['Come si chiama?', 'Ha una prenotazione?', 'Quanti anni ha?'],
              right: 1,
              why: 'Ha una prenotazione? is the Lei question for a reservation. Come si chiama asks her name, which comes after.',
            },
            { do: 'She says “Bianchi.” Ask her to spell it', see: 'You say “Come si scrive?” She answers: “Bi, i, a, enne, ci, acca, i.” You write B-I-A-N-C-H-I and read it back with the place names. She smiles: “Esatto!” Exactly.' },
            {
              do: 'Give her the key for room 23',
              ask: 'What is the safe way?',
              replies: ['Say 23 loudly across the lobby', 'Write 23 on the sleeve and slide it across', 'Tell everyone who is waiting'],
              right: 1,
              why: 'Writing it keeps the number private. A room number said aloud tells every stranger in the lobby where she sleeps.',
            },
          ],
          record: 'Write the whole welcome in Italian in five lines.',
          after: 'Benissimo. She came in as a stranger and left with a key and a name spelled right. That is the job.',
        },
      },
      { speak: { text: 'Ha una prenotazione?', say: 'AH OO-nah preh-noh-tah-TSYOH-neh', means: 'Do you have a reservation?' } },
      { speak: { text: 'Camera ventitré. Ecco la chiave.', say: 'KAH-meh-rah vehn-tee-TREH. EHK-koh lah KYAH-veh', means: 'Room 23. Here is the key.' } },
      { translate: { ask: 'Write in Italian: Welcome! (to one woman)', accept: ['Benvenuta!'], hint: 'benve… and the woman’s ending' } },
      { translate: { ask: 'Write in Italian: Do you have a reservation?', accept: ['Ha una prenotazione?'], hint: 'ha + una + the word for reservation' } },
      {
        listen: {
          text: 'Ho una prenotazione. Mi chiamo Bianchi.',
          ask: 'What does she say?',
          replies: ['I have a reservation. My name is Bianchi.', 'I want a room. My name is Bianchi.', 'Where is the reservation? I am Bianchi.'],
          right: 0,
          why: 'Ho una prenotazione is “I have a reservation,” and mi chiamo Bianchi is her name. She is not asking for anything yet.',
        },
      },
      {
        note: {
          prompt: 'Write the handoff note for a guest you checked in: the name spelled out, the room, the language and anything asked.',
          example: 'Signor Esposito (E-S-P-O-S-I-T-O), room 14. Speaks little English: use short sentences. Asked for an early taxi.',
        },
      },
      { pause: 'Domande? Any questions about the desk, the spelling or the handoff? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Greet a guest by the hour with Lei and benvenuto, benvenuta or benvenuti, then ask: Ha una prenotazione? A che nome?',
      'Get a name right by asking Come si scrive?, then spell it back with the place names and ask Va bene?',
      'Give a room as camera + a number and the key as ecco la chiave; write the room number instead of saying it aloud.',
      'End a shift with a short handoff note: name spelled out, room, language, requests, and what you did.',
    ],
    words: [
      { term: 'benvenuta', means: 'welcome (to one woman)', say: 'behn-veh-NOO-tah' },
      { term: 'benvenuto', means: 'welcome (to one man)', say: 'behn-veh-NOO-toh' },
      { term: 'benvenuti', means: 'welcome (to a group)', say: 'behn-veh-NOO-tee' },
      { term: 'prenotazione', means: 'reservation', say: 'preh-noh-tah-TSYOH-neh' },
      { term: 'nome', means: 'name, first name', say: 'NOH-meh' },
      { term: 'camera', means: 'room (in a hotel)', say: 'KAH-meh-rah' },
      { term: 'chiave', means: 'key', say: 'KYAH-veh' },
      { term: 'ecco', means: 'here is, here are', say: 'EHK-koh' },
      { term: 'documento', means: 'ID, document', say: 'doh-koo-MEHN-toh' },
      { term: 'come si scrive?', means: 'how is it written?', say: 'KOH-meh see SKREE-veh' },
      { term: 'va bene?', means: 'is that all right?', say: 'vah BEH-neh' },
    ],
    homework: {
      deed: 'Write and rehearse a hotel welcome, a spelled surname and a handoff note',
      how: '1. Write a five-line Italian welcome for a guest: greeting for the hour, benvenuto/a/i, reservation, name, key. 2. Spell your own surname with Italian place names (for each letter, a city or town: A come Ancona, and so on) and write the list. 3. Write a four-line English handoff note for an invented guest. 4. Say the welcome and the spelling aloud and record yourself. Keep the page, the note and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ital101-10',
    title: 'Names and forms: entering Italian customers correctly',
    minutes: 13,
    goals: [
      'Read the fields of an Italian form and put each entry in its column',
      'Copy Italian names, accents and apostrophes exactly',
      'Store dates and phone numbers so a spreadsheet does not break them',
    ],
    steps: [
      {
        say: 'Buongiorno! Many first jobs with a language are not talking at all. They are careful work with names, forms and records. Today is one of those.',
        board: {
          title: 'ITAL 101 · Lesson 10: Records done right',
          lines: [
            'The case: a customer list in a spreadsheet',
            'Fields: cognome, nome, data di nascita …',
            'Accents, apostrophes and double surnames',
            'Dates and phone numbers that break',
          ],
        },
      },
      { say: 'The case: you work part time for a small importer of Italian food. You enter new customers from paper forms into Excel or Google Sheets.' },
      { say: 'Italian forms use Italian field names. You need to read them, because an entry in the wrong column is a real error that someone must fix later.' },
      {
        say: 'These five labels cover most forms. Learn them as you would learn road signs: by sight, so that you stop translating and just see them.',
        board: {
          title: 'Fields on an Italian form',
          lines: [
            'Cognome = surname · Nome = first name',
            'Data di nascita = date of birth',
            'Indirizzo = address · Città = town',
            'Telefono / Cellulare = phone / mobile',
            'Firma = signature',
          ],
        },
      },
      { phrase: { text: 'Cognome e nome, per favore.', say: 'koh-NYOH-meh eh NOH-meh, pehr fah-VOH-reh', means: 'Surname and first name, please.' } },
      { say: 'Italians put the surname first on lists and forms: “Rossi Maria” is Maria Rossi. Use the field’s label, not the order of a typed name, to decide.' },
      { say: 'In Italy a woman keeps her own surname by law when she marries. So a mother, father and daughter may have different surnames. That is not a mistake.' },
      {
        say: 'Now the rule that matters most: copy a name exactly as it is written. You are not the editor of anyone’s name. Here is what that means in practice.',
        board: {
          title: 'Respect the spelling',
          lines: [
            'Keep accents: Nicolò, Giosuè. Do not drop them',
            'Keep apostrophes: D’Angelo, Dell’Orto',
            'Keep spaces: De Luca, Di Marco, Del Bene',
            'Double surnames: keep both, in the order written',
            'Never “fix” a name: copy what is on the form',
          ],
        },
      },
      { say: 'To type an accent, hold the letter down on a phone. On a computer, add an Italian keyboard in your system settings. Do it once, and the errors stop.' },
      {
        check: {
          ask: 'The form says Cognome: De Luca. Nome: Andrea. Where does “De Luca” go?',
          replies: ['In the first-name column', 'In the surname column, as “De Luca”', 'Split: “De” in one column and “Luca” in another', 'Dropped, since “De” is only a small word'],
          right: 1,
          why: 'The label Cognome says it is the surname, and De Luca is one surname with a space. Splitting or dropping it changes the person’s name.',
        },
      },
      { phrase: { text: 'Qual è il suo numero di telefono?', say: 'kwahl EH eel SOO-oh NOO-meh-roh dee teh-LEH-foh-noh', means: 'What is your phone number? (Lei)' } },
      {
        say: 'Now the two things that break in a spreadsheet. First, dates. Italians write day, month, year, and a U.S. sheet reads month first.',
        board: {
          title: 'Dates and phone numbers',
          lines: [
            'Day, month, year: 05/11/1990 is 5 November',
            'A U.S. sheet reads it as May 11. Type 1990-11-05',
            'Landlines start with 0: 06 is Rome, 02 is Milan',
            'A number column drops that 0: set the column to Text',
            'Country code: +39 before the number',
          ],
        },
      },
      { say: 'And 25/11/1990 has no month 25, so a U.S. sheet leaves it as plain text. A column of mixed dates is a mess. Use year, month, day for every one.' },
      {
        check: {
          ask: 'The form says Data di nascita: 03/09/1985, written the Italian way. What do you type as year-month-day?',
          replies: ['1985-03-09', '1985-09-03', '1985-30-09', '09/03/1985'],
          right: 1,
          why: 'Italian order is day, month, year: 3 September 1985, so 1985-09-03. The first reply reads it as March 9, and the last repeats the confusion.',
        },
      },
      { say: 'A phone number is text, not a number. You never add two of them. A Text column keeps the 0 of a Rome number and the + of +39.' },
      { say: 'You also owe these customers privacy. Use the list for work only, share it as your employer says, and never paste it into a free online tool.' },
      {
        lab: {
          title: 'Cleaning the customer list',
          at: 0,
          intro: 'Come to the demonstration table. A paper form lies beside a laptop with a half-filled sheet. You are the one who finishes it.',
          steps: [
            {
              do: 'Read the form: Cognome: Dell’Orto',
              ask: 'Which entry in the surname column is correct?',
              replies: ['Dell’Orto', 'Dell Orto', 'Orto', 'Dellorto'],
              right: 0,
              why: 'Copy exactly what is written, apostrophe and capitals included. The others change the surname into something else.',
            },
            {
              do: 'Read: Data di nascita 12/03/1998',
              ask: 'An Italian form. What do you type as year-month-day?',
              replies: ['1998-12-03', '1998-03-12', '1998-03-21'],
              right: 1,
              why: '12/03 is day 12, month 03: 12 March. Year first, then month, then day: 1998-03-12.',
            },
            { do: 'Read: Telefono 06 5551 2345', see: 'You set the phone column to Text first, then type +39 06 5551 2345. The 0 stays. In a number column it would vanish, and the customer could never be called.' },
            {
              do: 'Read: Nome: Nicolò',
              ask: 'How do you enter it?',
              replies: ['Nicolò, with the accent kept', 'Nicolo, because accents confuse a sheet', 'Niccolò, since it sounds better', 'Nicola, the usual spelling'],
              right: 0,
              why: 'Copy what is on the form. A sheet stores accents without trouble, and changing a name, even politely, is an error.',
            },
          ],
          record: 'List the three rules you would tape to your monitor for this job.',
          after: 'Good. A clean sheet is invisible work, and it saves someone an angry phone call later.',
        },
      },
      { speak: { text: 'Cognome e nome, per favore.', say: 'koh-NYOH-meh eh NOH-meh, pehr fah-VOH-reh', means: 'Surname and first name, please.' } },
      { speak: { text: 'Qual è il suo numero di telefono?', say: 'kwahl EH eel SOO-oh NOO-meh-roh dee teh-LEH-foh-noh', means: 'What is your phone number? (Lei)' } },
      { speak: { text: 'Come si scrive il cognome?', say: 'KOH-meh see SKREE-veh eel koh-NYOH-meh', means: 'How is the surname written?' } },
      { phrase: { text: 'Data di nascita, indirizzo, firma', say: 'DAH-tah dee NAH-shee-tah, een-dee-REET-tsoh, FEER-mah', means: 'Date of birth, address, signature' } },
      { phrase: { text: 'Giorno, mese, anno', say: 'JOR-noh, MEH-zeh, AHN-noh', means: 'Day, month, year' } },
      { translate: { ask: 'Write in Italian: surname', accept: ['cognome', 'il cognome'], hint: 'cog… and a word ending in -nome' } },
      { translate: { ask: 'Write in Italian: date of birth', accept: ['data di nascita', 'la data di nascita'], hint: 'data di …' } },
      {
        listen: {
          text: 'Il mio cognome è De Luca.',
          ask: 'What did he say?',
          replies: ['My surname is De Luca.', 'My first name is Luca.', 'I am from De Luca.'],
          right: 0,
          why: 'Il mio cognome è De Luca: the surname is De Luca, written as two words. Nome would be the first name, and di is “from.”',
        },
      },
      {
        explain: {
          ask: 'Explain why you type a date as 1990-11-05 when an Italian customer writes 05/11/1990 on the form.',
          look: ['day', 'month', 'year', 'U.S.'],
          model: 'Italians write day, month, year, so 05/11/1990 is 5 November. A U.S. spreadsheet reads month first and would call it May 11. Typing year-month-day cannot be misread.',
        },
      },
      { pause: 'Domande? Any questions about forms, names or the spreadsheet traps? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Read the labels: cognome (surname), nome, data di nascita, indirizzo, telefono, cellulare, firma. The label decides the column.',
      'Copy names exactly: keep accents, apostrophes, spaces and double surnames. A woman keeps her own surname in Italy.',
      'Italian dates run day, month, year. Store them as year-month-day, so a U.S. spreadsheet cannot read them wrong.',
      'Store phones as text with +39 so the leading 0 survives, and keep customer data private.',
    ],
    words: [
      { term: 'cognome', means: 'surname', say: 'koh-NYOH-meh' },
      { term: 'data di nascita', means: 'date of birth', say: 'DAH-tah dee NAH-shee-tah' },
      { term: 'indirizzo', means: 'address', say: 'een-dee-REET-tsoh' },
      { term: 'telefono', means: 'telephone', say: 'teh-LEH-foh-noh' },
      { term: 'firma', means: 'signature', say: 'FEER-mah' },
      { term: 'modulo', means: 'form (to fill in)', say: 'MOH-doo-loh' },
      { term: 'giorno', means: 'day', say: 'JOR-noh' },
      { term: 'mese', means: 'month', say: 'MEH-zeh' },
      { term: 'anno', means: 'year', say: 'AHN-noh' },
      { term: 'suo', means: 'your (Lei form)', say: 'SOO-oh' },
    ],
    homework: {
      deed: 'Build a practice customer sheet of five invented Italian customers',
      how: '1. Open Excel or Google Sheets. 2. Make columns: Cognome, Nome, Data di nascita (year-month-day), Telefono. Set the Telefono column to Text. 3. Enter five INVENTED customers, not real people: include one D’Angelo, one De Luca, one name with an accent, one landline starting with 0 and one birth date you first write the Italian way (day/month/year) and then convert. 4. Add a sixth column, Controllo, and note which rule you applied to each tricky entry. 5. Write three sentences about what would have gone wrong without the rules. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ital101-11',
    title: 'On the phone and by email: a polite first contact',
    minutes: 13,
    goals: [
      'Open a phone call in Italian, say who you are and ask for help early',
      'Spell an email address aloud and read it back',
      'Write a short, polite business email and a voicemail script',
    ],
    steps: [
      {
        say: 'Buongiorno! A phone call or an email is how most work contact begins. Today you handle both, in Italian, politely and without panic.',
        board: {
          title: 'ITAL 101 · Lesson 11: Phone and email',
          lines: [
            'The case: a call, a voicemail, an email',
            'Pronto? and the polite opening',
            'Asking someone to repeat or slow down',
            'A formal email: Gentile … Cordiali saluti',
          ],
        },
      },
      { say: 'The case: you work in the office of a small U.S. business that buys from an Italian supplier. Today the supplier’s assistant calls.' },
      { say: 'Phone talk is harder than face to face, because you cannot see a face or point at anything. So lean on set phrases, and ask for help early, not late.' },
      {
        say: 'Italians answer the phone with “Pronto?”, which means “ready.” A caller says who they are first. Then say your limits, so the other person can adjust.',
        board: {
          title: 'Opening a call',
          lines: [
            'Pronto?   (answering the phone)',
            'Buongiorno, sono Anna Smith.   I’m Anna Smith.',
            'Parlo un po’ d’italiano.   I speak a little Italian.',
            'Parla inglese?   Do you speak English?',
          ],
        },
      },
      { phrase: { text: 'Pronto? Buongiorno, sono Anna Smith.', say: 'PROHN-toh? bwohn-JOR-noh, SOH-noh AHN-nah smeeth', means: 'Hello? Good morning, I’m Anna Smith.' } },
      { phrase: { text: 'Parlo un po’ d’italiano.', say: 'PAR-loh oon poh dee-tah-LYAH-noh', means: 'I speak a little Italian.' } },
      { say: 'Say your name early and your limits early. “Parlo un po’ d’italiano” is true and polite, and people slow down for it without being asked.' },
      {
        say: 'When you are lost, say so at once, with these four blocks. They are Lei forms, which suit a business call. Learn each as one piece, not word by word.',
        board: {
          title: 'When you are lost',
          lines: [
            'Può ripetere, per favore?   Can you repeat that?',
            'Più lentamente, per favore.   More slowly, please.',
            'Non capisco.   I don’t understand.',
            'Un momento, per favore.   One moment, please.',
          ],
        },
      },
      { phrase: { text: 'Può ripetere, per favore?', say: 'PWOH ree-PEH-teh-reh, pehr fah-VOH-reh', means: 'Can you repeat that, please?' } },
      { phrase: { text: 'Non capisco. Più lentamente, per favore.', say: 'nohn kah-PEE-skoh. PYOO lehn-tah-MEHN-teh, pehr fah-VOH-reh', means: 'I don’t understand. More slowly, please.' } },
      {
        check: {
          ask: 'A business contact speaks fast and you miss it. Which request is polite and correct?',
          replies: ['Ripeti, per favore!', 'Può ripetere, per favore?', 'Ripetere!', 'Come si scrive?'],
          right: 1,
          why: 'Può ripetere is the Lei form, right for business. Ripeti is tu, too familiar, and Come si scrive asks about spelling, not repeating.',
        },
      },
      { say: 'Spelling matters most for email addresses. Say chiocciola for @, which means “snail,” punto for the dot and trattino for a hyphen.' },
      {
        say: 'Read the address aloud in chunks, and then read it back to the other person. That is the habit that saves a lost order.',
        board: {
          title: 'An email address',
          lines: [
            'anna.smith@azienda.it',
            '= anna punto smith chiocciola azienda punto i-t (the letters)',
            'trattino = hyphen · trattino basso = underscore',
            'Use place names if a letter is unclear',
            'Read it back: “È corretto?”   Is that right?',
          ],
        },
      },
      { speak: { text: 'Anna punto smith chiocciola azienda punto it', say: 'AHN-nah POON-toh smeeth KYOHCH-choh-lah ah-DZYEHN-dah POON-toh EE TEE', means: 'anna dot smith at azienda dot it (the letters i, t)' } },
      {
        check: {
          ask: 'The address is mia.rossi@ditta.it. What do you say for the @?',
          replies: ['punto', 'trattino', 'chiocciola', 'via'],
          right: 2,
          why: 'Chiocciola, the snail, is the @. Punto is the dot, trattino is the hyphen, and via is a street.',
        },
      },
      { say: 'A voicemail is a short script: greet, give your name, say why you call, give your number slowly, thank them. Write it first, then read it.' },
      {
        say: 'Here is the shape of one. Notice that the number is read digit by digit, with a pause between groups, so the listener can write it down.',
        board: {
          title: 'Voicemail script',
          lines: [
            '“Buongiorno, sono Anna Smith.”',
            '“Chiamo per l’ordine.”   I’m calling about the order.',
            '“Il mio numero è …”   (digit by digit, slowly)',
            '“Grazie, arrivederci.”',
          ],
        },
      },
      { say: 'Now the email. In Italian business email the greeting is “Gentile” plus signora or signor and the surname, and the close is “Cordiali saluti.”' },
      {
        say: 'Keep it short: who you are, your limit and your number. A reader who sees Italian effort will usually answer kindly, in English if needed.',
        board: {
          title: 'A formal email',
          lines: [
            'Gentile Signora Bianchi,',
            'Buongiorno. Mi chiamo Anna Smith.',
            'Parlo un po’ d’italiano. Il mio numero è …',
            'Cordiali saluti,',
            'Anna Smith',
          ],
        },
      },
      {
        check: {
          ask: 'Which closing is right for a formal business email?',
          replies: ['Ciao ciao!', 'Cordiali saluti,', 'Buonanotte,', 'A dopo!'],
          right: 1,
          why: 'Cordiali saluti is the standard polite close. Ciao and a dopo are for friends, and buonanotte is a bedtime goodbye.',
        },
      },
      {
        lab: {
          title: 'The call from the supplier',
          at: 0,
          intro: 'Come to the demonstration table. A desk phone sits there, and the supplier’s assistant is on the line. Handle the call the way an office would.',
          steps: [
            {
              do: 'Call her back. She says “Pronto?”',
              ask: 'How do you begin?',
              replies: ['Buongiorno, sono Anna Smith.', 'Ciao! Come stai?', 'Arrivederci, signora.'],
              right: 0,
              why: 'Greet by the hour and give your name, with Lei. Ciao is for friends, and arrivederci ends a call rather than starting one.',
            },
            {
              do: 'She speaks very fast',
              ask: 'Which phrase is polite?',
              replies: ['Più lentamente, per favore.', 'Ripeti più lentamente.', 'Parli troppo!'],
              right: 0,
              why: 'Più lentamente, per favore, is polite and works for anyone. Ripeti is tu, and “you talk too much” is rude in any language.',
            },
            { do: 'Ask her to spell her email address', see: 'You say “Come si scrive l’indirizzo e-mail?” She answers: “Chiara punto rossi chiocciola azienda punto it.” You write chiara.rossi@azienda.it and read it back. She says: “Esatto.”' },
            {
              do: 'Give her your number: 3 3 3, 1 2 3, 4 5 6 7',
              ask: 'How do you say it?',
              replies: ['Digit by digit, with pauses: tre-tre-tre, uno-due-tre …', 'As one huge number, in words', 'Very fast, so she hears it once'],
              right: 0,
              why: 'Digits, slowly, with pauses between groups, so she can write it. A giant number or a fast one is how digits get lost.',
            },
          ],
          record: 'Write your voicemail in Italian, in five lines.',
          after: 'Bravo. A name, a limit, a request, a number and a thank you: that is a call in any language.',
        },
      },
      { speak: { text: 'Buongiorno, sono Anna Smith.', say: 'bwohn-JOR-noh, SOH-noh AHN-nah smeeth', means: 'Good morning, I’m Anna Smith.' } },
      { speak: { text: 'Parlo un po’ d’italiano.', say: 'PAR-loh oon poh dee-tah-LYAH-noh', means: 'I speak a little Italian.' } },
      { translate: { ask: 'Write in Italian: I speak a little Italian.', accept: ['Parlo un po’ d’italiano.', 'Parlo un po d italiano', 'Parlo un po di italiano', 'Parlo poco italiano'], hint: 'parlo + un po’ …' } },
      { translate: { ask: 'Write in Italian: Can you repeat that, please? (Lei)', accept: ['Può ripetere, per favore?', 'Puo ripetere, per favore?'], hint: 'può + a verb that starts with “rip”' } },
      {
        listen: {
          text: 'Più lentamente, per favore.',
          ask: 'What is the speaker asking for?',
          replies: ['To repeat it', 'To speak more slowly', 'To spell it', 'To wait a moment'],
          right: 1,
          why: 'Più lentamente is “more slowly.” Repeat would be ripetere, spell would be scrivere, and wait would be un momento.',
        },
      },
      {
        note: {
          prompt: 'Write your own email address as you would say it aloud in Italian, using punto, chiocciola and trattino where they fit.',
          example: 'mario punto rossi chiocciola esempio punto com',
        },
      },
      { pause: 'Domande? Any questions about calls, spelling an address or the email? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Open a call with a greeting, your name and your limit: Buongiorno, sono … Parlo un po’ d’italiano. Parla inglese?',
      'Ask for help early, in Lei: Può ripetere, per favore? Più lentamente, per favore. Non capisco. Un momento, per favore.',
      'Say an email address with punto, chiocciola and trattino, and read it back: È corretto?',
      'A formal email begins Gentile Signora/Signor + surname and ends Cordiali saluti. A voicemail is a short script with the number read slowly.',
    ],
    words: [
      { term: 'pronto', means: 'hello (on the phone)', say: 'PROHN-toh' },
      { term: 'ripetere', means: 'to repeat', say: 'ree-PEH-teh-reh' },
      { term: 'lentamente', means: 'slowly', say: 'lehn-tah-MEHN-teh' },
      { term: 'capisco', means: 'I understand', say: 'kah-PEE-skoh' },
      { term: 'momento', means: 'moment', say: 'moh-MEHN-toh' },
      { term: 'chiocciola', means: 'the @ sign (snail)', say: 'KYOHCH-choh-lah' },
      { term: 'punto', means: 'dot, period', say: 'POON-toh' },
      { term: 'trattino', means: 'hyphen', say: 'traht-TEE-noh' },
      { term: 'gentile', means: 'dear (in a formal letter), kind', say: 'jehn-TEE-leh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kor-DYAH-lee sah-LOO-tee' },
    ],
    homework: {
      deed: 'Draft a voicemail and a formal email in Italian, and record the voicemail',
      how: '1. Choose an invented situation: you are calling an Italian supplier about an order. 2. Write a five-line voicemail script: greeting, your name, why you call, your number (use a made-up one), thanks. 3. Write a four-line formal email to “Signora Bianchi” with Gentile, your name, your limit and Cordiali saluti. 4. Say the voicemail aloud and record it, then listen back and slow it down if the number rushed. 5. Send the email to yourself as a test. Keep the script, the email and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ital101-12',
    title: 'Translating with tools, and knowing their limits',
    minutes: 13,
    goals: [
      'Use a translator and a dictionary together, and check what they give you',
      'Spot the usual errors: a wrong number, a wrong tone, a changed name',
      'Know when only a qualified interpreter will do, and say so at work',
    ],
    steps: [
      {
        say: 'Buongiorno! At work, a beginner and a translation app are a strong team, as long as the beginner checks the app. Today is about that checking.',
        board: {
          title: 'ITAL 101 · Lesson 12: Tools and their limits',
          lines: [
            'The case: a sign for an Italian tour group',
            'Machine translators: what they do well',
            'Checking: back-translation, dictionary, a person',
            'When you must use a qualified interpreter',
          ],
        },
      },
      { say: 'The case: your manager wants a welcome sign for an Italian tour group arriving Saturday. You know a little Italian, so you use tools and check them.' },
      { say: 'Machine translators, such as Google Translate and DeepL, are good at short, common phrases. They are weaker with tone, names and context.' },
      { say: 'A dictionary, such as WordReference, shows meanings and examples from real speakers. Use the translator for a draft and the dictionary to test it.' },
      {
        say: 'Here is a workflow you can follow every time. It takes five minutes, and it catches most of what goes wrong with a translation.',
        board: {
          title: 'A safe workflow',
          lines: [
            '1. Write the English clearly and short',
            '2. Run the translator for a draft',
            '3. Look up each key word in a dictionary',
            '4. Translate it back to English and compare',
            '5. Ask a person who speaks Italian, if you can',
          ],
        },
      },
      { say: 'Short input gives better output. “Welcome to our group tour!” is a good input. A long sentence with a joke in it is not. Cut it first.' },
      { say: 'Here is a real catch. A sign to a group needs the plural, benvenuti. A tool may give benvenuto, which welcomes one man. Your Italian can spot that.' },
      {
        say: 'These few words cover most signs. Learn them, and you will recognize what a tool should give back.',
        board: {
          title: 'Words for a sign',
          lines: [
            'Benvenuti!   Welcome! (to a group)',
            'Aperto = open · Chiuso = closed',
            'Entrata = entrance · Uscita = exit',
            'Buon viaggio!   Have a good trip!',
          ],
        },
      },
      { phrase: { text: 'Benvenuti! Buon viaggio!', say: 'behn-veh-NOO-tee! bwohn VYAHJ-joh', means: 'Welcome! Have a good trip!' } },
      { phrase: { text: 'Aperto. Chiuso.', say: 'ah-PEHR-toh. KYOO-zoh', means: 'Open. Closed.' } },
      { phrase: { text: 'Entrata. Uscita.', say: 'ehn-TRAH-tah. oo-SHEE-tah', means: 'Entrance. Exit.' } },
      {
        check: {
          ask: 'A tool translates a sign for a group of ten as “Benvenuto!” What is wrong?',
          replies: ['Nothing: it is the standard form', 'It is singular and masculine: a group needs “Benvenuti!”', 'It should be “Benvenuta!” for everyone', 'It is spelled with an extra h'],
          right: 1,
          why: 'The -o ending welcomes one man. A group takes the plural, benvenuti. The tool could not see how many people were coming.',
        },
      },
      { say: 'Tone is the next catch. A tool may use tu where a hotel or shop would use Lei. For a note to a guest, the polite Lei form is the safe choice.' },
      { say: 'Some tools, DeepL among them, let you choose a formal or informal style. If yours does, choose formal for customers, and check what it did.' },
      { say: 'Names and places are not translated. Signora Bianchi stays Bianchi, and a street stays via Roma. A tool that changes a name has made an error.' },
      { say: 'Free online tools may keep what you paste. So never paste a customer’s private details: a birth date, a medical note or a contract.' },
      {
        say: 'Now the hard limit. Some jobs are not for a beginner and not for an app. Say so, clearly. It protects the customer, and it protects you.',
        board: {
          title: 'When a tool is not enough',
          lines: [
            'Medical, legal, safety and money matters: no apps',
            'Use a qualified interpreter, not a beginner',
            'A beginner who tries can cause real harm',
            'Say so: “Serve un interprete.”   An interpreter is needed.',
          ],
        },
      },
      { say: 'This is also honesty at work. Tell your manager what you can do well, such as a sign or a greeting, and what you cannot, such as a contract.' },
      {
        check: {
          ask: 'A guest hands you a doctor’s note in Italian and you must understand it. What is the right move?',
          replies: ['Paste it into a free translator and act on it', 'Trust your first-year Italian', 'Ask for a qualified interpreter, or call the guest’s own doctor', 'Skip it, since it is probably fine'],
          right: 2,
          why: 'A medical note can hold doses and warnings. Only a qualified interpreter or the guest’s own doctor is safe, never a free app or a beginner.',
        },
      },
      { phrase: { text: 'Serve un interprete.', say: 'SEHR-veh oon een-TEHR-preh-teh', means: 'An interpreter is needed.' } },
      { speak: { text: 'Benvenuti! Buon viaggio!', say: 'behn-veh-NOO-tee! bwohn VYAHJ-joh', means: 'Welcome! Have a good trip!' } },
      { speak: { text: 'Aperto, chiuso, entrata, uscita.', say: 'ah-PEHR-toh, KYOO-zoh, ehn-TRAH-tah, oo-SHEE-tah', means: 'Open, closed, entrance, exit.' } },
      { speak: { text: 'Un interprete, per favore.', say: 'oon een-TEHR-preh-teh, pehr fah-VOH-reh', means: 'An interpreter, please.' } },
      { translate: { ask: 'Write in Italian: Welcome! (to a group)', accept: ['Benvenuti!'], hint: 'benve… and the plural ending' } },
      { translate: { ask: 'Write in Italian: Closed', accept: ['Chiuso', 'Chiuso.'], hint: 'It begins with chiu…' } },
      {
        listen: {
          text: 'Benvenuti! Buon viaggio!',
          ask: 'What does the sign say?',
          replies: ['Welcome! Have a good trip!', 'Open! Closed!', 'Entrance! Exit!'],
          right: 0,
          why: 'Benvenuti is “welcome” to a group, and buon viaggio wishes a good trip. Aperto and chiuso are open and closed.',
        },
      },
      {
        note: {
          prompt: 'Name one phrase you would trust a tool with and one you would not, and say why.',
          example: 'I would trust it with “Open.” I would not trust it with a doctor’s note, because a mistake could hurt someone.',
        },
      },
      {
        code: {
          title: 'Report to your manager',
          kind: 'write',
          prompt: 'Write a short report to your manager, in English, about the welcome sign. Say what you translated, how you checked it, one thing you are not sure of, and what you recommend.',
          starter: 'I translated the sign. It is fine.',
          tests: [
            { name: 'About 55 to 130 words', words: [55, 130] },
            { name: 'Says what the sign says (Benvenuti)', uses: 'Benvenuti', flags: 'i' },
            { name: 'Says how you checked it', uses: '\\b(checked|check|compared|verified)\\b', flags: 'i' },
            { name: 'Names one doubt', uses: '\\b(not sure|unsure|doubt|uncertain)\\b', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'One to three paragraphs', paragraphs: [1, 3] },
          ],
          hints: [
            'Start with what you translated and which tool gave the first draft.',
            'Say how you checked it: a dictionary, a back-translation, or a person. Name one thing you are not sure of.',
            'End with a recommendation, such as having a native speaker read the sign before it is printed.',
          ],
          solution: 'I translated “Welcome to our group tour!” as “Benvenuti!” using DeepL for the first draft. I checked the plural in WordReference, because a tool first gave me “Benvenuto,” which welcomes one man. I also translated it back into English and compared it with the original. I am not sure about the line “Have a good trip,” where I used “Buon viaggio!” I recommend that we ask a native Italian speaker to read the sign before we print it. I did not paste any customer details into the tool.',
          review: 'A good report is honest and specific: what was translated, how it was checked, one real doubt, and a clear recommendation. It should show the plural catch.',
          after: 'That is a report a manager can act on. It is short, it is honest about the doubt, and it says what to do next.',
        },
      },
      { pause: 'Domande? Any questions about translation tools or when to call an interpreter? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Use a translator for a short draft and a dictionary to test it. Translate it back to English to compare.',
      'Watch for the usual errors: singular for a group (benvenuto, not benvenuti), tu for Lei, and a changed name.',
      'Never paste customers’ private details into a free tool.',
      'For medical, legal, safety or money matters, use a qualified interpreter, and tell your manager what you can and cannot do.',
    ],
    words: [
      { term: 'benvenuti', means: 'welcome (to a group)', say: 'behn-veh-NOO-tee' },
      { term: 'aperto', means: 'open', say: 'ah-PEHR-toh' },
      { term: 'chiuso', means: 'closed', say: 'KYOO-zoh' },
      { term: 'entrata', means: 'entrance', say: 'ehn-TRAH-tah' },
      { term: 'uscita', means: 'exit', say: 'oo-SHEE-tah' },
      { term: 'buon viaggio', means: 'have a good trip', say: 'bwohn VYAHJ-joh' },
      { term: 'interprete', means: 'interpreter', say: 'een-TEHR-preh-teh' },
      { term: 'traduzione', means: 'translation', say: 'trah-doo-TSYOH-neh' },
      { term: 'dizionario', means: 'dictionary', say: 'deet-tsyoh-NAH-ryoh' },
    ],
    homework: {
      deed: 'Test a translator on five phrases and log where it helps and where it fails',
      how: '1. Choose five short English phrases you now know in Italian (a greeting, a question, a number, a sign). 2. Put each into a free translator and write down what it gives. 3. Compare each with what you learned, and mark it same, different but fine, or wrong. 4. Look up one doubtful word in a dictionary. 5. Write three sentences: where the tool helped, where it failed, and what you would still check by hand. Use no private information. Keep the table.',
      link: 'https://www.wordreference.com/iten/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ital101-13',
    title: 'Your project, step one: plan an Italian introduction pack',
    minutes: 12,
    goals: [
      'Choose a real listener and decide between tu and Lei',
      'List the ten sentences your introduction must say',
      'Write a checklist and a four-sitting schedule for the project',
    ],
    steps: [
      {
        say: 'Buongiorno! For the next four lessons you build one thing and keep it. Today is the plan, and a good plan makes four short sittings add up.',
        board: {
          title: 'ITAL 101 · Lesson 13: Plan the project',
          lines: [
            'The project: your Italian introduction pack',
            'A 60-second recording and a one-page card',
            'Choose who it is for, and tu or Lei',
            'A checklist, and four sittings in your calendar',
          ],
        },
      },
      { say: 'The pack is a 60-second recording of you introducing yourself in Italian, and a one-page card with the same words. It is yours to keep and to show.' },
      { say: 'It proves what you can do now. It is a script you can reuse with a language partner, and the first piece of a portfolio.' },
      {
        say: 'Planning comes first, because most projects fail at the first step, which never got written down. A good plan has five parts.',
        board: {
          title: 'A plan in five parts',
          lines: [
            '1. Who is it for? (decides tu or Lei)',
            '2. What must it say? (about ten sentences)',
            '3. How will you record it? (a phone, a quiet room)',
            '4. How will you know it is good? (a checklist)',
            '5. When is each step? (four sittings)',
          ],
        },
      },
      { say: 'Start with the listener. A tutor, a teacher or a host family is Lei. A language partner your age, or a friend, is tu. Choose one real person or group.' },
      { say: 'Real options: a classmate who speaks Italian, a teacher, or a language-exchange app such as Tandem. Read each app’s age rules and safety advice first.' },
      { say: 'Safety first. Share your first name and country, nothing more. Never give an address, school, schedule or full phone number to a stranger.' },
      {
        say: 'Now the content. These are the ten sentences, in the order a real introduction goes. You know every piece of them already.',
        board: {
          title: 'The ten sentences',
          lines: [
            '1. A greeting for the hour: Buongiorno / Buonasera',
            '2. Your name: Mi chiamo … Piacere!',
            '3. Where from: Sono di … Sono americano/a',
            '4. Your age: Ho … anni',
            '5. A limit and a goal: Parlo un po’ d’italiano. Studio italiano.',
          ],
        },
      },
      { say: 'The other five: your town, a thing you like, a question (E Lei, di dov’è?), thanks, goodbye. “Studio italiano” is a block; its verb is in ITAL 102.' },
      {
        check: {
          ask: 'Your listener is a tutor you have never met, about forty. Which opening fits?',
          replies: ['Ciao! Come stai?', 'Buongiorno, mi chiamo … Piacere.', 'Arrivederci!', 'Buonanotte, professoressa!'],
          right: 1,
          why: 'A stranger and a tutor call for Lei and the greeting for the hour, then your name. Ciao is too familiar, and the last two are goodbyes.',
        },
      },
      {
        say: 'Next, the checklist. You will use it in lesson 15, so write it now, and the goal is fixed before you begin. Five yes-or-no items are enough.',
        board: {
          title: 'My checklist',
          lines: [
            'Right greeting for the hour; tu or Lei held throughout',
            'Name, origin and age, with the right -o or -a',
            'Numbers and double letters said clearly',
            'About 60 seconds, with no long pauses',
            'Recorded in a quiet room, three whole takes',
          ],
        },
      },
      {
        check: {
          ask: 'You are a woman from Dallas. Which line is right for your script?',
          replies: ['Sono americano, di Dallas.', 'Sono americana, di Dallas.', 'Mi chiamo americana.', 'Sei americana, di Dallas.'],
          right: 1,
          why: 'Sono di Dallas gives your city and sono americana gives your nationality, in the -a form for a woman. Sei is “you are,” and mi chiamo is only for a name.',
        },
      },
      { say: 'Last, the schedule. Plan today, write and record in lesson 14, check in lesson 15, finish and send in lesson 16. Put each in your calendar now.' },
      { say: 'A plan on paper is already half done, and yours takes about twenty minutes. Write it in your own words, as the exercise asks, and keep it.' },
      { phrase: { text: 'Mi chiamo Anna. Piacere!', say: 'mee KYAH-moh AHN-nah. pyah-CHEH-reh', means: 'My name is Anna. Pleased to meet you!' } },
      { phrase: { text: 'Sono di Chicago. Sono americana.', say: 'SOH-noh dee shee-KAH-goh. SOH-noh ah-meh-ree-KAH-nah', means: 'I’m from Chicago. I’m American. (a woman)' } },
      { phrase: { text: 'Ho venti anni.', say: 'OH VEHN-tee AHN-nee', means: 'I am twenty years old.' } },
      { phrase: { text: 'Parlo un po’ d’italiano. Studio italiano.', say: 'PAR-loh oon poh dee-tah-LYAH-noh. STOO-dyoh ee-tah-LYAH-noh', means: 'I speak a little Italian. I study Italian.' } },
      { speak: { text: 'Buonasera! Mi chiamo Paul. Piacere!', say: 'bwoh-nah-SEH-rah! mee KYAH-moh pawl. pyah-CHEH-reh', means: 'Good evening! My name is Paul. Pleased to meet you!' } },
      { speak: { text: 'Sono di Boston. Sono americano.', say: 'SOH-noh dee BOH-stohn. SOH-noh ah-meh-ree-KAH-noh', means: 'I’m from Boston. I’m American. (a man)' } },
      { speak: { text: 'Grazie! A presto!', say: 'GRAHT-tsyeh! ah PREH-stoh', means: 'Thanks! See you soon!' } },
      { translate: { ask: 'Write in Italian: I study Italian.', accept: ['Studio italiano.', 'Studio l’italiano.'], hint: 'studio + the language' } },
      { translate: { ask: 'Write in Italian: I am twenty years old.', accept: ['Ho venti anni.', 'Ho vent’anni.'], hint: 'ho + venti + …' } },
      {
        listen: {
          text: 'Mi chiamo Chiara. Sono di Roma. Ho ventidue anni.',
          ask: 'How old is Chiara?',
          replies: ['12', '22', '20', '32'],
          right: 1,
          why: 'Ventidue is twenty plus two: 22. Dodici would be 12, venti is 20 and trentadue is 32.',
        },
      },
      {
        note: {
          prompt: 'Name the real person or group you will send your pack to, and say whether you will use tu or Lei, and why.',
          example: 'A tutor on a language app I have not met: Lei, until she invites me to use tu.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan in English, in one to three short paragraphs. Name your listener and tu or Lei, what the pack will say, how you will record it, your checklist and when you will do each sitting.',
          starter: 'I will make a video.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Says tu or Lei', uses: '\\b(tu|Lei)\\b' },
            { name: 'Says how you will record', uses: 'record', flags: 'i' },
            { name: 'Mentions a checklist', uses: 'checklist', flags: 'i' },
            { name: 'Says when', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|day|week|tonight|tomorrow)\\b', flags: 'i' },
            { name: 'One to three paragraphs', paragraphs: [1, 3] },
          ],
          hints: [
            'Start with who the pack is for and whether you will say tu or Lei to them.',
            'Then list what it says (greeting, name, where from, age, a limit and a goal) and how you will record it.',
            'End with your checklist and the days you will do each of the four sittings.',
          ],
          solution: 'My pack is for a tutor I have not met, so I will use Lei. It will say a greeting, my name, where I am from, my age, that I speak a little Italian and a question for her. I will record it on my phone in a quiet room, standing up, in three whole takes. My checklist covers the greeting and Lei, the endings, the numbers and double letters, the length and the recording. I will plan today, write and record on Wednesday, check and improve on Friday, and send it on Sunday.',
          review: 'A good plan names a real listener and tu or Lei, lists what the pack says, says how it will be recorded, has a checklist and gives dates for the four sittings.',
          after: 'That is a real plan: a person, a content list, a method, a standard and dates. Most projects start with less.',
        },
      },
      { pause: 'Domande? Any questions about the project, the listener or the plan? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'The project is an introduction pack: a 60-second recording and a one-page card, made in four sittings and kept.',
      'A plan has five parts: the listener (tu or Lei), the ten sentences, the way you will record, a checklist and a schedule.',
      'Choose one real listener, and share only your first name and country with strangers.',
      'Write the checklist before you begin, so you know what “good” means before you start.',
    ],
    words: [
      { term: 'progetto', means: 'project', say: 'proh-JEHT-toh' },
      { term: 'registrazione', means: 'recording', say: 'reh-jee-strah-TSYOH-neh' },
      { term: 'presentazione', means: 'introduction, presentation', say: 'preh-zehn-tah-TSYOH-neh' },
      { term: 'studio', means: 'I study', say: 'STOO-dyoh' },
      { term: 'lista', means: 'list', say: 'LEE-stah' },
      { term: 'prova', means: 'try, test', say: 'PROH-vah' },
      { term: 'insegnante', means: 'teacher', say: 'een-seh-NYAHN-teh' },
      { term: 'corretto', means: 'correct', say: 'kohr-REHT-toh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
    ],
    homework: {
      deed: 'Write your project plan, checklist and four-sitting schedule for the pack',
      how: '1. Choose your real listener (a tutor, a language partner, a teacher or a friend) and decide tu or Lei. 2. Write the five-part plan on one page: listener, ten sentences, recording method, checklist, schedule. 3. Put the four sittings in your calendar with dates. 4. Write the checklist as five yes-or-no lines you can tick later. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ital101-14',
    title: 'Your project, step two: write, say and record the first take',
    minutes: 13,
    goals: [
      'Turn your ten sentences into a short Italian script',
      'Read it aloud until it flows, and mark where you stumble',
      'Record three whole takes and keep the best',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you do the work: write the script, say it aloud, then record. In that order, because writing first removes most mistakes.',
        board: {
          title: 'ITAL 101 · Lesson 14: Write, say, record',
          lines: [
            'Turn the ten sentences into Italian',
            'Say them aloud until they flow',
            'Record three whole takes on your phone',
            'Keep the best, not the first',
          ],
        },
      },
      { say: 'The script is your safety net. With it written, you are not inventing Italian live, you are reading and saying something you have already checked.' },
      { say: 'Write short sentences, one idea each, with only the Italian you know. Do not translate a long English thought; choose a simple Italian one.' },
      {
        say: 'Here is a sample script. Every sentence is one you have already said in this class. Yours will have your own name and city.',
        board: {
          title: 'A sample script',
          lines: [
            'Buongiorno, mi chiamo Anna. Piacere!',
            'Sono di Chicago. Sono americana.',
            'Ho venti anni. Studio italiano.',
            'Parlo un po’ d’italiano.',
            'Grazie e a presto!',
          ],
        },
      },
      { say: 'That runs about twenty seconds. For sixty, add where you live, one thing you like (“Mi piace la pizza” is a block) and a question for you to ask.' },
      { say: 'A question at the end turns a speech into an introduction. Match your listener: E tu, di dove sei? for a friend, E Lei, di dov’è? for a tutor.' },
      { phrase: { text: 'E tu, di dove sei?', say: 'eh TOO, dee DOH-veh SEH-ee', means: 'And you, where are you from? (tu)' } },
      { phrase: { text: 'Quanti anni ha?', say: 'KWAHN-tee AHN-nee AH', means: 'How old are you? (Lei)' } },
      { phrase: { text: 'Grazie e a presto!', say: 'GRAHT-tsyeh eh ah PREH-stoh', means: 'Thanks and see you soon!' } },
      { phrase: { text: 'E Lei, di dov’è?', say: 'eh LEH-ee, dee doh-VEH', means: 'And you, where are you from? (Lei)' } },
      { say: 'Now read your script aloud, slowly, three times. Mark every spot where you stumble. Those need a simpler word or a slower pace.' },
      {
        say: 'Now recording. A phone is enough. These habits make the difference between a recording you can use and one you delete.',
        board: {
          title: 'How to record',
          lines: [
            'Quiet room, phone about a hand’s length from your mouth',
            'Stand and smile: it changes your voice',
            'Takes 1, 2 and 3: never stop to fix in the middle',
            'Slow down at numbers and double letters',
            'Keep the best take and name the file clearly',
          ],
        },
      },
      { say: 'Do not erase while recording. If you stumble, finish the take. Three whole takes teach you more than one perfect fragment.' },
      {
        check: {
          ask: 'You stumble in the middle of take one. What is the best move?',
          replies: ['Stop, delete it and start over each time', 'Finish the take, then record take two', 'Give up and write it in English instead', 'Speed up so nobody notices'],
          right: 1,
          why: 'Finish the take. A whole take shows you how the script flows, and you will record two more. Rushing makes the errors worse.',
        },
      },
      { say: 'One sound habit helps most: the held double letters and clean vowels from lesson 1. They matter more than a perfect accent.' },
      {
        check: {
          ask: 'You are twenty. Which line says your age in Italian?',
          replies: ['Sono venti anni.', 'Ho venti anni.', 'Ho venti anno.', 'Sei venti anni.'],
          right: 1,
          why: 'Italian has years: ho venti anni, “I have twenty years.” Sono is “I am,” sei is “you are,” and anni is the plural for years.',
        },
      },
      {
        say: 'Name every file at once. In lesson 15 you will have several versions, and a clear name is how you tell them apart.',
        board: {
          title: 'Name your files',
          lines: [
            'anna-introduzione-take1.m4a',
            'anna-introduzione-take2.m4a',
            'anna-introduzione-take3.m4a',
            'Script: anna-copione.txt',
            'Keep every take until the project is finished',
          ],
        },
      },
      { say: 'Keep the script beside you as you rehearse, but try the last read without looking. If you can say it from memory, the recording will sound like you.' },
      {
        lab: {
          title: 'Dress rehearsal with Beppe',
          at: 1,
          intro: 'Come to the espresso bar. Beppe has agreed to listen to your rehearsal, as a real person would. Run through your script and handle what happens.',
          steps: [
            {
              do: 'Say your greeting and your name',
              ask: 'It is 4 p.m. and Beppe is a stranger of forty. What opening fits?',
              replies: ['Ciao! Mi chiamo Anna.', 'Buonasera. Mi chiamo Anna. Piacere!', 'Buonanotte. Mi chiamo Anna.'],
              right: 1,
              why: 'Mid-afternoon is when buonasera begins, and a stranger gets the polite form. Ciao is too familiar, and buonanotte is for parting at night.',
            },
            { do: 'Say where you are from', see: 'You say “Sono di Chicago. Sono americana.” Beppe nods: “Chicago! Bella città.” Your -a ending matched you, and that is lesson 3 working without effort.' },
            {
              do: 'Beppe asks: “Quanti anni ha?”',
              ask: 'He is polite. You are twenty. What do you answer?',
              replies: ['Ho venti anni.', 'Sei venti anni.', 'Sono venti.'],
              right: 0,
              why: 'Ho venti anni, “I have twenty years.” Sei is “you are,” and Sono venti drops the years and the verb Italians use.',
            },
            {
              do: 'Beppe says: “Più lentamente, per favore.”',
              ask: 'What do you do?',
              replies: ['Slow down and say each held letter clearly', 'Say the same thing faster', 'Switch to English at once'],
              right: 0,
              why: 'He asked for slower, so give him slower, and your held letters and numbers will be clearer too. Faster and English both lose him.',
            },
          ],
          record: 'Write the one sentence Beppe made you slow down on.',
          after: 'Bravo. Rehearsing with a listener finds the weak spots before the recording does.',
        },
      },
      { speak: { text: 'Buonasera. Mi chiamo Anna. Piacere!', say: 'bwoh-nah-SEH-rah. mee KYAH-moh AHN-nah. pyah-CHEH-reh', means: 'Good evening. My name is Anna. Pleased to meet you!' } },
      { speak: { text: 'Sono di Chicago. Sono americana.', say: 'SOH-noh dee shee-KAH-goh. SOH-noh ah-meh-ree-KAH-nah', means: 'I’m from Chicago. I’m American. (a woman)' } },
      { speak: { text: 'E Lei, di dov’è?', say: 'eh LEH-ee, dee doh-VEH', means: 'And you, where are you from? (Lei)' } },
      { translate: { ask: 'Write in Italian: And you? Where are you from? (tu)', accept: ['E tu, di dove sei?', 'E tu? Di dove sei?'], hint: 'e tu + di dove + sei' } },
      { translate: { ask: 'Write in Italian: I am from Chicago and I am American. (a man)', accept: ['Sono di Chicago. Sono americano.', 'Sono di Chicago e sono americano.'], hint: 'sono di … + sono americano' } },
      {
        listen: {
          text: 'Quanti anni ha?',
          ask: 'What is she asking?',
          replies: ['Your age', 'Your name', 'Where you are from', 'The time'],
          right: 0,
          why: 'Quanti anni is “how many years,” and ha is the Lei form of “have”: how old are you? Your name would be come si chiama.',
        },
      },
      {
        note: {
          prompt: 'Write your full Italian script here: ten to twelve short sentences, ending with a question for your listener.',
          example: 'Buongiorno, mi chiamo Anna. Piacere! Sono di Chicago. Sono americana. Ho venti anni. … E Lei, di dov’è?',
        },
      },
      { pause: 'Domande? Any questions about writing, rehearsing or recording the script? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Write first, in short sentences with only the Italian you know; then read aloud three times and mark where you stumble.',
      'End with a question for your listener, in tu or Lei to match: E tu, di dove sei? / E Lei, di dov’è?',
      'Record three whole takes in a quiet room, standing, without stopping to fix; slow down at numbers and double letters.',
      'Name the files clearly and keep the best take.',
    ],
    words: [
      { term: 'copione', means: 'script', say: 'koh-PYOH-neh' },
      { term: 'registrare', means: 'to record', say: 'reh-jee-STRAH-reh' },
      { term: 'ascoltare', means: 'to listen', say: 'ah-skohl-TAH-reh' },
      { term: 'provare', means: 'to try, to rehearse', say: 'proh-VAH-reh' },
      { term: 'leggere', means: 'to read', say: 'LEHJ-jeh-reh' },
      { term: 'ad alta voce', means: 'aloud', say: 'ahd AHL-tah VOH-cheh' },
      { term: 'errore', means: 'mistake', say: 'ehr-ROH-reh' },
      { term: 'domanda', means: 'question', say: 'doh-MAHN-dah' },
    ],
    homework: {
      deed: 'Write your Italian script and record three whole takes of it',
      how: '1. Write your script: ten to twelve short Italian sentences, ending with a question for your listener. 2. Check each ending (-o or -a) and each number against lessons 3, 4 and 8. 3. Read it aloud three times and mark where you stumble. 4. Record three whole takes on your phone in a quiet room. 5. Choose the best, name the file clearly (your name, date, take) and keep all three. Keep the script and the files.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ital101-15',
    title: 'Your project, step three: check it and make it better',
    minutes: 13,
    goals: [
      'Check a recording against your checklist, twice: sound and sense',
      'Rank errors and fix the three that matter most',
      'Get feedback from a real listener and record an improved take',
    ],
    steps: [
      {
        say: 'Buongiorno! A first take is a draft. Professionals check against a list, rank the problems and fix the biggest first. Today you do the same.',
        board: {
          title: 'ITAL 101 · Lesson 15: Check and improve',
          lines: [
            'Listen back with the checklist',
            'Find the three biggest fixes',
            'Get one real listener’s feedback',
            'Re-record the best version',
          ],
        },
      },
      { say: 'Listen to your recording with the lesson 13 checklist beside you. Tick what is right and circle what is not. Do it twice: sound, then sense.' },
      {
        say: 'The two listens look for different things. Sound is your mouth. Sense is your grammar and manners. Note the time in the recording beside each error.',
        board: {
          title: 'Two listens',
          lines: [
            'Listen 1, sound: held letters, vowels, c and g, z',
            'Listen 2, sense: tu or Lei, -o or -a, numbers',
            'Mark each error with its time in the recording',
            'Then rank them: which three change meaning most?',
          ],
        },
      },
      { say: 'Rank the errors. A wrong ending or the wrong form of “you” matters more than a slightly off z. Fix what changes meaning or manners first.' },
      { say: 'A trick from translators: write your Italian back into English, word by word. If the English says something you did not mean, the Italian is wrong.' },
      {
        say: 'These are the errors that show up most in beginners’ introductions. Check your own script for each one before anyone else does.',
        board: {
          title: 'Common errors in introductions',
          lines: [
            '“Americano” said by a woman: it is americana',
            '“Buonanotte” as a daytime goodbye: say arrivederci',
            '“Ciao” to a tutor you have just met: buongiorno',
            '“Venti-uno”: one word, ventuno (ventun before anni)',
            'No pause at numbers and names: take a breath',
          ],
        },
      },
      {
        check: {
          ask: 'Your script has a wrong ending and a slightly off z. Which do you fix first?',
          replies: ['The z, because it is the most noticeable', 'The ending, because it changes meaning and agreement', 'Neither, since both are tiny', 'Both at once, in no order'],
          right: 1,
          why: 'The ending decides who you are and whether the grammar agrees. A z that is a little off is understood. Rank by what changes meaning or manners.',
        },
      },
      { say: 'Next, a real listener. Ask your person three questions. Did you understand my name and where I am from? What sounded unnatural? What would you change?' },
      { say: 'Take criticism as a gift, and write it down in their words. If a native speaker disagrees with you about a sound, trust them. Then say thank you.' },
      {
        check: {
          ask: 'A listener says: “You said buonanotte as a goodbye at noon.” What is the fix?',
          replies: ['Keep it, since it sounds nice', 'Say arrivederci or a presto', 'Say buongiorno as the goodbye', 'Say buonasera at noon'],
          right: 1,
          why: 'Buonanotte is for parting at night. At noon, goodbye is arrivederci, and a presto or a dopo fit friends. Buongiorno and buonasera are hellos.',
        },
      },
      { say: 'Re-record after fixing. Only the wrong lines need fresh practice, but record the whole script again, so the take runs smoothly from start to end.' },
      {
        say: 'Here is how to keep the evidence tidy, so you can see your own progress and show it later.',
        board: {
          title: 'Before and after',
          lines: [
            'Keep take 3 as “before” and the new take as “after”',
            'Write what you fixed in one line beside each file',
            'Date both files',
            'Replay them back to back',
          ],
        },
      },
      { say: 'Compare the old and the new take back to back. The difference is your evidence. Keep both files: a before and an after is worth showing later.' },
      { say: 'Time it. Under about seventy seconds is fine. If it runs long, cut a sentence rather than rushing. A calm sixty seconds beats a rushed ninety.' },
      {
        lab: {
          title: 'Checking someone else’s draft',
          at: 0,
          intro: 'Come to the demonstration table. Here is another student’s script and my notes. Check it the way you will check your own, and rank what you find.',
          steps: [
            {
              do: 'Read: “Ciao, mi chiamo Marco. Sono di Roma.” (to a tutor)',
              ask: 'He is speaking to a tutor he has just met. What is the first fix?',
              replies: ['Ciao should be Buongiorno', 'Mi chiamo should be Sono chiama', 'Roma needs an accent', 'Nothing is wrong'],
              right: 0,
              why: 'A tutor he has just met is a Lei person: buongiorno, not ciao. His name and city are fine, and Roma has no accent.',
            },
            {
              do: 'Read: “Io sono americana.” (Marco is a man)',
              ask: 'What is wrong?',
              replies: ['Io is not allowed', 'It should be americano', 'Sono should be è', 'Nothing is wrong'],
              right: 1,
              why: 'A man’s nationality ends in -o: americano. Io is allowed, though usually dropped, and sono is right for “I am.”',
            },
            {
              do: 'Read: “Ho venti-uno anni.”',
              ask: 'What is wrong?',
              replies: ['It is one word, and usually ventun: ho ventun anni', 'Ho should be Sono', 'Anni should be anno', 'Nothing is wrong'],
              right: 0,
              why: 'Compound numbers are written as one word, and ventuno usually shortens to ventun before anni. Ho is right, since Italian “has” years.',
            },
            { do: 'Rank the three fixes', see: 'You rank the greeting and the americano ending first, because they change manners and meaning, and the number’s spelling last. A listener forgives a small slip in spelling, but not a wrong form of address.' },
          ],
          record: 'Write the three biggest fixes your own recording needs, most important first.',
          after: 'Good. You can now see errors in someone else’s work, and that is how you will see them in yours.',
        },
      },
      { phrase: { text: 'È corretto?', say: 'EH kohr-REHT-toh', means: 'Is that correct?' } },
      { phrase: { text: 'Ho ventun anni.', say: 'OH vehn-TOON AHN-nee', means: 'I am twenty-one years old.' } },
      { phrase: { text: 'Arrivederci e grazie!', say: 'ahr-ree-veh-DEHR-chee eh GRAHT-tsyeh', means: 'Goodbye and thank you!' } },
      { phrase: { text: 'Buongiorno, mi chiamo Marco.', say: 'bwohn-JOR-noh, mee KYAH-moh MAR-koh', means: 'Good morning, my name is Marco.' } },
      { speak: { text: 'Buongiorno. Mi chiamo Marco. Piacere!', say: 'bwohn-JOR-noh. mee KYAH-moh MAR-koh. pyah-CHEH-reh', means: 'Good morning. My name is Marco. Pleased to meet you!' } },
      { speak: { text: 'Ho ventun anni.', say: 'OH vehn-TOON AHN-nee', means: 'I am twenty-one years old.' } },
      { speak: { text: 'Grazie! Arrivederci!', say: 'GRAHT-tsyeh! ahr-ree-veh-DEHR-chee', means: 'Thanks! Goodbye!' } },
      { translate: { ask: 'Write in Italian: Is that correct?', accept: ['È corretto?', 'E corretto?'], hint: 'è + a word that starts with cor…' } },
      { translate: { ask: 'Write in Italian: Good morning, I am Marco. (to a tutor)', accept: ['Buongiorno, sono Marco.', 'Buongiorno, mi chiamo Marco.'], hint: 'buongiorno + sono / mi chiamo' } },
      {
        listen: {
          text: 'Ho ventun anni.',
          ask: 'How old is the speaker?',
          replies: ['11', '21', '31', '12'],
          right: 1,
          why: 'Ventun is ventuno before a noun: 21. Undici is 11, trentun would be 31, and dodici is 12.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide which error in your recording to fix first, and why.',
          look: ['meaning', 'manners', 'ending', 'checklist'],
          model: 'I fix first what changes meaning or manners: a wrong -o or -a ending, or ciao to a tutor. Small sound slips, like a z that is a little off, come after, from the checklist.',
        },
      },
      { pause: 'Domande? Any questions about checking, ranking errors or getting feedback? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'Check your recording twice against your checklist: once for sound, once for sense. Note the time of each error.',
      'Rank errors by what they change: meaning and manners (endings, tu or Lei, greetings) before small sound slips.',
      'Ask a real listener three questions, write down what they say, trust a native speaker’s ear, and thank them.',
      'Re-record the whole script, compare before and after, and keep both files.',
    ],
    words: [
      { term: 'correggere', means: 'to correct', say: 'kohr-REHJ-jeh-reh' },
      { term: 'migliorare', means: 'to improve', say: 'mee-lyoh-RAH-reh' },
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
      { term: 'sbagliato', means: 'wrong', say: 'zbah-LYAH-toh' },
      { term: 'giusto', means: 'right, correct', say: 'JOO-stoh' },
      { term: 'prima', means: 'first, before', say: 'PREE-mah' },
      { term: 'dopo', means: 'after, afterward', say: 'DOH-poh' },
      { term: 'tempo', means: 'time', say: 'TEHM-poh' },
    ],
    homework: {
      deed: 'Check your recording against the checklist, get feedback and re-record',
      how: '1. Listen to your best take twice with your checklist: once for sound, once for sense. 2. Write the errors with their times, and rank the top three. 3. Ask one real listener (a tutor, a language partner or a teacher) the three questions from the lesson and write down their answers. 4. Fix your script and record a new whole take. 5. Compare the old and new takes, and keep both files and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ital101-16',
    title: 'Your project, step four: finish, show and describe it',
    minutes: 13,
    goals: [
      'Finish the pack as a final recording and a one-page card',
      'Send it to a real person with a short, polite message',
      'Describe your Italian honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Buongiorno! This is the last step. Today the pack is finished, shown to a real person, and described honestly, so it is useful beyond this game.',
        board: {
          title: 'ITAL 101 · Lesson 16: Finish and show',
          lines: [
            'The final recording and the one-page card',
            'Send it to a real person',
            'Name it on a résumé and in a portfolio',
            'Say it in an interview, then what is next',
          ],
        },
      },
      {
        say: 'Finished means two files: the final recording and a one-page card. The card holds your name, your script in Italian and its English meaning beside it.',
        board: {
          title: 'The one-page card',
          lines: [
            'Title: Mi presento — My introduction',
            'Your first name and the date',
            'The Italian script, line by line',
            'The English meaning beside each line',
            'One line: what you would improve next',
          ],
        },
      },
      { phrase: { text: 'Mi presento.', say: 'mee preh-ZEHN-toh', means: 'Let me introduce myself.' } },
      { say: 'Send it to the person you chose in lesson 13, with one sentence of context and one of thanks. A short message gets answered, and a long one gets lost.' },
      {
        say: 'Match the message to your listener: formal for a tutor, friendly for a partner. Here is the shape of it, in Italian, with what each line does.',
        board: {
          title: 'The message',
          lines: [
            'Gentile Signora … / Ciao …,   (Lei or tu)',
            'Mi presento: ecco la mia registrazione.',
            'Grazie per l’ascolto!   Thanks for listening!',
            'Cordiali saluti, / A presto,   (formal / friendly)',
          ],
        },
      },
      { phrase: { text: 'Ecco la mia registrazione.', say: 'EHK-koh lah MEE-ah reh-jee-strah-TSYOH-neh', means: 'Here is my recording.' } },
      { say: 'If you cannot send it to a person yet, the pack is still done. Keep it, record again in a month, and you will hear your own progress.' },
      { say: 'Now naming it honestly. On a résumé, claim what you can do, not what you hope. A beginner who says so is respected; a false claim is found out.' },
      {
        say: 'There is a standard scale for this, and employers know it. Use it with the things you can really do and the evidence you can really show.',
        board: {
          title: 'A résumé line',
          lines: [
            'Languages: Italian, beginner (A1)',
            'A1 is the lowest of six levels, A1 to C2',
            'Can: greet, introduce myself, give numbers and prices',
            'Evidence: a recorded self-introduction, on request',
            'Do not write “fluent” for what you cannot yet do',
          ],
        },
      },
      { say: 'The scale is the Common European Framework: six levels, A1 to C2. Real certificates exist, such as CILS, CELI and PLIDA, each with its own levels.' },
      {
        check: {
          ask: 'Which résumé line is honest for you after this class?',
          replies: ['Italian: fluent', 'Italian: beginner (A1), can introduce myself and give numbers', 'Italian: native-level', 'Italian: studied, so I can translate contracts'],
          right: 1,
          why: 'It claims what you can do and no more. Fluent and native-level are false, and translating contracts is a professional skill that needs far more.',
        },
      },
      { say: 'In a portfolio, show the card and the recording together, with tidy file names. A reviewer should not have to guess what they are about to hear.' },
      { say: 'In an interview, tell it as a story in three beats: what you set out to do, what you did, and what you would do better. Thirty seconds is plenty.' },
      {
        say: 'Here is a thirty-second answer in four beats. Replace the details with your own, and say it aloud twice, so it sounds like you.',
        board: {
          title: 'A thirty-second answer',
          lines: [
            'Set out: “I wanted to introduce myself in Italian.”',
            'Did: “I planned it, recorded three takes, fixed three errors.”',
            'Learned: “I check my work with a list and a listener.”',
            'Next: “I am working toward A2.”',
          ],
        },
      },
      { say: 'And next? ITAL 102 teaches family, the café, time and daily routine, with real verbs. Ten minutes a day beats an hour a week.' },
      {
        check: {
          ask: 'In an interview you are asked about your Italian. What is the best answer?',
          replies: ['Say you are fluent, and hope not to be tested', 'Say what you can do, show the recording, and name your next step', 'Say you only studied a little, and stop', 'Offer to translate the company’s contract'],
          right: 1,
          why: 'Honest, specific and forward-looking: what you can do, the evidence, and what you will do next. Claiming fluency or offering contracts will be tested.',
        },
      },
      { phrase: { text: 'Cordiali saluti, Anna', say: 'kohr-DYAH-lee sah-LOO-tee, AHN-nah', means: 'Kind regards, Anna' } },
      { phrase: { text: 'Grazie per l’ascolto! A presto!', say: 'GRAHT-tsyeh pehr lah-SKOHL-toh! ah PREH-stoh', means: 'Thanks for listening! See you soon!' } },
      { speak: { text: 'Buongiorno! Mi presento. Mi chiamo …', say: 'bwohn-JOR-noh! mee preh-ZEHN-toh. mee KYAH-moh', means: 'Good morning! Let me introduce myself. My name is …' } },
      { speak: { text: 'Ecco la mia registrazione.', say: 'EHK-koh lah MEE-ah reh-jee-strah-TSYOH-neh', means: 'Here is my recording.' } },
      { speak: { text: 'Grazie per l’ascolto! A presto!', say: 'GRAHT-tsyeh pehr lah-SKOHL-toh! ah PREH-stoh', means: 'Thanks for listening! See you soon!' } },
      { translate: { ask: 'Write in Italian: Here is my recording.', accept: ['Ecco la mia registrazione.'], hint: 'ecco + la mia + the word for recording' } },
      { translate: { ask: 'Write in Italian: Thanks for listening!', accept: ['Grazie per l’ascolto!', 'Grazie per l’ascolto'], hint: 'grazie per + the listening' } },
      {
        listen: {
          text: 'Mi presento. Ecco la mia registrazione.',
          ask: 'What does the speaker say?',
          replies: ['Let me introduce myself. Here is my recording.', 'Goodbye. Here is my phone number.', 'Please repeat. Here is my reservation.'],
          right: 0,
          why: 'Mi presento is “let me introduce myself,” and ecco la mia registrazione is “here is my recording.” The others mix up other lessons’ phrases.',
        },
      },
      {
        explain: {
          ask: 'Explain why an honest résumé line about a beginner’s Italian is better than a bigger claim.',
          look: ['honest', 'trust', 'test', 'evidence'],
          model: 'An honest line is believed and survives being tested. A false claim of fluency is found out in minutes and costs trust. A beginner with evidence and a next step looks capable.',
        },
      },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write a résumé line for your Italian and a thirty-second interview answer about your project, in English. Be honest about your level, and mention your recording.',
          starter: 'Fluent in Italian.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Says Italian and beginner or A1', uses: '\\b(beginner|A1)\\b', flags: 'i' },
            { name: 'Mentions the recording', uses: 'recording', flags: 'i' },
            { name: 'Does not claim fluency', lacks: '\\b(fluent|fluency|bilingual|native)\\b', flags: 'i' },
            { name: 'Three or more sentences', sentences: [3, 10] },
          ],
          hints: [
            'Start with the résumé line: Italian, beginner (A1), and what you can do.',
            'Then give the interview answer in three beats: what you set out to do, what you did, what you learned or will do next.',
            'Mention your recording, and do not use words like fluent.',
          ],
          solution: 'Languages: Italian, beginner (A1). I can greet people, introduce myself and give numbers and prices. In an interview I would say: “I set out to introduce myself in Italian. I planned a script, made a recording and fixed three errors with a checklist and a listener’s help. I am a beginner, and my next step is the next course.” I can share the recording on request.',
          review: 'A good answer is honest about the level, names what the student can do, mentions the recording as evidence, and ends with a next step.',
          after: 'That is an honest résumé line and a real story. You can use both, with a recording to back them up.',
        },
      },
      { pause: 'Domande? Any questions about sending the pack, the résumé line or what comes next? Ask me: hold V to talk, or type it.' },
    ],
    recap: [
      'The pack is two files: the final recording and a one-page card (Mi presento) with the script and its English meaning.',
      'Send it to your real listener with a short message that matches tu or Lei: Ecco la mia registrazione. Grazie per l’ascolto!',
      'Claim only what you can do: “Italian, beginner (A1)” with the evidence, never “fluent” for a beginner’s skill.',
      'In an interview, tell it as a story: what you set out to do, what you did, what you learned, and what is next.',
    ],
    words: [
      { term: 'mi presento', means: 'let me introduce myself', say: 'mee preh-ZEHN-toh' },
      { term: 'ecco', means: 'here is, here are', say: 'EHK-koh' },
      { term: 'mia', means: 'my (feminine)', say: 'MEE-ah' },
      { term: 'ascolto', means: 'listening', say: 'ah-SKOHL-toh' },
      { term: 'scheda', means: 'card, sheet', say: 'SKEH-dah' },
      { term: 'livello', means: 'level', say: 'lee-VEHL-loh' },
      { term: 'principiante', means: 'beginner', say: 'preen-chee-PYAHN-teh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
    ],
    homework: {
      deed: 'Finish the pack, send it to a real person and write your résumé line',
      how: '1. Make your final recording from your improved script and name the file clearly. 2. Make the one-page card: your first name, the date, the script line by line with the English beside it, and one thing to improve next. 3. Send the recording and card to your chosen listener with a short message (Ecco la mia registrazione. Grazie per l’ascolto!), or save them for your portfolio if you cannot send yet. 4. Write your résumé line, honest about your level (for example: Italian, beginner A1). 5. Say your thirty-second interview answer aloud twice. Keep the files, the card and the message.',
      link: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
    },
  },
];

export const EXAM = [
  {
    ask: 'How do you say “cielo” (sky)?',
    replies: ['KYEH-loh', 'SYEH-loh', 'CHYEH-loh', 'SHYEH-loh'],
    right: 2,
    why: 'Before e or i, c is soft: CHYEH-loh. There is no h to keep it hard (that would be chi, as in chiesa).',
  },
  {
    ask: 'Which word has the sound KEE, with a hard k?',
    replies: ['chi', 'ci', 'sci', 'gi'],
    right: 0,
    why: 'Chi is KEE; the h keeps the c hard. Ci is CHEE, sci is SHEE, and gi is JEE.',
  },
  {
    ask: 'You hear a long, held n in the word you are given. Which word is it?',
    replies: ['nono, ninth', 'nona, ninth (f.)', 'nove, nine', 'nonna, grandmother'],
    right: 3,
    why: 'Nonna, with a doubled n held a beat longer, is grandmother. The held consonant changes the word.',
  },
  {
    ask: 'How do you pronounce “famiglia” (family)?',
    replies: ['fah-MEE-gleeah', 'fah-MEE-lyah', 'fah-MEE-yah', 'fah-MEE-nyah'],
    right: 1,
    why: 'Gli sounds like “lli” in “million”: fah-MEE-lyah.',
  },
  {
    ask: 'It is nine at night and you are heading to bed. What do you tell the family as you go up?',
    replies: ['Buongiorno!', 'Buonasera!', 'Buonanotte!', 'Salve!'],
    right: 2,
    why: 'Buonanotte means good night, said when someone goes to bed. Buonasera is the evening greeting, and Buongiorno is for the daytime.',
  },
  {
    ask: 'You are asking a woman of about seventy, a stranger, how she is. What do you say?',
    replies: ['Come sta?', 'Come stai?', 'Come stanno?', 'Come sono?'],
    right: 0,
    why: 'A stranger and an elder call for Lei, so you use the he/she form: come sta? Come stai is the friendly tu.',
  },
  {
    ask: 'Which sentence correctly says “She is Italian” about Chiara?',
    replies: ['Chiara sei italiana.', 'Chiara sono italiana.', 'Chiara è italiana.', 'Chiara siamo italiana.'],
    right: 2,
    why: 'The he/she form of essere is è, and a woman’s nationality in -o ends in -a: italiana. Sono is “I am” and sei is “you are.”',
  },
  {
    ask: 'A man says “Mi chiamo Luca. Sono di Roma.” What did he tell you?',
    replies: ['He is Luca and is Roman.', 'He is Luca and is from Rome.', 'He is called Roma and is Luca.', 'He is from Luca and calls Rome.'],
    right: 1,
    why: 'Mi chiamo Luca is “my name is Luca,” and Sono di Roma is “I’m from Rome.” Di plus a city gives where you’re from.',
  },
  {
    ask: 'What is the number “quarantasette”?',
    replies: ['14', '40', '74', '47'],
    right: 3,
    why: 'Quaranta is forty and sette is seven: quarantasette is 47. Settantaquattro would be 74.',
  },
  {
    ask: 'The cashier says “Sono tre euro e cinquanta.” How much do you owe?',
    replies: ['€3.15', '€3.50', '€13.50', '€30.50'],
    right: 1,
    why: 'Tre euro is three euros, and e cinquanta adds fifty cents: €3.50.',
  },
  {
    ask: 'How is “bruschetta” said?',
    replies: ['broo-SHEHT-tah', 'broo-SKEHT-tah', 'broo-CHEHT-tah', 'BROOS-keht-tah'],
    right: 1,
    why: 'Sch before e is a hard SK, and the double t is held: broo-SKEHT-tah. A soft sh or ch would need sci or ci.',
  },
  {
    ask: 'At 6 p.m. you meet your friend’s grandmother, a stranger, and she says “Come stai?” What is your best answer?',
    replies: ['Sto bene, grazie. E tu?', 'Ciao, sto bene!', 'Buonanotte, signora.', 'Sto bene, grazie. E Lei?'],
    right: 3,
    why: 'She may use tu with you, but you keep Lei for an older stranger: “E Lei?” Ciao and tu are too familiar, and buonanotte is a goodbye.',
  },
  {
    ask: 'Marco, Luca and Sara are all Italian. How do you say “They are Italian”?',
    replies: ['Sono italiani.', 'Sono italiane.', 'Siamo italiani.', 'Sono italiano.'],
    right: 0,
    why: 'A group with even one man takes the masculine plural: italiani. Sono is “they are” here. Siamo is “we are,” and italiano is one man.',
  },
  {
    ask: 'You hear “quarantadue più ventisette.” What is the sum?',
    replies: ['59', '79', '69', '96'],
    right: 2,
    why: 'Quarantadue is 42 and ventisette is 27, and 42 + 27 = 69, which is sessantanove.',
  },
  {
    ask: 'A price tag says €12,50, written the Italian way. How do you say it?',
    replies: ['dodici e cinque euro', 'dodici euro e cinquanta', 'centoventicinque euro', 'dodici cinquanta euro'],
    right: 1,
    why: 'The comma separates euros from cents: dodici euro e cinquanta. It is not 125, and euro never takes an s.',
  },
  {
    ask: 'You hear: “anna punto rossi chiocciola ditta punto it.” What is the address?',
    replies: ['anna.rossi@ditta.it', 'anna-rossi@ditta.it', 'anna.rossi.ditta.it', 'anna.rossi#ditta.it'],
    right: 0,
    why: 'Punto is the dot and chiocciola, the snail, is the @. A hyphen would be trattino, and nothing in the phrase says #.',
  },
  {
    ask: 'A form says Data di nascita: 07/04/1992, written the Italian way. What do you type as year-month-day?',
    replies: ['1992-07-04', '1992-70-04', '1992-07-14', '1992-04-07'],
    right: 3,
    why: 'Italians write day, month, year, so 07/04/1992 is 7 April: 1992-04-07. The first reply reads it as July 4, the way a U.S. sheet would.',
  },
  {
    ask: 'The form says Cognome: D’Angelo. How do you enter it?',
    replies: ['Dangelo, to keep the sheet simple', 'Angelo, since D’ is only a prefix', 'D’Angelo, exactly as written', 'D Angelo, in two columns'],
    right: 2,
    why: 'Copy a name exactly as written, apostrophe and capitals included. The other entries change the person’s surname.',
  },
  {
    ask: 'A translator gives “Benvenuto!” for a sign welcoming a group of tourists. What do you do?',
    replies: ['Print it, since the tool is usually right', 'Check it: a group needs benvenuti', 'Change it to ciao', 'Take the sign down'],
    right: 1,
    why: 'Benvenuto welcomes one man. A group takes the plural, benvenuti. A beginner’s job is to check what the tool gives.',
  },
  {
    ask: 'After this class, which résumé line about your Italian is honest?',
    replies: ['Italian: fluent', 'Italian: native-level', 'Italian: certified by this game', 'Italian: beginner (A1), can introduce myself and give numbers'],
    right: 3,
    why: 'It claims what you can do and no more, on a scale employers know. Fluent and native-level are false, and the game gives no certificate.',
  },
];
