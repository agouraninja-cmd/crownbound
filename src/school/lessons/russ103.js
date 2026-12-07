// RUSS 103 — Getting Things Done in Russian. Professor Vera Ryabinina, the Azbuka Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The third Russian class: asking for what you want. Lesson 1 is хочу and the first case
// outside the nominative, the accusative of the thing wanted (воду, книгу; masculine
// inanimate and neuter nouns do not change). Lesson 2 is politeness: Можно …?, Дайте,
// Принесите, Скажите, пожалуйста. Lesson 3 is numbers to a thousand and prices in rubles
// (рубль, рубля, рублей). Lesson 4 is У вас есть …? and нет with the genitive singular
// (нет воды, нет хлеба, нет молока). Animate masculine nouns (брата) are met only as
// the genitive after нет; the accusative of people and animals is left for later.
// The stations: the demonstration table (0), the alphabet blocks with Dasha (1), the
// market kiosk with Aunt Zina (2). RUSS 104 builds on these: it reuses the accusative
// for “where to?” and the genitive after до.
//
// “say” lines are plain letters, the stressed syllable in capitals. Where a learner
// cannot type Cyrillic, translate steps also take romanization.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ103-1',
    title: 'I want this: хочу and the accusative (воду, книгу)',
    minutes: 13,
    goals: [
      'Say what you want with я хочу, and ask Что вы хотите?',
      'Put a feminine noun into the accusative: вода → воду, книга → книгу',
      'Know which nouns do not change: хлеб, чай, молоко',
    ],
    steps: [
      {
        say: 'Привет! Until now you have named things. Today you ask for them, and Russian changes the noun itself, the way English changes he to him.',
        board: {
          title: 'RUSS 103 · Lesson 1: I want this',
          lines: [
            'хочу = I want',
            'Я хочу воду. Я хочу книгу. Я хочу чай.',
            'Что вы хотите? = What would you like?',
            'The thing you want has a new ending: the accusative',
          ],
        },
      },
      { say: 'The verb is хотеть, “to want.” Хочу is “I want.” Among friends it is perfectly normal. In a shop, the next lesson adds the polite words.' },
      { phrase: { text: 'Я хочу чай.', say: 'ya khah-CHOO chay', means: 'I want tea.' } },
      {
        say: 'Хотеть is a little odd. The first three forms share one pattern and the last three another. You will hear all of them, so look at the whole row.',
        board: {
          title: 'хотеть, to want',
          lines: [
            'я хочу        мы хотим',
            'ты хочешь     вы хотите',
            'он, она хочет     они хотят',
            'Aunt Zina asks: Что вы хотите?',
            'You answer: Я хочу … or just Хочу …',
          ],
        },
      },
      { say: 'You can drop я, because хочу already says “I.” Хочу чай. Russian does this all the time.' },
      { phrase: { text: 'Что вы хотите?', say: 'shtoh vy khah-TEE-tyeh', means: 'What would you like?' } },
      { speak: { text: 'Я хочу чай.', say: 'ya khah-CHOO chay', means: 'I want tea.' } },
      { say: 'In English, “I want water” never touches the word water. In Russian the noun wears a tag for its job in the sentence. The first tag is the accusative.' },
      {
        say: 'When a noun is the thing you want, it goes into the accusative. Masculine and neuter things look exactly like the dictionary form.',
        board: {
          title: 'The accusative: nothing changes',
          lines: [
            'masculine: Я хочу хлеб.   Я хочу чай.   Я хочу сок.',
            'neuter:    Я хочу молоко.   Я хочу яблоко.',
            'Same word, same ending: easy.',
            'Careful: this is true of THINGS. People come later.',
          ],
        },
      },
      { phrase: { text: 'Я хочу хлеб.', say: 'ya khah-CHOO khlyep', means: 'I want bread.' } },
      {
        say: 'Feminine nouns are the ones that change. The ending -а becomes -у, and -я becomes -ю. Вода, water, becomes воду. Книга, a book, becomes книгу.',
        board: {
          title: 'Feminine: -а → -у, -я → -ю',
          lines: [
            'вода → воду      книга → книгу',
            'сумка → сумку    чашка → чашку',
            'песня → песню    станция → станцию',
            'Я хочу воду. Я хочу книгу. Я хочу песню.',
            'Feminine -ь words (ночь, соль) do not change.',
          ],
        },
      },
      { phrase: { text: 'Я хочу воду.', say: 'ya khah-CHOO VOH-doo', means: 'I want water.' } },
      { phrase: { text: 'Я хочу книгу.', say: 'ya khah-CHOO KNEE-goo', means: 'I want a book.' } },
      { speak: { text: 'Я хочу воду.', say: 'ya khah-CHOO VOH-doo', means: 'I want water.' } },
      { say: 'Hear the pair? Что вы хотите? Я хочу воду. Russian cafés and kiosks run on exactly that exchange, and you can do both halves now.' },
      {
        check: {
          ask: 'You want a book. Which is right? «Я хочу ___.»',
          replies: ['книга', 'книгу', 'книге'],
          right: 1,
          why: 'Книга is feminine, and the thing you want takes the accusative: -а becomes -у. Книге is a form for “where,” which comes in RUSS 104.',
        },
      },
      { say: 'This ending is a case. A case is the form a noun takes for its job in the sentence. Here the job is “the thing the action lands on.”' },
      { say: 'It also frees the word order. Книгу я хочу and Я хочу книгу both work, because the ending still shows what is wanted.' },
      {
        check: {
          ask: 'You want tea. Which is right? «Я хочу ___.»',
          replies: ['чае', 'чаем', 'чай'],
          right: 2,
          why: 'Чай is masculine and not a living thing, so it keeps its dictionary form. Чае and чаем are real forms, but for other jobs.',
        },
      },
      { say: 'Heads up: Russians often say Хочу воды, “some water,” with a case you meet in lesson 4. The accusative воду is always safe.' },
      {
        say: 'One more use of хочу. Put a verb after it and you say what you want to do. Хочу пить is “I am thirsty,” and Хочу есть is “I am hungry.”',
        board: {
          title: 'хочу + a verb',
          lines: [
            'Я хочу пить.   = I want to drink (I am thirsty)',
            'Я хочу есть.   = I want to eat (I am hungry)',
            'The verb stays in its “to …” form: пить, есть.',
            'Here the accusative is not needed at all.',
          ],
        },
      },
      { phrase: { text: 'Я хочу пить.', say: 'ya khah-CHOO peet', means: 'I am thirsty.' } },
      { speak: { text: 'Я хочу есть.', say: 'ya khah-CHOO yest', means: 'I am hungry.' } },
      {
        check: {
          ask: 'Which is right? «Я хочу ___.» (a bag, сумка)',
          replies: ['сумку', 'сумка', 'сумке'],
          right: 0,
          why: 'Сумка ends in -а, so the thing you want is сумку. Practice swapping the last letter with Dasha.',
        },
      },
      {
        lab: {
          title: 'Swapping the last block',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha spells words in blocks, and the last block of each can be swapped for the right ending.',
          steps: [
            {
              do: 'Build ВОДА, then say “I want it”',
              ask: 'Which last block makes “I want water”?',
              replies: ['А becomes У: воду', 'А becomes Е: воде', 'А stays: вода'],
              right: 0,
              why: 'A feminine word in -а changes to -у when it is the thing you want: Я хочу воду.',
            },
            {
              do: 'Build ХЛЕБ, then say “I want it”',
              ask: 'What changes for “I want bread”?',
              replies: ['Add -у: хлебу', 'Nothing: Я хочу хлеб', 'Add -ом: хлебом'],
              right: 1,
              why: 'Хлеб is masculine and not alive, so the accusative is the same as the dictionary form.',
            },
            {
              do: 'Build ПЕСНЯ, then say “I want it”',
              ask: 'It ends in -я. What is the new last block?',
              replies: ['-я becomes -у', '-я becomes -ю', '-я becomes -е'],
              right: 1,
              why: 'After -я comes -ю, the softer partner of -у. Я хочу песню, “I want a song.”',
            },
            {
              do: 'Build ЯБЛОКО, then say “I want it”',
              see: 'Dasha shows it stays ЯБЛОКО. “Neuter,” she says. “Nothing to swap.” Я хочу яблоко.',
            },
          ],
          record: 'Write the accusative rule in your own words with one noun of each kind.',
          after: 'Dasha claps: «Молодец!» Feminine -а and -я change. Masculine things and neuter things stay put.',
        },
      },
      { translate: { ask: 'Write in Russian: I want bread.', accept: ['Я хочу хлеб', 'Хочу хлеб', 'Я хочу хлеба', 'Хочу хлеба', 'ya khochu khleb', 'khochu khleb', 'ya hochu hleb', 'hochu hleb', 'ya khochu khleba', 'khochu khleba', 'ya hochu hleba', 'hochu hleba'], hint: 'Хочу + the thing. No change for хлеб.' } },
      { translate: { ask: 'Write in Russian: I want water.', accept: ['Я хочу воду', 'Хочу воду', 'Я хочу воды', 'Хочу воды', 'ya khochu vodu', 'khochu vodu', 'ya hochu vodu', 'hochu vodu', 'ya khochu vody', 'khochu vody', 'ya hochu vody', 'hochu vody'], hint: 'Water is feminine. Swap the last letter.' } },
      {
        listen: {
          text: 'Я хочу сумку.',
          ask: 'What does she want?',
          replies: ['A bag', 'A book', 'Bread'],
          right: 0,
          why: 'ya khah-CHOO SOOM-koo: сумку is the accusative of сумка, a bag. Книгу would sound like KNEE-goo.',
        },
      },
      { speak: { text: 'Я хочу книгу и воду.', say: 'ya khah-CHOO KNEE-goo ee VOH-doo', means: 'I want a book and water.' } },
      {
        explain: {
          ask: 'Explain which nouns change when you say what you want, and how.',
          look: ['feminine', 'ending', 'masculine', 'у'],
          model: 'Feminine nouns change: -а becomes -у and -я becomes -ю, as in воду and книгу. Masculine things and neuter nouns stay the same: хлеб, молоко.',
        },
      },
      { pause: 'Вопросы? Any questions about хочу or the accusative? Ask me: hold V to talk, or type it.' },
      { say: 'Ask for three things on your next walk by a shop window. Хочу хлеб, хочу воду, хочу книгу. The ending will soon feel automatic.' },
    ],
    recap: [
      'Хочу is “I want,” and it is Что вы хотите? when a shop asks you.',
      'The thing you want takes the accusative. Feminine -а becomes -у and -я becomes -ю: воду, книгу, песню.',
      'Masculine things and neuter nouns do not change: Я хочу хлеб, Я хочу молоко.',
      'Хочу + a verb says what you want to do: Я хочу пить, Я хочу есть.',
    ],
    words: [
      { term: 'хочу', means: 'I want', say: 'khah-CHOO' },
      { term: 'хотите', means: 'you want (formal)', say: 'khah-TEE-tyeh' },
      { term: 'вода, воду', means: 'water (the thing wanted)', say: 'vah-DAH, VOH-doo' },
      { term: 'книга, книгу', means: 'book (the thing wanted)', say: 'KNEE-gah, KNEE-goo' },
      { term: 'сумка, сумку', means: 'bag (the thing wanted)', say: 'SOOM-kah, SOOM-koo' },
      { term: 'чай', means: 'tea', say: 'chay' },
      { term: 'хлеб', means: 'bread', say: 'khlyep' },
      { term: 'молоко', means: 'milk', say: 'mah-lah-KOH' },
      { term: 'яблоко', means: 'apple', say: 'YAH-blah-kah' },
      { term: 'пить', means: 'to drink', say: 'peet' },
      { term: 'есть', means: 'to eat', say: 'yest' },
      { term: 'что', means: 'what', say: 'shtoh' },
    ],
    homework: {
      deed: 'Write and say ten “I want …” sentences about things in your kitchen',
      how: 'Pick ten things in your kitchen, at least four of them feminine (вода, чашка, ложка, тарелка). Write «Я хочу …» for each, using the accusative. Check each noun’s gender and form in Wiktionary, then say all ten aloud twice.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ103-2',
    title: 'Asking nicely: Можно …?, Дайте, Скажите, пожалуйста',
    minutes: 13,
    goals: [
      'Ask permission with Можно …? and a verb',
      'Request things politely with Дайте and Принесите + the accusative',
      'Open a question to a stranger with Скажите, пожалуйста and thank people',
    ],
    steps: [
      {
        say: 'Привет! Last lesson sounded a little blunt. Today you learn the small words that make a request polite. They work in every shop, café and ticket line.',
        board: {
          title: 'RUSS 103 · Lesson 2: Asking nicely',
          lines: [
            'пожалуйста = please / you’re welcome',
            'Можно …? = May I …? Is it all right to …?',
            'Дайте … = Give me …',
            'Скажите, пожалуйста, … = Tell me, please, …',
          ],
        },
      },
      { say: 'Пожалуйста does two jobs. It means “please” when you ask, and “you’re welcome” when someone thanks you. Say it with a smile.' },
      { phrase: { text: 'Спасибо большое.', say: 'spah-SEE-bah bahl-SHOH-yeh', means: 'Thank you very much.' } },
      { phrase: { text: 'Пожалуйста.', say: 'pah-ZHAHL-stah', means: 'Please. / You’re welcome.' } },
      { say: 'Spelled out letter by letter it would be pah-ZHAH-loo-ees-tah, but almost everyone swallows the middle: pah-ZHAHL-stah. Say it the short way.' },
      {
        say: 'Можно means “it is possible” or “it is allowed.” Put a verb after it and you are asking permission. Можно войти? May I come in?',
        board: {
          title: 'Можно + verb = May I …?',
          lines: [
            'Можно войти?     May I come in?',
            'Можно сесть?     May I sit down?',
            'Можно посмотреть?   May I take a look?',
            'Можно + a thing: Можно меню? Можно счёт?',
          ],
        },
      },
      { phrase: { text: 'Можно войти?', say: 'MOHZH-nah vigh-TEE', means: 'May I come in?' } },
      { phrase: { text: 'Можно счёт, пожалуйста?', say: 'MOHZH-nah shyot pah-ZHAHL-stah', means: 'May I have the check, please?' } },
      { speak: { text: 'Можно меню, пожалуйста?', say: 'MOHZH-nah mee-NYOO pah-ZHAHL-stah', means: 'May I have the menu, please?' } },
      {
        say: 'Дайте is the polite command “give.” You use it for one stranger and for several people, because it matches вы. To a friend, say дай.',
        board: {
          title: 'Дайте + accusative',
          lines: [
            'Дайте воду, пожалуйста.   (воду: the accusative)',
            'Дайте хлеб, пожалуйста.   (хлеб: no change)',
            'Принесите чай, пожалуйста.   Please bring tea.',
            'Покажите сумку, пожалуйста.   Please show me the bag.',
            'Friend: Дай книгу. Принеси чай.',
          ],
        },
      },
      { say: 'See what happened? Everything from last lesson is still here. The thing you ask for goes into the accusative: воду, книгу. Hold on to it.' },
      { say: 'Use дайте, принесите and скажите with strangers, shop staff and anyone older. Friends get дай, принеси and скажи. RUSS 302 covers this fully.' },
      { phrase: { text: 'Дайте воду, пожалуйста.', say: 'DAY-tyeh VOH-doo pah-ZHAHL-stah', means: 'Please give me water.' } },
      { say: 'Принесите is what you say to a waiter, and Покажите is for a shop assistant: Покажите, пожалуйста, сумку. Same pattern, same pleasant tone.' },
      { phrase: { text: 'Принесите чай, пожалуйста.', say: 'pree-nee-SEE-tyeh chay pah-ZHAHL-stah', means: 'Please bring tea.' } },
      { speak: { text: 'Дайте хлеб, пожалуйста.', say: 'DAY-tyeh khlyep pah-ZHAHL-stah', means: 'Please give me bread.' } },
      {
        check: {
          ask: 'You are at a café counter. What is the polite way to ask for water?',
          replies: ['Воду!', 'Я воду.', 'Дайте воду, пожалуйста.'],
          right: 2,
          why: 'Дайте + the accusative + пожалуйста is short and polite. The first sounds like a command, and the second is not a sentence you can use.',
        },
      },
      {
        say: 'Now a handy opener. Скажите, пожалуйста, means “tell me, please.” Say it to a stranger and then ask anything. The question after it is plain.',
        board: {
          title: 'Скажите, пожалуйста, …',
          lines: [
            'Скажите, пожалуйста, сколько это стоит?',
            'Скажите, пожалуйста, у вас есть чай?',
            'Скажите, пожалуйста, вы говорите по-английски?',
            'Извините = Excuse me (to get attention)',
            'Извините, можно войти?',
          ],
        },
      },
      { say: 'You will use the first two questions in the next two lessons. For now, learn the opener as one chunk: Скажите, пожалуйста.' },
      { say: 'A polite visit has a shape: Извините, then the request, then пожалуйста, then Спасибо. Keep that order and you will sound kind in any shop.' },
      { phrase: { text: 'Скажите, пожалуйста, вы говорите по-английски?', say: 'skah-ZHEE-tyeh pah-ZHAHL-stah vy gah-vah-REE-tyeh pah ahn-GLEE-skee', means: 'Tell me, please, do you speak English?' } },
      { speak: { text: 'Извините, можно войти?', say: 'eez-vee-NEE-tyeh MOHZH-nah vigh-TEE', means: 'Excuse me, may I come in?' } },
      {
        check: {
          ask: 'You ask a waiter you do not know to bring you tea. Which is right?',
          replies: ['Я приношу чай', 'Принесите чай, пожалуйста', 'Принеси чай'],
          right: 1,
          why: 'Принесите is the form for a stranger or for вы. Принеси is for a friend, and the first one says “I am bringing tea.”',
        },
      },
      {
        lab: {
          title: 'Buying honey the polite way',
          at: 2,
          intro: 'Walk over to the market kiosk. Aunt Zina sits behind her little window. Buy a jar of honey, and ask for it nicely.',
          steps: [
            {
              do: 'Get her attention',
              ask: 'How do you begin?',
              replies: ['Эй!', 'Извините!', 'Дай!'],
              right: 1,
              why: 'Извините is the polite way to get a stranger’s attention. The other two are rude from a customer.',
            },
            {
              do: 'Ask for the honey',
              ask: 'Which is the polite request?',
              replies: ['Мёд!', 'Дайте мёд, пожалуйста.', 'Хочу мёд.'],
              right: 1,
              why: 'Дайте + the accusative + пожалуйста. Мёд is masculine and not alive, so it does not change.',
            },
            {
              do: 'Aunt Zina hands over the jar',
              see: 'Aunt Zina smiles and slides a jar across the counter: «Вот, пожалуйста.» “Here you are.” It is the same word you used to ask.',
            },
            {
              do: 'Say thank you',
              ask: 'What do you say?',
              replies: ['Спасибо!', 'Пожалуйста!', 'Извините!'],
              right: 0,
              why: 'Спасибо is “thank you.” Пожалуйста is what you say back.',
            },
            {
              do: 'She waves a hand: «Не за что!»',
              ask: 'What does she mean?',
              replies: ['You’re welcome (it’s nothing)', 'You owe me more', 'Come back tomorrow'],
              right: 0,
              why: 'Не за что is “don’t mention it.” It is a warm alternative to пожалуйста, and you will hear it often.',
            },
          ],
          record: 'Write the polite line you used to buy the honey, and one you could use at a ticket window.',
          after: 'Aunt Zina nods her approval. Polite Russian is mostly three small words: Извините, пожалуйста, спасибо.',
        },
      },
      { translate: { ask: 'Write in Russian: Please give me water.', accept: ['Дайте воду, пожалуйста', 'Дайте, пожалуйста, воду', 'Пожалуйста, дайте воду', 'Дайте мне воду, пожалуйста', 'Дайте мне, пожалуйста, воду', 'Пожалуйста, дайте мне воду', 'Дайте воды, пожалуйста', 'Дайте, пожалуйста, воды', 'Дайте мне воды, пожалуйста', 'dayte vodu pozhaluysta', 'dayte mne vodu pozhaluysta', 'dayte vody pozhaluysta', 'dayte pozhaluysta vody', 'dayte pozhaluista vodu', 'dayte vodu pozhaluista', 'dayte pozhaluysta vodu', 'dajte vodu pozhalujsta'], hint: 'Дайте + the accusative of вода + пожалуйста.' } },
      { translate: { ask: 'Write in Russian: May I come in?', accept: ['Можно войти', 'Можно зайти', 'mozhno voyti', 'mozhno vojti', 'mozhno voiti', 'mozhno zayti', 'mozhno zajti', 'mozhno zaiti'], hint: 'Можно + the verb войти.' } },
      {
        listen: {
          text: 'Принесите чай, пожалуйста.',
          ask: 'What did she ask for?',
          replies: ['Tea, please', 'The check, please', 'Water, please'],
          right: 0,
          why: 'pree-nee-SEE-tyeh chay: принесите is “bring” and чай is tea. Пожалуйста closes the polite request.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-line order at a café, using Извините, Дайте and пожалуйста.',
          example: 'Извините! Дайте чай, пожалуйста. Спасибо!',
        },
      },
      { pause: 'Вопросы? Anything about Можно, Дайте or when to use вы and ты? Ask me: hold V to talk, or type it.' },
      { say: 'Politeness in any language is short. A small word at the start and another at the end make a rude request a kind one.' },
    ],
    recap: [
      'Пожалуйста is “please” and “you’re welcome.” Спасибо is “thank you.”',
      'Можно + a verb asks permission: Можно войти? Можно сесть? Можно + a thing asks for it: Можно меню?',
      'Дайте, Принесите and Покажите + the accusative ask politely: Дайте воду, пожалуйста.',
      'Скажите, пожалуйста opens any question to a stranger. Извините gets attention.',
    ],
    words: [
      { term: 'пожалуйста', means: 'please, you’re welcome', say: 'pah-ZHAHL-stah' },
      { term: 'спасибо', means: 'thank you', say: 'spah-SEE-bah' },
      { term: 'не за что', means: 'don’t mention it', say: 'NYEH zah shtoh' },
      { term: 'можно', means: 'may I, is it allowed', say: 'MOHZH-nah' },
      { term: 'дайте', means: 'give (polite)', say: 'DAY-tyeh' },
      { term: 'принесите', means: 'bring (polite)', say: 'pree-nee-SEE-tyeh' },
      { term: 'покажите', means: 'show (polite)', say: 'pah-kah-ZHEE-tyeh' },
      { term: 'скажите', means: 'tell (polite)', say: 'skah-ZHEE-tyeh' },
      { term: 'извините', means: 'excuse me, sorry', say: 'eez-vee-NEE-tyeh' },
      { term: 'войти', means: 'to come in', say: 'vigh-TEE' },
      { term: 'меню', means: 'menu', say: 'mee-NYOO' },
      { term: 'счёт', means: 'the check, the bill', say: 'shyot' },
    ],
    homework: {
      deed: 'Write and act out a six-line café order in Russian',
      how: 'Write a short dialogue between you and a waiter. Use Извините, Можно меню?, Дайте or Принесите with two things (one feminine), Можно счёт, пожалуйста?, and Спасибо. Read it aloud twice, playing both parts, or do it with another learner or a recording of yourself.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ103-3',
    title: 'Numbers and prices: Сколько стоит? рубль, рубля, рублей',
    minutes: 14,
    goals: [
      'Count from 0 to 100 and read bigger round numbers',
      'Ask and understand Сколько стоит? and a price',
      'Choose рубль, рубля or рублей by the number',
    ],
    steps: [
      {
        say: 'Привет! Asking is only half of buying. You also need to hear what it costs. Today: numbers, prices, and a small rule about rubles.',
        board: {
          title: 'RUSS 103 · Lesson 3: Numbers and prices',
          lines: [
            'Сколько стоит? = How much is it?',
            'Хлеб стоит пятьдесят рублей.',
            '1 рубль · 2, 3, 4 рубля · 5 and more рублей',
            'Numbers first, then the rule',
          ],
        },
      },
      {
        say: 'First the numbers from zero to ten. You will want these to be quick, like your phone number, so say each one aloud as you read it.',
        board: {
          title: '0 – 10',
          lines: [
            '0 ноль     1 один     2 два     3 три',
            '4 четыре   5 пять     6 шесть   7 семь',
            '8 восемь   9 девять   10 десять',
          ],
        },
      },
      { phrase: { text: 'один, два, три, четыре, пять', say: 'ah-DEEN, dvah, tree, chee-TY-ryeh, pyaht', means: 'one, two, three, four, five' } },
      { speak: { text: 'шесть, семь, восемь, девять, десять', say: 'shest, syem, VOH-syem, DYEH-vyat, DYEH-syat', means: 'six, seven, eight, nine, ten' } },
      {
        say: 'Eleven to nineteen are the unit plus -надцать, “on ten.” The unit changes a little: одиннадцать, двенадцать, пятнадцать. Twenty is двадцать.',
        board: {
          title: '11 – 20, then the tens',
          lines: [
            '11 одиннадцать   12 двенадцать   15 пятнадцать',
            '13 тринадцать    19 девятнадцать',
            '20 двадцать   30 тридцать   40 сорок',
            '50 пятьдесят   60 шестьдесят   70 семьдесят',
            '80 восемьдесят   90 девяносто   100 сто',
          ],
        },
      },
      { say: 'Fifteen and fifty sound alike. Пятнадцать stresses its second syllable, and пятьдесят its last. Listen for where the stress falls.' },
      { say: 'To say a number like twenty-five, say the tens first and then the ones, just as in English: двадцать пять. Forty-two is сорок два.' },
      { phrase: { text: 'двадцать пять', say: 'DVAHT-tsat pyaht', means: 'twenty-five' } },
      { speak: { text: 'пятьдесят', say: 'pee-dee-SYAHT', means: 'fifty' } },
      {
        say: 'Above a hundred, the round numbers you will see most are 200 двести, 300 триста, 500 пятьсот and 1000 тысяча. Real prices use them all the time.',
        board: {
          title: '100 and beyond',
          lines: [
            '100 сто     200 двести     300 триста',
            '500 пятьсот     1000 тысяча',
            '150 сто пятьдесят',
            '1 and 2 have genders: один рубль, одна копейка, две копейки',
          ],
        },
      },
      { say: 'Now the shopper’s question: Сколько стоит? Literally, “how much does it cost?” For several things, say Сколько стоят?' },
      { phrase: { text: 'Сколько это стоит?', say: 'SKOHL-kah EH-tah STOH-eet', means: 'How much does this cost?' } },
      { phrase: { text: 'Хлеб стоит пятьдесят рублей.', say: 'khlyep STOH-eet pee-dee-SYAHT roob-LYAY', means: 'The bread costs fifty rubles.' } },
      {
        say: 'Here is the rule that surprises everyone. The word “ruble” changes with the number. One рубль. Two to four рубля. Five and up, рублей.',
        board: {
          title: 'рубль · рубля · рублей',
          lines: [
            '1, 21, 31, 101      → рубль',
            '2, 3, 4, 22, 23, 24 → рубля',
            '5–20, 25–30, 100    → рублей',
            'Ends in 11–14? Always рублей: 11, 12, 13, 14',
            'копейка · копейки · копеек follows the same rule',
          ],
        },
      },
      { say: 'Look only at the last digit of the number, with one exception: 11 to 14 are always рублей. So 21 is рубль, but 12 is рублей.' },
      { say: 'Why? After 2, 3 and 4 Russian uses the genitive singular, and after 5 and more the genitive plural. Next lesson shows the genitive on its own.' },
      { say: 'At a register you will hear С вас сто рублей, “that is a hundred from you.” You only need to catch the number and pay.' },
      {
        check: {
          ask: 'Which is right? «Это стоит три ___.»',
          replies: ['рубль', 'рубля', 'рублей'],
          right: 1,
          why: 'Three takes the рубля form, like two and four. Рубль is only for 1, 21, 31 and so on. Рублей is for five and more.',
        },
      },
      {
        solve: {
          title: 'Reading a price tag',
          prompt: 'Aunt Zina’s tag says: «сорок два рубля». What number is it? Type the number.',
          answer: 42,
          unit: 'rubles',
          hints: ['Сорок is forty.', 'Два is two. Add them: forty plus two.'],
          solution: 'Сорок is 40 and два is 2, so the price is 42 rubles. Рубля shows the number ends in 2.',
          after: 'Good. Read the tag, and the ending even confirms it.',
        },
      },
      {
        check: {
          ask: 'Which is right? «Это стоит двенадцать ___.»',
          replies: ['рублей', 'рубль', 'рубля'],
          right: 0,
          why: 'Eleven to fourteen are the exception. Even though twelve ends in 2, the word is рублей, never рубля.',
        },
      },
      {
        solve: {
          title: 'Adding two prices',
          prompt: 'Water costs «шестьдесят рублей» and a jar of pickles costs «сорок пять рублей». How many rubles do you owe in all?',
          answer: 105,
          unit: 'rubles',
          hints: ['Шестьдесят is 60. Сорок пять is 45.', 'Add 60 and 45.'],
          solution: 'Шестьдесят is 60 and сорок пять is 45. 60 + 45 = 105, so сто пять рублей.',
        },
      },
      {
        lab: {
          title: 'Reading the price tags',
          at: 2,
          intro: 'Back to the market kiosk. Aunt Zina has put a price tag on everything. Read each one aloud and then ask about the jam.',
          steps: [
            {
              do: 'Read the pickle tag: 45 ₽',
              ask: 'How do you say it?',
              replies: ['сорок пять рублей', 'пятьдесят четыре рубля', 'сорок пять рубля'],
              right: 0,
              why: 'Сорок is 40, пять is 5, and five takes рублей. The second is 54, the third has the wrong ending.',
            },
            {
              do: 'Read the honey tag: 101 ₽',
              ask: 'Which ending follows сто один?',
              replies: ['сто один рублей', 'сто один рубля', 'сто один рубль'],
              right: 2,
              why: 'A number that ends in one, except eleven, takes рубль: сто один рубль.',
            },
            {
              do: 'Read the jam tag: 33 ₽',
              ask: 'Which is right?',
              replies: ['тридцать три рубль', 'тридцать три рубля', 'тридцать три рублей'],
              right: 1,
              why: 'Three takes рубля. Тридцать is 30, and the last digit rules.',
            },
            {
              do: 'Ask Aunt Zina the price of the jam',
              ask: 'Which question is right?',
              replies: ['Варенье хочу рубль?', 'Сколько варенье стоит рублей?', 'Сколько стоит варенье?'],
              right: 2,
              why: 'Сколько стоит + the thing is the standard question. Варенье is jam.',
            },
            {
              do: 'Count out the coins',
              see: 'Aunt Zina holds up three fingers twice: «Тридцать три рубля.» You count out thirty-three rubles. “Спасибо!” “Пожалуйста!”',
            },
          ],
          record: 'Write three prices in Russian words, each with the right form of рубль.',
          after: 'Now you can read any price tag, and you will hear the ending before you hear the number.',
        },
      },
      { translate: { ask: 'Write in Russian: How much does bread cost?', accept: ['Сколько стоит хлеб', 'Сколько хлеб стоит', 'skolko stoit khleb', 'skolko stoit hleb', 'skolko khleb stoit'], hint: 'Сколько + стоит + хлеб.' } },
      { translate: { ask: 'Write in Russian: It costs thirty rubles.', accept: ['Это стоит тридцать рублей', 'Стоит тридцать рублей', 'Он стоит тридцать рублей', 'Она стоит тридцать рублей', 'Оно стоит тридцать рублей', 'on stoit tridtsat rubley', 'ona stoit tridtsat rubley', 'eto stoit tridtsat rubley', 'stoit tridtsat rubley', 'eto stoit tridcat rubley', 'stoit tridcat rubley', 'eto stoit tridtsat rublei', 'stoit tridtsat rublei', 'eto stoit tridtsat rublej', 'stoit tridtsat rublej'], hint: 'Тридцать takes the рублей ending.' } },
      {
        listen: {
          text: 'тридцать пять рублей',
          ask: 'What was the price?',
          replies: ['35 rubles', '53 rubles', '45 rubles'],
          right: 0,
          why: 'TREET-tsat pyaht: тридцать is 30 and пять is 5, so 35. Fifty-three would start with пятьдесят.',
        },
      },
      { speak: { text: 'Сколько стоит чай?', say: 'SKOHL-kah STOH-eet chay', means: 'How much is the tea?' } },
      { speak: { text: 'Двадцать один рубль.', say: 'DVAHT-tsat ah-DEEN roobl', means: 'Twenty-one rubles.' } },
      {
        explain: {
          ask: 'Explain how you choose between рубль, рубля and рублей.',
          look: ['last digit', 'one', 'two', 'five'],
          model: 'Look at the last digit. A number ending in 1 takes рубль, 2 to 4 take рубля, and the rest take рублей. The exception is 11 to 14, which always take рублей.',
        },
      },
      { pause: 'Вопросы? Any questions about the numbers or the ruble rule? Ask me: hold V to talk, or type it.' },
      { say: 'Practice the ending by saying prices as you pass a store. Say the number, then the right ruble word. Soon the ending will choose itself.' },
    ],
    recap: [
      'Count: 0 ноль, 1 один … 10 десять, 20 двадцать, 30 тридцать, 40 сорок, 50 пятьдесят, 100 сто.',
      'Ask Сколько стоит? and answer with Это стоит пятьдесят рублей.',
      'After 1, 21, 31 … use рубль. After 2, 3, 4, 22, 23, 24 use рубля. After 5–20 and 25–30 use рублей.',
      'Eleven to fourteen are an exception: always рублей. Fifteen (пятнадцать) and fifty (пятьдесят) sound alike, so listen closely.',
    ],
    words: [
      { term: 'сколько', means: 'how much, how many', say: 'SKOHL-kah' },
      { term: 'стоит', means: 'costs', say: 'STOH-eet' },
      { term: 'рубль', means: 'ruble (1)', say: 'roobl' },
      { term: 'рубля', means: 'rubles (2, 3, 4)', say: 'roob-LYAH' },
      { term: 'рублей', means: 'rubles (5 and more)', say: 'roob-LYAY' },
      { term: 'копейка', means: 'kopeck', say: 'kah-PYAY-kah' },
      { term: 'один, два, три', means: 'one, two, three', say: 'ah-DEEN, dvah, tree' },
      { term: 'пять, десять', means: 'five, ten', say: 'pyaht, DYEH-syat' },
      { term: 'двадцать', means: 'twenty', say: 'DVAHT-tsat' },
      { term: 'пятьдесят', means: 'fifty', say: 'pee-dee-SYAHT' },
      { term: 'сто', means: 'one hundred', say: 'stoh' },
      { term: 'тысяча', means: 'one thousand', say: 'TY-see-chah' },
    ],
    homework: {
      deed: 'Read ten real prices aloud in Russian with the right ruble word',
      how: 'Search online for a Russian grocery’s prices (try “цены на продукты”) or any price list in Russian. Write down ten prices, say each in words with the correct form of рубль, and check the numbers against Wiktionary. A real price list, or one you make up with the same numbers, also works.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ103-4',
    title: 'Is there any? У вас есть …? and нет + genitive (нет воды)',
    minutes: 14,
    goals: [
      'Ask У вас есть …? and answer Есть or Нет',
      'Say there is none with нет and the genitive: нет воды, нет хлеба',
      'Say what you do not have: У меня нет брата, У меня нет сдачи',
    ],
    steps: [
      {
        say: 'Привет! Sooner or later the shop is out of what you want. Russian has a precise way to say so, and it brings your third case: the genitive.',
        board: {
          title: 'RUSS 103 · Lesson 4: Is there any?',
          lines: [
            'У вас есть чай?   Do you have tea?',
            'Да, есть.   Yes, we do.',
            'Нет. Чая нет.   No. There is no tea.',
            'нет + genitive: нет чая, нет воды',
          ],
        },
      },
      { say: 'You know у меня есть from RUSS 102: “I have.” In a shop use вас: У вас есть …? literally “at you there is …?” The thing stays as it is.' },
      { phrase: { text: 'У вас есть чай?', say: 'oo vahs yest chay', means: 'Do you have tea?' } },
      { phrase: { text: 'Да, есть.', say: 'dah, yest', means: 'Yes, we do.' } },
      { say: 'Да, есть means “yes, there is.” The short answer is just Есть. And when there is none, you hear Нет. Now the interesting part: what comes after.' },
      { say: 'In Russian you do not say “no tea.” You say “of tea there is not”: нет чая. The word нет demands the genitive case, the form meaning “of.”' },
      {
        say: 'Masculine nouns take -а, or -я if they end in a soft sign or -й. Чай becomes чая. Хлеб becomes хлеба. Сыр becomes сыра.',
        board: {
          title: 'The genitive: masculine',
          lines: [
            'чай → чая       хлеб → хлеба',
            'сыр → сыра      сок → сока',
            'мёд → мёда      Нет чая. Нет хлеба.',
            'Order is free: Хлеба нет. Чая нет.',
          ],
        },
      },
      { phrase: { text: 'У нас нет хлеба.', say: 'oo nahs nyet KHLYEH-bah', means: 'We have no bread.' } },
      {
        say: 'Neuter nouns change -о to -а, and -е to -я. Молоко becomes молока. Варенье, jam, becomes варенья. The change is small and easy.',
        board: {
          title: 'The genitive: neuter',
          lines: [
            'молоко → молока      мясо → мяса',
            'яблоко → яблока      варенье → варенья',
            'Молока нет.   There is no milk.',
            'Borrowed кофе, меню, метро, такси never change',
          ],
        },
      },
      {
        say: 'Feminine nouns change -а to -ы, and -я to -и. Вода becomes воды. After г, к, х, ж, ч, ш and щ Russian never writes ы, so it writes и: книга, книги.',
        board: {
          title: 'The genitive: feminine',
          lines: [
            'вода → воды        сумка → сумки',
            'книга → книги      булочка → булочки',
            'станция → станции   соль → соли',
            'Нет воды.   Нет сумки.   Нет соли.',
            'spelling rule: after г к х ж ч ш щ write и, not ы',
          ],
        },
      },
      { phrase: { text: 'Нет воды.', say: 'nyet vah-DY', means: 'There is no water.' } },
      { speak: { text: 'Молока нет.', say: 'mah-lah-KAH nyet', means: 'There is no milk.' } },
      {
        check: {
          ask: 'Which is right? «У нас нет ___.» (water, вода)',
          replies: ['вода', 'воды', 'воду'],
          right: 1,
          why: 'Нет asks for the genitive, and feminine -а becomes -ы: воды. Воду is the accusative, for things you want.',
        },
      },
      {
        say: 'The same нет says what a person does not have. In RUSS 102 you said у меня есть брат. The opposite is У меня нет брата. Брат becomes брата.',
        board: {
          title: 'У меня нет …',
          lines: [
            'У меня есть брат.   →   У меня нет брата.',
            'У меня есть сестра.   →   У меня нет сестры.',
            'У меня нет сдачи.   I have no change. (a cashier’s line)',
            'У меня нет времени.   I have no time. (learn it whole)',
          ],
        },
      },
      { phrase: { text: 'У меня нет брата.', say: 'oo mee-NYAH nyet BRAH-tah', means: 'I have no brother.' } },
      { say: 'Сдача is the change a seller hands back. So У меня нет сдачи is what a cashier says when you pay with a big note: “I have no change for that.”' },
      { phrase: { text: 'У меня нет сдачи.', say: 'oo mee-NYAH nyet ZDAH-chee', means: 'I have no change (to give you).' } },
      { speak: { text: 'Чая нет, но есть кофе.', say: 'CHAH-yah nyet, noh yest KOH-fyeh', means: 'There is no tea, but there is coffee.' } },
      { speak: { text: 'У меня нет времени.', say: 'oo mee-NYAH nyet VRYEH-mee-nee', means: 'I have no time.' } },
      {
        check: {
          ask: 'Which means “I have no brother”?',
          replies: ['У меня нет брата', 'У меня нет брат', 'У меня не есть брата'],
          right: 0,
          why: 'У меня нет + the genitive. Брат becomes брата. The English habit “not have” does not carry over: you never say не есть here.',
        },
      },
      { say: 'Нет also works alone, as a plain “no.” У вас есть сыр? Нет. Add the genitive when you want to be clear: Сыра нет. Both are fine.' },
      { say: 'Change the person and the pattern asks anything. У вас есть …? goes to a stranger and У тебя есть …? to a friend. Нет works with both.' },
      {
        check: {
          ask: 'Aunt Zina says «Хлеба нет». What does she mean?',
          replies: ['The bread is fresh', 'There is no bread', 'The bread is expensive'],
          right: 1,
          why: 'Хлеба is the genitive of хлеб, and нет means there is none. Putting it first, Хлеба нет, is a very natural way to say it.',
        },
      },
      { say: 'Do not panic over endings. A shopkeeper will understand нет воду. But the right form is easy now, and it shows you listened.' },
      {
        lab: {
          title: 'Asking Aunt Zina what she has',
          at: 2,
          intro: 'Go back to the market kiosk. Ask Aunt Zina what she has today, and listen for the genitive when she is out of something.',
          steps: [
            {
              do: 'Ask: У вас есть мёд?',
              see: 'Aunt Zina points to the shelf of jars: «Да, есть.» Yes, there is. You take one for later.',
            },
            {
              do: 'Ask: У вас есть молоко?',
              ask: 'She says «Молока нет». What does that mean?',
              replies: ['There is no milk today', 'The milk is expensive', 'The milk is over there'],
              right: 0,
              why: 'Молока is the genitive of молоко, and нет means there is none.',
            },
            {
              do: 'Ask: У вас есть чай?',
              ask: 'She says «Чая нет, но есть кофе». What does she have?',
              replies: ['Tea', 'Coffee', 'Neither'],
              right: 1,
              why: 'Чая нет means no tea. Но is “but,” and есть кофе is “there is coffee.” Кофе never changes.',
            },
            {
              do: 'Pay for the honey with a 1000-ruble note',
              ask: 'Aunt Zina sighs: «У меня нет сдачи.» What does she mean?',
              replies: ['She has no change for that note', 'She has no honey left', 'The honey is free today'],
              right: 0,
              why: 'Сдача is the change a seller gives back. After нет it becomes сдачи, -а to -и, because ч never takes ы.',
            },
            {
              do: 'You pay with a 200-ruble note instead, and she offers a bag',
              ask: 'You did not bring one. How do you say “I have no bag”?',
              replies: ['У меня нет сумка', 'У меня нет сумки', 'Нет у меня сумку'],
              right: 1,
              why: 'Нет asks for the genitive. Сумка becomes сумки, with -и, not -ы, because the letter before it is к.',
            },
            {
              do: 'Aunt Zina laughs',
              see: '«Ничего, вот пакет!» she says, drops the honey into a plastic bag and counts out ninety-nine rubles in change. “Never mind, here is a bag.”',
            },
          ],
          record: 'Write two things your kitchen has and two it does not, with есть and нет.',
          after: 'You can now ask for it, ask politely, pay, and hear that it is all gone. That is shopping in Russian.',
        },
      },
      { translate: { ask: 'Write in Russian: There is no water.', accept: ['Нет воды', 'Воды нет', 'У нас нет воды', 'Здесь нет воды', 'Тут нет воды', 'net vody', 'nyet vody', 'vody net', 'vody nyet'], hint: 'Нет + the genitive of вода.' } },
      { translate: { ask: 'Write in Russian: Do you have tea? (formal)', accept: ['У вас есть чай', 'У вас чай есть', 'u vas est chay', 'u vas chay est', 'u vas chai yest', 'u vas est chai', 'u vas yest chay', 'u vas yest chai'], hint: 'У вас есть + the plain word for tea.' } },
      {
        listen: {
          text: 'У нас нет сыра.',
          ask: 'What does she say?',
          replies: ['There is no cheese', 'There is no bread', 'There is cheese'],
          right: 0,
          why: 'oo nahs nyet SY-rah: сыра is the genitive of сыр, cheese, and нет means there is none.',
        },
      },
      {
        explain: {
          ask: 'Explain how to say “there is no tea” and “there is no water,” and why the endings differ.',
          look: ['нет', 'genitive', 'masculine', 'feminine'],
          model: 'Нет asks for the genitive. Masculine чай becomes чая, so Чая нет. Feminine вода becomes воды, so Воды нет. Masculine takes -а, feminine -а becomes -ы.',
        },
      },
      { pause: 'Вопросы? Any questions about нет or the genitive? Ask me: hold V to talk, or type it.' },
      { say: 'You now have the accusative for what you want and the genitive for what is missing. Two new cases already, and the others work the same way.' },
    ],
    recap: [
      'Ask У вас есть …? and answer Есть or Нет. After есть the noun does not change.',
      'Нет takes the genitive: masculine -а, neuter -о becomes -а, feminine -а becomes -ы, so нет чая, нет молока, нет воды.',
      'After г к х ж ч ш щ the ending is -и, not -ы: книга, книги.',
      'У меня нет брата, У меня нет сдачи, У меня нет времени say what you do not have.',
    ],
    words: [
      { term: 'есть', means: 'there is, I have (with у)', say: 'yest' },
      { term: 'нет', means: 'there is no', say: 'nyet' },
      { term: 'у вас есть …?', means: 'do you have …?', say: 'oo vahs yest' },
      { term: 'но', means: 'but', say: 'noh' },
      { term: 'нет воды', means: 'there is no water', say: 'nyet vah-DY' },
      { term: 'нет хлеба', means: 'there is no bread', say: 'nyet KHLYEH-bah' },
      { term: 'нет молока', means: 'there is no milk', say: 'nyet mah-lah-KAH' },
      { term: 'нет чая', means: 'there is no tea', say: 'nyet CHAH-yah' },
      { term: 'сыр', means: 'cheese', say: 'syr' },
      { term: 'сдача', means: 'change (money back)', say: 'ZDAH-chah' },
      { term: 'время', means: 'time', say: 'VRYEH-myah' },
      { term: 'ничего', means: 'never mind, nothing', say: 'nee-chee-VOH' },
    ],
    homework: {
      deed: 'Inventory your fridge in Russian: ten lines with есть and нет',
      how: 'Open your fridge and pantry. Write ten sentences: five with «У меня есть …» and five with «У меня нет …» using the genitive (нет молока, нет воды, нет сыра). Check each noun’s gender and its genitive in Wiktionary. Then read the list aloud as if telling a friend what to buy.',
      link: 'https://en.wiktionary.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'russ103-5',
    title: 'Drill: asking for ten things, one ending at a time',
    minutes: 12,
    goals: [
      'Run the three-question check that tells you when a noun changes',
      'Order one of something with один, одна, одно: одну чашку',
      'Catch the three most common ending mistakes in your own sentences',
    ],
    steps: [
      {
        say: 'Привет! Unit 1 gave you the rule. Today it becomes a habit, because in a shop nobody waits while you think about endings.',
        board: {
          title: 'RUSS 103 · Lesson 5: The ending drill',
          lines: [
            'Say the word. Look at its last letter.',
            '-а → -у        -я → -ю',
            '-ь, a consonant, -о, -е: no change',
            'Then say it fast, ten times',
          ],
        },
      },
      { say: 'Think of a tiny checklist that runs in half a second, like glancing at a price tag. Last letter first, then change it or leave it.' },
      {
        say: 'Here are the three questions. Run them on every noun you want, until you stop noticing that you are running them.',
        board: {
          title: 'Three quick questions',
          lines: [
            '1. Is it feminine, ending in -а or -я?',
            '2. Yes → -у or -ю: чашку, песню',
            '3. No → say it as it is: хлеб, молоко, соль',
            'Feminine -ь words stay put: соль, ночь',
          ],
        },
      },
      { phrase: { text: 'Я хочу чашку.', say: 'ya khah-CHOO CHAHSH-koo', means: 'I want a cup.' } },
      { say: 'Now count with it. The word “one” has three forms, and the feminine one is an accusative too: один, одна, одно.' },
      {
        say: 'Order one of anything this way. Masculine and neuter “one” look the same as always. Feminine одна turns into одну.',
        board: {
          title: 'One: один, одна, одно',
          lines: [
            'один билет · один хлеб',
            'одна чашка → одну чашку',
            'одно яблоко · одно молоко',
            'Only the feminine form changes',
          ],
        },
      },
      { phrase: { text: 'Одну чашку, пожалуйста.', say: 'ahd-NOO CHAHSH-koo pah-ZHAHL-stah', means: 'One cup, please.' } },
      { phrase: { text: 'Один билет, пожалуйста.', say: 'ah-DEEN bee-LYET pah-ZHAHL-stah', means: 'One ticket, please.' } },
      { speak: { text: 'Дайте, пожалуйста, ложку.', say: 'DAY-tyeh pah-ZHAHL-stah LOHSH-koo', means: 'Please give me a spoon.' } },
      {
        check: {
          ask: 'Which is right? «Дайте, пожалуйста, ___.» (a spoon, ложка)',
          replies: ['ложка', 'ложки', 'ложку'],
          right: 2,
          why: 'Ложка is feminine, so the thing you ask for is ложку. Ложки is the form you meet after нет, not after дайте.',
        },
      },
      { say: 'Listen to the stress as well. In вода it is on the last syllable, but in воду it jumps to the front: VOH-doo. Say the whole word, not the tail.' },
      {
        say: 'Learners make three mistakes again and again. Knowing them is half the cure, because you will hear them in your own mouth first.',
        board: {
          title: 'Three common mistakes',
          lines: [
            'Я хочу вода → Я хочу воду',
            'Я хочу хлебу → Я хочу хлеб',
            'Я хочу солю → Я хочу соль',
            'Not changed · changed too much · changed a -ь word',
          ],
        },
      },
      { say: 'Mistake two deserves a warning. Хлебу is a real form, but it is another case, “to the bread.” A -у on a masculine word means something else.' },
      { speak: { text: 'Я хочу тарелку.', say: 'ya khah-CHOO tah-RYEL-koo', means: 'I want a plate.' } },
      { phrase: { text: 'Я хочу соль.', say: 'ya khah-CHOO sohl', means: 'I want salt.' } },
      {
        check: {
          ask: 'Which of these words does NOT change when you want it?',
          replies: ['чашка', 'соль', 'книга'],
          right: 1,
          why: 'Соль is feminine but ends in a soft sign, so it stays соль. Чашка becomes чашку, and книга becomes книгу.',
        },
      },
      { say: 'When you are unsure in a real shop, copy the shape of a sentence you know cold, such as Я хочу воду, and swap in the new word.' },
      { say: 'Time to try it with your hands. Dasha’s blocks make the change something you can see and move, not just a rule on a board.' },
      {
        lab: {
          title: 'Sorting the blocks by gender',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has built five words and wants each one sorted: does the last block change when you want it?',
          steps: [
            {
              do: 'Build ТАРЕЛКА and say “I want it”',
              ask: 'What happens to the last block?',
              replies: ['А becomes У: тарелку', 'Nothing changes', 'А becomes Ы: тарелки'],
              right: 0,
              why: 'Тарелка is feminine and ends in -а, so the thing you want is тарелку.',
            },
            {
              do: 'Build СОЛЬ and hold up the soft sign',
              ask: 'How do you say “I want salt”?',
              replies: ['Я хочу солю', 'Я хочу соли', 'Я хочу соль'],
              right: 2,
              why: 'A feminine word in -ь does not change. Соли is the genitive, which belongs after нет.',
            },
            {
              do: 'Build ЧАЙНИК, a kettle',
              see: 'Dasha shows that a kettle is masculine and not alive, so it stays ЧАЙНИК. «Я хочу чайник.»',
            },
            {
              do: 'Build КОНФЕТА, a candy',
              ask: 'How do you say “I want a candy”?',
              replies: ['Я хочу конфету', 'Я хочу конфета', 'Я хочу конфеты'],
              right: 0,
              why: 'Конфета ends in -а, so it becomes конфету. Конфеты would be “candies” or “of a candy,” not what you want here.',
            },
          ],
          record: 'Write the three questions in your own words, with one noun for each answer.',
          after: 'Dasha sweeps the blocks into a heap and grins. «Молодец!» Last letter, then change or leave.',
        },
      },
      {
        solve: {
          title: 'How many words change?',
          prompt: 'Of these six words, how many change when you say you want them: вода, хлеб, ложка, молоко, соль, песня? Type a number.',
          answer: 3,
          hints: ['Only feminine words ending in -а or -я change.', 'Look for -а and -я: вода, ложка, песня.'],
          solution: 'Вода → воду, ложка → ложку, песня → песню change. Хлеб, молоко and соль stay the same. That makes 3.',
          after: 'Three of six. Half your nouns change, and now you know which half.',
        },
      },
      {
        solve: {
          title: 'Type the ending',
          prompt: 'Type the missing word: «Я хочу ___.» (a bottle, бутылка)',
          answer: 'бутылку',
          accept: ['butylku', 'butilku'],
          hints: ['Бутылка is feminine and ends in -а.', 'Change the last letter -а to -у.'],
          solution: 'Бутылка ends in -а, so the accusative is бутылку: Я хочу бутылку.',
        },
      },
      { translate: { ask: 'Write in Russian: I want a spoon.', accept: ['Я хочу ложку', 'Хочу ложку', 'ya khochu lozhku', 'khochu lozhku', 'ya hochu lozhku', 'hochu lozhku'], hint: 'Хочу + the accusative of ложка.' } },
      { translate: { ask: 'Write in Russian: One ticket, please.', accept: ['Один билет, пожалуйста', 'Пожалуйста, один билет', 'Дайте один билет, пожалуйста', 'Можно один билет, пожалуйста', 'odin bilet pozhaluysta', 'pozhaluysta odin bilet', 'dayte odin bilet pozhaluysta', 'mozhno odin bilet pozhaluysta', 'odin bilet pozhalujsta', 'odin bilet pozhaluista'], hint: 'Один is the masculine “one.”' } },
      {
        listen: {
          text: 'Дайте, пожалуйста, одну бутылку.',
          ask: 'What does she ask for?',
          replies: ['A bottle', 'A bag', 'A ticket'],
          right: 0,
          why: 'DAY-tyeh pah-ZHAHL-stah ahd-NOO boo-TYL-koo: бутылку is the accusative of бутылка, a bottle. Одну is the feminine “one.”',
        },
      },
      { speak: { text: 'Я хочу одну конфету.', say: 'ya khah-CHOO ahd-NOO kahn-FYEH-too', means: 'I want one candy.' } },
      {
        check: {
          ask: 'Which is right? «У меня один ___ и одна ___.» (ticket, bag: билет, сумка)',
          replies: ['билет · сумка', 'билет · сумку', 'билета · сумка'],
          right: 0,
          why: 'After У меня, “I have,” the things you have stay in the plain form: один билет, одна сумка. The accusative is for what you ask for.',
        },
      },
      {
        note: {
          prompt: 'Write your three-question check in your own words, with one example word for each answer.',
          example: '1. Feminine in -а or -я? 2. Yes: change it. 3. No: leave it.',
        },
      },
      { say: 'Say each ending out loud when you practice. Hearing your own voice put -у on a word trains your ear more than reading ever will.' },
      { pause: 'Вопросы? Any questions about the drill, one/одну, or the mistakes? Ask me: hold V to talk, or type it.' },
      { say: 'Next lesson we count orders. Ten drills a day beat one long session a week: say your ten things aloud tomorrow morning.' },
    ],
    recap: [
      'Run three questions on a noun you want: feminine in -а or -я? Then change it to -у or -ю. If not, leave it.',
      'The feminine “one” is одна, and it becomes одну when you order it: Одну чашку, пожалуйста. Один and одно do not change.',
      'The usual mistakes: no change on a feminine word, -у forced onto a masculine word, and changing a -ь word.',
      'The stress moves in воду: say the whole word with its new stress, not only the new ending.',
    ],
    words: [
      { term: 'один, одна, одно', means: 'one (m, f, n)', say: 'ah-DEEN, ahd-NAH, ahd-NOH' },
      { term: 'одну', means: 'one (feminine, the thing wanted)', say: 'ahd-NOO' },
      { term: 'ложка, ложку', means: 'spoon', say: 'LOHSH-kah, LOHSH-koo' },
      { term: 'тарелка, тарелку', means: 'plate', say: 'tah-RYEL-kah, tah-RYEL-koo' },
      { term: 'бутылка, бутылку', means: 'bottle', say: 'boo-TYL-kah, boo-TYL-koo' },
      { term: 'конфета, конфету', means: 'candy', say: 'kahn-FYEH-tah, kahn-FYEH-too' },
      { term: 'билет', means: 'ticket', say: 'bee-LYET' },
      { term: 'соль', means: 'salt', say: 'sohl' },
      { term: 'чайник', means: 'kettle, teapot', say: 'CHAY-neek' },
    ],
    homework: {
      deed: 'Label ten things at home in Russian and say «Я хочу …» for each',
      how: '1. Choose ten things around your home, at least five feminine (ложка, чашка, тарелка, бутылка, сумка).\n2. Write each name on a sticky note or a page, with its gender noted.\n3. Say «Я хочу …» for each one with the right ending.\n4. Look up any gender you are unsure of in Wiktionary.\n5. Take a photo of the labeled things or of your list.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'russ103-6',
    title: 'Counting your order: два билета, пять билетов',
    minutes: 13,
    goals: [
      'Order several of one thing: два билета, три чашки, пять булочек',
      'Add up an order and say the total with the right рубль form',
      'Work out your change from a bill',
    ],
    steps: [
      {
        say: 'Привет! You can ask for one thing. Real orders come in twos and fives: two tickets, three coffees. Numbers change the noun, as with рубль.',
        board: {
          title: 'RUSS 103 · Lesson 6: Counting your order',
          lines: [
            'один билет · два билета · пять билетов',
            'одна чашка · две чашки · пять чашек',
            'The same pattern as рубль · рубля · рублей',
          ],
        },
      },
      { say: 'Recall the ruble rule from lesson 3: one, then two to four, then five and more. Every noun you count follows that same three-way split.' },
      {
        say: 'After one, the plain word. After two, three and four, the genitive singular, the form you use after нет. After five and more, the genitive plural.',
        board: {
          title: 'Masculine: билет, пакет, сок',
          lines: [
            '1 билет · 2, 3, 4 билета · 5 билетов',
            '1 пакет · 2, 3, 4 пакета · 5 пакетов',
            '1 сок · 2, 3, 4 сока · 5 соков',
            'Plural genitive: add -ов to most hard masculine words',
          ],
        },
      },
      { phrase: { text: 'Два билета, пожалуйста.', say: 'dvah bee-LYEH-tah pah-ZHAHL-stah', means: 'Two tickets, please.' } },
      { phrase: { text: 'Пять билетов.', say: 'pyaht bee-LYEH-tahf', means: 'Five tickets.' } },
      {
        say: 'Feminine words follow the same split. Two to four use -ы or -и, like нет воды. For five and more the -а simply drops, and a vowel may slip in between.',
        board: {
          title: 'Feminine: чашка, булочка, банка',
          lines: [
            'одна чашка · две чашки · пять чашек',
            'одна булочка · три булочки · пять булочек',
            'одна банка · две банки · пять банок',
            'Two for women’s words is две, not два',
          ],
        },
      },
      { say: 'Do not try to learn the whole plural system now. Learn six chunks well: билет, пакет, чашка, булочка, банка and яблоко. They cover most orders.' },
      { phrase: { text: 'Три булочки, пожалуйста.', say: 'tree BOO-lahch-kee pah-ZHAHL-stah', means: 'Three rolls, please.' } },
      { phrase: { text: 'Пять булочек.', say: 'pyaht BOO-lah-chyek', means: 'Five rolls.' } },
      { speak: { text: 'Две чашки, пожалуйста.', say: 'dvyeh CHAHSH-kee pah-ZHAHL-stah', means: 'Two cups, please.' } },
      {
        say: 'Neuter words work the same way. Яблоко, an apple, gives одно яблоко, два яблока and пять яблок.',
        board: {
          title: 'Neuter: яблоко',
          lines: [
            'одно яблоко',
            'два, три, четыре яблока',
            'пять яблок',
            'Use two apples: Два яблока, пожалуйста.',
          ],
        },
      },
      { speak: { text: 'Два билета и три булочки.', say: 'dvah bee-LYEH-tah ee tree BOO-lahch-kee', means: 'Two tickets and three rolls.' } },
      {
        check: {
          ask: 'Which is right? «Пять ___, пожалуйста.» (tickets, билет)',
          replies: ['билета', 'билетов', 'билеты'],
          right: 1,
          why: 'After five and more, the genitive plural: билетов. Билета is for two, three and four tickets.',
        },
      },
      { say: 'Now money. Add the prices, say the total with the right ruble word, and you can order for a whole family.' },
      { say: 'Mind the one catch: за, “for,” often shows up in prices, as in два билета за сто рублей, two tickets for a hundred. It is a chunk for now.' },
      { say: 'Prices in a shop are quoted per item. So multiply, add, and only then say the total aloud, the way a cashier does.' },
      {
        say: 'The seller says Всего, “in all,” or С вас, “from you.” Then comes the number. Say it back to check it: двести рублей, yes?',
        board: {
          title: 'The total',
          lines: [
            'Всего сто двадцать рублей.   120 in all.',
            'С вас сорок пять рублей.   45 from you.',
            'Вот двести рублей.   Here is 200.',
            'Ваша сдача — восемьдесят рублей.   Change: 80.',
          ],
        },
      },
      { speak: { text: 'Всего сто двадцать рублей.', say: 'fsee-VOH stoh DVAHT-tsat roob-LYAY', means: 'A hundred and twenty rubles in all.' } },
      {
        check: {
          ask: 'Which is right? «Две ___, пожалуйста.» (cups, чашка)',
          replies: ['чашки', 'чашка', 'чашек'],
          right: 0,
          why: 'Two takes the genitive singular, and the feminine form is две чашки. Чашек is for five and more.',
        },
      },
      {
        solve: {
          title: 'The total',
          prompt: 'Two tickets at 45 rubles each and one roll at 30 rubles. How many rubles in all?',
          answer: 120,
          unit: 'rubles',
          hints: ['Two tickets at 45: 45 + 45.', 'Add the roll: 90 + 30.'],
          solution: 'Two tickets: 45 × 2 = 90. The roll: 30. Total 90 + 30 = 120, so сто двадцать рублей.',
        },
      },
      {
        solve: {
          title: 'Your change',
          prompt: 'The bill is 180 rubles. You hand over 200. How much change should you get?',
          answer: 20,
          unit: 'rubles',
          hints: ['Change is what you gave minus what you owe.', '200 − 180.'],
          solution: '200 − 180 = 20, so the change is двадцать рублей.',
        },
      },
      {
        lab: {
          title: 'Aunt Zina’s big order',
          at: 2,
          intro: 'Go to the kiosk. A school group needs jars and rolls, and Aunt Zina needs someone to order clearly and check the sum.',
          steps: [
            {
              do: 'Order two jars of honey',
              ask: 'Which is right for “two jars” (банка)?',
              replies: ['Две банки, пожалуйста', 'Два банки, пожалуйста', 'Две банка, пожалуйста'],
              right: 0,
              why: 'Банка is feminine, so two is две, and the noun takes the genitive singular: банки.',
            },
            {
              do: 'Order five rolls',
              ask: 'How do you say “five rolls” (булочка)?',
              replies: ['Пять булочка', 'Пять булочки', 'Пять булочек'],
              right: 2,
              why: 'After five the -а drops and a vowel slips in: булочек. Булочки is for two, three and four.',
            },
            {
              do: 'She slides the beads of her abacus',
              see: '«Всего сто сорок рублей,» says Aunt Zina, and shows you the beads. A hundred and forty.',
            },
            {
              do: 'Hand her 200 rubles',
              ask: 'How much change should come back?',
              replies: ['40 rubles', '60 rubles', '80 rubles'],
              right: 1,
              why: '200 − 140 = 60, шестьдесят рублей.',
            },
            {
              do: 'She counts it out: «Сдача — шестьдесят рублей»',
              ask: 'Is the ruble word right after шестьдесят?',
              replies: ['Yes: sixty takes рублей', 'No: it should be рубля', 'No: it should be рубль'],
              right: 0,
              why: 'Sixty is five or more and ends in a zero, so it takes рублей. Рубля is only for 2, 3 and 4 (and 22, 23, 24).',
            },
          ],
          record: 'Write the order you made at the kiosk and the total you checked.',
          after: 'Aunt Zina nods at your sums. «Вот это покупатель!» she says, “now that is a customer.”',
        },
      },
      { translate: { ask: 'Write in Russian: Two tickets, please.', accept: ['Два билета, пожалуйста', 'Пожалуйста, два билета', 'Дайте два билета, пожалуйста', 'Два билета', 'dva bileta pozhaluysta', 'pozhaluysta dva bileta', 'dayte dva bileta pozhaluysta', 'dva bileta', 'dva bileta pozhalujsta', 'dva bileta pozhaluista'], hint: 'Two takes билет in the form билета.' } },
      { translate: { ask: 'Write in Russian: Five rolls, please.', accept: ['Пять булочек, пожалуйста', 'Пожалуйста, пять булочек', 'Дайте пять булочек, пожалуйста', 'Пять булочек', 'pyat bulochek pozhaluysta', 'pozhaluysta pyat bulochek', 'dayte pyat bulochek pozhaluysta', 'pyat bulochek', 'pyat bulochek pozhalujsta'], hint: 'After пять, the -а of булочка drops and -е- slips in.' } },
      {
        listen: {
          text: 'Пять билетов, пожалуйста.',
          ask: 'How many tickets does she want?',
          replies: ['Two', 'Five', 'Three'],
          right: 1,
          why: 'pyaht bee-LYEH-tahf: пять is five, and билетов is the form that goes with five and more.',
        },
      },
      {
        explain: {
          ask: 'Explain how you choose the form of a noun after a number, with билет as your example.',
          look: ['one', 'two', 'five', 'genitive'],
          model: 'After one, the plain word: один билет. After two, three and four, the genitive singular: два билета. After five and more, the genitive plural: пять билетов.',
        },
      },
      {
        check: {
          ask: 'Which is right? «Три ___.» (apples, яблоко)',
          replies: ['яблок', 'яблоко', 'яблока'],
          right: 2,
          why: 'Three takes the genitive singular: яблока. Яблок is for five and more.',
        },
      },
      { say: 'One habit helps: when you hear a number, listen for the noun’s ending. It tells you whether you heard two, three or five before you do the sum.' },
      { pause: 'Вопросы? Any questions about counting things or working out the total? Ask me: hold V to talk, or type it.' },
      { say: 'Say your order and its total aloud every time, even at home. Once the numbers and the endings come together, a ticket window holds no fear.' },
    ],
    recap: [
      'After one, the plain word. After two to four, the genitive singular: два билета. After five and up, the genitive plural: пять билетов.',
      'Two is две for feminine words: две чашки. The -а drops after five, with a vowel slipping in: пять чашек, пять булочек.',
      'Learn билет, пакет, чашка, булочка, банка and яблоко as chunks; they cover most orders.',
      'Total and change are plain arithmetic, said with the right рубль form: Всего сто двадцать рублей, Сдача — двадцать рублей.',
    ],
    words: [
      { term: 'пакет', means: 'bag (plastic or paper)', say: 'pah-KYET' },
      { term: 'чашка', means: 'cup', say: 'CHAHSH-kah' },
      { term: 'булочка', means: 'roll, bun', say: 'BOO-lahch-kah' },
      { term: 'банка', means: 'jar, can', say: 'BAHN-kah' },
      { term: 'яблоко', means: 'apple', say: 'YAH-blah-kah' },
      { term: 'всего', means: 'in all, in total', say: 'fsee-VOH' },
      { term: 'с вас', means: 'from you (what you owe)', say: 's vahs' },
      { term: 'вот', means: 'here is', say: 'voht' },
      { term: 'сдача', means: 'change', say: 'ZDAH-chah' },
      { term: 'две', means: 'two (with feminine words)', say: 'dvyeh' },
    ],
    homework: {
      deed: 'Write a Russian order of three items with prices and the total in rubles',
      how: '1. Choose a real or imagined order of three different things (for example tickets, rolls, tea).\n2. Write each with its quantity in Russian, using the right form after the number.\n3. Give each a price and add them up, then write the total as «Всего … рублей» with the right ruble word.\n4. Add what you would hand over and the change.\n5. Check the genders and forms in Wiktionary and say the whole order aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'russ103-7',
    title: 'Missing and without: нет, без and the genitive',
    minutes: 13,
    goals: [
      'Say what is missing with нет on masculine, neuter and feminine words',
      'Say “without” with без and the genitive: чай без сахара',
      'Read and answer the shop sign «Нет в наличии»',
    ],
    steps: [
      {
        say: 'Привет! You met the genitive after нет. Today it works harder: it also follows без, “without,” and appears on real shop signs.',
        board: {
          title: 'RUSS 103 · Lesson 7: Missing and without',
          lines: [
            'У нас нет сахара.   We have no sugar.',
            'Чай без сахара.   Tea without sugar.',
            'Нет в наличии.   Out of stock.',
            'нет and без both ask for the genitive',
          ],
        },
      },
      { say: 'Quick refresh from lesson 4. Masculine and neuter nouns end in -а or -я in the genitive. Feminine nouns end in -ы or -и.' },
      {
        say: 'Work through a few new ones in your head: сахар, sugar, becomes сахара. Лимон, a lemon, becomes лимона. Масло, butter, becomes масла.',
        board: {
          title: 'The genitive, a few more',
          lines: [
            'сахар → сахара      лимон → лимона',
            'масло → масла       мясо → мяса',
            'конфета → конфеты   сметана → сметаны',
            'ручка → ручки       соль → соли',
          ],
        },
      },
      { phrase: { text: 'Сахара нет.', say: 'SAH-khah-rah nyet', means: 'There is no sugar.' } },
      { say: 'Watch the last two lines. Ручка, a pen, takes -и, because к never takes -ы. Feminine words in -ь also take -и: соли.' },
      {
        say: 'Без means “without,” and it always takes the genitive. The endings you used after нет work after без too: a new place, not a new rule.',
        board: {
          title: 'без + genitive',
          lines: [
            'чай без сахара   tea without sugar',
            'кофе без молока   coffee without milk',
            'суп без мяса   soup without meat',
            'чай без лимона   tea without lemon',
          ],
        },
      },
      { phrase: { text: 'Чай без сахара, пожалуйста.', say: 'chay byez SAH-khah-rah pah-ZHAHL-stah', means: 'Tea without sugar, please.' } },
      { phrase: { text: 'Кофе без молока.', say: 'KOH-fyeh byez mah-lah-KAH', means: 'Coffee without milk.' } },
      { say: 'The opposite word is с, “with,” but it takes another case. For now learn two chunks whole: чай с лимоном, tea with lemon, and кофе с молоком.' },
      { phrase: { text: 'Чай с лимоном, пожалуйста.', say: 'chay s lee-MOH-nahm pah-ZHAHL-stah', means: 'Tea with lemon, please.' } },
      { speak: { text: 'Суп без мяса.', say: 'soop byez MYAH-sah', means: 'Soup without meat.' } },
      {
        check: {
          ask: 'Which is right? «Кофе без ___.» (milk, молоко)',
          replies: ['молоко', 'молока', 'молоку'],
          right: 1,
          why: 'Без takes the genitive, and neuter -о becomes -а: молока. Молоко is the plain word, and молоку is another case.',
        },
      },
      {
        say: 'Now the sign you will see in shops and on websites: «Нет в наличии». It means “not in stock,” and its opposite is «В наличии», “in stock.”',
        board: {
          title: 'Signs and answers',
          lines: [
            'Нет в наличии.   Out of stock.',
            'В наличии.   In stock.',
            'Чая нет.   Нет чая.   Both fine.',
            'У нас нет … = We have no …',
          ],
        },
      },
      { say: 'Learn «в наличии» whole. It is a chunk, so do not break it into cases yet. Just match «нет в наличии» with “sold out” in your mind.' },
      { say: 'You will see these signs on shelves, in online shops and on café menus. Reading them is a skill you can use the first day you land.' },
      { phrase: { text: 'Нет в наличии.', say: 'nyet v nah-LEE-chee-ee', means: 'Out of stock.' } },
      { speak: { text: 'Борща нет.', say: 'bahr-SHAH nyet', means: 'There is no borscht.' } },
      { speak: { text: 'У меня нет ручки.', say: 'oo mee-NYAH nyet ROOCH-kee', means: 'I have no pen.' } },
      {
        check: {
          ask: 'Which is right? «У нас нет ___.» (a bottle, бутылка)',
          replies: ['бутылки', 'бутылку', 'бутылка'],
          right: 0,
          why: 'Нет asks for the genitive, and feminine -а becomes -и after к: бутылки. Бутылку is the accusative, for things you want.',
        },
      },
      {
        lab: {
          title: 'Aunt Zina’s empty shelves',
          at: 2,
          intro: 'Visit the kiosk. It is late, and Aunt Zina’s shelves are running bare. Listen for what is missing and what is left.',
          steps: [
            {
              do: 'She points to an empty shelf: «Сахара нет»',
              ask: 'What is missing?',
              replies: ['Sugar', 'Salt', 'Honey'],
              right: 0,
              why: 'Сахара is the genitive of сахар, sugar, and нет says there is none.',
            },
            {
              do: 'She turns to the jars: «Соли нет, но есть мёд»',
              ask: 'What does she have and what not?',
              replies: ['No salt, but honey', 'No honey, but salt', 'No salt and no honey'],
              right: 0,
              why: 'Соли нет: no salt. Но есть мёд: but there is honey.',
            },
            {
              do: 'You order tea, and want no sugar',
              ask: 'How do you say “tea without sugar”?',
              replies: ['Чай без сахар', 'Чай без сахара', 'Чай без сахару'],
              right: 1,
              why: 'Без asks for the genitive: сахар becomes сахара.',
            },
            {
              do: 'She taps a card on the jam jar: «Нет в наличии»',
              ask: 'What does the card tell you?',
              replies: ['The jam is on sale', 'The jam is out of stock', 'The jam costs less'],
              right: 1,
              why: '«Нет в наличии» means the item is not in stock, so you will not find it today.',
            },
          ],
          record: 'Write two things your kitchen lacks, using нет, and two drinks you take without something, using без.',
          after: 'Aunt Zina locks the little window. «Приходите завтра!» “Come tomorrow!” You now read the shelves.',
        },
      },
      {
        solve: {
          title: 'Type the genitive',
          prompt: 'Type the missing word: «У нас нет ___.» (a candy, конфета)',
          answer: 'конфеты',
          accept: ['konfety', 'konfeti'],
          hints: ['Нет asks for the genitive, and конфета is feminine.', 'Feminine -а becomes -ы, but after к г х ж ч ш щ it is -и.'],
          solution: 'Конфета ends in -а, preceded by т, not a spelling-rule letter, so the genitive is конфеты: У нас нет конфеты.',
        },
      },
      {
        solve: {
          title: 'After без',
          prompt: 'Type the missing word: «Чай без ___.» (lemon, лимон)',
          answer: 'лимона',
          accept: ['limona'],
          hints: ['Без takes the genitive, and лимон is masculine.', 'Masculine nouns add -а.'],
          solution: 'Лимон is masculine, so the genitive adds -а: лимона. Чай без лимона.',
        },
      },
      { translate: { ask: 'Write in Russian: There is no sugar.', accept: ['Сахара нет', 'Нет сахара', 'У нас нет сахара', 'Здесь нет сахара', 'sakhara net', 'sahara net', 'net sakhara', 'net sahara', 'u nas net sakhara', 'sakhara nyet', 'nyet sakhara', 'u nas nyet sakhara'], hint: 'Нет + the genitive of сахар.' } },
      { translate: { ask: 'Write in Russian: Tea without sugar, please.', accept: ['Чай без сахара, пожалуйста', 'Пожалуйста, чай без сахара', 'Дайте чай без сахара, пожалуйста', 'Чай без сахара', 'chay bez sakhara pozhaluysta', 'chay bez sahara pozhaluysta', 'chai bez sakhara pozhaluista', 'chay bez sakhara', 'pozhaluysta chay bez sakhara', 'dayte chay bez sakhara pozhaluysta'], hint: 'Чай, then без, then the genitive of сахар.' } },
      {
        listen: {
          text: 'У нас нет молока.',
          ask: 'What is missing?',
          replies: ['Sugar', 'Tea', 'Milk'],
          right: 2,
          why: 'oo nahs nyet mah-lah-KAH: молока is the genitive of молоко, milk.',
        },
      },
      {
        check: {
          ask: 'What does the sign «Нет в наличии» tell a shopper?',
          replies: ['Cash only', 'On sale today', 'Out of stock'],
          right: 2,
          why: '«Нет в наличии» is the standard sign for “not in stock.” You will see it on shelves and in online shops.',
        },
      },
      {
        note: {
          prompt: 'Write three lines: one thing you lack with нет, and two drinks or dishes you take without something with без.',
          example: 'У меня нет ручки. Чай без сахара. Суп без мяса.',
        },
      },
      { say: 'A common slip is to use the accusative out of habit: нет воду. Pause and ask: is this something I want, or something that is missing?' },
      { say: 'Say each ending out loud when you practice. Pairs like сахар and сахара, молоко and молока are best learned as two words in one breath.' },
      { pause: 'Вопросы? Any questions about нет, без or the genitive endings? Ask me: hold V to talk, or type it.' },
      { say: 'Next time you order a drink, think “with” or “without.” Choosing out loud, even alone, is the fastest way to make без feel natural.' },
    ],
    recap: [
      'Нет and без both take the genitive: masculine and neuter -а, feminine -ы or -и (and -и after к г х ж ч ш щ).',
      'Без means “without”: чай без сахара, кофе без молока. For “with,” learn chunks like чай с лимоном for now.',
      '«Нет в наличии» means out of stock, and «В наличии» means in stock; learn them as chunks.',
      'Nothing about the genitive changes with the word that asks for it: the form after нет is the same as after без.',
    ],
    words: [
      { term: 'без', means: 'without', say: 'byez' },
      { term: 'сахар, сахара', means: 'sugar', say: 'SAH-khahr, SAH-khah-rah' },
      { term: 'лимон, лимона', means: 'lemon', say: 'lee-MOHN, lee-MOH-nah' },
      { term: 'мясо, мяса', means: 'meat', say: 'MYAH-sah, MYAH-sah' },
      { term: 'масло, масла', means: 'butter', say: 'MAHS-lah, MAHS-lah' },
      { term: 'суп', means: 'soup', say: 'soop' },
      { term: 'ручка, ручки', means: 'pen', say: 'ROOCH-kah, ROOCH-kee' },
      { term: 'в наличии', means: 'in stock', say: 'v nah-LEE-chee-ee' },
      { term: 'завтра', means: 'tomorrow', say: 'ZAHF-trah' },
    ],
    homework: {
      deed: 'Write six sentences: three with нет and three with без',
      how: '1. Look in your pantry or fridge and note three things you have run out of.\n2. Write each as «У меня нет …» with the genitive.\n3. Write three drinks or dishes the way you like them, with без: чай без …, суп без ….\n4. Check each genitive in Wiktionary (look at the declension table for the genitive singular).\n5. Read all six aloud and keep the page.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'russ103-8',
    title: 'A whole exchange, and what to do when you are lost',
    minutes: 14,
    goals: [
      'Run a full exchange from greeting to thanks without stopping',
      'Rescue a conversation with Повторите, пожалуйста and Я не понимаю',
      'Check your own script against a four-point list',
    ],
    steps: [
      {
        say: 'Привет! You have the pieces: wanting, asking, counting, missing. Now put them in one exchange, and learn what to do when you lose the thread.',
        board: {
          title: 'RUSS 103 · Lesson 8: A whole exchange',
          lines: [
            'Здравствуйте! Что вы хотите?',
            'Дайте, пожалуйста, чай и булочку.',
            'С вас шестьдесят рублей.',
            'Вот. — Ваша сдача. — Спасибо!',
          ],
        },
      },
      { say: 'Almost every purchase has the same shape: greeting, request, price, payment, thanks. Learn the shape once, and every shop is the same shop.' },
      {
        say: 'The seller opens, and you answer. Then you may be asked a question or two: here or to go? Cash or card? These answers are short chunks.',
        board: {
          title: 'Short answers to learn whole',
          lines: [
            'Наличными.   In cash.',
            'Картой.   By card.',
            'Пакет, пожалуйста.   A bag, please.',
            'Это всё, спасибо.   That is all, thanks.',
          ],
        },
      },
      { phrase: { text: 'Картой, пожалуйста.', say: 'KAR-toy pah-ZHAHL-stah', means: 'By card, please.' } },
      { phrase: { text: 'Это всё, спасибо.', say: 'EH-tah fsyoh spah-SEE-bah', means: 'That is all, thanks.' } },
      { phrase: { text: 'Наличными, пожалуйста.', say: 'nah-LEECH-ny-mee pah-ZHAHL-stah', means: 'In cash, please.' } },
      { say: 'Now the part nobody teaches. Sometimes you will not understand, because the seller speaks fast. That is normal, and there are polite ways out.' },
      {
        say: 'Four tools rescue you. Ask for a repeat. Ask for slow speech. Say you do not understand. Ask for it written, which is perfect for prices.',
        board: {
          title: 'When you are lost',
          lines: [
            'Повторите, пожалуйста.   Please repeat.',
            'Говорите медленнее, пожалуйста.   Slower, please.',
            'Я не понимаю.   I do not understand.',
            'Напишите, пожалуйста.   Please write it down.',
          ],
        },
      },
      { phrase: { text: 'Повторите, пожалуйста.', say: 'pahv-tah-REE-tyeh pah-ZHAHL-stah', means: 'Please repeat.' } },
      { speak: { text: 'Говорите медленнее, пожалуйста.', say: 'gah-vah-REE-tyeh MYEHD-lyeh-nyeh-yeh pah-ZHAHL-stah', means: 'Please speak more slowly.' } },
      { speak: { text: 'Я не понимаю.', say: 'ya nyeh pah-nee-MAH-yoo', means: 'I do not understand.' } },
      { speak: { text: 'Напишите, пожалуйста.', say: 'nah-pee-SHEE-tyeh pah-ZHAHL-stah', means: 'Please write it down.' } },
      { say: 'A trick for numbers: say the price back as a question. Пятьдесят рублей? It proves what you heard, and the seller fixes you if you were wrong.' },
      { say: 'None of this is rude or weak. Sellers hear foreigners ask for a repeat all day, and they respect someone who asks politely rather than guessing.' },
      {
        check: {
          ask: 'You did not catch the price. What do you say?',
          replies: ['Нет воды.', 'Повторите, пожалуйста.', 'Дайте воду.'],
          right: 1,
          why: 'Повторите, пожалуйста asks for a repeat politely. The others say there is no water, or ask for water.',
        },
      },
      {
        say: 'Now a checklist for your own work. Whenever you write a script, test it against these four points, one after the other.',
        board: {
          title: 'The four-point check',
          lines: [
            '1. Polite frame? Извините, пожалуйста, спасибо',
            '2. The thing you want: accusative?',
            '3. Number + noun + рубль: the right forms?',
            '4. нет or без: the genitive?',
          ],
        },
      },
      { say: 'Do the check slowly on paper, and read the script aloud once. Your ear often catches a wrong ending your eye misses.' },
      { say: 'Keep your scripts short. A seller needs a clear request, not a speech: two things and the polite words are plenty.' },
      { say: 'A fifth question helps in real life: could a seller understand this on the first hearing? If not, shorten it.' },
      {
        check: {
          ask: 'The price is 50. Which echo confirms what you heard?',
          replies: ['Пятьдесят рублей?', 'Пятнадцать рублей?', 'Пятьсот рублей?'],
          right: 0,
          why: 'Пятьдесят is fifty, пятнадцать is fifteen and пятьсот is five hundred. Say back the number you believe you heard.',
        },
      },
      {
        solve: {
          title: 'The total',
          prompt: 'You order tea for 40 rubles and two rolls at 35 rubles each. How many rubles in all?',
          answer: 110,
          unit: 'rubles',
          hints: ['Two rolls at 35: 35 + 35.', 'Add the tea: 70 + 40.'],
          solution: 'Two rolls: 35 × 2 = 70. Tea: 40. Total 110, so сто десять рублей.',
        },
      },
      {
        solve: {
          title: 'Change from 500',
          prompt: 'The total is 110 rubles and you pay with a 500-ruble note. How many rubles come back?',
          answer: 390,
          unit: 'rubles',
          hints: ['Change is what you gave minus what you owe.', '500 − 110.'],
          solution: '500 − 110 = 390, so the change is триста девяносто рублей.',
        },
      },
      {
        lab: {
          title: 'Rebuilding the conversation',
          at: 0,
          intro: 'Come to the demonstration table. Professor Ryabinina has cut a shop conversation into cards and shuffled them. Put them back in order.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: 'Which card opens the exchange?',
              replies: ['Спасибо, до свидания.', 'С вас сто рублей.', 'Здравствуйте! Что вы хотите?'],
              right: 2,
              why: 'The seller greets first and asks what you want. Everything else comes after.',
            },
            {
              do: 'Choose your request',
              ask: 'Which request is correct and polite?',
              replies: ['Дайте, пожалуйста, чай и булочку.', 'Чай и булочка нет.', 'Хочу вода.'],
              right: 0,
              why: 'Чай stays чай, and булочка becomes булочку after дайте. Пожалуйста keeps it polite.',
            },
            {
              do: 'The seller says «С вас шестьдесят рублей»',
              ask: 'How much do you owe?',
              replies: ['16', '60', '600'],
              right: 1,
              why: 'Шестьдесят is sixty. Шестнадцать is sixteen and шестьсот is six hundred.',
            },
            {
              do: 'The seller speaks too fast to follow',
              ask: 'Which line rescues you?',
              replies: ['Пока!', 'Я не понимаю, дай!', 'Повторите, пожалуйста.'],
              right: 2,
              why: 'Повторите, пожалуйста is the polite request for a repeat. Пока is an informal goodbye.',
            },
            {
              do: 'You hand over the money',
              see: 'The seller gives your change: «Ваша сдача. Хорошего дня!» You answer: «Спасибо, вам тоже!» Have a good day, you too.',
            },
          ],
          record: 'Write the five cards in the right order as one short dialogue of your own.',
          after: 'The cards click together into one little story. That shape fits any shop, ticket window or market.',
        },
      },
      { translate: { ask: 'Write in Russian: Please repeat.', accept: ['Повторите, пожалуйста', 'Пожалуйста, повторите', 'Повторите', 'povtorite pozhaluysta', 'pozhaluysta povtorite', 'povtorite', 'povtorite pozhalujsta', 'povtorite pozhaluista'], hint: 'The polite command from the verb “repeat.”' } },
      { translate: { ask: 'Write in Russian: I do not understand.', accept: ['Я не понимаю', 'Не понимаю', 'ya ne ponimayu', 'ne ponimayu', 'ya ne ponimaju', 'ne ponimaju', 'ya nye ponimayu', 'nye ponimayu'], hint: 'Не before the verb, the same word as in “не за что.”' } },
      {
        listen: {
          text: 'С вас сто пятьдесят рублей.',
          ask: 'How much do you owe?',
          replies: ['105', '115', '150'],
          right: 2,
          why: 'stoh pee-dee-SYAHT: сто is 100 and пятьдесят is 50, so 150. A hundred and five is сто пять, and 115 is сто пятнадцать.',
        },
      },
      {
        check: {
          ask: 'Which closing is the most polite to a seller you do not know?',
          replies: ['Ладно.', 'Пока!', 'Спасибо, до свидания!'],
          right: 2,
          why: 'Спасибо, до свидания is thanks plus a polite goodbye. Пока is for friends, and ладно is just “okay.”',
        },
      },
      {
        explain: {
          ask: 'Use the four-point check on «Дайте вода. Пять билета.» What is wrong, and how do you fix it?',
          look: ['воду', 'билетов', 'accusative', 'genitive'],
          model: 'Вода is feminine, so the thing you ask for is воду. After пять the noun takes the genitive plural: билетов. Right: Дайте воду. Пять билетов.',
        },
      },
      { pause: 'Вопросы? Any questions about the whole exchange, the rescue lines or the four-point check? Ask me: hold V to talk, or type it.' },
      { say: 'You can now buy something in Russian from start to finish. Unit 3 takes this to work: serving customers who speak Russian.' },
    ],
    recap: [
      'A purchase has a shape: greeting, request, price, payment, thanks. Learn the shape and every shop becomes the same shop.',
      'When you are lost: Повторите, пожалуйста. Говорите медленнее. Я не понимаю. Напишите, пожалуйста.',
      'Echo a price back as a question to prove you heard it: Пятьдесят рублей?',
      'Check any script on four points: polite frame, accusative for the thing wanted, number forms, and genitive after нет or без.',
    ],
    words: [
      { term: 'наличными', means: 'in cash', say: 'nah-LEECH-ny-mee' },
      { term: 'картой', means: 'by card', say: 'KAR-toy' },
      { term: 'это всё', means: 'that is all', say: 'EH-tah fsyoh' },
      { term: 'повторите', means: 'repeat (polite)', say: 'pahv-tah-REE-tyeh' },
      { term: 'медленнее', means: 'more slowly', say: 'MYEHD-lyeh-nyeh-yeh' },
      { term: 'я не понимаю', means: 'I do not understand', say: 'ya nyeh pah-nee-MAH-yoo' },
      { term: 'напишите', means: 'write (polite)', say: 'nah-pee-SHEE-tyeh' },
      { term: 'до свидания', means: 'goodbye', say: 'dah svee-DAH-nee-yah' },
      { term: 'хорошего дня', means: 'have a good day', say: 'khah-ROH-shee-vah dnyah' },
      { term: 'вам тоже', means: 'you too', say: 'vahm TOH-zheh' },
    ],
    homework: {
      deed: 'Record yourself playing both sides of a full shop exchange',
      how: '1. Write a ten-line exchange: greeting, a request for two things (one feminine), a price, payment, change and thanks. Put in one «Повторите, пожалуйста».\n2. Run the four-point check on every line and fix what fails.\n3. Record yourself on your phone playing both parts, once.\n4. Listen back and note one ending you would fix.\n5. Keep the script and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'russ103-9',
    title: 'At the counter: taking an order for a customer',
    minutes: 14,
    goals: [
      'Take an order in Russian with the server’s own questions',
      'Say a total in dollars with the right доллар form',
      'Repeat an order back and turn it into a ticket for the kitchen',
    ],
    steps: [
      {
        say: 'Привет! Unit 3 is about work. Picture a weekend shift at a café, and a Russian-speaking family comes up to the counter. This time you serve.',
        board: {
          title: 'RUSS 103 · Lesson 9: At the counter',
          lines: [
            'Здравствуйте! Что вы хотите?',
            'Здесь или с собой?',
            'Что-нибудь ещё?',
            'С вас девять долларов.',
          ],
        },
      },
      { say: 'Your tools are simple: the menu board, a printed order card with the main items in Russian, and a register that prints a receipt.' },
      {
        say: 'A server asks the same four questions all day. Learn them as chunks, the way a cashier does, and your customers will feel looked after.',
        board: {
          title: 'The server’s four questions',
          lines: [
            'Что вы хотите?   What would you like?',
            'Здесь или с собой?   Here or to go?',
            'Что-нибудь ещё?   Anything else?',
            'Картой или наличными?   Card or cash?',
          ],
        },
      },
      { phrase: { text: 'Здесь или с собой?', say: 'zdyes EE-lee s sah-BOY', means: 'Here or to go?' } },
      { phrase: { text: 'Что-нибудь ещё?', say: 'shtoh-NEE-boot yee-SHCHYOH', means: 'Anything else?' } },
      { say: 'The customer answers in short chunks too: С собой. Здесь. Нет, это всё. Картой, пожалуйста. You already know most of them from lesson 8.' },
      {
        say: 'In the U.S. the prices are in dollars, and the ruble rule carries over exactly. Look at the last digit: one, two to four, five and more.',
        board: {
          title: 'доллар · доллара · долларов',
          lines: [
            '1 доллар · 2, 3, 4 доллара · 5 долларов',
            '11–14 → долларов (21 → доллар)',
            'цент · цента · центов',
            'С вас девять долларов пятьдесят центов.',
          ],
        },
      },
      { phrase: { text: 'С вас девять долларов.', say: 's vahs DYEH-vyaht DOH-lah-rahf', means: 'That is nine dollars from you.' } },
      { speak: { text: 'С вас двадцать два доллара.', say: 's vahs DVAHT-tsat dvah DOH-lah-rah', means: 'That is twenty-two dollars from you.' } },
      {
        say: 'A standard of good service: repeat the order back. Say it slowly, and let the customer say правильно or correct you before the kitchen starts.',
        board: {
          title: 'Repeat it back',
          lines: [
            'Один чай и две булочки, правильно?',
            'Да, правильно.',
            'Нет, три булочки.',
            'A repeat catches a mistake while it is cheap',
          ],
        },
      },
      { phrase: { text: 'Один чай и две булочки, правильно?', say: 'ah-DEEN chay ee dvyeh BOO-lahch-kee PRAH-veel-nah', means: 'One tea and two rolls, correct?' } },
      { say: 'One hard rule of the job: never guess about ingredients. If a customer mentions an allergy, do not answer from memory. Get the manager or the label.' },
      { phrase: { text: 'Одну минуту, пожалуйста.', say: 'ahd-NOO mee-NOO-too pah-ZHAHL-stah', means: 'One moment, please.' } },
      { say: 'Одну минуту is the accusative again: минута is feminine, and the time you ask for takes -у. A small old friend in a new job.' },
      {
        say: 'Last, the handoff. The kitchen reads English, so you turn the Russian order into a clean ticket: items, changes, and whether it is to go.',
        board: {
          title: 'From Russian to a kitchen ticket',
          lines: [
            'Чай без сахара и две булочки, с собой.',
            'Ticket: 1 tea, no sugar',
            '2 rolls · to go',
            'Total $9.50 · paid by card',
          ],
        },
      },
      { say: 'Say the total aloud as you ring it up, and match what the screen shows. If your Russian number and the screen disagree, trust the screen and recheck.' },
      { say: 'Be patient with a customer who is new to the country. A calm smile, short words and a pointing finger on the menu carry half the conversation.' },
      { speak: { text: 'Картой или наличными?', say: 'KAR-toy EE-lee nah-LEECH-ny-mee', means: 'Card or cash?' } },
      { speak: { text: 'Здравствуйте! Что вы хотите?', say: 'ZDRAHST-vooy-tyeh shtoh vy khah-TEE-tyeh', means: 'Hello! What would you like?' } },
      {
        check: {
          ask: 'Which is right? «С вас пять ___.» (dollars)',
          replies: ['доллар', 'долларов', 'доллара'],
          right: 1,
          why: 'Five and more takes долларов. Доллар is for one (and 21, 31), and доллара is for two, three and four.',
        },
      },
      {
        solve: {
          title: 'Ringing it up',
          prompt: 'Two teas at 3 dollars each and three rolls at 2 dollars each. How many dollars in all?',
          answer: 12,
          unit: 'dollars',
          hints: ['Two teas: 3 × 2.', 'Three rolls: 2 × 3. Then add both.'],
          solution: 'Two teas: 3 × 2 = 6. Three rolls: 2 × 3 = 6. Total 12, so «С вас двенадцать долларов.»',
        },
      },
      {
        solve: {
          title: 'The right dollar word',
          prompt: 'Type the missing word: «С вас двадцать два ___.» (dollars)',
          answer: 'доллара',
          accept: ['dollara'],
          hints: ['Look at the last digit of двадцать два: two.', 'Two, three and four take the form доллара.'],
          solution: 'Двадцать два ends in two, so the word is доллара: «С вас двадцать два доллара.»',
        },
      },
      {
        lab: {
          title: 'Serving the family at the window',
          at: 2,
          intro: 'Step up to the kiosk window, the counter of our little café. A Russian-speaking mother and her son are waiting. You are the server.',
          steps: [
            {
              do: 'She asks: «У вас есть чай?»',
              ask: 'You have tea. What do you say?',
              replies: ['Да, есть. Что вы хотите?', 'Есть чай нет.', 'Чая есть.'],
              right: 0,
              why: 'Да, есть answers yes, and Что вы хотите? asks for the order. The other two are not sentences.',
            },
            {
              do: 'The boy points to a roll',
              ask: 'You ask «Здесь или с собой?» and he says «С собой». What does he want?',
              replies: ['To eat it here', 'To take it away', 'To pay by card'],
              right: 1,
              why: 'С собой means “with me,” so he wants to take it away.',
            },
            {
              do: 'Repeat back: tea without sugar, two rolls',
              ask: 'Which repeat-back is right?',
              replies: ['Чай без сахара и две булочки, правильно?', 'Чай без сахар и два булочки, правильно?', 'Чай нет сахара и две булочка, правильно?'],
              right: 0,
              why: 'Без takes the genitive: сахара. Two rolls is две булочки, with две because булочка is feminine.',
            },
            {
              do: 'Ring it up: eight dollars',
              ask: 'Which total is right?',
              replies: ['С вас восемь доллара', 'С вас восемь доллар', 'С вас восемь долларов'],
              right: 2,
              why: 'Eight is five or more, so долларов.',
            },
            {
              do: 'She says «Картой, пожалуйста»',
              see: 'You hold out the card terminal. It chirps, the receipt prints, and the mother smiles: «Спасибо!» You answer: «Пожалуйста. Хорошего дня!»',
            },
          ],
          record: 'Write the repeat-back and the total you said, as you would for a real customer.',
          after: 'The family leaves happy. That order, a repeat-back and a clean total is what a good server gives, in any language.',
        },
      },
      { translate: { ask: 'Write in Russian: Here or to go?', accept: ['Здесь или с собой', 'Здесь или с собой?', 'zdes ili s soboy', 'zdes ili s soboi', 'zdes ili s soboj', 'zdyes ili s soboy'], hint: 'Здесь, then или, then с собой.' } },
      { translate: { ask: 'Write in Russian: One moment, please.', accept: ['Одну минуту, пожалуйста', 'Пожалуйста, одну минуту', 'Одну минуту', 'odnu minutu pozhaluysta', 'pozhaluysta odnu minutu', 'odnu minutu', 'odnu minutu pozhalujsta', 'odnu minutu pozhaluista'], hint: 'Одну + the accusative of минута.' } },
      {
        listen: {
          text: 'Картой, пожалуйста.',
          ask: 'How does the customer pay?',
          replies: ['In cash', 'By card', 'By phone'],
          right: 1,
          why: 'KAR-toy: картой means “by card.” Cash would be наличными.',
        },
      },
      {
        check: {
          ask: 'A customer mentions an allergy. What is the right first move?',
          replies: ['Guess from the menu', 'Say «Одну минуту» and get the manager', 'Tell her not to worry'],
          right: 1,
          why: 'Never guess about ingredients. «Одну минуту, пожалуйста» buys you a moment to check with the manager or the label.',
        },
      },
      {
        check: {
          ask: 'You want to confirm an order. Which line is best?',
          replies: ['Что-нибудь ещё?', 'Чай и две булочки, правильно?', 'С вас девять долларов.'],
          right: 1,
          why: 'Repeating the order with правильно? lets the customer confirm or correct it. The others ask for more or give the total.',
        },
      },
      {
        note: {
          prompt: 'Write the kitchen ticket for this order in English: «Кофе без молока, одна булочка, здесь.»',
          example: '1 coffee, no milk · 1 roll · for here',
        },
      },
      { pause: 'Вопросы? Any questions about taking an order, the dollar forms or the repeat-back? Ask me: hold V to talk, or type it.' },
      { say: 'Role-play it with a friend or in a mirror. Servers get fast by saying the same few lines a hundred times, and you can too.' },
    ],
    recap: [
      'A server asks four things: Что вы хотите? Здесь или с собой? Что-нибудь ещё? Картой или наличными?',
      'Totals in dollars follow the ruble rule: доллар, доллара, долларов. Цент, цента, центов too.',
      'Repeat the order back with правильно? Never guess about an allergy: say Одну минуту and ask the manager.',
      'Turn the Russian order into a clean ticket for the kitchen: items, changes, here or to go, and the total.',
    ],
    words: [
      { term: 'доллар', means: 'dollar', say: 'DOH-lahr' },
      { term: 'цент', means: 'cent', say: 'tsent' },
      { term: 'здесь', means: 'here', say: 'zdyes' },
      { term: 'с собой', means: 'to go (with me)', say: 's sah-BOY' },
      { term: 'ещё', means: 'more, else, still', say: 'yee-SHCHYOH' },
      { term: 'правильно', means: 'correct, right', say: 'PRAH-veel-nah' },
      { term: 'минута, минуту', means: 'minute', say: 'mee-NOO-tah, mee-NOO-too' },
      { term: 'заказ', means: 'order', say: 'zah-KAHS' },
      { term: 'здравствуйте', means: 'hello (formal)', say: 'ZDRAHST-vooy-tyeh' },
    ],
    homework: {
      deed: 'Write an order card and kitchen tickets for three Russian orders',
      how: '1. Make a card with six drinks or snacks you would sell, each with its Russian name and a dollar price.\n2. Write three customer orders in Russian (use без and a quantity in each).\n3. For each, write the repeat-back in Russian and the kitchen ticket in English.\n4. Write each total with the right доллар form.\n5. Check forms in Wiktionary, then read the whole card aloud and keep it.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'russ103-10',
    title: 'Stock and prices: Есть? Нет, но есть …',
    minutes: 14,
    goals: [
      'Answer a customer’s У вас есть …? honestly, with a substitute when you are out',
      'Say a discount with the right процент form and work out the new price',
      'Write a short stock note for a manager in Russian',
    ],
    steps: [
      {
        say: 'Привет! Now a small grocery on a Saturday. A customer asks whether you have something, and your job is to check, tell the truth and help.',
        board: {
          title: 'RUSS 103 · Lesson 10: Stock and prices',
          lines: [
            'У вас есть сыр?',
            'Сыра нет, но есть мёд.',
            'Скидка десять процентов.',
            'Нет: молока, сыра, соли.',
          ],
        },
      },
      { say: 'Three tools run a shop floor. The price tag on the shelf, the stock sheet, a list of what you have, and the manager’s note at the end of the day.' },
      {
        say: 'There are only three honest answers to a stock question. Yes and here it is. No, but here is something else. Or no, with an apology.',
        board: {
          title: 'Answering У вас есть …?',
          lines: [
            'Есть. Вот, пожалуйста.   Yes. Here you are.',
            'Нет, но есть …   No, but there is …',
            'К сожалению, нет.   Unfortunately, no.',
            'Нет в наличии.   Out of stock.',
          ],
        },
      },
      { phrase: { text: 'К сожалению, нет.', say: 'k sah-zhah-LYEH-nee-yoo nyet', means: 'Unfortunately, no.' } },
      { say: 'Never say есть before you have looked. If you are not sure, say you will check. A wrong yes sends a customer away disappointed twice.' },
      { phrase: { text: 'Сейчас посмотрю.', say: 'see-CHAHS pah-smaht-RYOO', means: 'I will check right now.' } },
      {
        say: 'When you are out, offer a substitute. The pattern is two halves: the missing thing with нет and the genitive, then но есть and the thing you do have.',
        board: {
          title: 'Нет, но есть …',
          lines: [
            'Сыра нет, но есть мёд.',
            'Чая нет, но есть кофе.',
            'Хлеба нет, но есть булочки.',
            'First half: genitive · second half: plain word',
          ],
        },
      },
      { phrase: { text: 'Сыра нет, но есть мёд.', say: 'SY-rah nyet noh yest myot', means: 'There is no cheese, but there is honey.' } },
      { speak: { text: 'Чая нет, но есть кофе.', say: 'CHAH-yah nyet noh yest KOH-fyeh', means: 'There is no tea, but there is coffee.' } },
      { say: 'Now prices. A customer points to a tag and asks about a discount. The word is скидка, with a percent: процент, which follows the same rule.' },
      {
        say: 'You can now do the whole sentence. Say the number, then the right form of процент, and the customer knows exactly what they save.',
        board: {
          title: 'скидка и процент',
          lines: [
            '1 процент · 2, 3, 4 процента · 5 процентов',
            'Скидка десять процентов.',
            'Цена 200 ₽, скидка 10% → 180 ₽',
            'Вот ценник.   Here is the price tag.',
          ],
        },
      },
      { phrase: { text: 'Скидка десять процентов.', say: 'SKEET-kah DYEH-syat prah-TSEN-tof', means: 'There is a ten percent discount.' } },
      { phrase: { text: 'Вот ценник.', say: 'voht TSEN-neek', means: 'Here is the price tag.' } },
      { say: 'Customers in a hurry like a clear price first, then the discount. Say the number slowly, and point to the tag while you say it.' },
      { say: 'A standard of honest selling: the price you say must match the tag and the register. Never promise a discount the tag does not show.' },
      {
        say: 'End of the day, tell the manager what ran out. A good note is short, in lists, and says what to order. Notice the genitive after нет does the work.',
        board: {
          title: 'The manager’s stock note',
          lines: [
            'Нет: молока, сыра, соли.',
            'Есть: чай, кофе, мёд.',
            'Заказать: молоко, сыр.',
            'Out · in stock · to order',
          ],
        },
      },
      { speak: { text: 'Нет: молока, сыра, соли.', say: 'nyet mah-lah-KAH SY-rah SOH-lee', means: 'Out of: milk, cheese, salt.' } },
      { speak: { text: 'К сожалению, нет.', say: 'k sah-zhah-LYEH-nee-yoo nyet', means: 'Unfortunately, no.' } },
      { say: 'Keep the note to one page and one line a thing. A manager reads it standing up, between customers, and wants only what to do.' },
      {
        check: {
          ask: 'A customer asks for cheese and you have none, but you have honey. What do you say?',
          replies: ['Сыр нет, но есть мёд.', 'Нет сыр, есть мёд.', 'Сыра нет, но есть мёд.'],
          right: 2,
          why: 'The missing thing takes the genitive after нет: сыра. Then но есть + the plain word мёд.',
        },
      },
      {
        solve: {
          title: 'The new price',
          prompt: 'A jar of jam costs 200 rubles, with 10 percent off. How many rubles does it cost now?',
          answer: 180,
          unit: 'rubles',
          hints: ['Ten percent of 200 is 20.', 'Take 20 off 200.'],
          solution: '10% of 200 is 20, and 200 − 20 = 180. So the jam costs сто восемьдесят рублей.',
        },
      },
      {
        solve: {
          title: 'Three jars',
          prompt: 'A customer buys three jars of honey at 90 rubles each. How many rubles in all?',
          answer: 270,
          unit: 'rubles',
          hints: ['Multiply the price by the number of jars.', '90 × 3.'],
          solution: '90 × 3 = 270, so «Всего двести семьдесят рублей.»',
        },
      },
      {
        lab: {
          title: 'The stock sheet',
          at: 0,
          intro: 'Come to the demonstration table. The professor has laid out a stock sheet: bread yes, milk no, cheese no, honey yes. Serve four customers.',
          steps: [
            {
              do: 'A customer asks for milk',
              ask: 'What do you say?',
              replies: ['Молока нет, к сожалению.', 'Молоко есть, вот.', 'Молока есть.'],
              right: 0,
              why: 'The sheet says milk is out, so: Молока нет, к сожалению. The genitive after нет is молока.',
            },
            {
              do: 'A customer asks for cheese',
              ask: 'You offer honey. Which sentence is right?',
              replies: ['Сыр есть, но нет мёд.', 'Нет сыра, мёд нет.', 'Сыра нет, но есть мёд.'],
              right: 2,
              why: 'The missing cheese goes into the genitive after нет, and the honey you have stays plain after есть.',
            },
            {
              do: 'A customer asks about a discount',
              ask: 'The tag says 15%. Which is right?',
              replies: ['Скидка пять процентов.', 'Скидка пятьдесят процентов.', 'Скидка пятнадцать процентов.'],
              right: 2,
              why: 'Пятнадцать is fifteen. Пять is five, and пятьдесят is fifty. All three take процентов.',
            },
            {
              do: 'Write the manager’s note',
              ask: 'Which line is right?',
              replies: ['Нет: молока и сыра.', 'Нет: молоко и сыр.', 'Нет молоку и сыру.'],
              right: 0,
              why: 'Нет asks for the genitive: молока, сыра. The other lines use the plain word or another case.',
            },
          ],
          record: 'Write your own three-line stock note with нет and a list of two things.',
          after: 'The four customers leave satisfied, and the manager has a clean note. That is how a shop stays honest.',
        },
      },
      { translate: { ask: 'Write in Russian: We have no milk, but we have tea.', accept: ['Молока нет, но есть чай', 'У нас нет молока, но есть чай', 'Нет молока, но есть чай', 'moloka net no est chay', 'u nas net moloka no est chay', 'net moloka no est chay', 'moloka nyet no yest chay', 'moloka net no est chai'], hint: 'Молока нет, then но есть + the plain word.' } },
      { translate: { ask: 'Write in Russian: Unfortunately, no.', accept: ['К сожалению, нет', 'К сожалению нет', 'k sozhaleniyu net', 'k sozhaleniyu nyet', 'k sozhaleniju net', 'k sozhaleniyu nyet'], hint: 'К сожалению, then нет.' } },
      {
        listen: {
          text: 'Скидка двадцать процентов.',
          ask: 'What is the discount?',
          replies: ['12 percent', '20 percent', '2 percent'],
          right: 1,
          why: 'DVAHT-tsat is twenty. Twelve is двенадцать and two is два. The word процентов goes with twenty.',
        },
      },
      {
        check: {
          ask: 'The tag says «Скидка пять процентов». What is the discount?',
          replies: ['Five percent', 'Fifty percent', 'Fifteen percent'],
          right: 0,
          why: 'Пять is five. Fifty is пятьдесят, and fifteen is пятнадцать. Listen to where the number ends.',
        },
      },
      {
        check: {
          ask: 'You tell the manager the shop is out of milk. Which is right? «Нет ___.»',
          replies: ['молоко', 'молока', 'молоку'],
          right: 1,
          why: 'Нет asks for the genitive, and neuter -о becomes -а: молока.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line stock note for a manager: two items that are out (нет + genitive) and one in stock.',
          example: 'Нет: молока, соли. Есть: чай.',
        },
      },
      { pause: 'Вопросы? Any questions about stock answers, discounts or the manager’s note? Ask me: hold V to talk, or type it.' },
      { say: 'Honest, quick and polite: that is a good shop assistant in any language, and you can already be one in Russian.' },
    ],
    recap: [
      'Answer a stock question with Есть, Нет, но есть …, or К сожалению, нет. Say Сейчас посмотрю before you promise anything.',
      'When you are out, the missing thing is in the genitive: Сыра нет, но есть мёд. Нет в наличии is the sign for out of stock.',
      'A discount is Скидка десять процентов. Процент follows the ruble rule: процент, процента, процентов.',
      'End the day with a short note for the manager: Нет: …, Есть: …, Заказать: …',
    ],
    words: [
      { term: 'ценник', means: 'price tag', say: 'TSEN-neek' },
      { term: 'скидка', means: 'discount', say: 'SKEET-kah' },
      { term: 'процент, процента, процентов', means: 'percent', say: 'prah-TSENT, prah-TSEN-tah, prah-TSEN-tof' },
      { term: 'к сожалению', means: 'unfortunately', say: 'k sah-zhah-LYEH-nee-yoo' },
      { term: 'сейчас', means: 'now, right now', say: 'see-CHAHS' },
      { term: 'посмотрю', means: 'I will look, I will check', say: 'pah-smaht-RYOO' },
      { term: 'заказать', means: 'to order', say: 'zah-kah-ZAHT' },
      { term: 'кофе', means: 'coffee', say: 'KOH-fyeh' },
      { term: 'но', means: 'but', say: 'noh' },
    ],
    homework: {
      deed: 'Inventory ten things at home and write a stock note in Russian',
      how: '1. Choose a shelf, drawer or cupboard and list ten things that belong there.\n2. Mark each «есть» or «нет» honestly, and note two things to buy.\n3. Write a note in Russian: «Нет: …», «Есть: …», «Заказать: …» with the genitive after нет.\n4. Check each genitive in Wiktionary.\n5. Read the note aloud as if you were reporting to a manager, and keep it.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'russ103-11',
    title: 'The paper that comes with a sale: receipts and forms',
    minutes: 13,
    goals: [
      'Read a Russian receipt line by line and check its sums',
      'Read numbers and dates the Russian way: 1 250,50 and 05.12.2026',
      'Fill in the basic fields of an order form',
    ],
    steps: [
      {
        say: 'Привет! Every sale leaves paper behind: a receipt, an order form. A customer hands you one in Russian, and you need to read it fast and get it right.',
        board: {
          title: 'RUSS 103 · Lesson 11: Receipts and forms',
          lines: [
            'ХЛЕБ  1 × 50,00 = 50,00',
            'ЧАЙ  2 × 40,00 = 80,00',
            'ИТОГО  130,00',
            'НАЛИЧНЫМИ  200,00   СДАЧА  70,00',
          ],
        },
      },
      { say: 'Look at that receipt. Items in capitals, a quantity, a price and a line total. At the bottom: the total, how it was paid, and the change.' },
      {
        say: 'Receipts say the same few words everywhere. Learn them as signposts, and the rest is numbers you already read.',
        board: {
          title: 'Words on a receipt',
          lines: [
            'ИТОГО (or ИТОГ)   total',
            'СДАЧА   change',
            'НАЛИЧНЫМИ   paid in cash',
            'НДС   the VAT (value-added tax) line',
            'Спасибо за покупку!   Thank you for your purchase!',
          ],
        },
      },
      { phrase: { text: 'Спасибо за покупку!', say: 'spah-SEE-bah zah pah-KOOP-koo', means: 'Thank you for your purchase!' } },
      { say: 'Notice за покупку. Покупка, a purchase, is feminine, so after за it takes the accusative -у, the same ending as in воду and книгу.' },
      {
        say: 'Now a trap. Russian writes numbers differently. The decimal separator is a comma, and thousands are separated by a space, not a comma.',
        board: {
          title: 'Numbers the Russian way',
          lines: [
            '99,50 ₽   ninety-nine rubles fifty kopecks',
            '1 250 ₽   one thousand two hundred fifty rubles',
            '1 250,50 ₽   1,250.50 in English style',
            'Date: 05.12.2026 = 5 December 2026',
          ],
        },
      },
      { say: 'Dates run day, month, year, separated by dots. So 05.12.2026 is the fifth of December. Reading it the American way gets you the wrong month.' },
      { phrase: { text: 'Чек, пожалуйста.', say: 'chek pah-ZHAHL-stah', means: 'The receipt, please.' } },
      { speak: { text: 'Чек, пожалуйста.', say: 'chek pah-ZHAHL-stah', means: 'The receipt, please.' } },
      { phrase: { text: 'Ваша сдача.', say: 'VAH-shah ZDAH-chah', means: 'Your change.' } },
      {
        say: 'Now forms. A delivery order has fields you will see again and again. Each is one word, and none of them needs a sentence.',
        board: {
          title: 'Fields on an order form',
          lines: [
            'Фамилия   last name',
            'Имя   first name',
            'Телефон   phone',
            'Количество · Сумма   quantity · amount',
            'Подпись · Дата   signature · date',
          ],
        },
      },
      { say: 'Many forms have Отчество, the patronymic, a middle name from the father’s name. If you have none, leave it blank or follow «если есть,» “if any.”' },
      { phrase: { text: 'Заполните форму, пожалуйста.', say: 'zah-pahl-NEE-tyeh FOR-moo pah-ZHAHL-stah', means: 'Please fill in the form.' } },
      { speak: { text: 'Итого сто тридцать рублей.', say: 'ee-tah-GOH stoh TREET-tsat roob-LYAY', means: 'Total: a hundred and thirty rubles.' } },
      { say: 'If a receipt looks wrong, say so kindly: Простите, здесь ошибка, “Sorry, there is a mistake here.” Then point to the line and show your sum.' },
      { phrase: { text: 'Простите, здесь ошибка.', say: 'prahs-TEE-tyeh zdyes ah-SHEEP-kah', means: 'Sorry, there is a mistake here.' } },
      { say: 'Two standards of the job. Check the arithmetic on a receipt before you act on it, and never read a customer’s card digits aloud.' },
      { speak: { text: 'Спасибо за покупку!', say: 'spah-SEE-bah zah pah-KOOP-koo', means: 'Thank you for your purchase!' } },
      {
        check: {
          ask: 'On a receipt, which word shows the total?',
          replies: ['СДАЧА', 'ИТОГО', 'ДАТА'],
          right: 1,
          why: 'ИТОГО is the total (sometimes ИТОГ). Сдача is the change and дата is the date.',
        },
      },
      {
        solve: {
          title: 'Check the receipt',
          prompt: 'A receipt lists bread 50,00, tea 2 × 40,00 and jam 35,00. The total line says 175,00. What is the true total? Type the number.',
          answer: 165,
          unit: 'rubles',
          hints: ['Tea: 2 × 40 = 80.', '50 + 80 + 35.'],
          solution: '50 + 80 + 35 = 165, not 175. The receipt’s total is wrong by ten rubles, so you would point it out.',
          after: 'Good catch. Checking sums is exactly the job.',
        },
      },
      {
        solve: {
          title: 'The change',
          prompt: 'The total is 165,00. The customer pays 200,00 in cash. How much change? Type the number.',
          answer: 35,
          unit: 'rubles',
          hints: ['Change is what was paid minus the total.', '200 − 165.'],
          solution: '200 − 165 = 35, so СДАЧА is 35,00: тридцать пять рублей.',
        },
      },
      {
        lab: {
          title: 'Reading a receipt line by line',
          at: 0,
          intro: 'Come to the demonstration table. Professor Ryabinina has laid out a receipt from a Moscow bakery and one order form. Read them with her.',
          steps: [
            {
              do: 'Look at the line ИТОГО 130,00',
              ask: 'What does this line show?',
              replies: ['The change', 'The date', 'The total to pay'],
              right: 2,
              why: 'ИТОГО is the total: 130 rubles to pay.',
            },
            {
              do: 'Look at the line 1 250,00',
              ask: 'How much is that?',
              replies: ['One ruble 250', 'One thousand two hundred fifty', 'Twelve fifty'],
              right: 1,
              why: 'The space separates thousands: 1 250,00 is тысяча двести пятьдесят рублей.',
            },
            {
              do: 'Look at the line СДАЧА 70,00',
              ask: 'What is that money?',
              replies: ['What you get back', 'What you owe', 'The tax'],
              right: 0,
              why: 'Сдача is the change, the money handed back to you.',
            },
            {
              do: 'Look at the date 05.12.2026',
              ask: 'Which date is it?',
              replies: ['12 May 2026', '5 December 2026', '2 May 2026'],
              right: 1,
              why: 'Russian dates run day.month.year, so 05.12.2026 is 5 December 2026.',
            },
            {
              do: 'Look at the form, at the word «Подпись»',
              see: 'Next to it is a long line for a handwritten signature. Professor Ryabinina taps it with her pencil: «Здесь, пожалуйста.»',
            },
          ],
          record: 'Write today’s date and the amount 3 480,50 ₽ in Russian style.',
          after: 'You read the paper, not just the speech. That is what makes a customer feel safe.',
        },
      },
      { translate: { ask: 'Write in Russian: The receipt, please.', accept: ['Чек, пожалуйста', 'Пожалуйста, чек', 'Дайте чек, пожалуйста', 'Можно чек, пожалуйста', 'chek pozhaluysta', 'pozhaluysta chek', 'dayte chek pozhaluysta', 'mozhno chek pozhaluysta', 'chek pozhalujsta', 'chek pozhaluista'], hint: 'The word for a receipt is чек.' } },
      { translate: { ask: 'Write in Russian: Thank you for your purchase.', accept: ['Спасибо за покупку', 'spasibo za pokupku'], hint: 'Спасибо за + the accusative of покупка.' } },
      {
        listen: {
          text: 'Ваша сдача — семьдесят рублей.',
          ask: 'How much is the change?',
          replies: ['17', '70', '7'],
          right: 1,
          why: 'SYEM-dee-syat is seventy. Seventeen is семнадцать, and seven is семь.',
        },
      },
      {
        check: {
          ask: 'What is «1 250,50 ₽» in Russian number style?',
          replies: ['One thousand two hundred fifty rubles fifty kopecks', 'One ruble 250 and 50', 'Twelve rubles fifty'],
          right: 0,
          why: 'A space separates thousands, and the comma is the decimal: 1 250,50 is 1,250.50 in English style.',
        },
      },
      {
        check: {
          ask: 'A form asks for «Подпись». What goes there?',
          replies: ['Your phone', 'Your address', 'Your signature'],
          right: 2,
          why: 'Подпись is the signature. Телефон is the phone number.',
        },
      },
      {
        explain: {
          ask: 'Explain how to read «1 250,50» and «05.12.2026» on a Russian receipt.',
          look: ['space', 'comma', 'day', 'month'],
          model: 'A space separates thousands and a comma marks the decimal, so 1 250,50 is one thousand two hundred fifty and fifty kopecks. The date is day.month.year, so 05.12.2026 is 5 December 2026.',
        },
      },
      { pause: 'Вопросы? Any questions about receipts, Russian number style or forms? Ask me: hold V to talk, or type it.' },
      { say: 'Receipts also show the shop’s name and address at the top. You can read those now, since every letter of them is one you know.' },
      { say: 'Next time you see a foreign receipt, read it line by line. Practice makes this faster than any phrasebook.' },
    ],
    recap: [
      'A receipt has a few signposts: ИТОГО (total), СДАЧА (change), НАЛИЧНЫМИ (paid in cash), and Спасибо за покупку!',
      'Russian numbers use a space for thousands and a comma for decimals: 1 250,50 is 1,250.50. Dates run day.month.year.',
      'A form needs only single words: Фамилия, Имя, Телефон, Количество, Сумма, Подпись, Дата.',
      'Check a receipt’s arithmetic before acting on it, and never read out a customer’s card digits.',
    ],
    words: [
      { term: 'чек', means: 'receipt', say: 'chek' },
      { term: 'итого', means: 'total', say: 'ee-tah-GOH' },
      { term: 'сдача', means: 'change', say: 'ZDAH-chah' },
      { term: 'покупка, покупку', means: 'purchase', say: 'pah-KOOP-kah, pah-KOOP-koo' },
      { term: 'форма, форму', means: 'form', say: 'FOR-mah, FOR-moo' },
      { term: 'фамилия', means: 'last name', say: 'fah-MEE-lee-yah' },
      { term: 'имя', means: 'first name', say: 'EE-myah' },
      { term: 'телефон', means: 'phone', say: 'tee-lee-FOHN' },
      { term: 'подпись', means: 'signature', say: 'POHD-pees' },
      { term: 'дата', means: 'date', say: 'DAH-tah' },
      { term: 'количество', means: 'quantity', say: 'kah-LEE-chest-vah' },
    ],
    homework: {
      deed: 'Read a Russian receipt line by line and check its arithmetic',
      how: '1. Search the web for a sample Russian receipt (try «кассовый чек пример») or make one with five items in the same style.\n2. List each line: item, quantity, price, line total.\n3. Add up the line totals yourself and compare with ИТОГО.\n4. Write today’s date and one price over 1000 in Russian number style.\n5. Fill in a blank order form of your own with Фамилия, Имя, Телефон, Дата and Подпись using made-up details, and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'russ103-12',
    title: 'Typing Russian: a message that gets the order right',
    minutes: 13,
    goals: [
      'Set up a Russian keyboard and avoid the lookalike-letter trap',
      'Write a short, polite message that asks for stock and delivery',
      'Check a translation tool’s output before you send it',
    ],
    steps: [
      {
        say: 'Привет! Today a different kind of counter: the message. Many orders now start in a chat or an email, and a clear message saves everyone time.',
        board: {
          title: 'RUSS 103 · Lesson 12: A message that works',
          lines: [
            'Здравствуйте!',
            'Хочу заказать две булочки.',
            'У вас есть в наличии чай?',
            'Сколько стоит доставка? Спасибо!',
          ],
        },
      },
      { say: 'Your tools: a Russian keyboard on your phone or computer, a messaging app or email, and a dictionary such as Wiktionary to check what you write.' },
      {
        say: 'First, the keyboard. In your settings, add Russian as a keyboard language. The standard layout is ЙЦУКЕН, after the first letters of its top row.',
        board: {
          title: 'Typing Russian',
          lines: [
            'Add Russian in your keyboard settings',
            'Layout: ЙЦУКЕН (the standard)',
            'Russians usually type е for ё',
            'Switch back and forth with the globe key',
          ],
        },
      },
      { say: 'Here is a real trap. Some Latin and Cyrillic letters look identical: a, e, o, p, c, x. Mix them in one word and a search will not find it.' },
      {
        say: 'A good message has four small parts: a greeting, the request, the one question you need answered, and thanks with your name.',
        board: {
          title: 'The four-part message',
          lines: [
            '1. Здравствуйте!',
            '2. Хочу заказать …',
            '3. У вас есть в наличии …? Сколько стоит …?',
            '4. Спасибо! С уважением, Анна.',
          ],
        },
      },
      { phrase: { text: 'Хочу заказать две булочки.', say: 'khah-CHOO zah-kah-ZAHT dvyeh BOO-lahch-kee', means: 'I want to order two rolls.' } },
      { phrase: { text: 'У вас есть в наличии чай?', say: 'oo vahs yest v nah-LEE-chee-ee chay', means: 'Do you have tea in stock?' } },
      { say: 'Notice хочу заказать: хочу plus a “to …” verb, from lesson 1. And «в наличии» is the stock chunk from lesson 7. Nothing is new, only the setting.' },
      { phrase: { text: 'Сколько стоит доставка?', say: 'SKOHL-kah STOH-eet dah-STAHF-kah', means: 'How much is delivery?' } },
      { phrase: { text: 'С уважением, Анна.', say: 's oo-vah-ZHEH-nee-yem AHN-nah', means: 'Sincerely, Anna.' } },
      {
        say: 'The sign-off С уважением, “with respect,” is the standard business close. A friendly one is Хорошего дня!, “Have a good day,” a genitive wish.',
        board: {
          title: 'Closing lines',
          lines: [
            'С уважением, Анна.   Sincerely, Anna.',
            'Хорошего дня!   Have a good day!',
            'Спасибо!   Thanks!',
            'Short is better: one request, one question',
          ],
        },
      },
      { say: 'Keep each message to a few lines, with one request per message. A reader on a phone answers a short message faster, and answers it correctly.' },
      { speak: { text: 'Хорошего дня!', say: 'khah-ROH-shee-vah dnyah', means: 'Have a good day!' } },
      { say: 'Now the ethics of tools. A translation app is a good check and a risky author. Machines mistake endings and politeness, and the customer reads it.' },
      { say: 'Safe habit: write from what you know, check with a dictionary, and ask a Russian speaker about anything important. Never put card numbers in one.' },
      { speak: { text: 'Сколько стоит доставка?', say: 'SKOHL-kah STOH-eet dah-STAHF-kah', means: 'How much is delivery?' } },
      { speak: { text: 'Хочу заказать чай.', say: 'khah-CHOO zah-kah-ZAHT chay', means: 'I want to order tea.' } },
      {
        check: {
          ask: 'Which message opens most politely?',
          replies: ['Дайте чай.', 'Здравствуйте! Хочу заказать чай.', 'Чай.'],
          right: 1,
          why: 'A greeting plus хочу заказать is polite and clear. The others are bare commands.',
        },
      },
      {
        solve: {
          title: 'Order plus delivery',
          prompt: 'A shop’s message says: «Заказ — пятьсот сорок рублей. Доставка — сто пятьдесят рублей.» How many rubles in all?',
          answer: 690,
          unit: 'rubles',
          hints: ['Пятьсот сорок is 540. Сто пятьдесят is 150.', 'Add 540 and 150.'],
          solution: 'Пятьсот сорок is 540 and сто пятьдесят is 150. 540 + 150 = 690, so шестьсот девяносто рублей.',
        },
      },
      {
        lab: {
          title: 'Building the message from blocks',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has laid out a message in blocks, but the pieces are scrambled. Put them in the order a shop would like.',
          steps: [
            {
              do: 'Pick the block that goes first',
              ask: 'Which opens the message?',
              replies: ['Спасибо!', 'Здравствуйте!', 'Сколько стоит доставка?'],
              right: 1,
              why: 'A greeting always comes first: Здравствуйте!',
            },
            {
              do: 'Pick the request block',
              ask: 'Which request is right?',
              replies: ['Хочу заказать две булочки.', 'Хочу заказать две булочка.', 'Хочу заказать два булочки.'],
              right: 0,
              why: 'Булочка is feminine, so two is две, and the noun is булочки.',
            },
            {
              do: 'Pick the question block',
              ask: 'Which asks about stock?',
              replies: ['У вас есть в наличии чай?', 'У вас нет в наличии чай?', 'Вы чай есть?'],
              right: 0,
              why: 'У вас есть …? plus в наличии asks whether it is in stock.',
            },
            {
              do: 'Pick the closing block',
              see: 'The last block reads «Спасибо! С уважением, Анна.» Dasha sets it at the bottom and brushes her hands together.',
            },
          ],
          record: 'Write a four-part message for a shop you might really write to.',
          after: 'Greeting, request, question, thanks. Four small blocks that make a clear message.',
        },
      },
      { translate: { ask: 'Write in Russian: Hello! I want to order tea.', accept: ['Здравствуйте! Хочу заказать чай', 'Здравствуйте, хочу заказать чай', 'Здравствуйте! Я хочу заказать чай', 'zdravstvuyte khochu zakazat chay', 'zdravstvuyte ya khochu zakazat chay', 'zdravstvuite hochu zakazat chay', 'zdravstvujte khochu zakazat chay'], hint: 'Greet, then хочу + заказать + чай.' } },
      { translate: { ask: 'Write in Russian: How much is delivery?', accept: ['Сколько стоит доставка', 'Сколько стоит доставка?', 'skolko stoit dostavka', 'skolko dostavka stoit'], hint: 'Сколько стоит + доставка.' } },
      {
        listen: {
          text: 'Сколько стоит доставка?',
          ask: 'What is she asking?',
          replies: ['The tea price', 'The delivery price', 'The shop hours'],
          right: 1,
          why: 'SKOHL-kah STOH-eet dah-STAHF-kah: доставка is delivery, so she asks how much delivery costs.',
        },
      },
      {
        check: {
          ask: 'A Russian word looks right but search finds nothing. What is a likely cause?',
          replies: ['Russian words cannot be searched', 'Your keyboard is broken', 'A Latin a or o hides among the Cyrillic letters'],
          right: 2,
          why: 'Latin a, e, o, p, c and x look like Cyrillic letters but are different characters. One of them breaks a search.',
        },
      },
      {
        check: {
          ask: 'A translation tool writes a sentence for a customer. What do you do before sending it?',
          replies: ['Check it against what you know or ask a Russian speaker', 'Send it at once', 'Delete the greeting'],
          right: 0,
          why: 'Machines can mistake endings and politeness. A quick check protects you and the customer.',
        },
      },
      {
        note: {
          prompt: 'Write the first message you would send a tea shop: greeting, request, one stock question, a delivery question, thanks.',
          example: 'Здравствуйте! Хочу заказать чай. У вас есть в наличии? Сколько стоит доставка? Спасибо! Анна',
        },
      },
      { pause: 'Вопросы? Any questions about typing, writing a message or checking a tool’s work? Ask me: hold V to talk, or type it.' },
      { say: 'A last courtesy: reply to the customer’s answer. Even a short Спасибо, хорошо, “Thanks, fine,” shows you read it. Do not leave a chat hanging.' },
      { say: 'Next unit is yours: a real project. Everything from the counter, the stock list, the receipt and the message becomes one page you keep.' },
    ],
    recap: [
      'Add a Russian keyboard (ЙЦУКЕН). Do not mix Latin and Cyrillic lookalikes in one word, or searches fail.',
      'A good message has four parts: Здравствуйте! · Хочу заказать … · У вас есть в наличии …? Сколько стоит …? · Спасибо! С уважением, Анна.',
      'Хорошего дня! and С уважением are standard closings. Keep the message short: one request, one or two questions.',
      'A translation tool is a check, not an author: verify with a dictionary or a Russian speaker, and never send card numbers.',
    ],
    words: [
      { term: 'заказать', means: 'to order', say: 'zah-kah-ZAHT' },
      { term: 'доставка', means: 'delivery', say: 'dah-STAHF-kah' },
      { term: 'в наличии', means: 'in stock', say: 'v nah-LEE-chee-ee' },
      { term: 'с уважением', means: 'sincerely (with respect)', say: 's oo-vah-ZHEH-nee-yem' },
      { term: 'хорошего дня', means: 'have a good day', say: 'khah-ROH-shee-vah dnyah' },
      { term: 'сообщение', means: 'message', say: 'sah-ahp-SHCHYEH-nee-yeh' },
      { term: 'клавиатура', means: 'keyboard', say: 'klah-vee-ah-TOO-rah' },
      { term: 'пожалуйста', means: 'please', say: 'pah-ZHAHL-stah' },
    ],
    homework: {
      deed: 'Type a four-part Russian message and send it to yourself or a partner',
      how: '1. Add a Russian keyboard in your phone or computer settings.\n2. Type a message to an imaginary shop: greeting, a request for two things, a stock question, a delivery question, thanks and your first name.\n3. Check the endings and genders in Wiktionary, and use a translation tool only as a second opinion.\n4. Send it to yourself, a friend or a language partner (no personal data).\n5. Take a screenshot of the sent message.',
      link: 'https://translate.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'russ103-13',
    title: 'Project 1: plan your Russian order card',
    minutes: 13,
    goals: [
      'Choose a real place and ten items for a one-page order card',
      'Sort each item by the pattern it needs: accusative, count or genitive',
      'Write a five-line plan with a test you can pass',
    ],
    steps: [
      {
        say: 'Привет! Unit 4 is one project, and it is yours to keep: a one-page Russian order card for a café or shop. Today you plan it.',
        board: {
          title: 'RUSS 103 · Project: your order card',
          lines: [
            '13 Plan · 14 Build · 15 Test and fix · 16 Show',
            'One page: ten items, prices, polite lines',
            'If it is out: нет … · when you are lost: Повторите …',
            'Success: order and pay in under a minute',
          ],
        },
      },
      { say: 'Why a card? A card is what you hold at a counter. A traveler or a new server reads it standing up, with a queue behind. It must be short and clear.' },
      { say: 'Step one is the place: a café or shop you could really visit, or a real Russian-language menu online, or your local café with a Russian guest.' },
      {
        say: 'Pick ten items from that menu. Choose them on purpose, so that each one trains a different pattern from this class.',
        board: {
          title: 'What goes on the card',
          lines: [
            '1. Ten items with prices',
            '2. Polite frame: Извините · Дайте · Можно',
            '3. Numbers: quantity and the total',
            '4. If it is out: нет … · без …',
            '5. Rescue: Повторите, пожалуйста',
          ],
        },
      },
      { say: 'A smart mix has a feminine word that changes, a masculine word that does not, a counted item, and a drink with без. Four patterns, ten items.' },
      {
        say: 'Mark each item with the pattern it needs, now. It will save you an hour of guessing next lesson, because the work is just filling in forms.',
        board: {
          title: 'Sort every item by pattern',
          lines: [
            'чашка → одну чашку   (feminine, -у)',
            'хлеб → один хлеб   (no change)',
            'булочка → пять булочек   (a count)',
            'чай без сахара   (genitive after без)',
          ],
        },
      },
      { phrase: { text: 'Можно меню, пожалуйста?', say: 'MOHZH-nah mee-NYOO pah-ZHAHL-stah', means: 'May I have the menu, please?' } },
      { phrase: { text: 'Что это?', say: 'shtoh EH-tah', means: 'What is this?' } },
      { phrase: { text: 'Покажите, пожалуйста, меню.', say: 'pah-kah-ZHEE-tyeh pah-ZHAHL-stah mee-NYOO', means: 'Please show me the menu.' } },
      { phrase: { text: 'У вас есть чай без сахара?', say: 'oo vahs yest chay byez SAH-khah-rah', means: 'Do you have tea without sugar?' } },
      { say: 'Step two is a test you can really pass. Not “learn Russian” but one clear thing: order two items, hear the price, pay and thank, in under a minute.' },
      { say: 'Step three is a checker: a person who knows Russian, a language partner, a tutor, or at least a recording of yourself that you can hear back.' },
      {
        say: 'Last, write the plan in five lines. A plan that fits in five lines gets done. Keep it somewhere you will see it before each sitting.',
        board: {
          title: 'Your plan in five lines',
          lines: [
            'Place: …',
            'Items: ten, each with its pattern marked',
            'Test: order and pay in under a minute',
            'Checker: a person, or a recording',
            'Dates: four sittings, 20–30 minutes each',
          ],
        },
      },
      { say: 'One rule of honest work: use public information only, such as a menu any customer can read. Do not copy a private price list. Date your card.' },
      { speak: { text: 'Дайте, пожалуйста, чай без сахара.', say: 'DAY-tyeh pah-ZHAHL-stah chay byez SAH-khah-rah', means: 'Please give me tea without sugar.' } },
      { speak: { text: 'Две булочки и одну чашку, пожалуйста.', say: 'dvyeh BOO-lahch-kee ee ahd-NOO CHAHSH-koo pah-ZHAHL-stah', means: 'Two rolls and one cup, please.' } },
      { speak: { text: 'Что это?', say: 'shtoh EH-tah', means: 'What is this?' } },
      {
        check: {
          ask: 'Which of these menu items changes when you ask for it?',
          replies: ['хлеб', 'чай', 'чашка'],
          right: 2,
          why: 'Чашка is feminine, so it becomes чашку. Хлеб and чай are masculine things, and they stay the same.',
        },
      },
      {
        check: {
          ask: 'Which is a good success test for a pocket order card?',
          replies: ['The card looks nice', 'Order two items, hear the price and pay in under a minute, with no mistakes', 'The card lists fifty items'],
          right: 1,
          why: 'A good test is one you can pass or fail: a short, real exchange with a time limit. Looks and length prove nothing.',
        },
      },
      {
        check: {
          ask: 'Which choice of items makes the best card?',
          replies: ['A mix: a feminine word, a masculine one, a counted item and a без drink', 'Ten feminine words in -а', 'Only drinks that never change'],
          right: 0,
          why: 'A mix trains every pattern from this class. Ten of the same kind teach one pattern, and unchanging words teach none.',
        },
      },
      {
        lab: {
          title: 'Sorting the menu by pattern',
          at: 0,
          intro: 'Come to the demonstration table. The professor has put a café menu there, and we will sort its items by the pattern each one needs on your card.',
          steps: [
            {
              do: 'Menu item: булочка, a roll',
              ask: 'How will you write “five rolls” on the card?',
              replies: ['пять булочек', 'пять булочки', 'пять булочка'],
              right: 0,
              why: 'After five and more, the -а of булочка drops and a vowel slips in: булочек.',
            },
            {
              do: 'Menu item: чай без сахара',
              ask: 'Which pattern is this?',
              replies: ['The accusative', 'The genitive after без', 'Counting'],
              right: 1,
              why: 'Без asks for the genitive: сахара. It is the same pattern as нет.',
            },
            {
              do: 'Menu item: хлеб, bread',
              ask: 'How will you ask for one?',
              replies: ['один хлеб', 'один хлеба', 'одна хлеб'],
              right: 0,
              why: 'Хлеб is masculine and not alive, so the accusative is the plain word: один хлеб.',
            },
            {
              do: 'Menu item: ложка, a spoon',
              ask: 'How will you ask for one?',
              replies: ['одна ложку', 'один ложку', 'одну ложку'],
              right: 2,
              why: 'Ложка is feminine, so “one” is одну and the noun is ложку.',
            },
          ],
          record: 'Write your ten items and the pattern each one needs.',
          after: 'The professor ticks each item with a pencil. A well-chosen list is half the project already done.',
        },
      },
      {
        solve: {
          title: 'Planning your sittings',
          prompt: 'Your card has 10 items. You plan to draft 4 in sitting one and 3 in sitting two. How many items are left for sitting three?',
          answer: 3,
          hints: ['Add the items already planned: 4 + 3.', 'Take that from 10.'],
          solution: '4 + 3 = 7 items are planned, and 10 − 7 = 3 are left for sitting three.',
        },
      },
      { translate: { ask: 'Write in Russian: May I have the menu, please?', accept: ['Можно меню, пожалуйста', 'Меню, пожалуйста', 'Дайте меню, пожалуйста', 'mozhno menyu pozhaluysta', 'menyu pozhaluysta', 'dayte menyu pozhaluysta', 'mozhno menju pozhaluysta', 'mozhno menyu pozhaluista'], hint: 'Можно + the word for menu.' } },
      { translate: { ask: 'Write in Russian: What is this?', accept: ['Что это', 'Что это?', 'chto eto', 'shto eto', 'chto eto?'], hint: 'Two short words, the first one is “what.”' } },
      {
        listen: {
          text: 'Дайте, пожалуйста, меню.',
          ask: 'What does she ask for?',
          replies: ['The menu', 'The receipt', 'The bill'],
          right: 0,
          why: 'DAY-tyeh pah-ZHAHL-stah mee-NYOO: меню is the menu. Чек is the receipt and счёт is the bill.',
        },
      },
      {
        note: {
          prompt: 'Write your five-line plan: place, ten items, the test, your checker, and four dates.',
          example: 'Place: Café Rowan. Items: 10. Test: order and pay in a minute. Checker: Mia. Dates: Mon, Wed, Fri, Sun.',
        },
      },
      { pause: 'Вопросы? Any questions about choosing the place, the items or the plan? Ask me: hold V to talk, or type it.' },
      { say: 'Your homework today is the plan itself, written in real life. Next lesson you build the card from it.' },
      { say: 'A plan on paper beats a plan in your head, because paper can be checked later. If a date slips, move it, but do not drop the sitting.' },
    ],
    recap: [
      'The project is a one-page Russian order card for a real café or shop, built in four steps: plan, build, test and fix, show.',
      'Pick ten items on purpose: a feminine word, a masculine one, a counted item and a без drink, so every pattern is practiced.',
      'Mark each item with its pattern now: accusative (одну чашку), a count (пять булочек) or the genitive (без сахара).',
      'Write a five-line plan: place, items, a test you can pass, a checker, and four dates.',
    ],
    words: [
      { term: 'меню', means: 'menu', say: 'mee-NYOO' },
      { term: 'цена', means: 'price', say: 'tsee-NAH' },
      { term: 'список', means: 'list', say: 'SPEE-sahk' },
      { term: 'карточка', means: 'card', say: 'KAR-tahch-kah' },
      { term: 'кафе', means: 'café', say: 'kah-FEH' },
      { term: 'магазин', means: 'shop, store', say: 'mah-gah-ZEEN' },
      { term: 'план', means: 'plan', say: 'plahn' },
      { term: 'покажите', means: 'show (polite)', say: 'pah-kah-ZHEE-tyeh' },
    ],
    homework: {
      deed: 'Write your five-line plan and choose ten items for your order card',
      how: '1. Choose the place: a real café or shop you could visit, or a real Russian-language menu on a café’s website.\n2. Pick ten items, with at least one feminine word, one masculine, one counted item and one drink with без.\n3. Beside each, write the pattern it needs (accusative, count or genitive).\n4. Decide your test (order and pay in under a minute), your checker (a person or a recording) and four dates.\n5. Write all five lines on one page and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'russ103-14',
    title: 'Project 2: build the card',
    minutes: 14,
    goals: [
      'Turn each menu item into one line: name, price and what you will say',
      'Look up gender and endings in a dictionary instead of guessing',
      'Finish the card with “if it is out” and “when you are lost” lines',
    ],
    steps: [
      {
        say: 'Привет! Today you build the card. You have your plan and your ten items. Now we turn each one into a line you can read at a counter.',
        board: {
          title: 'RUSS 103 · Project: build the card',
          lines: [
            'Top: place · date · polite lines',
            'Middle: ten items, price, what you will say',
            'Bottom: if it is out · when you are lost',
            'One page, large type, readable standing up',
          ],
        },
      },
      { say: 'Design for use. You will read this card at a counter with a queue behind you. So large type, short lines, and the ending of each word easy to see.' },
      {
        say: 'Each item gets one line with three parts: the name, the price, and the exact words you will say. No extra explanation: you already know the grammar.',
        board: {
          title: 'One item, one line',
          lines: [
            'Чай — 40 ₽ · Один чай, пожалуйста.',
            'Булочка — 35 ₽ · Две булочки, пожалуйста.',
            'Хлеб — 50 ₽ · Один хлеб, пожалуйста.',
            'name — price · what you will say',
          ],
        },
      },
      { phrase: { text: 'Одну булочку, пожалуйста.', say: 'ahd-NOO BOO-lahch-koo pah-ZHAHL-stah', means: 'One roll, please.' } },
      {
        say: 'Never guess a gender or an ending. A dictionary like Wiktionary shows a noun’s gender and a table of its cases, genitive and accusative included.',
        board: {
          title: 'Checking a noun in Wiktionary',
          lines: [
            'Search the word in Russian',
            'Find the gender: m, f or n',
            'Open the declension table',
            'Read the accusative and genitive rows',
          ],
        },
      },
      { say: 'Write prices the Russian way: 35 ₽ or 35 руб., a comma for decimals, a space for thousands. Check the ruble word whenever you spell a number out.' },
      {
        say: 'Next, a small block for paying. Leave blanks to fill in at the counter, and check the ruble word: рубль, рубля, рублей by the last digit.',
        board: {
          title: 'Paying block',
          lines: [
            'Всего: ___ рублей',
            'С вас: ___ рублей',
            'Вот: ___ рублей',
            'Сдача: ___ рублей',
          ],
        },
      },
      { say: 'Now a block for when something is missing. Having an answer ready keeps you calm. The key word is «тогда», “then,” plus your alternative.' },
      { phrase: { text: 'Тогда мёд, пожалуйста.', say: 'tahg-DAH myot pah-ZHAHL-stah', means: 'Then honey, please.' } },
      {
        say: 'And the rescue block from lesson 8, plus one new line: asking the seller to write the price down, which also solves hard numbers.',
        board: {
          title: 'The bottom of the card',
          lines: [
            'Сыра нет? Тогда мёд, пожалуйста.',
            'Повторите, пожалуйста.',
            'Говорите медленнее, пожалуйста.',
            'Напишите цену, пожалуйста.',
          ],
        },
      },
      { phrase: { text: 'Напишите цену, пожалуйста.', say: 'nah-pee-SHEE-tyeh TSEH-noo pah-ZHAHL-stah', means: 'Please write down the price.' } },
      { say: 'Цену is the accusative of цена, the same -а to -у change you made in lesson 1. It is the thing you are asking the seller to write.' },
      { say: 'Under each phrase, write the sound in small plain letters, stress in capitals, as our classroom does. It helps your mouth the first time you read it.' },
      { say: 'Keep it to ten items. The urge is to add more, but a card with fifty items is a menu, and you cannot use it at a counter.' },
      { phrase: { text: 'Дайте, пожалуйста, чай.', say: 'DAY-tyeh pah-ZHAHL-stah chay', means: 'Please give me tea.' } },
      { say: 'Date the card. Prices change, and a card with a date tells you at a glance whether it is out of date.' },
      { speak: { text: 'Напишите цену, пожалуйста.', say: 'nah-pee-SHEE-tyeh TSEH-noo pah-ZHAHL-stah', means: 'Please write down the price.' } },
      { speak: { text: 'Тогда мёд, пожалуйста.', say: 'tahg-DAH myot pah-ZHAHL-stah', means: 'Then honey, please.' } },
      { speak: { text: 'Повторите, пожалуйста.', say: 'pahv-tah-REE-tyeh pah-ZHAHL-stah', means: 'Please repeat.' } },
      {
        check: {
          ask: 'Where can you look up a Russian noun’s genitive and accusative forms?',
          replies: ['In the price list', 'In a dictionary’s declension table, such as Wiktionary’s', 'On the receipt'],
          right: 1,
          why: 'A declension table lists all the case forms of a noun, so you can read the right ending instead of guessing.',
        },
      },
      {
        check: {
          ask: 'Which line belongs in the “if it is out” part of the card?',
          replies: ['Здравствуйте! Хочу вода.', 'Всего сто рублей.', 'Сыра нет? Тогда мёд, пожалуйста.'],
          right: 2,
          why: 'It gives you an answer ready for when an item is missing. The first line has a wrong ending, and the second is the paying block.',
        },
      },
      {
        solve: {
          title: 'Check the card’s sums',
          prompt: 'Your card lists tea 40, roll 35 and bread 50. An order is one tea, two rolls and one bread. How many rubles in all?',
          answer: 160,
          unit: 'rubles',
          hints: ['Two rolls: 35 × 2 = 70.', '40 + 70 + 50.'],
          solution: 'Tea 40, two rolls 70, bread 50: 40 + 70 + 50 = 160, so сто шестьдесят рублей.',
        },
      },
      {
        solve: {
          title: 'Type the ending',
          prompt: 'Type the missing word: «Напишите ___, пожалуйста.» (the price, цена)',
          answer: 'цену',
          accept: ['tsenu', 'cenu'],
          hints: ['Цена is feminine and ends in -а.', 'Change -а to -у.'],
          solution: 'The price is the thing you ask for, so цена takes the accusative: цену.',
        },
      },
      {
        lab: {
          title: 'Laying out the card',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has laid out a sample card on the table, and wants it checked against what you learned.',
          steps: [
            {
              do: 'Look at the top of the card',
              ask: 'What goes at the very top?',
              replies: ['The list of ten items', 'Place name and date', 'The rescue lines'],
              right: 1,
              why: 'The place and the date come first, so you know at a glance which card you hold and whether it is out of date.',
            },
            {
              do: 'Look at the item line «Булочка — 35 ₽»',
              ask: 'Which phrase belongs next to it?',
              replies: ['Одну булочка, пожалуйста.', 'Одна булочка, пожалуйста.', 'Одну булочку, пожалуйста.'],
              right: 2,
              why: 'The thing you ask for is in the accusative, and the feminine “one” is одну: Одну булочку.',
            },
            {
              do: 'Look at a price of 1 250 rubles and 50 kopecks',
              ask: 'How is it written in Russian style?',
              replies: ['1,250.50 ₽', '1 250,50 ₽', '1.250,50 ₽'],
              right: 1,
              why: 'Russian style uses a space for thousands and a comma for decimals: 1 250,50 ₽.',
            },
            {
              do: 'Dasha writes the sound under a phrase',
              see: 'She prints «ahd-NOO BOO-lahch-koo» in tiny letters under Одну булочку, with the stressed part in capitals. She nods: «Молодец!» Seeing the sound helps your mouth.',
            },
          ],
          record: 'Write one item line in the form: name — price · what you will say.',
          after: 'Dasha pins the sample card to the wall. A card is only a table, and tables are made of lines like these.',
        },
      },
      { translate: { ask: 'Write in Russian: Please write down the price.', accept: ['Напишите цену, пожалуйста', 'Напишите, пожалуйста, цену', 'Пожалуйста, напишите цену', 'napishite tsenu pozhaluysta', 'napishite pozhaluysta tsenu', 'pozhaluysta napishite tsenu', 'napishite cenu pozhaluysta', 'napishite tsenu pozhalujsta'], hint: 'Напишите + the accusative of цена.' } },
      { translate: { ask: 'Write in Russian: Then honey, please.', accept: ['Тогда мёд, пожалуйста', 'Тогда мед, пожалуйста', 'Пожалуйста, тогда мёд', 'togda myod pozhaluysta', 'togda med pozhaluysta', 'pozhaluysta togda myod', 'togda myod pozhalujsta', 'tagda myod pozhaluysta'], hint: 'Тогда, then мёд, then пожалуйста.' } },
      {
        listen: {
          text: 'Тогда мёд, пожалуйста.',
          ask: 'What is she saying?',
          replies: ['Then honey, please', 'No honey today', 'How much is the honey?'],
          right: 0,
          why: 'tahg-DAH myot pah-ZHAHL-stah: тогда is “then,” мёд is honey, and пожалуйста makes it polite.',
        },
      },
      {
        check: {
          ask: 'You will read the card standing at a counter. Which layout helps most?',
          replies: ['Large type and short lines, ten items', 'Dense paragraphs', 'Fifty tiny items'],
          right: 0,
          why: 'A card is read at a glance, standing up. Large type, short lines and a short list work. Dense or crowded cards do not.',
        },
      },
      {
        explain: {
          ask: 'Explain how you turn one menu item, such as чашка, into a line on your card.',
          look: ['name', 'price', 'accusative', 'dictionary'],
          model: 'I write the name and the price, then the words I will say. I check the gender in a dictionary, and for a feminine word like чашка I use the accusative: Одну чашку, пожалуйста.',
        },
      },
      { pause: 'Вопросы? Any questions about the lines, the dictionary or the blocks at the bottom? Ask me: hold V to talk, or type it.' },
      { say: 'Build your whole first draft this week. It does not need to be perfect, because next lesson is for testing and fixing.' },
    ],
    recap: [
      'Each item is one line: name — price · the words you will say. Check gender and endings in a dictionary’s declension table, never by guessing.',
      'Add a paying block (Всего, С вас, Вот, Сдача) and an “if it is out” block with Тогда … and your alternative.',
      'Finish with the rescue block: Повторите, пожалуйста · Говорите медленнее · Напишите цену, пожалуйста.',
      'Keep it to ten items and one page, in large type, with the date on it. Write the sounds under the phrases.',
    ],
    words: [
      { term: 'тогда', means: 'then, in that case', say: 'tahg-DAH' },
      { term: 'цена, цену', means: 'price', say: 'tsee-NAH, TSEH-noo' },
      { term: 'страница', means: 'page', say: 'strah-NEE-tsah' },
      { term: 'строка', means: 'line (of text)', say: 'strah-KAH' },
      { term: 'пример', means: 'example', say: 'pree-MYER' },
      { term: 'готово', means: 'ready, done', say: 'gah-TOH-vah' },
      { term: 'напишите', means: 'write (polite)', say: 'nah-pee-SHEE-tyeh' },
      { term: 'мёд', means: 'honey', say: 'myot' },
    ],
    homework: {
      deed: 'Draft your one-page order card with ten items, prices and rescue lines',
      how: '1. Write the place and today’s date at the top, then three polite lines (Извините · Можно меню? · Спасибо).\n2. Add your ten items, one line each: name — price · what you will say, with the right ending for each.\n3. Check every noun’s gender and endings in Wiktionary.\n4. Add the paying block, one “if it is out” line and the rescue lines.\n5. Write the sounds in small letters under the phrases, keep it to one page and photograph or save it.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'russ103-15',
    title: 'Project 3: test the card and fix it',
    minutes: 13,
    goals: [
      'Test your card three ways: on paper, aloud and with a real checker',
      'Keep an error log and fix the three mistakes that matter most',
      'Score a test and retest after fixing',
    ],
    steps: [
      {
        say: 'Привет! A first draft is never the finished card. Today you test it, find your mistakes, and fix the three that matter most.',
        board: {
          title: 'RUSS 103 · Project: test and fix',
          lines: [
            'Test 1: the four-point check on paper',
            'Test 2: say it aloud and record it',
            'Test 3: a real person reads it',
            'Fix the top three, then test again',
          ],
        },
      },
      { say: 'Professionals test everything, because a tester sees what the maker cannot. You are both now, and you can be a fair one.' },
      {
        say: 'Test one is the four-point check from lesson 8. Go line by line with a pencil and mark every wrong ending, in a log.',
        board: {
          title: 'The four-point check',
          lines: [
            '1. Polite frame in place?',
            '2. The thing you want: accusative?',
            '3. Number + noun + рубль: the right forms?',
            '4. нет or без: the genitive?',
          ],
        },
      },
      { say: 'Keep an error log. For each mistake write the line, what was wrong, the fix, and its kind. Count the kinds when you are done.' },
      {
        say: 'The kinds show your pattern. Maybe most errors are accusatives, and then you drill accusatives. A pattern is far more useful than a pile of fixes.',
        board: {
          title: 'The error log',
          lines: [
            'Line · what was wrong · the fix · kind',
            'Kinds: accusative · number · genitive · spelling',
            'Count the kinds: the biggest gets the drill',
            'Fix the top three, not all twenty',
          ],
        },
      },
      { say: 'Test two is aloud. Record yourself saying the whole exchange for a minute. Listen back, and mark every place you stumble or go quiet.' },
      { say: 'Those stumbles are real information. A line you stumble on is a line you do not know yet, however correct it looks on paper.' },
      { phrase: { text: 'Исправьте меня, пожалуйста.', say: 'ees-PRAHV-tyeh mee-NYAH pah-ZHAHL-stah', means: 'Please correct me.' } },
      { phrase: { text: 'Скажите, пожалуйста, это правильно?', say: 'skah-ZHEE-tyeh pah-ZHAHL-stah EH-tah PRAH-veel-nah', means: 'Tell me, please, is this correct?' } },
      { phrase: { text: 'Ещё раз, пожалуйста.', say: 'yee-SHCHYOH rahs pah-ZHAHL-stah', means: 'One more time, please.' } },
      { phrase: { text: 'Это неправильно?', say: 'EH-tah nee-PRAH-veel-nah', means: 'Is this wrong?' } },
      { say: 'Test three needs a person: a Russian-speaking friend, a language exchange partner, a tutor, or a teacher. Ask politely, keep it small, and thank them.' },
      { say: 'Respect their time. Send the card, not a long story. Tutors are professionals and are usually paid; exchange partners trade help for help in English.' },
      { say: 'Take every correction as data, not a verdict. A correction on a beginner’s card is expected, and each one makes the card better.' },
      {
        say: 'Now score. Count the lines you got right and divide by the lines tried. Aim for nine of ten before you call it finished.',
        board: {
          title: 'Scoring your test',
          lines: [
            'score = lines right ÷ lines tried',
            '7 of 10 = 70% · 9 of 10 = 90%',
            'Goal: nine of ten',
            'Fix, then retest only the lines that failed',
          ],
        },
      },
      { speak: { text: 'Исправьте меня, пожалуйста.', say: 'ees-PRAHV-tyeh mee-NYAH pah-ZHAHL-stah', means: 'Please correct me.' } },
      { speak: { text: 'Скажите, пожалуйста, это правильно?', say: 'skah-ZHEE-tyeh pah-ZHAHL-stah EH-tah PRAH-veel-nah', means: 'Tell me, please, is this correct?' } },
      { speak: { text: 'Ещё раз, пожалуйста.', say: 'yee-SHCHYOH rahs pah-ZHAHL-stah', means: 'One more time, please.' } },
      {
        check: {
          ask: 'Your error log shows most mistakes are accusatives. What is the next step?',
          replies: ['Drill the accusative on ten new nouns', 'Rewrite the whole card', 'Ignore the log'],
          right: 0,
          why: 'The log points to the pattern that needs practice. A focused drill fixes it faster than rewriting everything.',
        },
      },
      {
        check: {
          ask: 'Why record yourself saying the exchange?',
          replies: ['To save space on your phone', 'To hear where you stumble and which lines need work', 'Because recordings are required'],
          right: 1,
          why: 'Stumbles on a recording show what you do not yet know, even when the line looks right on paper.',
        },
      },
      {
        solve: {
          title: 'Score your test',
          prompt: 'You try 10 lines on your card and 7 are right. What is your score as a percent? Type the number.',
          answer: 70,
          unit: 'percent',
          hints: ['Divide the right lines by the lines tried: 7 ÷ 10.', '0.7 is 70 percent.'],
          solution: '7 ÷ 10 = 0.7, which is 70 percent. After fixing the three biggest errors, retest and aim for 90.',
        },
      },
      {
        solve: {
          title: 'Read the error log',
          prompt: 'Your log has 6 accusative errors, 2 number errors and 2 genitive errors. What percent of the errors are accusative? Type the number.',
          answer: 60,
          unit: 'percent',
          hints: ['Add all the errors: 6 + 2 + 2.', 'Divide 6 by that total.'],
          solution: '6 + 2 + 2 = 10 errors, and 6 ÷ 10 = 60 percent. The accusative gets the drill.',
        },
      },
      {
        lab: {
          title: 'Testing the card on Aunt Zina',
          at: 2,
          intro: 'Walk to the kiosk. Aunt Zina will play the seller at a real counter: you order from your card, and every slip goes into your error log.',
          steps: [
            {
              do: 'Aunt Zina asks «Что вы хотите?»',
              ask: 'Which line from your card is correct?',
              replies: ['Дайте, пожалуйста, чай и булочку.', 'Чай и булочка нет.', 'Хочу вода.'],
              right: 0,
              why: 'Чай stays the same and булочка becomes булочку. The other lines have wrong endings or the wrong pattern.',
            },
            {
              do: 'She speaks too fast',
              ask: 'Which rescue line is on your card?',
              replies: ['Пока!', 'Хлеба нет.', 'Повторите, пожалуйста.'],
              right: 2,
              why: 'Повторите, пожалуйста is the polite request to repeat. It is in the rescue block.',
            },
            {
              do: 'You said «пять булочка»',
              ask: 'Which fix goes in your log?',
              replies: ['пять булочек', 'пять булочки', 'пять булочков'],
              right: 0,
              why: 'After five and more, the -а of булочка drops and a vowel slips in: булочек. Булочки is for two, three and four.',
            },
            {
              do: 'Name the kind of that error',
              ask: 'Which kind is it?',
              replies: ['A number form', 'The polite frame', 'A date format'],
              right: 0,
              why: 'It is the form of the noun after a number, a number error. Counting it with the others shows the pattern.',
            },
          ],
          record: 'Write the three mistakes you would fix first in your own card and why.',
          after: 'Aunt Zina grins. «Хорошо!» she says, “good.” A test that finds mistakes has done its job.',
        },
      },
      { translate: { ask: 'Write in Russian: Please correct me.', accept: ['Исправьте меня, пожалуйста', 'Пожалуйста, исправьте меня', 'Исправьте меня', 'ispravte menya pozhaluysta', 'ispravte menya', 'pozhaluysta ispravte menya', 'ispravte menja pozhaluysta', 'ispravte menya pozhalujsta'], hint: 'Исправьте + меня, then пожалуйста.' } },
      { translate: { ask: 'Write in Russian: Tell me, please, is this correct?', accept: ['Скажите, пожалуйста, это правильно', 'Скажите, это правильно', 'Это правильно', 'skazhite pozhaluysta eto pravilno', 'skazhite eto pravilno', 'eto pravilno', 'skazhite pozhalujsta eto pravilno'], hint: 'Скажите, пожалуйста, then это правильно.' } },
      {
        listen: {
          text: 'Исправьте меня, пожалуйста.',
          ask: 'What is he asking?',
          replies: ['For the price', 'For a correction', 'For the menu'],
          right: 1,
          why: 'ees-PRAHV-tyeh mee-NYAH: исправьте меня is “correct me.” Меня is “me,” the accusative of я.',
        },
      },
      {
        check: {
          ask: 'A tutor corrects three lines of your card. What is the best response?',
          replies: ['Delete the card', 'Argue with each correction', 'Thank them, log each fix and retest those lines'],
          right: 2,
          why: 'Corrections are data. Logging each fix and retesting turns them into a better card.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find the three mistakes that matter most in your card.',
          look: ['log', 'kind', 'count', 'biggest'],
          model: 'I keep an error log with the line, the fix and the kind of each mistake. I count the kinds, and the biggest kinds are the three I fix and drill first.',
        },
      },
      { pause: 'Вопросы? Any questions about testing, the error log or finding a checker? Ask me: hold V to talk, or type it.' },
      { say: 'Fix, then test again. A second pass with fresh eyes usually finds the mistakes the first pass hid.' },
    ],
    recap: [
      'Test three ways: the four-point check on paper, a recording of the exchange, and a real person who knows Russian.',
      'Keep an error log with the line, the fix and the kind, then count the kinds. The biggest kinds are the three you fix and drill.',
      'Ask a checker politely with Скажите, пожалуйста, это правильно? Исправьте меня, пожалуйста. Thank them, and treat corrections as data.',
      'Score by lines right ÷ lines tried, fix, and retest. Aim for nine of ten.',
    ],
    words: [
      { term: 'ошибка', means: 'mistake', say: 'ah-SHEEP-kah' },
      { term: 'исправьте', means: 'correct (polite)', say: 'ees-PRAHV-tyeh' },
      { term: 'меня', means: 'me (the accusative of я)', say: 'mee-NYAH' },
      { term: 'правильно', means: 'correct, right', say: 'PRAH-veel-nah' },
      { term: 'неправильно', means: 'wrong, incorrect', say: 'nee-PRAH-veel-nah' },
      { term: 'ещё раз', means: 'one more time', say: 'yee-SHCHYOH rahs' },
      { term: 'запись', means: 'recording', say: 'ZAH-pees' },
      { term: 'проверка', means: 'check, test', say: 'prah-VYEHR-kah' },
    ],
    homework: {
      deed: 'Test your card three ways and fix the top three mistakes',
      how: '1. Run the four-point check on every line and write each mistake in an error log (line, fix, kind).\n2. Record yourself saying the whole exchange for one minute and mark every stumble.\n3. Ask a Russian-speaking friend, a language exchange partner or a tutor to read your card. If you have none, check each word in Wiktionary and re-read the card after a day.\n4. Count the kinds of error and fix the three that matter most.\n5. Share only the card, never personal details, with anyone who checks it.\n6. Retest those lines, write your score as lines right out of lines tried, and save the log and the new card.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'russ103-16',
    title: 'Project 4: finish it, show it, name it on a résumé',
    minutes: 14,
    goals: [
      'Finish the card and record a clean sixty-second exchange',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next after RUSS 103',
    ],
    steps: [
      {
        say: 'Привет! Last step. You finish the card, show it, and learn to say what you did in a way an employer or a teacher will understand.',
        board: {
          title: 'RUSS 103 · Project: finish and show',
          lines: [
            'Final copy: one page, large type',
            'A sixty-second recording of the exchange',
            'A résumé line · a portfolio · a short answer',
            'What next: RUSS 104 and beyond',
          ],
        },
      },
      { say: 'Finishing means proofreading. Check every Cyrillic letter, the date, the prices and the sums once more. Then save a PDF and keep a copy on your phone.' },
      { say: 'Showing means two things together: the card, and a recording of you using it. One shows what you know, and the other shows you can say it.' },
      {
        say: 'Make the recording simple. Say the whole exchange once from the card, once without it. Slow and clear beats fast and wrong.',
        board: {
          title: 'The sixty-second recording',
          lines: [
            'Greeting, order, price, pay, thanks',
            'Once with the card, once without',
            'Slow and clear beats fast and wrong',
            'Record three takes and keep the best',
          ],
        },
      },
      { phrase: { text: 'Здравствуйте! Чай и булочку, пожалуйста.', say: 'ZDRAHST-vooy-tyeh chay ee BOO-lahch-koo pah-ZHAHL-stah', means: 'Hello! Tea and a roll, please.' } },
      { phrase: { text: 'Спасибо, до свидания!', say: 'spah-SEE-bah dah svee-DAH-nee-yah', means: 'Thank you, goodbye!' } },
      { phrase: { text: 'Вот, пожалуйста.', say: 'voht pah-ZHAHL-stah', means: 'Here you are.' } },
      { phrase: { text: 'Хорошего дня!', say: 'khah-ROH-shee-vah dnyah', means: 'Have a good day!' } },
      { say: 'Now the résumé. Be honest and specific. Say what you can do, not a grand level. Never claim a level that a test or a teacher has not confirmed.' },
      {
        say: 'A short, true line works best. Employers like proof, and you have it: a card and a recording you can send as a link.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages',
            'Russian: beginner. Can order, ask prices, handle a sale',
            'Project: one-page Russian order card + recording',
            'Never claim a level you have not been tested at',
          ],
        },
      },
      { say: 'Some people write “A1,” the name of the beginner level in a common European scale. Only use it if a test or a teacher has actually placed you there.' },
      { say: 'For a portfolio, collect three things in one folder or page: the card as a PDF, the recording, and a short paragraph on what you did and fixed.' },
      { say: 'In an interview you have thirty seconds. Say what you did, how you checked it, the result, and what you want to do next. Practice it out loud once.' },
      {
        say: 'Here is the shape of a good answer. Notice that it names the check. Anyone can say they learned something, but few can say how they tested it.',
        board: {
          title: 'Say it in thirty seconds',
          lines: [
            '1. What: I built a one-page Russian order card.',
            '2. How: I checked every ending, tested it aloud and',
            '   with a Russian speaker if I had one, and fixed errors.',
            '3. Result: I can order and pay in under a minute.',
            '4. Next: I want to learn to ask directions.',
          ],
        },
      },
      { say: 'Say only what is true. With no Russian speaker to check the card, say you checked every ending in a dictionary. Honest answers hold up.' },
      { say: 'What next? RUSS 104 teaches you to ask where things are and how to get there. RUSS 201 adds the past tense, so you can tell what happened.' },
      { say: 'Keep ten minutes a day. Say your card aloud, read a menu or a price list in Russian, and listen to slow Russian. Small and daily beats big and rare.' },
      { speak: { text: 'Здравствуйте! Чай и булочку, пожалуйста.', say: 'ZDRAHST-vooy-tyeh chay ee BOO-lahch-koo pah-ZHAHL-stah', means: 'Hello! Tea and a roll, please.' } },
      { speak: { text: 'Спасибо, до свидания!', say: 'spah-SEE-bah dah svee-DAH-nee-yah', means: 'Thank you, goodbye!' } },
      { speak: { text: 'Это всё, спасибо.', say: 'EH-tah fsyoh spah-SEE-bah', means: 'That is all, thanks.' } },
      {
        check: {
          ask: 'Which résumé line is honest for you now?',
          replies: ['Fluent in Russian', 'Beginner Russian: can order, ask prices and pay', 'Native-level Russian'],
          right: 1,
          why: 'It says what you can really do. Claiming fluency or a native level would not survive a single question in Russian.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks about the project. Which answer is best?',
          replies: ['I do not remember much', 'It was only homework', 'I built a one-page Russian order card, tested it, and fixed my errors'],
          right: 2,
          why: 'It says what you made, how you checked it and what you did with the result, in one sentence.',
        },
      },
      {
        check: {
          ask: 'Which class comes next for learning to ask where things are?',
          replies: ['RUSS 104', 'RUSS 201', 'RUSS 302'],
          right: 0,
          why: 'RUSS 104 is Getting Around in Russian: where, where to, and directions. RUSS 201 tells stories in the past.',
        },
      },
      {
        solve: {
          title: 'Your final score',
          prompt: 'You retest your card and get 9 of 10 lines right. What is your score as a percent? Type the number.',
          answer: 90,
          unit: 'percent',
          hints: ['Divide the right lines by the lines tried: 9 ÷ 10.', '0.9 is 90 percent.'],
          solution: '9 ÷ 10 = 0.9, which is 90 percent. That meets the goal of nine in ten.',
        },
      },
      {
        lab: {
          title: 'The final run at the kiosk',
          at: 2,
          intro: 'Go to the kiosk for the last time. Order from your finished card, pay, and handle one slip, as you will in front of a real counter.',
          steps: [
            {
              do: 'Order from your card',
              see: 'You say «Здравствуйте! Чай и булочку, пожалуйста.» Aunt Zina slides over a cup and a roll: «Вот, пожалуйста. Сто сорок рублей.»',
            },
            {
              do: 'Aunt Zina says «Сто сорок рублей»',
              ask: 'You want 60 rubles back. How much do you hand over?',
              replies: ['100', '150', '200'],
              right: 2,
              why: '140 + 60 = 200, so hand over двести рублей.',
            },
            {
              do: 'Your recording has a line you stumble on',
              ask: 'What is the best move?',
              replies: ['Practice that line and record again', 'Delete it and say the recording is perfect', 'Skip the recording'],
              right: 0,
              why: 'A stumble shows what to practice. A better take is the honest fix.',
            },
            {
              do: 'Say goodbye',
              see: 'You say «Спасибо, до свидания!» and Aunt Zina calls after you: «Приходите ещё!» Come again.',
            },
          ],
          record: 'Write your thirty-second interview answer about the project.',
          after: 'You walked out with tea, a roll and a finished project. Nothing more is needed, and everything you learned is yours.',
        },
      },
      { translate: { ask: 'Write in Russian: Thank you, goodbye!', accept: ['Спасибо, до свидания', 'Спасибо, до свидания!', 'spasibo do svidaniya', 'spasibo do svidanija', 'spasibo do svidaniia'], hint: 'Спасибо, then до свидания.' } },
      { translate: { ask: 'Write in Russian: Hello! Tea and a roll, please.', accept: ['Здравствуйте! Чай и булочку, пожалуйста', 'Здравствуйте, чай и булочку, пожалуйста', 'Здравствуйте! Дайте чай и булочку, пожалуйста', 'Здравствуйте! Один чай и одну булочку, пожалуйста', 'zdravstvuyte chay i bulochku pozhaluysta', 'zdravstvuyte dayte chay i bulochku pozhaluysta', 'zdravstvuyte odin chay i odnu bulochku pozhaluysta', 'zdravstvujte chay i bulochku pozhaluysta'], hint: 'Булочка is feminine: change its ending.' } },
      {
        listen: {
          text: 'Спасибо, до свидания!',
          ask: 'What is she saying?',
          replies: ['How much is it?', 'Please repeat', 'Thank you, goodbye!'],
          right: 2,
          why: 'spah-SEE-bah dah svee-DAH-nee-yah: спасибо is thanks and до свидания is goodbye.',
        },
      },
      {
        note: {
          prompt: 'Write your thirty-second answer: what you built, how you checked it, the result, and what you want to learn next.',
          example: 'I built a one-page Russian order card, tested it aloud and with a speaker, fixed my errors, and I can order in under a minute.',
        },
      },
      { pause: 'Вопросы? Any questions about the résumé line, the portfolio or what to learn next? Ask me: hold V to talk, or type it.' },
      { say: 'Поздравляю! You can ask, count, pay and handle a missing item in Russian, and you have a project to prove it. До встречи!' },
    ],
    recap: [
      'Finish the card by proofreading it and saving it as a PDF, and record a sixty-second exchange, once with the card and once without.',
      'Describe the project honestly: Russian, beginner, can order, ask prices and handle a sale. Never claim a level a test or a teacher has not confirmed.',
      'Collect the card, the recording and a short paragraph in one folder or page, and prepare a thirty-second answer: what, how, result, next.',
      'Next: RUSS 104 teaches where and how to get there, and RUSS 201 the past. Keep ten minutes a day.',
    ],
    words: [
      { term: 'резюме', means: 'résumé', say: 'ree-zyoo-MEH' },
      { term: 'портфолио', means: 'portfolio', say: 'pahrt-FOH-lee-oh' },
      { term: 'собеседование', means: 'job interview', say: 'sah-bee-SYEH-dah-vah-nee-yeh' },
      { term: 'проект', means: 'project', say: 'prah-YEKT' },
      { term: 'запись', means: 'recording', say: 'ZAH-pees' },
      { term: 'готово', means: 'ready, done', say: 'gah-TOH-vah' },
      { term: 'дальше', means: 'next, further', say: 'DAHL-sheh' },
      { term: 'поздравляю', means: 'congratulations', say: 'pahz-drahv-LYAH-yoo' },
    ],
    homework: {
      deed: 'Finish your card, record your exchange and write your résumé line',
      how: '1. Proofread the final card (letters, date, prices, sums) and save it as a PDF.\n2. Record a sixty-second exchange from the card, then without it, and keep your best take.\n3. Write a résumé line for the project, honest about your level, and a short paragraph on what you built and fixed.\n4. Write your thirty-second interview answer (what, how, result, next) and say it aloud once.\n5. Put the card, the recording and the paragraph in one folder, and write which class you will take next. Share the recording only with people you choose.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You want a cup: чашка. How do you say “I want a cup”?',
    replies: ['Я хочу чашка', 'Я хочу чашку', 'Я хочу чашки', 'Я хочу чашке'],
    right: 1,
    why: 'The thing wanted is in the accusative, and feminine -а becomes -у: чашку. Чашки is the genitive, used after нет.',
  },
  {
    ask: 'You are at a café and want the menu. Which request is the most polite?',
    replies: ['Меню!', 'Я хочу меню', 'Можно меню, пожалуйста?', 'Дай меню'],
    right: 2,
    why: 'Можно + the thing + пожалуйста is polite. Дай is for a friend, and the first two are blunt.',
  },
  {
    ask: 'Which ending completes it? «Билет стоит двадцать два ___.»',
    replies: ['рубля', 'рубль', 'рублей', 'рубли'],
    right: 0,
    why: 'The number ends in 2, so the word is рубля. Рубль is for numbers ending in 1, and рублей for 5 to 20 and 25 to 30.',
  },
  {
    ask: 'What does «Молока нет» mean?',
    replies: ['I want milk', 'The milk costs ten rubles', 'There is milk', 'There is no milk'],
    right: 3,
    why: 'Молока is the genitive of молоко, and нет says there is none. Putting it first is common in speech.',
  },
  {
    ask: 'Which completes it? «У нас нет ___.» (water, вода)',
    replies: ['воду', 'вода', 'воды', 'воде'],
    right: 2,
    why: 'Нет takes the genitive, and feminine -а becomes -ы. Воду is the accusative for what you want.',
  },
  {
    ask: 'You ask a friend to give you a book. Which is right?',
    replies: ['Дайте книга', 'Дай книгу', 'Дать книгу', 'Дай книге'],
    right: 1,
    why: 'To a friend use дай, and the thing you ask for goes into the accusative: книгу. To a stranger it would be Дайте.',
  },
  {
    ask: 'Which number is пятьдесят?',
    replies: ['15', '5', '500', '50'],
    right: 3,
    why: 'Пятьдесят is fifty. Fifteen is пятнадцать, and five hundred is пятьсот.',
  },
  {
    ask: 'Which is right? «Я хочу ___.» (bread, хлеб)',
    replies: ['хлебу', 'хлебе', 'хлебом', 'хлеб'],
    right: 3,
    why: 'Хлеб is masculine and not alive, so its accusative is the same as the dictionary form: Я хочу хлеб.',
  },
  {
    ask: 'You want to know whether a shop has bread. Which question is right?',
    replies: ['У вас есть хлеб?', 'Вы хлеб нет?', 'У вас нет хлеб?', 'Хлеб вы хотеть?'],
    right: 0,
    why: 'У вас есть + the plain word asks “do you have …?” After есть the noun does not change.',
  },
  {
    ask: 'How do you say “I am hungry”?',
    replies: ['Я хочу пить', 'Я хочу есть', 'Я хочу хлеб', 'Я не хочу есть'],
    right: 1,
    why: 'Хочу + есть, “to eat,” means I want to eat: I am hungry. Хочу пить is “I am thirsty,” and Я не хочу есть is “I am not hungry.”',
  },
  {
    ask: 'You are shopping and want a plate: тарелка. Which is right? «Дайте, пожалуйста, ___.»',
    replies: ['тарелка', 'тарелки', 'тарелку', 'тарелке'],
    right: 2,
    why: 'The thing you ask for takes the accusative, and feminine -а becomes -у: тарелку. Тарелки is the genitive, used after нет.',
  },
  {
    ask: 'Which phrase orders five rolls?',
    replies: ['Пять булочки', 'Пять булочек', 'Пять булочка', 'Пять булочку'],
    right: 1,
    why: 'After five and more the -а of булочка drops and a vowel slips in: булочек. Булочки is for two, three and four.',
  },
  {
    ask: 'A café customer owes 28 dollars. Which is right? «С вас двадцать восемь ___.»',
    replies: ['доллар', 'доллара', 'доллары', 'долларов'],
    right: 3,
    why: 'Eight is five or more, so the word is долларов. The dollar word follows the same rule as рубль.',
  },
  {
    ask: 'You want tea without sugar. Which is right?',
    replies: ['Чай без сахара', 'Чай без сахар', 'Чай без сахару', 'Чай без сахаром'],
    right: 0,
    why: 'Без takes the genitive, and masculine сахар becomes сахара.',
  },
  {
    ask: 'A shelf sign says «Нет в наличии». What do you tell the customer?',
    replies: ['It is on sale', 'It is fresh today', 'It is free', 'It is out of stock'],
    right: 3,
    why: '«Нет в наличии» is the standard sign for “not in stock.” You can offer a substitute with Но есть …',
  },
  {
    ask: 'You did not catch the price. Which line asks politely for a repeat?',
    replies: ['Повторите, пожалуйста.', 'Пока!', 'Нет воды.', 'Я хочу чек.'],
    right: 0,
    why: 'Повторите, пожалуйста is the polite request for a repeat. Пока is an informal goodbye, and the others say something else.',
  },
  {
    ask: 'A receipt says ИТОГО 1 250,00. How much is that?',
    replies: ['1.25 rubles', '12 500 rubles', 'One thousand two hundred fifty rubles', 'One ruble 250 kopecks'],
    right: 2,
    why: 'Russian style puts a space between thousands and a comma before decimals, so 1 250,00 is 1,250.00 in English style.',
  },
  {
    ask: 'An order form asks for your «Фамилия». What goes there?',
    replies: ['Your first name', 'Your last name', 'Your phone number', 'Your signature'],
    right: 1,
    why: 'Фамилия is the last name. Имя is the first name, телефон the phone and подпись the signature.',
  },
  {
    ask: 'Which first message to a shop is best?',
    replies: ['Чай!', 'Дайте чай!', 'Здравствуйте! Хочу заказать чай. Сколько стоит доставка?', 'Хочу чай.'],
    right: 2,
    why: 'A greeting, a clear request and one question is the shape of a good message. The others are bare commands.',
  },
  {
    ask: 'You have fixed the top mistakes in your order card. What is the honest next step?',
    replies: ['Stop; the card is perfect now', 'Retest, aloud or with a speaker, to see whether the fixes held', 'Add fifty more items', 'Delete the error log'],
    right: 1,
    why: 'A fix is only proven by a retest. The log also shows what to practice next, so keep it.',
  },
];
