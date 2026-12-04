// RUSS 302 — Russian Conversation & Culture. Professor Arkady Skvortsov, the Samovar Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The eighth Russian class, after RUSS 301 (reading real Russian). Lesson 1 is ты and вы: who
// gets which, the forms of each (тебя / вас, твой / ваш, читаешь / читаете, читай / читайте),
// the plural verb for one polite person, and how a switch to ты is offered, accepted and
// declined. Lesson 2 is names: the three-part name, the patronymic (-ович / -евич, -овна /
// -евна), the feminine family name (Иванов, Иванова), the pet forms (Аня, Анечка, Анюта,
// Саша, Катя, Дима) and when each is right. Lesson 3 is soft requests: Не могли бы вы …?
// (бы + the past), Будьте добры, Вы не подскажете …?, Извините / Простите, Передайте,
// пожалуйста, and the answers (Конечно, С удовольствием, К сожалению, не могу). Lesson 4 is
// being a guest: the gift and flowers in odd numbers, shoes and slippers, tea and the host’s
// urging (Угощайтесь!), toasts (За встречу!, За здоровье!), saying no to a drink, thanks and
// На здоровье!
// The stations: the demonstration table (0), the samovar table with Lyudmila Petrovna (1), the
// train compartment with Kostya (2). RUSS 101–103’s greetings, “Можно …?” and “Дайте, пожалуйста”
// are assumed; the six cases are RUSS 301’s.
//
// “say” lines are plain letters, the stressed syllable in capitals. Where a learner cannot type
// Cyrillic, translate steps also take romanization.

