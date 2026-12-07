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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'port101-5',
    title: 'Spelling aloud: the alphabet and your name',
    minutes: 13,
    goals: [
      'Say the 26 letters of the alphabet by their Portuguese names',
      'Spell a name aloud and ask someone to spell theirs',
      'Name the marks (til, acento, cedilha) and avoid the usual mix-ups',
    ],
    steps: [
      {
        say: 'Oi! Unit 2 is practice. You know the sounds, greetings, ser and numbers. Now we make them sure. First skill: spelling a name aloud.',
        board: {
          title: 'PORT 101 · Lesson 5: Spelling aloud',
          lines: [
            'The letters, A to Z, by their Portuguese names',
            'Como se escreve seu nome?',
            'The marks: til, acento, cedilha',
            'Mix-ups to catch before they cost you a letter',
          ],
        },
      },
      { say: 'You spell on the phone, at a front desk and on a form. Brazilian names carry marks, so a clerk needs the letters and the marks, in order.' },
      {
        say: 'Letters have names, as in English. The sounds you know from Lesson 1 do the work. Here are A to M.',
        board: {
          title: 'The letters A – M',
          lines: [
            'A ah · B bay · C say · D day · E eh',
            'F EH-fee · G zhay · H ah-GAH · I ee',
            'J ZHOH-tuh · K kah · L EH-lee · M EH-mee',
            'Written: á, bê, cê, dê, é, efe, gê, agá, i, jota, cá, ele, eme',
          ],
        },
      },
      { phrase: { text: 'a, bê, cê, dê, é', say: 'AH, BAY, SAY, DAY, EH', means: 'A, B, C, D, E' } },
      { phrase: { text: 'efe, gê, agá, i, jota', say: 'EH-fee, ZHAY, ah-GAH, EE, ZHOH-tuh', means: 'F, G, H, I, J' } },
      { say: 'Careful: the soft d and t only come before an ee sound. The names dê and tê end in ay, so D is DAY and T is TAY, hard, with no j and no ch.' },
      {
        check: {
          ask: 'How do you say the letter T by its Portuguese name?',
          replies: ['CHEE', 'TAY', 'TEE'],
          right: 1,
          why: 'The name is tê, TAY. The t stays hard because the vowel is a stressed ay, not an ee sound. Chee would be the soft t of tia.',
        },
      },
      {
        say: 'Now N to Z. Three letters here, K, W and Y, are rare, but they are officially part of the alphabet in Brazil, and you meet them in names.',
        board: {
          title: 'The letters N – Z',
          lines: [
            'N EH-nee · O aw · P pay · Q kay · R EH-hee',
            'S EH-see · T tay · U oo · V vay',
            'W DAH-blyoo · X sheess · Y EEP-see-lawn · Z zay',
            'Written: ene, ó, pê, quê, erre, esse, tê, u, vê, xis, zê',
          ],
        },
      },
      { phrase: { text: 'ene, ó, pê, quê, erre', say: 'EH-nee, AW, PAY, KAY, EH-hee', means: 'N, O, P, Q, R' } },
      { phrase: { text: 'esse, tê, u, vê, zê', say: 'EH-see, TAY, OO, VAY, ZAY', means: 'S, T, U, V, Z' } },
      { speak: { text: 'a, bê, cê, dê, é, efe', say: 'AH, BAY, SAY, DAY, EH, EH-fee', means: 'A, B, C, D, E, F' } },
      {
        say: 'To ask, say Como se escreve seu nome? or Pode soletrar, por favor? To answer, say the letters one at a time. Slow down and pause between them.',
        board: {
          title: 'Asking and answering',
          lines: [
            'Como se escreve seu nome? — How do you spell your name?',
            'Pode soletrar, por favor? — Can you spell it, please?',
            'Pedro: pê, é, dê, erre, ó',
            'Pedro: PAY, EH, DAY, EH-hee, AW',
          ],
        },
      },
      { phrase: { text: 'Como se escreve seu nome?', say: 'KOH-moo see ees-KREH-vee SEH-oo NOH-mee', means: 'How do you spell your name?' } },
      { phrase: { text: 'Pode soletrar, por favor?', say: 'POH-jee soh-leh-TRAHR, poor fah-VOHR', means: 'Can you spell it, please?' } },
      { speak: { text: 'Pode soletrar, por favor?', say: 'POH-jee soh-leh-TRAHR, poor fah-VOHR', means: 'Can you spell it, please?' } },
      { speak: { text: 'Ana: a, ene, a', say: 'AH-nuh: AH, EH-nee, AH', means: 'Ana: A, N, A' } },
      {
        say: 'Now the marks. Say the letter, then the mark. A with a tilde is a com til. A c with a tail is cê cedilha: Conceição. An é has an acento.',
        board: {
          title: 'The marks',
          lines: [
            'ã = a com til · õ = o com til',
            'ç = cê cedilha (sounds like s): Conceição',
            'é = e com acento agudo · ê = e com acento circunflexo',
            'H is silent: hora = OH-ruh (the letter is agá)',
            'Double s: Jussara = “com dois esses”',
          ],
        },
      },
      {
        check: {
          ask: 'You hear “cê cedilha.” Which letter is that?',
          replies: ['ã', 'ê', 'ç', 'õ'],
          right: 2,
          why: 'Cedilha is the little tail under the c: ç. A til sits over a vowel, as in ã and õ, and the circumflex sits over an e.',
        },
      },
      {
        say: 'Mix-ups to catch. People confuse E and I, B and V, G and J. Brazilians add a word to be sure: B de bola, ball, and V de vaca, cow.',
      },
      { say: 'H is silent in Portuguese, so you rarely hear it. Hora, hour, sounds like OH-ruh. When a name has an h, say agá clearly so the clerk writes it.' },
      { say: 'Say each letter with energy and pause between them, as a clerk would write them down. Rushing is how a name ends up with a wrong letter.' },
      {
        lab: {
          title: 'Spelling at the juice bar',
          at: 1,
          intro: 'Come over to the juice bar. Jussara is writing names on the order slips and she wants every one spelled right. Help her.',
          steps: [
            { do: 'Spell “Ana” aloud', see: 'You say AH, EH-nee, AH. Jussara writes ANA on a slip and reads it back to you to be sure.' },
            {
              do: 'Hear a name spelled',
              ask: 'She spells her friend: “pê, é, dê, erre, ó.” Which name is that?',
              replies: ['Pedro', 'Paulo', 'Pablo', 'Pedra'],
              right: 0,
              why: 'P, E, D, R, O spells Pedro. Pablo and Paulo have an a and Pedra ends in a. Write what you hear, letter by letter.',
            },
            {
              do: 'Write a marked letter',
              ask: 'She says “a com til.” Which letter does she write?',
              replies: ['á', 'ã', 'à'],
              right: 1,
              why: 'Til is the wavy mark, so “a com til” is ã, the nasal a of pão. The acento is the straight mark over é.',
            },
            { do: 'Ask for her spelling', see: 'You say “Como se escreve?” and she answers “Jota, u, esse, esse, a, erre, a: Jussara, com dois esses.” You write JUSSARA.' },
          ],
          record: 'Write your full name as you would spell it aloud in Portuguese, letter name by letter name.',
          after: 'Now you can give your name over the phone and trust that it is written right.',
        },
      },
      {
        listen: {
          text: 'pê, é, dê, erre, ó',
          ask: 'Which name was spelled?',
          replies: ['Paula', 'Pedro', 'Pedra', 'Paulo'],
          right: 1,
          why: 'P, E, D, R, O is Pedro. Hear the vowels: é and ó are the two vowels, so it cannot be Paula or Paulo.',
        },
      },
      { translate: { ask: 'Write in Portuguese: How do you spell your name?', accept: ['Como se escreve seu nome?', 'Como se escreve o seu nome?'], hint: 'Como se …' } },
      { translate: { ask: 'Write the letters of “Ana” the way you say them aloud, in Portuguese.', accept: ['a ene a', 'a, ene, a'], hint: 'Three letter names, the middle one is ene.' } },
      { note: { prompt: 'Which letters of the alphabet do you think a listener would mix up when you spell? Write two pairs and the word you would add to be sure.', example: 'E and I: “e de elefante.”' } },
      { pause: 'Perguntas? Ask me about any letter, a mark, or how to spell a name. Hold V to talk, or type it.' },
      { say: 'Letters are also how you say an email address. The @ is arroba and the dot is ponto: ana arroba gmail ponto com. Say the rest letter by letter.' },
      { say: 'Abbreviations too: CPF, the tax ID on many Brazilian forms, is read cê, pê, efe. To check yourself, record a spelling and write down what you hear.' },
    ],
    recap: [
      'Letters have names: A ah, B bay, C say, D day, E eh, F EH-fee, G zhay, H agá, J ZHOH-tuh, K kah, L EH-lee, M EH-mee, and so on to Z zay.',
      'D and T stay hard in the names dê and tê (DAY, TAY). The soft j and ch come only before an ee sound.',
      'Ask Como se escreve seu nome? Name the marks: til (ã), cedilha (ç), acento (é). H is silent in words, agá in spelling.',
      'To be sure, add a word: B de bola, V de vaca. Check yourself by recording and writing down what you hear.',
    ],
    words: [
      { term: 'letra', means: 'letter', say: 'LEH-truh' },
      { term: 'soletrar', means: 'to spell out loud', say: 'soh-leh-TRAHR' },
      { term: 'escrever', means: 'to write', say: 'ees-kreh-VEHR' },
      { term: 'sobrenome', means: 'last name, surname', say: 'soh-bree-NOH-mee' },
      { term: 'acento', means: 'accent mark', say: 'ah-SEN-too' },
      { term: 'til', means: 'tilde (the wavy mark)', say: 'CHEEW' },
      { term: 'cedilha', means: 'cedilla (the tail of ç)', say: 'seh-DEE-lyuh' },
      { term: 'agá', means: 'the letter h', say: 'ah-GAH' },
      { term: 'jota', means: 'the letter j', say: 'ZHOH-tuh' },
      { term: 'xis', means: 'the letter x', say: 'SHEESS' },
    ],
    homework: {
      deed: 'Record yourself spelling three names with the Portuguese letter names',
      how: '1) Pick three names: yours, a friend’s and a place such as Chicago. 2) Write each one out as letter names, for example Ana: a, ene, a. 3) Open the voice memo app on your phone and record yourself spelling all three slowly. 4) Play it back and write down what you hear. Mark any letter you mixed up. 5) Record the three again, fixing those letters. Keep the file.',
      link: 'https://forvo.com/languages/pt/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'port101-6',
    title: 'Prazer! Introducing a friend with este é, esta é',
    minutes: 13,
    goals: [
      'Introduce one person to another and answer with prazer and igualmente',
      'Say who someone else is, where they are from and what they do, with é',
      'Catch the three usual slips with ser: the form, the ending and este or esta',
    ],
    steps: [
      {
        say: 'Oi! You can introduce yourself. Today you introduce other people, and that means a new form of ser: é for he and she.',
        board: {
          title: 'PORT 101 · Lesson 6: Prazer!',
          lines: [
            'Este é o Pedro. Esta é a Ana.',
            'Muito prazer! — Igualmente!',
            'Ele é … · Ela é … · Eles são …',
            'Three slips to catch in your own sentences',
          ],
        },
      },
      { say: 'Picture a party. Your friend Pedro stands beside you and a woman named Ana arrives. You step in between and make the introduction.' },
      {
        say: 'For a man you say este é, for a woman esta é. The o or a before the name is common in Brazil. Both people answer prazer.',
        board: {
          title: 'Making the introduction',
          lines: [
            'Pedro, esta é a Ana. — Pedro, this is Ana.',
            'Ana, este é o Pedro, meu amigo. — … my friend.',
            'Muito prazer! — Nice to meet you!',
            'Igualmente! — Likewise! (or just: Prazer!)',
          ],
        },
      },
      { phrase: { text: 'Esta é a Ana.', say: 'ES-tuh EH ah AH-nuh', means: 'This is Ana.' } },
      { phrase: { text: 'Este é o Pedro, meu amigo.', say: 'ES-chee EH oo PEH-droo, MEH-oo ah-MEE-goo', means: 'This is Pedro, my friend.' } },
      { phrase: { text: 'Muito prazer! Igualmente!', say: 'MWEEN-too prah-ZEHR! ee-gwahl-MEN-chee', means: 'Nice to meet you! Likewise!' } },
      { speak: { text: 'Esta é a Ana, minha amiga.', say: 'ES-tuh EH ah AH-nuh, MEEN-yuh ah-MEE-guh', means: 'This is Ana, my friend.' } },
      { say: 'Greet with a handshake, or among friends a hug or a kiss on the cheek. Follow the other person’s lead, and say prazer as you do it.' },
      { say: 'Minha is the word for my before a feminine word, so a woman friend is minha amiga. PORT 102 explains it fully. Take it as a chunk for now.' },
      {
        check: {
          ask: 'You introduce your male friend Carlos to a colleague. What do you say?',
          replies: ['Esta é o Carlos.', 'Este é o Carlos.', 'Este sou o Carlos.'],
          right: 1,
          why: 'Este is for a man: Este é o Carlos. Esta is for a woman, and sou is only for I, never for someone else.',
        },
      },
      {
        say: 'Now say more about someone. For he, she and you, ser is é. For they it is são. Nationality and work agree with the person: o for him, a for her.',
        board: {
          title: 'Ser for other people',
          lines: [
            'Ele é brasileiro. · Ela é brasileira.',
            'Ele é de Recife. · Ela é dos Estados Unidos.',
            'Ela é professora. · Ele é estudante.',
            'Eles são amigos. · Elas são brasileiras.',
          ],
        },
      },
      { phrase: { text: 'Ela é brasileira.', say: 'EH-luh EH brah-zee-LAY-ruh', means: 'She is Brazilian.' } },
      { phrase: { text: 'Ele é de Recife.', say: 'EH-lee EH jee heh-SEE-fee', means: 'He is from Recife.' } },
      { say: 'Notice that você, ele and ela all take the same é. Only eu, nós and the plural forms change. So é is the form of ser you will use most.' },
      { speak: { text: 'Ela é professora.', say: 'EH-luh EH proh-feh-SOH-ruh', means: 'She is a teacher.' } },
      { speak: { text: 'Eu também sou estudante.', say: 'EH-oo tahm-BAYN SOH ees-too-DAN-chee', means: 'I am a student too.' } },
      { say: 'A mixed group is eles, always masculine. Some nationalities have one form for all: canadense. Others add -a after a consonant: inglês, inglesa.' },
      {
        say: 'Também means also or too. Eu também is me too, and it keeps a conversation going. Here are the three slips to catch in your own sentences.',
        board: {
          title: 'Three slips to catch',
          lines: [
            '1. The form: Ele sou ✗ → Ele é ✓',
            '2. The ending: Ela é brasileiro ✗ → brasileira ✓',
            '3. Este or esta: Este é a Ana ✗ → Esta é a Ana ✓',
            'Check: who is it about? eu → sou · ele/ela → é',
          ],
        },
      },
      { say: 'To fix a slip, ask: who is this about? Then check the verb and the ending against that person. It takes two seconds, silently, before you speak.' },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['Ele sou americano.', 'Ela é americano.', 'Eles é americanos.', 'Ela é americana.'],
          right: 3,
          why: 'Ela is she, so é, and a woman takes the a ending: americana. Eles needs são, and sou belongs only to eu.',
        },
      },
      { say: 'The pattern for meeting anyone: greet, give your name, say prazer, and ask e você? That is the whole opening of a conversation.' },
      { say: 'Both Pedro and o Pedro are right. In Brazil you will hear o Pedro and a Ana all day, so do not be surprised by the little article.' },
      {
        lab: {
          title: 'Introductions at the party table',
          at: 0,
          intro: 'Come over to the demonstration table. Three name cards sit here: Pedro, Ana and Carla. You will introduce them, one pair at a time.',
          steps: [
            { do: 'Introduce Ana to Pedro', see: 'You say “Pedro, esta é a Ana.” Pedro smiles, holds out a hand and says “Muito prazer!” Ana answers “Igualmente!”' },
            {
              do: 'Describe Pedro',
              ask: 'The card says: Pedro, Brazilian, student. Which sentence fits?',
              replies: ['Ele é brasileira.', 'Ele é brasileiro e estudante.', 'Ela é brasileiro.', 'Ele sou brasileiro.'],
              right: 1,
              why: 'Pedro is a man, so ele é and the o ending. Estudante is the same for men and women, and there is no o before a job.',
            },
            {
              do: 'Describe Carla',
              ask: 'Carla is from Chicago and is a teacher. How do you say where she is from?',
              replies: ['Ela é de Chicago.', 'Ela é do Chicago.', 'Ela é da Chicago.'],
              right: 0,
              why: 'A city takes de: Ela é de Chicago. Do, dos and da are for countries, as in dos Estados Unidos.',
            },
            { do: 'Describe two together', see: 'Pedro and Ana are both students. You say “Eles são estudantes” for a group with a man, or “Elas são estudantes” if it is only women.' },
          ],
          record: 'Write the introduction of a real friend: este é or esta é, a name, a nationality and what they do.',
          after: 'That is the same sentence every Brazilian uses at a party. Practice it with real names this week.',
        },
      },
      {
        listen: {
          text: 'Esta é a Ana. Ela é brasileira.',
          ask: 'What did you hear?',
          replies: ['This is Ana. He is Brazilian.', 'This is Ana. She is Brazilian.', 'This is Pedro. She is American.', 'I am Ana. I am Brazilian.'],
          right: 1,
          why: 'Esta é a Ana means this is Ana, and ela é brasileira says she is Brazilian. Ana is feminine, so esta, ela and the a ending.',
        },
      },
      { translate: { ask: 'Write in Portuguese: She is American.', accept: ['Ela é americana.', 'Ela é americana'], hint: 'Ela …, with the a ending.' } },
      { translate: { ask: 'Write in Portuguese: This is Pedro, my friend.', accept: ['Este é o Pedro, meu amigo.', 'Este é Pedro, meu amigo.'], hint: 'Este é …, meu …' } },
      {
        explain: {
          ask: 'Explain how you decide between sou, é and são, and give one sentence for each.',
          look: ['eu', 'ele', 'ela', 'eles', 'sou'],
          model: 'Look at who the sentence is about. Eu takes sou: Eu sou estudante. Ele, ela and você take é: Ela é brasileira. Eles, elas and vocês take são: Eles são amigos.',
        },
      },
      { pause: 'Perguntas? Ask me about introductions, é or são, or the o and a endings. Hold V to talk, or type it.' },
    ],
    recap: [
      'Introduce a man with este é o Pedro and a woman with esta é a Ana. Answer muito prazer with igualmente or prazer.',
      'Ser for other people: ele é, ela é, você é; eles são, elas são. Nationality and work agree: brasileiro, brasileira; estudante has one form.',
      'Eu também means me too. A city after de: ela é de Chicago.',
      'Catch three slips in your own sentences: the wrong form (ele sou), the wrong ending (ela é brasileiro), the wrong este or esta (este é a Ana).',
    ],
    words: [
      { term: 'prazer', means: 'pleasure (nice to meet you)', say: 'prah-ZEHR' },
      { term: 'igualmente', means: 'likewise', say: 'ee-gwahl-MEN-chee' },
      { term: 'este é / esta é', means: 'this is (a man / a woman)', say: 'ES-chee EH / ES-tuh EH' },
      { term: 'amigo / amiga', means: 'friend (a man / a woman)', say: 'ah-MEE-goo / ah-MEE-guh' },
      { term: 'colega', means: 'colleague, classmate', say: 'koh-LEH-guh' },
      { term: 'ele é', means: 'he is', say: 'EH-lee EH' },
      { term: 'ela é', means: 'she is', say: 'EH-luh EH' },
      { term: 'eles são', means: 'they are', say: 'EH-leess SOW (nasal)' },
      { term: 'também', means: 'also, too', say: 'tahm-BAYN (nasal)' },
      { term: 'professor / professora', means: 'teacher (a man / a woman)', say: 'proh-feh-SOHR / proh-feh-SOH-ruh' },
    ],
    homework: {
      deed: 'Write and say a six-line party introduction of two real people',
      how: '1) Pick two people you know, or two famous people. 2) Write six lines in Portuguese: este é or esta é, the name, what each is and where each is from. Use ele é, ela é and eles são. 3) Add Muito prazer! and Igualmente! 4) Check every line against the three slips on the board: the form, the ending, este or esta. 5) Read it aloud twice and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'port101-7',
    title: 'Number drills: 13 or 30, phone numbers and change',
    minutes: 14,
    goals: [
      'Tell the teens from the tens by ear, as in 13 and 30 or 16 and 60',
      'Read a phone number in Portuguese and check it back',
      'Work out a price and the change at the ticket window',
    ],
    steps: [
      {
        say: 'Oi! You know the numbers. Now you drill them where people really slip: the teens against the tens, phone numbers and change.',
        board: {
          title: 'PORT 101 · Lesson 7: Number drills',
          lines: [
            'Teens or tens: treze or trinta?',
            'Phone numbers, said and checked',
            'Prices, troco and the nota',
            'How to check your own sums',
          ],
        },
      },
      { say: 'Most mistakes with numbers are mishearing. Thirteen and thirty sound alike in English too. Portuguese gives you one reliable clue: the ending.' },
      {
        say: 'The tens from 30 to 90 all end in -nta. The teens do not. If you hear -nta, it is a ten. If you hear -ze or dez-, it is a teen.',
        board: {
          title: 'Teens against tens',
          lines: [
            '13 treze · 30 trinta (-nta)',
            '14 catorze · 40 quarenta (-nta)',
            '15 quinze · 50 cinquenta (-nta)',
            '16 dezesseis · 60 sessenta (-nta)',
            '17 dezessete · 70 setenta · 18 dezoito · 80 oitenta',
          ],
        },
      },
      { phrase: { text: 'treze, trinta', say: 'TREH-zee, TREEN-tuh', means: 'thirteen, thirty' } },
      { phrase: { text: 'catorze, quarenta', say: 'kah-TOHR-zee, kwah-REN-tuh', means: 'fourteen, forty' } },
      { phrase: { text: 'dezesseis, sessenta', say: 'deh-zeh-SAYSS, seh-SEN-tuh', means: 'sixteen, sixty' } },
      { say: 'Say each pair aloud. The tens end in -tuh. The teens end in other sounds: ee, ss or oo. Your mouth will feel the difference before your ear does.' },
      { speak: { text: 'quinze, cinquenta', say: 'KEEN-zee, seen-KWEN-tuh', means: 'fifteen, fifty' } },
      { speak: { text: 'Pode repetir, por favor?', say: 'POH-jee heh-peh-CHEER, poor fah-VOHR', means: 'Can you repeat that, please?' } },
      {
        check: {
          ask: 'You hear “oitenta.” Which number is that?',
          replies: ['18', '80', '8'],
          right: 1,
          why: 'Oitenta ends in -nta, so it is a ten: 80. Eighteen is dezoito, and 8 on its own is oito.',
        },
      },
      { say: 'A second clue is the stress. Quarenta leans on REN, but catorze leans on TOHR. Listen for where the voice rises, and the pair comes apart.' },
      { say: 'A clerk’s job is mostly listening and writing. Never guess a number. It is always fine to ask Pode repetir, por favor? Can you repeat that, please?' },
      {
        say: 'Phone numbers next. People read them digit by digit or in pairs, and they say meia for 6 to avoid mixing it up with another number. Zero is zero.',
        board: {
          title: 'Reading a phone number',
          lines: [
            '(21) 91234-5678, an example only',
            'DDD = area code: vinte e um, or dois, um',
            'nove, um, dois, três, quatro … digit by digit',
            '6 = meia (half) · 0 = zero',
            'Confirm: “Está certo?” — Is that right?',
          ],
        },
      },
      { speak: { text: 'Meu telefone é vinte e um, nove, um, dois.', say: 'MEH-oo teh-leh-FOH-nee EH VEEN-chee ee OON, NOH-vee, OON, DOYSS', means: 'My phone is 21, 9, 1, 2.' } },
      { say: 'The area code is the DDD. A Brazilian mobile has the DDD, then nine digits starting with 9. Say them in groups and pause so your listener can write.' },
      { say: 'Brazil’s country code is 55. From the U.S. you dial 011 and then 55, or on a mobile a plus sign and 55. Check your carrier’s steps before you call.' },
      {
        check: {
          ask: 'The clerk says “dezessete reais.” You hand him a nota de vinte. What is your troco?',
          replies: ['R$ 13', 'R$ 37', 'R$ 3'],
          right: 2,
          why: 'The bill is vinte, 20, and 20 minus 17 is 3. Check it: 17 + 3 = 20. Dezessete is 17, and setenta, 70, ends in -nta.',
        },
      },
      {
        say: 'Last, change. A nota is a bill: uma nota de vinte reais. Troco is the change. And when you add several prices, ao todo means in all, in total.',
        board: {
          title: 'Money words',
          lines: [
            'nota de vinte, de cinquenta, de cem',
            'preço = price · troco = change',
            'ao todo = in all · cada = each',
            'Check: price + change = what he gave you',
          ],
        },
      },
      { say: 'Brazil’s notes come in 2, 5, 10, 20, 50, 100 and 200 reais, each in its own color and each with a different animal on the back.' },
      { phrase: { text: 'Uma nota de vinte reais.', say: 'OO-muh NAW-tuh jee VEEN-chee heh-ICE', means: 'A twenty-real bill.' } },
      { phrase: { text: 'Quanto é ao todo?', say: 'KWAN-too EH ow TOH-doo', means: 'How much is it in all?' } },
      {
        solve: {
          title: 'Change at the juice bar',
          prompt: 'A juice costs `treze` reais. You hand over `uma nota de vinte reais`. How many reais is the troco? Type the number.',
          answer: 7,
          unit: 'reais',
          accept: ['sete', 'sete reais'],
          hints: ['Treze is 13. The bill is vinte, 20.', 'Change = 20 minus 13.'],
          solution: 'Treze = 13 and vinte = 20. 20 − 13 = 7, so the troco is sete reais. Check: 13 + 7 = 20.',
          after: 'Sete reais. And the check works: price plus change gives the bill.',
        },
      },
      {
        solve: {
          title: 'Two tickets in all',
          prompt: 'Seu Raimundo sells `duas` passagens a `trinta e dois` reais cada. How many reais is it ao todo? Type the number.',
          answer: 64,
          unit: 'reais',
          accept: ['sessenta e quatro', 'sessenta e quatro reais'],
          hints: ['Trinta e dois is 32. Duas is two of them.', '32 + 32, or 2 × 32.'],
          solution: 'Trinta e dois = 32, and there are two tickets: 32 + 32 = 64, sessenta e quatro reais. To check, say it back: sessenta e quatro.',
          after: 'Sessenta e quatro. He reads it back to you to check, and so do you.',
        },
      },
      { say: 'You checked by adding the change back to the price. Do that every time money changes hands. It takes two seconds and catches nearly every slip.' },
      {
        lab: {
          title: 'Reading numbers at the window',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo is reading numbers fast, as clerks do, and you have to catch every one.',
          steps: [
            {
              do: 'Catch the bus number',
              ask: 'He says “ônibus quatorze.” Which bus is that?',
              replies: ['Bus 40', 'Bus 14', 'Bus 4'],
              right: 1,
              why: 'Catorze ends in -ze, so it is a teen: 14. Quarenta, with -nta, is 40.',
            },
            { do: 'Take down a phone number', see: 'He reads “vinte e um, nove, oito, sete, meia, cinco.” You write 21 9 8 7 6 5 and read it back with “Está certo?” He nods.' },
            {
              do: 'Check the change',
              ask: 'The ticket is R$ 38 and you give him a nota de cinquenta. What is the troco?',
              replies: ['R$ 22', 'R$ 12', 'R$ 18'],
              right: 1,
              why: '50 minus 38 is 12: doze reais. Check it: 38 + 12 = 50.',
            },
            { do: 'Repeat a price you missed', see: 'You say “Pode repetir, por favor?” and he says the price slowly: “Sessenta reais.” You write R$ 60.' },
          ],
          record: 'Write the three number pairs you most confuse, such as 13 and 30, with the word clue that tells them apart.',
          after: 'Good catches. Reading it back is not rude: it is how clerks avoid mistakes.',
        },
      },
      {
        listen: {
          text: 'Quarenta e seis reais.',
          ask: 'How much was it?',
          replies: ['R$ 64', 'R$ 14', 'R$ 40', 'R$ 46'],
          right: 3,
          why: 'Quarenta is 40 and e seis adds 6: R$ 46. Sessenta e quatro would be 64.',
        },
      },
      { translate: { ask: 'Write the number in Portuguese words: 13', accept: ['treze'], hint: 'It starts like TREH.' } },
      { translate: { ask: 'Write the number in Portuguese words: 80', accept: ['oitenta'], hint: 'It begins with oito.' } },
      { translate: { ask: 'Write in Portuguese: How much is it in all?', accept: ['Quanto é ao todo?', 'Quanto é ao todo'], hint: 'Quanto é …' } },
      { note: { prompt: 'Write the checking habit you will use with numbers: what do you do when you catch a number, and when you give one?', example: 'I repeat it back and ask: Está certo?' } },
      { pause: 'Perguntas? Ask me about a number, a phone number or the change. Hold V to talk, or type it.' },
    ],
    recap: [
      'The tens 30–90 end in -nta; the teens end in -ze or begin with dez-. Treze is 13, trinta is 30. Catorze is 14, quarenta is 40.',
      'Read a phone number digit by digit or in pairs. Say meia for 6, give the DDD first, and confirm with Está certo?',
      'A nota is a bill, troco is change and ao todo is in all. Price plus change should equal the bill you were given.',
      'Always check numbers by saying them back, or by adding the answer back to the price.',
    ],
    words: [
      { term: 'treze', means: 'thirteen', say: 'TREH-zee' },
      { term: 'catorze', means: 'fourteen', say: 'kah-TOHR-zee' },
      { term: 'dezesseis', means: 'sixteen', say: 'deh-zeh-SAYSS' },
      { term: 'sessenta', means: 'sixty', say: 'seh-SEN-tuh' },
      { term: 'oitenta', means: 'eighty', say: 'oy-TEN-tuh' },
      { term: 'noventa', means: 'ninety', say: 'noh-VEN-tuh' },
      { term: 'meia', means: 'six (said in phone numbers)', say: 'MAY-uh' },
      { term: 'troco', means: 'change (money back)', say: 'TROH-koo' },
      { term: 'nota', means: 'bill (banknote)', say: 'NAW-tuh' },
      { term: 'ao todo', means: 'in all, in total', say: 'ow TOH-doo' },
      { term: 'cada', means: 'each', say: 'KAH-duh' },
    ],
    homework: {
      deed: 'Log ten numbers you meet today and write each one in Portuguese words',
      how: '1) Through one day, note ten numbers you see or hear: prices, a bus number, a house number, an age, a phone number. 2) At the end of the day, write each one in Portuguese words. 3) Say the five hardest aloud. Check how a native speaker says them on Forvo. 4) Circle any teen against ten pair you mixed up, such as 14 and 40. 5) Keep the log.',
      link: 'https://forvo.com/languages/pt/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'port101-8',
    title: 'Sim, não, não sou: questions and negatives with ser',
    minutes: 13,
    goals: [
      'Ask a yes or no question with ser by raising your voice',
      'Answer sim, sou or não, não sou, and correct someone politely',
      'Ask who and what with quem and o que é isso?',
    ],
    steps: [
      {
        say: 'Oi! You can say who you are. Now you can answer back: yes, no, and not. This is the last practice lesson with ser, and it is a big one.',
        board: {
          title: 'PORT 101 · Lesson 8: Questions and negatives',
          lines: [
            'Você é brasileiro? — Sim, sou. / Não, não sou.',
            'Eu não sou … · Ele não é …',
            'Quem é ele? · O que é isso?',
            'A question is a statement with a rising voice',
          ],
        },
      },
      { say: 'In English you flip the order: you are, are you? Portuguese does not. The words stay the same and your voice does the work.' },
      {
        say: 'A statement falls at the end. A question rises. Você é brasileiro, with your voice going down, is a fact. Going up, it is a question.',
        board: {
          title: 'Same words, different tune',
          lines: [
            'Você é brasileiro. ↘ You are Brazilian.',
            'Você é brasileiro? ↗ Are you Brazilian?',
            'You may drop você: É brasileiro?',
            'Yes: Sim, sou. · Sim, é. (repeat the verb)',
          ],
        },
      },
      { phrase: { text: 'Você é brasileiro?', say: 'voh-SEH EH brah-zee-LAY-roo?', means: 'Are you Brazilian?' } },
      { say: 'Listen for the tune on Brazilian radio or in the street. Statements fall at the end, and a yes or no question rises on its last word.' },
      { phrase: { text: 'Sim, sou.', say: 'SEEN, SOH', means: 'Yes, I am.' } },
      { speak: { text: 'Você é estudante?', say: 'voh-SEH EH ees-too-DAN-chee?', means: 'Are you a student?' } },
      { say: 'Notice the answer. A Brazilian says sim, sou, repeating the verb, and not sim, eu. The verb is the answer. Sim, é works for he, she or you.' },
      {
        say: 'To say no, put não before the verb. People often begin with não too, so you hear não, não sou: the first answers, the second negates.',
        board: {
          title: 'Saying no',
          lines: [
            'Não, não sou. — No, I am not.',
            'Não, sou americano. — No, I am American.',
            'Eu não sou professor. — I am not a teacher.',
            'Ela não é de Recife. — She is not from Recife.',
          ],
        },
      },
      { say: 'Careful with the tilde: não has it, nao does not. Without it a reader sees a different word, or none. Always write the til on ã and õ.' },
      { phrase: { text: 'Não, sou americano.', say: 'NOWN, SOH ah-meh-ree-KAH-noo (nasal)', means: 'No, I am American.' } },
      { phrase: { text: 'Eu não sou professor.', say: 'EH-oo NOWN SOH proh-feh-SOHR', means: 'I am not a teacher.' } },
      { speak: { text: 'Ela não é de Recife.', say: 'EH-luh NOWN EH jee heh-SEE-fee', means: 'She is not from Recife.' } },
      {
        check: {
          ask: 'Someone asks “Você é professor?” and you are a student. What do you say?',
          replies: ['Sim, sou.', 'Não, eu sou não.', 'Não, sou estudante.', 'Não é, sou estudante.'],
          right: 2,
          why: 'Não, sou estudante. Não goes before the verb, and you add what you are. Não é would be for another person, and sou não is out of order.',
        },
      },
      { say: 'A short answer is normal and polite: Sou. Não. Claro! You do not need a whole sentence, and you do not need to add eu.' },
      {
        say: 'Two more question words you can use today. Quem asks who, and O que é isso? asks what is that. Isso is this or that, and a thing comes with um or uma.',
        board: {
          title: 'Who and what',
          lines: [
            'Quem é ele? — Who is he? · Ele é meu amigo.',
            'O que é isso? — What is that?',
            'É um pão. · É uma manga. — It is a bread. / a mango.',
            'Ou = or: Você é estudante ou professor?',
          ],
        },
      },
      { say: 'Things have a gender too, which is why a bread is um pão and a mango is uma manga. For now, learn each new thing with its um or uma.' },
      { say: 'Other questions begin with a question word: De onde você é? Qual é o seu nome? These ask for information, so the voice falls, not rises.' },
      { phrase: { text: 'Quem é ela?', say: 'KAYN EH EH-luh? (nasal)', means: 'Who is she?' } },
      { phrase: { text: 'O que é isso?', say: 'oo KEE EH EE-soo', means: 'What is that?' } },
      { speak: { text: 'É uma manga.', say: 'EH OO-muh MAN-guh', means: 'It is a mango.' } },
      {
        check: {
          ask: 'What does “O que é isso?” ask?',
          replies: ['Who is that?', 'Where are you from?', 'What is that?'],
          right: 2,
          why: 'O que is what and isso is that, so it asks what that is. Who is quem, and where from is de onde.',
        },
      },
      { say: 'Check your own work with three questions. Is the tune right, up for a question? Is não before the verb? Did you repeat the verb in the answer?' },
      {
        lab: {
          title: 'Yes, no and what is that?',
          at: 1,
          intro: 'Come over to the juice bar. Jussara is quick and curious. She asks you questions, and you answer with sim, não and what you know.',
          steps: [
            {
              do: 'Answer her first question',
              ask: 'Jussara asks “Você é brasileiro?” You are American. What do you say?',
              replies: ['Sim, sou brasileiro.', 'Não, sou americano.', 'Não, é americano.'],
              right: 1,
              why: 'Não, sou americano. You say no and then give the true answer with sou. É would be for someone else.',
            },
            { do: 'Ask about the fruit', see: 'You point and ask “O que é isso?” Jussara laughs: “É um maracujá.” She cuts it open to show you the pulp.' },
            {
              do: 'Ask about her friend',
              ask: 'A man waves from the street. How do you ask who he is?',
              replies: ['Quem é ele?', 'O que é ele?', 'De onde é ele?'],
              right: 0,
              why: 'Quem is who: Quem é ele? O que is for things. De onde asks where a person is from.',
            },
            { do: 'Deny politely', see: 'She asks “Você é professor?” You say “Não, não sou. Sou estudante.” She nods and says “Que bom!” How nice!' },
          ],
          record: 'Write three questions you could ask a Brazilian you meet, and your own answers to the same questions.',
          after: 'You can now hold the first two minutes of a conversation. Keep it going with e você?',
        },
      },
      {
        listen: {
          text: 'Não, ele não é brasileiro.',
          ask: 'What did you hear?',
          replies: ['Yes, he is Brazilian.', 'No, she is not Brazilian.', 'No, he is not Brazilian.', 'No, I am not Brazilian.'],
          right: 2,
          why: 'Não answers no, ele is he and não é says is not. So: No, he is not Brazilian.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Are you a student?', accept: ['Você é estudante?', 'É estudante?'], hint: 'Você é …' } },
      { translate: { ask: 'Write in Portuguese: I am not a teacher.', accept: ['Eu não sou professor.', 'Não sou professor.', 'Eu não sou professora.', 'Não sou professora.'], hint: 'Eu não …' } },
      {
        explain: {
          ask: 'Explain how to turn a statement with ser into a question and into a negative, with one example.',
          look: ['voice', 'não', 'before'],
          model: 'A question keeps the same words and the voice rises: Você é estudante? A negative puts não before the verb: Eu não sou estudante.',
        },
      },
      { pause: 'Perguntas? Ask me about yes and no answers, quem or o que é isso? Hold V to talk, or type it.' },
    ],
    recap: [
      'A question is the same words as a statement with a rising voice: Você é brasileiro? You may drop você.',
      'Answer by repeating the verb: Sim, sou. A no starts with não and puts não before the verb: Não, não sou.',
      'Quem é ele? asks who, and O que é isso? asks what. Ou means or. Things take um or uma.',
      'To check yourself: is the tune up, is não before the verb, did you repeat the verb in the answer?',
    ],
    words: [
      { term: 'sim', means: 'yes', say: 'SEEN (nasal)' },
      { term: 'não', means: 'no, not', say: 'NOWN (nasal)' },
      { term: 'ou', means: 'or', say: 'OH' },
      { term: 'quem', means: 'who', say: 'KAYN (nasal)' },
      { term: 'isso', means: 'that, this', say: 'EE-soo' },
      { term: 'o que', means: 'what', say: 'oo KEE' },
      { term: 'um / uma', means: 'a, an (masculine / feminine)', say: 'OON / OO-muh' },
      { term: 'claro', means: 'of course', say: 'KLAH-roo' },
    ],
    homework: {
      deed: 'Record a ten-question yes, no and who quiz with your own answers',
      how: '1) Write ten questions in Portuguese using ser: some yes or no (Você é estudante?), some with quem and o que é isso? 2) Write your own answer to each, with sim, sou or não, não sou, repeating the verb. 3) Record yourself asking and answering them, raising your voice on every question. 4) Play it back and check three things: the tune, não before the verb, the verb repeated. 5) Keep the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'port101-9',
    title: 'The front desk: welcome, name and phone number',
    minutes: 14,
    goals: [
      'Welcome a Portuguese-speaking guest and take a full name and phone number',
      'Say what you can and cannot do, politely, in Portuguese',
      'Hand a guest on to a colleague with a short, clear note',
    ],
    steps: [
      {
        say: 'Oi! Unit 3 is On the Job. Each lesson is a real workplace and a real task. Today you work the front desk of a small hotel in a U.S. city.',
        board: {
          title: 'PORT 101 · Lesson 9: The front desk',
          lines: [
            'The first minute: greet, welcome, name, number',
            'Honest phrases for a beginner',
            'Your limits, and privacy',
            'The handoff to a colleague',
          ],
        },
      },
      { say: 'A guest from Brazil walks up. You are not her interpreter. You are the friendly face who says the first words right and gets her to the right person.' },
      {
        say: 'A good first minute has four moves: greet by the hour, welcome her, ask her full name, and ask her to spell it. Then her phone number.',
        board: {
          title: 'The first minute',
          lines: [
            'Boa tarde! Bem-vinda! (to a woman) · Bem-vindo! (to a man)',
            'Qual é o seu nome completo?',
            'Como se escreve seu sobrenome?',
            'Qual é o seu telefone?',
          ],
        },
      },
      { phrase: { text: 'Boa tarde! Bem-vinda!', say: 'BOH-uh TAR-jee! bayn-VEEN-duh', means: 'Good afternoon! Welcome!' } },
      { phrase: { text: 'Qual é o seu nome completo?', say: 'KWOW EH oo SEH-oo NOH-mee kohm-PLEH-too', means: 'What is your full name?' } },
      { say: 'Many Brazilians have a given name and one or two surnames, such as Ana Souza Lima. Ask for the nome completo and write it exactly as she says it.' },
      {
        say: 'Your tools are simple: a sign-in sheet, or a spreadsheet in Excel or Google Sheets, with one row for each guest.',
        board: {
          title: 'Your sign-in sheet',
          lines: [
            'Columns: Nome · Sobrenome · Telefone',
            'One row a guest. Type exactly what she says.',
            'Keep the marks: ã, ç, é. Do not “fix” a name.',
            'Read the row back to her: Está certo?',
          ],
        },
      },
      { speak: { text: 'Como se escreve seu sobrenome?', say: 'KOH-moo see ees-KREH-vee SEH-oo soh-bree-NOH-mee', means: 'How do you spell your last name?' } },
      {
        check: {
          ask: 'A guest tells you her name is Conceição. In your sheet, what do you type?',
          replies: ['Conceicao, to keep it simple', 'Conceição, exactly as she gave it', 'Concession', 'Ana, a common name'],
          right: 1,
          why: 'Type the name as she gives it, with ç and ã. A name is not a spelling mistake, and the marks tell people how to say it.',
        },
      },
      { say: 'Brazilian guests often chat before business. A little oi, tudo bem? before the forms is not wasted time. It is how trust starts.' },
      {
        say: 'Be honest about your level, and say it in Portuguese. Every learner needs these five lines, and guests warm to them at once.',
        board: {
          title: 'Honest phrases',
          lines: [
            'Eu falo um pouco de português. — I speak a little Portuguese.',
            'Pode repetir, por favor? — Can you repeat, please?',
            'Mais devagar, por favor. — Slower, please.',
            'Não entendi. — I did not understand.',
            'Um momento, por favor. — One moment, please.',
          ],
        },
      },
      { phrase: { text: 'Eu falo um pouco de português.', say: 'EH-oo FAH-loo oon POH-koo jee pohr-too-GEHSS', means: 'I speak a little Portuguese.' } },
      { phrase: { text: 'Mais devagar, por favor.', say: 'MYZ jee-vah-GAHR, poor fah-VOHR', means: 'Slower, please.' } },
      { speak: { text: 'Não entendi.', say: 'NOWN en-TEN-jee', means: 'I did not understand.' } },
      { speak: { text: 'Um momento, por favor.', say: 'OON moh-MEN-too, poor fah-VOHR', means: 'One moment, please.' } },
      { say: 'Know your limits. In a clinic, a courtroom or a lease, a guest needs a qualified interpreter. A few words of welcome are warmth, not interpreting.' },
      {
        check: {
          ask: 'A guest hands you a medical form and asks you to translate it. What is the best response?',
          replies: ['Translate it as best you can', 'Say um momento and ask your manager for a qualified interpreter', 'Say não entendi and walk away', 'Guess the hard words'],
          right: 1,
          why: 'A medical form needs a qualified interpreter. You can stay warm, ask for one moment and fetch help. Guessing could put a guest at risk.',
        },
      },
      { say: 'Privacy matters too. A guest’s name and number belong in the hotel’s records only. Never post them or share them without a reason.' },
      {
        lab: {
          title: 'Checking in Ana at the front desk',
          at: 2,
          intro: 'Come over to the ticket window. Today it is your front desk. Ana Souza Lima has just walked up with a suitcase.',
          steps: [
            {
              do: 'Welcome her',
              ask: 'It is 3 p.m. A woman walks up. What do you say?',
              replies: ['Bom dia! Tchau!', 'Boa noite! Bem-vindo!', 'Boa tarde! Bem-vinda!'],
              right: 2,
              why: 'Three in the afternoon is boa tarde, and bem-vinda is for a woman. Bem-vindo is for a man.',
            },
            { do: 'Ask her full name', see: 'She says “Ana Souza Lima.” You type ANA in Nome and SOUZA LIMA in Sobrenome, exactly as given.' },
            {
              do: 'Ask her to spell the surname',
              ask: 'Which question asks her to spell it?',
              replies: ['Como se escreve seu sobrenome?', 'Qual é o seu telefone?', 'De onde você é?'],
              right: 0,
              why: 'Como se escreve? asks how it is written. Qual é o seu telefone? asks for the phone number.',
            },
            { do: 'Take her phone number', see: 'She reads it in pairs. You write it, read it back with “Está certo?” and she answers “Isso!” Exactly.' },
            { do: 'Hand over the key', see: 'You say “Aqui está.” She says “Obrigada!” and you answer “De nada!” You wave her on: “Boa estadia!”' },
          ],
          record: 'Write your own welcome: the greeting for the hour, a welcome, and the three questions you will ask.',
          after: 'That is a whole check-in in a minute. Anything harder, a colleague can handle.',
        },
      },
      { say: 'Last step: the handoff. You tell the next person what happened in short, clear words: who, when and what she needs.' },
      {
        say: 'Write the note in English for your colleague, with the facts she gave you. One line says what you did and did not do.',
        board: {
          title: 'The handoff note',
          lines: [
            'Ana Souza Lima, arrived 3:10 PM',
            'Phone 21 9 1234 5678, read back and confirmed',
            'Speaks Portuguese. I used a few words, no interpreting.',
            'Needs: help in Portuguese with check-in forms',
          ],
        },
      },
      { say: 'Before she leaves, read the name and number back: Está certo? That one question catches nearly every wrong letter and digit. Then smile: Até logo!' },
      {
        listen: {
          text: 'Mais devagar, por favor.',
          ask: 'What did the guest ask?',
          replies: ['Slower, please.', 'Again, please.', 'Thank you very much.', 'Where is the desk?'],
          right: 0,
          why: 'Mais devagar is slower, and por favor is please. Pode repetir would be a request to say it again.',
        },
      },
      { translate: { ask: 'Write in Portuguese: What is your full name?', accept: ['Qual é o seu nome completo?', 'Qual é seu nome completo?'], hint: 'Qual é …' } },
      { translate: { ask: 'Write in Portuguese: I speak a little Portuguese.', accept: ['Eu falo um pouco de português.', 'Falo um pouco de português.'], hint: 'Eu falo …' } },
      { note: { prompt: 'Which of the five honest phrases will you use most, and what is one situation at work or at school where you would say it?', example: 'Mais devagar, por favor, on a phone call.' } },
      { pause: 'Perguntas? Ask me about the front desk, names or the limits of what a beginner should do. Hold V to talk, or type it.' },
    ],
    recap: [
      'A first minute: greet by the hour, bem-vinda or bem-vindo, qual é o seu nome completo?, como se escreve?, qual é o seu telefone?',
      'Type names exactly as given, with ç and ã. Read name and number back with Está certo?',
      'Say your level honestly: Eu falo um pouco de português. Pode repetir? Mais devagar, por favor. Não entendi.',
      'A beginner welcomes; a qualified interpreter handles medical, legal and contract talk. Keep guests’ details private and hand off with a short note.',
    ],
    words: [
      { term: 'bem-vindo / bem-vinda', means: 'welcome (to a man / a woman)', say: 'bayn-VEEN-doo / bayn-VEEN-duh' },
      { term: 'hóspede', means: 'guest (at a hotel)', say: 'AWS-peh-jee' },
      { term: 'recepção', means: 'front desk, reception', say: 'heh-sep-SOWN (nasal)' },
      { term: 'nome completo', means: 'full name', say: 'NOH-mee kohm-PLEH-too' },
      { term: 'um pouco', means: 'a little', say: 'oon POH-koo' },
      { term: 'devagar', means: 'slowly', say: 'jee-vah-GAHR' },
      { term: 'não entendi', means: 'I did not understand', say: 'NOWN en-TEN-jee' },
      { term: 'um momento', means: 'one moment', say: 'oon moh-MEN-too' },
      { term: 'aqui está', means: 'here you are', say: 'ah-KEE es-TAH' },
      { term: 'está certo?', means: 'is that right?', say: 'es-TAH SEHR-too' },
    ],
    homework: {
      deed: 'Make a front-desk card and sign-in sheet with three made-up guests',
      how: '1) On a page or in a document, write a front-desk card: a greeting for each time of day, bem-vindo and bem-vinda, the three questions (nome completo, como se escreve, telefone) and the five honest phrases. 2) In Excel or Google Sheets, make the columns Nome, Sobrenome and Telefone. 3) Invent three guests with made-up names and numbers. Never use a real person’s details. Type them exactly, with accents. 4) Say the whole minute aloud twice for each guest, reading the number back. 5) Keep the card and the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'port101-10',
    title: 'On the phone: taking a message and reading it back',
    minutes: 13,
    goals: [
      'Answer a call with alô, ask who is speaking and say the person is out',
      'Take a name, a number and a message, and confirm them by reading back',
      'Write a message slip a colleague can act on, and know the emergency numbers',
    ],
    steps: [
      {
        say: 'Oi! Today you answer the phone at work. A caller from Brazil asks for a colleague who is out. You take a clear message and hand it on.',
        board: {
          title: 'PORT 101 · Lesson 10: On the phone',
          lines: [
            'Alô? Quem fala? Aqui é …',
            'Ele não está. Pode deixar um recado?',
            'Reading a number back: Está certo?',
            'The message slip, and emergencies',
          ],
        },
      },
      { say: 'On the phone there are no gestures and no lips to read. Slow speech and repetition are not rude. They are the whole skill.' },
      {
        say: 'Brazilians answer a call with alô. You then say who you are with aqui é, and ask who is calling with quem fala?',
        board: {
          title: 'Answering the call',
          lines: [
            'Alô? — Hello? (on the phone)',
            'Alô, aqui é o Sam. — Hello, this is Sam.',
            'Quem fala? — Who is speaking?',
            'Um momento, por favor. — One moment, please.',
          ],
        },
      },
      { phrase: { text: 'Alô? Quem fala?', say: 'ah-LOH? KAYN FAH-luh', means: 'Hello? Who is speaking?' } },
      { phrase: { text: 'Aqui é o Sam.', say: 'ah-KEE EH oo SAN', means: 'This is Sam.' } },
      {
        say: 'When your colleague is out, you say he or she is not here. Está is another form of to be, for where someone is right now. PORT 104 explains it.',
        board: {
          title: 'The person is out',
          lines: [
            'Ele não está. — He is not here.',
            'Ela não está. — She is not here.',
            'Pode deixar um recado? — Can you leave a message?',
            'Qual é o seu telefone? — What is your phone number?',
          ],
        },
      },
      { phrase: { text: 'Ela não está.', say: 'EH-luh NOWN es-TAH (nasal)', means: 'She is not here.' } },
      { phrase: { text: 'Pode deixar um recado?', say: 'POH-jee day-SHAHR oon heh-KAH-doo', means: 'Can you leave a message?' } },
      { speak: { text: 'Qual é o seu telefone?', say: 'KWOW EH oo SEH-oo teh-leh-FOH-nee', means: 'What is your phone number?' } },
      { speak: { text: 'Mais devagar, por favor.', say: 'MYZ jee-vah-GAHR, poor fah-VOHR', means: 'Slower, please.' } },
      { say: 'Take the message in four parts: who called, which number, what they want and when. Write them in that order on a slip or in a notes app.' },
      {
        check: {
          ask: 'A caller reads you a phone number. What is the best next step?',
          replies: ['Hang up and hope you got it', 'Read it back and ask Está certo?', 'Say obrigado and write it later', 'Ask her to email it'],
          right: 1,
          why: 'Always read a number back: Vou repetir, then the digits, then Está certo? Hang up only when she says isso, exactly.',
        },
      },
      {
        say: 'To read a number back, say vou repetir, I will repeat, and then give the digits in groups. If you are wrong, she corrects you at once.',
        board: {
          title: 'Taking and checking a number',
          lines: [
            'DDD first: vinte e um',
            'Then groups: nove, um, dois, três …',
            'Vou repetir: … Está certo?',
            'Isso! (exactly) · Não, é … (no, it is …)',
          ],
        },
      },
      { speak: { text: 'Vou repetir: vinte e um, nove, um, dois.', say: 'voh heh-peh-CHEER: VEEN-chee ee OON, NOH-vee, OON, DOYSS', means: 'I will repeat: 21, 9, 1, 2.' } },
      { say: 'If the line is bad or she speaks fast, say Pode repetir, por favor, or Mais devagar, por favor. Then write what you hear. Never guess a digit.' },
      { say: 'Your tools: a message slip or notes app, your office voicemail (caixa postal in Brazil) and a calm voice. The person is always the main tool.' },
      {
        say: 'The slip is short. Write it in English for your colleague, with the caller’s name, the number and what she wants. Mark the number as confirmed.',
        board: {
          title: 'A message slip',
          lines: [
            'For: Maria · Tue 2:15 PM',
            'From: Carlos Lima, Rio de Janeiro (DDD 21)',
            'Number: 21 9 8765 4321 (read back, confirmed)',
            'Wants a call back. Spoke Portuguese; I took the number.',
          ],
        },
      },
      {
        check: {
          ask: 'A caller asks for your colleague’s personal mobile number. What do you do?',
          replies: ['Give it: the caller needs him', 'Hang up without a word', 'Say you will look it up later', 'Take her number and a message, and pass it on'],
          right: 3,
          why: 'A colleague’s personal number is private. Take her name, number and message, and let your colleague decide whether to call back.',
        },
      },
      { say: 'Know the emergency numbers. Brazil: 190 police, 192 ambulance, 193 fire department. U.S.: 911. A message slip is no emergency tool.' },
      {
        listen: {
          text: 'Ela não está. Pode deixar um recado?',
          ask: 'What did you hear?',
          replies: ['She is not here. Can you leave a message?', 'He is not here. Can you call back?', 'She is here. One moment, please.', 'I am not here. What is your name?'],
          right: 0,
          why: 'Ela não está is she is not here, and pode deixar um recado? asks to leave a message. Ele would be he.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Can you leave a message?', accept: ['Pode deixar um recado?', 'Pode deixar recado?'], hint: 'Pode …' } },
      { translate: { ask: 'Write in Portuguese: Is that right?', accept: ['Está certo?', 'Esta certo?'], hint: 'Está …' } },
      {
        check: {
          ask: 'In Brazil, which number do you call for an ambulance?',
          replies: ['192', '190', '193', '911'],
          right: 0,
          why: 'In Brazil an ambulance is 192, police 190 and fire 193. 911 is the U.S. number.',
        },
      },
      { say: 'Check your work: read the slip aloud as the caller would hear it. If a digit looks odd, ask again before you hang up.' },
      { say: 'A caller who gets a calm alô, a name and a read-back feels looked after, even by someone who speaks little Portuguese.' },
      { note: { prompt: 'Write the four things every phone message slip must hold, in the order you will write them.', example: 'Who, number, what they want, when.' } },
      { pause: 'Perguntas? Ask me about the phone, the slip or the emergency numbers. Hold V to talk, or type it.' },
    ],
    recap: [
      'Answer with alô, give your name with aqui é, ask quem fala? If the person is out: ele não está or ela não está, pode deixar um recado?',
      'Take four parts: who, number, what, when. Read the number back with vou repetir and Está certo?, and wait for isso.',
      'Ask pode repetir or mais devagar when you need it. Never guess a digit.',
      'Keep colleagues’ numbers private, write the slip in short plain words, and know 190, 192 and 193 in Brazil and 911 in the U.S.',
    ],
    words: [
      { term: 'alô', means: 'hello (on the phone)', say: 'ah-LOH' },
      { term: 'quem fala?', means: 'who is speaking?', say: 'KAYN FAH-luh' },
      { term: 'aqui é', means: 'this is (on the phone)', say: 'ah-KEE EH' },
      { term: 'não está', means: 'is not here', say: 'NOWN es-TAH' },
      { term: 'recado', means: 'message (left for someone)', say: 'heh-KAH-doo' },
      { term: 'caixa postal', means: 'voicemail', say: 'KY-shuh pohs-TAHL' },
      { term: 'celular', means: 'mobile phone', say: 'seh-loo-LAHR' },
      { term: 'ligação', means: 'phone call', say: 'lee-gah-SOWN (nasal)' },
      { term: 'repetir', means: 'to repeat', say: 'heh-peh-CHEER' },
      { term: 'certo', means: 'right, correct', say: 'SEHR-too' },
    ],
    homework: {
      deed: 'Take three practice phone messages and read each number back',
      how: '1) Ask a friend or family member to play a caller and read you three made-up names and phone numbers, over the phone or across the room. If no one can help, record yourself reading three made-up numbers and play them back. 2) Answer each with Alô? Quem fala? 3) Write a message slip for each: from, DDD and number, message, time. 4) Read each number back with Vou repetir … Está certo? 5) Fix any digit you got wrong. Keep the three slips.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'port101-11',
    title: 'The stall: prices, payment and the day’s tally',
    minutes: 14,
    goals: [
      'Take an order, say the total and give the right change in Portuguese',
      'Ask and answer about cash, card and Pix',
      'Keep a simple tally in a spreadsheet and check it twice',
    ],
    steps: [
      {
        say: 'Oi! Today you work a weekend stall at a market in a U.S. city with many Brazilian customers: juice, and pão de queijo, the cheese bread.',
        board: {
          title: 'PORT 101 · Lesson 11: The stall',
          lines: [
            'Orders, prices and change',
            'Dinheiro, cartão, Pix',
            'The day’s tally in a spreadsheet',
            'Honest dealing, and permits',
          ],
        },
      },
      { say: 'Prices, change and payment are the heart of selling. You already have the numbers. Now you add the words customers use.' },
      {
        say: 'Here is your menu. Pão de queijo is cheese bread from Minas Gerais. Prices are in reais for practice; a U.S. stall would use dólares, dollars.',
        board: {
          title: 'The menu',
          lines: [
            'suco de manga — R$ 8,00 (oito reais)',
            'suco de maracujá — R$ 9,00 (nove reais)',
            'pão de queijo — R$ 5,00 (cinco reais)',
            'água — R$ 3,50 (três reais e cinquenta)',
          ],
        },
      },
      { say: 'Keep the menu short at first: three items and prices you can say without thinking. A short menu means fewer slips at the till.' },
      { phrase: { text: 'Um suco de manga, por favor.', say: 'OON SOO-koo jee MAN-guh, poor fah-VOHR', means: 'One mango juice, please.' } },
      { phrase: { text: 'São oito reais.', say: 'SOWN OY-too heh-ICE (nasal)', means: 'It is eight reais.' } },
      {
        say: 'At the till, you ask if that is all, say the total and give the change. The customer answers só isso, obrigado, that is all, thanks.',
        board: {
          title: 'At the till',
          lines: [
            'Mais alguma coisa? — Anything else?',
            'Só isso, obrigado. — That’s all, thanks.',
            'Quanto é? — É R$ 13,00. (treze reais)',
            'Aqui está o troco. — Here is your change.',
          ],
        },
      },
      { phrase: { text: 'Mais alguma coisa?', say: 'MYZ ow-GOO-muh KOY-zuh', means: 'Anything else?' } },
      { speak: { text: 'Aqui está o troco.', say: 'ah-KEE es-TAH oo TROH-koo', means: 'Here is your change.' } },
      { speak: { text: 'Dinheiro ou cartão?', say: 'jeen-YAY-roo OH kar-TOWN?', means: 'Cash or card?' } },
      {
        say: 'Customers pay in cash or by card, and many Brazilians ask for Pix. That is Brazil’s instant payment system, run by its central bank.',
        board: {
          title: 'Paying',
          lines: [
            'Dinheiro ou cartão? — Cash or card?',
            'Aceita Pix? — Do you take Pix?',
            'Aceito, sim. · Só dinheiro. — Yes. · Cash only.',
            'Pix = instant payment from phone to phone',
          ],
        },
      },
      { phrase: { text: 'Aceita Pix?', say: 'ah-SAY-tuh PEEKS', means: 'Do you take Pix?' } },
      { speak: { text: 'Só dinheiro, desculpa.', say: 'SAW jeen-YAY-roo, jees-KOOL-puh', means: 'Cash only, sorry.' } },
      { say: 'A stall in the U.S. may not be able to take Pix: that depends on your bank. Know your answer in advance. Cash and card are the safe default.' },
      {
        check: {
          ask: 'A customer asks “Aceita Pix?” and you can only take cash. What do you say?',
          replies: ['Só dinheiro, desculpa.', 'Não, não sou.', 'Sim, sou.', 'De nada.'],
          right: 0,
          why: 'Só dinheiro, desculpa says cash only, sorry. Sim, sou and não sou belong to ser, and de nada is you’re welcome.',
        },
      },
      { say: 'If you take a payment on a phone, check that the money has really arrived before you hand over the goods. A screenshot is not a payment.' },
      {
        check: {
          ask: 'A customer shows “Pix enviado” on his phone screen. What do you check before handing over the juice?',
          replies: ['Nothing: the screen is enough', 'That the money has really arrived in your account', 'That he says obrigado', 'That he is Brazilian'],
          right: 1,
          why: 'A screen can be faked. Check your own account or app for the payment before you hand anything over.',
        },
      },
      {
        lab: {
          title: 'Serving a customer at the juice bar',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has lent you her counter for the afternoon, and a customer is already waiting.',
          steps: [
            { do: 'Greet the customer', see: 'A man steps up. “Boa tarde! Um suco de manga, por favor.” You answer “Boa tarde! São oito reais.”' },
            {
              do: 'Add the bread',
              ask: 'He also wants a pão de queijo at R$ 5. What is the total?',
              replies: ['R$ 13', 'R$ 85', 'R$ 3'],
              right: 0,
              why: 'Oito plus cinco is 13: treze reais. R$ 85 would be oitenta e cinco, and R$ 3 would be just três.',
            },
            {
              do: 'Ask how he pays',
              ask: 'Which question asks cash or card?',
              replies: ['Mais alguma coisa?', 'Dinheiro ou cartão?', 'Quanto é?'],
              right: 1,
              why: 'Dinheiro is cash, cartão is card, and ou is or. Mais alguma coisa? asks if he wants anything else.',
            },
            {
              do: 'Give the change',
              ask: 'He pays with a nota de vinte for R$ 13. What is the troco?',
              replies: ['R$ 17', 'R$ 7', 'R$ 13'],
              right: 1,
              why: '20 minus 13 is 7: sete reais. Check it: 13 + 7 = 20.',
            },
            { do: 'Close warmly', see: 'You say “Aqui está o troco.” He says “Obrigado! Tchau!” and you answer “Tchau, até logo!”' },
          ],
          record: 'Write your stall’s menu: three items, each with its price in reais written out in words.',
          after: 'You sold, made change and stayed honest. That is a day at the stall.',
        },
      },
      {
        solve: {
          title: 'The first order',
          prompt: 'A customer buys `dois` sucos a `oito reais` cada and `um` pão de queijo a `cinco reais`. How many reais is the total? Type the number.',
          answer: 21,
          unit: 'reais',
          accept: ['vinte e um', 'vinte e um reais'],
          hints: ['Dois sucos a oito: 2 × 8.', '16 for the juices, plus 5 for the bread.'],
          solution: 'Two juices at 8 is 16 (dezesseis). Plus the pão de queijo at 5 makes 21: vinte e um reais.',
          after: 'Vinte e um. Say it aloud to the customer: São vinte e um reais.',
        },
      },
      {
        solve: {
          title: 'Change from a fifty',
          prompt: 'The total is `vinte e um` reais. The customer gives you `uma nota de cinquenta`. How many reais is the troco? Type the number.',
          answer: 29,
          unit: 'reais',
          accept: ['vinte e nove', 'vinte e nove reais'],
          hints: ['Cinquenta is 50. The total is 21.', '50 minus 21.'],
          solution: 'Cinquenta is 50 and the total is 21. 50 − 21 = 29, vinte e nove reais. Check: 21 + 29 = 50.',
          after: 'Vinte e nove, and the check works: total plus change gives the bill.',
        },
      },
      {
        say: 'At closing you keep a tally. Open a spreadsheet and put one row for each item. The formula for a row is quantity times price.',
        board: {
          title: 'The day’s tally in a sheet',
          lines: [
            'Columns: item · quantidade · preço · total',
            'Row total: =B2*C2 (quantity × price)',
            'Day’s total: =SUM(D2:D5)',
            'Cash in the box = starting cash + cash sales',
          ],
        },
      },
      { say: 'The standards of the work are plain. Show every price where customers can see it. Give the right change and count it twice. Honesty makes regulars.' },
      { say: 'A legal note: in the U.S., selling food to the public needs permits, and the rules depend on your city and state. Check before you sell.' },
      { say: 'Report to your partner in numbers: seis sucos, nove pães, noventa e três reais. Check sums twice: as you work, and from the receipts.' },
      {
        listen: {
          text: 'Aceita Pix?',
          ask: 'What did the customer ask?',
          replies: ['Do you take Pix?', 'Is it cash or card?', 'How much is it?', 'Is that all?'],
          right: 0,
          why: 'Aceita is do you accept, and Pix is the payment system. Dinheiro ou cartão? would be cash or card.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Anything else?', accept: ['Mais alguma coisa?'], hint: 'Mais …' } },
      { translate: { ask: 'Write in Portuguese: Here is your change.', accept: ['Aqui está o troco.', 'Aqui está o seu troco.'], hint: 'Aqui …' } },
      { note: { prompt: 'Write the two checks you will make on every sale: one for the money you take, one for the change you give.', example: 'The payment has arrived. Price plus change equals the bill.' } },
      { pause: 'Perguntas? Ask me about orders, Pix, change or the tally. Hold V to talk, or type it.' },
    ],
    recap: [
      'Take an order with um or uma and por favor, say São oito reais, ask Mais alguma coisa?, then Dinheiro ou cartão?',
      'Pix is Brazil’s instant payment: Aceita Pix? or Só dinheiro, desculpa. Check the money has arrived before you hand anything over.',
      'Change: price plus troco must equal the bill. In a sheet, a row total is =B2*C2 and the day is =SUM(D2:D5).',
      'Show prices, count change twice, report in numbers, and check your city and state rules before you sell food.',
    ],
    words: [
      { term: 'suco', means: 'juice', say: 'SOO-koo' },
      { term: 'pão de queijo', means: 'cheese bread', say: 'POWN jee KAY-zhoo' },
      { term: 'água', means: 'water', say: 'AH-gwuh' },
      { term: 'dinheiro', means: 'cash, money', say: 'jeen-YAY-roo' },
      { term: 'cartão', means: 'card', say: 'kar-TOWN (nasal)' },
      { term: 'Pix', means: 'Brazil’s instant payment system', say: 'PEEKS' },
      { term: 'aceita', means: 'do you accept (you take)', say: 'ah-SAY-tuh' },
      { term: 'mais alguma coisa', means: 'anything else', say: 'MYZ ow-GOO-muh KOY-zuh' },
      { term: 'só', means: 'only, just', say: 'SAW' },
      { term: 'total', means: 'total', say: 'toh-TOW' },
    ],
    homework: {
      deed: 'Make a price board and a day’s tally sheet for an imaginary stall',
      how: '1) In Google Sheets or Excel, make a menu of five items with prices in reais under R$ 20. Write each price in Portuguese words next to it. 2) On a second tab make the columns item, quantidade, preço and total. Invent a day’s sales and use =B2*C2 and =SUM. 3) Check the sheet with a calculator. 4) Aloud, play five orders as seller and customer: price, total, and troco from a nota de vinte. 5) Keep the file. These are made-up sales, not real money.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'port101-12',
    title: 'In writing: a WhatsApp message and a first email',
    minutes: 14,
    goals: [
      'Write a short, correct first message to a Portuguese speaker',
      'Choose between formal (prezado, atenciosamente) and friendly (olá, um abraço)',
      'Check a message with a translator without letting it write for you',
    ],
    steps: [
      {
        say: 'Oi! Today the work is in writing. Your supervisor asks you to message a Brazilian customer. Brazil runs on WhatsApp, and business runs on email too.',
        board: {
          title: 'PORT 101 · Lesson 12: In writing',
          lines: [
            'A WhatsApp message and a first email',
            'Formal or friendly: prezado or olá',
            'Marks, checks and translators',
            'Read it aloud before you send',
          ],
        },
      },
      { say: 'Written Portuguese for a beginner is short and correct. Short sentences you control are better than long ones from a tool you cannot check.' },
      {
        say: 'WhatsApp is the main way many Brazilians message friends and businesses. It is informal, but a first work message still opens with olá.',
        board: {
          title: 'A WhatsApp message',
          lines: [
            'Olá, bom dia! Tudo bem?',
            'Meu nome é Sam. Sou estudante de português.',
            'Qual é o seu telefone?',
            'Obrigado! Até logo!',
          ],
        },
      },
      { phrase: { text: 'Olá, bom dia! Tudo bem?', say: 'oh-LAH, BOH JEE-uh! TOO-doo BAYN', means: 'Hello, good morning! How are you?' } },
      { phrase: { text: 'Meu nome é Sam.', say: 'MEH-oo NOH-mee EH SAN', means: 'My name is Sam.' } },
      {
        say: 'A first email has more parts. It has a subject line, called the assunto, an opening, a few short sentences, a closing and your name.',
        board: {
          title: 'A first email',
          lines: [
            'Assunto: (the subject line)',
            'Prezado Carlos, / Prezada Ana, (formal start)',
            'Olá, Ana, (friendly start)',
            'Atenciosamente, (formal end) · Um abraço, (friendly end)',
          ],
        },
      },
      { say: 'Notice that the WhatsApp message and the email say nearly the same thing. Only the opening, the closing and the warmth change.' },
      { say: 'Prezado is for a man and prezada for a woman. It means dear, and it is the standard opening of a formal email in Brazil. Olá is warmer.' },
      { phrase: { text: 'Prezada Ana, boa tarde.', say: 'preh-ZAH-duh AH-nuh, BOH-uh TAR-jee', means: 'Dear Ana, good afternoon.' } },
      { phrase: { text: 'Atenciosamente,', say: 'ah-ten-see-oh-zah-MEN-chee', means: 'Sincerely, best regards (formal)' } },
      { speak: { text: 'Prezado Carlos,', say: 'preh-ZAH-doo KAR-loos', means: 'Dear Carlos (formal)' } },
      { speak: { text: 'Atenciosamente,', say: 'ah-ten-see-oh-zah-MEN-chee', means: 'Sincerely, best regards (formal)' } },
      { speak: { text: 'Um abraço!', say: 'oon ah-BRAH-soo', means: 'A hug! (friendly closing)' } },
      {
        check: {
          ask: 'You write a first email to a manager named Marta Souza. Which opening fits?',
          replies: ['Oi, Marta!', 'Prezado Marta,', 'Prezada Marta,', 'Tchau, Marta!'],
          right: 2,
          why: 'Prezada, with an a, is the formal opening for a woman. Prezado is for a man, oi is too casual for a first formal email, and tchau is goodbye.',
        },
      },
      { say: 'Match the closing to the opening. Prezado ends with atenciosamente. Olá ends with um abraço, or obrigado. Sign with your name under it.' },
      {
        check: {
          ask: 'Which closing matches a formal opening?',
          replies: ['Beijos,', 'Tchau!', 'Oi!', 'Atenciosamente,'],
          right: 3,
          why: 'Atenciosamente is the formal closing. Beijos, kisses, and tchau are for friends and family.',
        },
      },
      { say: 'Spelling is manners. Write the marks: não, você, é, ç, ã. Without them a word can change. Add Portuguese (Brazil) to your phone’s keyboards.' },
      { say: 'Your tools: email, WhatsApp, a Portuguese spell checker, and a translator such as Google Translate or DeepL. Use it to check, never to write.' },
      { say: 'Use a translator as a mirror. Write in Portuguese first, then translate it back to English. If it is not what you meant, fix your Portuguese.' },
      {
        check: {
          ask: 'What is the right way to use a translator at work?',
          replies: ['Paste a customer’s private data into it', 'Write in Portuguese, then translate it back to check it', 'Let it write the whole email and send it unread', 'Use it for a legal contract'],
          right: 1,
          why: 'Write first and use the translator to check. Never paste private data into it, and for contracts or legal papers hire a professional translator.',
        },
      },
      { say: 'Keep it short. Four or five sentences are enough for a first message. A long message to a stranger is harder to answer.' },
      {
        say: 'Last, a checklist before you press send. It takes under a minute and it is how professionals avoid sending a mistake.',
        board: {
          title: 'Before you send',
          lines: [
            'Right person, right greeting (prezado/a or olá)',
            'Verb and ending match the person (sou, é · o, a)',
            'Marks and numbers: ã, ç, é · the phone digits',
            'Read it aloud once. Then send.',
          ],
        },
      },
      {
        code: {
          title: 'A first message to a customer',
          kind: 'write',
          prompt: 'Write a short first message to a Brazilian customer named Ana. Greet her, give your name, say with sou what you are, ask for her phone number, thank her and sign off. All in Portuguese.',
          starter: 'Hello Ana, my name is Sam. Can I have your phone number? Thanks.',
          tests: [
            { name: 'Greets her in Portuguese', uses: '(Olá|Oi\\b|Bom dia|Boa tarde|Boa noite)', flags: 'i' },
            { name: 'Gives your name (meu nome é, eu me chamo)', uses: '(Meu nome é|Eu me chamo)', flags: 'i' },
            { name: 'Says what you are with sou', uses: '\\bSou\\b', flags: 'i' },
            { name: 'Asks for her phone number', uses: '(telefone|número)', flags: 'i' },
            { name: 'Has a question mark', uses: '\\?' },
            { name: 'Thanks her (obrigado or obrigada)', uses: 'Obrigad[oa]', flags: 'i' },
            { name: 'Signs off (até logo, um abraço, atenciosamente)', uses: '(Atenciosamente|Um abraço|Até logo|Tchau)', flags: 'i' },
            { name: 'No English left in it', lacks: '\\b(hello|thanks|thank you|please|phone number|my name)\\b', flags: 'i' },
            { name: 'Between 20 and 60 words', words: [20, 60] },
          ],
          hints: ['Begin with Olá, Ana! and a greeting for the hour.', 'Use Meu nome é … and Sou … for who you are, then ask Qual é o seu telefone?'],
          solution: 'Olá, Ana! Bom dia, tudo bem?\n\nMeu nome é Sam. Sou americano e sou estudante de português.\n\nQual é o seu telefone?\n\nObrigado! Até logo!\nSam',
          review: 'The professor looks for a greeting, the name, sou with a nationality or job that matches the writer, a question with a question mark, thanks and a sign-off, all in Portuguese with the marks written.',
          after: 'That is a real first message. A customer would answer it, and that is the point.',
        },
      },
      {
        listen: {
          text: 'Prezada Ana, boa tarde.',
          ask: 'Which kind of message begins this way?',
          replies: ['A formal email to a woman', 'A friendly note to a man', 'A voicemail to a friend', 'A text to a child'],
          right: 0,
          why: 'Prezada is dear, feminine, and it opens a formal message. A friendly note to a man would start with olá or oi.',
        },
      },
      { translate: { ask: 'Write in Portuguese (formal): Dear Carlos,', accept: ['Prezado Carlos,', 'Prezado Carlos'], hint: 'Prez…' } },
      { translate: { ask: 'Write in Portuguese: What is your phone number?', accept: ['Qual é o seu telefone?', 'Qual é seu telefone?', 'Qual é o seu número de telefone?'], hint: 'Qual é …' } },
      { note: { prompt: 'Write your own pre-send checklist in four lines, the four things you will check before you send a Portuguese message.', example: 'Greeting, endings, marks, read aloud.' } },
      { pause: 'Perguntas? Ask me about WhatsApp, a formal email, the marks or translators. Hold V to talk, or type it.' },
    ],
    recap: [
      'A first message: olá or a greeting for the hour, your name, who you are with sou, one clear question, thanks and a sign-off.',
      'Formal: prezado or prezada, then atenciosamente. Friendly: olá, then um abraço. Match the closing to the opening.',
      'Write the marks (não, você, ç, ã). Use a translator to check your Portuguese by translating it back, never to write it for you.',
      'Never paste private data into a translator, and use a professional translator for contracts and legal papers. Read the message aloud before you send.',
    ],
    words: [
      { term: 'olá', means: 'hello', say: 'oh-LAH' },
      { term: 'assunto', means: 'subject (of an email)', say: 'ah-SOON-too' },
      { term: 'prezado / prezada', means: 'dear (to a man / to a woman)', say: 'preh-ZAH-doo / preh-ZAH-duh' },
      { term: 'atenciosamente', means: 'sincerely (formal closing)', say: 'ah-ten-see-oh-zah-MEN-chee' },
      { term: 'um abraço', means: 'a hug (friendly closing)', say: 'oon ah-BRAH-soo' },
      { term: 'mensagem', means: 'message', say: 'men-SAH-zhayn (nasal)' },
      { term: 'e-mail', means: 'email', say: 'ee-MAY-oo' },
      { term: 'enviar', means: 'to send', say: 'en-vee-AHR' },
    ],
    homework: {
      deed: 'Write a first email and a WhatsApp message in Portuguese, keep both drafts',
      how: '1) Imagine a Brazilian customer or contact. Do not send anything to a stranger. 2) Write a formal email with an assunto, prezado or prezada, three or four short sentences (your name, sou …, one question), atenciosamente and your name. 3) Write the friendly WhatsApp version with olá and um abraço. 4) Check both against the checklist, then translate them back to English to see if they say what you meant. 5) Read each aloud. Keep both drafts. Send one only to a Portuguese-speaking friend or tutor who agrees.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'port101-13',
    title: 'Project, step 1: plan your one-minute introduction',
    minutes: 12,
    goals: [
      'Choose a real audience and a goal you can test',
      'Outline a one-minute introduction using only what you can say with confidence',
      'Put your plan on one page with dates and safe-sharing rules',
    ],
    steps: [
      {
        say: 'Oi! Unit 4 is your project: one real thing, built over four lessons, that you keep. You will make a one-minute introduction in Portuguese, recorded.',
        board: {
          title: 'PORT 101 · Lesson 13: Plan it',
          lines: [
            'The project: a one-minute introduction, recorded',
            'An audience and a goal you can test',
            'The outline, from what you already know',
            'Dates, tools and safe sharing',
          ],
        },
      },
      { say: 'Why this project? It uses everything from PORT 101: the sounds, greetings, ser and numbers. It is small enough to finish and real enough to show.' },
      {
        say: 'You work on it in four sittings. Each lesson has homework, and the homework is the project itself, done in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: write the script, record a first take',
            'Lesson 15: check it, fix it, ask for feedback',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'A good project has a real audience. Choose one: a Portuguese-speaking friend, a tutor, a language partner, a classmate, or yourself in a year.' },
      {
        say: 'A goal you can test beats a vague one. Not get better at Portuguese, but a Brazilian can understand my name, nationality and age the first time.',
        board: {
          title: 'Audience and goal',
          lines: [
            'Audience: one real person or place to show it',
            'Goal: “They understand my name, where I am from, my age”',
            'Length: about one minute, eight to ten short sentences',
            'Success: sounds, ser and numbers all right',
          ],
        },
      },
      {
        check: {
          ask: 'Which project goal can you test?',
          replies: ['Get better at Portuguese', 'A Brazilian understands my name, nationality and age on the first listen', 'Learn everything in the class', 'Sound perfect'],
          right: 1,
          why: 'You can test the second one: ask a listener. Get better, learn everything and sound perfect cannot be checked and never end.',
        },
      },
      {
        say: 'Now the outline. Five parts, each from a lesson you have had: a greeting, your name, who you are, a number and a goodbye.',
        board: {
          title: 'The outline',
          lines: [
            'Greeting: Oi, boa tarde! Tudo bem?',
            'Name: Meu nome é … / Eu me chamo …',
            'Who: Sou americano. Sou estudante. Sou de …',
            'A number: Tenho … anos.',
            'Goodbye: Muito prazer! Até logo!',
          ],
        },
      },
      { phrase: { text: 'Oi, boa tarde! Tudo bem?', say: 'OY, BOH-uh TAR-jee! TOO-doo BAYN', means: 'Hi, good afternoon! How are you?' } },
      { phrase: { text: 'Eu me chamo Sam.', say: 'EH-oo mee SHAH-moo SAN', means: 'My name is Sam.' } },
      { phrase: { text: 'Sou de Chicago.', say: 'SOH jee shee-KAH-goo', means: 'I am from Chicago.' } },
      { phrase: { text: 'Tenho vinte e dois anos.', say: 'TEN-yoo VEEN-chee ee DOYSS AH-noos', means: 'I am twenty-two years old.' } },
      { say: 'Keep the project small on purpose. One minute is eight to ten short sentences. A small finished project is worth more than a big one you drop.' },
      { say: 'Think about your listener. A Brazilian friend will enjoy hearing their language. A teacher will listen for the sounds from Unit 1.' },
      { say: 'Use only what you can say with confidence. Five chunks you control beat ten you half know. One honest extra: Eu falo um pouco de português.' },
      { speak: { text: 'Eu falo um pouco de português.', say: 'EH-oo FAH-loo oon POH-koo jee pohr-too-GEHSS', means: 'I speak a little Portuguese.' } },
      { speak: { text: 'Sou estudante.', say: 'SOH ees-too-DAN-chee', means: 'I am a student.' } },
      { speak: { text: 'Muito prazer!', say: 'MWEEN-too prah-ZEHR', means: 'Nice to meet you!' } },
      { say: 'Safety first. If you share it online, use a site for adults, give your first name only, and never share your phone, address, school or work.' },
      {
        check: {
          ask: 'You will share your recording with a language partner online. What may you share?',
          replies: ['Your phone number', 'Your home address and school', 'Your first name, on a site that requires adults', 'Everything, to be friendly'],
          right: 2,
          why: 'First name only, on a site made for adults. Phone, address, school and work stay private, however friendly the other person seems.',
        },
      },
      { say: 'Your tools cost nothing: your phone’s voice memo or camera, a notes app for the script, and one folder for all the files.' },
      {
        say: 'Put the plan on one page. It is a message to your future self, so make it clear enough that a friend could read it and know what you will make.',
        board: {
          title: 'Your plan page',
          lines: [
            'Audience: who will hear it',
            'Goal: one sentence you can test',
            'Outline: five lines of what you will say',
            'Dates: when you do lessons 14, 15 and 16',
            'Checks: sounds · ser · numbers · marks',
          ],
        },
      },
      {
        check: {
          ask: 'What turns a plan into something real, and not a wish?',
          replies: ['A long list of goals', 'A promise to try hard', 'A bigger, harder goal', 'Dates for each step in your calendar'],
          right: 3,
          why: 'A date on each step. Pick three evenings this week or next, fifteen to thirty minutes each, and write them in your calendar now.',
        },
      },
      {
        listen: {
          text: 'Meu nome é Sam. Sou americano. Tenho vinte e dois anos.',
          ask: 'What did he say about himself?',
          replies: ['His name, nationality and age', 'His name, job and phone', 'His city, price and name', 'Only his age'],
          right: 0,
          why: 'Meu nome é gives the name, sou americano the nationality and tenho vinte e dois anos the age: 22.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I am American (a man).', accept: ['Sou americano.', 'Eu sou americano.'], hint: 'Sou …' } },
      { translate: { ask: 'Write in Portuguese: I am twenty-two years old.', accept: ['Tenho vinte e dois anos.', 'Eu tenho vinte e dois anos.', 'Tenho 22 anos.', 'Eu tenho 22 anos.'], hint: 'Tenho …' } },
      { note: { prompt: 'Write your project goal in one sentence that a friend could test.', example: 'A Brazilian understands my name, where I am from and my age.' } },
      { pause: 'Perguntas? Ask me about the plan, the audience or what to include. Hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a one-minute introduction in Portuguese, recorded, built in four sittings. Each lesson’s homework is the next step.',
      'Choose a real audience and a goal you can test: a listener understands your name, nationality and age on the first hearing.',
      'Outline five parts from PORT 101: greeting, name, who you are, a number, goodbye. Use only what you can say with confidence.',
      'Share safely: first name only, on a site for adults, never phone, address, school or work. Put dates on every step.',
    ],
    words: [
      { term: 'roteiro', means: 'script, outline', say: 'heh-TAY-roo' },
      { term: 'apresentação', means: 'introduction, presentation', say: 'ah-preh-zen-tah-SOWN' },
      { term: 'meta', means: 'goal', say: 'MEH-tuh' },
      { term: 'plano', means: 'plan', say: 'PLAH-noo' },
      { term: 'gravar', means: 'to record', say: 'grah-VAHR' },
      { term: 'áudio', means: 'audio, sound recording', say: 'OW-jee-oo' },
      { term: 'ouvir', means: 'to listen, to hear', say: 'oh-VEER' },
      { term: 'frase', means: 'sentence, phrase', say: 'FRAH-zee' },
    ],
    homework: {
      deed: 'Write your project plan: audience, goal, five-line outline, three dates',
      how: '1) Open a notes page or document and title it Meu projeto. 2) Write the audience: one real person or place that will hear your recording. 3) Write the goal as one sentence a listener could test. 4) Write the outline: five lines, one each for greeting, name, who you are, a number and goodbye, in Portuguese from this class. 5) Put three dates in your calendar for lessons 14 to 16. Optional: if you want a partner, look at a language-exchange site for adults, and share nothing private. Keep the plan page.',
      link: 'https://www.conversationexchange.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'port101-14',
    title: 'Project, step 2: write the script and record a first take',
    minutes: 13,
    goals: [
      'Write a short script in sentences you can say in one breath',
      'Mark the script for soft sounds, nasal vowels and pauses',
      'Record three takes with a phone and name the files clearly',
    ],
    steps: [
      {
        say: 'Oi! Today you do the work: write the script and record a first take. Short sentences, a slow voice, and the sounds from Lessons 1 to 5.',
        board: {
          title: 'PORT 101 · Lesson 14: Do it',
          lines: [
            'A script of short sentences',
            'Marking it for the mouth',
            'Recording: tips and three takes',
            'Files, names and privacy',
          ],
        },
      },
      { say: 'A script is a list of sentences you can say in one breath. Write it first, read it aloud, then change what your mouth does not like.' },
      {
        say: 'Here is a sample, in two parts. Do not use it word for word. Make it yours: your name, your city, your friend.',
        board: {
          title: 'A sample script, part one',
          lines: [
            'Oi, boa tarde! Tudo bem?',
            'Meu nome é Sam.',
            'Sou americano e sou estudante.',
            'Sou de Chicago. Tenho vinte e dois anos.',
          ],
        },
      },
      {
        say: 'Part two adds a friend, so you use ele é and de again, and ends with the polite words every Brazilian expects.',
        board: {
          title: 'A sample script, part two',
          lines: [
            'Meu amigo Pedro é brasileiro.',
            'Ele é de Recife.',
            'Eu falo um pouco de português.',
            'Muito prazer! Obrigado e até logo!',
          ],
        },
      },
      { phrase: { text: 'Sou americano e sou estudante.', say: 'SOH ah-meh-ree-KAH-noo ee SOH ees-too-DAN-chee', means: 'I am American and I am a student.' } },
      { phrase: { text: 'Meu amigo Pedro é brasileiro.', say: 'MEH-oo ah-MEE-goo PEH-droo EH brah-zee-LAY-roo', means: 'My friend Pedro is Brazilian.' } },
      { phrase: { text: 'Ele é de Recife.', say: 'EH-lee EH jee heh-SEE-fee', means: 'He is from Recife.' } },
      { phrase: { text: 'Obrigado e até logo!', say: 'oh-bree-GAH-doo ee ah-TEH LOH-goo', means: 'Thank you and see you soon!' } },
      { say: 'Do not put your real phone number or address in a recording you will share. Your age is your choice. Skip it, or use a number you pick.' },
      {
        check: {
          ask: 'Which line is safe to record and share?',
          replies: ['Your real phone number', 'Your home address', 'Your school and class times', 'Meu nome é Sam. Sou americano.'],
          right: 3,
          why: 'Your first name and nationality are safe. Phone numbers, addresses and school schedules tell strangers where to find you.',
        },
      },
      {
        say: 'Now mark the script, in pencil or in color. Broadcasters and actors do this for breath and stress, and it saves you takes.',
        board: {
          title: 'Mark your script',
          lines: [
            'Underline the stress of each word you doubt',
            'Write soft sounds: tarde → TAR-jee, dia → JEE-uh',
            'Circle nasal vowels: não, bom, também',
            'Slash / after each sentence: breathe there',
          ],
        },
      },
      {
        lab: {
          title: 'Marking up the script card',
          at: 0,
          intro: 'Come over to the demonstration table. A sample script lies here on a card, and you will mark it up for reading aloud.',
          steps: [
            { do: 'Read the first line slowly', see: 'You say “Oi, boa tarde! Tudo bem?” slowly. The d of tarde turns into j before the final e: TAR-jee.' },
            {
              do: 'Mark the soft sound',
              ask: 'How do you mark the d in “boa tarde”?',
              replies: ['It sounds like j: TAR-jee', 'It stays hard: TAR-day', 'It is silent'],
              right: 0,
              why: 'Before a final e, which sounds like ee, d sounds like j: TAR-jee. The t in tarde is before an a, so it stays hard.',
            },
            {
              do: 'Mark the nasal vowel',
              ask: 'Which word of “Não, obrigado” has the til that sends the sound through your nose?',
              replies: ['Não', 'obrigado', 'Neither word'],
              right: 0,
              why: 'Não has the tilde: NOWN, through the nose. Obrigado has plain vowels.',
            },
            { do: 'Add the pauses', see: 'You put a slash after every sentence: Oi, boa tarde! / Tudo bem? / Meu nome é Sam. / You breathe at each slash.' },
            { do: 'Read it through once', see: 'You read the card at half speed. It takes about twenty-five seconds. With part two and a few lines of your own, you reach the minute.' },
          ],
          record: 'Write which line of your own script is the hardest to say, and why.',
          after: 'That is how a script gets ready for the microphone. Marking it saves you takes.',
        },
      },
      {
        say: 'Recording is easy. Find a quiet room and hold your phone about a hand’s length away. Use the voice memo, or the camera if you want a video.',
        board: {
          title: 'Recording tips',
          lines: [
            'Quiet room, phone a hand’s length from your mouth',
            'Speak slowly: breathe at every slash',
            'Three takes. Keep the best. Do not restart for one slip.',
            'File name: apresentacao-sam-take1 (no accents, no spaces)',
          ],
        },
      },
      { say: 'Count the words. At a slow, clear pace, forty to sixty words fill about a minute. Time one read-through before you record.' },
      { say: 'Read the script aloud once without recording. Your mouth finds the tricky parts, such as a soft d or a nasal, before the microphone does.' },
      { say: 'Put the script where you can see it, but look up now and then. Reading with your head down muffles your voice. A phone propped on books works well.' },
      { say: 'Slow is good. A learner who speaks slowly and clearly is easier to understand than one who rushes. Treat each pause as a breath.' },
      {
        check: {
          ask: 'You slip on one word in the middle of a take. What should you do?',
          replies: ['Stop and delete everything', 'Keep going to the end, then listen and fix it in a later take', 'Say the rest in English', 'Quit for the day'],
          right: 1,
          why: 'Real conversations do not stop for one slip. Finish the take, listen to it, and fix that word in the next one.',
        },
      },
      { say: 'Do three takes. The second is usually better than the first, and the third shows what is still hard. You choose among them in the next lesson.' },
      { speak: { text: 'Meu amigo Pedro é brasileiro.', say: 'MEH-oo ah-MEE-goo PEH-droo EH brah-zee-LAY-roo', means: 'My friend Pedro is Brazilian.' } },
      { speak: { text: 'Ele é de Recife.', say: 'EH-lee EH jee heh-SEE-fee', means: 'He is from Recife.' } },
      { speak: { text: 'Obrigado e até logo!', say: 'oh-bree-GAH-doo ee ah-TEH LOH-goo', means: 'Thank you and see you soon!' } },
      {
        check: {
          ask: 'Which file name is best for your recording?',
          replies: ['x', 'final!!!', 'apresentacao-sam-take1', 'my new recording'],
          right: 2,
          why: 'No spaces, no accents and no symbols keep a name safe on every computer and phone. It says what it is and which take it is.',
        },
      },
      {
        listen: {
          text: 'Tenho vinte e dois anos.',
          ask: 'How old is the speaker?',
          replies: ['12', '32', '20', '22'],
          right: 3,
          why: 'Vinte is 20 and e dois adds 2: 22. Doze would be 12 and trinta e dois would be 32.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I am from Chicago.', accept: ['Sou de Chicago.', 'Eu sou de Chicago.'], hint: 'Sou …' } },
      { translate: { ask: 'Write in Portuguese: Nice to meet you!', accept: ['Muito prazer!', 'Prazer!'], hint: 'Muito …' } },
      { note: { prompt: 'Write your script’s eight to ten sentences here as a first draft, in Portuguese, using only chunks from this class.', example: 'Oi, boa tarde! Tudo bem? Meu nome é …' } },
      { pause: 'Perguntas? Ask me about the script, the marks or the recording. Hold V to talk, or type it.' },
    ],
    recap: [
      'A script is a list of sentences you can say in one breath. Make the sample yours: your name, your city, your friend.',
      'Mark it: underline stress, write soft sounds (tarde TAR-jee), circle nasals (não), slash the pauses. Never record private details.',
      'Record in a quiet room, phone a hand away, slowly, three takes. Keep going after a slip and fix it in the next take.',
      'Name files plainly: apresentacao-sam-take1, with no spaces or accents. Keep script and takes in one folder.',
    ],
    words: [
      { term: 'ensaiar', means: 'to rehearse', say: 'en-sy-AHR' },
      { term: 'pausa', means: 'pause', say: 'POW-zuh' },
      { term: 'palavra', means: 'word', say: 'pah-LAH-vruh' },
      { term: 'de novo', means: 'again', say: 'jee NOH-voo' },
      { term: 'mais uma vez', means: 'once more', say: 'MYZ OO-muh VEHZ' },
      { term: 'melhor', means: 'better, best', say: 'meh-LYOHR' },
      { term: 'gravação', means: 'recording', say: 'grah-vah-SOWN (nasal)' },
      { term: 'respirar', means: 'to breathe', say: 'heh-spee-RAHR' },
    ],
    homework: {
      deed: 'Write your script, mark it, and record three takes',
      how: '1) From your plan, write the script: eight to ten short sentences, about forty to sixty words, only Portuguese from this class. Leave out your phone and address. 2) Read it aloud and change any sentence your mouth stumbles on. 3) Mark it: stress, soft d and t, nasal vowels, a slash for each breath. 4) In a quiet room, record three takes on your phone, a hand’s length from your mouth, slowly. 5) Save script and takes in one folder with plain names such as apresentacao-nome-take1.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'port101-15',
    title: 'Project, step 3: check it, fix it, ask for feedback',
    minutes: 13,
    goals: [
      'Review a recording with a checklist instead of a feeling',
      'Pick the biggest problems and fix them one at a time',
      'Ask a real person for specific feedback and take it well',
    ],
    steps: [
      {
        say: 'Oi! Today you check your work like a professional: listen, find three problems, fix one at a time, record again and ask a real person.',
        board: {
          title: 'PORT 101 · Lesson 15: Check and improve',
          lines: [
            'A listening checklist',
            'Compare with a native voice',
            'Fix one thing at a time',
            'Ask a real person, and take feedback well',
          ],
        },
      },
      { say: 'Nobody hears their own recording as a stranger would. That is why you listen with a checklist and not just with your feelings.' },
      {
        say: 'Here is the checklist. Every item comes from Unit 1 or Unit 2, so you already know what right sounds like.',
        board: {
          title: 'The listening checklist',
          lines: [
            'Sounds: final o = oo, final e = ee, soft d and t',
            'Nasals: não, bom, também. The nose, no hard n.',
            'Ser: sou, é, são match the person; o or a endings',
            'Numbers: your age said right, no 14 and 40 mix-up',
            'Script marks: ã, ç, é written, not skipped',
          ],
        },
      },
      { say: 'Listen once with your eyes closed, as your audience will. Then again with the script. The first listen shows how it feels, the second what is wrong.' },
      { say: 'Play your best take with the script in front of you. Put a tick, a question mark or a cross beside each line. Do not fix anything yet. Just listen.' },
      {
        say: 'Compare with a native voice. Forvo is a site of words recorded by native speakers. Choose a speaker from Brazil, play the word, then play yours.',
        board: {
          title: 'Compare with a native voice',
          lines: [
            'Pick three hard words from your script',
            'Forvo: choose a speaker from Brazil',
            'Play theirs, then yours: same vowels? stress? nose?',
            'Note the gap. It is a clue, not a score.',
          ],
        },
      },
      { say: 'Try your phone’s dictation too. Set it to Portuguese (Brazil) and read a sentence. If it writes your words, a listener likely gets them. Only a clue.' },
      {
        check: {
          ask: 'You listen to your take and find twenty small problems. What is the best next step?',
          replies: ['Fix all twenty before you record again', 'Pick the three that matter most and fix those first', 'Give up on the project', 'Record again and hope'],
          right: 1,
          why: 'Three at a time. Fixing twenty things at once fixes none of them, and the biggest problems are the ones that change meaning.',
        },
      },
      {
        say: 'Fix the biggest problem first. A wrong form of ser or a wrong number can mislead a listener. A slightly English r is nothing.',
        board: {
          title: 'Fix one thing at a time',
          lines: [
            'Choose the three biggest problems, not thirty',
            'Word first: say it ten times, slowly',
            'Then the sentence, then the whole take',
            'Record again. Compare with take one.',
          ],
        },
      },
      {
        check: {
          ask: 'Which problem do you fix first?',
          replies: ['A slightly English r', 'A pause in the wrong place', 'A wrong form of ser, such as Ele sou', 'A missing accent on one word'],
          right: 2,
          why: 'Ele sou says I where you mean he, and it can mislead a listener. An English r, a pause and one accent are small beside it.',
        },
      },
      {
        lab: {
          title: 'Listening back with Jussara',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has a sample recording by another learner, and she helps you find what to fix.',
          steps: [
            { do: 'Play the sample', see: 'The learner says “Meu nome é Sam. Tenho treze anos.” Jussara listens twice and puts tick marks on a card.' },
            {
              do: 'Find the sound problem',
              ask: 'He says “TAR-deh” for tarde. What do you tell him?',
              replies: ['Nothing, it is right', 'Make the t softer', 'D before the final e sounds like j: TAR-jee', 'Say it in English'],
              right: 2,
              why: 'The final e sounds like ee, so the d before it becomes j: TAR-jee. The t stays hard.',
            },
            {
              do: 'Find the number problem',
              ask: 'He says “treze” but he is thirty. Which word should he say?',
              replies: ['trinta', 'quarenta', 'vinte'],
              right: 0,
              why: 'Thirty is trinta. Treze is 13, and the -nta ending is the clue that it is a ten.',
            },
            {
              do: 'Choose what to fix first',
              ask: 'Which problem does he fix first?',
              replies: ['The wrong number', 'An English r', 'A pause that is too long'],
              right: 0,
              why: 'A wrong number changes what the listener understands. Sounds that are slightly off do not.',
            },
            { do: 'Plan the next take', see: 'You write “Take 3: fix tarde and the age. Each word ten times, slowly.” Jussara nods: “Muito bem!”' },
          ],
          record: 'Write the three problems of your own best take, in order of importance.',
          after: 'One problem at a time, biggest first. That is how everyone improves.',
        },
      },
      {
        say: 'Ask a real person. A specific question gets a useful answer: which word was hard to understand? Ask for one thing to fix, not a full review.',
        board: {
          title: 'Ask a real person',
          lines: [
            'Ask a specific question: “Which word was hard?”',
            'Ask for one thing to fix, not a full review',
            'Say obrigado, whatever the answer',
            'Do not argue: write feedback down',
          ],
        },
      },
      { say: 'Take feedback like a professional. Write it down, thank the person, and decide later what to change. A kind answer is a gift even when it stings.' },
      {
        check: {
          ask: 'A friend gives you feedback that stings. What do you do?',
          replies: ['Argue until they agree', 'Ignore it', 'Delete the recording', 'Write it down, thank them and decide later what to change'],
          right: 3,
          why: 'Feedback is data. Write it down and thank them, then decide with a cool head. Arguing teaches them not to tell you the next time.',
        },
      },
      { say: 'Keep a short log: take one, take two, take three, and one line each on what changed. A log shows progress, and you will use it in the next lesson.' },
      { say: 'No partner? A tutor, a teacher or a classmate will do. Or record again in a week and compare. Your own progress is feedback too.' },
      { phrase: { text: 'Mais uma vez, por favor.', say: 'MYZ OO-muh VEHZ, poor fah-VOHR', means: 'Once more, please.' } },
      { phrase: { text: 'Está certo?', say: 'es-TAH SEHR-too', means: 'Is that right?' } },
      { phrase: { text: 'Muito bem!', say: 'MWEEN-too BAYN', means: 'Very good!' } },
      { phrase: { text: 'Mais devagar, por favor.', say: 'MYZ jee-vah-GAHR, poor fah-VOHR', means: 'Slower, please.' } },
      { speak: { text: 'Mais uma vez.', say: 'MYZ OO-muh VEHZ', means: 'Once more.' } },
      { speak: { text: 'Está certo?', say: 'es-TAH SEHR-too', means: 'Is that right?' } },
      { speak: { text: 'Muito bem!', say: 'MWEEN-too BAYN', means: 'Very good!' } },
      {
        listen: {
          text: 'Mais uma vez, por favor.',
          ask: 'What did the teacher ask?',
          replies: ['Once more, please.', 'Slower, please.', 'What is your name?', 'Is that right?'],
          right: 0,
          why: 'Mais uma vez is once more. Mais devagar would be slower, and está certo? asks if it is right.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Once more, please.', accept: ['Mais uma vez, por favor.', 'Mais uma vez por favor.'], hint: 'Mais …' } },
      { translate: { ask: 'Write in Portuguese: Very good!', accept: ['Muito bem!'], hint: 'Muito …' } },
      { note: { prompt: 'Write your three biggest problems from your best take, and the one you will fix first.', example: 'Fix first: the age. Then tarde. Then the nasal in não.' } },
      { pause: 'Perguntas? Ask me about the checklist, fixing a problem or getting feedback. Hold V to talk, or type it.' },
    ],
    recap: [
      'Review with a checklist: sounds (final o and e, soft d and t), nasals, ser forms and endings, numbers, marks in the script.',
      'Compare with a native voice on Forvo, and use dictation as a clue. Pick the three biggest problems and fix one at a time, biggest first.',
      'Wrong forms and wrong numbers matter more than an accent. Record again and compare with take one.',
      'Ask a real person a specific question, write feedback down, thank them and decide later. Keep a short log of what changed.',
    ],
    words: [
      { term: 'corrigir', means: 'to correct, to fix', say: 'koh-hee-ZHEER' },
      { term: 'erro', means: 'mistake', say: 'EH-hoo' },
      { term: 'errado', means: 'wrong', say: 'eh-HAH-doo' },
      { term: 'melhorar', means: 'to improve', say: 'meh-lyoh-RAHR' },
      { term: 'comparar', means: 'to compare', say: 'kohm-pah-RAHR' },
      { term: 'ajuda', means: 'help', say: 'ah-ZHOO-duh' },
      { term: 'difícil', means: 'hard, difficult', say: 'jee-FEE-seew' },
      { term: 'fácil', means: 'easy', say: 'FAH-seew' },
      { term: 'muito bem', means: 'very good, very well', say: 'MWEEN-too BAYN' },
    ],
    homework: {
      deed: 'Review your best take, fix three problems, record again, ask one person',
      how: '1) Play your best take with the script and mark each line with a tick, a question mark or a cross, using the checklist. 2) Pick the three biggest problems. Look up the hard words on Forvo, choose a Brazilian speaker and compare. 3) Fix the first, then the second, then the third: each word ten times, slowly. 4) Record take four and compare it with take one. 5) Ask one real person, a friend, tutor or classmate, which word was hardest to understand. Write down the answer and thank them. Keep a short log.',
      link: 'https://forvo.com/languages/pt/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'port101-16',
    title: 'Project, step 4: finish it, show it and name it honestly',
    minutes: 13,
    goals: [
      'Finish the project and keep it in a folder you can show',
      'Describe your Portuguese honestly on a résumé and in an interview',
      'Name what to learn next',
    ],
    steps: [
      {
        say: 'Oi! The last lesson of PORT 101. Today you finish the project, show it, and learn to name it honestly on a résumé and in an interview.',
        board: {
          title: 'PORT 101 · Lesson 16: Finish and show',
          lines: [
            'Pick the best take and finish',
            'A portfolio: where to keep it',
            'The résumé line, honestly',
            'The interview answer, and what next',
          ],
        },
      },
      { say: 'Finishing is a skill. Pick your best take, save it with a clear name, and stop. A finished project beats a perfect one that never leaves your phone.' },
      {
        say: 'Finish line: the best take, the script beside it, and a one-page card of the phrases and numbers you actually use. That card is your first toolkit.',
        board: {
          title: 'The finish line',
          lines: [
            'Final take: the best of your takes',
            'Script saved beside it, same folder',
            'File name: apresentacao-nome-final',
            'A one-page card: greetings, ser, your numbers',
          ],
        },
      },
      { say: 'Show it to at least one person. Send the recording to your audience, or play it for a friend or teacher. A project nobody sees is only practice.' },
      {
        say: 'A portfolio is just a place where someone can see what you did. A folder with the recording, the script and one line of description is a real one.',
        board: {
          title: 'Where to keep it',
          lines: [
            'A folder on your computer or a cloud drive',
            'Share one file by link, only with people you pick',
            'Never post phone, address, school or work',
            'Keep script, takes, log and card together',
          ],
        },
      },
      {
        check: {
          ask: 'Where do you keep and share your finished project?',
          replies: ['On a public page, with your address', 'In a folder with script, takes, log and card, shared by link only with chosen people', 'Nowhere: delete it', 'On a post with your phone number'],
          right: 1,
          why: 'A tidy folder is a portfolio, and you control who gets the link. A public post with private details gives strangers more than you meant.',
        },
      },
      {
        say: 'Now the résumé. Put one line in a Languages or Skills section, with an honest level. Many schools and employers use the CEFR scale, A1 to C2.',
        board: {
          title: 'On a résumé',
          lines: [
            'One line in Skills or Languages',
            'Portuguese (Brazilian): beginner, about A1',
            'CEFR: A1, A2, B1, B2, C1, C2',
            'Add proof: “recorded a one-minute introduction”',
          ],
        },
      },
      { say: 'Do not write fluent or conversational unless it is true. Employers test it. Beginner, with something to show, is honest and still a plus.' },
      {
        check: {
          ask: 'How should you list your Portuguese on a résumé after this class?',
          replies: ['Fluent', 'Conversational', 'Beginner, about A1', 'Native-level'],
          right: 2,
          why: 'Beginner is honest: you can greet, introduce yourself and handle numbers and prices. Fluent, conversational and native-level would not survive one question.',
        },
      },
      {
        say: 'In an interview, keep it to twenty seconds: one sentence of what you are doing, one proof, one use, and one line in Portuguese.',
        board: {
          title: 'In an interview',
          lines: [
            'One sentence: “I am learning Brazilian Portuguese.”',
            'One proof: “I recorded and improved an introduction.”',
            'One use: “I can greet, take a name and a number.”',
            'One line aloud: Muito prazer!',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your Portuguese. Which answer is best?',
          replies: ['I am a beginner: I recorded and improved a one-minute introduction.', 'I speak Portuguese fluently.', 'I know a little, but I would rather not say.', 'Ask me anything in Portuguese.'],
          right: 0,
          why: 'It is true, specific and shows effort. Claiming fluency invites a test you will fail, and hiding your level wastes a good story.',
        },
      },
      { say: 'If a job needs Portuguese, say you are a beginner and eager to learn, and that you can do the first minute. Do not claim more than you have.' },
      { say: 'What next? PORT 102: family, food, the time, everyday verbs. Then ten minutes a day: Brazilian music or radio, a language partner.' },
      { say: 'Later, for a certificate, the Brazilian government’s exam for foreigners is Celpe-Bras. It starts at an intermediate level, a long way ahead.' },
      { phrase: { text: 'Estou aprendendo português.', say: 'es-TOH ah-pren-DEN-doo pohr-too-GEHSS', means: 'I am learning Portuguese.' } },
      { phrase: { text: 'Parabéns!', say: 'pah-rah-BAYNSS', means: 'Congratulations!' } },
      { phrase: { text: 'Meu nome é Sam. Muito prazer!', say: 'MEH-oo NOH-mee EH SAN. MWEEN-too prah-ZEHR', means: 'My name is Sam. Nice to meet you!' } },
      { phrase: { text: 'Até logo!', say: 'ah-TEH LOH-goo', means: 'See you soon!' } },
      { say: 'Estou is a form of the verb estar, another to be. PORT 104 explains it. For now, take estou aprendendo as one chunk: I am learning.' },
      { speak: { text: 'Estou aprendendo português.', say: 'es-TOH ah-pren-DEN-doo pohr-too-GEHSS', means: 'I am learning Portuguese.' } },
      { speak: { text: 'Meu nome é Sam. Muito prazer!', say: 'MEH-oo NOH-mee EH SAN. MWEEN-too prah-ZEHR', means: 'My name is Sam. Nice to meet you!' } },
      { speak: { text: 'Parabéns!', say: 'pah-rah-BAYNSS', means: 'Congratulations!' } },
      {
        listen: {
          text: 'Estou aprendendo português.',
          ask: 'What did the speaker say?',
          replies: ['I am learning Portuguese.', 'I speak Portuguese fluently.', 'I am from Portugal.', 'I have a Portuguese friend.'],
          right: 0,
          why: 'Estou aprendendo is I am learning, and português is Portuguese. It says nothing about being fluent or from Portugal.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I am learning Portuguese.', accept: ['Estou aprendendo português.', 'Eu estou aprendendo português.'], hint: 'Estou …' } },
      { translate: { ask: 'Write in Portuguese: Congratulations!', accept: ['Parabéns!'], hint: 'Para…' } },
      {
        explain: {
          ask: 'In your own words, how would you describe your Portuguese and your project in a twenty-second interview answer?',
          look: ['beginner', 'recorded', 'introduction'],
          model: 'I am learning Brazilian Portuguese and I am a beginner. I recorded and improved a one-minute introduction, and I can greet people and take a name and a number.',
        },
      },
      { pause: 'Perguntas? Ask me about the résumé line, the interview answer or what to learn next. Hold V to talk, or type it.' },
    ],
    recap: [
      'Finish: pick the best take, save it with the script, a log and a one-page phrase card in one folder, and show it to at least one person.',
      'A portfolio is a place someone can see your work. Share by link only with people you pick, and never post private details.',
      'On a résumé: Portuguese (Brazilian), beginner, about A1, with proof. Never claim fluent or conversational unless it is true.',
      'In an interview: one sentence, one proof, one use, one line aloud. Next: PORT 102, ten minutes a day, and later Celpe-Bras.',
    ],
    words: [
      { term: 'currículo', means: 'résumé, CV', say: 'koo-HEE-koo-loo' },
      { term: 'idioma', means: 'language', say: 'ee-jee-OH-muh' },
      { term: 'nível', means: 'level', say: 'NEE-veew' },
      { term: 'iniciante', means: 'beginner', say: 'ee-nee-see-AN-chee' },
      { term: 'básico', means: 'basic', say: 'BAH-zee-koo' },
      { term: 'portfólio', means: 'portfolio', say: 'pohr-FAW-lyoo' },
      { term: 'próximo', means: 'next', say: 'PRAW-see-moo' },
      { term: 'prática', means: 'practice', say: 'PRAH-chee-kuh' },
      { term: 'aprender', means: 'to learn', say: 'ah-pren-DEHR' },
      { term: 'parabéns', means: 'congratulations', say: 'pah-rah-BAYNSS' },
    ],
    homework: {
      deed: 'Finish your recording, card and résumé line, and share it with one person',
      how: '1) Choose your best take and save it as apresentacao-nome-final, with the script, your log and the old takes in one folder. 2) Make a one-page card of the phrases and numbers you actually use: greetings, your name line, ser forms and your most-used numbers. 3) Write one résumé line, for example Portuguese (Brazilian): beginner, about A1, and a twenty-second interview answer. 4) Share the final recording with one person you choose, by link or in person, and nothing private with it. 5) Write three lines about what you will learn next.',
      link: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages',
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
  {
    ask: 'You say “agá” when you spell a name aloud. Which letter is that?',
    replies: ['A', 'G', 'H', 'J'],
    right: 2,
    why: 'Agá is the letter h. It is silent in words such as hora, so when you spell a name you name it clearly.',
  },
  {
    ask: 'Pedro and Ana are both Brazilian students. Which sentence is correct?',
    replies: ['Eles é brasileiros.', 'Elas são brasileiros.', 'Eles sou brasileiros.', 'Eles são brasileiros.'],
    right: 3,
    why: 'A mixed group is eles, and eles takes são. Brasileiros is the plural masculine, the form used for a mixed group.',
  },
  {
    ask: 'You hear “quarenta e três reais” and you hand over a nota de cinquenta. What is your troco?',
    replies: ['R$ 43', 'R$ 7', 'R$ 3', 'R$ 57'],
    right: 1,
    why: 'Quarenta e três is 43, and 50 minus 43 is 7. Check it: 43 + 7 = 50.',
  },
  {
    ask: 'A guest at your desk hands you a legal contract and asks you to translate it. What is the best response?',
    replies: ['Say um momento and ask for a qualified interpreter', 'Translate it as best you can', 'Guess the hard words', 'Tell her to ask someone else'],
    right: 0,
    why: 'A contract needs a qualified interpreter or translator. You stay warm, ask for a moment and get help. Guessing could cost her dearly.',
  },
  {
    ask: 'A caller from Brazil is reading you a phone number. How do you make sure you have it right?',
    replies: ['Write it and hang up', 'Ask her to send it by post', 'Read it back digit by digit and ask Está certo?', 'Ask her to speak English'],
    right: 2,
    why: 'Reading a number back with Está certo? lets the caller correct you on the spot. It is how clerks and operators avoid wrong digits.',
  },
  {
    ask: 'A customer gives a nota de cinquenta for a R$ 21 order. Which check proves the change is right?',
    replies: ['50 + 21 = 71', 'The change is cinquenta reais', '21 − 50 = 29', '21 + 29 = 50, so the troco is vinte e nove reais'],
    right: 3,
    why: 'Price plus change must equal the bill. 21 + 29 = 50, so the troco is vinte e nove, 29 reais.',
  },
  {
    ask: 'You write a first email to a manager named Marta Souza. Which opening and closing go together?',
    replies: ['Oi, Marta! … Atenciosamente,', 'Prezada Marta, … Atenciosamente,', 'Prezado Marta, … Um abraço,', 'Tchau, Marta! … Prezada,'],
    right: 1,
    why: 'Prezada, for a woman, opens a formal email and atenciosamente closes it. Prezado is for a man, and oi and tchau are for friends.',
  },
  {
    ask: 'Which project goal can you test with a real listener?',
    replies: ['A listener understands my name, nationality and age the first time', 'Get better at Portuguese', 'Learn everything in the class', 'Sound perfect'],
    right: 0,
    why: 'You can ask a listener whether they understood your name, nationality and age. The other goals cannot be checked and never end.',
  },
  {
    ask: 'You listen to your take and find twenty small problems. What is the best next step?',
    replies: ['Fix all twenty before you record again', 'Record again and hope for the best', 'Delete the recording and start a new project', 'Pick the three most important and fix them one at a time'],
    right: 3,
    why: 'Fix the few that matter most, one at a time, and record again. A wrong number or form of ser matters more than a small accent.',
  },
  {
    ask: 'How should you list your Portuguese on a résumé after PORT 101?',
    replies: ['Fluent', 'Conversational', 'Beginner, about A1', 'Native-level'],
    right: 2,
    why: 'Beginner, about A1, is honest: you can greet, introduce yourself and handle numbers and prices. The other labels would not hold up in an interview.',
  },
];
