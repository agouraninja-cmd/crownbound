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
  {
    "id": "span101-5",
    "title": "Reading cold: names, stress and spelling traps",
    "minutes": 12,
    "goals": [
      "Read a Spanish surname you have never seen, using the sound and stress rules",
      "Handle gue, gui and the written accent",
      "Ask for a repeat, a slower pace or a spelling"
    ],
    "steps": [
      {
        "say": "Welcome back. Unit 1 gave you the rules. Now we make them automatic, on real names, the way you will meet them at work.",
        "board": {
          "title": "SPAN 101 · Lesson 5: Reading cold",
          "lines": [
            "Rule 1: sound out every letter, no guessing",
            "Rule 2: find the stress before you speak",
            "Rule 3: say it slowly, then at speed",
            "Check: say it again, then listen to a real voice"
          ]
        }
      },
      {
        "say": "First, one trap lesson 1 left out. G is a breathy h before e or i, but gue and gui have a silent u, and the g is hard, like “go.”",
        "board": {
          "title": "Two more spelling traps",
          "lines": [
            "gue → GEH, the u is silent: guerra",
            "gui → GEE, the u is silent: guitarra",
            "güe, güi → the dots wake the u: pingüino",
            "ge, gi → breathy h: gente, gimnasio"
          ]
        }
      },
      {
        "phrase": {
          "text": "Guerrero",
          "say": "geh-RREH-roh",
          "means": "A common surname, and a state in Mexico"
        }
      },
      {
        "phrase": {
          "text": "guitarra",
          "say": "gee-TAH-rrah",
          "means": "guitar"
        }
      },
      {
        "say": "Check Guerrero with Rule 2. It ends in a vowel, so the stress is on the next-to-last syllable: gue-RRE-ro. The rule works again."
      },
      {
        "say": "Accents are not decoration. Most mark a word that breaks the two stress rules. If you see no accent, trust the rules."
      },
      {
        "say": "Now accents. A written accent tells you the stress, and it beats the rules. Hernández would stress its last syllable, but the accent moves it.",
        "board": {
          "title": "Names with accents",
          "lines": [
            "Hernández   her-NAHN-dehs",
            "Gutiérrez   goo-TYEH-rrehs",
            "López   LOH-pehs",
            "Martínez   mar-TEE-nehs",
            "Rodríguez   roh-DREE-gehs"
          ]
        }
      },
      {
        "phrase": {
          "text": "Hernández",
          "say": "her-NAHN-dehs",
          "means": "A very common surname"
        }
      },
      {
        "phrase": {
          "text": "Rodríguez",
          "say": "roh-DREE-gehs",
          "means": "A very common surname"
        }
      },
      {
        "speak": {
          "text": "Gutiérrez",
          "say": "goo-TYEH-rrehs",
          "means": "A surname"
        }
      },
      {
        "speak": {
          "text": "Martínez",
          "say": "mar-TEE-nehs",
          "means": "A surname"
        }
      },
      {
        "say": "Spain says the z and the ce, ci as th, so Martínez ends in -neth there. Both are right. Pick one and be steady."
      },
      {
        "check": {
          "ask": "How do you say “guerra,” war?",
          "replies": [
            "GWEH-rrah",
            "GEH-rrah",
            "HEH-rrah"
          ],
          "right": 1,
          "why": "Gue has a silent u and a hard g: GEH-rrah. Only dots, as in güe, wake the u."
        }
      },
      {
        "say": "Ñ is its own letter, so Muñoz is moo-NYOHS. And a final z sounds like s in Latin America, so Muñoz ends the way Martínez does."
      },
      {
        "check": {
          "ask": "“Muñoz” has no written accent and ends in z. Which syllable is stressed?",
          "replies": [
            "The first: MU-ñoz",
            "The last: mu-ÑOZ",
            "Neither; both are equal"
          ],
          "right": 1,
          "why": "It ends in a consonant that is not n or s, so the last syllable carries the stress: moo-NYOHS."
        }
      },
      {
        "say": "Worked case, all rules at once: Rodríguez. The accent is on í, so the stress is there. Gue has a silent u, so the ending sounds like -gehs."
      },
      {
        "say": "Reading is half of it. The other half is rescuing a conversation when you do not catch a name. Learn these four chunks first.",
        "board": {
          "title": "When you get lost",
          "lines": [
            "Otra vez, por favor. — Again, please.",
            "Más despacio, por favor. — Slower, please.",
            "¿Cómo se escribe? — How is it spelled?",
            "No entiendo. — I don’t understand."
          ]
        }
      },
      {
        "phrase": {
          "text": "Más despacio, por favor.",
          "say": "mahs dehs-PAH-syoh pohr fah-BOHR",
          "means": "Slower, please."
        }
      },
      {
        "speak": {
          "text": "Otra vez, por favor.",
          "say": "OH-trah BEHS pohr fah-BOHR",
          "means": "Again, please."
        }
      },
      {
        "speak": {
          "text": "¿Cómo se escribe?",
          "say": "KOH-moh seh ehs-KREE-beh",
          "means": "How is it spelled?"
        }
      },
      {
        "speak": {
          "text": "No entiendo.",
          "say": "noh ehn-TYEHN-doh",
          "means": "I don’t understand."
        }
      },
      {
        "check": {
          "ask": "Someone says a long name very fast and you miss it. What is the best move?",
          "replies": [
            "Nod and hope",
            "Say “Otra vez, por favor. Más despacio.”",
            "Say “Adiós” and leave"
          ],
          "right": 1,
          "why": "Asking for it again, slower, is normal and polite. Native speakers ask the same of each other all day."
        }
      },
      {
        "say": "Notice that every one of those chunks carries por favor. It turns a demand into a request, and it costs you two words."
      },
      {
        "listen": {
          "text": "Se escribe ge, u, e, erre, erre, e, erre, o.",
          "ask": "Which name was spelled?",
          "replies": [
            "Guerrero",
            "Gutiérrez",
            "Guerra"
          ],
          "right": 0,
          "why": "Ge, u, e, erre, erre, e, erre, o is G-U-E-R-R-E-R-O: Guerrero. Gutiérrez would start ge, u, te."
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Slower, please.",
          "accept": [
            "Más despacio, por favor.",
            "Más despacio, por favor"
          ],
          "hint": "Más …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: How is it spelled?",
          "accept": [
            "¿Cómo se escribe?",
            "Cómo se escribe"
          ],
          "hint": "Cómo se …"
        }
      },
      {
        "say": "In the lab, say each name aloud before you pick an answer. Reading silently is not practice. Your mouth has to learn it."
      },
      {
        "lab": {
          "title": "Name tags at the table",
          "at": 0,
          "intro": "Come over to the demonstration table. Doña Carmen left a row of name tags for a market meeting. Read each one before you say it.",
          "steps": [
            {
              "do": "Read the first tag: Quintana",
              "ask": "How do you say it?",
              "replies": [
                "KEEN-tah-nah",
                "kwin-TAH-nah",
                "KWEEN-tah-nah"
              ],
              "right": 0,
              "why": "Qu says k, so keen. It ends in a vowel, so the stress is on the next-to-last syllable: keen-TAH-nah."
            },
            {
              "do": "Read the second tag: Jiménez",
              "ask": "How do you say it?",
              "replies": [
                "Hard j, stress on the first: JEE-meh-nehs",
                "Breathy h, stress on the second: hee-MEH-nehs",
                "Breathy h, stress on the last: hee-meh-NEHS"
              ],
              "right": 1,
              "why": "J is the breathy h, and the written accent on é puts the stress there: hee-MEH-nehs."
            },
            {
              "do": "Read the third tag: Zaragoza",
              "ask": "Which syllable is loudest?",
              "replies": [
                "The second: ra",
                "The third: go",
                "The last: za"
              ],
              "right": 1,
              "why": "It ends in a vowel, so the stress is on the next-to-last syllable: sah-rah-GOH-sah."
            },
            {
              "do": "Ask Doña Carmen to repeat her own name",
              "see": "You say “Otra vez, por favor.” She laughs and says, “Doña Carmen,” slowly, and lets you try it twice."
            }
          ],
          "record": "Write the three tag names and mark the stressed syllable of each.",
          "after": "You read three names you had never seen, using rules and nothing else. That is a real skill."
        }
      },
      {
        "say": "One last check on your own. Find the accent first. If there is none, look at the last letter. That order never fails."
      },
      {
        "solve": {
          "title": "Which syllable?",
          "prompt": "Hernández has three syllables: her, nán, dez. Which one carries the stress? Type 1, 2 or 3.",
          "answer": 2,
          "hints": [
            "Look for the written accent first. It beats the usual rules.",
            "The accent is on the á, in the middle syllable."
          ],
          "solution": "The written accent sits on á, in nán, the second syllable: her-NÁN-dez.",
          "after": "The second. A written accent always has the last word."
        }
      },
      {
        "note": {
          "prompt": "In your own words, write your three steps for saying a name you have never seen.",
          "example": "First I sound out the letters, then I find the stress, then I…"
        }
      },
      {
        "pause": "¿Preguntas? Ask me about any name you have wondered how to say."
      },
      {
        "say": "Read names on every list you meet this week. Each one is a free practice round."
      }
    ],
    "recap": [
      "G before e or i is a breathy h, but gue and gui keep a hard g with a silent u; güe and güi wake the u.",
      "A written accent sets the stress and beats the usual rules: Hernández is her-NÁN-dez.",
      "Mark the stress before you speak; the same two rules work on every new word.",
      "Otra vez, más despacio and ¿cómo se escribe? rescue a conversation when you miss a word."
    ],
    "words": [
      {
        "term": "la guitarra",
        "means": "the guitar",
        "say": "lah gee-TAH-rrah"
      },
      {
        "term": "la guerra",
        "means": "the war",
        "say": "lah GEH-rrah"
      },
      {
        "term": "el pingüino",
        "means": "the penguin",
        "say": "ehl peen-GWEE-noh"
      },
      {
        "term": "el apellido",
        "means": "the family name",
        "say": "ehl ah-peh-YEE-doh"
      },
      {
        "term": "la sílaba",
        "means": "the syllable",
        "say": "lah SEE-lah-bah"
      },
      {
        "term": "la letra",
        "means": "the letter",
        "say": "lah LEH-trah"
      },
      {
        "term": "otra vez",
        "means": "again",
        "say": "OH-trah BEHS"
      },
      {
        "term": "más despacio",
        "means": "slower",
        "say": "mahs dehs-PAH-syoh"
      },
      {
        "term": "no entiendo",
        "means": "I don’t understand",
        "say": "noh ehn-TYEHN-doh"
      },
      {
        "term": "¿cómo se escribe?",
        "means": "how is it spelled?",
        "say": "KOH-moh seh ehs-KREE-beh"
      }
    ],
    "homework": {
      "deed": "Read ten real surnames aloud with the stress marked first",
      "how": "1. Collect ten Spanish surnames from a real source: your contacts, a sports roster, film credits, a mailbox list.\n2. Write each one and mark the stressed syllable before you say it.\n3. Say each aloud, slowly, then at speed.\n4. Check them against a pronunciation page and count your hits.\n5. Keep the list with your hit count.",
      "link": "https://forvo.com"
    }
  },
  {
    "id": "span101-6",
    "title": "Tú or usted: greeting people in real places",
    "minutes": 12,
    "goals": [
      "Choose tú or usted for the person in front of you",
      "Use the small polite words: con permiso, disculpe, perdón",
      "Close a conversation politely in both registers"
    ],
    "steps": [
      {
        "say": "Unit 1 gave you tú and usted. Today you use them on the people you will actually meet: customers, coworkers, neighbors, kids.",
        "board": {
          "title": "SPAN 101 · Lesson 6: Your “you” at work",
          "lines": [
            "Customers, clients, older people: usted",
            "Coworkers your age, kids, friends: tú",
            "Not sure? Usted first, and watch what they use",
            "One moment can need both"
          ]
        }
      },
      {
        "say": "Picture a cashier. A woman of about sixty comes up with her granddaughter. To her you say usted. To the little girl, tú. Same minute, two yous."
      },
      {
        "say": "Notice ayudarle: the -le on the end is the formal you, attached to the verb. You do not need the grammar yet. Learn it as a chunk."
      },
      {
        "phrase": {
          "text": "¿En qué puedo ayudarle?",
          "say": "ehn KEH PWEH-doh ah-yoo-DAHR-leh",
          "means": "How can I help you? (formal)"
        }
      },
      {
        "phrase": {
          "text": "¿Qué desea?",
          "say": "keh deh-SEH-ah",
          "means": "What would you like? (formal, in shops)"
        }
      },
      {
        "speak": {
          "text": "Buenas tardes, señora. ¿Qué desea?",
          "say": "BWEH-nahs TAHR-dehs, seh-NYOH-rah. keh deh-SEH-ah",
          "means": "Good afternoon, ma’am. What would you like?"
        }
      },
      {
        "say": "Titles carry respect. Señor is Mr. and señora is a grown woman. Don and doña put respect before a first name, and they usually go with usted.",
        "board": {
          "title": "Titles",
          "lines": [
            "señor (sir) · señora (ma’am, any grown woman)",
            "señorita: a girl or young woman, if she likes it",
            "don Luis · doña Carmen: respect plus first name",
            "Keep title and usted until they invite you to drop both"
          ]
        }
      },
      {
        "say": "Too formal costs you nothing. Too casual can offend. That is why usted is the safe first choice with anyone you do not know."
      },
      {
        "check": {
          "ask": "A man in his seventies, a stranger, comes to your counter. Which opening fits?",
          "replies": [
            "¿Qué quieres?",
            "¿Qué desea, señor?",
            "¿Qué tal, amigo?"
          ],
          "right": 1,
          "why": "A stranger, and an older one, calls for usted and a title: ¿Qué desea, señor? Quieres is tú, which is too casual here."
        }
      },
      {
        "say": "Listen to what they use with you. If a customer says tú to you, you may answer tú. And in some regions, people use usted even with friends."
      },
      {
        "say": "Now the tiny words that open doors. Spanish speakers use them constantly, and they make you sound kind before you say anything else.",
        "board": {
          "title": "Small polite words",
          "lines": [
            "Por favor · Gracias · De nada",
            "Perdón: sorry; also excuse me after a bump",
            "Disculpe: excuse me, to get someone’s attention",
            "Con permiso: excuse me, passing by or going in"
          ]
        }
      },
      {
        "phrase": {
          "text": "Con permiso.",
          "say": "kohn pehr-MEE-soh",
          "means": "Excuse me. (squeezing past)"
        }
      },
      {
        "phrase": {
          "text": "Disculpe, señora.",
          "say": "dees-KOOL-peh, seh-NYOH-rah",
          "means": "Excuse me, ma’am."
        }
      },
      {
        "speak": {
          "text": "Perdón. De nada.",
          "say": "pehr-DOHN. deh NAH-dah",
          "means": "Sorry. You’re welcome."
        }
      },
      {
        "say": "One more chunk, the best way to end any service. It has a usted form and a tú form, and learning both takes ten seconds.",
        "board": {
          "title": "A kind goodbye",
          "lines": [
            "Que tenga un buen día. (usted)",
            "Que tengas un buen día. (tú)",
            "Have a good day.",
            "Add ¡Hasta luego! if you will see them again"
          ]
        }
      },
      {
        "phrase": {
          "text": "Que tenga un buen día.",
          "say": "keh TEHN-gah oon bwehn DEE-ah",
          "means": "Have a good day. (formal)"
        }
      },
      {
        "speak": {
          "text": "Que tengas un buen día.",
          "say": "keh TEHN-gahs oon bwehn DEE-ah",
          "means": "Have a good day. (friendly)"
        }
      },
      {
        "check": {
          "ask": "You are saying goodbye to a customer you met a minute ago. Which fits?",
          "replies": [
            "Que tengas un buen día.",
            "Que tenga un buen día.",
            "Hasta mañana, amigo."
          ],
          "right": 1,
          "why": "A customer gets usted, so tenga with no s. The final s of tengas marks tú."
        }
      },
      {
        "say": "One more note for work: ask your manager how customers are greeted there. Some places choose a friendly tú, and many choose usted."
      },
      {
        "note": {
          "prompt": "Write what you would say, tú or usted, to your boss, a customer, a friend’s grandmother and a child.",
          "example": "Boss: usted…"
        }
      },
      {
        "say": "Joaquín will be watching the lab. Each choice is about the person in front of you, not about which words you like best."
      },
      {
        "lab": {
          "title": "Tú or usted at the café",
          "at": 1,
          "intro": "Come over to the café table. People come and go all afternoon, and each one needs the right “you.” Joaquín watches to see if you pick well.",
          "steps": [
            {
              "do": "An elderly man at the next table stands to leave",
              "ask": "What do you say as he goes?",
              "replies": [
                "Que tengas un buen día.",
                "Que tenga un buen día.",
                "Hasta mañana, amigo."
              ],
              "right": 1,
              "why": "He is an older stranger, so usted: que tenga."
            },
            {
              "do": "Joaquín’s little sister Pili runs in and waves",
              "ask": "How do you ask how she is?",
              "replies": [
                "¿Cómo estás?",
                "¿Cómo está usted?",
                "¿Qué desea?"
              ],
              "right": 0,
              "why": "A child gets tú: ¿Cómo estás? Pili grins."
            },
            {
              "do": "The café is packed and you need to get past a stranger",
              "ask": "What do you say?",
              "replies": [
                "Con permiso.",
                "Mucho gusto.",
                "Hasta luego."
              ],
              "right": 0,
              "why": "Con permiso is how you ask to pass, with no touching and no fuss."
            },
            {
              "do": "Thank Joaquín for the coffee",
              "see": "You say “Gracias, Joaquín.” He answers “De nada,” and wipes the same spot on the table again."
            }
          ],
          "after": "Four people, three registers, one smooth afternoon. You read each person and chose."
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Excuse me, ma’am. (formal)",
          "accept": [
            "Disculpe, señora.",
            "Perdón, señora."
          ],
          "hint": "Dis…"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: How can I help you? (formal)",
          "accept": [
            "¿En qué puedo ayudarle?",
            "¿En qué le puedo ayudar?"
          ],
          "hint": "¿En qué …"
        }
      },
      {
        "listen": {
          "text": "Buenas tardes, señora. ¿Qué desea?",
          "ask": "What is the speaker asking?",
          "replies": [
            "What would you like?",
            "How are you?",
            "What is your name?"
          ],
          "right": 0,
          "why": "¿Qué desea? is the polite shop question: what would you like?"
        }
      },
      {
        "say": "Many speakers add a name: Buenas tardes, señora Ruiz. It is warm and clear, and you can use it with any greeting."
      },
      {
        "pause": "¿Preguntas? Ask me which “you” to use with someone in your own life."
      },
      {
        "say": "The test is simple: would you say it to your grandmother? If not, soften it with usted."
      }
    ],
    "recap": [
      "Customers, clients and older strangers get usted; coworkers your age, friends and children get tú; when unsure, start with usted.",
      "Señor, señora, don and doña bring respect and stay with usted.",
      "Con permiso, disculpe, perdón and de nada are the polite small words used every day.",
      "Que tenga un buen día (usted) and que tengas un buen día (tú) close a conversation well."
    ],
    "words": [
      {
        "term": "¿en qué puedo ayudarle?",
        "means": "how can I help you?",
        "say": "ehn KEH PWEH-doh ah-yoo-DAHR-leh"
      },
      {
        "term": "¿qué desea?",
        "means": "what would you like?",
        "say": "keh deh-SEH-ah"
      },
      {
        "term": "señor",
        "means": "sir; Mr.",
        "say": "seh-NYOHR"
      },
      {
        "term": "señora",
        "means": "ma’am; Mrs.",
        "say": "seh-NYOH-rah"
      },
      {
        "term": "con permiso",
        "means": "excuse me (passing)",
        "say": "kohn pehr-MEE-soh"
      },
      {
        "term": "disculpe",
        "means": "excuse me (formal)",
        "say": "dees-KOOL-peh"
      },
      {
        "term": "perdón",
        "means": "sorry; pardon",
        "say": "pehr-DOHN"
      },
      {
        "term": "de nada",
        "means": "you’re welcome",
        "say": "deh NAH-dah"
      },
      {
        "term": "que tenga un buen día",
        "means": "have a good day (formal)",
        "say": "keh TEHN-gah oon bwehn DEE-ah"
      },
      {
        "term": "que tengas un buen día",
        "means": "have a good day (friendly)",
        "say": "keh TEHN-gahs oon bwehn DEE-ah"
      }
    ],
    "homework": {
      "deed": "Make a tú or usted map of ten people in your life",
      "how": "1. Write ten real people you see in a week: a boss, a classmate, a cashier, a neighbor, a grandparent, a child.\n2. Next to each, write tú or usted and one reason.\n3. For each, write one greeting and one goodbye in Spanish.\n4. Say all ten aloud.\n5. If you meet a Spanish speaker this week, use one of them in real life."
    }
  },
  {
    "id": "span101-7",
    "title": "Spell it, say it: names, jobs and who is who",
    "minutes": 13,
    "goals": [
      "Spell any name or email address aloud in Spanish letter names",
      "Say what people do, with o and a job endings",
      "Introduce a third person with te presento a"
    ],
    "steps": [
      {
        "say": "Names get spelled wrong more than anything else at work. Today you learn to take one down and give yours clearly.",
        "board": {
          "title": "SPAN 101 · Lesson 7: Spell it, say it",
          "lines": [
            "¿Cómo se escribe su apellido?",
            "Say the letter names; say doubled letters twice",
            "Soy, eres, es, somos, son with real jobs",
            "Te presento a… introduces a friend"
          ]
        }
      },
      {
        "say": "The method is the one from lesson 1: say each letter by its name. Double letters get said twice. Rr is erre, erre. Ll is ele, ele."
      },
      {
        "say": "Some letters sound alike, so ask: ¿Con jota o con ge? Jorge starts with jota. Gerardo starts with ge, which also sounds like a breathy h."
      },
      {
        "phrase": {
          "text": "¿Cómo se escribe su apellido?",
          "say": "KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh",
          "means": "How do you spell your family name?"
        }
      },
      {
        "phrase": {
          "text": "Se escribe ele, o, pe, e, zeta.",
          "say": "seh ehs-KREE-beh EH-leh, OH, PEH, EH, SEH-tah",
          "means": "It is spelled L-O-P-E-Z."
        }
      },
      {
        "speak": {
          "text": "Se escribe ese, a, ene, te, i, a, ge, o.",
          "say": "seh ehs-KREE-beh EH-seh, AH, EH-neh, TEH, EE, AH, HEH, OH",
          "means": "S-A-N-T-I-A-G-O"
        }
      },
      {
        "say": "Email addresses have their own words. You will say them every time you give a contact.",
        "board": {
          "title": "Saying an email",
          "lines": [
            "@ arroba   · . punto   · - guion   · _ guion bajo",
            "ana.diaz@correo.com",
            "ana punto diaz arroba correo punto com",
            "Spell the unusual parts, letter by letter"
          ]
        }
      },
      {
        "say": "For an accent, say the letter and add con acento: i con acento. Many people leave the accents out of emails, so ask if it matters."
      },
      {
        "phrase": {
          "text": "arroba",
          "say": "ah-RROH-bah",
          "means": "the @ sign"
        }
      },
      {
        "speak": {
          "text": "ana punto diaz arroba correo punto com",
          "say": "AH-nah POON-toh DEE-ahs ah-RROH-bah koh-RREH-oh POON-toh kohm",
          "means": "ana.diaz@correo.com"
        }
      },
      {
        "say": "Now jobs. After soy or es, Spanish says the job with no “a.” Many change the ending: o becomes a for a woman, and -or becomes -ora.",
        "board": {
          "title": "Jobs: o / a",
          "lines": [
            "cocinero / cocinera (cook)",
            "cajero / cajera (cashier)",
            "enfermero / enfermera (nurse)",
            "vendedor / vendedora (seller) · estudiante (both)"
          ]
        }
      },
      {
        "say": "Words ending in -ante or -ista do not change: soy estudiante and soy artista, whoever you are. Listen for the last letter of each job."
      },
      {
        "speak": {
          "text": "Soy estudiante.",
          "say": "SOY ehs-too-DYAHN-teh",
          "means": "I am a student."
        }
      },
      {
        "speak": {
          "text": "Ella es cocinera.",
          "say": "EH-yah ehs koh-see-NEH-rah",
          "means": "She is a cook."
        }
      },
      {
        "phrase": {
          "text": "Ellos son enfermeros.",
          "say": "EH-yohs sohn ehn-fehr-MEH-rohs",
          "means": "They are nurses. (men, or a mixed group)"
        }
      },
      {
        "say": "A mixed group takes the masculine plural. A table of two women and one man are ellos, and they are enfermeros if all three are nurses."
      },
      {
        "check": {
          "ask": "Fill the gaps: “Marta ___ enfermera y yo ___ cajero.”",
          "replies": [
            "es … soy",
            "soy … es",
            "es … eres"
          ],
          "right": 0,
          "why": "Marta is she, so es. I am yo, so soy. Cajero ends in o because the speaker is a man."
        }
      },
      {
        "say": "Last, introducing someone. The phrase is te presento a for a friend and le presento a for someone formal.",
        "board": {
          "title": "Introducing a person",
          "lines": [
            "Te presento a Rosa. (tú)",
            "Le presento a Rosa. (usted)",
            "Este es Luis. Esta es Rosa. (this is)",
            "Mucho gusto. · Igualmente."
          ]
        }
      },
      {
        "say": "After an introduction, say Mucho gusto and step back so the two can talk. A good host makes the first words easy and then lets go."
      },
      {
        "phrase": {
          "text": "Te presento a Rosa.",
          "say": "teh preh-SEHN-toh ah RROH-sah",
          "means": "Let me introduce you to Rosa. (tú)"
        }
      },
      {
        "check": {
          "ask": "You introduce your friend Ana to your boss. Which sentence?",
          "replies": [
            "Te presento a Ana.",
            "Le presento a Ana.",
            "Soy Ana."
          ],
          "right": 1,
          "why": "Your boss gets usted, so le presento a. Te presento a is for a friend."
        }
      },
      {
        "say": "In the lab you play the host. Ask the question, catch each letter, and read the whole name back before you write it down."
      },
      {
        "lab": {
          "title": "Taking down a name",
          "at": 1,
          "intro": "Come over to the café table. Joaquín takes a reservation and you help him get the name right. Listen, ask and spell.",
          "steps": [
            {
              "do": "Ask for the family name",
              "see": "You say “¿Cómo se escribe su apellido?” The woman answers “Jiménez,” very fast."
            },
            {
              "do": "She spells it",
              "ask": "She says: “jota, i, eme, e, ene, e, zeta.” What is the name?",
              "replies": [
                "Jiménez",
                "Giménez",
                "Jimmenez"
              ],
              "right": 0,
              "why": "Jota is the Spanish j, so it starts with J. J-I-M-E-N-E-Z."
            },
            {
              "do": "Check the accent",
              "ask": "The written accent in Jiménez sits on…",
              "replies": [
                "the first e",
                "the i",
                "the last e"
              ],
              "right": 0,
              "why": "It is Jiménez, with the accent on the first e. You say hee-MEH-nehs."
            },
            {
              "do": "Read it back",
              "see": "You say “Jiménez, jota, i, eme, e, ene, e, zeta. ¿Correcto?” She smiles. “Perfecto.”"
            }
          ],
          "after": "Hear it, spell it, read it back. Doing all three means the name is right."
        }
      },
      {
        "solve": {
          "title": "Joaquín’s dictation",
          "prompt": "Joaquín dictates a name by letter names: ese, a, ene, te, i, a, ge, o. Write the name.",
          "answer": "Santiago",
          "accept": [
            "santiago",
            "SANTIAGO"
          ],
          "hints": [
            "Ese is S. Write one letter for each name.",
            "S, A, N, T… then i, a, ge, o."
          ],
          "solution": "ese = S, a = A, ene = N, te = T, i = I, a = A, ge = G, o = O: SANTIAGO.",
          "after": "Santiago, a name you can now write from the sound alone."
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: She is a cook.",
          "accept": [
            "Ella es cocinera.",
            "Es cocinera."
          ],
          "hint": "Use es, and end the job in a."
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Let me introduce you to Luis. (tú)",
          "accept": [
            "Te presento a Luis."
          ],
          "hint": "Te …"
        }
      },
      {
        "listen": {
          "text": "Ella es Rosa. Es enfermera y es de México.",
          "ask": "What did you learn about Rosa?",
          "replies": [
            "She is a nurse from Mexico.",
            "She is a cook from Mexico.",
            "She is a nurse from Spain."
          ],
          "right": 0,
          "why": "Es enfermera: she is a nurse. Es de México: she is from Mexico."
        }
      },
      {
        "explain": {
          "ask": "Explain, step by step, how you make sure you have a stranger’s name right.",
          "look": [
            "ask",
            "spell",
            "read it back",
            "letter"
          ],
          "model": "I ask ¿Cómo se escribe? and write the letters as they say them. Then I read the whole name back to them letter by letter and ask if it is correct."
        }
      },
      {
        "pause": "¿Preguntas? Ask me about a name you find hard to spell aloud."
      },
      {
        "say": "A name spelled right is the first piece of respect you give someone."
      }
    ],
    "recap": [
      "Take a name down by asking ¿Cómo se escribe?, writing each letter, and reading it all back.",
      "Say double letters twice; say email symbols by their names: arroba, punto, guion.",
      "After soy or es, a job takes no “a,” and many jobs change o to a or -or to -ora for a woman.",
      "Te presento a is for a friend and le presento a for someone you address as usted."
    ],
    "words": [
      {
        "term": "¿cómo se escribe su apellido?",
        "means": "how do you spell your family name?",
        "say": "KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh"
      },
      {
        "term": "arroba",
        "means": "the @ sign",
        "say": "ah-RROH-bah"
      },
      {
        "term": "punto",
        "means": "dot; period",
        "say": "POON-toh"
      },
      {
        "term": "guion",
        "means": "hyphen",
        "say": "GYOHN"
      },
      {
        "term": "el correo electrónico",
        "means": "email",
        "say": "ehl koh-RREH-oh eh-lehk-TROH-nee-koh"
      },
      {
        "term": "el cocinero",
        "means": "the cook",
        "say": "ehl koh-see-NEH-roh"
      },
      {
        "term": "la cajera",
        "means": "the cashier (woman)",
        "say": "lah kah-HEH-rah"
      },
      {
        "term": "la enfermera",
        "means": "the nurse (woman)",
        "say": "lah ehn-fehr-MEH-rah"
      },
      {
        "term": "el vendedor",
        "means": "the seller (man)",
        "say": "ehl behn-deh-DOHR"
      },
      {
        "term": "te presento a",
        "means": "let me introduce you to",
        "say": "teh preh-SEHN-toh ah"
      },
      {
        "term": "este es",
        "means": "this is (a man)",
        "say": "EHS-teh EHS"
      },
      {
        "term": "esta es",
        "means": "this is (a woman)",
        "say": "EHS-tah EHS"
      }
    ],
    "homework": {
      "deed": "Record yourself spelling your name and email in Spanish",
      "how": "1. Write your full name, your email address and your street name.\n2. Write each one out in Spanish letter names, with arroba and punto where needed.\n3. Record yourself on your phone, slowly.\n4. Play it back and write down what you hear, as a stranger would.\n5. Compare with the original and fix any letter you stumbled on."
    }
  },
  {
    "id": "span101-8",
    "title": "Numbers under pressure: totals, phones and look-alikes",
    "minutes": 13,
    "goals": [
      "Tell apart the look-alike numbers 13 and 30 through 19 and 90",
      "Add and subtract in Spanish with más, menos and son",
      "Read a number back to check it"
    ],
    "steps": [
      {
        "say": "Unit 1 taught you to count to a hundred. Now we make it quick and safe, because a number heard wrong is a wrong order, a wrong room or a missed call.",
        "board": {
          "title": "SPAN 101 · Lesson 8: Numbers under pressure",
          "lines": [
            "The look-alikes: 13/30, 14/40 … 19/90",
            "13–15 end soft (-ce); 16–19 start dieci-; tens end -nta",
            "más (+) · menos (−) · son (=)",
            "Read it back: Repito… ¿Es correcto?"
          ]
        }
      },
      {
        "say": "The look-alikes are trece and treinta, catorce and cuarenta. Teens 13–15 end in soft -ce, tens in clear -nta; 16–19 start dieci-."
      },
      {
        "say": "Trick for the ear: trece ends in a soft s sound, TREH-seh. Treinta ends in a clear ta, TRAYN-tah. Listen to the ending first.",
        "board": {
          "title": "The look-alikes side by side",
          "lines": [
            "13 trece · 30 treinta",
            "14 catorce · 40 cuarenta",
            "15 quince · 50 cincuenta",
            "16 dieciséis · 60 sesenta",
            "17 diecisiete · 70 setenta"
          ]
        }
      },
      {
        "phrase": {
          "text": "trece, treinta",
          "say": "TREH-seh, TRAYN-tah",
          "means": "13, 30"
        }
      },
      {
        "phrase": {
          "text": "catorce, cuarenta",
          "say": "kah-TOHR-seh, kwah-REHN-tah",
          "means": "14, 40"
        }
      },
      {
        "phrase": {
          "text": "diecisiete, setenta",
          "say": "dyeh-see-SYEH-teh, seh-TEHN-tah",
          "means": "17, 70"
        }
      },
      {
        "speak": {
          "text": "quince, cincuenta",
          "say": "KEEN-seh, seen-KWEHN-tah",
          "means": "15, 50"
        }
      },
      {
        "say": "Say each pair aloud three times, slowly. Your mouth has to learn the difference as much as your ear does."
      },
      {
        "say": "Arithmetic uses three words. Más is plus, menos is minus, and son is the answer: “are.”",
        "board": {
          "title": "Saying a sum",
          "lines": [
            "veinte más treinta son cincuenta",
            "noventa menos cuarenta son cincuenta",
            "one thing: uno más uno es dos",
            "son = they are, so more than one"
          ]
        }
      },
      {
        "speak": {
          "text": "veinte más treinta son cincuenta",
          "say": "BAYN-teh mahs TRAYN-tah sohn seen-KWEHN-tah",
          "means": "20 + 30 = 50"
        }
      },
      {
        "speak": {
          "text": "noventa menos cuarenta son cincuenta",
          "say": "noh-BEHN-tah MEH-nohs kwah-REHN-tah sohn seen-KWEHN-tah",
          "means": "90 − 40 = 50"
        }
      },
      {
        "say": "Sums read left to right, and the answer comes last. There is nothing new in the numbers, only the three little words around them."
      },
      {
        "check": {
          "ask": "You hear “Son catorce.” Which number is it?",
          "replies": [
            "40",
            "14",
            "4"
          ],
          "right": 1,
          "why": "Catorce is 14, with the soft -ce. Cuarenta, 40, ends in -nta."
        }
      },
      {
        "say": "Spain and much of Latin America write a decimal with a comma: 3,50 euros. Mexico and the U.S. use a period. Both mean tres con cincuenta."
      },
      {
        "say": "Now the safety habit. Whenever a number matters, say it back and ask if it is right. Professionals do this in every language.",
        "board": {
          "title": "Read it back",
          "lines": [
            "Repito: cinco, cinco, cinco, cero, uno, dos, cuatro.",
            "¿Es correcto?",
            "Sí, es correcto. · No, es…",
            "Dígito por dígito, por favor."
          ]
        }
      },
      {
        "say": "The same habit works for a price, a room or a date: say it back, wait for a yes, and only then write it down."
      },
      {
        "phrase": {
          "text": "Repito: seis, cero, dos. ¿Es correcto?",
          "say": "rreh-PEE-toh: SAYSS, SEH-roh, DOHS. ehs koh-RREHK-toh",
          "means": "I repeat: 6, 0, 2. Is that right?"
        }
      },
      {
        "speak": {
          "text": "Dígito por dígito, por favor.",
          "say": "DEE-hee-toh pohr DEE-hee-toh, pohr fah-BOHR",
          "means": "Digit by digit, please."
        }
      },
      {
        "check": {
          "ask": "Someone gives you a phone number too fast. What do you say?",
          "replies": [
            "Dígito por dígito, por favor.",
            "Buenos días.",
            "No entiendo, adiós."
          ],
          "right": 0,
          "why": "Dígito por dígito slows them to one digit at a time, which is how a phone number is safest."
        }
      },
      {
        "solve": {
          "title": "Quick sum",
          "prompt": "Do this sum, then type the answer in digits: veintitrés más cuarenta y cinco son…",
          "answer": 68,
          "hints": [
            "Turn both into digits: veintitrés is 23, cuarenta y cinco is 45.",
            "Add 23 + 45."
          ],
          "solution": "23 + 45 = 68, sesenta y ocho.",
          "after": "Sesenta y ocho. Say the whole sentence aloud once."
        }
      },
      {
        "solve": {
          "title": "Take away",
          "prompt": "noventa y dos menos treinta y siete son… Type the answer in digits.",
          "answer": 55,
          "hints": [
            "Digits first: noventa y dos is 92, treinta y siete is 37.",
            "92 − 37."
          ],
          "solution": "92 − 37 = 55, cincuenta y cinco.",
          "after": "Cincuenta y cinco. Subtraction is the same road backward."
        }
      },
      {
        "say": "In the lab, Doña Carmen speaks at market speed. Catch the number, say it back and count the change in Spanish."
      },
      {
        "lab": {
          "title": "Change at the stall",
          "at": 2,
          "intro": "Come over to the market stall. Doña Carmen quotes totals fast. Catch the number, read it back, then work out the change.",
          "steps": [
            {
              "do": "Hear the total",
              "ask": "She says: “Son setenta y ocho euros.” What is the total?",
              "replies": [
                "87",
                "78",
                "68"
              ],
              "right": 1,
              "why": "Setenta is 70 and ocho is 8, so 78. Sesenta would be 60."
            },
            {
              "do": "Read it back",
              "see": "You say “Repito: setenta y ocho. ¿Es correcto?” She nods and says, “Sí, setenta y ocho.” Now you both know it."
            },
            {
              "do": "Pay with a big note",
              "ask": "You hand her cien euros. How much change?",
              "replies": [
                "12",
                "22",
                "32"
              ],
              "right": 1,
              "why": "100 − 78 = 22, veintidós."
            },
            {
              "do": "Say the change aloud",
              "see": "She counts it into your hand: “Veintidós.” You say it with her. The numbers have started to feel ordinary."
            }
          ],
          "after": "You caught it, checked it and did the math, all in Spanish."
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish words: 40",
          "accept": [
            "cuarenta"
          ],
          "hint": "Look-alike of catorce."
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Digit by digit, please.",
          "accept": [
            "Dígito por dígito, por favor."
          ],
          "hint": "Dígito …"
        }
      },
      {
        "listen": {
          "text": "Trece, treinta, quince, cincuenta.",
          "ask": "Which numbers did you hear?",
          "replies": [
            "13, 30, 15, 50",
            "30, 13, 50, 15",
            "13, 30, 50, 15"
          ],
          "right": 0,
          "why": "Trece 13, treinta 30, quince 15, cincuenta 50. The teens come soft, the tens come with -nta."
        }
      },
      {
        "note": {
          "prompt": "Write the pairs you still mix up, and a way to tell each apart.",
          "example": "14 and 40: catorce ends in -ce…"
        }
      },
      {
        "say": "If you only remember one thing, remember the ending: -ce is a teen, -nta is a ten, and dieci- starts the teens from 16."
      },
      {
        "pause": "¿Preguntas? Ask me about any pair of numbers that still sounds the same to you."
      },
      {
        "say": "Read a number back every time it matters. It takes three seconds and saves hours."
      }
    ],
    "recap": [
      "The look-alikes: 13 to 15 end soft in -ce, 16 to 19 start with dieci-, and the tens end in -nta; trece 13, treinta 30; catorce 14, cuarenta 40.",
      "Say sums with más, menos and son: veinte más treinta son cincuenta.",
      "Whenever a number matters, read it back: Repito… ¿Es correcto?",
      "Ask for dígito por dígito when a number comes too fast."
    ],
    "words": [
      {
        "term": "trece",
        "means": "thirteen",
        "say": "TREH-seh"
      },
      {
        "term": "treinta",
        "means": "thirty",
        "say": "TRAYN-tah"
      },
      {
        "term": "catorce",
        "means": "fourteen",
        "say": "kah-TOHR-seh"
      },
      {
        "term": "cuarenta",
        "means": "forty",
        "say": "kwah-REHN-tah"
      },
      {
        "term": "diecisiete",
        "means": "seventeen",
        "say": "dyeh-see-SYEH-teh"
      },
      {
        "term": "setenta",
        "means": "seventy",
        "say": "seh-TEHN-tah"
      },
      {
        "term": "más",
        "means": "plus; more",
        "say": "MAHS"
      },
      {
        "term": "menos",
        "means": "minus; less",
        "say": "MEH-nohs"
      },
      {
        "term": "son",
        "means": "are (they are); equals",
        "say": "SOHN"
      },
      {
        "term": "repito",
        "means": "I repeat",
        "say": "rreh-PEE-toh"
      },
      {
        "term": "¿es correcto?",
        "means": "is it right?",
        "say": "ehs koh-RREHK-toh"
      },
      {
        "term": "dígito por dígito",
        "means": "digit by digit",
        "say": "DEE-hee-toh pohr DEE-hee-toh"
      }
    ],
    "homework": {
      "deed": "Log fifteen real numbers in a day and say each in Spanish",
      "how": "1. During one day, copy fifteen real numbers: prices, bus numbers, house numbers, a phone number, an age.\n2. Write each in Spanish words.\n3. Say them aloud and, for any that matter, read it back as you would for a person.\n4. Do five sums from the list with más and menos.\n5. Keep the log as a page or a photo."
    }
  },
  {
    "id": "span101-9",
    "title": "At the front desk: welcome, name and sign-in",
    "minutes": 13,
    "goals": [
      "Welcome a Spanish-speaking visitor and take down name and phone correctly",
      "Know what a beginner does and does not do at a front desk",
      "Hand the visitor off to a coworker with a clear written note"
    ],
    "steps": [
      {
        "say": "Unit 3 is the job. Each lesson is one real workplace and the real tools there. First, a front desk at a community center.",
        "board": {
          "title": "SPAN 101 · Lesson 9: The front desk",
          "lines": [
            "Case: a community center, one visitor, one clipboard",
            "Tools: a sign-in sheet or a visitor log",
            "Spanish: welcome, name, spelling, phone",
            "English: a handoff note to a coworker"
          ]
        }
      },
      {
        "say": "You volunteer on Saturdays. A man comes in and says, “Buenas tardes.” You are not the interpreter. Your job is welcome, sign-in and a good handoff."
      },
      {
        "say": "Here is the whole script for a visitor. Five short lines, and you can say them with a smile before you know a hundred words.",
        "board": {
          "title": "The desk script",
          "lines": [
            "Buenas tardes. Bienvenido.",
            "¿En qué puedo ayudarle?",
            "¿Cómo se llama usted? ¿Cómo se escribe?",
            "¿Cuál es su número de teléfono?",
            "Un momento, por favor."
          ]
        }
      },
      {
        "say": "Know your role. A beginner at a desk can greet, take a name and a number, and bring the right person. That alone helps more than silence."
      },
      {
        "phrase": {
          "text": "Bienvenido. ¿En qué puedo ayudarle?",
          "say": "byehn-beh-NEE-doh. ehn KEH PWEH-doh ah-yoo-DAHR-leh",
          "means": "Welcome. How can I help you?"
        }
      },
      {
        "phrase": {
          "text": "¿Cuál es su número de teléfono?",
          "say": "KWAHL ehs soo NOO-meh-roh deh teh-LEH-foh-noh",
          "means": "What is your phone number?"
        }
      },
      {
        "speak": {
          "text": "Buenas tardes. Bienvenida.",
          "say": "BWEH-nahs TAHR-dehs. byehn-beh-NEE-dah",
          "means": "Good afternoon. Welcome. (to a woman)"
        }
      },
      {
        "say": "Bienvenido has two endings. Bienvenido is for one man. Bienvenida is for one woman. For a group say bienvenidos."
      },
      {
        "say": "Be honest about your level. One sentence builds trust right away: Hablo un poco de español. I speak a little Spanish. Learn it as a chunk."
      },
      {
        "phrase": {
          "text": "Hablo un poco de español.",
          "say": "AH-bloh oon POH-koh deh ehs-pah-NYOHL",
          "means": "I speak a little Spanish."
        }
      },
      {
        "say": "Now the sign-in sheet. Two columns matter most: nombre and apellido. Many people have two apellidos, and you write both.",
        "board": {
          "title": "The sign-in sheet",
          "lines": [
            "nombre = first name(s)",
            "apellido(s) = family name(s)",
            "Two apellidos are normal: García López",
            "Write both, in the order they say them",
            "Read it back: ¿Es correcto?"
          ]
        }
      },
      {
        "say": "Spanish speakers usually carry the first surname of each parent. García López means García from one side and López from the other. Never shorten it."
      },
      {
        "say": "Notice how the name and phone questions use su, the formal your. Tu is for friends. At a desk, your visitor gets su."
      },
      {
        "phrase": {
          "text": "Un momento, por favor.",
          "say": "oon moh-MEHN-toh pohr fah-BOHR",
          "means": "One moment, please."
        }
      },
      {
        "speak": {
          "text": "¿Cómo se llama usted?",
          "say": "KOH-moh seh YAH-mah oos-TEHD",
          "means": "What is your name? (formal)"
        }
      },
      {
        "speak": {
          "text": "¿Cómo se escribe su apellido?",
          "say": "KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh",
          "means": "How do you spell your family name?"
        }
      },
      {
        "speak": {
          "text": "Un momento, por favor.",
          "say": "oon moh-MEHN-toh pohr fah-BOHR",
          "means": "One moment, please."
        }
      },
      {
        "say": "Read the name back letter by letter. It feels slow, but it is faster than a coworker calling the wrong name across a waiting room."
      },
      {
        "check": {
          "ask": "Sofía says: “Me llamo Sofía Ramírez Torres.” What goes under Apellidos?",
          "replies": [
            "Ramírez",
            "Torres",
            "Ramírez Torres"
          ],
          "right": 2,
          "why": "Both apellidos belong in the field. Together they are her family name. Never drop one."
        }
      },
      {
        "say": "Now privacy, which every desk has. Ask only what the sheet asks. Keep the clipboard face-down. Do not read a name aloud to anyone else.",
        "board": {
          "title": "Standards at the desk",
          "lines": [
            "Ask only what the form asks",
            "Keep the sheet private",
            "Do not guess what you do not know",
            "Un momento · then bring the right person"
          ]
        }
      },
      {
        "check": {
          "ask": "A visitor asks how to apply for a benefit. You are not sure. What is your best move?",
          "replies": [
            "Give your best guess in simple Spanish",
            "Say “Un momento, por favor” and bring a staff member who can help",
            "Ask him to come back next week"
          ],
          "right": 1,
          "why": "A wrong answer can cost him weeks. Say un momento and bring someone who knows. You are not being unhelpful. You are being responsible."
        }
      },
      {
        "say": "In the lab you play the whole scene. Do not rush. The goal is a clean sign-in and a handoff your coworker can use."
      },
      {
        "lab": {
          "title": "The front desk, roleplayed",
          "at": 0,
          "intro": "Come over to the demonstration table. It is your desk. Mr. Hernández is arriving, and you have a clipboard. Play it through.",
          "steps": [
            {
              "do": "Welcome him",
              "ask": "It is 4 p.m. and he looks about sixty. What do you say?",
              "replies": [
                "Buenas tardes. Bienvenido. ¿En qué puedo ayudarle?",
                "Buenos días, amigo. ¿Qué quieres?",
                "Hasta luego. Bienvenido."
              ],
              "right": 0,
              "why": "Afternoon is buenas tardes, and a stranger of that age gets usted: ¿En qué puedo ayudarle?"
            },
            {
              "do": "Take his name",
              "see": "He says “Me llamo Luis Hernández Pérez.” You ask “¿Cómo se escribe su apellido?” He spells the first one: hache, e, erre, ene, a, ene, de, e, zeta."
            },
            {
              "do": "Write it down",
              "ask": "What goes under Apellidos?",
              "replies": [
                "Hernández",
                "Hernández Pérez",
                "Pérez"
              ],
              "right": 1,
              "why": "Both surnames, in the order he said them."
            },
            {
              "do": "Get his phone number",
              "see": "You say “¿Cuál es su número de teléfono?” He gives it digit by digit. You read it back: “Repito: seis, cero, dos, cinco, cinco, cinco, cero, uno, cuatro, siete. ¿Es correcto?”"
            },
            {
              "do": "Hand him off",
              "see": "You say “Un momento, por favor.” You walk to your coworker Dana and tell her, in English, who he is, how to spell it, his number and what he needs."
            }
          ],
          "after": "That is a front desk done right: warm, careful, honest about your level, and a clear handoff."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "The handoff note",
          "prompt": "Write Dana a short note in English. Luis Hernández Pérez, phone 602-555-0147, wants to sign up for the Thursday computer class, and prefers Spanish. Give his name, the phone number and what he needs.",
          "starter": "Dana, a man is here.",
          "tests": [
            {
              "name": "Between 25 and 90 words",
              "words": [
                25,
                90
              ]
            },
            {
              "name": "Both of his surnames",
              "uses": "Hern[aá]ndez\\s+P[eé]rez"
            },
            {
              "name": "His phone number",
              "uses": "555-0147"
            },
            {
              "name": "What he wants",
              "uses": "Thursday|computer"
            },
            {
              "name": "That he prefers Spanish",
              "uses": "Spanish"
            }
          ],
          "hints": [
            "Start with who he is and how his name is written.",
            "Put the phone number on its own line or after the name, then say what he wants and that he prefers Spanish."
          ],
          "solution": "Hi Dana, Luis Hernández Pérez is at the front desk. His phone is 602-555-0147. He would like to sign up for the Thursday computer class and prefers to speak Spanish. I told him one moment. Could you come say hello? I wrote his name with both surnames.",
          "review": "A good handoff has the full name with both surnames, the phone number, what he wants, and his language preference, in a few clear sentences a coworker can act on.",
          "after": "A coworker can act on that without asking a single question. That is the whole point of a handoff."
        }
      },
      {
        "say": "Notice what the note leaves out: opinions, guesses and anything you were not told. A handoff is facts, in order, with no extras."
      },
      {
        "explain": {
          "ask": "Explain what you do and do not do at a front desk when you speak beginner Spanish.",
          "look": [
            "greet",
            "name",
            "bring",
            "staff"
          ],
          "model": "I greet the person, take a name and phone number carefully, read them back, and bring a staff member for anything beyond that. I do not guess at answers or act as an interpreter."
        }
      },
      {
        "pause": "¿Preguntas? Ask me about a desk you have worked, or may work, at."
      },
      {
        "translate": {
          "ask": "Write in Spanish: Welcome. (to a woman)",
          "accept": [
            "Bienvenida.",
            "Bienvenida"
          ],
          "hint": "Bienve…"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: One moment, please.",
          "accept": [
            "Un momento, por favor."
          ],
          "hint": "Un …"
        }
      },
      {
        "listen": {
          "text": "Soy Rosa Salinas. Mi número es cinco, cinco, cinco, cero, uno, dos, cuatro.",
          "ask": "Which phone number did she give?",
          "replies": [
            "555-0124",
            "555-0142",
            "555-0214"
          ],
          "right": 0,
          "why": "Cinco, cinco, cinco, cero, uno, dos, cuatro is 555-0124. Read each digit as she says it."
        }
      }
    ],
    "recap": [
      "A beginner at a front desk can welcome, take a name and number, read it back and bring the right person.",
      "Write both apellidos; two surnames are one family name in two parts.",
      "Hablo un poco de español is an honest sentence, and un momento, por favor buys you time to get help.",
      "End with a clear written handoff: full name, phone, need and language preference."
    ],
    "words": [
      {
        "term": "bienvenido",
        "means": "welcome (to a man)",
        "say": "byehn-beh-NEE-doh"
      },
      {
        "term": "bienvenida",
        "means": "welcome (to a woman)",
        "say": "byehn-beh-NEE-dah"
      },
      {
        "term": "¿en qué puedo ayudarle?",
        "means": "how can I help you?",
        "say": "ehn KEH PWEH-doh ah-yoo-DAHR-leh"
      },
      {
        "term": "un momento, por favor",
        "means": "one moment, please",
        "say": "oon moh-MEHN-toh pohr fah-BOHR"
      },
      {
        "term": "hablo un poco de español",
        "means": "I speak a little Spanish",
        "say": "AH-bloh oon POH-koh deh ehs-pah-NYOHL"
      },
      {
        "term": "el nombre",
        "means": "the first name; the name",
        "say": "ehl NOHM-breh"
      },
      {
        "term": "el apellido",
        "means": "the family name",
        "say": "ehl ah-peh-YEE-doh"
      },
      {
        "term": "su",
        "means": "your (formal)",
        "say": "SOO"
      },
      {
        "term": "el teléfono",
        "means": "the telephone",
        "say": "ehl teh-LEH-foh-noh"
      }
    ],
    "homework": {
      "deed": "Make a bilingual sign-in sheet and a handoff template",
      "how": "1. In Google Sheets or on paper, make columns: Nombre / First name, Apellido(s) / Family name(s), Teléfono / Phone, Need / Para qué.\n2. Fill three rows with made-up people, one with two surnames. Use no real person’s details.\n3. Write a three-line handoff template in English: name, phone, need and language.\n4. Say your greeting script aloud twice.\n5. Keep the sheet and the template."
    }
  },
  {
    "id": "span101-10",
    "title": "Behind the counter: prices, totals and change",
    "minutes": 13,
    "goals": [
      "Quote a price and a total in Spanish and dollars",
      "Take payment and give change the careful way",
      "Fix a mistake honestly and leave a clear note for your manager"
    ],
    "steps": [
      {
        "say": "Now a counter. It could be a farmers’ market stall or a café register, and the same Spanish works at both.",
        "board": {
          "title": "SPAN 101 · Lesson 10: The counter",
          "lines": [
            "Case: a Saturday market stall in the U.S.",
            "Tools: price signs, a register or card reader, a receipt",
            "Spanish: ¿Qué desea? · Son … dólares",
            "Habit: say the total, show it, count change back"
          ]
        }
      },
      {
        "say": "The counter has its own tools. Know them: price signs customers can see, a register or card reader, a cash box, and a receipt.",
        "board": {
          "title": "Counter tools",
          "lines": [
            "Price signs, in numbers a customer can read",
            "A register or card reader",
            "A cash box with small bills",
            "A receipt, or a way to send one"
          ]
        }
      },
      {
        "say": "Saturday morning. A customer points at your table and says something quickly. You know the greeting. Now you need the prices."
      },
      {
        "say": "In the U.S. prices are in dollars. You say the dollars, then con for the cents. For fifty cents you can just say cincuenta.",
        "board": {
          "title": "Dollars and cents",
          "lines": [
            "$3.50 → tres con cincuenta",
            "$14 → catorce dólares",
            "$0.75 → setenta y cinco centavos",
            "Total: Son catorce dólares.",
            "One dollar: Es un dólar."
          ]
        }
      },
      {
        "say": "Notice the verb. For one dollar Spanish says es, singular. For more it says son, plural, the same son you used in sums."
      },
      {
        "phrase": {
          "text": "¿Qué desea?",
          "say": "keh deh-SEH-ah",
          "means": "What would you like?"
        }
      },
      {
        "phrase": {
          "text": "Son catorce dólares con cincuenta.",
          "say": "sohn kah-TOHR-seh DOH-lah-rehs kohn seen-KWEHN-tah",
          "means": "It comes to $14.50."
        }
      },
      {
        "phrase": {
          "text": "Aquí tiene su recibo.",
          "say": "ah-KEE TYEH-neh soo rreh-SEE-boh",
          "means": "Here is your receipt."
        }
      },
      {
        "phrase": {
          "text": "Dos dólares con cincuenta.",
          "say": "DOHS DOH-lah-rehs kohn seen-KWEHN-tah",
          "means": "$2.50"
        }
      },
      {
        "speak": {
          "text": "¿Algo más?",
          "say": "AHL-goh MAHS",
          "means": "Anything else?"
        }
      },
      {
        "say": "Customers choose how to pay. The question is short, and it is one you will say fifty times a day.",
        "board": {
          "title": "Paying",
          "lines": [
            "¿Efectivo o tarjeta? — Cash or card?",
            "Aquí tiene su cambio. — Here is your change.",
            "Aquí tiene su recibo. — Here is your receipt.",
            "Que tenga un buen día."
          ]
        }
      },
      {
        "speak": {
          "text": "¿Efectivo o tarjeta?",
          "say": "eh-fehk-TEE-boh oh tahr-HEH-tah",
          "means": "Cash or card?"
        }
      },
      {
        "speak": {
          "text": "Aquí tiene su cambio.",
          "say": "ah-KEE TYEH-neh soo KAHM-byoh",
          "means": "Here is your change."
        }
      },
      {
        "say": "To count change, start at the total and count up to the bill. From $12.75 to a $20, you say thirteen, then fourteen, fifteen, then up to twenty.",
        "board": {
          "title": "Counting change back",
          "lines": [
            "Total $12.75, paid $20",
            "Say the total aloud, show the screen",
            "Count up: 13, 14, 15, 20",
            "Hand it over: Aquí tiene su cambio."
          ]
        }
      },
      {
        "say": "Counting up is how careful cashiers catch their own errors. Subtraction in your head is faster, but counting up shows the customer too."
      },
      {
        "check": {
          "ask": "A customer’s total is “dieciséis dólares con cincuenta.” How much?",
          "replies": [
            "$16.50",
            "$60.50",
            "$15.50"
          ],
          "right": 0,
          "why": "Dieciséis is 16, with the dieci- of the teens. Sesenta, 60, is the look-alike. Cincuenta after con means fifty cents."
        }
      },
      {
        "say": "Now the standards of honest cash handling. Say the total aloud and show it on the screen. Count the change back into the hand, bill by bill."
      },
      {
        "say": "Never guess a price. If you do not know, say un momento and ask. And if you ever charge too much or give too little, fix it right away."
      },
      {
        "say": "A good manager wants to hear about a mistake the same day. A mistake caught and told is a small thing. A hidden one grows."
      },
      {
        "check": {
          "ask": "You realize you charged a customer one dollar too much. What is the right thing?",
          "replies": [
            "Say nothing, since it is one dollar",
            "Say “Perdón” and give the dollar back right away",
            "Take it off the next customer’s total"
          ],
          "right": 1,
          "why": "Honest errors are fixed at once and in front of the customer. A dollar kept quietly is a habit that grows."
        }
      },
      {
        "solve": {
          "title": "Total and change",
          "prompt": "A customer buys items at $3.50, $4 and $5.25, then pays with a $20 bill. How much change do you give? Type it in dollars.",
          "answer": 7.25,
          "tolerance": 0.01,
          "unit": "dollars",
          "accept": [
            "7.25",
            "$7.25"
          ],
          "hints": [
            "Add the three prices first: 3.50 + 4 + 5.25.",
            "The total is 12.75. Now subtract it from 20."
          ],
          "solution": "3.50 + 4.00 + 5.25 = 12.75. 20.00 − 12.75 = 7.25.",
          "after": "Siete con veinticinco. Say the change aloud as you count it back."
        }
      },
      {
        "solve": {
          "title": "From the spoken total",
          "prompt": "The total is “veintiocho con cincuenta.” The customer pays cuarenta dólares. How much change? Type it in dollars.",
          "answer": 11.5,
          "tolerance": 0.01,
          "unit": "dollars",
          "accept": [
            "11.50",
            "$11.50",
            "11.5"
          ],
          "hints": [
            "Turn the total into digits: veintiocho is 28, and con cincuenta is 50 cents.",
            "Subtract 28.50 from 40."
          ],
          "solution": "Veintiocho con cincuenta = $28.50. 40.00 − 28.50 = 11.50.",
          "after": "Once con cincuenta. You turned spoken Spanish into a real change amount."
        }
      },
      {
        "say": "In the lab you are behind the table. Doña Carmen is your first customer, so greet her properly and run the sale."
      },
      {
        "lab": {
          "title": "A Saturday at the stall",
          "at": 2,
          "intro": "Come over to the market stall. You are behind the table today and Doña Carmen is your first customer. Run the sale.",
          "steps": [
            {
              "do": "Greet and ask",
              "ask": "She is a woman in her sixties. What do you say?",
              "replies": [
                "¿Qué quieres?",
                "¿Qué desea, señora?",
                "¡Hasta luego, señora!"
              ],
              "right": 1,
              "why": "An older customer gets usted and a title: ¿Qué desea, señora?"
            },
            {
              "do": "Quote the total",
              "ask": "Her items add to $14.50. How do you say it?",
              "replies": [
                "Son catorce dólares con cincuenta.",
                "Son cuarenta dólares con cincuenta.",
                "Son catorce con quince."
              ],
              "right": 0,
              "why": "Catorce is 14, with the soft -ce. Cuarenta would be 40."
            },
            {
              "do": "Take payment and count change",
              "see": "She hands you a twenty. You say “Aquí tiene su cambio,” and count back five dollars and fifty cents, one bill at a time."
            },
            {
              "do": "Close the sale",
              "see": "You say “Que tenga un buen día.” She says “Gracias, igualmente,” and tucks an orange in her bag for you."
            }
          ],
          "after": "A full sale, start to finish, in Spanish, with honest handling of the money."
        }
      },
      {
        "note": {
          "prompt": "Write the three-line note you would leave your manager at closing: what sold, anything that went wrong, anything to fix.",
          "example": "Sold out of… One customer… Please check…"
        }
      },
      {
        "pause": "¿Preguntas? Ask me about a counter you have worked at, or would like to."
      },
      {
        "translate": {
          "ask": "Write in Spanish: Cash or card?",
          "accept": [
            "¿Efectivo o tarjeta?"
          ],
          "hint": "Efectivo …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: It comes to fourteen dollars.",
          "accept": [
            "Son catorce dólares."
          ],
          "hint": "Son …"
        }
      },
      {
        "listen": {
          "text": "Son dieciséis dólares con cincuenta. ¿Algo más?",
          "ask": "What is the total, and what does she ask?",
          "replies": [
            "$16.50, and anything else?",
            "$60.50, and cash or card?",
            "$16.50, and what is your name?"
          ],
          "right": 0,
          "why": "Dieciséis dólares con cincuenta is $16.50, and ¿algo más? asks whether you want anything else."
        }
      }
    ],
    "recap": [
      "Say prices as dollars con cents: tres con cincuenta is $3.50; son for more than one dollar, es for one.",
      "¿Qué desea?, ¿algo más? and ¿efectivo o tarjeta? run a sale in Spanish.",
      "Say the total, show it, count the change back, and fix any error at once and openly.",
      "Leave your manager a plain closing note: what sold, what went wrong, what to fix."
    ],
    "words": [
      {
        "term": "¿qué desea?",
        "means": "what would you like?",
        "say": "keh deh-SEH-ah"
      },
      {
        "term": "el dólar",
        "means": "the dollar",
        "say": "ehl DOH-lahr"
      },
      {
        "term": "el centavo",
        "means": "the cent",
        "say": "ehl sehn-TAH-boh"
      },
      {
        "term": "son … dólares",
        "means": "it comes to … dollars",
        "say": "sohn … DOH-lah-rehs"
      },
      {
        "term": "¿algo más?",
        "means": "anything else?",
        "say": "AHL-goh MAHS"
      },
      {
        "term": "¿efectivo o tarjeta?",
        "means": "cash or card?",
        "say": "eh-fehk-TEE-boh oh tahr-HEH-tah"
      },
      {
        "term": "el cambio",
        "means": "the change",
        "say": "ehl KAHM-byoh"
      },
      {
        "term": "aquí tiene",
        "means": "here you are",
        "say": "ah-KEE TYEH-neh"
      },
      {
        "term": "el recibo",
        "means": "the receipt",
        "say": "ehl rreh-SEE-boh"
      },
      {
        "term": "con",
        "means": "with; and (for cents)",
        "say": "KOHN"
      }
    ],
    "homework": {
      "deed": "Run a pretend counter at home and keep the table",
      "how": "1. Put price notes on six things at home, from $0.75 to $12, in dollars and cents.\n2. Do five pretend sales, alone or with a family member: say ¿Qué desea?, quote the total in Spanish, and take a pretend $20.\n3. For each, write the total in digits and in Spanish words, and the change.\n4. Say each change aloud as you count it back.\n5. Keep the table of five sales."
    }
  },
  {
    "id": "span101-11",
    "title": "On the phone: messages, numbers and “slower, please”",
    "minutes": 13,
    "goals": [
      "Answer a call and take a Spanish message without seeing faces",
      "Read back a phone number and a name so errors are caught",
      "Know the privacy rules for calls and recordings"
    ],
    "steps": [
      {
        "say": "Phones are harder. You cannot see a face, point or gesture. So the habits you built, repeat, spell and read back, matter most here.",
        "board": {
          "title": "SPAN 101 · Lesson 11: The phone",
          "lines": [
            "Case: a voicemail for a community center",
            "Tools: a message log, voicemail, caller ID",
            "Spanish: ¿Aló? · Dígame · Repito",
            "Standards: read every number back"
          ]
        }
      },
      {
        "say": "A voicemail waits at the center from a woman who speaks Spanish. Your job is to get her name, number and need, and pass them on."
      },
      {
        "say": "Spanish speakers answer in different ways by country. You do not need all of them, but you should recognize them when you hear them.",
        "board": {
          "title": "Answering the phone",
          "lines": [
            "¿Aló? — much of South America",
            "¿Bueno? — Mexico",
            "Diga · Dígame — Spain (“tell me”)",
            "¿Sí? — Yes? Heard everywhere"
          ]
        }
      },
      {
        "phrase": {
          "text": "¿Aló?",
          "say": "ah-LOH",
          "means": "Hello? (answering the phone)"
        }
      },
      {
        "phrase": {
          "text": "¿Bueno?",
          "say": "BWEH-noh",
          "means": "Hello? (Mexico, answering the phone)"
        }
      },
      {
        "speak": {
          "text": "Dígame.",
          "say": "DEE-gah-meh",
          "means": "Tell me. (Spain, answering the phone)"
        }
      },
      {
        "say": "You do not need to answer in Spanish at all. You can answer in English, and switch to Spanish when you hear that the caller needs it."
      },
      {
        "say": "When you answer, use your own greeting and your place. Then ask the caller for the essentials, in the order they matter.",
        "board": {
          "title": "A call, in order",
          "lines": [
            "Buenas tardes. Centro Comunitario.",
            "¿Cómo se llama usted?",
            "¿Cuál es su número de teléfono?",
            "Repito: … ¿Es correcto?"
          ]
        }
      },
      {
        "say": "Phone numbers in Spanish are often said in pairs. Seis cero, dos cinco, cinco cinco, and so on. Ask for digit by digit if you need it."
      },
      {
        "phrase": {
          "text": "¿Cuál es su número de teléfono?",
          "say": "KWAHL ehs soo NOO-meh-roh deh teh-LEH-foh-noh",
          "means": "What is your phone number?"
        }
      },
      {
        "speak": {
          "text": "Más despacio, por favor.",
          "say": "mahs dehs-PAH-syoh pohr fah-BOHR",
          "means": "Slower, please."
        }
      },
      {
        "say": "Letters can sound alike on a phone, especially jota and ge. So ask: ¿Con jota o con ge? And always read the whole name back."
      },
      {
        "phrase": {
          "text": "Repito: seis, cero, dos. ¿Es correcto?",
          "say": "rreh-PEE-toh: SAYSS, SEH-roh, DOHS. ehs koh-RREHK-toh",
          "means": "I repeat: 6, 0, 2. Is that right?"
        }
      },
      {
        "speak": {
          "text": "Repito su número. ¿Es correcto?",
          "say": "rreh-PEE-toh soo NOO-meh-roh. ehs koh-RREHK-toh",
          "means": "I repeat your number. Is that right?"
        }
      },
      {
        "say": "When you must, say Perdón, no entiendo. Callers prefer that to a wrong guess, and they will usually slow down on their own."
      },
      {
        "check": {
          "ask": "A caller speaks fast and you miss a name. What do you say?",
          "replies": [
            "Otra vez, por favor. Más despacio.",
            "Adiós.",
            "Mucho gusto."
          ],
          "right": 0,
          "why": "Ask for a repeat, slower. Callers expect it, and it is much better than guessing a name."
        }
      },
      {
        "say": "A phone message is a small record other people rely on. Write what was said, not what you think was meant. Keep it factual and keep it private.",
        "board": {
          "title": "Phone rules",
          "lines": [
            "No card or ID numbers on a casual call",
            "No recording without telling the caller",
            "Check your state and your workplace",
            "Write what was said, not what you guess"
          ]
        }
      },
      {
        "say": "Now the rules. Never take a card number or an ID number on a casual call unless your workplace trains you to. Follow the workplace’s policy, always."
      },
      {
        "say": "And do not record a call without telling the caller. The law differs by state, and some need everyone’s consent. Check yours."
      },
      {
        "check": {
          "ask": "Why do you read a phone number back to a caller?",
          "replies": [
            "It catches the mistakes that make a callback impossible",
            "It makes the call longer",
            "It is only for rude callers"
          ],
          "right": 0,
          "why": "One wrong digit and the message is useless. Reading back is the cheapest safeguard there is."
        }
      },
      {
        "listen": {
          "text": "Mi número es seis, cero, dos, cinco, cinco, cinco, cero, uno, cuatro, siete.",
          "ask": "What number did she leave?",
          "replies": [
            "602-555-0147",
            "602-555-0174",
            "602-515-0147"
          ],
          "right": 0,
          "why": "Seis, cero, dos is 602, cinco, cinco, cinco is 555, and cero, uno, cuatro, siete is 0147."
        }
      },
      {
        "solve": {
          "title": "Write the number",
          "prompt": "A voicemail says: seis, cero, dos, cinco, cinco, cinco, cero, uno, cuatro, siete. Type the phone number in digits.",
          "answer": "6025550147",
          "accept": [
            "602-555-0147",
            "602 555 0147",
            "(602) 555-0147"
          ],
          "hints": [
            "Seis is 6, cero is 0, dos is 2.",
            "The last four digits are cero, uno, cuatro, siete."
          ],
          "solution": "seis 6, cero 0, dos 2, cinco 5, cinco 5, cinco 5, cero 0, uno 1, cuatro 4, siete 7: 602-555-0147.",
          "after": "Digit by digit is always safe."
        }
      },
      {
        "say": "In the lab the phone rings. Take it from the top: greet, name, spelling, number, read-back, close."
      },
      {
        "lab": {
          "title": "Taking a message",
          "at": 0,
          "intro": "Come over to the demonstration table. The phone rings. It is a Spanish speaker and you have a message log ready.",
          "steps": [
            {
              "do": "Answer",
              "ask": "It is 2 p.m. at the community center. What do you say?",
              "replies": [
                "Buenas tardes. Centro Comunitario.",
                "Buenas noches. Adiós.",
                "Mucho gusto, amigo."
              ],
              "right": 0,
              "why": "A greeting for the hour and the name of the place. Simple and clear."
            },
            {
              "do": "Get her name",
              "see": "She says “Me llamo Rosa Salinas Vega.” You ask “¿Cómo se escribe su apellido?” and write it letter by letter. You read it back."
            },
            {
              "do": "Get her number",
              "see": "You say “¿Cuál es su número de teléfono?” She says it fast. You say “Más despacio, por favor,” and she repeats it digit by digit."
            },
            {
              "do": "Check it",
              "ask": "She says seis, cero, dos, cinco, cinco, cinco, cero, uno, cuatro, siete. What do you read back?",
              "replies": [
                "Repito: 602-555-0147. ¿Es correcto?",
                "Gracias. Adiós.",
                "Repito: 612-555-0147. ¿Es correcto?"
              ],
              "right": 0,
              "why": "Say back exactly what you heard, as digits, and wait for her yes before you hang up."
            },
            {
              "do": "Close the call",
              "see": "She says “Sí, es correcto.” You say “Gracias. Un compañero la va a llamar.” She says gracias, and you enter the message in the log."
            }
          ],
          "after": "Name, number, read-back, close. That is a message anyone can use."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "The message entry",
          "prompt": "Write the log entry in English. Caller Rosa Salinas Vega, callback 602-555-0147, called at 2:15 p.m. about the Thursday computer class, speaks Spanish, and wants a call back in Spanish.",
          "starter": "Rosa called.",
          "tests": [
            {
              "name": "Between 20 and 80 words",
              "words": [
                20,
                80
              ]
            },
            {
              "name": "Her name",
              "uses": "Salinas"
            },
            {
              "name": "Her phone number",
              "uses": "555-0147"
            },
            {
              "name": "A call back",
              "uses": "call\\s?back|call her|return",
              "flags": "i"
            },
            {
              "name": "That she speaks Spanish",
              "uses": "Spanish"
            }
          ],
          "hints": [
            "Start with who called, the time and the number.",
            "End with what she needs and that she wants Spanish."
          ],
          "solution": "Rosa Salinas Vega called at 2:15 p.m. Her number is 602-555-0147. She is asking about the Thursday computer class. She speaks Spanish and would like a call back in Spanish. I read the number back to her and she confirmed it.",
          "review": "A good message has the name, time, number, reason and language preference, and says the number was confirmed.",
          "after": "A coworker can call her back without hearing the voicemail. That is a good message."
        }
      },
      {
        "note": {
          "prompt": "Write the four things you will do on every call, in order.",
          "example": "1. Greet… 2. Ask the name and spell it…"
        }
      },
      {
        "pause": "¿Preguntas? Ask me about a call you dread, or a number you cannot catch."
      },
      {
        "translate": {
          "ask": "Write in Spanish: I repeat your number. Is that right?",
          "accept": [
            "Repito su número. ¿Es correcto?"
          ],
          "hint": "Repito …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: What is your phone number? (formal)",
          "accept": [
            "¿Cuál es su número de teléfono?"
          ],
          "hint": "¿Cuál …"
        }
      }
    ],
    "recap": [
      "Answering varies by region: aló, bueno, diga and sí; learn to recognize them.",
      "On the phone, always ask for slower, spell the name, and read the number back.",
      "Never take card or ID numbers on a casual call, and never record without telling the caller; follow state law and workplace policy.",
      "A good message holds name, time, number, reason and language, and a note that the number was confirmed."
    ],
    "words": [
      {
        "term": "¿aló?",
        "means": "hello? (on the phone)",
        "say": "ah-LOH"
      },
      {
        "term": "¿bueno?",
        "means": "hello? (Mexico)",
        "say": "BWEH-noh"
      },
      {
        "term": "dígame",
        "means": "tell me; hello (Spain)",
        "say": "DEE-gah-meh"
      },
      {
        "term": "la llamada",
        "means": "the call",
        "say": "lah yah-MAH-dah"
      },
      {
        "term": "el mensaje",
        "means": "the message",
        "say": "ehl mehn-SAH-heh"
      },
      {
        "term": "el buzón de voz",
        "means": "voicemail",
        "say": "ehl boo-SOHN deh BOHS"
      },
      {
        "term": "repito",
        "means": "I repeat",
        "say": "rreh-PEE-toh"
      },
      {
        "term": "¿es correcto?",
        "means": "is it right?",
        "say": "ehs koh-RREHK-toh"
      },
      {
        "term": "más despacio",
        "means": "slower",
        "say": "mahs dehs-PAH-syoh"
      },
      {
        "term": "otra vez",
        "means": "again",
        "say": "OH-trah BEHS"
      }
    ],
    "homework": {
      "deed": "Write a phone script and record both parts of a practice call",
      "how": "1. Write a one-page phone script: greeting, ask the name, spell it, ask the number, read it back, goodbye. Spanish on top, English below.\n2. On a voice memo, play both parts of a practice call, using a made-up caller.\n3. Play it back and write down the made-up number exactly as you hear it.\n4. Check it against what you said.\n5. Keep the script and the recording. Record only yourself."
    }
  },
  {
    "id": "span101-12",
    "title": "Forms and names: nombre, apellidos, edad",
    "minutes": 13,
    "goals": [
      "Read the fields of a bilingual form and fill them in Spanish",
      "Handle two surnames and a formal age question",
      "Know when you must bring in a qualified interpreter"
    ],
    "steps": [
      {
        "say": "Forms are where Spanish meets paperwork. Today the case is an intake desk at a food pantry or a library card sign-up.",
        "board": {
          "title": "SPAN 101 · Lesson 12: Forms and names",
          "lines": [
            "Case: an intake desk with a bilingual form",
            "Tools: a clipboard, a privacy folder, a pen",
            "Spanish: nombre, apellidos, edad, teléfono",
            "Standard: ask only what the form asks"
          ]
        }
      },
      {
        "say": "Most community forms come in two languages. A few Spanish words let you point to the right field with confidence.",
        "board": {
          "title": "Words on a form",
          "lines": [
            "nombre · apellido(s) · edad · teléfono",
            "correo electrónico · dirección",
            "fecha de nacimiento — date of birth",
            "firma — signature"
          ]
        }
      },
      {
        "phrase": {
          "text": "la dirección",
          "say": "lah dee-rehk-SYOHN",
          "means": "the address"
        }
      },
      {
        "phrase": {
          "text": "el correo electrónico",
          "say": "ehl koh-RREH-oh eh-lehk-TROH-nee-koh",
          "means": "the email"
        }
      },
      {
        "phrase": {
          "text": "la fecha de nacimiento",
          "say": "lah FEH-chah deh nah-see-MYEHN-toh",
          "means": "the date of birth"
        }
      },
      {
        "speak": {
          "text": "Su firma aquí, por favor.",
          "say": "soo FEER-mah ah-KEE pohr fah-BOHR",
          "means": "Your signature here, please."
        }
      },
      {
        "say": "Do not read the form aloud to the room. Lower your voice, give the pen, and let the person write what is theirs to write."
      },
      {
        "say": "Names deserve care. A woman may have kept her own surnames after marriage. A man may have two. A first name may be two words: María José."
      },
      {
        "say": "Do not fix, shorten or reorder a name. Write it as the person gives it, and if the sheet cannot hold it, tell your supervisor.",
        "board": {
          "title": "Two surnames",
          "lines": [
            "María Pérez Gómez",
            "Pérez is the first apellido, Gómez the second",
            "Write both in Apellido(s)",
            "If you file by apellido, use the first: Pérez",
            "Ask how they prefer to be called"
          ]
        }
      },
      {
        "say": "Age is a formal question here. To a customer or visitor you use usted, so the verb is tiene, not tienes."
      },
      {
        "say": "Notice the pattern: tienes for tú, tiene for usted. You learned tengo in lesson 4. SPAN 102 teaches all of tener."
      },
      {
        "phrase": {
          "text": "¿Cuántos años tiene usted?",
          "say": "KWAHN-tohs AH-nyohs TYEH-neh oos-TEHD",
          "means": "How old are you? (formal)"
        }
      },
      {
        "speak": {
          "text": "Tengo sesenta y dos años.",
          "say": "TEHN-goh seh-SEHN-tah ee DOHS AH-nyohs",
          "means": "I am sixty-two years old."
        }
      },
      {
        "speak": {
          "text": "Mi nombre completo es Ana García López.",
          "say": "mee NOHM-breh kohm-PLEH-toh ehs AH-nah gahr-SEE-ah LOH-pehs",
          "means": "My full name is Ana García López."
        }
      },
      {
        "say": "If a person does not want to answer a question, that is their right. Say gracias and ask your supervisor if the field can stay empty."
      },
      {
        "check": {
          "ask": "A man answers “Tengo sesenta y dos años.” Which field does that fill?",
          "replies": [
            "Edad",
            "Dirección",
            "Firma"
          ],
          "right": 0,
          "why": "Edad means age. He is sixty-two years old."
        }
      },
      {
        "say": "Now the limit that matters most. Medical, legal and immigration forms need a qualified interpreter. A beginner’s mistake can hurt someone.",
        "board": {
          "title": "Know your limit",
          "lines": [
            "Medical, legal, immigration forms: stop",
            "Bring a qualified interpreter or bilingual staff",
            "Do not guess, translate or advise",
            "Un momento, por favor · then get help"
          ]
        }
      },
      {
        "say": "Never ask a child to interpret for a parent. It puts a heavy and unfair burden on the child, and the words may be wrong."
      },
      {
        "check": {
          "ask": "A woman needs help with a medical consent form. You speak beginner Spanish. What is best?",
          "replies": [
            "Translate it as well as you can",
            "Say “Un momento, por favor” and bring a qualified interpreter or bilingual staff",
            "Ask a child to translate for her"
          ],
          "right": 1,
          "why": "Consent forms need exact words. A qualified interpreter is the safe, fair choice, and children should not be asked to interpret."
        }
      },
      {
        "check": {
          "ask": "Which is the polite way to ask an older visitor’s age?",
          "replies": [
            "¿Cuántos años tienes?",
            "¿Cuántos años tiene usted?",
            "¿Cuántos años soy?"
          ],
          "right": 1,
          "why": "An older visitor gets usted, so tiene. Tienes is tú. And age uses tener, never ser."
        }
      },
      {
        "say": "Check each field before you hand the form back. A blank field is a question, and a wrong one is a problem for the next person."
      },
      {
        "say": "Now fill a form yourself. Use made-up details if you like, and notice how each field name tells you what to write."
      },
      {
        "code": {
          "kind": "write",
          "title": "Fill the form",
          "prompt": "Fill in this form for yourself in Spanish. You may use made-up details. Put something after every field name.",
          "starter": "Nombre:\nApellido(s):\nEdad:\nTeléfono:\nCorreo electrónico:",
          "tests": [
            {
              "name": "Nombre filled in",
              "uses": "Nombre:[ \\t]*[^ \\t\\n]"
            },
            {
              "name": "Apellido(s) filled in",
              "uses": "Apellido\\(s\\):[ \\t]*[^ \\t\\n]"
            },
            {
              "name": "Edad filled in",
              "uses": "Edad:[ \\t]*[^ \\t\\n]"
            },
            {
              "name": "Teléfono filled in",
              "uses": "Tel[eé]fono:[ \\t]*[^ \\t\\n]"
            },
            {
              "name": "Correo electrónico filled in",
              "uses": "Correo electr[oó]nico:[ \\t]*[^ \\t\\n]"
            }
          ],
          "hints": [
            "Put a space and your answer after each colon.",
            "Use made-up details if you prefer, such as a fictional phone number with 555."
          ],
          "solution": "Nombre: Ana\nApellido(s): García López\nEdad: 20\nTeléfono: 602-555-0147\nCorreo electrónico: ana@correo.com",
          "review": "Every field filled, with two surnames written as given.",
          "after": "A completed form, in Spanish. The same fields appear on forms all over the country."
        }
      },
      {
        "solve": {
          "title": "File it right",
          "prompt": "Your list is filed by first apellido. María Pérez Gómez signs in. Under which surname do you file her? Type it.",
          "answer": "Pérez",
          "accept": [
            "perez",
            "Perez",
            "PÉREZ"
          ],
          "hints": [
            "Her apellidos are Pérez and Gómez.",
            "The first apellido is the one that comes first."
          ],
          "solution": "Her apellidos are Pérez and Gómez. Filing by the first apellido means filing under Pérez.",
          "after": "Pérez. Never file by the second surname unless the person tells you to."
        }
      },
      {
        "lab": {
          "title": "Intake at the table",
          "at": 0,
          "intro": "Come over to the demonstration table. It is your intake desk, and Mrs. Ruiz Díaz has come in with a form to fill. Work through it.",
          "steps": [
            {
              "do": "Greet and ask her to sit",
              "ask": "She is in her sixties. Which opening fits?",
              "replies": [
                "Buenas tardes, señora. Bienvenida.",
                "Hola, amiga.",
                "Buenas noches, adiós."
              ],
              "right": 0,
              "why": "An older woman, a stranger, afternoon: buenas tardes, señora, with bienvenida."
            },
            {
              "do": "Ask her name and spelling",
              "see": "You say “¿Cómo se llama usted?” She answers “Carmen Ruiz Díaz.” You ask her to spell the second surname: de, i, a, zeta, with an accent on the i."
            },
            {
              "do": "Ask her age",
              "ask": "What do you say?",
              "replies": [
                "¿Cuántos años tiene usted?",
                "¿Cuántos años eres?",
                "¿Dónde está usted?"
              ],
              "right": 0,
              "why": "A formal question for a stranger. Tiene, with usted."
            },
            {
              "do": "Point to the signature",
              "see": "You show her the line and say “Su firma aquí, por favor.” She signs, and you thank her."
            }
          ],
          "after": "Name, age, signature, and respect at each step. That is a good intake."
        }
      },
      {
        "explain": {
          "ask": "Explain why a form asks for apellidos, not just last name, and how you handle a second surname.",
          "look": [
            "two",
            "both",
            "first",
            "file"
          ],
          "model": "Many Spanish speakers have two surnames, one from each parent. I write both in the field, never shorten them, and if the list is filed by surname I file under the first."
        }
      },
      {
        "pause": "¿Preguntas? Ask me about a form you filled in or helped with."
      },
      {
        "translate": {
          "ask": "Write in Spanish: What is your phone number? (formal)",
          "accept": [
            "¿Cuál es su número de teléfono?"
          ],
          "hint": "¿Cuál …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: I am sixty-two years old.",
          "accept": [
            "Tengo sesenta y dos años.",
            "Tengo 62 años."
          ],
          "hint": "Tengo …"
        }
      },
      {
        "listen": {
          "text": "Me llamo Carlos Ruiz Díaz. Tengo cuarenta y siete años.",
          "ask": "What goes under Apellido(s) and Edad?",
          "replies": [
            "Ruiz Díaz, and 47",
            "Díaz, and 47",
            "Ruiz Díaz, and 74"
          ],
          "right": 0,
          "why": "Both surnames, Ruiz Díaz. Cuarenta y siete is 47, not 74."
        }
      }
    ],
    "recap": [
      "Know the fields: nombre, apellido(s), edad, teléfono, correo electrónico, dirección, firma.",
      "Write both surnames as given; if you file by surname, use the first apellido.",
      "To an older visitor ask ¿Cuántos años tiene usted? and expect tengo … años.",
      "For medical, legal or immigration forms, bring a qualified interpreter or bilingual staff; do not guess."
    ],
    "words": [
      {
        "term": "la edad",
        "means": "the age",
        "say": "lah eh-DAHD"
      },
      {
        "term": "la dirección",
        "means": "the address",
        "say": "lah dee-rehk-SYOHN"
      },
      {
        "term": "el correo electrónico",
        "means": "the email",
        "say": "ehl koh-RREH-oh eh-lehk-TROH-nee-koh"
      },
      {
        "term": "la firma",
        "means": "the signature",
        "say": "lah FEER-mah"
      },
      {
        "term": "la fecha de nacimiento",
        "means": "the date of birth",
        "say": "lah FEH-chah deh nah-see-MYEHN-toh"
      },
      {
        "term": "¿cuántos años tiene usted?",
        "means": "how old are you? (formal)",
        "say": "KWAHN-tohs AH-nyohs TYEH-neh oos-TEHD"
      },
      {
        "term": "el formulario",
        "means": "the form",
        "say": "ehl fohr-moo-LAH-ryoh"
      },
      {
        "term": "el intérprete",
        "means": "the interpreter",
        "say": "ehl een-TEHR-preh-teh"
      },
      {
        "term": "nombre completo",
        "means": "full name",
        "say": "NOHM-breh kohm-PLEH-toh"
      }
    ],
    "homework": {
      "deed": "Design a bilingual form and fill it for three fictional people",
      "how": "1. Make a one-page form with these fields in Spanish and English: nombre, apellido(s), edad, teléfono, correo electrónico, dirección.\n2. Fill it for three made-up people, one with two surnames and one with a two-word first name.\n3. Add a short rules box: ask only what the form asks, keep it private, bring an interpreter for medical or legal matters.\n4. Say the age question aloud, formal and friendly.\n5. Keep the form."
    }
  },
  {
    "id": "span101-13",
    "title": "Plan your welcome card: who, where and which words",
    "minutes": 12,
    "goals": [
      "Choose a real audience and place for a Spanish welcome card",
      "Pick ten to twelve phrases and mark each tú or usted",
      "Verify every phrase against more than one source"
    ],
    "steps": [
      {
        "say": "Unit 4 is one project, yours to keep: a one-page Spanish welcome card and a 60-second recording of you saying it.",
        "board": {
          "title": "SPAN 101 · Lesson 13: Plan it",
          "lines": [
            "The project: a bilingual welcome card",
            "Part 1: one page, Spanish on top, English beneath",
            "Part 2: a 60-second voice memo",
            "13 plan · 14 build · 15 check · 16 show"
          ]
        }
      },
      {
        "say": "Why a card and a recording? Because you can use them. A project you can hand to a real person teaches more than a worksheet."
      },
      {
        "say": "Real projects start with a person, not a page. Who will read your card? A customer, a neighbor, a patient visitor, a classmate, a coworker."
      },
      {
        "say": "Choose one real place: your job, a place you volunteer, a library desk, a neighbor who speaks Spanish. If none, pick one you could visit."
      },
      {
        "say": "Plan with four questions. They take five minutes and save you from a card nobody uses.",
        "board": {
          "title": "Four questions",
          "lines": [
            "Who will read it? Tú or usted?",
            "Where will it sit? A desk, a wallet, a phone",
            "What must they do in thirty seconds?",
            "What do I say if I get lost?"
          ]
        }
      },
      {
        "check": {
          "ask": "Your card will sit at a service counter for strangers. Which register fits?",
          "replies": [
            "Tú",
            "Usted",
            "Either, it makes no difference"
          ],
          "right": 1,
          "why": "Strangers and customers get usted. You can always drop to tú if they invite it."
        }
      },
      {
        "say": "Now the words. You already know enough for a useful card. Pick ten to twelve from units 1 through 3, in five groups.",
        "board": {
          "title": "Pick 10–12 phrases",
          "lines": [
            "Greeting by the hour (2)",
            "Introduction: Me llamo… ¿Cómo se llama usted? (2)",
            "Spelling and numbers: ¿Cómo se escribe? Dígito por dígito (3)",
            "Help: Más despacio · Otra vez · No entiendo (3)",
            "Closing: Gracias · Que tenga un buen día (2)"
          ]
        }
      },
      {
        "say": "Each group has a job. Greetings open, introductions share a name, spelling and numbers keep details right, help phrases save a talk.",
        "board": {
          "title": "Why these five groups",
          "lines": [
            "Greeting: opens the door",
            "Introduction: gives and asks a name",
            "Spelling and numbers: keep details right",
            "Help and closing: rescue and warm the talk"
          ]
        }
      },
      {
        "phrase": {
          "text": "Buenos días. Me llamo Ana.",
          "say": "BWEH-nohs DEE-ahs. meh YAH-moh AH-nah",
          "means": "Good morning. My name is Ana."
        }
      },
      {
        "phrase": {
          "text": "¿Cómo se llama usted?",
          "say": "KOH-moh seh YAH-mah oos-TEHD",
          "means": "What is your name?"
        }
      },
      {
        "phrase": {
          "text": "¿Cómo se escribe su apellido?",
          "say": "KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh",
          "means": "How do you spell your family name?"
        }
      },
      {
        "speak": {
          "text": "Más despacio, por favor.",
          "say": "mahs dehs-PAH-syoh pohr fah-BOHR",
          "means": "Slower, please."
        }
      },
      {
        "speak": {
          "text": "Dígito por dígito, por favor.",
          "say": "DEE-hee-toh pohr DEE-hee-toh pohr fah-BOHR",
          "means": "Digit by digit, please."
        }
      },
      {
        "speak": {
          "text": "Un momento, por favor.",
          "say": "oon moh-MEHN-toh pohr fah-BOHR",
          "means": "One moment, please."
        }
      },
      {
        "phrase": {
          "text": "Que tenga un buen día.",
          "say": "keh TEHN-gah oon bwehn DEE-ah",
          "means": "Have a good day."
        }
      },
      {
        "say": "Verify every phrase. Check it against your class notes, then a dictionary like SpanishDict or the Royal Spanish Academy, and, best, a Spanish speaker."
      },
      {
        "say": "Mark each phrase tú or usted as you choose it. A card for strangers is usted all the way down, and consistency is part of looking professional."
      },
      {
        "say": "A machine translator is fine for a first look. But it can pick the wrong register or region, so never paste a sentence you cannot read."
      },
      {
        "say": "Plan the page too. Big type, at least 18 points. Spanish bold on top, English beneath, a sounds-like line if it helps, and every accent and ¿ mark."
      },
      {
        "check": {
          "ask": "What is the best way to check that a phrase is right?",
          "replies": [
            "Trust the first translator result",
            "Compare it with your notes, a dictionary and, ideally, a Spanish speaker",
            "Check only the accents"
          ],
          "right": 1,
          "why": "Two sources agreeing is far better than one. A speaker also tells you if it sounds natural."
        }
      },
      {
        "say": "Now write your list. Do not worry about order yet. Just get eight to twelve good phrases onto the page."
      },
      {
        "code": {
          "kind": "write",
          "title": "Your phrase list",
          "prompt": "In Spanish, write your list of at least eight phrases for your card, one per line. Use a greeting, your name, a question and a help phrase.",
          "starter": "",
          "tests": [
            {
              "name": "At least eight lines",
              "count": "^.+$",
              "min": 8,
              "flags": "m"
            },
            {
              "name": "A greeting",
              "uses": "Buen(os|as)"
            },
            {
              "name": "Your name",
              "uses": "Me llamo|Soy"
            },
            {
              "name": "A polite word",
              "uses": "por favor|gracias",
              "flags": "i"
            },
            {
              "name": "A help phrase",
              "uses": "despacio|Otra vez|No entiendo|escribe"
            }
          ],
          "hints": [
            "Start with a greeting, then Me llamo and your name.",
            "Add help phrases such as Más despacio, por favor and ¿Cómo se escribe?"
          ],
          "solution": "Buenos días.\nBuenas tardes.\nMe llamo Ana.\n¿Cómo se llama usted?\n¿Cómo se escribe su apellido?\nMás despacio, por favor.\nOtra vez, por favor.\nNo entiendo.\nGracias.\nQue tenga un buen día.",
          "review": "A good list covers greetings, introductions, spelling, help and a close, each in the right register.",
          "after": "That list is the skeleton of your card. Next lesson you build it."
        }
      },
      {
        "explain": {
          "ask": "Explain who your card is for, where it will sit and the one thing it must help them do.",
          "look": [
            "who",
            "where",
            "help",
            "card"
          ],
          "model": "My card is for visitors at the library desk. It sits by the sign-in sheet, and it must let a Spanish speaker be greeted and give me a name and number clearly."
        }
      },
      {
        "pause": "¿Preguntas? Ask me about your audience, or whether a phrase belongs on the card."
      },
      {
        "translate": {
          "ask": "Write in Spanish: Welcome.",
          "accept": [
            "Bienvenido.",
            "Bienvenida.",
            "Bienvenidos.",
            "Bienvenidas."
          ],
          "hint": "Bienve…"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Thank you. Have a good day. (formal)",
          "accept": [
            "Gracias. Que tenga un buen día."
          ],
          "hint": "Gracias. Que …"
        }
      },
      {
        "listen": {
          "text": "Buenas tardes. Me llamo Ana. ¿Cómo se llama usted?",
          "ask": "What is she asking at the end?",
          "replies": [
            "What is your name?",
            "Where are you from?",
            "How old are you?"
          ],
          "right": 0,
          "why": "¿Cómo se llama usted? is the formal question: what is your name?"
        }
      }
    ],
    "recap": [
      "A good project starts with a real audience and a real place.",
      "Pick ten to twelve phrases in five groups and mark each tú or usted.",
      "Check every phrase against your notes, a dictionary and ideally a Spanish speaker.",
      "Plan the page: big type, Spanish on top, English beneath, every accent and ¿ mark."
    ],
    "words": [
      {
        "term": "la tarjeta",
        "means": "the card",
        "say": "lah tahr-HEH-tah"
      },
      {
        "term": "bienvenido",
        "means": "welcome",
        "say": "byehn-beh-NEE-doh"
      },
      {
        "term": "bienvenidos",
        "means": "welcome (to a group)",
        "say": "byehn-beh-NEE-dohs"
      },
      {
        "term": "la ayuda",
        "means": "the help",
        "say": "lah ah-YOO-dah"
      },
      {
        "term": "el cartel",
        "means": "the sign",
        "say": "ehl kahr-TEHL"
      },
      {
        "term": "la hoja",
        "means": "the sheet; the page",
        "say": "lah OH-hah"
      },
      {
        "term": "el plan",
        "means": "the plan",
        "say": "ehl PLAHN"
      },
      {
        "term": "el diccionario",
        "means": "the dictionary",
        "say": "ehl deek-syoh-NAH-ryoh"
      }
    ],
    "homework": {
      "deed": "Plan your welcome card: audience, place and 10 checked phrases",
      "how": "1. Choose one real audience and one real place for your card.\n2. Write the four planning answers: who, where, what in thirty seconds, what if I get lost.\n3. List ten to twelve phrases from the course, and mark each tú or usted.\n4. Check each phrase in a dictionary and mark the ones a speaker should confirm.\n5. Sketch the page on paper, with big type and the English beneath.",
      "link": "https://www.spanishdict.com"
    }
  },
  {
    "id": "span101-14",
    "title": "Build it: write the card and record your voice",
    "minutes": 13,
    "goals": [
      "Type Spanish with every accent and opening mark",
      "Lay out a one-page bilingual card that is easy to read",
      "Record one clean 60-second take of yourself"
    ],
    "steps": [
      {
        "say": "Today you build both parts of the project: the card and a first recording. Work from the phrase list you planned last time.",
        "board": {
          "title": "SPAN 101 · Lesson 14: Build it",
          "lines": [
            "Step 1: type the Spanish, every accent and ¿ ¡",
            "Step 2: add English beneath, and a sounds-like line",
            "Step 3: save as a PDF or print",
            "Step 4: record one 60-second take"
          ]
        }
      },
      {
        "say": "Accents first. On a phone, hold the letter and slide to the accent. On a Mac, hold the key in many apps. On Windows, add a Spanish keyboard."
      },
      {
        "say": "Or copy the character from a trusted page. What matters is that every accent, every ñ and every ¿ is there when you finish.",
        "board": {
          "title": "The marks to check",
          "lines": [
            "á é í ó ú · ñ · ü",
            "¿ at the start of a question, ? at the end",
            "¡ at the start of an exclamation",
            "tú (you) vs tu (your) · sí (yes) vs si (if)",
            "años, mañana, número, día"
          ]
        }
      },
      {
        "say": "Spanish keyboards and phone layouts may feel awkward at first. Take it slowly. One correct accent beats ten fast ones."
      },
      {
        "say": "Layout matters as much as words. Put the title on top, then the greeting, then the questions, then the help phrases, then your name at the bottom.",
        "board": {
          "title": "A card, top to bottom",
          "lines": [
            "Bienvenidos — Welcome",
            "Buenos días · Buenas tardes · Buenas noches",
            "Me llamo ___. ¿Cómo se llama usted?",
            "¿Cómo se escribe? · Dígito por dígito",
            "Más despacio · Otra vez · Un momento"
          ]
        }
      },
      {
        "say": "Test the card from three feet away. If you cannot read the Spanish at that distance, the type is too small for a counter.",
        "board": {
          "title": "The three-foot test",
          "lines": [
            "Stand three feet back from the page",
            "Can you read the Spanish title?",
            "Can you find the help phrases in five seconds?",
            "If not, make the type bigger"
          ]
        }
      },
      {
        "phrase": {
          "text": "Bienvenidos. Welcome.",
          "say": "byehn-beh-NEE-dohs",
          "means": "A title for the card, Spanish then English."
        }
      },
      {
        "phrase": {
          "text": "Me llamo Ana. ¿Cómo se llama usted?",
          "say": "meh YAH-moh AH-nah. KOH-moh seh YAH-mah oos-TEHD",
          "means": "My name is Ana. What is your name?"
        }
      },
      {
        "phrase": {
          "text": "Gracias. Que tenga un buen día.",
          "say": "GRAH-syahs. keh TEHN-gah oon bwehn DEE-ah",
          "means": "Thank you. Have a good day."
        }
      },
      {
        "phrase": {
          "text": "Mi número es…",
          "say": "mee NOO-meh-roh EHS",
          "means": "My number is…"
        }
      },
      {
        "speak": {
          "text": "¿Cómo se escribe su apellido?",
          "say": "KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh",
          "means": "How do you spell your family name?"
        }
      },
      {
        "speak": {
          "text": "Más despacio, por favor.",
          "say": "mahs dehs-PAH-syoh pohr fah-BOHR",
          "means": "Slower, please."
        }
      },
      {
        "say": "Add a sounds-like line in small type under any phrase that is hard, using the system from class: stress in capitals, ah, eh, ee, oh, oo."
      },
      {
        "check": {
          "ask": "Which is correct for “your phone number” to a friend?",
          "replies": [
            "tú número",
            "tu número",
            "tu numero"
          ],
          "right": 1,
          "why": "Your is tu with no accent, and número carries its accent. Tú with an accent means you."
        }
      },
      {
        "say": "Keep the card to one page. A busy person will read a clear page and ignore a crowded one."
      },
      {
        "say": "Now the recording. Use your phone’s voice memo app. A quiet room, the phone about a hand’s width from your mouth, and a steady pace."
      },
      {
        "say": "Your sixty seconds: a greeting, your name, its spelling, a made-up or work number digit by digit (never your private one), help phrases, a goodbye."
      },
      {
        "say": "Record only yourself. If you ever want to record another person, ask first. Laws differ by state, and the other person’s voice is theirs."
      },
      {
        "speak": {
          "text": "Buenas tardes. Me llamo Ana.",
          "say": "BWEH-nahs TAHR-dehs. meh YAH-moh AH-nah",
          "means": "Good afternoon. My name is Ana."
        }
      },
      {
        "check": {
          "ask": "Your first take was too fast and you tripped on a number. What do you do?",
          "replies": [
            "Keep it and move on",
            "Slow down, pause after each number and record again",
            "Delete the numbers"
          ],
          "right": 1,
          "why": "The second take is where recordings get good. Slow down, and breathe after each number."
        }
      },
      {
        "say": "Now the script. Six to nine short lines, in the order of your card. Short lines are easier to say clearly."
      },
      {
        "code": {
          "kind": "write",
          "title": "Your 60-second script",
          "prompt": "Write your script in Spanish: a greeting, your name, one question for the visitor, a help phrase and a goodbye. Six to nine short lines.",
          "starter": "",
          "tests": [
            {
              "name": "Between 20 and 120 words",
              "words": [
                20,
                120
              ]
            },
            {
              "name": "A greeting",
              "uses": "Buen(os|as)"
            },
            {
              "name": "Your name",
              "uses": "Me llamo|Soy"
            },
            {
              "name": "A question",
              "uses": "¿"
            },
            {
              "name": "A help phrase",
              "uses": "despacio|Otra vez|No entiendo|escribe"
            },
            {
              "name": "A goodbye",
              "uses": "Gracias|gracias|Adiós|Hasta"
            }
          ],
          "hints": [
            "Begin with the greeting and your name.",
            "End with gracias and a good-day wish."
          ],
          "solution": "Buenas tardes. Me llamo Ana.\n¿Cómo se llama usted?\n¿Cómo se escribe su apellido?\nMi número es seis, cero, dos, cinco, cinco, cinco, cero, uno, cuatro, siete.\nMás despacio, por favor.\nOtra vez, por favor.\nGracias. Que tenga un buen día.",
          "review": "A good script is short, in order, and uses only phrases the student can say clearly.",
          "after": "You can read that script aloud right now. That is your recording."
        }
      },
      {
        "lab": {
          "title": "The recording booth",
          "at": 0,
          "intro": "Come over to the demonstration table. We set up a small recording booth here. Read your script silently, mark the stress, then make a take.",
          "steps": [
            {
              "do": "Mark the stress",
              "see": "You read your script silently and underline the stressed syllable of each hard word. Names, numbers and accents get the most care."
            },
            {
              "do": "Hear take one",
              "ask": "The first take is quick, and the numbers run together. What should change for take two?",
              "replies": [
                "Nothing, it sounds fine",
                "Slow down and pause after each number",
                "Speak louder"
              ],
              "right": 1,
              "why": "Numbers are what a listener most needs to catch, so they get the slowest pace."
            },
            {
              "do": "Take two, listen back",
              "ask": "On the second take you say “jota” where the name needs “ge.” What do you do?",
              "replies": [
                "Ignore it",
                "Fix the letter and record that line again",
                "Spell it in English"
              ],
              "right": 1,
              "why": "A wrong letter is a wrong name. Fix it and rerecord just that line."
            },
            {
              "do": "Save both files",
              "see": "You name the recording and the card clearly, such as “tarjeta-bienvenida” and “grabacion-1,” and put them in one folder."
            }
          ],
          "after": "Two takes and a clear folder. A professional would work the same way."
        }
      },
      {
        "note": {
          "prompt": "Write the three things you will change in your second take.",
          "example": "Slower on the numbers, pause after my name…"
        }
      },
      {
        "pause": "¿Preguntas? Ask me about your card’s layout or your recording."
      },
      {
        "translate": {
          "ask": "Write in Spanish: Good afternoon. My name is Ana.",
          "accept": [
            "Buenas tardes. Me llamo Ana.",
            "Buenas tardes. Soy Ana."
          ],
          "hint": "Buenas …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Again, please. Slower, please.",
          "accept": [
            "Otra vez, por favor. Más despacio, por favor."
          ],
          "hint": "Otra vez …"
        }
      },
      {
        "listen": {
          "text": "Bienvenidos. Me llamo Ana. ¿Cómo se llama usted?",
          "ask": "What kind of line is this?",
          "replies": [
            "A welcome and an introduction",
            "A goodbye",
            "A price"
          ],
          "right": 0,
          "why": "Bienvenidos is welcome, me llamo Ana is an introduction, and the question asks for a name."
        }
      }
    ],
    "recap": [
      "Type every accent, ñ and opening ¿ ¡; tu is your, tú is you.",
      "Lay the card out top to bottom: title, greeting, questions, help phrases, name.",
      "Record in a quiet room at a steady pace, slowest on numbers, and rerecord a line that is wrong.",
      "Record only yourself, and ask before recording anyone else."
    ],
    "words": [
      {
        "term": "la grabación",
        "means": "the recording",
        "say": "lah grah-bah-SYOHN"
      },
      {
        "term": "la voz",
        "means": "the voice",
        "say": "lah BOHS"
      },
      {
        "term": "el acento",
        "means": "the accent mark",
        "say": "ehl ah-SEHN-toh"
      },
      {
        "term": "la tilde",
        "means": "the tilde; the accent mark",
        "say": "lah TEEL-deh"
      },
      {
        "term": "imprimir",
        "means": "to print",
        "say": "eem-pree-MEER"
      },
      {
        "term": "guardar",
        "means": "to save",
        "say": "gwahr-DAHR"
      },
      {
        "term": "el archivo",
        "means": "the file",
        "say": "ehl ahr-CHEE-boh"
      },
      {
        "term": "la toma",
        "means": "the take",
        "say": "lah TOH-mah"
      }
    ],
    "homework": {
      "deed": "Build your card and record your first take",
      "how": "1. Type your card with every accent, ñ and ¿ ¡ in a document, Spanish bold on top and English beneath.\n2. Add a sounds-like line to any hard phrase.\n3. Save it as a PDF or print it.\n4. Record one 60-second take of your script with a voice memo app, only your own voice.\n5. Listen back, note three changes, and save both files in one folder."
    }
  },
  {
    "id": "span101-15",
    "title": "Check and improve: proofread, then ask a speaker",
    "minutes": 13,
    "goals": [
      "Proofread your card in separate passes for letters, grammar and sound",
      "Catch the five slips beginners make most",
      "Get honest feedback from a Spanish speaker and act on it"
    ],
    "steps": [
      {
        "say": "Checking is a skill of its own. Professionals do not read a page once. They read it in passes, one kind of mistake at a time.",
        "board": {
          "title": "SPAN 101 · Lesson 15: Check it",
          "lines": [
            "Pass 1: letters — accents, ñ, ¿ ¡",
            "Pass 2: grammar — ser, tener, tú or usted",
            "Pass 3: sound — listen to your recording",
            "Pass 4: a Spanish speaker’s ears"
          ]
        }
      },
      {
        "say": "Pass 3 is ears. Play your recording once and write down every word you stumbled on. Those are the words to practice before you use it.",
        "board": {
          "title": "What the pass finds",
          "lines": [
            "Pass 1: a missing tilde or ¿",
            "Pass 2: soy where it should be tengo",
            "Pass 3: a number said too fast",
            "Pass 4: a phrase that sounds odd to a native ear"
          ]
        }
      },
      {
        "say": "Pass 1 is slow and visual. Read each word and ask what marks it needs. Pass 2 is about verbs and the choice of you. Pass 3 is your ears."
      },
      {
        "say": "Read aloud, slowly, and point at each word with a finger. Your eyes skip, but your mouth does not."
      },
      {
        "say": "Here are the five slips beginners make most. Check your card for every one of them.",
        "board": {
          "title": "Five common slips",
          "lines": [
            "Soy veinte años → Tengo veinte años",
            "¿Qué te llamas? → ¿Cómo te llamas?",
            "tu / tú mixed up",
            "Missing tilde or ¿: año, mañana",
            "tú to a stranger → use usted"
          ]
        }
      },
      {
        "say": "Spanish has two words for to be, ser and estar, and SPAN 103 will teach the second. For now, check that ser is only for names, origins and jobs.",
        "board": {
          "title": "The slip you can fix today",
          "lines": [
            "Name and origin: ser (Soy Ana, soy de Ohio)",
            "Age: tener (Tengo veinte años)",
            "Formal you: usted (¿Cómo se llama usted?)",
            "Check each verb on your card"
          ]
        }
      },
      {
        "phrase": {
          "text": "Tengo veinte años.",
          "say": "TEHN-goh BAYN-teh AH-nyohs",
          "means": "I am twenty years old."
        }
      },
      {
        "phrase": {
          "text": "¿Cómo te llamas?",
          "say": "KOH-moh teh YAH-mahs",
          "means": "What is your name? (tú)"
        }
      },
      {
        "speak": {
          "text": "¿Cómo se llama usted?",
          "say": "KOH-moh seh YAH-mah oos-TEHD",
          "means": "What is your name? (formal)"
        }
      },
      {
        "speak": {
          "text": "Perdón, otra vez, por favor.",
          "say": "pehr-DOHN, OH-trah BEHS pohr fah-BOHR",
          "means": "Sorry, again, please."
        }
      },
      {
        "phrase": {
          "text": "Muchas gracias.",
          "say": "MOO-chahs GRAH-syahs",
          "means": "Thank you very much."
        }
      },
      {
        "phrase": {
          "text": "¿Suena natural?",
          "say": "SWEH-nah nah-too-RAHL",
          "means": "Does it sound natural?"
        }
      },
      {
        "speak": {
          "text": "¿Suena natural?",
          "say": "SWEH-nah nah-too-RAHL",
          "means": "Does it sound natural?"
        }
      },
      {
        "check": {
          "ask": "Which sentence has a mistake?",
          "replies": [
            "Tengo veinte años.",
            "Soy veinte años.",
            "Me llamo Ana."
          ],
          "right": 1,
          "why": "Age uses tener, not ser. The correct sentence is Tengo veinte años."
        }
      },
      {
        "say": "Pass 4 is a Spanish speaker. Ask a friend, a classmate, a language exchange partner, or a tutor. Keep it to ten minutes and say thank you."
      },
      {
        "say": "Ask one question: does this sound natural and polite? And ask where they are from, because Spanish varies from place to place."
      },
      {
        "say": "Speakers may disagree with each other, and with you. That is normal. Choose the version your readers use, and note the region."
      },
      {
        "say": "Say thank you properly. A short message, “Muchas gracias por su ayuda,” goes a long way, and speakers will help you again."
      },
      {
        "say": "If nobody is available, say so honestly in your notes: not yet checked by a speaker. Compare with free recordings on a pronunciation site for now."
      },
      {
        "check": {
          "ask": "A friend from Mexico would say a phrase differently from your card. What do you do?",
          "replies": [
            "Change it without thinking",
            "Ask who the card is for, then choose the version your readers use",
            "Delete the phrase"
          ],
          "right": 1,
          "why": "Both can be right. The best version is the one your readers use, and a note on the region helps."
        }
      },
      {
        "say": "Now you try a proofreading pass. The draft has five mistakes, and each one is on the list of slips."
      },
      {
        "code": {
          "kind": "write",
          "title": "Fix the card",
          "prompt": "This draft card has five mistakes. Rewrite it in Spanish so it is correct, with all accents and marks.",
          "starter": "Hola, mi nombre es Ana.\nSoy veinte años.\nBuenos dias. Como estas?\nEl numero es seis, cero, dos.",
          "tests": [
            {
              "name": "No “Soy veinte”",
              "lacks": "Soy veinte"
            },
            {
              "name": "Tengo veinte años",
              "uses": "Tengo veinte años"
            },
            {
              "name": "días with its accent",
              "uses": "días"
            },
            {
              "name": "¿Cómo estás? written fully",
              "uses": "¿Cómo estás\\?"
            },
            {
              "name": "número with its accent",
              "uses": "número"
            }
          ],
          "hints": [
            "Age uses tener: Tengo veinte años.",
            "Questions need ¿ at the start and accents on Cómo and estás. Día and número need their accents."
          ],
          "solution": "Hola, mi nombre es Ana.\nTengo veinte años.\nBuenos días. ¿Cómo estás?\nEl número es seis, cero, dos.",
          "review": "The five fixes: tener for age, días, the opening ¿, Cómo and estás with accents, número with its accent.",
          "after": "Five slips fixed. You now know where to look in your own card."
        }
      },
      {
        "lab": {
          "title": "Joaquín listens",
          "at": 1,
          "intro": "Come over to the café table. Joaquín is a native speaker and has a few minutes. Say a few lines to him and listen for what he catches.",
          "steps": [
            {
              "do": "Say your greeting",
              "see": "You say “Buenas tardes, me llamo Ana.” Joaquín smiles, and says “Muy bien. Un poco más despacio, y perfecto.”"
            },
            {
              "do": "Spell Jorge",
              "ask": "He asks you to spell “Jorge,” the sound HOR-heh. Which spelling by letter names?",
              "replies": [
                "jota, o, erre, ge, e",
                "ge, o, erre, jota, e",
                "hache, o, erre, ge, e"
              ],
              "right": 0,
              "why": "Jorge starts with jota, and the ge in the middle sounds like jota before e. J-O-R-G-E."
            },
            {
              "do": "Ask for feedback",
              "see": "You ask, “¿Suena natural?” He says it does, and that in Spain he would say “vale” where a Mexican would say “está bien.” Both are fine."
            },
            {
              "do": "Thank him",
              "see": "You say “Muchas gracias, Joaquín.” He answers, “De nada. Practica un poco cada día.”"
            }
          ],
          "after": "One ear, three small notes. That is how real feedback works: small, kind and specific."
        }
      },
      {
        "explain": {
          "ask": "Explain your three passes for checking your card and what each one looks for.",
          "look": [
            "letters",
            "grammar",
            "sound",
            "speaker"
          ],
          "model": "First I check letters and marks like accents and ñ. Then grammar, like tener for age and tú or usted. Then I listen to my recording, and last I ask a Spanish speaker."
        }
      },
      {
        "pause": "¿Preguntas? Ask me about a phrase you are unsure about."
      },
      {
        "translate": {
          "ask": "Write in Spanish: Excuse me, how is it spelled? (formal)",
          "accept": [
            "Disculpe, ¿cómo se escribe?"
          ],
          "hint": "Disculpe …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: What is your name? (formal)",
          "accept": [
            "¿Cómo se llama usted?"
          ],
          "hint": "¿Cómo …"
        }
      },
      {
        "listen": {
          "text": "Perdón, ¿cómo se escribe su apellido?",
          "ask": "What is she asking?",
          "replies": [
            "How do you spell your family name?",
            "How old are you?",
            "Where are you from?"
          ],
          "right": 0,
          "why": "Cómo se escribe su apellido asks how your family name is spelled."
        }
      }
    ],
    "recap": [
      "Check in passes: letters and marks, grammar, sound, then a Spanish speaker.",
      "Know the five common slips: soy for age, qué for cómo, tu and tú, missing tildes and ¿, tú for a stranger.",
      "Ask a speaker whether it sounds natural and polite, and where they are from.",
      "Be honest about what is not yet checked, and choose the version your readers use."
    ],
    "words": [
      {
        "term": "corregir",
        "means": "to correct",
        "say": "koh-rreh-HEER"
      },
      {
        "term": "el error",
        "means": "the mistake",
        "say": "ehl eh-RROHR"
      },
      {
        "term": "revisar",
        "means": "to check; to review",
        "say": "rreh-bee-SAHR"
      },
      {
        "term": "escuchar",
        "means": "to listen",
        "say": "ehs-koo-CHAHR"
      },
      {
        "term": "¿suena natural?",
        "means": "does it sound natural?",
        "say": "SWEH-nah nah-too-RAHL"
      },
      {
        "term": "el hablante",
        "means": "the speaker",
        "say": "ehl ah-BLAHN-teh"
      },
      {
        "term": "más o menos",
        "means": "more or less",
        "say": "mahs oh MEH-nohs"
      },
      {
        "term": "perdón",
        "means": "sorry; pardon",
        "say": "pehr-DOHN"
      },
      {
        "term": "muchas gracias",
        "means": "thank you very much",
        "say": "MOO-chahs GRAH-syahs"
      }
    ],
    "homework": {
      "deed": "Check your card in four passes and keep a changes log",
      "how": "1. Pass 1: read your card for letters and marks. Pass 2: check each verb and each tú or usted. Pass 3: listen to your recording and note any word you stumbled on.\n2. Pass 4: ask a Spanish speaker for ten minutes: does it sound natural and polite, and where are they from? If none is available, note it as not yet checked.\n3. Make the changes.\n4. Write a changes log with at least three changes.\n5. Keep the marked-up draft and the log.",
      "link": "https://forvo.com"
    }
  },
  {
    "id": "span101-16",
    "title": "Finish and show it: use it, then put it on your résumé",
    "minutes": 13,
    "goals": [
      "Finish the project, use it once in real life, and keep it",
      "Describe your Spanish level honestly on a résumé",
      "Tell the story of the project in an interview in thirty seconds"
    ],
    "steps": [
      {
        "say": "Last lesson. Finishing means three things: a final proofread, using the card once in real life, and describing the work honestly.",
        "board": {
          "title": "SPAN 101 · Lesson 16: Finish and show",
          "lines": [
            "Finish: final proof, PDF and audio saved",
            "Use it once in real life, with permission",
            "Name it honestly on a résumé",
            "Say it in one breath in an interview"
          ]
        }
      },
      {
        "say": "Use the checklist you built. Letters, grammar, sound, speaker. A card that survives all four is ready to use."
      },
      {
        "say": "Do a last pass for letters and marks, then save a PDF and your best recording in one folder. Name them so a stranger could find them."
      },
      {
        "say": "Use it once yourself. If it will sit at a workplace, ask permission first. If not, offer it to a volunteer coordinator or a Spanish-speaking neighbor."
      },
      {
        "say": "Now name your level honestly. Employers value a true statement over a big word. A common scale is the European framework, where A1 is beginner.",
        "board": {
          "title": "On a résumé",
          "lines": [
            "Spanish — beginner (CEFR A1)",
            "Greetings, introductions, numbers",
            "Project: bilingual welcome card + recording",
            "Do not write “fluent” or “conversational”"
          ]
        }
      },
      {
        "say": "Why be careful? Because if you claim more, someone may ask you to do more. A true A1 and a real project to show is stronger than a vague claim."
      },
      {
        "phrase": {
          "text": "Mucho gusto.",
          "say": "MOO-choh GOOS-toh",
          "means": "Nice to meet you."
        }
      },
      {
        "phrase": {
          "text": "Hablo un poco de español.",
          "say": "AH-bloh oon POH-koh deh ehs-pah-NYOHL",
          "means": "I speak a little Spanish."
        }
      },
      {
        "say": "Do not hide the card in a drawer. Put it where it will be seen, and a Spanish speaker will notice that someone tried."
      },
      {
        "phrase": {
          "text": "Estoy aprendiendo español.",
          "say": "ehs-TOY ah-prehn-DYEHN-doh ehs-pah-NYOHL",
          "means": "I am learning Spanish."
        }
      },
      {
        "speak": {
          "text": "Mucho gusto. Gracias por su ayuda.",
          "say": "MOO-choh GOOS-toh. GRAH-syahs pohr soo ah-YOO-dah",
          "means": "Nice to meet you. Thank you for your help."
        }
      },
      {
        "speak": {
          "text": "Estoy aprendiendo español.",
          "say": "ehs-TOY ah-prehn-DYEHN-doh ehs-pah-NYOHL",
          "means": "I am learning Spanish."
        }
      },
      {
        "phrase": {
          "text": "Gracias por su ayuda.",
          "say": "GRAH-syahs pohr soo ah-YOO-dah",
          "means": "Thank you for your help."
        }
      },
      {
        "speak": {
          "text": "Hablo un poco de español.",
          "say": "AH-bloh oon POH-koh deh ehs-pah-NYOHL",
          "means": "I speak a little Spanish."
        }
      },
      {
        "check": {
          "ask": "Which résumé line is best after this class?",
          "replies": [
            "Fluent in Spanish",
            "Spanish — beginner (A1): greetings, introductions, numbers",
            "Conversational Spanish"
          ],
          "right": 1,
          "why": "It is true, specific and checkable. Fluent and conversational claim a level you have not reached yet."
        }
      },
      {
        "say": "In an interview, tell it as a short story. A common method is STAR: situation, task, action and result, in about thirty seconds.",
        "board": {
          "title": "STAR in thirty seconds",
          "lines": [
            "Situation: Spanish speakers visit our desk",
            "Task: a card they can read in thirty seconds",
            "Action: planned, built, checked with a speaker",
            "Result: used it at …; I learned …"
          ]
        }
      },
      {
        "say": "A portfolio can be simple: the PDF of your card, a link to your recording, and two lines about what you did and what you learned.",
        "board": {
          "title": "A tiny portfolio",
          "lines": [
            "The PDF of your card",
            "A link to the recording, if you want to share it",
            "Two lines: what I did, what I learned",
            "Your honest level, beside it"
          ]
        }
      },
      {
        "say": "Add one sentence of Spanish if the setting is right. Hablo un poco de español shows courage, and an honest follow-up shows judgment."
      },
      {
        "say": "And what next? SPAN 102 is Everyday Life: family, the café, the time, and verbs. Ten minutes a day beats an hour a month."
      },
      {
        "check": {
          "ask": "An interviewer asks, “How good is your Spanish?” What is the best start?",
          "replies": [
            "Say “fluent” to impress them",
            "Say “beginner, and here is a project I built” and show it",
            "Change the subject"
          ],
          "right": 1,
          "why": "Honest and concrete. A real project shows more than any adjective."
        }
      },
      {
        "say": "Now write it out. One honest résumé line, and one sentence you could say in an interview."
      },
      {
        "code": {
          "kind": "write",
          "title": "Résumé line and interview answer",
          "prompt": "In English, write your résumé line for Spanish and one interview sentence about your project. Keep it honest and specific.",
          "starter": "Fluent in Spanish.",
          "tests": [
            {
              "name": "Between 30 and 100 words",
              "words": [
                30,
                100
              ]
            },
            {
              "name": "Says Spanish",
              "uses": "Spanish"
            },
            {
              "name": "Names the level",
              "uses": "beginner|A1",
              "flags": "i"
            },
            {
              "name": "Names the project",
              "uses": "card"
            },
            {
              "name": "Does not claim “fluent”",
              "lacks": "fluent",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with the level, then what you can do.",
            "Then one sentence on the project: who it was for, and what you did to check it."
          ],
          "solution": "Spanish — beginner (CEFR A1): greetings, introductions and numbers. Project: bilingual welcome card and 60-second recording, checked with a Spanish speaker.\nIn an interview: “I wanted to welcome Spanish-speaking visitors at the library desk, so I planned a one-page card, checked it with a speaker, and used it at the front desk.”",
          "review": "A good answer is honest about the level, names the project, and says what the student did, in plain words.",
          "after": "Honest, specific, and true. That is what a hiring manager remembers."
        }
      },
      {
        "lab": {
          "title": "Dress rehearsal",
          "at": 0,
          "intro": "Come over to the demonstration table. We run your whole presentation: the Spanish, the card, and the interview answer.",
          "steps": [
            {
              "do": "Give your Spanish introduction",
              "see": "You say “Buenas tardes. Me llamo Ana. Hablo un poco de español.” Slowly, in your own voice. It sounds like you."
            },
            {
              "do": "Answer the level question",
              "ask": "Someone asks how good your Spanish is. What do you say?",
              "replies": [
                "“Fluent.”",
                "“Beginner. I built a welcome card, and here it is.”",
                "“I don’t really know.”"
              ],
              "right": 1,
              "why": "Honest and concrete, with something to show."
            },
            {
              "do": "Show the card and recording",
              "see": "You open the PDF and play ten seconds of your recording. They nod at the clear layout and the slow numbers."
            },
            {
              "do": "Say thank you",
              "see": "You close with “Gracias por su ayuda.” You have finished the project and told the story."
            }
          ],
          "after": "You have a card, a recording, an honest line and a story. That is a finished piece of work."
        }
      },
      {
        "note": {
          "prompt": "Write what you will practice each week to keep your Spanish growing, and when.",
          "example": "Ten minutes each morning, a podcast on Saturdays…"
        }
      },
      {
        "pause": "¿Preguntas? Ask me about the project, your résumé line or what to learn next."
      },
      {
        "translate": {
          "ask": "Write in Spanish: I speak a little Spanish.",
          "accept": [
            "Hablo un poco de español.",
            "Yo hablo un poco de español."
          ],
          "hint": "Hablo …"
        }
      },
      {
        "translate": {
          "ask": "Write in Spanish: Thank you for your help. (formal)",
          "accept": [
            "Gracias por su ayuda."
          ],
          "hint": "Gracias por …"
        }
      },
      {
        "listen": {
          "text": "Hablo un poco de español. Estoy aprendiendo.",
          "ask": "What does the speaker say about their Spanish?",
          "replies": [
            "They speak a little and are learning",
            "They are fluent",
            "They do not speak it at all"
          ],
          "right": 0,
          "why": "Hablo un poco is I speak a little, and estoy aprendiendo is I am learning."
        }
      }
    ],
    "recap": [
      "Finish by proofreading, saving a PDF and audio together, and using the card once in real life, with permission.",
      "On a résumé write a true, specific line: Spanish, beginner (A1), what you can do, and the project.",
      "Tell the project in thirty seconds with STAR: situation, task, action, result.",
      "Keep going: SPAN 102 next, and ten minutes a day."
    ],
    "words": [
      {
        "term": "el currículum",
        "means": "the résumé",
        "say": "ehl koo-RREE-koo-loom"
      },
      {
        "term": "la entrevista",
        "means": "the interview",
        "say": "lah ehn-treh-BEES-tah"
      },
      {
        "term": "el trabajo",
        "means": "the job; the work",
        "say": "ehl trah-BAH-hoh"
      },
      {
        "term": "el nivel",
        "means": "the level",
        "say": "ehl nee-BEHL"
      },
      {
        "term": "principiante",
        "means": "beginner",
        "say": "preen-see-PYAHN-teh"
      },
      {
        "term": "aprender",
        "means": "to learn",
        "say": "ah-prehn-DEHR"
      },
      {
        "term": "estoy aprendiendo",
        "means": "I am learning",
        "say": "ehs-TOY ah-prehn-DYEHN-doh"
      },
      {
        "term": "un poco",
        "means": "a little",
        "say": "oon POH-koh"
      },
      {
        "term": "el proyecto",
        "means": "the project",
        "say": "ehl proh-YEHK-toh"
      }
    ],
    "homework": {
      "deed": "Finish your card, use it once and add it to your résumé",
      "how": "1. Do a last pass on your card and save a PDF and your best recording in one folder.\n2. Use the card once in real life: ask permission first if it will be posted at a workplace, or offer it to a coordinator or neighbor.\n3. Take a photo of the card in place, with no people in it, or note who you gave it to.\n4. Write your résumé line and a thirty-second interview story in English.\n5. Pick one next step, such as a time each day for SPAN 102.",
      "link": "https://www.coe.int/en/web/common-european-framework-reference-languages"
    }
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
  {
    "ask": "Where does the stress fall in “Hernández”?",
    "replies": [
      "The first syllable: HER",
      "The second syllable: NÁN",
      "The last syllable: DEZ",
      "Equally on every syllable"
    ],
    "right": 1,
    "why": "The written accent on á sets the stress there. Without it the word would be stressed on the last syllable."
  },
  {
    "ask": "How do you say “guitarra”?",
    "replies": [
      "GWEE-tah-rrah",
      "jee-TAH-rrah",
      "gee-TAH-rrah",
      "goo-ee-TAH-rrah"
    ],
    "right": 2,
    "why": "Gui has a silent u and a hard g: gee. The rr is rolled, and the stress falls on TA."
  },
  {
    "ask": "A woman in her sixties, a stranger, comes up to your counter. Which question fits?",
    "replies": [
      "¿Qué desea, señora?",
      "¿Qué quieres, amiga?",
      "¿Qué tal?",
      "¿Cómo estás?"
    ],
    "right": 0,
    "why": "A stranger her age gets usted and a title: ¿Qué desea, señora? The others are tú."
  },
  {
    "ask": "Joaquín asks you to spell “Jorge.” Which letter names are right?",
    "replies": [
      "hache, o, erre, ge, e",
      "ge, o, erre, jota, e",
      "jota, o, erre, jota, e",
      "jota, o, erre, ge, e"
    ],
    "right": 3,
    "why": "Jorge starts with jota. The ge before e sounds like jota, but it is spelled with ge."
  },
  {
    "ask": "Sofía Ramírez Torres signs in. What goes under Apellido(s)?",
    "replies": [
      "Ramírez",
      "Ramírez Torres",
      "Torres",
      "Sofía"
    ],
    "right": 1,
    "why": "Both surnames belong in the field. Together they are her family name."
  },
  {
    "ask": "A customer’s total is “son quince dólares.” How much is it?",
    "replies": [
      "$50",
      "$5",
      "$15",
      "$1.50"
    ],
    "right": 2,
    "why": "Quince is 15, with the soft -ce. Cincuenta, 50, is the look-alike."
  },
  {
    "ask": "After taking a caller’s number you say “Repito… ¿es correcto?” Why?",
    "replies": [
      "A wrong digit makes a callback impossible, and reading back catches it",
      "It is only polite and changes nothing",
      "It is a rule that only applies to Spanish calls",
      "It makes the caller repeat the whole message"
    ],
    "right": 0,
    "why": "One wrong digit ruins a message. Reading back is the cheapest safeguard."
  },
  {
    "ask": "A woman needs help with a medical consent form. You speak beginner Spanish. What is best?",
    "replies": [
      "Translate it as well as you can",
      "Ask a child to translate for her",
      "Give her your best guess of what it says",
      "Say “un momento” and bring a qualified interpreter or bilingual staff"
    ],
    "right": 3,
    "why": "Consent forms need exact words. A qualified interpreter is the safe choice, and children should not interpret."
  },
  {
    "ask": "What is the best first step in planning your welcome card?",
    "replies": [
      "Choose a font",
      "Choose a real audience and place for it",
      "Record your voice",
      "Translate everything you can think of"
    ],
    "right": 1,
    "why": "Real projects begin with a person. Who reads it and where it sits decide every phrase."
  },
  {
    "ask": "How should you list your Spanish after this class?",
    "replies": [
      "Fluent in Spanish",
      "Conversational Spanish",
      "Bilingual",
      "Spanish — beginner (A1): greetings, introductions, numbers"
    ],
    "right": 3,
    "why": "It is true and specific. The other claims are bigger than your level and invite trouble."
  },
];