const PAUSE = 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ302-1',
    title: '“Ты” or “вы”? Two words for “you”, and switching',
    minutes: 13,
    goals: [
      'Choose ты or вы for the person in front of you',
      'Use the right forms of each: тебя / вас, читаешь / читаете, читай / читайте',
      'Offer, accept or politely decline a switch from вы to ты',
    ],
    steps: [
      {
        say: 'Добро пожаловать. Welcome to RUSS 302. You can read Russian. Now we learn to talk to Russians, and it starts with the word “you.”',
        board: {
          title: 'RUSS 302 · Lesson 1: Ты or вы?',
          lines: [
            'Two words for “you”: ты and вы',
            'Who gets which',
            'The forms of each',
            'How to switch from вы to ты',
          ],
        },
      },
      { say: 'English has one “you.” Russian has two, and the choice tells the other person how you see them: close, or respected and at a distance.' },
      {
        say: 'Ты is for one person you are close to. Вы is for more than one person, and also for one person you address politely. Each brings its own verb forms.',
        board: {
          title: 'The two “you”s',
          lines: [
            'ты — one friend, a relative, a child',
            'вы — several people, or one person politely',
            'ты читаешь · у тебя · твой дом · читай!',
            'вы читаете · у вас · ваш дом · читайте!',
            'Capital Вы in a letter to one person is a courtesy',
          ],
        },
      },
      { say: 'Think of it as a dial of distance rather than a rule of grammar. Strangers start far away, and friendship turns the dial toward ты.' },
      { say: 'It is not about age alone. It is about distance. A stranger gets вы, and so do your teacher, your boss, a clerk and a waiter.' },
      {
        say: 'Here is the rule of thumb for an adult learner.',
        board: {
          title: 'Who gets which',
          lines: [
            'вы: strangers, older people, teachers, a boss',
            'вы: shop and café staff, officials',
            'ты: family, close friends, children',
            'ты: classmates, and often young people online',
            'Unsure? Use вы. Too much respect offends no one.',
          ],
        },
      },
      { phrase: { text: 'Как вас зовут?', say: 'kahk vahs zah-VOOT', means: 'What is your name? (polite)' } },
      { phrase: { text: 'Как тебя зовут?', say: 'kahk tee-BYA zah-VOOT', means: 'What is your name? (friendly)' } },
      { speak: { text: 'Как вас зовут?', say: 'kahk vahs zah-VOOT', means: 'What is your name? (polite)' } },
      { say: 'One quirk. Вы takes a plural verb even for one person: «Вы устали?», “Are you tired?” But words like один and одна still show the person’s own gender.' },
      { say: 'So you say «Вы один?» to a man and «Вы одна?» to a woman. A verb with вы is plural and polite, but the person is still one.' },
      { phrase: { text: 'Вы говорите по-русски?', say: 'vih gah-vah-REE-tyeh pah-ROOS-kee', means: 'Do you speak Russian? (polite)' } },
      { phrase: { text: 'Ты говоришь по-русски?', say: 'tih gah-vah-REESH pah-ROOS-kee', means: 'Do you speak Russian? (friendly)' } },
      { speak: { text: 'Вы говорите по-русски?', say: 'vih gah-vah-REE-tyeh pah-ROOS-kee', means: 'Do you speak Russian? (polite)' } },
      {
        check: {
          ask: 'You meet your friend’s grandmother for the first time. Which question is polite?',
          replies: ['Ты читаешь?', 'Вы читаете?', 'Вы читаешь?'],
          right: 1,
          why: 'A stranger and an older person get вы, and вы takes -ете. Вы читаешь mixes the two forms, and ты читаешь is for a friend.',
        },
      },
      { say: 'People do move from вы to ты, with a little ritual. Do not start it yourself on day one. It is offered, usually by the older or senior person.' },
      {
        say: 'Here are the words for the offer, and for a polite no.',
        board: {
          title: 'Switching to ты',
          lines: [
            'Давайте перейдём на «ты»? — shall we switch?',
            'Давай на ты — let’s use ты (between equals)',
            'Давайте! / Конечно! — yes, let’s',
            'Давайте лучше на «вы» — let’s keep вы',
            'After a switch: вы читаете → ты читаешь',
          ],
        },
      },
      { phrase: { text: 'Давайте перейдём на «ты».', say: 'dah-VAI-tyeh pyeh-ryeh-DYOM nah tih', means: 'Let’s switch to “ты.”' } },
      { speak: { text: 'Давайте перейдём на «ты».', say: 'dah-VAI-tyeh pyeh-ryeh-DYOM nah tih', means: 'Let’s switch to “ты.”' } },
      { say: 'Young people, students and people online often use ты at once. In a shop, an office or with an older person, wait. Listen first to which one they use.' },
      { say: 'Tone matters. A stranger’s sudden ты can sound rude. A вы said to a friend can sound cold, or like a joke. Russians use that on purpose.' },
      {
        check: {
          ask: 'You are 20 and a man of 55 on a train says «Давайте на ты». What is going on?',
          replies: ['He is being rude', 'He is offering a friendly switch; you can accept', 'He wants to end the talk'],
          right: 1,
          why: 'Давайте на ты is an offer, and it usually comes from the older person. Saying «Давайте!» or «Конечно!» accepts it. You could also keep вы politely.',
        },
      },
      {
        lab: {
          title: 'Kostya’s offer',
          at: 2,
          intro: 'Come over to the train compartment. Kostya is going to the end of the line, and he is about to change how he talks to you.',
          steps: [
            {
              do: 'Listen to Kostya: «Далеко едете?»',
              ask: 'Is this ты or вы?',
              replies: ['ты — едешь', 'вы — едете', 'Neither'],
              right: 1,
              why: 'Едете is the вы form: -ете. The ты form is едешь, “Далеко едешь?” Kostya begins by being polite to a stranger.',
            },
            { do: 'Wait: he smiles and asks «Давайте перейдём на “ты”?»', see: 'He offers the switch. He is older, so it is for him to offer it. You can say «Давайте!» or «Конечно!» The offer itself is still in the вы form.' },
            {
              do: 'Answer him: «Давайте!»',
              ask: 'What does he say next, now on ты?',
              replies: ['Откуда вы?', 'Откуда ты?', 'Откуда вас?'],
              right: 1,
              why: 'After the switch Kostya uses ты: Откуда ты? (Where are you from?). The вы form would be Откуда вы?',
            },
            { do: 'Pick up your tea and say «Ты тоже едешь до конца?»', see: 'Everything moves with the switch: ты едешь, у тебя, твой, and commands drop the -те: Скажи, not Скажите. You both feel the difference at once.' },
          ],
          record: 'Write two short questions to a friend in ты, then the same two to a teacher in вы.',
          after: 'Now you hear it: the verb, the pronoun and the mood all change together.',
        },
      },
      { translate: { ask: 'Write in Russian: Do you speak Russian? (to a stranger)', accept: ['Вы говорите по-русски', 'Вы говорите по русски', 'vy govorite po-russki', 'vy govorite po russki'], hint: 'Вы + говорите (the вы verb).' } },
      { translate: { ask: 'Write in Russian: What is your name? (to a friend)', accept: ['Как тебя зовут', 'kak tebya zovut'], hint: 'Как + тебя + зовут.' } },
      {
        listen: {
          text: 'Давай на ты!',
          ask: 'What is she offering?',
          replies: ['To end the talk', 'To use the friendly “you”', 'To take a seat'],
          right: 1,
          why: 'Давай на ты means “let’s use ты”: the friendly “you.” It is an offer to move closer, usually said between equals.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide between ты and вы, and who makes the switch?',
          look: ['вы', 'ты', 'stranger', 'older', 'friend'],
          model: 'I use вы for strangers, older people, teachers and anyone I want to treat with respect, and ты for family, close friends and children. When unsure I use вы. The move to ты is offered, usually by the older or senior person, and the other agrees.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ты is for one person you are close to; вы is for several people or one person politely.',
      'The forms move together: ты читаешь, у тебя, твой, читай; вы читаете, у вас, ваш, читайте.',
      'When unsure, use вы. A stranger, an older person or a clerk gets вы.',
      'The switch to ты is offered, usually by the older person: Давайте перейдём на «ты». You can accept or keep вы.',
    ],
    words: [
      { term: 'ты', means: 'you (one close person)', say: 'tih' },
      { term: 'вы', means: 'you (polite, or several people)', say: 'vih' },
      { term: 'тебя', means: 'you (ты form: тебя зовут)', say: 'tee-BYA' },
      { term: 'вас', means: 'you (вы form: вас зовут)', say: 'vahs' },
      { term: 'твой', means: 'your (ты form)', say: 'tvoy' },
      { term: 'ваш', means: 'your (вы form)', say: 'vahsh' },
      { term: 'давайте', means: 'let us; come on (polite)', say: 'dah-VAI-tyeh' },
      { term: 'перейти', means: 'to move over, switch (done)', say: 'pyeh-ryeh-TEE' },
      { term: 'конечно', means: 'of course', say: 'kah-NYESH-nah' },
      { term: 'говорить', means: 'to speak', say: 'gah-vah-REET’' },
      { term: 'устали', means: 'you are tired (past, plural)', say: 'oo-STAH-lee' },
    ],
    homework: {
      deed: 'Choose ты or вы for ten people in your life and write why',
      how: 'List ten people you know (a teacher, a neighbor, a cousin, a barista, a close friend). Decide whether a Russian would say ты or вы to each and write one sentence of why. Then write a short question to one of them in the right form.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ302-2',
    title: 'Names three ways: Анна Сергеевна, Аня, Анечка',
    minutes: 14,
    goals: [
      'Build a patronymic from a father’s name',
      'Address someone by name and patronymic, and know when to use it',
      'Recognize the usual short and affectionate forms of common names',
    ],
    steps: [
      {
        say: 'Hello again. Look at the name card on the table. A Russian name has three parts, and which part you use tells everyone how close you are.',
        board: {
          title: 'RUSS 302 · Lesson 2: Names',
          lines: [
            'имя — the given name: Анна',
            'отчество — the patronymic: Сергеевна',
            'фамилия — the family name: Иванова',
            'Anna Sergeyevna Ivanova',
          ],
        },
      },
      { say: 'The patronymic is a name made from the father’s name. Anna’s father is Sergei, so she is Sergei’s daughter: Сергеевна. Her brother would be Сергеевич.' },
      {
        say: 'You make it by adding an ending to the father’s given name. For a daughter it is -овна or -евна; for a son, -ович or -евич.',
        board: {
          title: 'Making a patronymic',
          lines: [
            'Иван → Иванович · Ивановна',
            'Пётр → Петрович · Петровна',
            'Сергей → Сергеевич · Сергеевна',
            'Андрей → Андреевич · Андреевна',
            'Николай → Николаевич · Николаевна',
          ],
        },
      },
      { say: 'The rule is easy for common names. A hard consonant takes -ович or -овна. A final -й drops off, and the name takes -евич or -евна.' },
      { say: 'Watch Пётр. The stress moves off the ё, so it loses its dots: Петрович. Both spellings come from the same name.' },
      { say: 'Family names also change by gender. Mr. Ivanov is Иванов, but Mrs. Ivanov is Иванова. A sister and brother of the same family have two forms.' },
      { phrase: { text: 'Как ваше имя и отчество?', say: 'kahk VAH-sheh EE-myah ee OHT-chest-vah', means: 'What are your first name and patronymic?' } },
      { speak: { text: 'Как ваше имя и отчество?', say: 'kahk VAH-sheh EE-myah ee OHT-chest-vah', means: 'What are your first name and patronymic?' } },
      { say: 'If you are not sure how to address an older person, you can simply ask: «Как вас по имени-отчеству?» They will tell you, and be glad you asked.' },
      {
        say: 'There is no “Mr.” or “Ms.” in Russian. Name and patronymic together is the polite way to address someone, with вы. You do not use the family name.',
        board: {
          title: 'One woman, three ways',
          lines: [
            'Анна Сергеевна — respect: вы, work, teachers, elders',
            'Аня — everyday: family, friends, ты',
            'Анечка — warm: someone dear, a child',
            'Анюта — warm and a little playful',
            'Don’t skip a step with someone you have just met.',
          ],
        },
      },
      { phrase: { text: 'Анна Сергеевна, здравствуйте!', say: 'AH-nah sir-GYEH-yev-nah, ZDRAHST-vooy-tyeh', means: 'Anna Sergeyevna, hello!' } },
      { speak: { text: 'Анна Сергеевна, здравствуйте!', say: 'AH-nah sir-GYEH-yev-nah, ZDRAHST-vooy-tyeh', means: 'Anna Sergeyevna, hello!' } },
      { say: 'Short forms are everyday names. They are not baby talk. A grown man called Александр is Саша to his friends, and nobody thinks that is strange.' },
      {
        say: 'Learn the usual ones. They are not made by one rule, so you learn them as pairs.',
        board: {
          title: 'Full name → everyday name',
          lines: [
            'Александр → Саша · Мария → Маша · Екатерина → Катя',
            'Владимир → Володя · Дмитрий → Дима · Михаил → Миша',
            'Елена → Лена · Наталья → Наташа · Татьяна → Таня',
            'Николай → Коля · Сергей → Серёжа · Людмила → Люда',
            'Евгений and Евгения → Женя · Александра → Саша',
          ],
        },
      },
      { say: 'To make it warmer, add -очка, -ечка or -енька: Анечка, Машенька, Оленька. Friends also chop a name for a call: «Маш, иди сюда!»' },
      { phrase: { text: 'Меня зовут Александр, но все зовут меня Саша.', say: 'mee-NYA zah-VOOT ah-leek-SAHN-dr, noh vsyeh zah-VOOT mee-NYA SAH-shah', means: 'My name is Alexander, but everyone calls me Sasha.' } },
      { phrase: { text: 'Можно просто Аня.', say: 'MOHZH-nah PROH-stah AH-nyah', means: 'You can just call me Anya.' } },
      { speak: { text: 'Можно просто Аня.', say: 'MOHZH-nah PROH-stah AH-nyah', means: 'You can just call me Anya.' } },
      {
        check: {
          ask: 'A man’s father is Андрей. Which is his patronymic?',
          replies: ['Андреович', 'Андреевич', 'Андрейович'],
          right: 1,
          why: 'A final -й drops off and the name takes -евич: Андрей becomes Андреевич. For a daughter it would be Андреевна.',
        },
      },
      { say: 'Mixing the steps sounds off. A pet name from a stranger can sound fake. A name and patronymic to a close friend sounds like a joke, or a scolding.' },
      {
        check: {
          ask: 'You have just met your teacher, Ольга Ивановна. How do you greet her?',
          replies: ['Оля, привет!', 'Ольга Ивановна, здравствуйте!', 'Олечка, здравствуй!'],
          right: 1,
          why: 'A teacher you have just met gets name, patronymic and вы: Ольга Ивановна, здравствуйте! Оля and Олечка are for friends and family, and привет is casual.',
        },
      },
      {
        lab: {
          title: 'The names at the samovar table',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has her name card out, and she will tell you how to say her name.',
          steps: [
            {
              do: 'Read her name card: Людмила Петровна',
              ask: 'What was her father’s name?',
              replies: ['Pavel (Павел)', 'Pyotr (Пётр)', 'Pyotrovich'],
              right: 1,
              why: 'Петровна comes from Пётр: Пётр, Петрович, Петровна. The ё loses its dots when the stress moves.',
            },
            {
              do: 'Ask about her granddaughter, Маша',
              ask: 'Which full name is Маша a short form of?',
              replies: ['Матрёна', 'Мирра', 'Мария'],
              right: 2,
              why: 'Маша is the everyday form of Мария. A grandmother might call her Машенька when she is being tender.',
            },
            {
              do: 'Meet her neighbor, whose father was Николай',
              ask: 'What is his patronymic?',
              replies: ['Николаевич', 'Николайович', 'Николаович'],
              right: 0,
              why: 'A final -й drops off and the name takes -евич: Николай becomes Николаевич. The daughter’s is Николаевна.',
            },
            {
              do: 'Greet her properly',
              ask: 'Which greeting is right for a woman you have just met?',
              replies: ['Люда, привет!', 'Людмила Петровна, здравствуйте!', 'Людочка, привет!'],
              right: 1,
              why: 'Name, patronymic and вы: Людмила Петровна, здравствуйте! Люда and Людочка are names for her friends and family.',
            },
            { do: 'Read the card on the table: Иванова Анна Сергеевна', see: 'Forms ask for the family name first. Иванова has the -а of a woman. Her brother would be Иванов. Same family, two forms.' },
          ],
          record: 'Write your own name in the Russian style: name, patronymic (from your father’s name), family name.',
          after: 'Three parts and three levels of closeness. Now you can be introduced at any Russian table.',
        },
      },
      { translate: { ask: 'Write in Russian: Anna Sergeyevna, hello!', accept: ['Анна Сергеевна, здравствуйте', 'Здравствуйте, Анна Сергеевна', 'anna sergeyevna zdravstvuyte', 'zdravstvuyte anna sergeyevna', 'anna sergeevna zdravstvuite', 'zdravstvuite anna sergeevna', 'anna sergeevna zdravstvuyte', 'zdravstvuyte anna sergeevna', 'anna sergeyevna zdravstvuite', 'zdravstvuite anna sergeyevna'], hint: 'Name + patronymic + the polite hello.' } },
      { translate: { ask: 'Write in Russian: You can just call me Sasha.', accept: ['Можно просто Саша', 'Зовите меня Саша', 'Зовите меня просто Саша', 'Называйте меня Саша', 'mozhno prosto sasha', 'zovite menya sasha', 'zovite menya prosto sasha'], hint: 'Можно просто …' } },
      {
        listen: {
          text: 'Меня зовут Людмила Петровна.',
          ask: 'What was her father’s name?',
          replies: ['Pavel', 'Pyotr', 'Lyudmil'],
          right: 1,
          why: 'Петровна is the patronymic of a daughter of Пётр. Her given name is Людмила.',
        },
      },
      {
        note: {
          prompt: 'Write your own full Russian name: given name, patronymic made from your father’s name, and family name, plus a pet form of your name.',
          example: 'Michael, son of David: Майкл Дэвидович, and Миша to friends.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A Russian name has three parts: имя, отчество (patronymic) and фамилия.',
      'A patronymic ends in -ович / -евич for a son and -овна / -евна for a daughter: Сергеевна, Петрович.',
      'Name and patronymic with вы is the polite address; a short form (Аня, Саша, Катя) is for friends and family; Анечка is warm.',
      'Skipping a step sounds off: a pet name from a stranger, or a patronymic to a close friend.',
    ],
    words: [
      { term: 'имя', means: 'given name', say: 'EE-myah' },
      { term: 'отчество', means: 'patronymic (father’s-name middle name)', say: 'OHT-chest-vah' },
      { term: 'фамилия', means: 'family name', say: 'fah-MEE-lee-yah' },
      { term: 'Сергеевна', means: 'daughter of Sergei', say: 'sir-GYEH-yev-nah' },
      { term: 'Андреевич', means: 'son of Andrei', say: 'ahn-DRYEH-yeh-veech' },
      { term: 'Саша', means: 'Sasha (Alexander, Alexandra)', say: 'SAH-shah' },
      { term: 'Маша', means: 'Masha (Maria)', say: 'MAH-shah' },
      { term: 'Катя', means: 'Katya (Ekaterina)', say: 'KAH-tyah' },
      { term: 'Дима', means: 'Dima (Dmitri)', say: 'DEE-mah' },
      { term: 'просто', means: 'just, simply', say: 'PROH-stah' },
      { term: 'зовут', means: 'they call (меня зовут: my name is)', say: 'zah-VOOT' },
    ],
    homework: {
      deed: 'Write ten Russian names: full, patronymic and everyday form',
      how: 'Pick ten people you know. For each, write a Russian-style full name with patronymic (made from the father’s name), and the usual everyday form of their first name if there is one. Check unfamiliar names on Wiktionary.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ302-3',
    title: 'Soft requests: Не могли бы вы …?, Будьте добры',
    minutes: 13,
    goals: [
      'Make a polite request with Не могли бы вы …? and Будьте добры',
      'Stop a stranger gracefully with Извините, вы не подскажете …?',
      'Answer a request: Конечно, С удовольствием, К сожалению, не могу',
    ],
    steps: [
      {
        say: 'Здравствуйте. You can ask for tea and for the bill from RUSS 103. Today we ask for a favor, and a favor needs a softer shape.',
        board: {
          title: 'RUSS 302 · Lesson 3: Soft requests',
          lines: [
            'Не могли бы вы + infinitive?',
            'Будьте добры + what you want',
            'Вы не подскажете …?',
            'Answering: Конечно · С удовольствием · К сожалению',
          ],
        },
      },
      { say: 'Politeness in Russian lives in three places: the вы form, the word пожалуйста, and the shape of the request. Today we work on the third.' },
      { say: 'Russian already has a polite command: Передайте, пожалуйста, with the -йте and the please. For small things it is perfectly good, and it is not rude.' },
      { say: 'For a bigger favor, or for a stranger, you soften it with a question. The question is built as a “wouldn’t you be able to …?”' },
      {
        say: 'Here it is: не, then могли, then бы, then вы and the infinitive. Бы is the little word that means “would.” It goes with the past form: могли.',
        board: {
          title: 'Не могли бы вы …?',
          lines: [
            'не могли бы вы + infinitive?',
            'Не могли бы вы закрыть окно?',
            'Could you close the window?',
            'не = wouldn’t · могли бы = you could · вы = polite',
            'Add пожалуйста: it is still polite and warm',
          ],
        },
      },
      { phrase: { text: 'Не могли бы вы мне помочь?', say: 'nyeh mahg-LEE bih vih mnyeh pah-MOHCH’', means: 'Could you help me?' } },
      { speak: { text: 'Не могли бы вы мне помочь?', say: 'nyeh mahg-LEE bih vih mnyeh pah-MOHCH’', means: 'Could you help me?' } },
      {
        say: 'Next, Будьте добры. It is a cousin of пожалуйста: “be so kind.” You put it before what you want, even without a verb.',
        board: {
          title: 'Будьте добры …',
          lines: [
            'Будьте добры, два чая. — Two teas, please.',
            'Будьте добры, стакан воды. — A glass of water, please.',
            'Будьте добры, счёт. — The bill, please.',
            'You will hear it in cafés and shops all day.',
          ],
        },
      },
      { phrase: { text: 'Будьте добры, два чая.', say: 'BOOT’-tyeh dahb-RIH, dvah CHAH-yah', means: 'Two teas, please.' } },
      { speak: { text: 'Будьте добры, два чая.', say: 'BOOT’-tyeh dahb-RIH, dvah CHAH-yah', means: 'Two teas, please.' } },
      {
        say: 'To stop a stranger, use Извините, then a negative question. A question with не is a softer way to ask someone for a small favor.',
        board: {
          title: 'Stopping a stranger',
          lines: [
            'Извините, вы не подскажете, где метро?',
            'Excuse me, could you tell me where the metro is?',
            'Извините / Простите — excuse me, sorry',
            'Передайте, пожалуйста, соль. — Please pass the salt.',
          ],
        },
      },
      { phrase: { text: 'Извините, вы не подскажете, где метро?', say: 'eez-vee-NEE-tyeh, vih nyeh pahd-SKAH-zhih-tyeh, gdyeh myeh-TROH', means: 'Excuse me, could you tell me where the metro is?' } },
      { phrase: { text: 'Передайте, пожалуйста, соль.', say: 'pyeh-ryeh-DAI-tyeh, pah-ZHAH-loo-stah, sohl', means: 'Please pass the salt.' } },
      {
        check: {
          ask: 'You need a stranger to hold your bag for a moment. Which is the softest?',
          replies: ['Держи сумку.', 'Подержите сумку.', 'Не могли бы вы подержать мою сумку?'],
          right: 2,
          why: 'Держи is a blunt ты command, and Подержите is polite. Не могли бы вы подержать …? is a question wrapped in “would,” the softest of the three.',
        },
      },
      { say: 'Practice them. The question shape feels long at first. Say it slowly three times and it becomes a single phrase, as it is for a native speaker.' },
      { say: 'Now the answers. A person you ask can say yes or no, and each has a polite shape. Learn them, because being refused politely is part of a request.' },
      {
        say: 'A refusal is not rude if it has a reason or an apology in front of it.',
        board: {
          title: 'Answering a request',
          lines: [
            'Конечно! — Of course!',
            'С удовольствием! — With pleasure!',
            'К сожалению, не могу. — Unfortunately, I can’t.',
            'Извините, но я занят. — Sorry, but I’m busy. (a man)',
            'Пожалуйста. — Sure, go ahead. / Here you are.',
          ],
        },
      },
      { phrase: { text: 'С удовольствием!', say: 's oo-dah-VOHL’-stvee-yem', means: 'With pleasure!' } },
      { speak: { text: 'К сожалению, не могу.', say: 'k sah-zhah-LYEH-nee-yoo nyeh mah-GOO', means: 'Unfortunately, I can’t.' } },
      { say: 'A short, plain request is normal, and not rude. The soft forms are for a real favor, or for a stranger. Use them when it matters.' },
      { say: 'A last point on tone. The ты form of a request is for friends: Передай соль, Помоги мне. With a stranger, always the вы form.' },
      {
        check: {
          ask: 'Which opening is natural for asking a stranger on the street for directions?',
          replies: ['Эй, метро где?', 'Извините, вы не подскажете, где метро?', 'Скажи, где метро.'],
          right: 1,
          why: 'Извините plus вы не подскажете is the natural, polite way to stop a stranger. Эй and the bare Скажи sound blunt, and the ты command is wrong for a stranger.',
        },
      },
      {
        lab: {
          title: 'Asking on the train',
          at: 2,
          intro: 'Come to the train compartment. Kostya sits by the window, and the conductor is coming. Practice asking for things the soft way.',
          steps: [
            {
              do: 'You want the window opened. Choose your words',
              ask: 'Which is the softest request?',
              replies: ['Откройте окно!', 'Не могли бы вы открыть окно?', 'Окно открой.'],
              right: 1,
              why: 'Откройте окно is polite but is still a command. Не могли бы вы открыть окно? is a question wrapped in “would.” The third is a blunt ты command.',
            },
            { do: 'Kostya answers with a smile: «С удовольствием!»', see: 'He opens the window at once. With pleasure is the warm way to say yes. A cooler yes is simply «Конечно» or «Пожалуйста».' },
            {
              do: 'The conductor comes by. Ask for two teas',
              ask: 'Which one do you say?',
              replies: ['Дайте чай!', 'Будьте добры, два чая.', 'Я хочу чай два.'],
              right: 1,
              why: 'Будьте добры, два чая is the shape she hears every day: be so kind, two teas. Два takes a genitive: чая. Дайте чай is a bare command.',
            },
            {
              do: 'Kostya asks you: «Вы не подскажете, где вагон-ресторан?»',
              ask: 'What is he asking?',
              replies: ['Could you tell me where the dining car is?', 'I don’t know where the dining car is', 'Where is your dining car?'],
              right: 0,
              why: 'Вы не подскажете is the polite way to ask for directions or information: “could you tell me …?” Вагон-ресторан is the dining car.',
            },
          ],
          record: 'Write the polite form for each: «Дай мне воды», «Закрой дверь», «Где метро?»',
          after: 'Soft forms are the difference between a request and a command. You will hear them all day.',
        },
      },
      { translate: { ask: 'Write in Russian: Excuse me, could you tell me where the metro is?', accept: ['Извините, вы не подскажете, где метро', 'Извините, вы не подскажете где метро', 'izvinite vy ne podskazhete gde metro', 'izvinite, vy ne podskazhete, gde metro'], hint: 'Извините, then вы не подскажете …' } },
      { translate: { ask: 'Write in Russian: Two teas, please.', accept: ['Будьте добры, два чая', 'Два чая, пожалуйста', 'Будьте добры два чая', 'budte dobry dva chaya', 'dva chaya pozhaluysta', 'budte dobry, dva chaya'], hint: 'Будьте добры, then два + чая.' } },
      {
        listen: {
          text: 'Не могли бы вы закрыть окно?',
          ask: 'What does he ask?',
          replies: ['Whether the window is open', 'To close the window', 'For some tea'],
          right: 1,
          why: 'Не могли бы вы + закрыть окно: “could you close the window?” It is a polite request, not a question about the window.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does «Не могли бы вы …?» sound softer than a command?',
          look: ['бы', 'could', 'question', 'вы', 'polite'],
          model: 'It is a question, not an order, and it uses бы, which means would, with the past form могли. So it asks whether the person would be able to help, and leaves them room to say no. A command like Откройте gives them no room.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'For a favor, use Не могли бы вы + infinitive? It is a “would you be able to …?” built with бы.',
      'Будьте добры + what you want is the café and shop request: Будьте добры, два чая.',
      'Stop a stranger with Извините, вы не подскажете …? A plain polite command (Передайте, пожалуйста) is fine for small things.',
      'Answer with Конечно, С удовольствием, or a refusal with a reason: К сожалению, не могу.',
    ],
    words: [
      { term: 'не могли бы вы', means: 'could you (a soft request)', say: 'nyeh mahg-LEE bih vih' },
      { term: 'будьте добры', means: 'please; be so kind', say: 'BOOT’-tyeh dahb-RIH' },
      { term: 'подскажете', means: 'you will tell, point out (polite)', say: 'pahd-SKAH-zhih-tyeh' },
      { term: 'извините', means: 'excuse me, sorry', say: 'eez-vee-NEE-tyeh' },
      { term: 'простите', means: 'excuse me, pardon', say: 'prah-STEE-tyeh' },
      { term: 'передайте', means: 'pass, hand over', say: 'pyeh-ryeh-DAI-tyeh' },
      { term: 'помочь', means: 'to help (done)', say: 'pah-MOHCH’' },
      { term: 'закрыть', means: 'to close', say: 'zah-KRIHT’' },
      { term: 'с удовольствием', means: 'with pleasure', say: 's oo-dah-VOHL’-stvee-yem' },
      { term: 'к сожалению', means: 'unfortunately', say: 'k sah-zhah-LYEH-nee-yoo' },
      { term: 'конечно', means: 'of course', say: 'kah-NYESH-nah' },
    ],
    homework: {
      deed: 'Rewrite six blunt requests as soft ones and say them aloud',
      how: 'Write six everyday requests as a blunt command (for example Дай воды, Закрой дверь). Rewrite each two ways: Не могли бы вы …? and Будьте добры …, as the case fits. Say all twelve aloud, then answer each with Конечно or К сожалению.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ302-4',
    title: 'Guests, tea and toasts: За встречу!, flowers in odd numbers',
    minutes: 14,
    goals: [
      'Know what to bring and what to do on arrival at a Russian home',
      'Say and answer the common toasts: За встречу!, За здоровье!',
      'Thank a host for a meal and answer the host’s urging',
    ],
    steps: [
      {
        say: 'Last lesson of the unit, and it is about the table. A Russian invitation is a warm thing, and knowing the small customs makes you a good guest.',
        board: {
          title: 'RUSS 302 · Lesson 4: Guests, tea and toasts',
          lines: [
            'Arriving: a gift, odd flowers, shoes off',
            'At the table: Угощайтесь!',
            'Toasts: За встречу! За здоровье!',
            'Leaving: Спасибо за угощение',
          ],
        },
      },
      { say: 'You are invited to dinner, or just to tea. Say yes warmly. «Приходите в гости!» is meant, and being a guest is a real part of friendship there.' },
      {
        say: 'On arrival, bring something. A cake, sweets or flowers. And if you bring flowers, count them.',
        board: {
          title: 'What to bring',
          lines: [
            'A cake, sweets or flowers; wine is common too',
            'Flowers in ODD numbers: 3, 5, 7',
            'An even number is for a funeral',
            '«Это вам!» — This is for you!',
            '«Спасибо, не стоило!» — You shouldn’t have!',
          ],
        },
      },
      { say: 'The odd number is a firm custom. Five roses, never six. Say «Это вам» as you hand them over, and the hostess will say «Спасибо, не стоило!»' },
      { phrase: { text: 'Это вам!', say: 'EH-tah vahm', means: 'This is for you!' } },
      { phrase: { text: 'Спасибо, не стоило!', say: 'spah-SEE-bah, nyeh STOH-ee-lah', means: 'Thank you, you shouldn’t have!' } },
      { speak: { text: 'Это вам!', say: 'EH-tah vahm', means: 'This is for you!' } },
      { say: 'Arrive about on time, and arrive hungry. There will be a great deal to eat, and a host who cooked all day may be sad to see a small appetite.' },
      { say: 'Next, your shoes. Most people take them off at the door and give guests slippers, тапочки. You will hear «Разувайтесь» and «Вот тапочки».' },
      { phrase: { text: 'Проходите, садитесь!', say: 'prah-khah-DEE-tyeh, sah-DEE-tyes’', means: 'Come in, sit down!' } },
      {
        check: {
          ask: 'You are invited to a home, and you have flowers for the host. Which bunch is right?',
          replies: ['Six red roses', 'Five roses', 'Twelve roses'],
          right: 1,
          why: 'Flowers for a guest come in odd numbers; an even number is for a funeral. Five is fine. Six and twelve are both even.',
        },
      },
      {
        say: 'Now the table. Hosts feed you, and they mean it. Угощайтесь means “help yourself,” and it will be said again and again.',
        board: {
          title: 'At the table',
          lines: [
            'Угощайтесь! Берите! — Help yourself!',
            'Чай будете? — Will you have tea?',
            'Приятного аппетита! — Enjoy your meal!',
            'Мне, пожалуйста, чай. — Tea for me, please.',
            'Спасибо, я не пью. — Thanks, I don’t drink.',
          ],
        },
      },
      { say: 'Take a little of each thing and say it is good. Tea comes with jam, sweets and cake. Tea is the true end of the meal, and it is not rushed.' },
      { say: 'If a toast is offered and you do not drink alcohol, you can say «Спасибо, я не пью» and hold a glass of juice or tea. Most hosts accept it.' },
      {
        say: 'Toasts come before the drink. Someone raises a glass and says what to drink to. Here are the common ones.',
        board: {
          title: 'Toasts',
          lines: [
            'За встречу! — To our meeting!',
            'За здоровье! — To your health!',
            'За вас! — To you!',
            'За хозяйку! — To the hostess!',
            'People clink glasses and look each other in the eye.',
          ],
        },
      },
      { phrase: { text: 'За встречу!', say: 'zah FSTRYEH-choo', means: 'To our meeting!' } },
      { phrase: { text: 'За здоровье!', say: 'zah zdah-ROHV’-yeh', means: 'To your health!' } },
      { speak: { text: 'За встречу!', say: 'zah FSTRYEH-choo', means: 'To our meeting!' } },
      { speak: { text: 'За здоровье!', say: 'zah zdah-ROHV’-yeh', means: 'To your health!' } },
      {
        check: {
          ask: 'Lyudmila Petrovna raises her glass and says «За встречу!». What is she toasting?',
          replies: ['To your health', 'To the road', 'To our meeting', 'To the hostess'],
          right: 2,
          why: 'За встречу means “to our meeting.” It is the classic first toast of a visit. Здоровье is health, and за хозяйку is to the hostess.',
        },
      },
      { say: 'A toast is a small speech. Between friends it can be long. A guest’s toast is short and warm. «За встречу» and «За здоровье» are always safe.' },
      { say: 'When you leave, thank the host for the food, not just the visit. Then the host answers with a phrase you will recognize: «На здоровье!»' },
      { phrase: { text: 'Спасибо за угощение, было очень вкусно.', say: 'spah-SEE-bah zah oo-gah-SHCHEH-nee-yeh, BIH-lah OH-chyen’ FKOOS-nah', means: 'Thank you for the treat, it was very tasty.' } },
      {
        lab: {
          title: 'Tea at the samovar',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has laid out tea and jam, and you are her guest. Be a good one.',
          steps: [
            {
              do: 'Hand her your flowers and say «Это вам!»',
              ask: 'How many flowers should you hold out?',
              replies: ['Four', 'Five', 'Six'],
              right: 1,
              why: 'Flowers for a host come in odd numbers: three, five or seven. Four and six are even, and even numbers are for a funeral.',
            },
            {
              do: 'Listen: «Угощайтесь! Берите варенье»',
              ask: 'What is she asking you to do?',
              replies: ['Help yourself, take some jam', 'Please leave now', 'Pay for the tea'],
              right: 0,
              why: 'Угощайтесь is “help yourself.” Берите is “take.” She is urging you to eat. Take a little and say it is good.',
            },
            {
              do: 'She raises her glass: «За встречу!»',
              ask: 'What are you drinking to?',
              replies: ['To our meeting', 'To your health', 'To the road'],
              right: 0,
              why: 'За встречу is the classic toast of a visit: to our meeting. Look at her, clink, and drink.',
            },
            {
              do: 'Say «Спасибо за угощение, было очень вкусно»',
              ask: 'What does she answer?',
              replies: ['Извините!', 'Здравствуйте!', 'На здоровье!'],
              right: 2,
              why: 'На здоровье! is the answer to thanks for food: “you’re welcome, and to your health.” Hosts say it as a warm reply.',
            },
          ],
          record: 'Write what you would bring, say and do on arriving at a Russian friend’s home.',
          after: 'A good guest brings an odd bunch, takes the tea and says thank you well.',
        },
      },
      { translate: { ask: 'Write in Russian: To our meeting!', accept: ['За встречу', 'za vstrechu'], hint: 'За + встречу.' } },
      { translate: { ask: 'Write in Russian: To your health!', accept: ['За здоровье', 'За ваше здоровье', 'За твоё здоровье', 'Ваше здоровье', 'za zdorovye', 'za vashe zdorovye', 'za zdorovie'], hint: 'За + здоровье.' } },
      {
        listen: {
          text: 'Приятного аппетита!',
          ask: 'What does the host say?',
          replies: ['Enjoy your meal!', 'Where is the bill?', 'Please sit down'],
          right: 0,
          why: 'Приятного аппетита is “bon appétit,” said before a meal. A guest can answer «Спасибо, и вам!»',
        },
      },
      {
        note: {
          prompt: 'Write how you would arrive, eat, toast and leave at a Russian friend’s home, with one Russian phrase for each.',
          example: 'Arrive: Это вам! (five flowers). Eat: Угощайтесь. Toast: За встречу! Leave: Спасибо за угощение.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Bring a gift. Flowers come in odd numbers; even is for a funeral. Say Это вам! and take your shoes off.',
      'Hosts urge: Угощайтесь! Take a little of each thing, and tea comes at the end.',
      'Toasts come before the drink: За встречу! За здоровье! За вас! You may decline alcohol: Спасибо, я не пью.',
      'Thank for the food: Спасибо за угощение. The host answers: На здоровье!',
    ],
    words: [
      { term: 'гость', means: 'guest', say: 'gohst’' },
      { term: 'цветы', means: 'flowers', say: 'tsvee-TIH' },
      { term: 'тапочки', means: 'slippers', say: 'TAH-pahch-kee' },
      { term: 'угощайтесь', means: 'help yourself', say: 'oo-gah-SHCHAI-tyes’' },
      { term: 'угощение', means: 'a treat; food offered', say: 'oo-gah-SHCHEH-nee-yeh' },
      { term: 'за встречу', means: 'to our meeting', say: 'zah FSTRYEH-choo' },
      { term: 'здоровье', means: 'health', say: 'zdah-ROHV’-yeh' },
      { term: 'хозяйка', means: 'hostess', say: 'khah-ZYAI-kah' },
      { term: 'варенье', means: 'jam', say: 'vah-RYEN’-yeh' },
      { term: 'на здоровье', means: 'you’re welcome (for food)', say: 'nah zdah-ROHV’-yeh' },
      { term: 'не стоило', means: 'you shouldn’t have', say: 'nyeh STOH-ee-lah' },
    ],
    homework: {
      deed: 'Plan and rehearse a Russian visit: what to bring and say',
      how: 'Imagine being invited to a Russian friend’s home. Write what you would bring (with the odd number of flowers) and the Russian you would say at the door, at the table and on leaving. Say the toasts За встречу! and За здоровье! aloud five times.',
      link: 'https://en.wiktionary.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'You have just met a teacher and want to ask whether she speaks Russian. Which is right?',
    replies: ['Ты говоришь по-русски?', 'Вы говоришь по-русски?', 'Вы говорите по-русски?', 'Ты говорите по-русски?'],
    right: 2,
    why: 'A teacher you have just met gets вы, and вы takes -ите: Вы говорите. Вы говоришь mixes the forms, and ты говоришь is for a friend.',
  },
  {
    ask: 'Who usually offers to switch from вы to ты?',
    replies: ['The younger person', 'The older or more senior person', 'A guest', 'A waiter'],
    right: 1,
    why: 'The switch is usually offered by the older or more senior person. A younger person who offers ты first can seem presumptuous, so wait for the offer.',
  },
  {
    ask: 'Anna’s father is Sergei. What is her patronymic?',
    replies: ['Сергеевна', 'Сергеевич', 'Сергейовна', 'Сергеова'],
    right: 0,
    why: 'A final -й drops off and the name takes -евна for a daughter: Сергеевна. For a son it would be Сергеевич.',
  },
  {
    ask: 'You have just met your teacher, Ольга Ивановна. How do you greet her?',
    replies: ['Оля, привет!', 'Олечка, здравствуй!', 'Ольга, давай на ты!', 'Ольга Ивановна, здравствуйте!'],
    right: 3,
    why: 'A teacher you have just met gets name, patronymic and вы. Оля and Олечка are for friends and family, and давай на ты is not yours to offer.',
  },
  {
    ask: 'Which is the usual everyday form of Екатерина?',
    replies: ['Таня', 'Катя', 'Лена', 'Маша'],
    right: 1,
    why: 'Катя is the usual short form of Екатерина. Таня is Татьяна, Лена is Елена, and Маша is Мария.',
  },
  {
    ask: 'What does «Не могли бы вы закрыть окно?» do?',
    replies: ['It politely asks someone to close the window', 'It asks whether the window is closed', 'It says nobody can close the window', 'It refuses to close the window'],
    right: 0,
    why: 'Не могли бы вы + infinitive is a soft request: “could you close the window?” It does not ask whether the window is closed, and it is not a refusal.',
  },
  {
    ask: 'Which opening is natural for asking a stranger for directions to the metro?',
    replies: ['Эй, метро где?', 'Скажи, где метро.', 'Метро там?', 'Извините, вы не подскажете, где метро?'],
    right: 3,
    why: 'Извините plus вы не подскажете is the natural, polite way to stop a stranger. The others are blunt or use the friendly form.',
  },
  {
    ask: 'You are invited to a home and take flowers. How many, and why?',
    replies: ['Four, because four is lucky', 'Six, as half a dozen', 'Five, because bouquets come in odd numbers', 'Twelve, because a dozen is standard'],
    right: 2,
    why: 'Flowers for a guest come in odd numbers. An even number is for a funeral. Five is a fine bunch.',
  },
  {
    ask: 'A hostess raises her glass and says «За встречу!». What is she toasting?',
    replies: ['To our meeting', 'To your health', 'To the road', 'To the hostess'],
    right: 0,
    why: 'За встречу is “to our meeting,” the classic first toast of a visit. Здоровье is health, and хозяйка is the hostess.',
  },
  {
    ask: 'After a good meal you say «Спасибо за угощение». What will the host most likely answer?',
    replies: ['Извините!', 'На здоровье!', 'До свидания!', 'Давайте на ты!'],
    right: 1,
    why: 'На здоровье! is the warm reply to thanks for food: “you’re welcome, and to your health.” The others do not answer a thank-you.',
  },
];
