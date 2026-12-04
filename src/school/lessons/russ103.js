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
];
