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
];
