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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'russ302-5',
    title: 'Register repair: fixing ты and вы slips',
    minutes: 12,
    goals: [
      'Spot a ты / вы mismatch inside one sentence',
      'Repair it by changing the pronoun, verb, possessive and command together',
      'Handle several listeners, a slip of the tongue and a return to вы',
    ],
    steps: [
      {
        say: 'Добро пожаловать в практику. Unit one gave you the dial between ты and вы. Today we use it on messy, real sentences and repair the slips.',
        board: {
          title: 'RUSS 302 · Lesson 5: Register repair',
          lines: ['A slip is one part that does not match', 'Find it, then fix every part together', 'Read the whole sentence before you say it'],
        },
      },
      { say: 'In real talk the slip is rarely the pronoun. It is the verb, the possessive or the command left in the old register. «Вы читаешь» is half and half.' },
      {
        say: 'Four parts must match. Check each one, every time.',
        board: {
          title: 'Four parts to match',
          lines: [
            'Pronoun: ты / вы',
            'Verb: читаешь / читаете',
            'Your: твой, твоя, твоё / ваш, ваша, ваше',
            'To you, you: тебе, тебя / вам, вас',
            'Command: Скажи / Скажите',
          ],
        },
      },
      { phrase: { text: 'Как ваши дела?', say: 'kahk VAH-shee dee-LAH', means: 'How are you? (polite)' } },
      { phrase: { text: 'Как твои дела?', say: 'kahk tvah-EE dee-LAH', means: 'How are you? (friendly)' } },
      { say: 'A worked case. A student writes to a professor: «Ты можешь мне помочь?» The pronoun is wrong, so every ты form in the sentence has to move with it.' },
      {
        say: 'Fixed, it reads: «Вы можете мне помочь?» Notice what changed: ты became вы, and можешь became можете. Nothing else was touched.',
        board: {
          title: 'One slip, several fixes',
          lines: [
            'Ты можешь мне помочь? ✗ (to a professor)',
            'Вы можете мне помочь? ✓',
            'Спасибо за твою помощь → за вашу помощь',
            'Спроси меня → Спросите меня',
            'Твой адрес → Ваш адрес',
          ],
        },
      },
      {
        check: {
          ask: 'You ask a stranger on a bus whether the bag is hers. Which sentence keeps вы all the way through?',
          replies: ['Скажи, это ваша сумка?', 'Скажите, это твоя сумка?', 'Скажите, это ваша сумка?'],
          right: 2,
          why: 'Скажите and ваша both match вы. The first mixes a ты command with ваша, and the second mixes Скажите with твоя.',
        },
      },
      { say: 'Next, the number of listeners. Two or more people are always вы, even if each one alone would be ты. Two close friends together are вы.' },
      {
        say: 'This is why the same friend gets ты alone and вы in a pair.',
        board: {
          title: 'One listener or several',
          lines: [
            'Маша, ты идёшь? — one friend',
            'Маша и Дима, вы идёте? — two friends',
            'Ребята, вы голодные? — a group of friends',
            'Ты с Машей идёшь? — going with Masha? (one listener)',
          ],
        },
      },
      { phrase: { text: 'Маша и Дима, вы идёте?', say: 'MAH-shah ee DEE-mah, vih ee-DYOH-tyeh', means: 'Masha and Dima, are you coming?' } },
      { speak: { text: 'Маша и Дима, вы идёте?', say: 'MAH-shah ee DEE-mah, vih ee-DYOH-tyeh', means: 'Masha and Dima, are you coming?' } },
      { say: 'Sometimes you must go back to вы. Friends who say ты in the hallway may say вы in a formal meeting or in front of a boss. That is normal, not cold.' },
      {
        say: 'Learn the usual moments for returning to вы.',
        board: {
          title: 'Going back to вы',
          lines: [
            'A formal meeting, or in front of a boss',
            'A letter to a customer or an official',
            'A business chat starts with вы',
            'A sudden вы from a friend can signal a quarrel',
          ],
        },
      },
      { say: 'And when you slip? Do not freeze. Stop, apologize in one phrase, and say it again the right way. Everyone does it, including Russians.' },
      { phrase: { text: 'Простите, я оговорился.', say: 'prah-STEE-tyeh, ya ah-gah-vah-REEL-sya', means: 'Sorry, I misspoke. (a man)' } },
      { speak: { text: 'Простите, я оговорился.', say: 'prah-STEE-tyeh, ya ah-gah-vah-REEL-sya', means: 'Sorry, I misspoke. (a man)' } },
      { say: 'A woman says оговорилась. The ending follows the speaker’s gender, just like the past tense you learned in RUSS 201.' },
      { speak: { text: 'Как твои дела?', say: 'kahk tvah-EE dee-LAH', means: 'How are you? (friendly)' } },
      { say: 'Say each version out loud, and say them in pairs: polite, then friendly. The ear learns the match faster than the eye does.' },
      {
        lab: {
          title: 'Mend the four cards',
          at: 0,
          intro: 'Come to the demonstration table. Four short exchanges lie on cards. Each has one ты or вы slip, or none. Find it.',
          steps: [
            {
              do: 'Read card 1: to a waiter, «Принеси, пожалуйста, счёт»',
              ask: 'What is the slip?',
              replies: ['Принеси is a ты command; use Принесите', 'Счёт is the wrong word', 'Пожалуйста is rude'],
              right: 0,
              why: 'A waiter is a stranger, so вы: Принесите, пожалуйста, счёт. The please does not fix a ты command.',
            },
            {
              do: 'Read card 2: to one close friend, «Дима, вы идёте?»',
              ask: 'Is that right?',
              replies: ['Yes, вы is always safer', 'No: to one close friend it is «Дима, ты идёшь?»', 'No: it should be «Идёте ли вы?»'],
              right: 1,
              why: 'A cold вы to a friend can sound like a joke or a quarrel. One close friend is ты: Дима, ты идёшь?',
            },
            {
              do: 'Read card 3: a note to a professor, «Спасибо за твою помощь»',
              ask: 'Which fixes it?',
              replies: ['Спасибо за вашу помощь', 'Спасибо за ваш помощь', 'Спасибо за твою вашу помощь'],
              right: 0,
              why: 'Помощь is feminine, and after за it takes вашу. Твою becomes вашу, and no other word needs to change.',
            },
            {
              do: 'Read card 4: «Скажите, где ваш билет?»',
              see: 'Скажите and ваш both match вы, so there is no slip. Good habit: check pronoun, verb, possessive and command once each before you speak.',
            },
          ],
          record: 'Write one ты / вы slip you often make, in your own words, and its fix.',
          after: 'Repairing is a habit: find the part, then change every part that belongs to it.',
        },
      },
      {
        check: {
          ask: 'You message your landlord, a stranger. Which line keeps вы?',
          replies: ['Напишите мне, пожалуйста.', 'Напиши мне, пожалуйста.', 'Ты напишешь мне?'],
          right: 0,
          why: 'Напишите is the вы command. Напиши is for a friend, and ты напишешь is a ты question.',
        },
      },
      {
        check: {
          ask: 'Two of your close friends walk in. What do you ask?',
          replies: ['Вы голодные?', 'Ты голодный?', 'Вы голодный?'],
          right: 0,
          why: 'Two or more listeners always get вы, and the adjective goes plural: голодные. Вы голодный mixes plural and singular.',
        },
      },
      { translate: { ask: 'Write in Russian: Masha and Dima, are you coming?', accept: ['Маша и Дима, вы идёте?', 'Маша и Дима вы идёте', 'Маша и Дима, вы идете', 'masha i dima vy idyote', 'masha i dima vy idete'], hint: 'Two people, so вы + идёте.' } },
      { translate: { ask: 'Write in Russian: Tell me, is this your bag? (to a stranger)', accept: ['Скажите, это ваша сумка?', 'Скажите, пожалуйста, это ваша сумка?', 'Скажите это ваша сумка', 'skazhite eto vasha sumka', 'skazhite pozhaluysta eto vasha sumka'], hint: 'Скажите + это + ваша.' } },
      {
        listen: {
          text: 'Дима, ты идёшь?',
          ask: 'Who is she speaking to?',
          replies: ['One close friend', 'Two friends', 'A teacher'],
          right: 0,
          why: 'Ты идёшь is the singular, friendly form. For two friends it would be вы идёте, and a teacher would also get вы.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you check one sentence for a ты / вы slip?',
          look: ['pronoun', 'verb', 'your', 'command'],
          model: 'I check four parts: the pronoun, the verb ending, the possessive (твой or ваш) and any command. If one belongs to the wrong register I change every part that goes with it, so the whole sentence matches.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A ты / вы slip is one part that does not match. Check pronoun, verb, possessive and command.',
      'When you fix the pronoun, move every other part with it: Вы можете, ваш, Спросите.',
      'Two or more listeners always get вы, even two close friends.',
      'If you slip, stop, say Простите, я оговорился (оговорилась), and say it again.',
    ],
    words: [
      { term: 'вам', means: 'to you (polite)', say: 'vahm' },
      { term: 'тебе', means: 'to you (friendly)', say: 'tee-BYEH' },
      { term: 'ваша', means: 'your (polite, feminine)', say: 'VAH-shah' },
      { term: 'твоя', means: 'your (friendly, feminine)', say: 'tvah-YAH' },
      { term: 'скажите', means: 'tell (polite command)', say: 'skah-ZHIH-tyeh' },
      { term: 'принесите', means: 'bring (polite command)', say: 'pree-nee-SEE-tyeh' },
      { term: 'оговориться', means: 'to misspeak, slip', say: 'ah-gah-vah-REE-tsa' },
      { term: 'помощь', means: 'help', say: 'POH-mahshch' },
      { term: 'сумка', means: 'bag', say: 'SOOM-kah' },
      { term: 'ребята', means: 'guys, kids (a group)', say: 'ree-BYAH-tah' },
    ],
    homework: {
      deed: 'Write one short dialogue in both registers and mark each change',
      how: '1. Write six lines of Russian between a student and a professor (вы). 2. Rewrite the same six lines for two friends (ты). 3. Underline every word that changed (pronoun, verb, possessive, command). 4. Save or photograph the two versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'russ302-6',
    title: 'Hard patronymics, surnames and a formal greeting',
    minutes: 13,
    goals: [
      'Build patronymics from names that bend the rule: Павел, Лев, Михаил, Дмитрий',
      'Match a family name to a man or a woman, including adjective surnames',
      'Open a formal letter with Уважаемый / Уважаемая and the right name',
    ],
    steps: [
      {
        say: 'Hello again. In lesson two you learned the patronymic rule. Today the names fight back, so we practice the ones that bend it.',
        board: {
          title: 'RUSS 302 · Lesson 6: Hard names',
          lines: ['Patronymics that bend the rule', 'Surnames for men and women', 'A formal letter opening'],
        },
      },
      { say: 'Quick reminder: father’s name plus -ович or -овна, and -евич or -евна after -й. The easy ones come out right. Now the ones that change shape.' },
      { say: 'A patronymic is respect built into the name. It says this person has a family and a place, which is why offices and schools use it every day.' },
      {
        say: 'Some names lose a vowel, gain a letter or switch the ending. You learn these as patterns.',
        board: {
          title: 'Names that bend the rule',
          lines: [
            'Павел → Павлович · Павловна (the е drops)',
            'Лев → Львович · Львовна',
            'Михаил → Михайлович · Михайловна (a й appears)',
            'Дмитрий → Дмитриевич · Дмитриевна',
            'Анатолий → Анатольевич · Анатольевна',
          ],
        },
      },
      { phrase: { text: 'Меня зовут Ольга Павловна.', say: 'mee-NYA zah-VOOT OL’-gah PAHV-lahv-nah', means: 'My name is Olga Pavlovna.' } },
      { speak: { text: 'Меня зовут Ольга Павловна.', say: 'mee-NYA zah-VOOT OL’-gah PAHV-lahv-nah', means: 'My name is Olga Pavlovna.' } },
      { say: 'A few names make the patronymic with -ич: Илья becomes Ильич and Ильинична, Никита becomes Никитич and Никитична. They are rare, so ask.' },
      {
        solve: {
          title: 'A daughter of Павел',
          prompt: 'Pavel’s daughter is named Olga. Write her patronymic in Russian: Ольга ______.',
          answer: 'Павловна',
          accept: ['Pavlovna'],
          hints: ['The father’s name is Павел.', 'The е drops: Павел becomes Павл-.', 'For a daughter add -овна.'],
          solution: 'Павел drops the е: Павл-. Daughter, so add -овна: Павловна.',
          after: 'Exactly. The е drops out, and the daughter’s ending is -овна.',
        },
      },
      { say: 'Now family names. A man is Иванов, a woman Иванова, a family together Ивановы. Most surnames in -ов, -ев and -ин follow this pattern.' },
      {
        say: 'Surnames that look like adjectives change too, in the way adjectives do.',
        board: {
          title: 'Surnames by gender',
          lines: [
            'Иванов → Иванова → Ивановы (the family)',
            'Петров → Петрова → Петровы',
            'Чайковский → Чайковская → Чайковские',
            'Many never change: Шевченко, Ковальчук',
            'Foreign names stay as they are: Смит',
          ],
        },
      },
      { say: 'Family names change with gender, but first names do not. A man named Никита or Илья is still a man, whatever his ending looks like.' },
      {
        check: {
          ask: 'Dmitri’s son is named Anton. What is Anton’s patronymic?',
          replies: ['Дмитриевич', 'Дмитрович', 'Дмитриевна'],
          right: 0,
          why: 'A name ending in -ий takes -евич for a son: Дмитриевич. Дмитрович does not exist, and -евна is for a daughter.',
        },
      },
      { say: 'Next, writing. A formal letter opens with Уважаемый for a man or Уважаемая for a woman, then name and patronymic. It literally means “respected.”' },
      {
        say: 'Here is the full set of openings you will need for work and for official mail.',
        board: {
          title: 'Opening a letter',
          lines: [
            'Уважаемый Пётр Иванович! — to a man',
            'Уважаемая Анна Сергеевна! — to a woman',
            'Уважаемые коллеги! — to a group of colleagues',
            'Здравствуйте, Анна Сергеевна! — softer, very common',
            'First letter: name and patronymic, not first name alone',
          ],
        },
      },
      { phrase: { text: 'Уважаемая Анна Сергеевна!', say: 'oo-vah-ZHAH-ye-mah-yah AH-nah sir-GYEH-yev-nah', means: 'Dear Anna Sergeyevna!' } },
      { phrase: { text: 'Как вас по имени-отчеству?', say: 'kahk vahs pah EE-mee-nee OHT-chest-voo', means: 'What are your first name and patronymic?' } },
      { speak: { text: 'Как вас по имени-отчеству?', say: 'kahk vahs pah EE-mee-nee OHT-chest-voo', means: 'What are your first name and patronymic?' } },
      { say: 'When you are not sure of a patronymic, ask this question before you write. Getting a name right is the first sign of respect in a letter.' },
      { phrase: { text: 'Это Дмитрий Анатольевич.', say: 'EH-tah DMEE-tree ah-nah-TOL’-yeh-veech', means: 'This is Dmitri Anatolyevich.' } },
      { speak: { text: 'Это Дмитрий Анатольевич.', say: 'EH-tah DMEE-tree ah-nah-TOL’-yeh-veech', means: 'This is Dmitri Anatolyevich.' } },
      { say: 'Say the long names slowly, one syllable at a time, and stress the syllable in capitals. A patronymic said clearly shows you took the trouble.' },
      {
        solve: {
          title: 'A son of Михаил',
          prompt: 'Mikhail’s son is named Boris. Write his patronymic in Russian: Борис ______.',
          answer: 'Михайлович',
          accept: ['Mikhaylovich', 'Mihailovich'],
          hints: ['The father’s name is Михаил.', 'A й appears before the ending: Михайл-.', 'For a son add -ович.'],
          solution: 'Михаил takes a й before the ending: Михайл-. Son, so add -ович: Михайлович.',
        },
      },
      {
        lab: {
          title: 'The name cards',
          at: 0,
          intro: 'Come to the demonstration table. Four name cards lie in a row. Read each and give the right form.',
          steps: [
            {
              do: 'Read card 1: father Лев, daughter Вера',
              ask: 'What is her patronymic?',
              replies: ['Левовна', 'Львовна', 'Лёвовна'],
              right: 1,
              why: 'Лев loses the е and gains a ь: Льв-. A daughter takes -овна: Львовна.',
            },
            {
              do: 'Read card 2: father Анатолий, son Игорь',
              ask: 'What is his patronymic?',
              replies: ['Анатольевич', 'Анатолиевич', 'Анатолович'],
              right: 0,
              why: 'Анатолий takes a soft sign: Анатольевич. Drop the -ий and add -ьевич.',
            },
            { do: 'Read card 3: «Здравствуйте, Вера Львовна!»', see: 'Name and patronymic with вы: the polite greeting at work. Vera answers in kind, and you never need her family name to be polite.' },
            {
              do: 'Read card 4: a letter to Ольга Павловна',
              ask: 'Which opening is right?',
              replies: ['Уважаемая Ольга!', 'Уважаемый Ольга Павловна!', 'Уважаемая Ольга Павловна!'],
              right: 2,
              why: 'A woman gets Уважаемая, and a formal letter uses name and patronymic. Уважаемый is the masculine form.',
            },
          ],
          record: 'Write the full name of one man you know with a patronymic made from his father’s name.',
          after: 'Hard names are just patterns. Learn the common ones and ask about the rest.',
        },
      },
      {
        check: {
          ask: 'You write a formal letter to Мария Петровна. What is the right opening?',
          replies: ['Уважаемый Мария Петровна!', 'Уважаемая Мария Петровна!', 'Дорогой Мария!'],
          right: 1,
          why: 'Мария is a woman, so Уважаемая. Дорогая is for someone close, and a formal letter wants name and patronymic.',
        },
      },
      {
        check: {
          ask: 'The composer Чайковский had a sister. What would her surname be?',
          replies: ['Чайковский', 'Чайковская', 'Чайковова'],
          right: 1,
          why: 'Adjective surnames change by gender: Чайковский for a man, Чайковская for a woman.',
        },
      },
      { translate: { ask: 'Write in Russian: Dear Anna Sergeyevna!', accept: ['Уважаемая Анна Сергеевна!', 'Уважаемая Анна Сергеевна', 'uvazhaemaya anna sergeevna', 'uvazhayemaya anna sergeyevna'], hint: 'Уважаемая + name + patronymic.' } },
      { translate: { ask: 'Write in Russian: What are your first name and patronymic? (polite)', accept: ['Как вас по имени-отчеству?', 'Как вас по имени отчеству', 'Как ваше имя и отчество?', 'kak vas po imeni-otchestvu', 'kak vas po imeni otchestvu', 'kak vashe imya i otchestvo'], hint: 'Как вас по …' } },
      {
        listen: {
          text: 'Меня зовут Ольга Павловна.',
          ask: 'What is the name of her father?',
          replies: ['Pavel', 'Olga', 'Pavlovna'],
          right: 0,
          why: 'Павловна is made from her father’s name, Павел. Olga is her own first name, and Pavlovna is her patronymic.',
        },
      },
      {
        note: {
          prompt: 'Write the full name of a woman and a man in your life as Russian names, with patronymics, and one formal greeting for each.',
          example: 'Julia, daughter of Mark: Юлия Марковна. Уважаемая Юлия Марковна!',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Some patronymics bend the rule: Павловна (the е drops), Львович, Михайлович, Анатольевич.',
      'Surnames change by gender: Иванов / Иванова / Ивановы, Чайковский / Чайковская. Some never change.',
      'A formal letter opens Уважаемый (man) or Уважаемая (woman) with name and patronymic.',
      'If you are unsure of a patronymic, ask: Как вас по имени-отчеству?',
    ],
    words: [
      { term: 'Павловна', means: 'daughter of Pavel', say: 'PAHV-lahv-nah' },
      { term: 'Львович', means: 'son of Lev', say: 'L’VOH-veech' },
      { term: 'Михайлович', means: 'son of Mikhail', say: 'mee-KHAI-lah-veech' },
      { term: 'Дмитриевич', means: 'son of Dmitri', say: 'DMEE-tree-yeh-veech' },
      { term: 'Анатольевна', means: 'daughter of Anatoly', say: 'ah-nah-TOL’-yev-nah' },
      { term: 'уважаемый', means: 'dear, respected (to a man)', say: 'oo-vah-ZHAH-ye-mihy' },
      { term: 'уважаемая', means: 'dear, respected (to a woman)', say: 'oo-vah-ZHAH-ye-mah-yah' },
      { term: 'коллеги', means: 'colleagues', say: 'kah-LYEH-gee' },
      { term: 'по имени-отчеству', means: 'by first name and patronymic', say: 'pah EE-mee-nee OHT-chest-voo' },
      { term: 'семья', means: 'family', say: 'seem-YAH' },
    ],
    homework: {
      deed: 'Write ten full Russian-style names and two formal greetings',
      how: '1. List ten people you know, five men and five women. 2. For each, write a first name, a patronymic made from the father’s first name, and a family name in the right gender. 3. Where a patronymic bends the rule (Павел, Лев, Михаил, Дмитрий), check it on Wiktionary. 4. Write a formal opening for one man and one woman.',
      link: 'https://ru.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'russ302-7',
    title: 'Layered requests, permission and graceful answers',
    minutes: 13,
    goals: [
      'Layer a request: attention, a short reason, the ask, thanks',
      'Ask permission with Вы не против, если я …? and read the answer correctly',
      'Answer thanks, apologies and refusals politely',
    ],
    steps: [
      {
        say: 'Здравствуйте. Unit one gave you single tools: Не могли бы вы, Будьте добры. Real favors use several at once, so today we layer them.',
        board: {
          title: 'RUSS 302 · Lesson 7: Layered requests',
          lines: ['Layers: attention, reason, ask, thanks', 'Asking permission: Вы не против, если я …?', 'Answers: yes, no thanks, never mind'],
        },
      },
      { say: 'A good request has a shape. You get attention, give a short reason, ask, and thank. The bigger the favor, the more of the shape you use.' },
      {
        say: 'Here is the shape worked out for one favor.',
        board: {
          title: 'The four layers',
          lines: [
            '1 Attention: Извините за беспокойство.',
            '2 Reason: У меня тяжёлая сумка.',
            '3 The ask: Не могли бы вы мне помочь?',
            '4 Thanks: Спасибо большое!',
            'A small favor may need only layers 1 and 3',
          ],
        },
      },
      { phrase: { text: 'Извините за беспокойство.', say: 'eez-vee-NEE-tyeh zah byes-pah-KOY-stvah', means: 'Sorry to bother you.' } },
      { speak: { text: 'Извините за беспокойство.', say: 'eez-vee-NEE-tyeh zah byes-pah-KOY-stvah', means: 'Sorry to bother you.' } },
      {
        check: {
          ask: 'Which order of layers sounds right for asking a stranger to help with your bag?',
          replies: ['Спасибо! Помогите. Извините.', 'Извините за беспокойство. У меня тяжёлая сумка. Не могли бы вы помочь?', 'У меня тяжёлая сумка. Помогите.'],
          right: 1,
          why: 'Attention first, then the reason, then the ask. The first reply starts with the thanks, and the third skips the soft layers.',
        },
      },
      { say: 'Now permission. To ask “do you mind if I …?” Russians say Вы не против, если я, then a verb. It is a ready-made chunk, so learn it whole.' },
      {
        say: 'You do not need the grammar behind these four verbs. Learn the chunks and swap one in.',
        board: {
          title: 'Вы не против, если я …?',
          lines: [
            '… открою окно? — open the window',
            '… сяду здесь? — sit here',
            '… включу свет? — turn on the light',
            '… позвоню? — make a call',
            'Add пожалуйста, and use ты with a friend: Ты не против?',
          ],
        },
      },
      { phrase: { text: 'Вы не против, если я сяду здесь?', say: 'vih nyeh PROH-teef, YEHS-lee ya SYAH-doo zdyes’', means: 'Do you mind if I sit here?' } },
      { phrase: { text: 'Вы не против, если я открою окно?', say: 'vih nyeh PROH-teef, YEHS-lee ya aht-KROH-yoo ahk-NOH', means: 'Do you mind if I open the window?' } },
      { say: 'Tone matters as much as words. Smile, slow down and keep your voice low. A hard voice can undo even the softest phrase.' },
      { say: 'With a friend you can shrink the shape: «Слушай, можешь помочь? Спасибо!» It is the same layers in ты form, only much shorter.' },
      { say: 'A trap! The question is negative, so “no” means yes. Нет, не против means “no, I do not mind,” so go ahead. Да, против means “yes, I mind.”' },
      {
        check: {
          ask: 'A man asks «Вы не против, если я сяду здесь?» You answer «Нет, не против.» What did you say?',
          replies: ['Please sit down, I do not mind', 'Please do not sit here', 'I have no seat'],
          right: 0,
          why: 'Нет, не против is “no, I am not against it.” To avoid doubt, many people just say «Конечно» or «Пожалуйста».',
        },
      },
      { say: 'Now answers. To thanks, the usual reply is Не за что or Пожалуйста. To an apology you say Ничего страшного, “it is nothing terrible.”' },
      {
        say: 'Keep these four answers ready. They carry most of everyday politeness.',
        board: {
          title: 'Answers to thanks and sorry',
          lines: [
            'Спасибо! — Не за что. / Пожалуйста.',
            'Извините! — Ничего страшного.',
            'Можно? — Конечно, пожалуйста.',
            'Не проблема. — No problem (casual)',
          ],
        },
      },
      { phrase: { text: 'Ничего страшного.', say: 'nee-chee-VOH STRAH-shnah-vah', means: 'It is nothing; never mind.' } },
      { speak: { text: 'Ничего страшного.', say: 'nee-chee-VOH STRAH-shnah-vah', means: 'It is nothing; never mind.' } },
      { speak: { text: 'Не за что!', say: 'nyeh zah SHTOH', means: 'You are welcome!' } },
      { say: 'Last, refusing. A graceful no has an apology and a short reason: К сожалению, не могу, я сейчас занят. Without a reason it can sound cold.' },
      {
        say: 'If you hear a no, accept it kindly. Do not push.',
        board: {
          title: 'Saying and hearing no',
          lines: [
            'К сожалению, не могу — я опаздываю.',
            'Извините, я не успею.',
            'Hearing no: Ничего, спасибо!',
            'Hearing no: Ничего страшного.',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot lend your pen because you are writing with it. Which refusal is graceful?',
          replies: ['Нет.', 'К сожалению, не могу — я сейчас пишу.', 'Отстань, я занят.'],
          right: 1,
          why: 'An apology plus a short reason is the polite shape. A bare Нет is cold, and Отстань is rude even to a friend.',
        },
      },
      {
        lab: {
          title: 'A layered request on the train',
          at: 2,
          intro: 'Come to the train compartment. The window is stuck and your bag is heavy. Kostya is on the next bunk. Ask the soft way.',
          steps: [
            {
              do: 'You want the window open. Choose your opening layer',
              ask: 'Which opening fits?',
              replies: ['Эй!', 'Извините за беспокойство.', 'Слушайте!'],
              right: 1,
              why: 'Извините за беспокойство is the soft first layer. Эй and Слушайте are blunt attention-getters.',
            },
            {
              do: 'Ask permission: «Вы не против, если я открою окно?»',
              see: 'Kostya says «Нет, не против». That means he does not mind, and you may open it. He is smiling, so there is no problem.',
            },
            {
              do: 'Your bag is heavy. Ask for help with all four layers',
              ask: 'Which one is the complete request?',
              replies: ['Помогите!', 'Извините за беспокойство. У меня тяжёлая сумка. Не могли бы вы помочь? Спасибо!', 'Спасибо, не могли бы вы помочь?'],
              right: 1,
              why: 'The second reply has all four layers in order. It is the right size for a favor from a stranger.',
            },
            {
              do: 'Thank Kostya. He answers with a wave',
              ask: 'What does he likely say?',
              replies: ['Не за что!', 'Здравствуйте!', 'До свидания!'],
              right: 0,
              why: 'Не за что is “you are welcome,” literally “nothing to thank for.” The others do not answer a thank-you.',
            },
          ],
          record: 'Write a layered request for a favor you really need this week, in four short lines.',
          after: 'Layers make a request easy to grant. Use the number the favor deserves.',
        },
      },
      { translate: { ask: 'Write in Russian: Do you mind if I sit here? (polite)', accept: ['Вы не против, если я сяду здесь?', 'Вы не против, если я сяду здесь', 'vy ne protiv, esli ya syadu zdes', 'vy ne protiv esli ya syadu zdes'], hint: 'Вы не против, если я …' } },
      { translate: { ask: 'Write in Russian: It is nothing; never mind.', accept: ['Ничего страшного.', 'Ничего страшного', 'Ничего', 'nichego strashnogo', 'nichevo strashnova'], hint: 'Ничего + страшного.' } },
      {
        listen: {
          text: 'Вы не против, если я включу свет?',
          ask: 'What is she asking?',
          replies: ['Whether to turn on the light', 'Whether to open the window', 'Whether you are cold'],
          right: 0,
          why: 'Включу свет is “I will turn on the light.” The question is “do you mind if I turn on the light?”',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does «Нет, не против» mean “go ahead”?',
          look: ['нет', 'не против', 'mind', 'negative'],
          model: 'The question is already negative: do you mind. So Нет, не против means no, I am not against it, so go ahead. Да, против means yes, I mind. Many people say Конечно or Пожалуйста to avoid confusion.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Layer a request: attention (Извините за беспокойство), a short reason, the ask, thanks.',
      'Ask permission with Вы не против, если я открою окно / сяду здесь / включу свет?',
      'Нет, не против means “I do not mind”: go ahead. Да, против means “I mind.”',
      'Answer thanks with Не за что, apologies with Ничего страшного, and refuse with an apology and a reason.',
    ],
    words: [
      { term: 'беспокойство', means: 'a bother, a trouble', say: 'byes-pah-KOY-stvah' },
      { term: 'против', means: 'against', say: 'PROH-teef' },
      { term: 'открою', means: 'I will open', say: 'aht-KROH-yoo' },
      { term: 'сяду', means: 'I will sit down', say: 'SYAH-doo' },
      { term: 'включу', means: 'I will turn on', say: 'fklyoo-CHOO' },
      { term: 'тяжёлый', means: 'heavy', say: 'tee-ZHOH-lihy' },
      { term: 'не за что', means: 'you are welcome', say: 'nyeh zah SHTOH' },
      { term: 'ничего страшного', means: 'it is nothing, never mind', say: 'nee-chee-VOH STRAH-shnah-vah' },
      { term: 'сожалению', means: 'regret (к сожалению: unfortunately)', say: 'sah-zhah-LYEH-nee-yoo' },
      { term: 'успею', means: 'I will make it in time', say: 'oo-SPYEH-yoo' },
    ],
    homework: {
      deed: 'Write and say three layered requests for real situations',
      how: '1. Pick three small favors you might really need (the window, a seat, a phone charger). 2. Write each as a layered request in Russian: attention, reason, ask, thanks. 3. Add one Вы не против, если я …? question. 4. Record yourself saying them on your phone and keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'russ302-8',
    title: 'At the table: compliments, small talk and saying no',
    minutes: 13,
    goals: [
      'Compliment the food and the home in natural words',
      'Decline more food or a drink without offending the host',
      'Keep small talk going and leave politely',
    ],
    steps: [
      {
        say: 'Добрый вечер. In lesson four you learned to arrive, eat and toast. Today you stay at the table for an hour, and that takes new phrases.',
        board: {
          title: 'RUSS 302 · Lesson 8: At the table',
          lines: ['Compliments and thanks', 'Saying no kindly', 'Small talk questions', 'Leaving politely'],
        },
      },
      { say: 'Hosts in Russia are generous and a little insistent. A first no is often taken as politeness, so you may be asked again. Plan a kind, firm answer.' },
      {
        say: 'First, compliments. They are simple and warm, and they are always welcome.',
        board: {
          title: 'Compliments',
          lines: [
            'Очень вкусно! — Very tasty!',
            'Как у вас уютно! — How cozy it is at your place!',
            'Вы прекрасно готовите. — You cook wonderfully.',
            'Какой замечательный чай! — What wonderful tea!',
          ],
        },
      },
      { phrase: { text: 'Как у вас уютно!', say: 'kahk oo vahs oo-YOOT-nah', means: 'How cozy it is at your place!' } },
      { speak: { text: 'Как у вас уютно!', say: 'kahk oo vahs oo-YOOT-nah', means: 'How cozy it is at your place!' } },
      { say: 'To ask for more, say Можно мне ещё чаю? The word чаю is a little ending special to tea. It means “some more tea.”' },
      { phrase: { text: 'Можно мне ещё чаю?', say: 'MOHZH-nah mnyeh yeh-SHCHYOH CHAH-yoo', means: 'May I have some more tea?' } },
      { say: 'Now saying no. A host will say Ещё кусочек? “Another piece?” You can refuse kindly and give a compliment at the same time.' },
      {
        say: 'Keep two ways ready: one for food, one for a drink.',
        board: {
          title: 'Saying no kindly',
          lines: [
            'Спасибо, я сыт (сыта). Всё очень вкусно!',
            'Больше не могу, но было очень вкусно.',
            'Мне чуть-чуть, пожалуйста. — Just a little for me.',
            'Спасибо, я не пью. / Я за рулём. — I am driving.',
          ],
        },
      },
      { phrase: { text: 'Спасибо, больше не могу, всё очень вкусно.', say: 'spah-SEE-bah, BOHL’-sheh nyeh mah-GOO, vsyoh OH-chyen’ FKOOS-nah', means: 'Thanks, I cannot eat more, it is all delicious.' } },
      { speak: { text: 'Спасибо, больше не могу, всё очень вкусно.', say: 'spah-SEE-bah, BOHL’-sheh nyeh mah-GOO, vsyoh OH-chyen’ FKOOS-nah', means: 'Thanks, I cannot eat more, it is all delicious.' } },
      {
        check: {
          ask: 'The hostess offers a third piece of cake and you are full. Which answer is kindest?',
          replies: ['Нет.', 'Спасибо, больше не могу, но очень вкусно!', 'Не надо мне этого.'],
          right: 1,
          why: 'A thanks, a reason and a compliment together refuse kindly. A bare Нет is cold, and Не надо мне этого sounds like you dislike it.',
        },
      },
      { speak: { text: 'Можно мне ещё чаю?', say: 'MOHZH-nah mnyeh yeh-SHCHYOH CHAH-yoo', means: 'May I have some more tea?' } },
      { say: 'Thank the hostess early, not only at the door. A word about the food while you eat tells her that her work was seen.' },
      { say: 'Now small talk. Three safe, friendly questions will carry a long evening: how long you have lived here, how you met, and where you are from.' },
      {
        say: 'Learn the questions as chunks. You can answer with one short sentence each.',
        board: {
          title: 'Small talk questions',
          lines: [
            'Давно вы здесь живёте? — How long have you lived here?',
            'Как вы познакомились? — How did you meet?',
            'Откуда вы родом? — Where are you originally from?',
            'Расскажите о вашей семье. — Tell me about your family.',
          ],
        },
      },
      { phrase: { text: 'Откуда вы родом?', say: 'aht-KOO-dah vih ROH-dahm', means: 'Where are you originally from?' } },
      { say: 'Many Russians happily talk about books, travel, family and food. Asking about money, or opening with politics, is risky with people you have just met.' },
      { say: 'Good small talk is mostly listening. Ask, then nod, then ask one more thing about what they said. Russians like a guest who is truly curious.' },
      { say: 'Leaving has its own steps. Say it is time, thank them, and invite them: Приходите к нам в гости! Hosts often walk guests out.' },
      {
        check: {
          ask: 'Which sentence is a polite way to say it is time to leave?',
          replies: ['Мне скучно, я пошёл.', 'Нам пора, спасибо вам за всё!', 'Когда будет чай?'],
          right: 1,
          why: 'Нам пора means “we must be going.” Adding thanks keeps the leave-taking warm. The other two are rude or off topic.',
        },
      },
      {
        lab: {
          title: 'An evening at the samovar',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has served tea, jam and cake. It is the third hour of your visit. Stay and be gracious.',
          steps: [
            {
              do: 'Look around her room and say something kind',
              ask: 'Which compliment fits the home?',
              replies: ['Как у вас уютно!', 'Тут тесно.', 'Где туалет?'],
              right: 0,
              why: 'Как у вас уютно is a warm, natural remark about the home. Тут тесно means “it is cramped,” which is not a compliment.',
            },
            {
              do: 'She offers cake: «Ещё кусочек?» You are full',
              ask: 'What do you say?',
              replies: ['Нет, не хочу.', 'Спасибо, больше не могу, всё очень вкусно!', 'Дайте, пожалуйста.'],
              right: 1,
              why: 'A thanks and a compliment let you decline without hurting her. Нет, не хочу is blunt, and Дайте means “give me,” which accepts the cake.',
            },
            { do: 'Ask her a small-talk question: «Давно вы здесь живёте?»', see: 'She smiles and tells you she moved to the house forty years ago with her husband. A friendly question about her life starts a long, warm story.' },
            {
              do: 'It is late. Stand and say you must go',
              ask: 'Which closing is right?',
              replies: ['Нам пора, спасибо вам за всё!', 'Я ухожу.', 'До свидания, мне скучно.'],
              right: 0,
              why: 'Нам пора plus thanks is the gracious way to leave. Я ухожу is a flat statement, and the last one is rude.',
            },
          ],
          record: 'Write how you would compliment, decline more food and leave, with one Russian phrase each.',
          after: 'Warm words in, a kind no at the table and a thankful leave: that is a good guest.',
        },
      },
      {
        check: {
          ask: 'You are driving home after dinner. A host offers vodka. What is a graceful answer?',
          replies: ['Спасибо, я за рулём.', 'Фу, не надо.', 'Дайте две рюмки.'],
          right: 0,
          why: 'Я за рулём (“I am at the wheel”) is a clear, respected reason. Hosts accept it, and tea is usually offered next.',
        },
      },
      { translate: { ask: 'Write in Russian: How cozy it is at your place!', accept: ['Как у вас уютно!', 'Как у вас уютно', 'kak u vas uyutno'], hint: 'Как у вас …' } },
      { translate: { ask: 'Write in Russian: Thank you, we must be going.', accept: ['Спасибо, нам пора.', 'Спасибо, нам пора', 'Нам пора, спасибо', 'spasibo, nam pora', 'spasibo nam pora', 'nam pora spasibo'], hint: 'Нам пора …' } },
      {
        listen: {
          text: 'Ещё чаю?',
          ask: 'What is the host offering?',
          replies: ['More tea', 'The bill', 'A seat'],
          right: 0,
          why: 'Ещё чаю means “more tea?” It is the host’s offer. You can accept with Да, пожалуйста or decline with Спасибо, достаточно.',
        },
      },
      {
        note: {
          prompt: 'Write the three small-talk questions you would ask a host, and one sentence you would use to decline more food.',
          example: 'Давно вы здесь живёте? Спасибо, больше не могу, всё очень вкусно.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Compliment the home and food: Как у вас уютно! Очень вкусно! Вы прекрасно готовите.',
      'Decline kindly with thanks, a reason and a compliment: Спасибо, больше не могу, всё очень вкусно. Я за рулём.',
      'Keep small talk going: Давно вы здесь живёте? Как вы познакомились? Откуда вы родом?',
      'Leave warmly: Нам пора, спасибо вам за всё! Приходите к нам в гости.',
    ],
    words: [
      { term: 'уютно', means: 'cozy', say: 'oo-YOOT-nah' },
      { term: 'прекрасно', means: 'wonderfully, beautifully', say: 'pree-KRAHS-nah' },
      { term: 'готовите', means: 'you cook (polite)', say: 'gah-TOH-vee-tyeh' },
      { term: 'ещё', means: 'more, another', say: 'yeh-SHCHYOH' },
      { term: 'сыт', means: 'full (a man; a woman: сыта)', say: 'siht' },
      { term: 'за рулём', means: 'at the wheel (driving)', say: 'zah roo-LYOM' },
      { term: 'познакомились', means: 'met, got to know each other', say: 'pah-znah-KOH-mee-lees’' },
      { term: 'родом', means: 'by birth, originally', say: 'ROH-dahm' },
      { term: 'пора', means: 'it is time (to go)', say: 'pah-RAH' },
      { term: 'приходите', means: 'come (visit us)', say: 'pree-khah-DEE-tyeh' },
    ],
    homework: {
      deed: 'Write and say a ten-line guest script for a long evening',
      how: '1. Write ten short lines in Russian for a visit: a compliment, asking for tea, declining food, two small-talk questions, a toast, a thank-you and leaving. 2. Mark every ты / вы choice. 3. Say the script aloud twice on your phone and keep the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'russ302-9',
    title: 'A visitor arrives: greeting and hosting at work',
    minutes: 13,
    goals: [
      'Prepare a visitor sheet: her name in two alphabets, her form of address, the day’s plan',
      'Greet and host a Russian-speaking visitor with вы, name and patronymic',
      'Hand your manager a short note on how the visit went',
    ],
    steps: [
      {
        say: 'Добро пожаловать в третий блок. Here Russian becomes work. A supplier, Marina Viktorovna Sokolova, visits your office Tuesday, and you host her.',
        board: {
          title: 'RUSS 302 · Lesson 9: A visitor arrives',
          lines: ['The case: Marina Viktorovna Sokolova visits', 'Prepare, greet, host, report', 'Tools: a visitor sheet, an agenda, a pass'],
        },
      },
      { say: 'Work Russian is small and exact: a name said right, a greeting, a cup of tea. Employers do not need a speech. They need you to be easy to meet.' },
      {
        say: 'Before she comes, a good host prepares a short sheet. It is one page, and you can build it in ten minutes.',
        board: {
          title: 'The visitor sheet',
          lines: [
            'Name in Cyrillic and in Latin letters, checked',
            'How to address her: Марина Викторовна',
            'The agenda, повестка дня, printed',
            'A pass, пропуск, and a sign-in sheet',
            'Tea, coffee and water ready',
          ],
        },
      },
      { say: 'The name first. Her passport shows it in Latin letters, and that spelling is the one for badges and forms. Ask her to confirm it; never guess.' },
      { say: 'At the door, use вы with name and patronymic. Even if she is warm, do not switch to ты or to just Марина unless she offers. It is her choice.' },
      { phrase: { text: 'Добро пожаловать!', say: 'dahb-ROH pah-ZHAH-lah-vaht’', means: 'Welcome!' } },
      { speak: { text: 'Добро пожаловать!', say: 'dahb-ROH pah-ZHAH-lah-vaht’', means: 'Welcome!' } },
      {
        say: 'Here are the lines for the first two minutes. Mark the ones you will say, and say them until they are easy.',
        board: {
          title: 'At the door',
          lines: [
            'Добро пожаловать, Марина Викторовна!',
            'Рад (Рада) вас видеть. — Glad to see you.',
            'Как вы доехали? — How was your trip?',
            'Хотите чай или кофе?',
            'Вот ваш пропуск. — Here is your pass.',
          ],
        },
      },
      { say: 'Gender matters in рад. A man says рад, a woman says рада. Practice yours, because it is the first thing she hears you say about yourself.' },
      { phrase: { text: 'Как вы доехали?', say: 'kahk vih dah-YEH-khah-lee', means: 'How was your trip?' } },
      { phrase: { text: 'Хотите чай или кофе?', say: 'khah-TEE-tyeh chai EE-lee KOH-fyeh', means: 'Would you like tea or coffee?' } },
      { speak: { text: 'Хотите чай или кофе?', say: 'khah-TEE-tyeh chai EE-lee KOH-fyeh', means: 'Would you like tea or coffee?' } },
      { say: 'Small talk comes before business. Ask about the trip and the weather, then walk her to the meeting room. Save the contract for the meeting itself.' },
      {
        check: {
          ask: 'Marina Viktorovna is a supplier you have just met. How do you greet her at the door?',
          replies: ['Марина, привет!', 'Добро пожаловать, Марина Викторовна!', 'Здравствуй, Марина!'],
          right: 1,
          why: 'A new business contact gets вы, name and patronymic. Привет and ты are for friends, and her first name alone is too familiar.',
        },
      },
      { say: 'Smile and keep your pace slow. A visitor in a foreign office is often tired, and a calm, unhurried host makes the whole day easier.' },
      { say: 'If she says something fast and you lose it, say so. Asking her to repeat is professional, not weak.' },
      { phrase: { text: 'Повторите, пожалуйста.', say: 'pahf-tah-REE-tyeh, pah-ZHAH-loo-stah', means: 'Please repeat that.' } },
      { speak: { text: 'Повторите, пожалуйста.', say: 'pahf-tah-REE-tyeh, pah-ZHAH-loo-stah', means: 'Please repeat that.' } },
      { say: 'A word on ethics. Her details and her company’s business are private. Do not share her deals with people who need not know, or post her photo.' },
      {
        check: {
          ask: 'You want to offer her a drink. Which is polite?',
          replies: ['Чай будешь?', 'Пей чай.', 'Хотите чай или кофе?'],
          right: 2,
          why: 'Хотите is the вы form, and the choice of two drinks is easy to answer. Будешь and Пей are ты forms for friends.',
        },
      },
      {
        say: 'After the visit, you tell your manager how it went. Keep it short, so a busy person can act on it in one minute.',
        board: {
          title: 'The handoff note',
          lines: [
            'Visitor: Marina V. Sokolova (spelling checked)',
            'Arrived 10:05, signed in, pass issued',
            'She asked for: a quiet room for a call at 2',
            'Next step: email her the agenda today',
            'Lunch: ask about food preferences first',
          ],
        },
      },
      {
        lab: {
          title: 'The reception desk',
          at: 0,
          intro: 'Come to the demonstration table. It is set up as the reception desk, with a visitor sheet, a pass and an agenda. Host Marina Viktorovna.',
          steps: [
            {
              do: 'Check the visitor sheet before she arrives',
              ask: 'How should her pass spell her name?',
              replies: ['As her passport spells it, checked with her', 'Whatever a translation app gives', 'Only her first name'],
              right: 0,
              why: 'Badges and forms use the Latin spelling in her passport. A transliteration app can give a different spelling, so confirm it.',
            },
            {
              do: 'She walks in. Greet her',
              ask: 'Which greeting is right?',
              replies: ['Привет, Марина!', 'Здравствуй!', 'Добро пожаловать, Марина Викторовна!'],
              right: 2,
              why: 'Вы, name and patronymic for a new business contact. The other two are friendly forms.',
            },
            { do: 'Offer a drink: «Хотите чай или кофе?»', see: 'She says «Чай, пожалуйста». You pour it, and she answers «Спасибо, очень приятно». Her tone shows she is at ease with your polite form.' },
            { do: 'Walk her to the meeting room and say «Прошу вас»', see: '«Прошу вас» means “please, after you.” It is a formal, gracious way to show the way and let her go first.' },
          ],
          record: 'Write the handoff note you would send your manager, in English, in five lines.',
          after: 'That is the whole job: prepare, greet by name, host, and report in one minute.',
        },
      },
      { translate: { ask: 'Write in Russian: Welcome, Marina Viktorovna!', accept: ['Добро пожаловать, Марина Викторовна!', 'Добро пожаловать, Марина Викторовна', 'Добро пожаловать Марина Викторовна', 'dobro pozhalovat, marina viktorovna', 'dobro pozhalovat marina viktorovna'], hint: 'Добро пожаловать + her name and patronymic.' } },
      { translate: { ask: 'Write in Russian: Would you like tea or coffee? (polite)', accept: ['Хотите чай или кофе?', 'Хотите чай или кофе', 'khotite chay ili kofe', 'khotite chai ili kofe'], hint: 'Хотите + чай или кофе.' } },
      {
        listen: {
          text: 'Как вы доехали?',
          ask: 'What is he asking?',
          replies: ['How was your trip?', 'Where is the station?', 'What is your name?'],
          right: 0,
          why: 'Как вы доехали is the standard question for a visitor who has just arrived. Answer with Спасибо, хорошо, or tell him a little about the trip.',
        },
      },
      {
        note: {
          prompt: 'Write your own visitor sheet for a guest: her name in two alphabets, how you address her, and the three phrases you will say first.',
          example: 'Name: Marina V. Sokolova / Марина Викторовна Соколова. Say: Добро пожаловать! Как вы доехали? Хотите чай или кофе?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Prepare a one-page visitor sheet: her name in Cyrillic and Latin, her form of address, the agenda, a pass.',
      'Greet a new business contact with вы, name and patronymic: Добро пожаловать, Марина Викторовна!',
      'Small talk first: Как вы доехали? Хотите чай или кофе? Then walk her in: Прошу вас.',
      'Report in a minute: who came, what she asked for, what happens next. Keep her business private.',
    ],
    words: [
      { term: 'визитка', means: 'business card', say: 'vee-ZEET-kah' },
      { term: 'повестка дня', means: 'agenda', say: 'pah-VYEST-kah dnya' },
      { term: 'пропуск', means: 'pass, badge', say: 'PROH-poosk' },
      { term: 'добро пожаловать', means: 'welcome', say: 'dahb-ROH pah-ZHAH-lah-vaht’' },
      { term: 'доехали', means: 'got here (travelled)', say: 'dah-YEH-khah-lee' },
      { term: 'гостья', means: 'guest, visitor (a woman)', say: 'GOHST’-ya' },
      { term: 'рад', means: 'glad (a man; a woman says рада)', say: 'raht' },
      { term: 'повторите', means: 'repeat (polite)', say: 'pahf-tah-REE-tyeh' },
      { term: 'коллега', means: 'colleague', say: 'kah-LYEH-gah' },
      { term: 'прошу вас', means: 'please, after you', say: 'proh-SHOO vahs' },
    ],
    homework: {
      deed: 'Prepare a visitor sheet and a greeting script for a Russian guest',
      how: '1. Imagine a Russian-speaking visitor (a made-up supplier, or a real friend’s relative who is coming). 2. Make a one-page sheet: name in Cyrillic and Latin, how you address her, a six-line welcome script, and a printed or written agenda. 3. Write the English handoff note for your manager for the same visit. 4. Say the script aloud once and record it on your phone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'russ302-10',
    title: 'The business email: Уважаемый …, С уважением',
    minutes: 13,
    goals: [
      'Write a short business email in Russian with the usual parts in order',
      'Ask for a price and a date politely and clearly',
      'Use spell-check and translation tools safely, and be honest about your level',
    ],
    steps: [
      {
        say: 'Добрый день. Most Russian at work is written, and business email has a fixed, formal shape. Your manager asks you to email a supplier for a price.',
        board: {
          title: 'RUSS 302 · Lesson 10: The business email',
          lines: ['The case: ask the supplier Pavel Orlov for prices', 'Subject, greeting, purpose, request, closing', 'Tools: your mail app and a Cyrillic keyboard'],
        },
      },
      { say: 'The email goes to Pavel Andreyevich Orlov. You need prices for five hundred mugs and a delivery date. It is short: five or six lines at most.' },
      {
        say: 'Here is the shape. Each part has one job, and each part is short.',
        board: {
          title: 'The shape of the email',
          lines: [
            'Тема: Запрос цен на кружки',
            'Уважаемый Павел Андреевич!',
            'One line: who you are and why you write',
            'The request, with a date',
            'Заранее благодарю. С уважением, Анна Смит',
          ],
        },
      },
      { say: 'The subject, Тема, is short and specific. Write it so the reader can find the email again in three months: what it is, and what it is about.' },
      { say: 'Greeting: Уважаемый plus name and patronymic, as in lesson six. If you do not know the patronymic, a plain Добрый день! is safe and common.' },
      { say: 'Next, one sentence on why you write. «Я пишу вам по поводу заказа» means “I am writing to you about the order.” It is a standard opener.' },
      { phrase: { text: 'Я пишу вам по поводу заказа.', say: 'ya PEE-shoo vahm pah-POH-vah-doo zah-KAH-zah', means: 'I am writing to you about the order.' } },
      { speak: { text: 'Я пишу вам по поводу заказа.', say: 'ya PEE-shoo vahm pah-POH-vah-doo zah-KAH-zah', means: 'I am writing to you about the order.' } },
      {
        say: 'Then the request. Use the soft form from lesson three, give the amount and name a date.',
        board: {
          title: 'The request',
          lines: [
            'Не могли бы вы прислать цены?',
            'Нам нужно 500 кружек до 30 июня.',
            'Пожалуйста, сообщите срок доставки.',
            'Заранее благодарю за ответ.',
          ],
        },
      },
      { phrase: { text: 'Не могли бы вы прислать цены?', say: 'nyeh mahg-LEE bih vih pris-LAHT’ TSEH-nih', means: 'Could you send the prices?' } },
      { speak: { text: 'Не могли бы вы прислать цены?', say: 'nyeh mahg-LEE bih vih pris-LAHT’ TSEH-nih', means: 'Could you send the prices?' } },
      { say: 'Dates come day first, and the month is a word: до 30 июня, “by June 30.” For a weekday say до пятницы, “by Friday.” A date makes a reply easy.' },
      { phrase: { text: 'Заранее благодарю за ответ.', say: 'zah-RAH-nyeh blah-gah-dah-RYOO zah aht-VYET', means: 'Thank you in advance for your reply.' } },
      { phrase: { text: 'С уважением, Анна Смит.', say: 's oo-vah-ZHEH-nee-yem, AH-nah smeet', means: 'Sincerely, Anna Smith.' } },
      { speak: { text: 'С уважением, Анна Смит.', say: 's oo-vah-ZHEH-nee-yem, AH-nah smeet', means: 'Sincerely, Anna Smith.' } },
      { say: 'Read the whole email aloud before you send it. Your ear catches a missing word or a wrong name faster than your eye does.' },
      {
        say: 'Now your tools. They are ordinary: your mail app, a Cyrillic keyboard and a translator. Know what each is good for.',
        board: {
          title: 'Tools and their limits',
          lines: [
            'Gmail or Outlook: add a Russian keyboard, turn on spell-check',
            'Read it aloud once before you send',
            'A translator checks your draft; it does not write it',
            'Confidential text: ask before pasting into a free tool',
            'Signature: name, company, phone',
          ],
        },
      },
      {
        check: {
          ask: 'Which subject line works best for the email?',
          replies: ['Привет!', 'Запрос цен на кружки', 'Срочно!!! Ответьте'],
          right: 1,
          why: 'A good subject says what the email is and what it is about. Привет is a friend’s greeting, and the last one sounds like a demand.',
        },
      },
      {
        check: {
          ask: 'You do not know the supplier’s patronymic. What is a safe greeting?',
          replies: ['Дорогой Павел!', 'Эй, Павел!', 'Добрый день!'],
          right: 2,
          why: 'Добрый день is polite, correct and needs no name. Дорогой and Эй are too familiar for a first business email.',
        },
      },
      { say: 'Be honest about your level. A line such as «Извините за мой русский, я ещё учусь» costs nothing and makes the reader patient with you.' },
      { say: 'And know the limit. A price request is fine. A contract, a legal term or a safety rule needs a colleague or a professional translator to check.' },
      {
        lab: {
          title: 'Build the email',
          at: 0,
          intro: 'Come to the demonstration table. The email is cut into cards. Choose the right card for each part, and build it in order.',
          steps: [
            {
              do: 'Choose the greeting for Павел Андреевич Орлов',
              ask: 'Which greeting is right?',
              replies: ['Уважаемый Павел Андреевич!', 'Уважаемая Павел Андреевич!', 'Уважаемый Орлов!'],
              right: 0,
              why: 'A man gets Уважаемый, with name and patronymic. Уважаемая is the feminine form, and the surname alone is too cold.',
            },
            {
              do: 'Choose the request',
              ask: 'Which is polite and clear?',
              replies: ['Пришлите цены!', 'Хочу цены.', 'Не могли бы вы прислать цены до пятницы?'],
              right: 2,
              why: 'The soft question plus a date is polite and easy to answer. The others are bare commands.',
            },
            { do: 'Add the thanks and the closing', see: 'Заранее благодарю за ответ. С уважением, Анна Смит. Under your name go your company and phone number, as in any business email.' },
            { do: 'Read it aloud once, then send it to yourself first', see: 'Sending to yourself shows how it looks on a phone. Check the greeting’s name and the date once more; most mistakes hide there.' },
          ],
          record: 'Write the email’s subject and its first two lines in Russian.',
          after: 'Five short parts in order, and the reader knows who you are and what to do.',
        },
      },
      { translate: { ask: 'Write in Russian: Could you send the prices?', accept: ['Не могли бы вы прислать цены?', 'Не могли бы вы прислать цены', 'ne mogli by vy prislat tseny', 'ne mogli by vy prislat ceny'], hint: 'Не могли бы вы + прислать …' } },
      { translate: { ask: 'Write in Russian: Thank you in advance for your reply.', accept: ['Заранее благодарю за ответ.', 'Заранее благодарю за ответ', 'zaranee blagodaryu za otvet'], hint: 'Заранее благодарю …' } },
      {
        listen: {
          text: 'Заранее благодарю.',
          ask: 'What is she doing?',
          replies: ['Asking for a price', 'Thanking you in advance', 'Saying goodbye for good'],
          right: 1,
          why: 'Заранее благодарю means “thank you in advance.” It often closes a request in an email.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the parts of a short Russian business email, in order?',
          look: ['тема', 'уважаемый', 'request', 'date', 'с уважением'],
          model: 'A subject line, a greeting with name and patronymic, one line on why I write, the request with a date, thanks in advance and a closing with my name. Each part is short, and the tone stays polite with вы.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A business email has five short parts: Тема, Уважаемый …, why you write, the request with a date, С уважением.',
      'Ask softly and give a date: Не могли бы вы прислать цены до пятницы? Заранее благодарю.',
      'Without the patronymic, Добрый день! is safe. Be honest about your level: Извините за мой русский.',
      'A translator checks a draft, but a contract or a legal term needs a professional or a trusted colleague.',
    ],
    words: [
      { term: 'письмо', means: 'letter, email', say: 'pees’-MOH' },
      { term: 'тема', means: 'subject', say: 'TYEH-mah' },
      { term: 'прислать', means: 'to send (a thing)', say: 'pris-LAHT’' },
      { term: 'цены', means: 'prices', say: 'TSEH-nih' },
      { term: 'заказ', means: 'order', say: 'zah-KAHS' },
      { term: 'срок', means: 'deadline, term', say: 'srok' },
      { term: 'доставка', means: 'delivery', say: 'dah-STAHF-kah' },
      { term: 'заранее', means: 'in advance', say: 'zah-RAH-nyeh-yeh' },
      { term: 'благодарю', means: 'I thank you', say: 'blah-gah-dah-RYOO' },
      { term: 'с уважением', means: 'sincerely (closing)', say: 's oo-vah-ZHEH-nee-yem' },
    ],
    homework: {
      deed: 'Write and save a Russian business email draft, and read it aloud',
      how: '1. Pick a pretend order (mugs, books, tickets). 2. Add a Russian keyboard to your computer or phone. 3. In your mail app write a draft with a subject, greeting, one line of purpose, a request with a date, thanks and a closing. 4. Leave it as a draft, or send it only to yourself or a friend who reads Russian. 5. Read it aloud once and take a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'russ302-11',
    title: 'On the phone: helping a Russian-speaking caller',
    minutes: 13,
    goals: [
      'Run a call in four moves: greet, slow down, check, hand off',
      'Take down a name by spelling it out with names for letters',
      'Say honestly what you cannot do, and pass the caller on',
    ],
    steps: [
      {
        say: 'Алло, добрый день. A phone call has no faces and no pointing, so words must be clear. A guest of a small hotel calls the desk in Russian.',
        board: {
          title: 'RUSS 302 · Lesson 11: On the phone',
          lines: ['The case: Mr. Kuznetsov calls the hotel desk', 'Greet, slow down, check, hand off', 'Tools: a call log and a pen'],
        },
      },
      { say: 'The caller is Oleg Nikolayevich Kuznetsov. You know some Russian, not a lot. Your job: find out what he needs and get him to the right person.' },
      {
        say: 'Four moves carry almost any call. Learn them in order.',
        board: {
          title: 'Four moves',
          lines: [
            '1 Greet and ask: Чем могу вам помочь?',
            '2 Slow him down: Говорите, пожалуйста, медленнее.',
            '3 Check: Повторите, пожалуйста. Как пишется …?',
            '4 Confirm and hand off: Одну минуту, пожалуйста.',
          ],
        },
      },
      { phrase: { text: 'Здравствуйте! Чем могу вам помочь?', say: 'ZDRAHST-vooy-tyeh! chyem mah-GOO vahm pah-MOHCH’', means: 'Hello! How can I help you?' } },
      { speak: { text: 'Здравствуйте! Чем могу вам помочь?', say: 'ZDRAHST-vooy-tyeh! chyem mah-GOO vahm pah-MOHCH’', means: 'Hello! How can I help you?' } },
      { phrase: { text: 'Говорите, пожалуйста, медленнее.', say: 'gah-vah-REE-tyeh, pah-ZHAH-loo-stah, MYEHD-lyeh-nyeh-yeh', means: 'Please speak more slowly.' } },
      { speak: { text: 'Говорите, пожалуйста, медленнее.', say: 'gah-vah-REE-tyeh, pah-ZHAH-loo-stah, MYEHD-lyeh-nyeh-yeh', means: 'Please speak more slowly.' } },
      { say: 'Names are the hard part by phone. Ask for the spelling, and expect the caller to spell with names, as Russians do: Анна for А, Борис for Б.' },
      {
        say: 'This is one common set. You do not need all of it; learn to hear the pattern.',
        board: {
          title: 'Spelling with names',
          lines: [
            'А — Анна · Б — Борис · В — Василий',
            'Г — Григорий · Д — Дмитрий · Е — Елена',
            'К — Константин · Н — Николай · О — Ольга',
            'С — Сергей · Т — Татьяна · Я — Яков',
            'Ask: По буквам, пожалуйста. — Spell it, please.',
          ],
        },
      },
      { phrase: { text: 'Как пишется ваша фамилия?', say: 'kahk PEE-shet-sya VAH-shah fah-MEE-lee-yah', means: 'How is your last name spelled?' } },
      { say: 'Numbers need care too. Read phone numbers back in pairs. And in Russia dates run day first: 03.04 is the third of April, not March fourth.' },
      { say: 'Always confirm. Read the name, the phone and the date back to him: «Давайте проверим». Most phone mistakes are caught in those ten seconds.' },
      { phrase: { text: 'Одну минуту, пожалуйста.', say: 'ahd-NOO mee-NOO-too, pah-ZHAH-loo-stah', means: 'One minute, please.' } },
      { speak: { text: 'Одну минуту, пожалуйста.', say: 'ahd-NOO mee-NOO-too, pah-ZHAH-loo-stah', means: 'One minute, please.' } },
      { say: 'Keep your voice warm and slow on the phone. A calm “one minute” tells a worried caller that someone is on it.' },
      {
        check: {
          ask: 'The caller speaks very fast. What do you say?',
          replies: ['Говорите, пожалуйста, медленнее.', 'Не понимаю. До свидания.', 'Говори медленнее!'],
          right: 0,
          why: 'Говорите is the вы command, and пожалуйста keeps it soft. Hanging up helps no one, and Говори is a ты form.',
        },
      },
      { say: 'Now honesty. If you cannot follow, say so, and pass him on. You say that you speak a little, and that a colleague who speaks Russian will help.' },
      { phrase: { text: 'Я соединю вас с коллегой, который говорит по-русски.', say: 'ya sah-yeh-dee-NYOO vahs s kah-LYEH-goy, kah-TOH-rihy gah-vah-REET pah-ROOS-kee', means: 'I will connect you with a colleague who speaks Russian.' } },
      { say: 'Do not guess about money, safety or health. A pause costs seconds, and a wrong guess can cost much more.' },
      { say: 'If a caller describes an emergency, such as a fire or an injury, call emergency services at once and get a colleague. Never test your Russian then.' },
      {
        check: {
          ask: 'The caller says a guest has fallen and is hurt. What do you do?',
          replies: ['Try to help in Russian yourself', 'Call emergency services right away and get a colleague', 'Ask him to call back later'],
          right: 1,
          why: 'An injury is an emergency. Call for help at once and bring a colleague who can speak with him. Do not wait, and do not rely on a learner’s Russian.',
        },
      },
      {
        say: 'Last, write it down. A call log lets the next person pick up where you stopped, in English if that is the team’s language.',
        board: {
          title: 'The call log',
          lines: [
            'Caller: Oleg N. Kuznetsov (spelled by letters)',
            'Language: Russian; understands a little English',
            'Needs: change booking to 12 June',
            'Phone: read back in pairs, confirmed',
            'Passed to: Elena (Russian) at 14:20',
          ],
        },
      },
      {
        lab: {
          title: 'Take the call',
          at: 0,
          intro: 'Come to the demonstration table. A desk phone and a call log are set out. A caller begins in Russian. Run the call.',
          steps: [
            {
              do: 'Pick up and give your first line',
              ask: 'What do you say?',
              replies: ['Кто это?', 'Здравствуйте! Чем могу вам помочь?', 'Говорите!'],
              right: 1,
              why: 'A greeting and an offer of help set a calm tone. Кто это and Говорите sound abrupt on a business line.',
            },
            { do: 'He says «Кузнецов». Ask him to spell it by letters', see: 'You say «По буквам, пожалуйста». He spells with names, and you write down each letter as you hear it. Then you read the letters back so he can say yes or correct you.' },
            {
              do: 'He says «Н — Николай, О — Ольга». You hear it',
              ask: 'Which two letters did he give?',
              replies: ['К, О', 'Н, Ю', 'Н, О'],
              right: 2,
              why: 'Николай stands for Н, and Ольга for О. Hearing the name behind the letter is the whole trick.',
            },
            { do: 'He asks for what you cannot do. Say you will connect him', see: 'You say «Одну минуту, пожалуйста. Я соединю вас с коллегой». You write the handoff in your log and pass the call on.' },
          ],
          record: 'Write the call log for an imagined caller in English, in five lines.',
          after: 'Greet, slow down, check, hand off, and write it down. That is the whole call.',
        },
      },
      {
        check: {
          ask: 'You need to be sure of a spelling over the phone. What do you ask?',
          replies: ['Нет.', 'Угадаю сам.', 'По буквам, пожалуйста.'],
          right: 2,
          why: 'По буквам, пожалуйста, asks him to spell letter by letter. Guessing is how names end up wrong on forms.',
        },
      },
      { translate: { ask: 'Write in Russian: Please speak more slowly.', accept: ['Говорите, пожалуйста, медленнее.', 'Говорите пожалуйста медленнее', 'Говорите медленнее, пожалуйста', 'govorite pozhaluysta medlennee', 'govorite medlennee pozhaluysta'], hint: 'Говорите + медленнее.' } },
      { translate: { ask: 'Write in Russian: One minute, please.', accept: ['Одну минуту, пожалуйста.', 'Одну минуту, пожалуйста', 'Одну минуту', 'odnu minutu pozhaluysta', 'odnu minutu'], hint: 'Одну + минуту …' } },
      {
        listen: {
          text: 'Как пишется ваша фамилия?',
          ask: 'What does she ask?',
          replies: ['How is your last name spelled?', 'Where do you work?', 'What time is it?'],
          right: 0,
          why: 'Как пишется means “how is it written.” It is the question every desk asks. Answer by spelling with names for the letters.',
        },
      },
      {
        note: {
          prompt: 'Write the four moves of a call in your own words, and the one thing you will never guess at.',
          example: 'Greet, slow down, check and confirm, hand off. I will not guess about money, safety or health.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Four moves for a call: greet and ask (Чем могу помочь?), slow down, check and confirm, hand off.',
      'Spell names with names for letters: Н — Николай, О — Ольга. Ask: По буквам, пожалуйста.',
      'Be honest: Я соединю вас с коллегой, который говорит по-русски. Never guess about money, safety or health.',
      'An emergency is for emergency services and a colleague. Write a call log so the next person can start there.',
    ],
    words: [
      { term: 'алло', means: 'hello (on the phone)', say: 'ah-LOH' },
      { term: 'помочь', means: 'to help', say: 'pah-MOHCH’' },
      { term: 'медленнее', means: 'more slowly', say: 'MYEHD-lyeh-nyeh-yeh' },
      { term: 'пишется', means: 'is written, is spelled', say: 'PEE-shet-sya' },
      { term: 'фамилия', means: 'last name', say: 'fah-MEE-lee-yah' },
      { term: 'по буквам', means: 'letter by letter', say: 'pah BOOK-vahm' },
      { term: 'минуту', means: 'a minute', say: 'mee-NOO-too' },
      { term: 'соединю', means: 'I will connect', say: 'sah-yeh-dee-NYOO' },
      { term: 'проверим', means: 'we will check', say: 'prah-VYEH-reem' },
      { term: 'номер', means: 'number', say: 'NOH-myehr' },
    ],
    homework: {
      deed: 'Rehearse a Russian desk call aloud and write the call log',
      how: '1. Write a short script of a call: the caller’s lines and yours, using the four moves. 2. Play both parts aloud and record yourself on your phone. 3. Write a call-log note in English for the imagined caller. 4. Spell your own last name aloud with Russian names for the letters and keep the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'russ302-12',
    title: 'Knowing your limits: when to call an interpreter',
    minutes: 13,
    goals: [
      'Tell what a learner can do at work in Russian and what needs a professional',
      'Say the limit kindly in Russian and in English',
      'Hand your manager a reply with a next step, not just a no',
    ],
    steps: [
      {
        say: 'Добрый день. A conversation class makes you good at greeting and hosting. It does not make you a translator. Know where your Russian stops.',
        board: {
          title: 'RUSS 302 · Lesson 12: Your limits',
          lines: ['The case: two requests on Monday morning', 'What you can do, and what needs a professional', 'How to say the limit and offer the next step'],
        },
      },
      { say: 'On Monday your manager says: “You study Russian. Can you translate this two-page lease, and interpret at a clinic visit for Mrs. Zinaida Belova?”' },
      {
        say: 'Sort the two requests, and the things you can honestly do, into two groups.',
        board: {
          title: 'Two kinds of help',
          lines: [
            'You can: greet, welcome, point, find the right person',
            'You can: read a sign, a form’s headings, a name',
            'You should not: translate a lease or contract',
            'You should not: interpret at a clinic or in court',
            'Ask: who is the qualified person for this?',
          ],
        },
      },
      { say: 'Why? A lease binds people, and one wrong word can cost real money. A wrong medical word can hurt someone. Professionals are trained for exactly this.' },
      { say: 'They also follow codes: be accurate, stay impartial, keep private things private. A learner, however keen, is not trained in those codes.' },
      { say: 'In the U.S., hospitals, courts and many agencies are expected to use qualified interpreters, not family or children. Check your workplace’s policy.' },
      { phrase: { text: 'Я не профессиональный переводчик.', say: 'ya nyeh prah-fyeh-see-ah-NAHL’-nihy pyeh-ryeh-VOHD-cheek', means: 'I am not a professional interpreter.' } },
      { speak: { text: 'Я не профессиональный переводчик.', say: 'ya nyeh prah-fyeh-see-ah-NAHL’-nihy pyeh-ryeh-VOHD-cheek', means: 'I am not a professional interpreter.' } },
      { phrase: { text: 'Я постараюсь помочь.', say: 'ya pah-stah-RYAH-soos’ pah-MOHCH’', means: 'I will try to help.' } },
      { speak: { text: 'Я постараюсь помочь.', say: 'ya pah-stah-RYAH-soos’ pah-MOHCH’', means: 'I will try to help.' } },
      { say: 'Say the limit kindly and offer something real. To a visitor who needs more than you can give, you can say that you will help find the right person.' },
      { phrase: { text: 'Давайте найдём переводчика.', say: 'dah-VAI-tyeh nai-DYOM pyeh-ryeh-VOHD-chee-kah', means: 'Let us find an interpreter.' } },
      { phrase: { text: 'Мне нужен переводчик.', say: 'mnyeh NOO-zhehn pyeh-ryeh-VOHD-cheek', means: 'I need an interpreter.' } },
      { speak: { text: 'Давайте найдём переводчика.', say: 'dah-VAI-tyeh nai-DYOM pyeh-ryeh-VOHD-chee-kah', means: 'Let us find an interpreter.' } },
      { say: 'If someone says Мне нужен переводчик, take it seriously. It is a request for help you can act on by finding the right person fast.' },
      {
        say: 'Know the real tools of this trade. They are simple and findable.',
        board: {
          title: 'Where professionals come from',
          lines: [
            'A phone interpreter line (hospitals and firms use them)',
            'A certified translator for documents',
            'Directory: American Translators Association',
            'Your workplace may have a language-access policy',
            'Machine translation: a rough look at a sign only',
          ],
        },
      },
      { say: 'Keep a short list at your desk: the phone line, the directory and your manager’s name. In a hurry you will not remember them.' },
      {
        check: {
          ask: 'Your manager asks you to translate a lease. What is the best answer?',
          replies: ['Sure, I will do it with an app', 'I cannot certify it; a certified translator should, and I will find one', 'Ask the tenant’s child to read it'],
          right: 1,
          why: 'A lease needs an accurate, accountable translation. Offering to find the right person is a real next step, which an app or a child is not.',
        },
      },
      { say: 'Mark a rough reading as rough. If you read a sign or note for a colleague, say: “This is a quick reading, not checked.” Then nobody leans on it.' },
      {
        check: {
          ask: 'A patient’s teenage son offers to interpret at the clinic. What is the best move?',
          replies: ['Accept; he is family', 'Book a qualified interpreter', 'Skip the visit'],
          right: 1,
          why: 'A qualified interpreter is accurate and neutral, and a child should not carry a medical conversation. The clinic should book one.',
        },
      },
      {
        say: 'How you say it matters. Not “I can’t,” but “here is what I can do, and here is what the rest needs.” A manager wants a next step.',
        board: {
          title: 'The reply to your manager',
          lines: [
            'I can greet and welcome Mrs. Belova in Russian.',
            'The lease needs a certified translator.',
            'The clinic should book a qualified interpreter.',
            'I will find the phone line and a directory today.',
            'Who approves the cost?',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the requests',
          at: 0,
          intro: 'Come to the demonstration table. Three task cards lie on it. Decide who should do each, and write your reply.',
          steps: [
            {
              do: 'Read card 1: greet a visitor in the lobby',
              ask: 'Whose job is it?',
              replies: ['Yours, within your Russian', 'A lawyer’s', 'Nobody’s'],
              right: 0,
              why: 'A welcome in plain words is exactly what a learner can do well. Keep it simple and friendly.',
            },
            {
              do: 'Read card 2: translate the two-page lease',
              ask: 'Who should do it?',
              replies: ['You, with a dictionary', 'The visitor’s friend', 'A certified translator'],
              right: 2,
              why: 'A document that binds people needs a certified, accountable translator. Your offer: find one and brief them.',
            },
            {
              do: 'Read card 3: interpret at the clinic',
              ask: 'Who should do it?',
              replies: ['A child of the patient', 'A qualified medical interpreter', 'You, since you have studied'],
              right: 1,
              why: 'Medical interpreting is a trained skill with a code. The clinic should book a qualified person, in person or by phone.',
            },
            { do: 'Write your reply to your manager', see: 'Start with what you can do. Then the two limits, each with a next step. End with a question for your manager, such as who approves the cost.' },
          ],
          record: 'Write the three-sentence reply you would send your manager, in English.',
          after: 'Naming a limit and a next step is what a trusted colleague does.',
        },
      },
      { translate: { ask: 'Write in Russian: I am not a professional interpreter.', accept: ['Я не профессиональный переводчик.', 'Я не профессиональный переводчик', 'ya ne professionalnyy perevodchik', 'ya ne professionalny perevodchik'], hint: 'Я не + профессиональный …' } },
      { translate: { ask: 'Write in Russian: Let us find an interpreter.', accept: ['Давайте найдём переводчика.', 'Давайте найдем переводчика', 'Давайте найдём переводчика', 'davayte naydyom perevodchika', 'davayte naydem perevodchika'], hint: 'Давайте + найдём …' } },
      {
        listen: {
          text: 'Мне нужен переводчик.',
          ask: 'What does she need?',
          replies: ['An interpreter', 'A taxi', 'A doctor'],
          right: 0,
          why: 'Мне нужен переводчик means “I need an interpreter.” That is a request you should take seriously and act on.',
        },
      },
      {
        note: {
          prompt: 'Write the short reply you would send a manager who asks you to translate a contract: what you can do, what you cannot, the next step.',
          example: 'I can welcome the client in Russian. The contract needs a certified translator. I will look up one today.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A learner can greet, welcome, point and find the right person. A lease, a contract or a clinic visit needs a qualified professional.',
      'Say the limit kindly: Я не профессиональный переводчик. Я постараюсь помочь. Давайте найдём переводчика.',
      'In the U.S., hospitals and courts are expected to use qualified interpreters, not family or children. Check your workplace policy.',
      'Reply to a manager with what you can do, the limit and the next step. Mark a rough reading as rough.',
    ],
    words: [
      { term: 'переводчик', means: 'interpreter, translator', say: 'pyeh-ryeh-VOHD-cheek' },
      { term: 'перевод', means: 'translation', say: 'pyeh-ryeh-VOHT' },
      { term: 'профессиональный', means: 'professional', say: 'prah-fyeh-see-ah-NAHL’-nihy' },
      { term: 'постараюсь', means: 'I will try', say: 'pah-stah-RYAH-soos’' },
      { term: 'договор', means: 'contract, agreement', say: 'dah-gah-VOHR' },
      { term: 'найдём', means: 'we will find', say: 'nai-DYOM' },
      { term: 'нужен', means: 'needed (мне нужен переводчик: I need an interpreter)', say: 'NOO-zhehn' },
      { term: 'врач', means: 'doctor', say: 'vrahch' },
      { term: 'точный', means: 'exact, accurate', say: 'TOHCH-nihy' },
      { term: 'ответственность', means: 'responsibility', say: 'aht-VYET-stvyehn-nahst’' },
    ],
    homework: {
      deed: 'Find real language help and write a one-page language help sheet',
      how: '1. Look up the American Translators Association directory and learn how to search for a Russian translator. 2. Find out whether a hospital or city office near you offers interpreter services, and note what they say. 3. Write one page: what you can do in Russian at work, what you will pass on, and the three phrases you will use. 4. Do not contact anyone on behalf of a real client.',
      link: 'https://www.atanet.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'russ302-13',
    title: 'Your project, step one: plan a Russian welcome scene',
    minutes: 13,
    goals: [
      'Choose a scene and a cast, and settle the ты / вы register for it',
      'Lay out a beat list and a success checklist before you write a word',
      'Plan four sittings and where your feedback will come from',
    ],
    steps: [
      {
        say: 'Добро пожаловать в проект. For four lessons you build one thing and keep it: a two-minute spoken scene, with a script and a one-page cheat card.',
        board: {
          title: 'RUSS 302 · Lesson 13: Plan it',
          lines: ['13 Plan · 14 Do · 15 Improve · 16 Show', 'You keep: a script, a recording, a cheat card', 'Each lesson’s homework is that step, done in real life'],
        },
      },
      { say: 'The project: a scene in which you are a guest at a Russian-speaking friend’s table, or the host of a Russian-speaking visitor. You choose which.' },
      { say: 'Why a scene? Because it uses everything from this class at once: ты or вы, names, soft requests, table manners, and the sound of your own voice.' },
      {
        say: 'First, what must be in it. This list is your contract with yourself.',
        board: {
          title: 'The scene must have',
          lines: [
            'Two people, named; name and patronymic if вы',
            'One register, held in every line',
            'One layered request and its answer',
            'One compliment and one kind no',
            'One toast, one thank-you, one goodbye',
          ],
        },
      },
      { say: 'Step one is the cast. Who are the two people? Their ages, how they know each other, where they are. The relationship decides ты or вы.' },
      {
        say: 'Here is a cast card. Copy its shape for your own scene.',
        board: {
          title: 'A cast card',
          lines: [
            'Me: a student, 20',
            'Her: Нина Петровна, a friend’s grandmother, 70',
            'Place: her kitchen; tea at six',
            'Register: вы (she is older and new to me)',
            'Switch to ты? Only if she offers.',
          ],
        },
      },
      { phrase: { text: 'Нина Петровна, это вам!', say: 'NEE-nah pyet-ROHV-nah, EH-tah vahm', means: 'Nina Petrovna, this is for you!' } },
      { phrase: { text: 'Проходите, пожалуйста.', say: 'prah-khah-DEE-tyeh, pah-ZHAH-loo-stah', means: 'Please come in.' } },
      { speak: { text: 'Проходите, пожалуйста.', say: 'prah-khah-DEE-tyeh, pah-ZHAH-loo-stah', means: 'Please come in.' } },
      { say: 'Step two is the beat list. A beat is one exchange, a line from each side. Six to eight beats make about two minutes of talk.' },
      {
        say: 'Write your beats short, as headings. The lines come tomorrow.',
        board: {
          title: 'A beat list',
          lines: [
            '1 Door: Проходите. / Здравствуйте, Нина Петровна!',
            '2 Gift: Это вам! / Не стоило!',
            '3 Seat and request: Вы не против, если я …?',
            '4 Tea, then a compliment on the home',
            '5 Toast, a kind no to more food, thanks, leaving',
          ],
        },
      },
      { phrase: { text: 'Угощайтесь, пожалуйста.', say: 'oo-gah-SHCHAI-tyes’, pah-ZHAH-loo-stah', means: 'Please help yourself.' } },
      { phrase: { text: 'Не стоило!', say: 'nyeh STOH-ee-lah', means: 'You should not have!' } },
      { speak: { text: 'Угощайтесь, пожалуйста.', say: 'oo-gah-SHCHAI-tyes’, pah-ZHAH-loo-stah', means: 'Please help yourself.' } },
      { speak: { text: 'Нина Петровна, это вам!', say: 'NEE-nah pyet-ROHV-nah, EH-tah vahm', means: 'Nina Petrovna, this is for you!' } },
      { say: 'Step three: decide now how you will know the scene is good. A checklist written before you start keeps you honest when you are tired of it.' },
      {
        say: 'Here is a checklist that fits this class. Change it to suit your scene, but keep it short.',
        board: {
          title: 'My success checklist',
          lines: [
            'Register held in every line',
            'Name and patronymic right, stress right',
            'A soft form in the request',
            'A request and a no both answered kindly',
            'About two minutes, said clearly',
          ],
        },
      },
      { say: 'Step four is time. You have four sittings of twenty to forty-five minutes. Put the next three in your calendar now. A date makes it real.' },
      { say: 'Where does feedback come from? Best is a real Russian speaker: a friend, a language partner, a university Russian club or a tutor. Plan for it now.' },
      { say: 'Stay safe when you ask. Share only the recording, never your address, school or phone number, and use a platform or a public place you trust.' },
      {
        check: {
          ask: 'Your hostess is Нина Петровна, a woman of 70 you have just met. Which register does your scene use?',
          replies: ['Ты, to be friendly', 'Вы, until she offers ты', 'Ты by day and вы by night'],
          right: 1,
          why: 'An older person you have just met gets вы. The switch is hers to offer, and your scene should hold вы in every line until she does.',
        },
      },
      {
        check: {
          ask: 'Which is a good beat for the scene?',
          replies: ['Reading a grammar rule aloud', 'Counting to ten in Russian', 'Handing over flowers and saying Это вам!'],
          right: 2,
          why: 'A beat is a real exchange between two people. Handing over a gift is natural and uses names and register. A rule or a count is not a conversation.',
        },
      },
      {
        check: {
          ask: 'Why write a success checklist before you start?',
          replies: ['To know when the project is good enough', 'To make the scene longer', 'To skip the feedback'],
          right: 0,
          why: 'A checklist fixed in advance lets you judge your own work fairly, and tells you when to stop polishing.',
        },
      },
      {
        lab: {
          title: 'Plan at the samovar',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has cleared a corner for your plan. Choose, set and list, as a real planner would.',
          steps: [
            {
              do: 'Choose your scene',
              ask: 'Which scene fits the checklist best?',
              replies: ['A kitchen visit with a gift, a request and a toast', 'A list of ten verbs', 'A talk only about the weather'],
              right: 0,
              why: 'A visit has a gift, a request, a toast, a no and a goodbye, which are all on the checklist. A list or one topic is too thin.',
            },
            {
              do: 'Set the register',
              ask: 'You are 20; the hostess is 70 and new to you. Which?',
              replies: ['Ты', 'Вы', 'Only her first name'],
              right: 1,
              why: 'Вы with name and patronymic, held in every line. Your first sentence sets the register for the whole scene.',
            },
            { do: 'Write your beat list: eight short headings', see: 'Each heading is one exchange: door, gift, seat, tea, compliment, request, toast, goodbye. You can count the minutes at about fifteen seconds a beat.' },
            { do: 'Write your checklist and book your sittings', see: 'Five items, in your own words. Three dates in your calendar. Name one person who will listen to your recording on the fourth day.' },
          ],
          record: 'Write your cast card in five lines: you, her or him, place, register, switch.',
          after: 'A plan this small is enough. Tomorrow the lines come easily because the beats are set.',
        },
      },
      { translate: { ask: 'Write in Russian: Nina Petrovna, this is for you!', accept: ['Нина Петровна, это вам!', 'Нина Петровна, это вам', 'Нина Петровна это вам', 'nina petrovna, eto vam', 'nina petrovna eto vam'], hint: 'Name and patronymic, then это вам.' } },
      { translate: { ask: 'Write in Russian: Please come in. (polite)', accept: ['Проходите, пожалуйста.', 'Проходите, пожалуйста', 'Проходите', 'prokhodite, pozhaluysta', 'prokhodite pozhaluysta', 'prokhodite'], hint: 'The вы command of проходить, “come through.”' } },
      {
        listen: {
          text: 'Угощайтесь, пожалуйста.',
          ask: 'What is she offering?',
          replies: ['Please help yourself', 'Please leave now', 'Please pay'],
          right: 0,
          why: 'Угощайтесь means “help yourself,” the host’s urging. A guest takes a little, thanks her, and says it is good.',
        },
      },
      {
        note: {
          prompt: 'Write your cast card: you, the other person, the place, the register (ты or вы) and when you will switch, if ever.',
          example: 'Me: a student. Her: Нина Петровна, 70. Her kitchen. Вы, until she offers ты.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a two-minute scene with a script, a recording and a cheat card, and each lesson’s homework is one step of it.',
      'Plan in four moves: the cast and register, a beat list of six to eight exchanges, a success checklist, four sittings.',
      'The relationship decides ты or вы, and one register is held in every line.',
      'Plan feedback now: a real Russian speaker if you can, sharing only the recording.',
    ],
    words: [
      { term: 'сцена', means: 'scene', say: 'TSEH-nah' },
      { term: 'диалог', means: 'dialogue', say: 'dee-ah-LOHK' },
      { term: 'реплика', means: 'a line, a remark in a dialogue', say: 'RYEHP-lee-kah' },
      { term: 'подарок', means: 'gift', say: 'pah-DAH-rahk' },
      { term: 'проходите', means: 'come in (polite)', say: 'prah-khah-DEE-tyeh' },
      { term: 'садитесь', means: 'sit down (polite)', say: 'sah-DEE-tyes’' },
      { term: 'угощайтесь', means: 'help yourself', say: 'oo-gah-SHCHAI-tyes’' },
      { term: 'список', means: 'list', say: 'SPEE-sahk' },
      { term: 'шаг', means: 'step', say: 'shahk' },
      { term: 'запись', means: 'recording, record', say: 'ZAH-pees’' },
    ],
    homework: {
      deed: 'Write your project plan: cast card, beat list, checklist, dates',
      how: '1. Write your cast card (you, the other person, place, register). 2. List six to eight beats as short headings. 3. Write a five-item success checklist. 4. Put three more work sessions in your calendar and name who will give you feedback (a Russian-speaking friend, a club, a language-exchange partner or a tutor), or note that you will compare with native recordings. 5. Save it all as one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'russ302-14',
    title: 'Your project, step two: write the script and record take one',
    minutes: 13,
    goals: [
      'Write twelve to sixteen lines of your scene, one breath each, with the stress marked',
      'Build the script from phrases you already know',
      'Record the whole scene once on your phone',
    ],
    steps: [
      {
        say: 'Здравствуйте. Today you write the scene and record the first take. A full first version is better than a perfect half.',
        board: {
          title: 'RUSS 302 · Lesson 14: Do it',
          lines: ['Write the script from your beat list', 'Mark the stress on every long word', 'Record the whole scene once'],
        },
      },
      { say: 'Use a simple layout. Each line has the speaker, the Russian words and, in brackets, what they mean. It keeps both parts clear when you read aloud.' },
      {
        say: 'Here is the layout, with one exchange from the doorway.',
        board: {
          title: 'The script layout',
          lines: [
            'Нина Петровна: Проходите, пожалуйста!',
            'Me: Нина Петровна, это вам! (This is for you!)',
            'Нина Петровна: Не стоило! (You shouldn’t have!)',
            'One breath a line; twelve to sixteen lines',
            'Both parts are yours to write',
          ],
        },
      },
      { say: 'Borrow, do not invent. Take phrases from units one to three and the lab cards. Every phrase you already know is one you will say well.' },
      { say: 'Add at most one new thing, such as one new compliment. Your scene should be at the edge of what you can say, not far beyond it.' },
      {
        say: 'Check each line against your checklist as you write it. A line that fails is cheaper to fix now than after recording.',
        board: {
          title: 'The line check',
          lines: ['Register: ты or вы, the same as the line before', 'Names: name and patronymic right', 'Request: a soft form, not a bare command', 'Length: one breath'],
        },
      },
      { say: 'Mark the stress with an accent: проходИте, Петровна. Russian stress cannot be guessed, and it changes how a word sounds, so mark it in the script.' },
      { phrase: { text: 'Проходите, садитесь!', say: 'prah-khah-DEE-tyeh, sah-DEE-tyes’', means: 'Come in, sit down!' } },
      { phrase: { text: 'За ваше здоровье!', say: 'zah VAH-sheh zdah-ROHV’-yeh', means: 'To your health!' } },
      { speak: { text: 'За ваше здоровье!', say: 'zah VAH-sheh zdah-ROHV’-yeh', means: 'To your health!' } },
      { say: 'Write the toast and the thank-you lines last. They are short and you already know them, so they are an easy win at the end of a sitting.' },
      { speak: { text: 'Проходите, садитесь!', say: 'prah-khah-DEE-tyeh, sah-DEE-tyes’', means: 'Come in, sit down!' } },
      {
        say: 'Now the recording. Your phone’s voice recorder is enough. These habits make the sound clear.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room; the phone a hand’s width from your mouth',
            'Say each line alone first, slowly',
            'Say each name slowly and clearly',
            'Then record the whole scene once, without stopping',
            'Save it as scene-take1 with the date',
          ],
        },
      },
      { say: 'For sounds you are unsure of, use a real voice. Wiktionary entries often have native audio, and Forvo collects words said by native speakers.' },
      { say: 'Aim to be understood, not to lose your accent. A Russian listener forgives an accent. A wrong name, or a ты where вы belongs, is what they notice.' },
      { say: 'If a line will not come, shorten it. Simple and correct beats long and wrong, and a short line is easier to say with warmth.' },
      { phrase: { text: 'Спасибо, всё было очень вкусно.', say: 'spah-SEE-bah, vsyoh BIH-lah OH-chyen’ FKOOS-nah', means: 'Thank you, it was all very tasty.' } },
      { phrase: { text: 'Не стоило!', say: 'nyeh STOH-ee-lah', means: 'You should not have!' } },
      { speak: { text: 'Спасибо, всё было очень вкусно.', say: 'spah-SEE-bah, vsyoh BIH-lah OH-chyen’ FKOOS-nah', means: 'Thank you, it was all very tasty.' } },
      {
        check: {
          ask: 'Which line is easiest to say well on a first take?',
          replies: ['A long line copied from a text', 'A short line made of words you know', 'A line with a grammar form you just met'],
          right: 1,
          why: 'Short lines of known words come out clear and warm. New grammar and long lines are where the stumbles and wrong endings come from.',
        },
      },
      {
        check: {
          ask: 'Why mark the stress in the script?',
          replies: ['Because Russian stress is not predictable and changes the sound', 'Because it makes the line longer', 'Because stress marks are for poems only'],
          right: 0,
          why: 'Russian stress falls on different syllables in different words, so you cannot guess it. A mark in the script keeps you from guessing aloud.',
        },
      },
      {
        check: {
          ask: 'Your script has «Вы не против, если я сяду?» and «Ты хочешь чаю?» to the same hostess. What is wrong?',
          replies: ['Nothing, it is fine', 'Both lines are bad grammar', 'The register is mixed; use вы in both'],
          right: 2,
          why: 'One scene, one register. The second line slips into ты with a hostess who gets вы: Хотите чаю? would match the first.',
        },
      },
      {
        lab: {
          title: 'Read it aloud on the train',
          at: 2,
          intro: 'Come to the train compartment. Kostya will be your audience while you read your script aloud for the first time.',
          steps: [
            {
              do: 'Read your first line aloud to Kostya',
              ask: 'Which delivery works best?',
              replies: ['Slow, with the stress marked', 'Fast and flat', 'In a whisper'],
              right: 0,
              why: 'A slow, clear read lets the listener catch each word. Speed comes later, from familiarity, not from rushing.',
            },
            { do: 'Kostya hears a ты in a вы scene and raises an eyebrow', see: 'He does not say a word, but you see it. That is the kind of slip a Russian ear catches at once, and the reason you checked the register line by line.' },
            { do: 'Say the whole scene once, from beginning to end', see: 'You stumble twice and keep going. That is right: the first take is for finding the weak spots, not for being perfect.' },
            { do: 'Listen back and mark two spots you want to fix', see: 'Two marks are enough. Tomorrow’s lesson turns those marks into a fix list, with a real listener’s help.' },
          ],
          record: 'Write the two lines of your scene that you stumbled on, and what you will change.',
          after: 'The first take is done. It is your baseline, and the next one will be better.',
        },
      },
      { translate: { ask: 'Write in Russian: Please come in and sit down. (polite)', accept: ['Проходите, садитесь!', 'Проходите, садитесь', 'Проходите, пожалуйста, садитесь', 'Проходите садитесь', 'prokhodite, sadites', 'prokhodite sadites', 'prokhodite, pozhaluysta, sadites'], hint: 'Проходите + садитесь.' } },
      { translate: { ask: 'Write in Russian: Please help yourself. (polite)', accept: ['Угощайтесь, пожалуйста.', 'Угощайтесь, пожалуйста', 'Угощайтесь', 'ugoshchaytes, pozhaluysta', 'ugoshchaytes pozhaluysta', 'ugoshchaytes'], hint: 'The вы command of угощаться, “treat yourself.”' } },
      {
        listen: {
          text: 'Проходите, садитесь!',
          ask: 'What is she inviting him to do?',
          replies: ['Come in and sit down', 'Wait outside', 'Pay at the door'],
          right: 0,
          why: 'Проходите is “come in,” and садитесь is “sit down.” Both are polite commands in the вы form.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did you decide which lines to write and which to leave out?',
          look: ['know', 'phrases', 'short', 'checklist'],
          model: 'I took phrases I already know from the units, kept each line to one breath, and checked every line against my checklist: register, names and soft forms. I left out anything that was far beyond what I can say well.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write the script from your beat list: speaker, Russian words, a brief English meaning, twelve to sixteen lines.',
      'Borrow phrases you know, add at most one new thing, and check every line against your checklist.',
      'Mark the stress in the script, because Russian stress cannot be guessed. Use Wiktionary or Forvo for the sound.',
      'Record the whole scene once, slowly and clearly. Take one is your baseline, not your best.',
    ],
    words: [
      { term: 'сценарий', means: 'script, scenario', say: 'tsyeh-NAH-ree-ee' },
      { term: 'ударение', means: 'stress (on a syllable)', say: 'oo-dah-RYEH-nee-yeh' },
      { term: 'произношение', means: 'pronunciation', say: 'prah-eez-nah-SHEH-nee-yeh' },
      { term: 'записать', means: 'to record, write down', say: 'zah-pee-SAHT’' },
      { term: 'голос', means: 'voice', say: 'GOH-lahs' },
      { term: 'не стоило', means: 'you should not have', say: 'nyeh STOH-ee-lah' },
      { term: 'вкусно', means: 'tasty', say: 'FKOOS-nah' },
      { term: 'медленно', means: 'slowly', say: 'MYEHD-lyehn-nah' },
      { term: 'ясно', means: 'clearly', say: 'YAHS-nah' },
      { term: 'строка', means: 'line (of text)', say: 'strah-KAH' },
    ],
    homework: {
      deed: 'Write the full script with stress marks and record take one',
      how: '1. Write twelve to sixteen lines of your scene in the layout from this lesson. 2. Mark the stress on every word of three syllables or more. 3. Check each line against your checklist. 4. Record the whole scene once on your phone, in a quiet room, and save it as scene-take1. 5. Save the script and the recording together in one folder.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'russ302-15',
    title: 'Your project, step three: check, get feedback, improve',
    minutes: 13,
    goals: [
      'Check your own take against your checklist and a list of common faults',
      'Ask a listener three specific questions and take the answers as data',
      'Make the top three fixes and record take two',
    ],
    steps: [
      {
        say: 'Добрый день. You have a script and a first take. Today you judge it as an examiner would, then as a Russian listener would, and make it better.',
        board: {
          title: 'RUSS 302 · Lesson 15: Improve it',
          lines: ['Check against your checklist and the fault list', 'Ask a real listener three questions', 'Fix three things; record take two'],
        },
      },
      { say: 'Listen to your take once with your eyes closed. A listener cannot see your script, so hear what they will hear: only sound, one time.' },
      { say: 'Self-check first. Play your recording with the checklist in your hand. Do not judge it as good or bad. Say which line missed which item.' },
      {
        say: 'The same checklist you wrote in lesson thirteen, now used as a tool.',
        board: {
          title: 'The self-check',
          lines: [
            'Register held in every line?',
            'Names and patronymic right, stress right?',
            'A soft form in the request?',
            'A kind no and thanks present?',
            'Clear enough for a stranger to follow?',
          ],
        },
      },
      { say: 'Then hunt for the faults this class warned you about. They are the same ones almost every learner makes, so you will find some.' },
      {
        say: 'Read your script once for each fault on this list.',
        board: {
          title: 'Faults to hunt',
          lines: [
            'Mixed ты and вы in one line',
            'Patronymic or surname gender wrong',
            'A bare command where a soft form fits',
            'Рад / рада does not match the speaker',
            'Stress on the wrong syllable',
          ],
        },
      },
      { say: 'Then a real listener. Do not ask “how was it?” You will hear “fine.” Ask three specific things: was it polite, were the names right, what sounded odd?' },
      { phrase: { text: 'Это звучит естественно?', say: 'EH-tah zvoo-CHEET yeh-STEHST-vyehn-nah', means: 'Does this sound natural?' } },
      { speak: { text: 'Это звучит естественно?', say: 'EH-tah zvoo-CHEET yeh-STEHST-vyehn-nah', means: 'Does this sound natural?' } },
      { phrase: { text: 'Поправьте меня, пожалуйста.', say: 'pah-PRAHF’-tyeh mee-NYA, pah-ZHAH-loo-stah', means: 'Please correct me.' } },
      { phrase: { text: 'Спасибо за совет.', say: 'spah-SEE-bah zah sah-VYET', means: 'Thanks for the advice.' } },
      { speak: { text: 'Спасибо за совет.', say: 'spah-SEE-bah zah sah-VYET', means: 'Thanks for the advice.' } },
      { phrase: { text: 'Подскажите, пожалуйста, как правильно?', say: 'pahd-skah-ZHIH-tyeh, pah-ZHAH-loo-stah, kahk PRAH-veel’-nah', means: 'Please tell me, what is the right way?' } },
      { speak: { text: 'Поправьте меня, пожалуйста.', say: 'pah-PRAHF’-tyeh mee-NYA, pah-ZHAH-loo-stah', means: 'Please correct me.' } },
      { say: 'Stay safe. Use a teacher, a friend, a school club or an adult language-exchange partner. Share only the audio, and no address, school or phone number.' },
      { say: 'No Russian speaker near you? Compare your take with native recordings of the same phrases on Wiktionary or Forvo. It is not as good, but it is real.' },
      { say: 'Thank the person who listened, by name. People who are thanked well give feedback again, and a thanks costs you one short sentence.' },
      { say: 'Take feedback as data, not as a verdict. Pick the top three fixes and no more. Ten changes at once make a new take worse, not better.' },
      {
        say: 'Here is what a fix list can look like. Yours will have the same shape.',
        board: {
          title: 'A fix list',
          lines: [
            'Fix 1: line 7 has ты for the hostess → вы',
            'Fix 2: stress Павловна as ПАВ-лов-на',
            'Fix 3: add Будьте добры to the request',
            'Then record take two: the whole scene, once',
            'Keep take one, so you can compare the two',
          ],
        },
      },
      {
        check: {
          ask: 'A listener says only “it was fine.” What is your next move?',
          replies: ['Stop; it was fine', 'Ask three specific questions: polite, names, odd', 'Delete the take'],
          right: 1,
          why: 'A general “fine” hides the useful part. Specific questions bring specific answers you can fix.',
        },
      },
      {
        check: {
          ask: 'How many fixes should you make before take two?',
          replies: ['As many as you can find, ten or more', 'Only the top three', 'None, to keep it natural'],
          right: 1,
          why: 'Three fixes are easy to remember and to hear. Ten at once pull your attention off the sound and the scene gets worse.',
        },
      },
      {
        check: {
          ask: 'You find ты in a line to the 70-year-old hostess. What is the right fix?',
          replies: ['Leave it; she will not mind', 'Change the hostess into a close friend', 'Change the whole line to вы'],
          right: 2,
          why: 'Her register was set at the start, so the line must change: the pronoun, the verb and any possessive, all to вы.',
        },
      },
      {
        lab: {
          title: 'Judge three draft lines',
          at: 0,
          intro: 'Come to the demonstration table. Three draft lines lie on cards, each with a fault. Judge them as a listener would.',
          steps: [
            {
              do: 'Read line 3: «Нина Петровна, ты не против, если я сяду?»',
              ask: 'What is the fault?',
              replies: ['Ты with a hostess you have just met', 'Нина is the wrong name', 'Сяду is the wrong word'],
              right: 0,
              why: 'Her name and patronymic call for вы, so the line should be «вы не против». One pronoun spoils the register.',
            },
            {
              do: 'Read line 5, said by a woman: «Я очень рад вас видеть»',
              ask: 'What is the fault?',
              replies: ['It should be рада', 'It should be рады', 'There is no fault'],
              right: 0,
              why: 'Рад is the man’s form. A woman says рада. The ending follows the speaker.',
            },
            {
              do: 'Read line 8: «Дайте чай»',
              ask: 'Which fix is best?',
              replies: ['Чай!', 'Будьте добры, чай, пожалуйста', 'Дай чай'],
              right: 1,
              why: 'A bare Дайте is a command. Будьте добры, with пожалуйста, is the soft form that fits a hostess.',
            },
            { do: 'Write the fix list for all three on one card', see: 'Three faults, three fixes: ты to вы, рад to рада, a bare command to a soft one. That is a complete fix list, and it fits on a card.' },
          ],
          record: 'Write your own three fixes in order of importance.',
          after: 'Look for the same faults in your own take, and fix the three that matter most.',
        },
      },
      { translate: { ask: 'Write in Russian: Please correct me. (polite)', accept: ['Поправьте меня, пожалуйста.', 'Поправьте меня, пожалуйста', 'Поправьте меня', 'popravte menya, pozhaluysta', 'popravte menya pozhaluysta', 'popravte menya'], hint: 'Поправьте + меня.' } },
      { translate: { ask: 'Write in Russian: Does this sound natural?', accept: ['Это звучит естественно?', 'Это звучит естественно', 'eto zvuchit estestvenno'], hint: 'Это звучит …' } },
      {
        listen: {
          text: 'Поправьте меня, пожалуйста.',
          ask: 'What is he asking?',
          replies: ['To be corrected', 'To be paid', 'To sit down'],
          right: 0,
          why: 'Поправьте меня is “please correct me.” It is a gift to a listener, who can then say what you got wrong.',
        },
      },
      {
        note: {
          prompt: 'Write your top three fixes, in order, and for each the line it belongs to.',
          example: 'Line 7: ты to вы. Павловна: stress on the first syllable. Line 10: add Будьте добры.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check your take against your own checklist, and hunt the usual faults: mixed ты / вы, wrong gender endings, bare commands, wrong stress.',
      'Ask a listener three specific questions: polite? names right? anything odd? A vague “how was it” gets a vague “fine.”',
      'Stay safe: share only audio. With no Russian speaker, compare with native recordings.',
      'Make the top three fixes only, record take two, and keep take one to compare.',
    ],
    words: [
      { term: 'звучит', means: 'sounds', say: 'zvoo-CHEET' },
      { term: 'естественно', means: 'naturally', say: 'yeh-STEHST-vyehn-nah' },
      { term: 'поправьте', means: 'correct (polite command)', say: 'pah-PRAHF’-tyeh' },
      { term: 'ошибка', means: 'mistake', say: 'ah-SHEEP-kah' },
      { term: 'исправить', means: 'to fix, correct', say: 'ees-PRAH-veet’' },
      { term: 'проверить', means: 'to check', say: 'prah-VYEH-reet’' },
      { term: 'отзыв', means: 'feedback, review', say: 'OHT-zihf' },
      { term: 'слушатель', means: 'listener', say: 'SLOO-shah-tyehl’' },
      { term: 'лучше', means: 'better', say: 'LOOCH-sheh' },
      { term: 'снова', means: 'again, anew', say: 'SNOH-vah' },
    ],
    homework: {
      deed: 'Self-check take one, get feedback, fix three things, record take two',
      how: '1. Play take one and fill in your checklist and the fault list. 2. Ask one real listener three questions (polite? names right? anything odd?). Share only the audio. If no Russian speaker is available, compare with native recordings on Wiktionary or Forvo. 3. Write a fix list of three items. 4. Fix them in the script and record take two. 5. Save the checklist, the feedback notes and take two.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'russ302-16',
    title: 'Your project, step four: finish, show and name it honestly',
    minutes: 13,
    goals: [
      'Package the scene as a folder: script, recording, cheat card, notes',
      'Name the project honestly on a résumé, in a portfolio and in a 30-second answer',
      'Choose your next step for keeping Russian alive',
    ],
    steps: [
      {
        say: 'Добрый день. Today you finish. A finished project is small and complete, and it is ready to show to someone who was not in the room.',
        board: {
          title: 'RUSS 302 · Lesson 16: Finish and show',
          lines: ['Package the folder', 'Name it honestly: résumé, portfolio, interview', 'Choose your next step'],
        },
      },
      { say: 'Put everything in one folder with a clear name. A stranger should understand what each file is without asking you.' },
      {
        say: 'This is the whole project, as a folder.',
        board: {
          title: 'The folder',
          lines: [
            'Project: Russian Welcome Scene',
            'script.pdf: final lines, stress marked',
            'scene-final.mp3: about two minutes',
            'cheat-card.pdf: one page you will really use',
            'notes: what I fixed, and why',
          ],
        },
      },
      { say: 'The cheat card is the part you keep using. It is one page: who gets ты or вы, the patronymic recipe, four requests and four table phrases.' },
      {
        say: 'Here is the shape. Fill yours from the units and from your own fix list.',
        board: {
          title: 'The cheat card',
          lines: [
            'ты: friends, family, children · вы: everyone else',
            'Name + patronymic with вы',
            'Не могли бы вы …? · Будьте добры …',
            'Вы не против, если я …?',
            'За встречу! · Спасибо за угощение!',
          ],
        },
      },
      { say: 'Now naming it. There are three places: a résumé line, a portfolio and an interview. Each wants a different length, and each must be honest.' },
      {
        say: 'A level scale helps you be honest. The European scale, called CEFR, runs from A1 to C2.',
        board: {
          title: 'Naming it honestly',
          lines: [
            'Résumé: Russian, conversational (self-assessed A2)',
            'Portfolio: script, recording, cheat card',
            'Interview: thirty seconds, with the recording',
            'CEFR: A1–A2 basic · B1–B2 independent · C1–C2 proficient',
            'Never claim fluency; let the recording speak',
          ],
        },
      },
      { say: 'For proof beyond your own word, there are exams. One for Russian is TORFL, in Russian ТРКИ. For a project like this, an honest self-rating is enough.' },
      { phrase: { text: 'Я изучаю русский язык.', say: 'ya ee-zoo-CHAH-yoo ROOS-keey yah-ZIHK', means: 'I am studying Russian.' } },
      { phrase: { text: 'Я хочу показать вам свой проект.', say: 'ya khah-CHOO pah-kah-ZAHT’ vahm svoy prah-YEKT', means: 'I want to show you my project.' } },
      { phrase: { text: 'Спасибо за ваш отзыв.', say: 'spah-SEE-bah zah vahsh OHT-zihf', means: 'Thank you for your feedback.' } },
      { speak: { text: 'Я хочу показать вам свой проект.', say: 'ya khah-CHOO pah-kah-ZAHT’ vahm svoy prah-YEKT', means: 'I want to show you my project.' } },
      { phrase: { text: 'Я немного говорю по-русски.', say: 'ya nyeh-MNOH-gah gah-vah-RYOO pah-ROOS-kee', means: 'I speak a little Russian.' } },
      { speak: { text: 'Я изучаю русский язык.', say: 'ya ee-zoo-CHAH-yoo ROOS-keey yah-ZIHK', means: 'I am studying Russian.' } },
      { speak: { text: 'Я немного говорю по-русски.', say: 'ya nyeh-MNOH-gah gah-vah-RYOO pah-ROOS-kee', means: 'I speak a little Russian.' } },
      { say: 'In an interview, thirty seconds is plenty. Say what you made, how you made it, one thing you improved, and what you do next. Then stop.' },
      {
        say: 'Here is an answer with that shape. Write your own from your own project.',
        board: {
          title: 'The 30-second answer',
          lines: [
            'What: a two-minute scene for a guest at a Russian table',
            'How: planned, wrote, recorded, got feedback',
            'Fixed: a ты slip, a stress, a bare command',
            'Result: take two was clearer; I kept a cheat card',
            'Next: a weekly talk with a partner',
          ],
        },
      },
      { say: 'Next steps. Ten minutes a day, with a partner, a recording or a text, beats one long weekend. The game’s library lists more to read.' },
      { say: 'Last, show it to someone. Send the folder to a teacher, a friend or a partner and ask for one comment. Showing it is what finishes a project.' },
      {
        check: {
          ask: 'Which résumé line is honest for this project?',
          replies: ['Russian: fluent', 'Russian: conversational (self-assessed A2), with a recorded sample', 'Russian: native-like'],
          right: 1,
          why: 'A level you can support, with a sample to back it, is honest and strong. Fluent and native-like are claims one conversation will disprove.',
        },
      },
      {
        check: {
          ask: 'What goes in the project folder?',
          replies: ['Script, recording, cheat card and notes', 'Only the recording', 'Only the cheat card'],
          right: 0,
          why: 'The four items together show the plan, the work and the result. A recording alone does not show what you meant; a card alone does not show you can say it.',
        },
      },
      {
        check: {
          ask: 'In an interview you are asked what you improved. Which is the best answer?',
          replies: ['Nothing, it was perfect', 'Everything', 'A specific fix, such as changing a ты slip to вы after feedback'],
          right: 2,
          why: 'One specific fix shows you can listen and revise. “Nothing” and “everything” tell the interviewer nothing.',
        },
      },
      {
        lab: {
          title: 'Show it at the samovar',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna asks to hear your scene. Present it as you would to an interviewer, over tea.',
          steps: [
            {
              do: 'She asks what you made. Open with one sentence',
              ask: 'Which opening is best?',
              replies: ['I made a two-minute scene for a guest at a Russian table', 'I am bad at this', 'Please do not listen closely'],
              right: 0,
              why: 'One clear sentence says what the thing is. Apologies before you begin make the listener expect a poor result.',
            },
            { do: 'Play take two and watch her face', see: 'She smiles at the names and the toast, and frowns once at a stress. You note it for your next version, not as a failure.' },
            {
              do: 'She asks what you would improve next',
              ask: 'Which answer is best?',
              replies: ['Nothing', 'Faster speech, since I am still slow in the request', 'Everything, from the start'],
              right: 1,
              why: 'One real next step, named plainly, shows self-knowledge. Speed is a fair answer for a learner at this level.',
            },
            { do: 'Raise your glass and say «За встречу!»', see: 'She laughs and clinks. A finished project and a toast: you have done the whole class in a single sitting.' },
          ],
          record: 'Write your 30-second interview answer in five lines.',
          after: 'Make, fix, name it honestly, show it, and keep going. That is how a project becomes a skill.',
        },
      },
      { translate: { ask: 'Write in Russian: I am studying Russian.', accept: ['Я изучаю русский язык.', 'Я изучаю русский язык', 'Я изучаю русский', 'ya izuchayu russkiy yazyk', 'ya izuchayu russkiy'], hint: 'Я изучаю + русский язык.' } },
      { translate: { ask: 'Write in Russian: I speak a little Russian.', accept: ['Я немного говорю по-русски.', 'Я немного говорю по-русски', 'Я немного говорю по русски', 'ya nemnogo govoryu po-russki', 'ya nemnogo govoryu po russki'], hint: 'Я немного говорю …' } },
      {
        listen: {
          text: 'Я изучаю русский язык.',
          ask: 'What is she saying?',
          replies: ['She is studying Russian', 'She is from Russia', 'She is teaching English'],
          right: 0,
          why: 'Изучаю is “I study.” Язык is “language,” and русский язык is “the Russian language.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does an honest résumé line for this project say, and what backs it up?',
          look: ['conversational', 'self-assessed', 'recording', 'portfolio'],
          model: 'It says Russian, conversational, self-assessed at a level such as A2, and it points to a portfolio with the script, the recording and the cheat card. It does not claim fluency, and the recording is the proof.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish as a folder: script, recording, a one-page cheat card, and notes on what you fixed and why.',
      'Name it honestly: a résumé line with a self-assessed level (CEFR A2), a portfolio, and a 30-second answer.',
      'Say what you made, how, one thing you improved and what is next, and then stop.',
      'Keep Russian alive with short daily practice, and show the project to a real person.',
    ],
    words: [
      { term: 'изучаю', means: 'I study', say: 'ee-zoo-CHAH-yoo' },
      { term: 'язык', means: 'language', say: 'yah-ZIHK' },
      { term: 'немного', means: 'a little', say: 'nyeh-MNOH-gah' },
      { term: 'по-русски', means: 'in Russian', say: 'pah-ROOS-kee' },
      { term: 'портфолио', means: 'portfolio', say: 'pahrt-FOH-lee-oh' },
      { term: 'резюме', means: 'résumé', say: 'ree-zyoo-MEH' },
      { term: 'уровень', means: 'level', say: 'OO-rah-vyehn’' },
      { term: 'собеседование', means: 'interview (for a job)', say: 'sah-byeh-SYEH-dah-vah-nee-yeh' },
      { term: 'результат', means: 'result', say: 'ree-zool’-TAHT' },
      { term: 'продолжать', means: 'to continue', say: 'prah-dahl-ZHAHT’' },
    ],
    homework: {
      deed: 'Finish the folder, write your résumé line and answer, and show it',
      how: '1. Make one folder with the final script, your best recording, a one-page cheat card and notes on what you fixed. 2. Write one honest résumé line and a five-line, 30-second interview answer. 3. Send the folder, or play the recording, to one real person (a teacher, a friend, a language partner) and ask for one comment. Send only the files, with no address, school or phone number. 4. Write down what they said and one next step for your Russian.',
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
  {
    ask: 'A student writes to a stranger: «Скажи, пожалуйста, где ваш офис?» What is wrong with the sentence?',
    replies: ['Скажи is a ты form, but ваш is a вы form', 'Nothing, it is correct', 'Офис is the wrong word', 'Пожалуйста is rude here'],
    right: 0,
    why: 'The sentence mixes registers: Скажи is the friendly command and ваш is the polite possessive. For a stranger, both must be вы: «Скажите, пожалуйста, где ваш офис?»',
  },
  {
    ask: 'Two of your close friends walk into the room. How do you ask whether they are hungry?',
    replies: ['Ты голодный?', 'Вы голодные?', 'Вы голодный?', 'Ты голодные?'],
    right: 1,
    why: 'Two or more listeners always get вы, even close friends, and the adjective is plural: голодные. Mixed forms like Вы голодный are wrong.',
  },
  {
    ask: 'A man named Lev has a daughter named Vera. What is Vera’s patronymic?',
    replies: ['Левовна', 'Лёвовна', 'Львовна', 'Лвовна'],
    right: 2,
    why: 'Лев loses its е and keeps a soft sign before the ending: Льв-. A daughter takes -овна, so she is Вера Львовна.',
  },
  {
    ask: 'You write a formal letter to a woman named Мария Петровна. Which opening is right?',
    replies: ['Уважаемый Мария Петровна!', 'Дорогой Мария!', 'Уважаемая Мария!', 'Уважаемая Мария Петровна!'],
    right: 3,
    why: 'A woman gets Уважаемая, and a formal letter uses first name and patronymic. Уважаемый is the masculine form, and Дорогой is too intimate.',
  },
  {
    ask: 'Someone asks «Вы не против, если я открою окно?» You answer «Нет, не против.» What did you say?',
    replies: ['I do not mind; go ahead', 'I mind; please do not', 'I cannot hear you', 'The window is already open'],
    right: 0,
    why: 'The question is already negative, so Нет, не против means “no, I am not against it.” Many people say Конечно or Пожалуйста to avoid confusion.',
  },
  {
    ask: 'Which request is built with all four layers: attention, a short reason, the ask and thanks?',
    replies: ['Помогите, спасибо.', 'Не могли бы вы помочь?', 'Извините за беспокойство. У меня тяжёлая сумка. Не могли бы вы помочь? Спасибо!', 'Извините, помогите!'],
    right: 2,
    why: 'Only the third has all four: an apology for the bother, a reason, the soft request and thanks. The others are shorter and leave out layers.',
  },
  {
    ask: 'You write a first business email and do not know the supplier’s patronymic. Which greeting is safe?',
    replies: ['Дорогой Павел!', 'Эй, Павел!', 'Привет!', 'Добрый день!'],
    right: 3,
    why: 'Добрый день needs no name and is polite and common. Дорогой, Эй and Привет are too familiar for a first business email.',
  },
  {
    ask: 'On a desk call the caller spells his name: «Н — Николай, О — Ольга». Which letters are these?',
    replies: ['К, О', 'Н, О', 'Н, Ю', 'Н, Л'],
    right: 1,
    why: 'Николай stands for Н, and Ольга for О. Callers spell with names for letters, so hear the name and take its first letter.',
  },
  {
    ask: 'Your manager asks you to interpret at a clinic visit because you study Russian. What is the best response?',
    replies: ['Say you can offer a welcome, and ask that a qualified interpreter be booked', 'Do it; you have studied Russian', 'Ask the patient’s child to interpret', 'Use a translation app and read it aloud'],
    right: 0,
    why: 'A learner can greet and help, but medical interpreting needs a trained, accountable professional. Naming the limit and the next step is what a trusted colleague does.',
  },
  {
    ask: 'You ask a listener for feedback on your recorded scene and they say only “it was fine.” What do you do next?',
    replies: ['Stop; it was fine', 'Delete the take', 'Ask three specific questions: was it polite, were the names right, what sounded odd', 'Add ten more lines'],
    right: 2,
    why: 'A vague “fine” hides what you can improve. Specific questions bring specific answers, from which you can pick your top three fixes.',
  },
];
