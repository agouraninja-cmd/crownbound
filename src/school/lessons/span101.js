// SPAN 101 — First Words. Professor Soledad Villaseñor, the Patio Room, the
// Spanish House (Manytongues, the Language Campus). The room speaks es-ES.
// The first Spanish class: the five vowels and the rules that let you read any
// word aloud from its spelling, greetings for every hour (tú and usted),
// introducing yourself with llamarse and ser, and the numbers 0–100 for ages,
// phone numbers and prices. The stations: the demonstration table (0), the
// café table with Joaquín the waiter (1), the market stall with Doña Carmen (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read:
// the stressed syllable in capitals, ah eh ee oh oo for the five vowels, rr for
// a rolled r. They use the s sound for c (before e, i) and z, as Latin America
// and the U.S. do; lesson 1 says that most of Spain uses a th there. The shape
// of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span101-1',
    title: 'Five vowels and the alphabet: say what you see',
    minutes: 13,
    goals: [
      'Say the five Spanish vowels short and pure',
      'Sound out the consonants that differ from English: h, j, ll, ñ, qu, r and rr',
      'Find the stressed syllable of any word from its spelling',
    ],
    steps: [
      {
        say: '¡Hola! I’m Professor Villaseñor. Welcome to the Patio Room and to SPAN 101. Today you learn to read Spanish aloud.',
        board: {
          title: 'SPAN 101 · Lesson 1: Say what you see',
          lines: [
            'Five vowels that never change',
            'The consonants that surprise English speakers',
            'Where the stress falls',
            'The alphabet: 27 letters',
          ],
        },
      },
      { say: 'Here is the good news. Spanish is spelled almost exactly the way it sounds. Learn the rules once and you can read any word.' },
      {
        say: 'Everything starts with five vowels. Each one has one sound, and only one, wherever it appears.',
        board: {
          title: 'The five vowels',
          lines: [
            'a = ah, as in “father”      casa (house)',
            'e = eh, as in “met”         mesa (table)',
            'i = ee, as in “machine”     libro (book)',
            'o = oh, short, no glide     no (no)',
            'u = oo, as in “food”        uno (one)',
          ],
        },
      },
      { phrase: { text: 'a, e, i, o, u', say: 'AH, EH, EE, OH, OO', means: 'the five vowels' } },
      { say: 'Keep them short and clean. English “no” slides into “noh-oo.” Spanish no stops dead on the oh. No slide.' },
      { speak: { text: 'a, e, i, o, u', say: 'AH, EH, EE, OH, OO', means: 'the five vowels' } },
      { phrase: { text: 'casa, mesa, libro, uno', say: 'KAH-sah, MEH-sah, LEE-broh, OO-noh', means: 'house, table, book, one' } },
      { speak: { text: 'casa, mesa, libro', say: 'KAH-sah, MEH-sah, LEE-broh', means: 'house, table, book' } },
      {
        check: {
          ask: 'How does the i in “libro” sound?',
          replies: ['Like the i in “lip”', 'Like the ee in “see”', 'Like the i in “like”'],
          right: 1,
          why: 'Spanish i is always ee. It never turns into the English i of “lip” or “like.” LEE-broh.',
        },
      },
      {
        say: 'Most consonants sound as they do in English. These are the ones that catch people out.',
        board: {
          title: 'Consonants that surprise',
          lines: [
            'h is silent: hola = OH-lah',
            'j, and g before e or i = a breathy h: jamón, gente',
            'll and y = the y in “yes”: calle, yo',
            'ñ = ny, as in “canyon”: mañana',
            'qu = k: que, queso · b and v sound the same',
          ],
        },
      },
      { phrase: { text: 'hola, jamón, gente', say: 'OH-lah, hah-MOHN, HEHN-teh', means: 'hello, ham, people' } },
      { phrase: { text: 'calle, mañana', say: 'KAH-yeh, mah-NYAH-nah', means: 'street, tomorrow' } },
      { say: 'C before e or i, and every z, is an s sound in Latin America and the U.S. In most of Spain it is a th, as in “think.” Both are correct.' },
      { say: 'Then the r. One r is a quick tap, like the tt in American “butter.” A double rr, or an r starting a word, is rolled.' },
      { phrase: { text: 'pero, perro', say: 'PEH-roh, PEH-rroh', means: 'but, dog' } },
      { speak: { text: 'pero, perro', say: 'PEH-roh, PEH-rroh', means: 'but, dog' } },
      {
        listen: {
          text: 'perro',
          ask: 'Which word did you hear?',
          replies: ['pero — but', 'perro — dog'],
          right: 1,
          why: 'You heard a rolled rr: perro, dog. Pero, with one quick tap, means but. The r can change the word.',
        },
      },
      {
        say: 'Last rule, and the most useful: where the stress falls. Two rules and one exception cover every word.',
        board: {
          title: 'Where the stress falls',
          lines: [
            '1. Ends in a vowel, n or s → next-to-last syllable',
            '   CA-sa · HA-blan · LU-nes',
            '2. Ends in any other letter → last syllable',
            '   es-pa-ÑOL · pa-PEL · ciu-DAD',
            '3. A written accent overrides both: ca-FÉ · te-LÉ-fo-no',
          ],
        },
      },
      { say: 'So the accent mark is not decoration. It tells you exactly where to lean. Café without it would be CA-fe.' },
      {
        check: {
          ask: 'You meet a new word: “hotel.” Where does the stress fall?',
          replies: ['HO-tel, on the first syllable', 'ho-TEL, on the last syllable'],
          right: 1,
          why: 'Hotel ends in l — not a vowel, n or s — so the stress goes on the last syllable: oh-TEHL. And the h is silent.',
        },
      },
      {
        lab: {
          title: 'Reading the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have a stack of word cards. Read each one aloud from the spelling alone.',
          steps: [
            { do: 'Turn over “jefe” (boss)', see: 'You read HEH-feh. The j is a breathy h from the back of the throat, and both e’s are short and clean.' },
            {
              do: 'Turn over “hijo” (son)',
              ask: 'How do you say it?',
              replies: ['HEE-joh', 'EE-hoh', 'HEE-hoh'],
              right: 1,
              why: 'The h is silent and the j is the breathy h. So hijo is EE-hoh.',
            },
            { do: 'Turn over “guitarra”', see: 'gee-TAH-rrah. In gui and gue the u is silent and the g stays hard. The rr rolls, and the word ends in a vowel, so TA is stressed.' },
            {
              do: 'Turn over “ciudad” (city)',
              ask: 'Which syllable takes the stress?',
              replies: ['ciu — the first', 'dad — the last'],
              right: 1,
              why: 'Ciudad ends in d, not a vowel, n or s, so the last syllable is stressed: syoo-DAHD. The i and u glide into one syllable.',
            },
            { do: 'Turn over “teléfono”', see: 'teh-LEH-foh-noh. It ends in a vowel, which would put the stress on fo, but the written accent pulls it back to LÉ.' },
          ],
          record: 'Write the two stress rules and the exception in your own words, with one example word each.',
          after: 'That is the whole trick. With those rules you can read a Spanish newspaper aloud today, even before you understand it.',
        },
      },
      { translate: { ask: 'Spell the word you hear as OH-lah (hello).', accept: ['hola'], hint: 'It starts with a letter you never hear.' } },
      { translate: { ask: 'Write in Spanish: dog', accept: ['perro', 'el perro', 'un perro'], hint: 'Two r’s, rolled.' } },
      {
        say: 'Now the alphabet. You need its names to spell your name or an email address aloud.',
        board: {
          title: 'El alfabeto: 27 letters',
          lines: [
            'a  be  ce  de  e  efe  ge  hache  i  jota',
            'ka  ele  eme  ene  eñe  o  pe  cu  erre',
            'ese  te  u  uve  uve doble  equis  ye  zeta',
            'Also heard: ve (v), doble ve (w), i griega (y)',
            'ch and ll are sounds, but no longer separate letters',
          ],
        },
      },
      { say: 'Look at the wall: the ñ is a letter of its own, right after n. Año, year, and ano are different words, so do not drop the tilde.' },
      {
        explain: {
          ask: 'Explain how you can tell which syllable to stress in a Spanish word you have never seen.',
          look: ['vowel', 'last', 'accent'],
          model: 'If it ends in a vowel, n or s, stress the next-to-last syllable. If it ends in any other letter, stress the last one. A written accent overrides both.',
        },
      },
      { pause: '¿Preguntas? Any questions about the sounds? Ask me — hold V to talk, or type it.' },
      { say: 'Your ear will catch up with your eyes. Read aloud a little every day, and in a week these rules will feel natural.' },
    ],
    recap: [
      'Five vowels, one sound each: a ah, e eh, i ee, o oh, u oo — short, with no glide.',
      'h is silent; j (and g before e, i) is a breathy h; ll and y say y; ñ says ny; qu says k; rr rolls.',
      'Ends in a vowel, n or s: stress the next-to-last syllable. Otherwise the last. A written accent overrides.',
      'The alphabet has 27 letters, and ñ is one of them.',
    ],
    words: [
      { term: 'casa', means: 'house', say: 'KAH-sah' },
      { term: 'mesa', means: 'table', say: 'MEH-sah' },
      { term: 'libro', means: 'book', say: 'LEE-broh' },
      { term: 'hola', means: 'hello', say: 'OH-lah' },
      { term: 'jamón', means: 'ham', say: 'hah-MOHN' },
      { term: 'gente', means: 'people', say: 'HEHN-teh' },
      { term: 'calle', means: 'street', say: 'KAH-yeh' },
      { term: 'mañana', means: 'tomorrow; morning', say: 'mah-NYAH-nah' },
      { term: 'pero', means: 'but', say: 'PEH-roh' },
      { term: 'perro', means: 'dog', say: 'PEH-rroh' },
      { term: 'hijo', means: 'son', say: 'EE-hoh' },
      { term: 'ciudad', means: 'city', say: 'syoo-DAHD' },
      { term: 'teléfono', means: 'telephone', say: 'teh-LEH-foh-noh' },
      { term: 'el alfabeto', means: 'the alphabet', say: 'ehl ahl-fah-BEH-toh' },
    ],
    homework: {
      deed: 'Read ten Spanish words aloud from a real label or sign',
      how: 'Find Spanish on something around you: a bilingual product label, a sign, a menu, a song’s lyrics. Pick ten words. Say each one aloud using today’s rules, deciding the stressed syllable before you speak. Then play each word on SpanishDict and see how many you got right.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span101-2',
    title: 'Hola and adiós: greetings for every hour',
    minutes: 13,
    goals: [
      'Greet anyone at any hour with the right phrase',
      'Ask how someone is, and answer, with tú or with usted',
      'Say goodbye in a way that fits when you will meet again',
    ],
    steps: [
      {
        say: '¡Buenos días! Today you learn to start and finish every conversation, from breakfast to bedtime.',
        board: {
          title: 'SPAN 101 · Lesson 2: Hola and adiós',
          lines: [
            'Hola, and the greetings by the clock',
            '¿Qué tal? ¿Cómo estás? and the answers',
            'Tú or usted: friendly or formal',
            'Saying goodbye',
          ],
        },
      },
      { say: 'Hola works with anyone, at any hour. Remember last time: the h is silent.' },
      { phrase: { text: '¡Hola!', say: 'OH-lah', means: 'Hello! Hi!' } },
      {
        say: 'Spanish also greets by the clock. And in Spain, the clock runs late: lunch is often at two, dinner at nine.',
        board: {
          title: 'Greetings by the clock',
          lines: [
            'Buenos días — good morning (until lunch)',
            'Buenas tardes — good afternoon (until dark or dinner)',
            'Buenas noches — good evening AND good night',
            '¡Buenas! — a casual short form, any time',
          ],
        },
      },
      { phrase: { text: 'Buenos días', say: 'BWEH-nohs DEE-ahs', means: 'Good morning' } },
      { phrase: { text: 'Buenas tardes', say: 'BWEH-nahs TAHR-dehs', means: 'Good afternoon' } },
      { phrase: { text: 'Buenas noches', say: 'BWEH-nahs NOH-chehs', means: 'Good evening; good night' } },
      { say: 'Notice buenos días but buenas tardes. Learn each one as a single chunk for now. SPAN 102 explains the why.' },
      { speak: { text: 'Buenas tardes', say: 'BWEH-nahs TAHR-dehs', means: 'Good afternoon' } },
      {
        check: {
          ask: 'You arrive at a friend’s dinner at nine at night. What do you say at the door?',
          replies: ['Buenos días', 'Buenas tardes', 'Buenas noches'],
          right: 2,
          why: 'After dark it is buenas noches. It says hello in the evening and good night at bedtime.',
        },
      },
      {
        say: 'After hello comes “how are you?” There are two ways to say you, and the question changes with them.',
        board: {
          title: 'How are you?',
          lines: [
            '¿Qué tal? — How’s it going? (anyone)',
            '¿Cómo estás? — How are you? (tú: friendly)',
            '¿Cómo está usted? — How are you? (usted: formal)',
            'Muy bien · Bien · Más o menos · Regular · Mal',
            '…gracias. ¿Y tú? / ¿Y usted?',
          ],
        },
      },
      { phrase: { text: '¿Qué tal?', say: 'keh TAHL', means: 'How’s it going?' } },
      { phrase: { text: '¿Cómo estás?', say: 'KOH-moh ehs-TAHS', means: 'How are you? (to a friend)' } },
      { phrase: { text: '¿Cómo está usted?', say: 'KOH-moh ehs-TAH oos-TEHD', means: 'How are you? (formal)' } },
      { phrase: { text: 'Muy bien, gracias. ¿Y tú?', say: 'MWEE BYEHN, GRAH-syahs. ee TOO', means: 'Very well, thanks. And you?' } },
      { speak: { text: 'Muy bien, gracias. ¿Y tú?', say: 'MWEE BYEHN, GRAH-syahs. ee TOO', means: 'Very well, thanks. And you?' } },
      { say: 'Regular sounds like “regular,” but here it means so-so. It is an honest answer, and people use it.' },
      { say: 'And always ask back: ¿y tú? or ¿y usted? Answering without it sounds a little cold, just as it would in English.' },
      {
        say: 'So which you? Tú is for friends, family, kids and people your age. Usted is for respect and distance.',
        board: {
          title: 'Tú or usted?',
          lines: [
            'tú: friends, family, classmates, children',
            'usted: older people, officials, formal moments',
            'Don or doña before a name: use usted',
            'Not sure? Start with usted. They will offer tú.',
          ],
        },
      },
      { say: 'In Spain tú is very common, even in shops among young people. Much of Latin America uses usted more. When in doubt, be formal.' },
      {
        check: {
          ask: 'You greet an older neighbor you hardly know, in the afternoon. Which fits best?',
          replies: ['Buenos días. ¿Cómo está usted?', 'Buenas tardes. ¿Cómo está usted?', 'Buenas noches. ¿Cómo estás?'],
          right: 1,
          why: 'Afternoon means buenas tardes, and an older person you barely know gets usted: ¿Cómo está usted?',
        },
      },
      {
        lab: {
          title: 'Good morning at the market',
          at: 2,
          intro: 'Come over to the market stall. It is ten in the morning, and Doña Carmen is setting out her oranges. Greet her properly.',
          steps: [
            {
              do: 'Greet Doña Carmen',
              ask: 'It is 10 a.m. and she is a doña. What do you say?',
              replies: ['Buenos días, doña Carmen.', 'Buenas noches, Carmen.', '¡Hasta luego, doña Carmen!'],
              right: 0,
              why: 'Morning is buenos días, and doña is a title of respect. Keep it polite: Buenos días, doña Carmen.',
            },
            { do: 'Ask how she is', see: 'You say “¿Cómo está usted?” She beams: “¡Muy bien, gracias! ¿Y usted?” She answered with usted too.' },
            {
              do: 'Answer her',
              ask: 'You slept badly and feel so-so. What is an honest answer?',
              replies: ['Muy bien, gracias.', 'Regular, gracias.', 'Buenas tardes.'],
              right: 1,
              why: 'Regular means so-so. Más o menos would also work. Carmen nods: “¡Ay, un café y a trabajar!” A coffee, and off to work.',
            },
            { do: 'Say goodbye until tomorrow', see: 'You say “Hasta mañana, doña Carmen.” She waves a tomato at you: “¡Hasta mañana!”' },
          ],
          after: 'That was a complete, polite exchange. Short, but people notice when you greet them properly.',
        },
      },
      {
        listen: {
          text: '¡Buenas tardes! ¿Cómo está usted?',
          ask: 'What did you hear?',
          replies: ['Good morning! How’s it going?', 'Good afternoon! How are you? (formal)', 'Good night! See you tomorrow.'],
          right: 1,
          why: 'Buenas tardes is good afternoon, and ¿Cómo está usted? is the formal how are you.',
        },
      },
      {
        say: 'Now the ways to leave. Pick the one that matches when you will see the person again.',
        board: {
          title: 'Saying goodbye',
          lines: [
            'Adiós — goodbye',
            'Hasta luego — see you later (also a plain “bye”)',
            'Hasta mañana — see you tomorrow',
            'Hasta pronto · Nos vemos — see you soon',
            'Chao — bye (casual)',
          ],
        },
      },
      { say: 'In Spain you hear hasta luego leaving a shop, even from people you will never see again. There it simply means bye.' },
      { phrase: { text: 'Hasta luego', say: 'AHS-tah LWEH-goh', means: 'See you later; bye' } },
      { speak: { text: 'Hasta mañana', say: 'AHS-tah mah-NYAH-nah', means: 'See you tomorrow' } },
      { translate: { ask: 'Write in Spanish: Good afternoon', accept: ['Buenas tardes'], hint: 'buenas …' } },
      { translate: { ask: 'Write in Spanish, to a friend: How are you?', accept: ['¿Cómo estás?', '¿Qué tal?', '¿Cómo estás tú?'], hint: 'The tú form of the verb ends in -s.' } },
      { say: 'One thing from the street: in Spain, two friends or a man and a woman often greet with a kiss on each cheek. In formal moments, people shake hands.' },
      {
        note: {
          prompt: 'Write two short exchanges: one greeting a friend at 8 a.m., one greeting your professor at 4 p.m. Say goodbye in both.',
          example: '—¡Hola! ¿Qué tal? —Bien, ¿y tú? … Hasta luego. / —Buenas tardes, profesora. ¿Cómo está usted? … Adiós.',
        },
      },
      { pause: '¿Preguntas? Ask me anything about greetings, or about tú and usted.' },
    ],
    recap: [
      'Hola works any time. Buenos días until lunch, buenas tardes until dark, buenas noches after dark.',
      '¿Qué tal? and ¿Cómo estás? are friendly; ¿Cómo está usted? is formal. Answer bien, gracias, ¿y tú?',
      'Tú for friends and equals, usted for respect. When unsure, start with usted.',
      'Adiós is goodbye; hasta luego, hasta mañana and nos vemos say when you will meet again.',
    ],
    words: [
      { term: 'buenos días', means: 'good morning', say: 'BWEH-nohs DEE-ahs' },
      { term: 'buenas tardes', means: 'good afternoon', say: 'BWEH-nahs TAHR-dehs' },
      { term: 'buenas noches', means: 'good evening; good night', say: 'BWEH-nahs NOH-chehs' },
      { term: '¿qué tal?', means: 'how’s it going?', say: 'keh TAHL' },
      { term: '¿cómo estás?', means: 'how are you? (tú)', say: 'KOH-moh ehs-TAHS' },
      { term: '¿cómo está usted?', means: 'how are you? (formal)', say: 'KOH-moh ehs-TAH oos-TEHD' },
      { term: 'muy bien', means: 'very well', say: 'MWEE BYEHN' },
      { term: 'más o menos', means: 'so-so; more or less', say: 'MAHS oh MEH-nohs' },
      { term: 'gracias', means: 'thank you', say: 'GRAH-syahs' },
      { term: '¿y tú?', means: 'and you? (tú)', say: 'ee TOO' },
      { term: 'adiós', means: 'goodbye', say: 'ah-DYOHS' },
      { term: 'hasta luego', means: 'see you later; bye', say: 'AHS-tah LWEH-goh' },
      { term: 'hasta mañana', means: 'see you tomorrow', say: 'AHS-tah mah-NYAH-nah' },
      { term: 'nos vemos', means: 'see you', say: 'nohs BEH-mohs' },
    ],
    homework: {
      deed: 'Greet three people in Spanish today, by the clock',
      how: 'Greet three real people today with the right phrase for the hour — in person, on the phone or in a message — and ask one of them ¿Qué tal? Say goodbye with hasta luego or hasta mañana. If no one around you speaks Spanish, say it anyway and tell them what it means.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span101-3',
    title: 'Me llamo…: introducing yourself with ser',
    minutes: 14,
    goals: [
      'Give your name and ask someone else’s, with tú or usted',
      'Use the present tense of ser to say who and what people are',
      'Ask where someone is from and say where you are from',
    ],
    steps: [
      {
        say: 'Today you introduce yourself: your name, where you are from and what you do. Three sentences open every friendship.',
        board: {
          title: 'SPAN 101 · Lesson 3: Me llamo…',
          lines: [
            'Me llamo… — my name is…',
            '¿Cómo te llamas? — what is your name?',
            'Ser: soy, eres, es…',
            '¿De dónde eres? Soy de…',
          ],
        },
      },
      { phrase: { text: 'Me llamo Soledad.', say: 'meh YAH-moh soh-leh-DAHD', means: 'My name is Soledad.' } },
      {
        say: 'Me llamo means, word for word, “I call myself.” Two other ways are just as right, and you will hear all three.',
        board: {
          title: 'Your name',
          lines: [
            'Me llamo Ana. — My name is Ana.',
            'Soy Ana. — I’m Ana.',
            'Mi nombre es Ana. — My name is Ana. (a bit formal)',
            '¿Cómo te llamas? (tú) · ¿Cómo se llama usted?',
            'Se llama Ana. — Her name is Ana.',
          ],
        },
      },
      { phrase: { text: '¿Cómo te llamas?', say: 'KOH-moh teh YAH-mahs', means: 'What is your name? (tú)' } },
      { phrase: { text: '¿Cómo se llama usted?', say: 'KOH-moh seh YAH-mah oos-TEHD', means: 'What is your name? (formal)' } },
      { speak: { text: '¿Cómo te llamas?', say: 'KOH-moh teh YAH-mahs', means: 'What is your name?' } },
      { say: 'Spanish asks “how do you call yourself?” — cómo, not qué. “¿Qué te llamas?” is a classic beginner slip.' },
      {
        say: 'When you have met, you say you are pleased. One of these words changes with who is speaking.',
        board: {
          title: 'Pleased to meet you',
          lines: [
            'Mucho gusto. — Nice to meet you. (anyone)',
            'Encantado. — said by a man',
            'Encantada. — said by a woman',
            'Igualmente. — Likewise.',
          ],
        },
      },
      { phrase: { text: 'Mucho gusto.', say: 'MOO-choh GOOS-toh', means: 'Nice to meet you.' } },
      { speak: { text: 'Mucho gusto. Igualmente.', say: 'MOO-choh GOOS-toh. ee-gwahl-MEHN-teh', means: 'Nice to meet you. Likewise.' } },
      {
        check: {
          ask: 'Laura has just met you. Which word should she use to say she is pleased?',
          replies: ['Encantado', 'Encantada', 'Igualmente'],
          right: 1,
          why: 'Encantado and encantada describe the speaker. Laura is a woman, so she says encantada. Igualmente is the reply.',
        },
      },
      {
        say: 'Now the verb ser, to be. It is irregular, so learn its six forms by heart. Here they are.',
        board: {
          title: 'Ser — to be (who and what you are)',
          lines: [
            'yo soy — I am            nosotros/as somos — we are',
            'tú eres — you are        vosotros/as sois — you all (Spain)',
            'él / ella / usted es — he / she is, you are (formal)',
            'ellos / ellas / ustedes son — they are, you all are',
          ],
        },
      },
      { say: 'Usted means you, but it takes the él form: usted es. Ustedes, you all, takes son. Formal you takes the verb forms of he and they.' },
      { say: 'Ser says who or what you are: your name, your origin, your job. Spanish has a second “to be,” estar. You will meet it in SPAN 103.' },
      { say: 'Spanish usually drops the pronoun: soy can only mean I am. “Soy de Texas” is normal; “Yo soy de Texas” stresses the I.' },
      { say: 'And no “a” before a job: soy estudiante, I am a student. Soy profesora. Spanish leaves the article out.' },
      {
        check: {
          ask: 'Fill the gap: “Marta ___ de Chile.”',
          replies: ['soy', 'eres', 'es', 'son'],
          right: 2,
          why: 'Marta is one person who is not you or me, so she takes es — the same form as él, ella and usted.',
        },
      },
      {
        say: 'Now where you are from. Nationalities change with the speaker too, and Spanish writes them in lower case.',
        board: {
          title: '¿De dónde eres?',
          lines: [
            '¿De dónde eres? (tú) · ¿De dónde es usted?',
            'Soy de Chicago. Soy de Estados Unidos.',
            'Soy estadounidense. (man or woman)',
            'mexicano / mexicana · español / española',
          ],
        },
      },
      { phrase: { text: '¿De dónde eres?', say: 'deh DOHN-deh EH-rehs', means: 'Where are you from? (tú)' } },
      { say: 'Watch one accent: tú is you, tu is your. ¿Cuál es tu nombre? — what is your name? — takes tu, with no accent.' },
      { speak: { text: 'Soy de Estados Unidos.', say: 'SOY deh ehs-TAH-dohs oo-NEE-dohs', means: 'I’m from the United States.' } },
      {
        lab: {
          title: 'Meeting Joaquín',
          at: 1,
          intro: 'Come over to the café table. Joaquín is wiping it down and has never met you. Introduce yourself. You two are about the same age.',
          steps: [
            { do: 'Say hello and your name', see: 'You say “¡Hola! Me llamo…” and your name. Joaquín grins: “¡Hola! Yo soy Joaquín. ¿Cómo se escribe tu nombre?” — how is your name spelled?' },
            { do: 'Spell your name aloud', see: 'You spell it with the letter names from lesson 1: ene, a, te… He writes it on his order pad and shows you. It is right.' },
            {
              do: 'Listen to his question',
              ask: 'He asks: “¿Y de dónde eres?” What does he want to know?',
              replies: ['How old you are', 'Where you are from', 'What your name is'],
              right: 1,
              why: 'De dónde means from where. Answer “Soy de…” and your city or country.',
            },
            {
              do: 'Answer, then ask him back',
              ask: 'You want to ask him the same question. What do you say?',
              replies: ['¿Y tú?', '¿Y usted?', '¿De dónde es él?'],
              right: 0,
              why: 'He used tú with you, and you are equals, so ¿Y tú? — and you? He laughs: “Soy de Sevilla.”',
            },
            { do: 'Close the introduction', see: 'You say “Mucho gusto, Joaquín.” He answers “Igualmente,” and goes to fetch a cup of coffee you did not order.' },
          ],
          after: 'Name, spelling, origin, and pleased to meet you. That is a real first conversation, and you held up your side of it.',
        },
      },
      {
        listen: {
          text: 'Se llama Lucía. Es estudiante y es de Colombia.',
          ask: 'What did you learn about Lucía?',
          replies: ['She is a teacher from Colombia.', 'She is a student from Colombia.', 'She is a student from Spain.'],
          right: 1,
          why: 'Se llama Lucía: her name is Lucía. Es estudiante: she is a student. Es de Colombia: she is from Colombia.',
        },
      },
      { translate: { ask: 'Write in Spanish: My name is Ana.', accept: ['Me llamo Ana.', 'Yo me llamo Ana.', 'Mi nombre es Ana.', 'Soy Ana.', 'Yo soy Ana.'], hint: 'Me …' } },
      { translate: { ask: 'Write in Spanish: We are students.', accept: ['Somos estudiantes.', 'Nosotros somos estudiantes.', 'Nosotras somos estudiantes.'], hint: 'Use the nosotros form of ser, and no word for “a.” Students: add an s to estudiante.' } },
      {
        note: {
          prompt: 'Write your own introduction in Spanish: a greeting, your name, where you are from, what you are, and “nice to meet you.”',
          example: '¡Hola! Me llamo Sam. Soy de Ohio. Soy estudiante. Mucho gusto.',
        },
      },
      { pause: '¿Preguntas? Ask me about ser, or about how to say where you are from.' },
      { say: 'Practice your introduction until it comes out without thinking. You will use it more than any other words in this class.' },
    ],
    recap: [
      'Me llamo…, Soy… or Mi nombre es… gives your name; ¿Cómo te llamas? asks it (¿Cómo se llama usted? formally).',
      'Ser: soy, eres, es, somos, sois, son. It says who and what you are and where you are from.',
      'Drop the pronoun (Soy de Texas) and the article before a job (Soy estudiante).',
      'Mucho gusto from anyone; encantado from a man, encantada from a woman; igualmente in reply.',
    ],
    words: [
      { term: 'me llamo', means: 'my name is (I call myself)', say: 'meh YAH-moh' },
      { term: '¿cómo te llamas?', means: 'what is your name? (tú)', say: 'KOH-moh teh YAH-mahs' },
      { term: '¿cómo se llama usted?', means: 'what is your name? (formal)', say: 'KOH-moh seh YAH-mah oos-TEHD' },
      { term: 'se llama', means: 'his or her name is', say: 'seh YAH-mah' },
      { term: 'mucho gusto', means: 'nice to meet you', say: 'MOO-choh GOOS-toh' },
      { term: 'encantado / encantada', means: 'pleased to meet you (man / woman speaking)', say: 'ehn-kahn-TAH-doh / ehn-kahn-TAH-dah' },
      { term: 'igualmente', means: 'likewise', say: 'ee-gwahl-MEHN-teh' },
      { term: 'ser', means: 'to be (who or what)', say: 'SEHR' },
      { term: 'soy · eres · es', means: 'I am · you are · he, she is, you (formal) are', say: 'SOY · EH-rehs · EHS' },
      { term: 'somos · sois · son', means: 'we are · you all are (Spain) · they, you all are', say: 'SOH-mohs · SOYS · SOHN' },
      { term: '¿de dónde eres?', means: 'where are you from? (tú)', say: 'deh DOHN-deh EH-rehs' },
      { term: 'soy de…', means: 'I am from…', say: 'SOY deh' },
      { term: 'estudiante', means: 'student', say: 'ehs-too-DYAHN-teh' },
      { term: 'estadounidense', means: 'American, from the U.S.', say: 'ehs-tah-doh-oo-nee-DEHN-seh' },
    ],
    homework: {
      deed: 'Record a 30-second introduction of yourself in Spanish',
      how: 'Write five lines: a greeting, your name, where you are from, what you do (soy estudiante), and mucho gusto. Read it aloud using the stress rules, then record it on your phone. Listen back once, fix one sound, and record it again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span101-4',
    title: 'Los números 0–100: ages, phones and prices',
    minutes: 14,
    goals: [
      'Count from 0 to 100 and build any number in between',
      'Ask and give an age with tener… años',
      'Say a phone number and understand a price under 100',
    ],
    steps: [
      {
        say: 'Today: numbers. With about thirty words you can count to a hundred, give your age and your phone, and pay at a market.',
        board: {
          title: 'SPAN 101 · Lesson 4: Los números 0–100',
          lines: [
            '0 cero  1 uno  2 dos  3 tres  4 cuatro  5 cinco',
            '6 seis  7 siete  8 ocho  9 nueve  10 diez',
            'Then 11–15 by heart, and patterns after that',
            'Ages · phone numbers · prices',
          ],
        },
      },
      { phrase: { text: 'cero, uno, dos, tres, cuatro, cinco', say: 'SEH-roh, OO-noh, DOHS, TREHS, KWAH-troh, SEEN-koh', means: '0, 1, 2, 3, 4, 5' } },
      { phrase: { text: 'seis, siete, ocho, nueve, diez', say: 'SAYSS, SYEH-teh, OH-choh, NWEH-beh, DYEHS', means: '6, 7, 8, 9, 10' } },
      { say: 'Seis has the ei of “say.” Nueve has the soft b sound for v. And diez ends in an s sound here, or th in most of Spain.' },
      {
        say: 'Eleven to fifteen you learn by heart. Sixteen to nineteen are built: “ten and six” squeezed into one word.',
        board: {
          title: '11 to 19',
          lines: [
            '11 once  12 doce  13 trece  14 catorce  15 quince',
            '16 dieciséis  17 diecisiete',
            '18 dieciocho  19 diecinueve',
            'dieci- = diez y … written as one word',
          ],
        },
      },
      { phrase: { text: 'once, doce, trece, catorce, quince', say: 'OHN-seh, DOH-seh, TREH-seh, kah-TOHR-seh, KEEN-seh', means: '11, 12, 13, 14, 15' } },
      { speak: { text: 'dieciséis, diecisiete, dieciocho', say: 'dyeh-see-SAYSS, dyeh-see-SYEH-teh, dyeh-see-OH-choh', means: '16, 17, 18' } },
      {
        say: 'The twenties are one word too: veinte becomes veinti- and the number joins on. Watch the accents on 22, 23 and 26.',
        board: {
          title: '20 to 29',
          lines: [
            '20 veinte  21 veintiuno  22 veintidós',
            '23 veintitrés  24 veinticuatro  25 veinticinco',
            '26 veintiséis  27 veintisiete',
            '28 veintiocho  29 veintinueve',
          ],
        },
      },
      {
        say: 'From thirty on, it is tens plus y, “and,” plus the unit, as three words. Then cien is exactly one hundred.',
        board: {
          title: '30 to 100',
          lines: [
            '30 treinta  40 cuarenta  50 cincuenta',
            '60 sesenta  70 setenta  80 ochenta  90 noventa',
            '100 cien',
            '31 treinta y uno · 47 cuarenta y siete',
            '99 noventa y nueve',
          ],
        },
      },
      { phrase: { text: 'treinta, cuarenta, cincuenta', say: 'TRAYN-tah, kwah-REHN-tah, seen-KWEHN-tah', means: '30, 40, 50' } },
      { phrase: { text: 'sesenta, setenta, ochenta, noventa, cien', say: 'seh-SEHN-tah, seh-TEHN-tah, oh-CHEHN-tah, noh-BEHN-tah, SYEHN', means: '60, 70, 80, 90, 100' } },
      { say: 'Cien is exactly one hundred. Past it you say ciento: ciento uno is 101. We go further in SPAN 103.' },
      { say: 'Sesenta and setenta are the pair everyone mixes up. Sesenta has the s of seis. Setenta has the t of siete.' },
      { speak: { text: 'cuarenta y siete, noventa y nueve, cien', say: 'kwah-REHN-tah ee SYEH-teh, noh-BEHN-tah ee NWEH-beh, SYEHN', means: '47, 99, 100' } },
      {
        check: {
          ask: 'Someone tells you a room number: “setenta y cuatro.” Which room?',
          replies: ['64', '47', '74'],
          right: 2,
          why: 'Setenta, with the t of siete, is 70; y cuatro adds 4. So 74. Sixty-four would be sesenta y cuatro.',
        },
      },
      {
        say: 'For age, Spanish says you “have” years, using tener. Learn the question and answer as chunks; SPAN 102 teaches all of tener.',
        board: {
          title: 'Age and phone',
          lines: [
            '¿Cuántos años tienes? — How old are you?',
            'Tengo veinte años. — I am twenty. (I have 20 years)',
            '21: Tengo veintiún años (uno → un before masc. nouns)',
            '¿Cuál es tu número de teléfono?',
            'Mi número es… — then the digits',
          ],
        },
      },
      { phrase: { text: '¿Cuántos años tienes?', say: 'KWAHN-tohs AH-nyohs TYEH-nehs', means: 'How old are you?' } },
      { speak: { text: 'Tengo veinte años.', say: 'TEHN-goh BAYN-teh AH-nyohs', means: 'I am twenty years old.' } },
      { say: 'Uno shortens to un before a masculine noun: un euro, one euro. So twenty-one euros is veintiún euros, with an accent. A feminine noun takes una.' },
      { say: 'Keep the tilde on años. Without it, you are saying something very different about yourself. Yes, really.' },
      {
        check: {
          ask: 'You are twenty-one. Which sentence is right?',
          replies: ['Soy veintiún años.', 'Tengo veintiún años.', 'Tengo veintiuno años.'],
          right: 1,
          why: 'Age takes tener, not ser. And uno shortens to un before a masculine noun: veintiún años.',
        },
      },
      { say: 'Phone numbers: say the digits one at a time and anyone will follow. Many Spaniards group them in pairs, so listen for veinte or treinta.' },
      {
        listen: {
          text: 'Mi número es seis, cero, dos, cuatro, ocho, uno, nueve, tres, cinco.',
          ask: 'Which number did you hear?',
          replies: ['602 481 935', '602 418 935', '612 481 953'],
          right: 0,
          why: 'Seis cero dos, cuatro ocho uno, nueve tres cinco: 602 481 935. Write each digit as you hear it.',
        },
      },
      {
        lab: {
          title: 'Prices at Doña Carmen’s stall',
          at: 2,
          intro: 'Come over to the market stall. Doña Carmen sells by the kilo, and she says her prices fast. Ask, listen, and keep count.',
          steps: [
            { do: 'Point at the oranges and ask', see: 'You say “Buenos días. ¿Cuánto cuesta?” — how much is it? She says “Las naranjas, dos euros el kilo.”' },
            {
              do: 'Ask about the tomatoes',
              ask: 'She says: “Los tomates, tres cincuenta.” What do they cost?',
              replies: ['€3.15 a kilo', '€3.50 a kilo', '€13.50 a kilo'],
              right: 1,
              why: 'Tres cincuenta is three euros fifty — a price is often said as euros, then cents, with no word between.',
            },
            {
              do: 'Ask about the strawberries',
              ask: 'She says: “Las fresas, catorce euros la caja.” How much is the box?',
              replies: ['€4', '€14', '€40'],
              right: 1,
              why: 'Catorce is 14. Cuatro is 4 and cuarenta is 40 — listen for the -orce ending.',
            },
            { do: 'Pay and say thank you', see: 'You buy a kilo of oranges, hand her two euros and say “Gracias, hasta luego.” She tucks in an extra one: “¡Y una para tu profesora!”' },
          ],
          record: 'Write the prices you heard, in digits and in Spanish words.',
          after: 'Prices come fast, but they are just numbers. In SPAN 103 we go past a hundred and haggle properly.',
        },
      },
      {
        solve: {
          title: 'The market bill',
          prompt: 'You buy three things at the market. The cheese is `veinticinco` euros, the honey is `doce` euros, and a basket of fruit is `cuarenta y ocho` euros. How many euros in all? Type the number in digits.',
          answer: 85,
          unit: 'euros',
          accept: ['ochenta y cinco', 'ochenta y cinco euros'],
          hints: ['Turn each into digits first: veinticinco is 25, doce is 12.', 'Cuarenta y ocho is 48. Now add 25 + 12 + 48.'],
          solution: 'veinticinco = 25, doce = 12, cuarenta y ocho = 48. 25 + 12 + 48 = 85 — ochenta y cinco euros.',
          after: 'Ochenta y cinco. Say it aloud once: the tens, then y, then the unit.',
        },
      },
      { translate: { ask: 'Write in Spanish words: 15', accept: ['quince'], hint: 'It starts like a queen.' } },
      { translate: { ask: 'Write in Spanish: I am twenty years old.', accept: ['Tengo veinte años.', 'Tengo 20 años.', 'Yo tengo veinte años.', 'Yo tengo 20 años.'], hint: 'Use tener: Tengo … años.' } },
      {
        explain: {
          ask: 'Explain how to build any Spanish number from 31 to 99, with one example.',
          look: ['tens', 'y', 'three words', 'treinta'],
          model: 'Say the tens word, then y, then the unit, as three words: treinta y uno is 31, sesenta y ocho is 68. Only 16–29 are joined into one word.',
        },
      },
      { pause: '¿Preguntas? Ask me about any number, or how to say your own phone number.' },
      { say: 'Count everything this week: stairs, cars, coins. Numbers only come fast once you stop translating them in your head.' },
    ],
    recap: [
      '0–15 are learned by heart; 16–19 are dieci- words and 20–29 veinti- words, each written as one word.',
      'From 31 to 99: tens + y + unit, three words — cuarenta y siete is 47. Exactly 100 is cien.',
      'Age uses tener: ¿Cuántos años tienes? Tengo veinte años. Before a noun, uno becomes un: veintiún años.',
      'Give a phone number digit by digit; a price like tres cincuenta is three euros fifty.',
    ],
    words: [
      { term: 'cero', means: 'zero', say: 'SEH-roh' },
      { term: 'once', means: 'eleven', say: 'OHN-seh' },
      { term: 'quince', means: 'fifteen', say: 'KEEN-seh' },
      { term: 'dieciséis', means: 'sixteen', say: 'dyeh-see-SAYSS' },
      { term: 'veinte', means: 'twenty', say: 'BAYN-teh' },
      { term: 'treinta y uno', means: 'thirty-one', say: 'TRAYN-tah ee OO-noh' },
      { term: 'sesenta', means: 'sixty', say: 'seh-SEHN-tah' },
      { term: 'setenta', means: 'seventy', say: 'seh-TEHN-tah' },
      { term: 'cien', means: 'one hundred (exactly)', say: 'SYEHN' },
      { term: '¿cuántos años tienes?', means: 'how old are you?', say: 'KWAHN-tohs AH-nyohs TYEH-nehs' },
      { term: 'tengo … años', means: 'I am … years old', say: 'TEHN-goh … AH-nyohs' },
      { term: 'el número de teléfono', means: 'the phone number', say: 'ehl NOO-meh-roh deh teh-LEH-foh-noh' },
      { term: '¿cuánto cuesta?', means: 'how much is it?', say: 'KWAHN-toh KWEHS-tah' },
      { term: 'el euro', means: 'the euro', say: 'ehl EH-oo-roh' },
    ],
    homework: {
      deed: 'Say your age and phone number aloud in Spanish, then count to 100',
      how: 'Write your phone number in Spanish words, digit by digit, and say it aloud three times. Say your age with Tengo … años. Then count from 1 to 100 aloud, by ones to 30 and by tens after that, and read three price tags in Spanish.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You see a new word, “pared” (wall). Where does the stress fall?',
    replies: ['PA-red, on the first syllable', 'pa-RED, on the last syllable', 'On both syllables equally', 'You cannot know without hearing it'],
    right: 1,
    why: 'Pared ends in d — not a vowel, n or s — so the last syllable is stressed: pah-REHD. The spelling always tells you.',
  },
  {
    ask: 'How is “hijo” (son) pronounced?',
    replies: ['HEE-joh', 'HEE-hoh', 'EE-hoh', 'EE-joh'],
    right: 2,
    why: 'The h is silent and the j is a breathy h from the throat, so hijo is EE-hoh.',
  },
  {
    ask: 'At 4 p.m. you walk up to a receptionist you have never met. Which greeting fits best?',
    replies: ['Buenas tardes. ¿Cómo está usted?', 'Buenos días. ¿Cómo está usted?', 'Buenas tardes. ¿Cómo estás tú?', 'Buenas noches. ¿Cómo estás?'],
    right: 0,
    why: 'Afternoon is buenas tardes, and a stranger in a formal setting gets usted: ¿Cómo está usted?',
  },
  {
    ask: 'A classmate is leaving, and you will see her in class tomorrow. What is the most fitting goodbye?',
    replies: ['Buenos días', 'Mucho gusto', 'Igualmente', 'Hasta mañana'],
    right: 3,
    why: 'Hasta mañana means see you tomorrow. Mucho gusto is for meeting someone, and buenos días is a greeting.',
  },
  {
    ask: 'Fill the gap: “Nosotros ___ de Chicago.”',
    replies: ['soy', 'es', 'somos', 'son'],
    right: 2,
    why: 'Nosotros, we, takes somos. Soy is I, es is he, she or you (formal), and son is they.',
  },
  {
    ask: 'Elena has just been introduced to you. Which word should she say?',
    replies: ['Encantada', 'Encantado', 'Me llamo', 'Hasta luego'],
    right: 0,
    why: 'Encantado and encantada agree with the speaker. Elena is a woman, so she says encantada.',
  },
  {
    ask: 'Joaquín asks you: “¿De dónde eres?” Which is a good answer?',
    replies: ['Me llamo Ohio.', 'Muy bien, gracias.', 'Es de Ohio.', 'Soy de Ohio.'],
    right: 3,
    why: '¿De dónde eres? asks where you are from. Soy de Ohio — I am from Ohio. Es de Ohio would mean he or she is from Ohio.',
  },
  {
    ask: 'You hear a bus number: “sesenta y siete.” Which bus is it?',
    replies: ['77', '67', '76', '57'],
    right: 1,
    why: 'Sesenta, with the s of seis, is 60; y siete adds 7. So 67. Setenta, with the t of siete, would be 70.',
  },
  {
    ask: 'How do you say “I am twenty-one years old”?',
    replies: ['Tengo veintiún años.', 'Tengo veintiuno años.', 'Soy veintiún años.', 'Tengo veinte y uno años.'],
    right: 0,
    why: 'Age uses tener, 21 is one word, and uno shortens to un before a masculine noun: Tengo veintiún años.',
  },
  {
    ask: 'At the market, the seller says the basket costs “catorce euros.” How much is that?',
    replies: ['4 euros', '14 euros', '40 euros', '44 euros'],
    right: 1,
    why: 'Catorce is 14. Cuatro is 4 and cuarenta is 40. Listen for the -orce ending.',
  },
];
