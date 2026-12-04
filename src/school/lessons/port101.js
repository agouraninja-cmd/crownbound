// PORT 101 — First Words. Professor Thaís Vasconcelos, the Veranda Room, the
// Portuguese House (Manytongues, the Language Campus). The room speaks pt-BR.
// The first Portuguese class, in the Portuguese of Brazil: the sounds (what a
// final o, e and a really sound like, the soft d and t, the nasal vowels),
// greetings for every hour, introducing yourself with ser, and the numbers
// 0–100 for ages, phone numbers and prices in reais. The stations: the
// demonstration table (0), the juice bar with Jussara (1), the ticket window
// with Seu Raimundo (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read:
// the stressed syllable in capitals; an unstressed final o is "oo", final e
// "ee", final a "uh" (and -os, -es, -as follow); d before an ee sound is "j",
// t is "ch"; a nasal vowel is marked "(nasal)"; an r that starts a word, or rr,
// is written "h"; an r before a consonant or at the end of a word is written
// "r" (it is an h-like sound in Rio and on TV, an American r in much of the
// interior: both are understood). Lesson 1 says so. A written l that ends a
// syllable is a w sound (lesson 3). The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port101-1',
    title: 'Nasal vowels, soft d and t: the sounds of Brazil',
    minutes: 13,
    goals: [
      'Say a final o as oo, a final e as ee, and turn d and t into j and ch before ee',
      'Make the nasal vowels of pão, mãe, não and bom with your nose',
      'Read j, lh, nh, ch, r and rr, and find the stressed syllable of a word',
    ],
    steps: [
      {
        say: 'Oi! I’m Professor Vasconcelos. Welcome to the Veranda Room and to PORT 101. This is Portuguese as Brazil speaks it, and we start with its music.',
        board: {
          title: 'PORT 101 · Lesson 1: The sounds of Brazil',
          lines: [
            'The vowels, and the final o and e',
            'The soft d and t: dia = JEE-uh',
            'Nasal vowels: pão, mãe, não, bom',
            'j, lh, nh, ch, r and stress',
          ],
        },
      },
      { say: 'Portuguese spelling follows rules, and once you know them you can read any word aloud. English speakers only need to unlearn a few habits.' },
      {
        say: 'First, the vowels. Their sound changes with their place in the word, and the end of a word is where it surprises you most.',
        board: {
          title: 'The vowels',
          lines: [
            'a = ah (casa), but a final a is a lazy “uh”: KAH-zuh',
            'e = eh or ay; a final e sounds like ee: de, nove',
            'o = oh or aw; a final o sounds like oo: livro = LEE-vroo',
            'i = ee · u = oo',
            'Plurals follow: -os = oos, -as = uhs, -es = eess',
          ],
        },
      },
      { phrase: { text: 'livro, casa, tudo', say: 'LEE-vroo, KAH-zuh, TOO-doo', means: 'book, house, everything' } },
      { speak: { text: 'livro, casa, tudo', say: 'LEE-vroo, KAH-zuh, TOO-doo', means: 'book, house, everything' } },
      {
        say: 'Now the most Brazilian sound there is. Before an ee sound, d becomes a j sound and t a ch sound. That includes a final e, which sounds like ee.',
        board: {
          title: 'The soft d and t',
          lines: [
            'di, de (at the end) : d sounds like j in “jeep”',
            '   dia = JEE-uh · cidade = see-DAH-jee',
            'ti, te (at the end) : t sounds like ch in “cheese”',
            '   tia = CHEE-uh · noite = NOY-chee',
            'da, do, du, ta, to, tu stay hard: tudo = TOO-doo',
          ],
        },
      },
      { phrase: { text: 'dia, tia, noite', say: 'JEE-uh, CHEE-uh, NOY-chee', means: 'day, aunt, night' } },
      { phrase: { text: 'bom dia', say: 'BOH JEE-uh (nasal bom)', means: 'good morning' } },
      { say: 'Most of Brazil does this. Parts of the Northeast and the far South keep a hard d and t, and everyone understands them. Follow what you hear.' },
      { speak: { text: 'cidade, noite, tudo', say: 'see-DAH-jee, NOY-chee, TOO-doo', means: 'city, night, everything' } },
      {
        check: {
          ask: 'How do you say “tarde” (afternoon)?',
          replies: ['TAR-deh', 'TAR-jee', 'TAR-chee'],
          right: 1,
          why: 'D before a final e, which sounds like ee, becomes j: TAR-jee. The t of tarde is not before an ee sound, so it stays a plain t.',
        },
      },
      {
        say: 'Next, the sound that marks Portuguese. A vowel with a tilde (ã, õ), or before m or n in its syllable, is nasal: air goes through your nose.',
        board: {
          title: 'The nasal vowels',
          lines: [
            'pão = bread: POW through the nose',
            'mãe = mother · não = no · irmão = brother',
            'bom = good · sim = yes · bem = well',
            'm or n after a vowel only nasalizes it: no full m or n',
          ],
        },
      },
      { phrase: { text: 'pão, mãe, não', say: 'POW, MY, NOW (all nasal)', means: 'bread, mother, no' } },
      { say: 'Pinch your nose and say “pau,” which is a stick. Now say pão and feel your nose buzz. That buzz is the difference between bread and a stick.' },
      { speak: { text: 'pão, mãe, não', say: 'POW, MY, NOW (all nasal)', means: 'bread, mother, no' } },
      {
        listen: {
          text: 'não',
          ask: 'What did you hear?',
          replies: ['Bread', 'No', 'Mother'],
          right: 1,
          why: 'Não, with a nasal ão, means no. Pão is bread and mãe is mother. Listen for the first sound, too.',
        },
      },
      {
        check: {
          ask: 'Which of these words has a nasal vowel?',
          replies: ['casa', 'tudo', 'bom'],
          right: 2,
          why: 'Bom has an o before m, so the vowel is nasal: BOH, through the nose. Casa and tudo have plain vowels.',
        },
      },
      {
        say: 'The other consonants that differ from English. And then r, which has a few faces.',
        board: {
          title: 'Consonants that differ',
          lines: [
            'j, and g before e or i = zh, as in “measure”: já, gente',
            'lh = ly (million): filho · nh = ny (canyon): vinho',
            'ch = sh: chá · s between vowels = z: casa',
            'r at the start of a word, or rr = English h: rato, carro',
            'one r between vowels is a tap: caro (like American butter)',
          ],
        },
      },
      { say: 'An r before a consonant or ending a word varies by region: h-like in Rio and on TV, an American r in much of the interior. Both are fine.' },
      { say: 'Stress works like Spanish. A word ending in a, e, o, s or m leans on the next-to-last syllable. Any other ending leans on the last.' },
      { say: 'A written accent or a tilde overrides both: café is ca-FÉ and irmão is ir-MÃO. The mark tells you exactly where to lean.' },
      {
        lab: {
          title: 'Reading the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have a stack of word cards. Read each one aloud from the spelling alone.',
          steps: [
            { do: 'Turn over “dia”', see: 'You say JEE-uh: the d turns into j because an ee sound follows. Tia, aunt, is CHEE-uh in the same way.' },
            {
              do: 'Turn over “noite”',
              ask: 'How do you say it?',
              replies: ['NOY-teh', 'NOY-chee', 'NOY-chuh'],
              right: 1,
              why: 'The final e sounds like ee, and a t before an ee sound sounds like ch. So noite is NOY-chee.',
            },
            { do: 'Turn over “pão”', see: 'You say POW and feel it buzz in your nose. Your mouth stays open at the end: there is no n sound. This is the bread of every Brazilian breakfast.' },
            {
              do: 'Turn over “gente” (people)',
              ask: 'How does the g sound?',
              replies: ['A hard g, as in “go”', 'zh, as in “measure”', 'j, as in “jump”'],
              right: 1,
              why: 'G before e or i is zh. The en is nasal and the t before the final ee becomes ch, so gente is ZHEN-chee.',
            },
            { do: 'Turn over “filho” (son)', see: 'You say FEE-lyoo. The lh is the ly of “million,” and the final o is oo.' },
          ],
          record: 'Write the three sound changes of today, each with one example word: final o, d and t before ee, and the nose.',
          after: 'That is most of the sound of Brazil. With these rules you can read a Brazilian street sign aloud today.',
        },
      },
      { translate: { ask: 'Write in Portuguese: bread', accept: ['pão', 'o pão', 'um pão'], hint: 'It has a tilde on the a.' } },
      { translate: { ask: 'Write in Portuguese: no', accept: ['não'], hint: 'The nasal word with ão.' } },
      {
        explain: {
          ask: 'Explain when d and t sound like j and ch in Brazilian Portuguese, with one example of each.',
          look: ['i', 'final e', 'j', 'ch'],
          model: 'Before an ee sound — an i, or a final e that sounds like ee — d sounds like j and t like ch. Dia is JEE-uh and noite is NOY-chee.',
        },
      },
      { pause: 'Perguntas? Any questions about the sounds? Ask me: hold V to talk, or type it.' },
      { say: 'Your ear will catch up with your eyes. Say five words aloud a day and by next week the nose and the soft d will feel natural.' },
    ],
    recap: [
      'A final o sounds like oo, a final e like ee and a final a like a lazy uh: livro LEE-vroo, noite NOY-chee, casa KAH-zuh.',
      'Before an ee sound, d sounds like j and t like ch: dia JEE-uh, tia CHEE-uh. Elsewhere they stay hard.',
      'ã, õ and a vowel before m or n are nasal: pão, mãe, não, bom. The nose carries the sound.',
      'j and g before e or i say zh; lh says ly; nh says ny; ch says sh; a starting r or rr says h.',
    ],
    words: [
      { term: 'pão', means: 'bread', say: 'POW (nasal)' },
      { term: 'mãe', means: 'mother', say: 'MY (nasal)' },
      { term: 'não', means: 'no', say: 'NOW (nasal)' },
      { term: 'bom', means: 'good', say: 'BOH (nasal)' },
      { term: 'dia', means: 'day', say: 'JEE-uh' },
      { term: 'tia', means: 'aunt', say: 'CHEE-uh' },
      { term: 'noite', means: 'night', say: 'NOY-chee' },
      { term: 'cidade', means: 'city', say: 'see-DAH-jee' },
      { term: 'tudo', means: 'everything', say: 'TOO-doo' },
      { term: 'gente', means: 'people', say: 'ZHEN-chee' },
      { term: 'filho', means: 'son', say: 'FEE-lyoo' },
      { term: 'casa', means: 'house', say: 'KAH-zuh' },
      { term: 'livro', means: 'book', say: 'LEE-vroo' },
      { term: 'já', means: 'already; right away', say: 'ZHAH' },
    ],
    homework: {
      deed: 'Hear ten Brazilian words and say each one aloud',
      how: 'Pick ten words from today: bom dia, noite, cidade, pão, não and so on. Look each one up on Forvo, choose a speaker from Brazil, play it and say it back. Listen for the soft d and t and for the nose in the nasal vowels. Note any word where you missed a sound.',
      link: 'https://forvo.com/languages/pt/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port101-2',
    title: 'Oi, tudo bem? Greetings for every hour',
    minutes: 13,
    goals: [
      'Greet anyone at any hour of the day with the right phrase',
      'Ask how someone is with tudo bem? and answer',
      'Say please, thank you, excuse me and goodbye',
    ],
    steps: [
      {
        say: 'Oi! Today you learn to start and end every conversation in Brazil, from breakfast to bedtime.',
        board: {
          title: 'PORT 101 · Lesson 2: Oi, tudo bem?',
          lines: [
            'Oi, and the greetings by the clock',
            'Tudo bem? and how to answer',
            'Por favor, obrigado, de nada',
            'Goodbyes: tchau, até logo, até amanhã',
          ],
        },
      },
      { say: 'Oi works with everyone at any hour: friends, shopkeepers, even a boss. Olá is a little more formal, and you see it written more.' },
      { phrase: { text: 'Oi!', say: 'OY', means: 'Hi!' } },
      {
        say: 'Like many languages, Portuguese greets by the clock. Notice bom with day and boa with afternoon and night. Learn each as one chunk for now.',
        board: {
          title: 'Greetings by the clock',
          lines: [
            'Bom dia — good morning (until about noon)',
            'Boa tarde — good afternoon (noon until dark)',
            'Boa noite — good evening AND good night',
            'Oi / Olá — hi, any time',
          ],
        },
      },
      { say: 'Most of Brazil lies in the tropics, so the sun sets close to six all year. Boa tarde turns into boa noite about then.' },
      { phrase: { text: 'Bom dia', say: 'BOH JEE-uh', means: 'Good morning' } },
      { phrase: { text: 'Boa tarde', say: 'BOH-uh TAR-jee', means: 'Good afternoon' } },
      { phrase: { text: 'Boa noite', say: 'BOH-uh NOY-chee', means: 'Good evening; good night' } },
      { speak: { text: 'Boa tarde', say: 'BOH-uh TAR-jee', means: 'Good afternoon' } },
      {
        check: {
          ask: 'You arrive at a friend’s house for dinner at nine at night. What do you say at the door?',
          replies: ['Bom dia', 'Boa noite', 'Boa tarde'],
          right: 1,
          why: 'After dark it is boa noite. It says hello in the evening and good night at bedtime.',
        },
      },
      {
        say: 'After hello comes the question every Brazilian asks. Tudo bem? means, word for word, “all well?” And you answer with the same words.',
        board: {
          title: 'How are you?',
          lines: [
            'Tudo bem? — How’s it going? (all well?)',
            'Tudo bem. / Tudo ótimo. — Good. / Great.',
            'Mais ou menos. — So-so.',
            'E você? — And you?',
            'Como vai? — How are you? (a little more formal)',
          ],
        },
      },
      { phrase: { text: 'Oi, tudo bem?', say: 'OY, TOO-doo BAYN (nasal)', means: 'Hi, how’s it going?' } },
      { phrase: { text: 'Tudo bem, e você?', say: 'TOO-doo BAYN, ee voh-SEH', means: 'Good, and you?' } },
      { speak: { text: 'Tudo bem, e você?', say: 'TOO-doo BAYN, ee voh-SEH', means: 'Good, and you?' } },
      { speak: { text: 'Mais ou menos', say: 'MYZ oh MEH-noos', means: 'So-so' } },
      { say: 'You can shorten it. Tudo bom? means the same, and friends say beleza, “all good.” Answer in kind: tudo bom, beleza, tudo ótimo.' },
      { say: 'Do not say tudo bem as a real question about your health. It is a hello. Say “tudo bem” back and keep moving. Always add e você?' },
      { say: 'Você is the word for you with almost everyone in most of Brazil. For an older person, o senhor or a senhora shows respect. PORT 302 covers that.' },
      {
        say: 'Now the small words that make you a pleasant person. Obrigado changes with who is speaking, not with who is listening.',
        board: {
          title: 'Polite words',
          lines: [
            'por favor — please',
            'obrigado (a man says it) · obrigada (a woman says it)',
            'de nada — you’re welcome',
            'desculpa — sorry · com licença — excuse me',
            'tchau — bye · até logo — see you soon · até amanhã',
          ],
        },
      },
      { phrase: { text: 'Obrigado. De nada.', say: 'oh-bree-GAH-doo. jee NAH-duh', means: 'Thank you. You’re welcome.' } },
      {
        check: {
          ask: 'Marina buys a juice and thanks the seller. What does she say?',
          replies: ['Obrigado', 'De nada', 'Obrigada'],
          right: 2,
          why: 'A woman says obrigada and a man says obrigado. De nada is what the other person answers.',
        },
      },
      { say: 'Com licença is what you say to pass someone in a doorway or a crowded bus, or to enter a room. Desculpa is for a mistake, a bump or a late arrival.' },
      { speak: { text: 'Com licença. Desculpa.', say: 'KOH lee-SEN-suh. jees-KOOL-puh', means: 'Excuse me. Sorry.' } },
      {
        lab: {
          title: 'An afternoon at the juice bar',
          at: 1,
          intro: 'Come over to the juice bar. It is three in the afternoon and Jussara is cutting a pineapple. Greet her properly.',
          steps: [
            {
              do: 'Greet Jussara',
              ask: 'It is 3 p.m. What do you say?',
              replies: ['Bom dia, Jussara!', 'Boa tarde, Jussara!', 'Boa noite, Jussara!'],
              right: 1,
              why: 'Three in the afternoon is boa tarde. You can add her name: Boa tarde, Jussara!',
            },
            { do: 'Hear her greeting', see: 'She looks up and says “Oi, tudo bem?” and waits. You will want to answer the same words.' },
            {
              do: 'Answer her',
              ask: 'You are fine. What do you answer?',
              replies: ['Tudo bem, e você?', 'Tchau!', 'De nada.'],
              right: 0,
              why: 'Tudo bem answers tudo bem. Add e você? to be polite. Tchau is goodbye and de nada is you’re welcome.',
            },
            { do: 'Ask for a juice, politely', see: 'You point at the mangoes and say “Por favor.” Jussara laughs and fills a glass: “Aqui está!” Here you go!' },
            { do: 'Thank her and leave', see: 'You say “Obrigado!” (or “Obrigada!”). She answers “De nada!” You wave: “Tchau, Jussara!” “Tchau! Até amanhã!”' },
          ],
          record: 'Write the greeting you will use at breakfast, in mid-afternoon and at bedtime, and one way to answer tudo bem?',
          after: 'That was a complete, warm exchange. In Brazil, a good greeting opens every door.',
        },
      },
      { say: 'Tchau comes from the Italian ciao and works everywhere. Until later is até logo, until tomorrow até amanhã. Friends also say falou!, see you.' },
      {
        listen: {
          text: 'Boa noite! Tudo bem?',
          ask: 'What did you hear?',
          replies: ['Good morning! How are you?', 'Good evening! How’s it going?', 'Goodbye! See you tomorrow.'],
          right: 1,
          why: 'Boa noite is good evening, and tudo bem? is how’s it going? Bom dia would be good morning, and tchau is goodbye.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Good morning', accept: ['Bom dia', 'bom dia'], hint: 'Bom, not boa.' } },
      { translate: { ask: 'Write in Portuguese: Thank you (you are a woman)', accept: ['Obrigada', 'obrigada'], hint: 'It ends in the letter a.' } },
      { translate: { ask: 'Write in Portuguese: See you tomorrow', accept: ['Até amanhã', 'até amanhã', 'ate amanha'], hint: 'até …' } },
      {
        note: {
          prompt: 'Write which greeting you will use at breakfast, mid-afternoon and bedtime, and one way you could answer tudo bem?',
          example: 'Bom dia · Boa tarde · Boa noite. Tudo bem, e você?',
        },
      },
      { pause: 'Perguntas? Ask me about any greeting, or when to use você. Hold V to talk, or type it.' },
      { say: 'This week, greet one real person in Portuguese: a neighbor, a classmate, a message to a friend. Oi, tudo bem? is enough.' },
    ],
    recap: [
      'Oi works any time; bom dia, boa tarde and boa noite follow the clock.',
      'Tudo bem? is a hello. Answer tudo bem or tudo ótimo, mais ou menos, and add e você?',
      'Obrigado is said by a man and obrigada by a woman; the answer is de nada.',
      'Say tchau, até logo or até amanhã to leave, and com licença or desculpa to excuse yourself.',
    ],
    words: [
      { term: 'oi', means: 'hi', say: 'OY' },
      { term: 'bom dia', means: 'good morning', say: 'BOH JEE-uh' },
      { term: 'boa tarde', means: 'good afternoon', say: 'BOH-uh TAR-jee' },
      { term: 'boa noite', means: 'good evening; good night', say: 'BOH-uh NOY-chee' },
      { term: 'tudo bem?', means: 'how’s it going?', say: 'TOO-doo BAYN' },
      { term: 'e você?', means: 'and you?', say: 'ee voh-SEH' },
      { term: 'mais ou menos', means: 'so-so', say: 'MYZ oh MEH-noos' },
      { term: 'por favor', means: 'please', say: 'poor fah-VOR' },
      { term: 'obrigado / obrigada', means: 'thank you (man / woman)', say: 'oh-bree-GAH-doo / oh-bree-GAH-duh' },
      { term: 'de nada', means: 'you’re welcome', say: 'jee NAH-duh' },
      { term: 'desculpa', means: 'sorry', say: 'jees-KOOL-puh' },
      { term: 'com licença', means: 'excuse me', say: 'KOH lee-SEN-suh' },
      { term: 'tchau', means: 'bye', say: 'CHOW' },
      { term: 'até amanhã', means: 'see you tomorrow', say: 'ah-TEH ah-mah-NYUH' },
    ],
    homework: {
      deed: 'Greet a real person in Portuguese and answer tudo bem?',
      how: 'Say or text oi, tudo bem? to a real person today: a Portuguese or Brazilian friend, a language partner, a classmate. If you have no one, record a 30-second voice note to yourself with a greeting for morning, afternoon and night. Then thank someone with obrigado or obrigada, the right one for you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port101-3',
    title: 'Meu nome é…: introducing yourself with ser',
    minutes: 13,
    goals: [
      'Say your name, ask someone’s name and answer with prazer',
      'Use sou, é, somos and são to say who people are',
      'Say where you are from and what you are',
    ],
    steps: [
      {
        say: 'Oi! Today you introduce yourself. By the end you will say your name, where you are from and what you do, and ask the same of someone else.',
        board: {
          title: 'PORT 101 · Lesson 3: Meu nome é…',
          lines: [
            'Meu nome é… · Eu me chamo…',
            'Ser: sou, é, somos, são',
            'De onde você é? Sou de…',
            'Prazer! · Igualmente!',
          ],
        },
      },
      { say: 'There are two usual ways to give your name. One is Meu nome é Ana, my name is Ana. The other is Eu me chamo Ana, I call myself Ana.' },
      {
        say: 'To ask, you have two questions as well. Qual é o seu nome? asks what your name is, and Como você se chama? asks what you are called.',
        board: {
          title: 'Say your name',
          lines: [
            'Meu nome é Ana. — My name is Ana.',
            'Eu me chamo Ana. — I am called Ana.',
            'Eu sou a Ana. — I am Ana.',
            'Qual é o seu nome? — What is your name?',
            'Como você se chama? — What are you called?',
          ],
        },
      },
      { say: 'Brazilians often put o or a before a first name: Eu sou a Ana. Leaving it out is fine, and you will hear both.' },
      { say: 'Meu is the word for my with a masculine word, and nome is masculine. PORT 102 adds minha for feminine words, such as minha mãe.' },
      { phrase: { text: 'Meu nome é Ana.', say: 'MEH-oo NOH-mee EH AH-nuh', means: 'My name is Ana.' } },
      { say: 'A Brazilian surprise: an l that ends a syllable sounds like a w. Qual is KWOW, Brasil is brah-ZEE-oo, and Natal is nah-TOW.' },
      { phrase: { text: 'Qual é o seu nome?', say: 'KWOW EH oo SEH-oo NOH-mee', means: 'What is your name?' } },
      { phrase: { text: 'Como você se chama?', say: 'KOH-moo voh-SEH see SHAH-muh', means: 'What are you called?' } },
      { speak: { text: 'Eu me chamo Ana.', say: 'EH-oo mee SHAH-moo AH-nuh', means: 'I am called Ana.' } },
      { speak: { text: 'Muito prazer!', say: 'MWEEN-too prah-ZEHR', means: 'Nice to meet you!' } },
      { say: 'When someone says prazer, answer igualmente, “likewise,” or simply say it back: Prazer!' },
      { say: 'Greetings are physical in Brazil. Friends hug or kiss a cheek and strangers shake hands. Follow the other person’s lead.' },
      {
        say: 'Now the verb behind it all. Ser means to be, for who or what someone is. It is irregular, so learn its forms by heart. Você takes ele’s form.',
        board: {
          title: 'Ser = to be',
          lines: [
            'eu sou — I am',
            'você é · ele é · ela é — you are · he is · she is',
            'nós somos — we are',
            'vocês são · eles são · elas são — you all are · they are',
            'sou = SOH · é = EH · somos = SOH-moos · são = SOW (nasal)',
          ],
        },
      },
      {
        say: 'With ser you give your nationality and your job. They agree with the person: o for a man, a for a woman. And no capital letters.',
        board: {
          title: 'Who you are',
          lines: [
            'americano / americana · brasileiro / brasileira',
            'estudante — the same for a man or a woman',
            'Sou professor / professora. No o or a before a job.',
            'Nationalities and languages: no capital letter',
          ],
        },
      },
      { phrase: { text: 'Eu sou americano.', say: 'EH-oo SOH ah-meh-ree-KAH-noo', means: 'I am American (a man).' } },
      { phrase: { text: 'Eu sou estudante.', say: 'EH-oo SOH ees-too-DAN-chee', means: 'I am a student.' } },
      { speak: { text: 'Sou estudante.', say: 'SOH ees-too-DAN-chee', means: 'I am a student.' } },
      {
        check: {
          ask: 'Carla is a woman from Brazil. How does she complete this? “Eu sou ___.”',
          replies: ['brasileiro', 'brasileira', 'brasileiros'],
          right: 1,
          why: 'A woman uses the a ending: brasileira. Brasileiro is for a man and brasileiros is plural.',
        },
      },
      {
        say: 'Say where you are from with sou de and a city: Sou de Chicago. For countries you hear do, dos and da. Learn them as whole phrases for now.',
        board: {
          title: 'Where are you from?',
          lines: [
            'De onde você é? — Where are you from?',
            'Sou de Chicago. · Sou de Recife.',
            'Sou do Brasil. · Sou do Canadá.',
            'Sou dos Estados Unidos. · Sou da Argentina.',
          ],
        },
      },
      { phrase: { text: 'De onde você é?', say: 'jee OHN-jee voh-SEH EH', means: 'Where are you from?' } },
      { phrase: { text: 'Sou dos Estados Unidos.', say: 'SOH doos ees-TAH-doos oo-NEE-doos', means: 'I am from the United States.' } },
      {
        check: {
          ask: 'Someone asks you: “De onde você é?” Which answer fits?',
          replies: ['Meu nome é Paulo.', 'Tudo bem, obrigado.', 'Sou de Denver.'],
          right: 2,
          why: 'De onde você é? asks where you are from, so you answer Sou de + a place. The others answer a different question.',
        },
      },
      {
        lab: {
          title: 'A ticket in your name',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo is waiting with his pen. A ticket needs your name, and he is curious about you.',
          steps: [
            {
              do: 'Greet Seu Raimundo',
              ask: 'He says “Boa tarde!” What do you answer?',
              replies: ['Bom dia, seu Raimundo.', 'Boa tarde, seu Raimundo.', 'Boa noite, seu Raimundo.'],
              right: 1,
              why: 'Answer in kind. He said boa tarde, so you say boa tarde. Seu before a name is a friendly Mr.',
            },
            { do: 'Hear his question', see: 'He leans through the window: “Qual é o seu nome, para a passagem?” What is your name, for the ticket?' },
            {
              do: 'Give your name',
              ask: 'How do you answer him, with the name Pedro?',
              replies: ['Meu nome é Pedro.', 'Tudo bem, obrigado.', 'Eu sou de Pedro.'],
              right: 0,
              why: 'Meu nome é Pedro answers what your name is. Eu me chamo Pedro would also work.',
            },
            {
              do: 'Tell him where you are from',
              ask: 'He asks “De onde você é?” You are from Chicago. What do you say?',
              replies: ['Eu sou Chicago.', 'Sou de Chicago.', 'Meu nome é de Chicago.'],
              right: 1,
              why: 'Sou de + a city says where you are from. Eu sou Chicago would say you are Chicago.',
            },
            { do: 'Say it was a pleasure', see: 'You say “Muito prazer!” He writes your name on the ticket and answers “O prazer é meu!” The pleasure is mine!' },
          ],
          record: 'Write your own introduction in Portuguese: your name, where you are from and one thing you are.',
          after: 'Name, place, pleasure. You can do that anywhere in Brazil now.',
        },
      },
      {
        listen: {
          text: 'Prazer! Eu sou a Clara.',
          ask: 'What did she say?',
          replies: ['Nice to meet you! I am Clara.', 'Hi! Where are you from?', 'Goodbye, Clara!'],
          right: 0,
          why: 'Prazer is nice to meet you, and Eu sou a Clara is I am Clara. She said nothing about where she was from.',
        },
      },
      { translate: { ask: 'Write in Portuguese: My name is Ana.', accept: ['Meu nome é Ana.', 'meu nome é ana', 'eu me chamo ana', 'o meu nome é ana', 'meu nome e ana'], hint: 'Meu nome …' } },
      { translate: { ask: 'Write in Portuguese: I am from Chicago.', accept: ['Sou de Chicago.', 'sou de chicago', 'eu sou de chicago'], hint: 'Sou de …' } },
      { translate: { ask: 'Write in Portuguese: We are students.', accept: ['Somos estudantes.', 'somos estudantes', 'nós somos estudantes'], hint: 'Somos …' } },
      {
        explain: {
          ask: 'Explain how you would say your name, where you are from and one thing you are, using ser.',
          look: ['meu nome é', 'sou de', 'sou'],
          model: 'Meu nome é Ana. Sou de Chicago. Sou estudante. Name with meu nome é or eu me chamo, a place with sou de, and a nationality or job with sou.',
        },
      },
      { pause: 'Perguntas? Ask me about ser or about any way to introduce yourself. Hold V to talk, or type it.' },
      { say: 'Introduce yourself aloud in the mirror three times this week. By the third, it will come out as one smooth sentence.' },
    ],
    recap: [
      'Say your name with Meu nome é… or Eu me chamo…; ask with Qual é o seu nome? or Como você se chama?',
      'Ser is to be: sou, você é, somos, vocês são. Answer prazer with igualmente.',
      'A man is americano and brasileiro, a woman americana and brasileira. A job takes no o or a before it: Sou professora.',
      'Say where you are from with Sou de + a city, and learn do Brasil, dos Estados Unidos and da Argentina as whole phrases.',
    ],
    words: [
      { term: 'meu nome é', means: 'my name is', say: 'MEH-oo NOH-mee EH' },
      { term: 'eu me chamo', means: 'I am called', say: 'EH-oo mee SHAH-moo' },
      { term: 'qual é o seu nome?', means: 'what is your name?', say: 'KWOW EH oo SEH-oo NOH-mee' },
      { term: 'prazer', means: 'nice to meet you', say: 'prah-ZEHR' },
      { term: 'igualmente', means: 'likewise', say: 'ee-gwow-MEN-chee' },
      { term: 'eu sou', means: 'I am', say: 'EH-oo SOH' },
      { term: 'nós somos', means: 'we are', say: 'nohs SOH-moos' },
      { term: 'eles são', means: 'they are', say: 'EH-leess SOW (nasal)' },
      { term: 'de onde você é?', means: 'where are you from?', say: 'jee OHN-jee voh-SEH EH' },
      { term: 'sou de', means: 'I am from', say: 'SOH jee' },
      { term: 'americano / americana', means: 'American (man / woman)', say: 'ah-meh-ree-KAH-noo / ah-meh-ree-KAH-nuh' },
      { term: 'brasileiro / brasileira', means: 'Brazilian (man / woman)', say: 'brah-zee-LAY-roo / brah-zee-LAY-ruh' },
      { term: 'estudante', means: 'student', say: 'ees-too-DAN-chee' },
      { term: 'professor / professora', means: 'teacher (man / woman)', say: 'proh-feh-SOR / proh-feh-SOH-ruh' },
    ],
    homework: {
      deed: 'Write and say your own introduction in Portuguese',
      how: 'Write six sentences in Portuguese: your name, where you are from, your nationality, one thing you are (student, teacher, nurse…), a greeting at the start and igualmente at the end. Say it aloud three times, then say it as a voice note to a friend or to yourself. Check any job word in a dictionary such as Linguee or WordReference.',
      link: 'https://www.wordreference.com/enpt/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port101-4',
    title: 'Os números 0–100: ages, phones and prices',
    minutes: 14,
    goals: [
      'Count from zero to one hundred in Portuguese',
      'Say your age with tenho… anos and read a phone number aloud',
      'Understand a price in reais',
    ],
    steps: [
      {
        say: 'Oi! Numbers are small words you will use all day: your age, a phone number, a bus, a price. We learn them in three steps.',
        board: {
          title: 'PORT 101 · Lesson 4: Os números',
          lines: [
            '0–10, then 11–19',
            '20 to 100: tens and the word e',
            'Age: Eu tenho vinte anos',
            'Phone numbers and prices in reais',
          ],
        },
      },
      {
        say: 'First zero to ten. Listen for the nasal um and the soft t of sete. Um and dois change for a feminine word: uma and duas.',
        board: {
          title: '0 – 10',
          lines: [
            '0 zero · 1 um (uma) · 2 dois (duas) · 3 três',
            '4 quatro · 5 cinco · 6 seis',
            '7 sete · 8 oito · 9 nove · 10 dez',
            'um / uma · dois / duas: uma hora, duas horas',
          ],
        },
      },
      { phrase: { text: 'um, dois, três', say: 'OON, DOYSS, TREHSS', means: 'one, two, three' } },
      { phrase: { text: 'quatro, cinco, seis', say: 'KWAH-troo, SEEN-koo, SAYSS', means: 'four, five, six' } },
      { phrase: { text: 'sete, oito, nove, dez', say: 'SEH-chee, OY-too, NOH-vee, DEHSS', means: 'seven, eight, nine, ten' } },
      { speak: { text: 'um, dois, três, quatro, cinco', say: 'OON, DOYSS, TREHSS, KWAH-troo, SEEN-koo', means: 'one to five' } },
      {
        say: 'Eleven to nineteen. Learn them by heart. In Brazil you write dezesseis, dezessete and dezenove. Portugal writes them differently.',
        board: {
          title: '11 – 19',
          lines: [
            '11 onze · 12 doze · 13 treze · 14 catorze · 15 quinze',
            '16 dezesseis · 17 dezessete',
            '18 dezoito · 19 dezenove',
            'onze OHN-zee · quinze KEEN-zee · dezessete deh-zeh-SEH-chee',
          ],
        },
      },
      {
        check: {
          ask: 'You hear “dezessete.” Which number is it?',
          replies: ['7', '16', '17'],
          right: 2,
          why: 'Dezessete is ten and seven: 17. Dezesseis is 16 and sete alone is 7.',
        },
      },
      { say: 'Notice that 30 through 90 all end in -nta. Quarenta, cinquenta, sessenta, setenta, oitenta and noventa are worth learning by ear.' },
      {
        say: 'Now the tens, and how to build in between. Put the tens first, then e, then the unit: trinta e cinco is 35. Exactly 100 is cem.',
        board: {
          title: '20 – 100',
          lines: [
            '20 vinte · 30 trinta · 40 quarenta · 50 cinquenta',
            '60 sessenta · 70 setenta · 80 oitenta · 90 noventa',
            'tens + e + unit: vinte e um (21), trinta e cinco (35)',
            '100 = cem · 101 = cento e um',
          ],
        },
      },
      { phrase: { text: 'vinte, trinta, quarenta', say: 'VEEN-chee, TREEN-tuh, kwah-REN-tuh', means: 'twenty, thirty, forty' } },
      { phrase: { text: 'sessenta, setenta, cem', say: 'seh-SEN-tuh, seh-TEN-tuh, SAYN (nasal)', means: 'sixty, seventy, one hundred' } },
      {
        check: {
          ask: 'Which number is “quarenta e sete”?',
          replies: ['47', '74', '407'],
          right: 0,
          why: 'Quarenta is 40 and e sete adds 7, so 47. Setenta e quatro, which starts with sete-, would be 74.',
        },
      },
      {
        say: 'Portuguese gives age with tenho, “I have,” and anos: Eu tenho vinte anos. The full verb ter comes in PORT 102, so take it as a chunk for now.',
        board: {
          title: 'Age',
          lines: [
            'Quantos anos você tem? — How old are you?',
            'Eu tenho vinte anos. — I am twenty.',
            'Tenho vinte e um anos. — I am 21.',
            'Years are masculine: um ano, vinte e um anos.',
          ],
        },
      },
      { phrase: { text: 'Quantos anos você tem?', say: 'KWAN-toos AH-noos voh-SEH TAYN', means: 'How old are you?' } },
      { speak: { text: 'Eu tenho vinte anos.', say: 'EH-oo TEN-yoo VEEN-chee AH-noos', means: 'I am twenty years old.' } },
      { say: 'Years are masculine, so 21 is vinte e um anos. A feminine word takes uma: vinte e uma horas. Duas works the same way: vinte e duas horas.' },
      { say: 'Phone numbers. A Brazilian mobile has a two-digit area code and nine digits starting with 9, like (21) 91234-5678, an example only.' },
      { say: 'People read them digit by digit, or in pairs. Six is often said meia, “half,” so it is not mistaken for another number. Ask: Qual é o seu WhatsApp?' },
      {
        say: 'Prices are in reais, written R$. A comma separates the cents. R$ 3,50 is três reais e cinquenta centavos, and one real is um real.',
        board: {
          title: 'Prices in reais',
          lines: [
            'R$ 5,00 = cinco reais · R$ 1,00 = um real',
            'R$ 3,50 = três reais e cinquenta (centavos)',
            'Quanto é? — How much is it?',
            'reais = heh-ICE · real = heh-OW',
          ],
        },
      },
      { say: 'Careful: Brazil uses a comma for decimals and a dot for thousands. R$ 1.000 is a thousand reais. We meet big numbers in PORT 103.' },
      { speak: { text: 'Quanto é? Quarenta e cinco reais.', say: 'KWAN-too EH? kwah-REN-tuh ee SEEN-koo heh-ICE', means: 'How much? Forty-five reais.' } },
      {
        lab: {
          title: 'A ticket and its price',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo is writing out a bus ticket and he reads you every number on it.',
          steps: [
            { do: 'Ask the price: “Quanto é?”', see: 'Seu Raimundo taps the ticket and says “Quarenta e cinco reais.” Forty and five: forty-five.' },
            {
              do: 'Check the price',
              ask: 'He says “quarenta e cinco reais.” How much is that?',
              replies: ['R$ 45', 'R$ 54', 'R$ 15'],
              right: 0,
              why: 'Quarenta is 40 and e cinco adds 5: 45. The quarenta, not quinze, tells you it is in the forties.',
            },
            {
              do: 'Read the seat number',
              ask: 'The seat is “poltrona trinta e dois.” Which seat?',
              replies: ['23', '32', '42'],
              right: 1,
              why: 'Trinta is 30 and e dois adds 2: 32. Poltrona is the seat of a long-distance bus.',
            },
            { do: 'Give your phone number', see: 'He asks “Qual é o seu telefone?” You read your number digit by digit, a pause after the area code, and he writes it down.' },
            { do: 'Count your money', see: 'You hand him a note for cinquenta reais. He gives back “Troco: cinco reais.” Fifty minus forty-five is five.' },
          ],
          record: 'Write five numbers you will meet this week, such as an age, a price and a phone number, in Portuguese words.',
          after: 'Numbers come fast at a window, but they are the same small words you just practiced.',
        },
      },
      {
        solve: {
          title: 'The trip bill',
          prompt: 'You buy a bus ticket for `quarenta e cinco` reais, a bottle of water for `três` reais and a snack for `sete` reais. How many reais is that in all? Type the number.',
          answer: 55,
          unit: 'reais',
          accept: ['cinquenta e cinco', 'cinquenta e cinco reais'],
          hints: ['Turn each number into digits first: quarenta e cinco is 45, três is 3.', 'Sete is 7. Now add 45 + 3 + 7.'],
          solution: 'quarenta e cinco = 45, três = 3, sete = 7. 45 + 3 + 7 = 55: cinquenta e cinco reais.',
          after: 'Cinquenta e cinco. The tens first, then e, then the unit.',
        },
      },
      {
        listen: {
          text: 'Quarenta e nove reais.',
          ask: 'How much was it?',
          replies: ['R$ 94', 'R$ 49', 'R$ 40'],
          right: 1,
          why: 'Quarenta is 40 and e nove adds 9: R$ 49. Noventa e quatro would be 94.',
        },
      },
      { translate: { ask: 'Write the number in Portuguese words: 15', accept: ['quinze'], hint: 'It starts like KEEN.' } },
      { translate: { ask: 'Write in Portuguese: I am twenty years old.', accept: ['Eu tenho vinte anos.', 'eu tenho vinte anos', 'tenho vinte anos', 'eu tenho 20 anos', 'tenho 20 anos'], hint: 'Tenho … anos.' } },
      { translate: { ask: 'Write the number in Portuguese words: 38', accept: ['trinta e oito'], hint: 'Tens, e, unit.' } },
      {
        explain: {
          ask: 'Explain how to build a number from 21 to 99, and how to say your age.',
          look: ['tens', 'e', 'trinta', 'tenho'],
          model: 'Say the tens, then e, then the unit: trinta e cinco is 35. For age, say Eu tenho … anos, such as Eu tenho vinte anos.',
        },
      },
      { pause: 'Perguntas? Ask me about any number, or how to say your own phone number. Hold V to talk, or type it.' },
      { say: 'Count everything this week: stairs, cars, coins. Numbers come fast only once you stop translating them in your head. Parabéns, you finished PORT 101.' },
    ],
    recap: [
      '0–10 and 11–19 are learned by heart: um, dois, três… onze, doze… dezesseis, dezessete, dezoito, dezenove.',
      'From 21 to 99: tens + e + unit, so trinta e cinco is 35. Exactly 100 is cem; 101 is cento e um.',
      'Say your age with Eu tenho … anos and ask Quantos anos você tem?',
      'A price is in reais, written R$, with a comma before the cents: R$ 3,50 is três reais e cinquenta.',
    ],
    words: [
      { term: 'zero', means: 'zero', say: 'ZEH-roo' },
      { term: 'dois / duas', means: 'two (masculine / feminine)', say: 'DOYSS / DOO-uhs' },
      { term: 'onze', means: 'eleven', say: 'OHN-zee' },
      { term: 'quinze', means: 'fifteen', say: 'KEEN-zee' },
      { term: 'dezessete', means: 'seventeen', say: 'deh-zeh-SEH-chee' },
      { term: 'vinte', means: 'twenty', say: 'VEEN-chee' },
      { term: 'trinta', means: 'thirty', say: 'TREEN-tuh' },
      { term: 'cinquenta', means: 'fifty', say: 'seen-KWEN-tuh' },
      { term: 'cem', means: 'one hundred', say: 'SAYN (nasal)' },
      { term: 'anos', means: 'years', say: 'AH-noos' },
      { term: 'eu tenho', means: 'I have', say: 'EH-oo TEN-yoo' },
      { term: 'telefone', means: 'telephone', say: 'teh-leh-FOH-nee' },
      { term: 'reais', means: 'reais (Brazilian money)', say: 'heh-ICE' },
      { term: 'quanto é?', means: 'how much is it?', say: 'KWAN-too EH' },
    ],
    homework: {
      deed: 'Say your age and phone number in Portuguese, then count to 100',
      how: 'Write your phone number in Portuguese words, digit by digit, and say it aloud three times. Say your age with Eu tenho … anos. Count from 1 to 100 aloud, by ones to 30 and by tens after that. Then read ten prices from a Brazilian store site such as Magazine Luiza or Mercado Livre aloud in reais.',
    },
  },
];

export const EXAM = [
  {
    ask: 'How is “cidade” (city) pronounced in Brazil?',
    replies: ['see-DAH-deh', 'chee-DAH-jee', 'see-DAH-jee', 'see-TAH-chee'],
    right: 2,
    why: 'The first c is s, the first d is hard before a, and the d before the final e is j. So cidade is see-DAH-jee.',
  },
  {
    ask: 'Which sound does the final o of “livro” have?',
    replies: ['oh, as in “go”', 'oo, as in “food”', 'ah, as in “father”', 'It is silent'],
    right: 1,
    why: 'An unstressed final o is oo. Livro is LEE-vroo.',
  },
  {
    ask: 'What makes the a of “pão” different from the a of “pau”?',
    replies: ['It is stressed', 'It is longer', 'It is silent', 'It is nasal, with air through the nose'],
    right: 3,
    why: 'The tilde on ã marks a nasal vowel. Pão is bread and pau is a stick, so the nose matters.',
  },
  {
    ask: 'It is nine in the evening and you meet your friend’s mother at the door. Which greeting fits?',
    replies: ['Boa noite! Tudo bem?', 'Bom dia! Tudo bem?', 'Boa tarde! Tchau!', 'Bom dia! Obrigado!'],
    right: 0,
    why: 'After dark the greeting is boa noite, and tudo bem? is a natural follow-up. Bom dia is for morning and tchau is goodbye.',
  },
  {
    ask: 'A woman has just been given a gift. Which does she say?',
    replies: ['Obrigado', 'De nada', 'Obrigada', 'Por favor'],
    right: 2,
    why: 'Obrigada is thanks from a woman and obrigado from a man. It agrees with the speaker.',
  },
  {
    ask: 'Someone says: “Tudo bem?” What is the best answer?',
    replies: ['Meu nome é Ana.', 'Tudo bem, e você?', 'Eu sou de Chicago.', 'De nada.'],
    right: 1,
    why: 'Tudo bem? is a hello that asks how you are. Answer tudo bem and add e você? The other replies answer other questions.',
  },
  {
    ask: 'Fill the gap: “Nós ___ de Chicago.”',
    replies: ['sou', 'é', 'são', 'somos'],
    right: 3,
    why: 'Nós, we, takes somos. Sou is I, é is you, he or she, and são is they.',
  },
  {
    ask: 'Pedro is a man from Brazil. How does he say his nationality?',
    replies: ['Sou brasileiro.', 'Sou brasileira.', 'Sou do brasileiro.', 'Sou brasileiros.'],
    right: 0,
    why: 'A man uses the o ending: Sou brasileiro. Brasileira is feminine and brasileiros is plural.',
  },
  {
    ask: 'You hear a price: “trinta e sete reais.” How much is it?',
    replies: ['R$ 73', 'R$ 47', 'R$ 30', 'R$ 37'],
    right: 3,
    why: 'Trinta is 30 and e sete adds 7: R$ 37. Setenta e três, which starts with sete-, would be 73.',
  },
  {
    ask: 'How do you say “I am twenty-one years old”?',
    replies: ['Eu sou vinte e um anos.', 'Eu tenho vinte e um anos.', 'Eu tem vinte e um anos.', 'Eu tenho vinte e uma anos.'],
    right: 1,
    why: 'Age uses tenho, I have, and years are masculine, so vinte e um. Sou would say I am.',
  },
];
