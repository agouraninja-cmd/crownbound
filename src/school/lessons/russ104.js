// RUSS 104 — Getting Around in Russian. Professor Vera Ryabinina, the Azbuka Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The fourth Russian class, the end of the first four: places. Lesson 1 is Где? and the
// prepositional case after в and на (в Москве, на работе; -ия becomes -ии; дома).
// Lesson 2 is Куда? and the accusative after в and на (в магазин, на работу; домой,
// сюда, туда), with идти met first as a chunk (Я иду …). Lesson 3 is идти and ехать,
// the vehicles (на автобусе, на метро) and до + the genitive on a ticket (до Москвы),
// which reuses RUSS 103’s genitive. Lesson 4 is directions and signs: прямо, направо,
// налево, Как пройти …?, ВХОД, ВЫХОД, КАССА, ОТКРЫТО, ЗАКРЫТО, ОТ СЕБЯ, НА СЕБЯ.
// The stations: the demonstration table (0), the alphabet blocks with Dasha (1), the
// market kiosk with Aunt Zina (2). The habitual verbs ходить and ездить are left to
// RUSS 201 and are mentioned only as a heads-up.
//
// “say” lines are plain letters, the stressed syllable in capitals. Where a learner
// cannot type Cyrillic, translate steps also take romanization.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ104-1',
    title: 'Where? Где and the prepositional: в Москве, на работе',
    minutes: 13,
    goals: [
      'Ask Где? and answer with в or на and the prepositional ending -е',
      'Choose в or на: в школе, но на работе',
      'Say where you live and where people are: Я живу в Москве, Мама дома',
    ],
    steps: [
      {
        say: 'Привет! Russian splits one English question into two: where something is, and where it is going. Today, the first one: Где?',
        board: {
          title: 'RUSS 104 · Lesson 1: Where?',
          lines: [
            'Где? = Where? (staying still)',
            'в + noun-е = in       на + noun-е = on, at',
            'в Москве · в магазине · на работе',
            'This ending is a new case: the prepositional',
          ],
        },
      },
      { phrase: { text: 'Где ты?', say: 'gdyeh ty', means: 'Where are you? (to a friend)' } },
      {
        say: 'The answer starts with в or на, and the noun takes the prepositional case. For most nouns that means -е at the end.',
        board: {
          title: 'The ending -е',
          lines: [
            'Москва → в Москве      магазин → в магазине',
            'школа → в школе        город → в городе',
            'работа → на работе     вокзал → на вокзале',
            'Feminine -а becomes -е. Masculine adds -е.',
          ],
        },
      },
      { say: 'This case is called the prepositional because it only ever appears after a preposition, like в and на. Here it answers “where?”' },
      { say: 'Questions and answers can be tiny. Где вокзал? Там. Где ты? Здесь. Where is Mom? Мама дома. Здесь is “here” and там is “there.”' },
      { say: 'Try it with a new place. Парк, the park, becomes в парке. Рынок, the market, takes на: на рынке. Я в парке. Мы на рынке.' },
      { say: 'Notice there is no “am” in Я в магазине. Russian leaves out the present tense of “to be,” so the sentence is just I, in, shop.' },
      { say: 'Улица, a street, is an open place, so it takes на, and -а becomes -е as usual: на улице. Где ты? Я на улице. That means I am outside.' },
      { phrase: { text: 'Я в магазине.', say: 'ya v mah-gah-ZEE-nyeh', means: 'I am in the shop.' } },
      { phrase: { text: 'Я живу в Москве.', say: 'ya zhee-VOO v mahsk-VYEH', means: 'I live in Moscow.' } },
      { speak: { text: 'Мама на работе.', say: 'MAH-mah nah rah-BOH-tyeh', means: 'Mom is at work.' } },
      { speak: { text: 'Где мой телефон? Он на столе.', say: 'gdyeh moy tee-lee-FOHN. ohn nah stah-LYEH', means: 'Where is my phone? It is on the table.' } },
      {
        say: 'Why в sometimes and на other times? Roughly: в is “inside” something with walls, and на is a surface, an open place, or an event.',
        board: {
          title: 'в or на?',
          lines: [
            'в = inside: в доме, в школе, в магазине, в городе',
            'на = open place, surface, event: на улице, на рынке',
            'на работе, на вокзале, на почте, на уроке',
            'Countries and cities: в России, в Америке, в Москве',
          ],
        },
      },
      { say: 'It is not always logical. You learn each place with its little word: в школе, на работе, на почте. After a while they sound right on their own.' },
      {
        check: {
          ask: 'Where is Mom? She is at work. «Мама ___.»',
          replies: ['на работу', 'в работе', 'на работе'],
          right: 2,
          why: 'Работа goes with на, and “where” takes the prepositional: работе. На работу is movement, which is next lesson.',
        },
      },
      {
        say: 'Two small groups behave a little differently. Nouns in -ия take -ии: Россия becomes в России. And a few words never change at all: кафе, метро, такси.',
        board: {
          title: 'Special cases',
          lines: [
            'Россия → в России     станция → на станции',
            'кафе → в кафе    метро → в метро',
            'Америка → в Америке   Нью-Йорк → в Нью-Йорке',
            'дом → в доме, but at home alone: дома',
          ],
        },
      },
      { phrase: { text: 'Мама дома.', say: 'MAH-mah DOH-mah', means: 'Mom is at home.' } },
      { speak: { text: 'Я в России.', say: 'ya v rah-SEE-ee', means: 'I am in Russia.' } },
      { say: 'One pronunciation tip: в joins the next word. Before a voiceless consonant like к or ш it sounds like “f,” so в школе is said fSHKOH-lyeh.' },
      {
        check: {
          ask: 'You live in Moscow. Which is right? «Я живу ___.»',
          replies: ['в Москве', 'в Москва', 'в Москву'],
          right: 0,
          why: 'Where you live takes the prepositional: Москве. Москву is where you are heading, and Москва is the plain name.',
        },
      },
      {
        lab: {
          title: 'Placing the word cards on the map',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has laid a small map and cards with в and на. Help her say where the boy is standing.',
          steps: [
            {
              do: 'Put the boy on ШКОЛА',
              ask: 'Он ___ школе. Which little word?',
              replies: ['в', 'на'],
              right: 0,
              why: 'A school is a building you are inside, so в школе.',
            },
            {
              do: 'Put him on ПОЧТА',
              ask: 'Он ___ почте. Which little word?',
              replies: ['в', 'на'],
              right: 1,
              why: 'The post office is one of the places that take на: на почте. Learn it as one piece.',
            },
            {
              do: 'Swap the last block of РАБОТА',
              ask: 'He is at work: на работ__. What is the last letter?',
              replies: ['-у', '-е', '-а'],
              right: 1,
              why: 'Where takes the prepositional, and feminine -а becomes -е: на работе.',
            },
            {
              do: 'Swap the last block of МОСКВА',
              ask: 'He lives in Moscow: в Москв__.',
              replies: ['-е', '-у', '-ы'],
              right: 0,
              why: 'Москва is feminine, so в Москве, with -е.',
            },
            {
              do: 'Try РОССИЯ',
              ask: 'In Russia: в Росс__.',
              replies: ['-е', '-ии', '-ию'],
              right: 1,
              why: 'Nouns in -ия take -ии in the prepositional: в России.',
            },
          ],
          record: 'Write where you are right now, with в or на and the right ending.',
          after: 'Dasha plants a flag on the map. Where? в or на, and usually the ending -е.',
        },
      },
      { translate: { ask: 'Write in Russian: I live in Moscow.', accept: ['Я живу в Москве', 'Живу в Москве', 'ya zhivu v moskve', 'zhivu v moskve'], hint: 'Я живу + в + the prepositional of Москва.' } },
      { translate: { ask: 'Write in Russian: Mom is at work.', accept: ['Мама на работе', 'mama na rabote'], hint: 'Мама + на + работе.' } },
      {
        listen: {
          text: 'Он на вокзале.',
          ask: 'Where is he?',
          replies: ['At the station', 'At school', 'At the market'],
          right: 0,
          why: 'on nah vahk-ZAH-lyeh: вокзале is the prepositional of вокзал, the train station.',
        },
      },
      {
        explain: {
          ask: 'Explain how to say where you are, and how to choose between в and на.',
          look: ['prepositional', 'в', 'на', 'inside'],
          model: 'Use в or на and put the noun in the prepositional, usually ending in -е: в школе, на работе. Use в for enclosed places and на for open places, surfaces and events.',
        },
      },
      { pause: 'Вопросы? Any questions about Где? or в and на? Ask me: hold V to talk, or type it.' },
      { say: 'Now you can say where you live, where you work and where anyone is. Next lesson: where you are going, which needs a different ending.' },
    ],
    recap: [
      'Где? asks where something is. Answer with в or на and the prepositional.',
      'The prepositional is mostly -е: в Москве, в магазине, на работе. Nouns in -ия take -ии: в России.',
      'в means inside (в школе). на is for open places and events (на работе, на вокзале, на почте). Learn each place with its word.',
      'Дома means at home. Кафе and метро never change.',
    ],
    words: [
      { term: 'где', means: 'where', say: 'gdyeh' },
      { term: 'в', means: 'in', say: 'v' },
      { term: 'на', means: 'on, at', say: 'nah' },
      { term: 'дома', means: 'at home', say: 'DOH-mah' },
      { term: 'здесь, тут', means: 'here', say: 'zdyes, toot' },
      { term: 'там', means: 'there', say: 'tahm' },
      { term: 'работа', means: 'work', say: 'rah-BOH-tah' },
      { term: 'школа', means: 'school', say: 'SHKOH-lah' },
      { term: 'магазин', means: 'shop', say: 'mah-gah-ZEEN' },
      { term: 'вокзал', means: 'train station', say: 'vahk-ZAHL' },
      { term: 'почта', means: 'post office', say: 'POHCH-tah' },
      { term: 'Россия', means: 'Russia', say: 'rah-SEE-yah' },
      { term: 'живу', means: 'I live', say: 'zhee-VOO' },
      { term: 'кафе', means: 'café', say: 'kah-FEH' },
    ],
    homework: {
      deed: 'Write ten sentences saying where five people are',
      how: 'Choose five people (you, family, friends). For each, write two sentences: where they are now, and where they often are at another time of day: «Мама на работе», «Брат в школе», «Я дома». Use в or на and the prepositional, and check each noun in Wiktionary. Say the ten sentences aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ104-2',
    title: 'Where to? Куда and the accusative: в магазин, на работу',
    minutes: 13,
    goals: [
      'Ask Куда? and answer with в or на and the accusative',
      'Tell Где? from Куда? and match the ending to the question',
      'Use домой, сюда and туда for home, here and there',
    ],
    steps: [
      {
        say: 'Привет! Last time you said where someone is standing. Now someone is moving, and the question changes: Куда? Where to?',
        board: {
          title: 'RUSS 104 · Lesson 2: Where to?',
          lines: [
            'Где? = where (standing)    Куда? = where to (moving)',
            'Я иду в магазин.   Я иду на работу.',
            'Same в and на. A different ending.',
            'Куда → the accusative you know from RUSS 103',
          ],
        },
      },
      { say: 'Куда usually goes with a verb of motion. You have иду and идёшь now, and Lesson 3 adds the second verb, ехать, for riding.' },
      { phrase: { text: 'Куда ты идёшь?', say: 'koo-DAH ty ee-DYOSH', means: 'Where are you going? (to a friend)' } },
      { say: 'For now treat иду, “I am going,” as one chunk. You will learn the whole verb next lesson. Today the ending after в and на is the point.' },
      {
        say: 'Same small words, but after them a different case. Where? takes the prepositional, Куда? takes the accusative, the case you used for what you want.',
        board: {
          title: 'Где? vs Куда?',
          lines: [
            'Где?   в магазине   на работе   в школе',
            'Куда?  в магазин    на работу   в школу',
            'Feminine: -а → -у, -я → -ю (станция → станцию)',
            'Masculine things and neuter nouns: no change',
          ],
        },
      },
      { say: 'It is the same rule as хочу. Feminine nouns change: работа becomes работу, школа becomes школу. Masculine and neuter ones stay the same.' },
      { say: 'English separates “at school” from “to school” with a word. Russian separates в школе from в школу with the ending, so the ending is the signal.' },
      { say: 'A feminine place that ends in -у or -ю after в or на means someone is on the way there. If it ends in -е, they are already there. Listen for it.' },
      { phrase: { text: 'Я иду в магазин.', say: 'ya ee-DOO v mah-gah-ZEEN', means: 'I am going to the shop.' } },
      { phrase: { text: 'Я иду на работу.', say: 'ya ee-DOO nah rah-BOH-too', means: 'I am going to work.' } },
      { speak: { text: 'Я иду в школу.', say: 'ya ee-DOO f-SHKOH-loo', means: 'I am going to school.' } },
      {
        check: {
          ask: 'Куда? You are going to school. «Я иду в ___.»',
          replies: ['школа', 'школу', 'школе'],
          right: 1,
          why: 'Movement toward a place takes the accusative: школу. Школе is where you are, not where you are going.',
        },
      },
      {
        say: 'The в or на choice does not change. If the place takes на for where, it takes на for where to: на почте and на почту, на вокзале and на вокзал.',
        board: {
          title: 'Same word, same pair',
          lines: [
            'на почте → на почту',
            'на вокзале → на вокзал',
            'в парке → в парк',
            'в кафе → в кафе    в метро → в метро',
          ],
        },
      },
      { say: 'На also covers events: на концерт, на урок, on the way to a concert or a lesson. Concert and lesson are masculine, so they do not change.' },
      { phrase: { text: 'Я иду на почту.', say: 'ya ee-DOO nah POHCH-too', means: 'I am going to the post office.' } },
      {
        say: 'Home is special. At home is дома, and going home is домой. Each is a single word, with no в or на. Here and there pair up the same way.',
        board: {
          title: 'Three special pairs',
          lines: [
            'дома (at home)    →   домой (homeward)',
            'здесь, тут (here)   →   сюда (to here)',
            'там (there)      →   туда (to there)',
            'Я дома.   Я иду домой.   Я иду туда.',
          ],
        },
      },
      { phrase: { text: 'Я иду домой.', say: 'ya ee-DOO dah-MOY', means: 'I am going home.' } },
      { speak: { text: 'Я иду туда.', say: 'ya ee-DOO too-DAH', means: 'I am going there.' } },
      { speak: { text: 'Куда ты идёшь? Я иду домой.', say: 'koo-DAH ty ee-DYOSH. ya ee-DOO dah-MOY', means: 'Where are you going? I am going home.' } },
      { say: 'Here is a mini-chat to say out loud. Где ты? Я дома. Куда ты идёшь? Я иду на работу. Notice that дома is Где and the work trip is Куда.' },
      {
        check: {
          ask: 'Which means “I am going home”?',
          replies: ['Я иду дома', 'Я иду в дом', 'Я иду домой'],
          right: 2,
          why: 'Домой is the going-home word. Дома means at home, and в дом would mean into a house.',
        },
      },
      {
        lab: {
          title: 'Where he is, and where he is going',
          at: 0,
          intro: 'Come to the demonstration table. I have a little town laid out, with a wooden figure. Watch whether he stands still or moves, and choose the question.',
          steps: [
            {
              do: 'Set the figure inside the shop',
              ask: 'Which question fits?',
              replies: ['Где он?', 'Куда он идёт?'],
              right: 0,
              why: 'He is standing still inside, so Где. The answer is Он в магазине.',
            },
            {
              do: 'Slide him toward the school',
              ask: 'Which question fits now?',
              replies: ['Где он?', 'Куда он идёт?'],
              right: 1,
              why: 'He is moving toward it, so Куда. The answer is Он идёт в школу.',
            },
            {
              do: 'Say where he is going',
              ask: 'Which is right?',
              replies: ['Он идёт в школе', 'Он идёт в школу', 'Он идёт школу'],
              right: 1,
              why: 'Куда takes the accusative: школу. Never leave out the в. And the first answers Где, not Куда.',
            },
            {
              do: 'Send him to the station',
              ask: 'Он идёт на ___.',
              replies: ['вокзале', 'вокзал', 'вокзалу'],
              right: 1,
              why: 'Вокзал is masculine and not alive, so the accusative looks the same as the dictionary form: на вокзал.',
            },
            {
              do: 'Send him to the post office',
              ask: 'Он идёт на ___.',
              replies: ['почта', 'почте', 'почту'],
              right: 2,
              why: 'Почта is feminine, so the accusative is почту: на почту.',
            },
          ],
          record: 'Write one Где? sentence and one Куда? sentence about the same place.',
          after: 'Standing still is Где, moving is Куда. The ending follows the question.',
        },
      },
      { translate: { ask: 'Write in Russian: I am going to the shop.', accept: ['Я иду в магазин', 'Иду в магазин', 'ya idu v magazin', 'idu v magazin'], hint: 'Я иду + в + магазин. A masculine thing does not change.' } },
      { translate: { ask: 'Write in Russian: I am going to work.', accept: ['Я иду на работу', 'Иду на работу', 'ya idu na rabotu', 'idu na rabotu'], hint: 'Я иду + на + the accusative of работа.' } },
      {
        listen: {
          text: 'Я иду на вокзал.',
          ask: 'Where is the speaker going?',
          replies: ['To the station', 'To the shop', 'Home'],
          right: 0,
          why: 'ya ee-DOO nah vahk-ZAHL: вокзал is the train station. The speaker is on the way there.',
        },
      },
      {
        note: {
          prompt: 'Write the question word for staying and the one for moving, and the ending each one needs.',
          example: 'Где? в школе. Куда? в школу.',
        },
      },
      { pause: 'Вопросы? Any questions about Куда? or the accusative after в and на? Ask me: hold V to talk, or type it.' },
      { say: 'Mix them up on purpose for a minute. Say where you are, then where you are going. The two endings will separate in your ear.' },
    ],
    recap: [
      'Куда? asks where to. After в or на the noun takes the accusative.',
      'The accusative is the rule from RUSS 103: feminine -а becomes -у and -я becomes -ю. Masculine things and neuter nouns do not change.',
      'Where? takes the prepositional (в школе). Where to? takes the accusative (в школу). The в and на stay the same.',
      'Дома is at home and домой is going home. Здесь and там become сюда and туда.',
    ],
    words: [
      { term: 'куда', means: 'where to', say: 'koo-DAH' },
      { term: 'иду', means: 'I am going (on foot)', say: 'ee-DOO' },
      { term: 'идёшь', means: 'you are going (friend)', say: 'ee-DYOSH' },
      { term: 'школу', means: 'to school (the accusative)', say: 'SHKOH-loo' },
      { term: 'работу', means: 'to work (the accusative)', say: 'rah-BOH-too' },
      { term: 'почту', means: 'to the post office', say: 'POHCH-too' },
      { term: 'станцию', means: 'to the station', say: 'STAHN-tsee-yoo' },
      { term: 'парк', means: 'park', say: 'pahrk' },
      { term: 'метро', means: 'metro', say: 'mee-TROH' },
      { term: 'домой', means: 'home, homeward', say: 'dah-MOY' },
      { term: 'сюда', means: 'to here', say: 'syoo-DAH' },
      { term: 'туда', means: 'to there', say: 'too-DAH' },
    ],
    homework: {
      deed: 'List eight places in your town, with Куда? and Где? sentences',
      how: 'Write down eight places in your town. For each, write two sentences: «Я иду в парк» for the trip, «Я в парке» for being there. Use в or на correctly and check feminine nouns in Wiktionary. Say each pair aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ104-3',
    title: 'On foot or by wheels: идти and ехать',
    minutes: 14,
    goals: [
      'Use идти for going on foot and ехать for going by vehicle',
      'Conjugate both verbs: иду, идёшь, идёт; еду, едешь, едет',
      'Say how you travel with на + a vehicle, and ask for a ticket до Москвы',
    ],
    steps: [
      {
        say: 'Привет! English has one verb for going. Russian makes you say whether you walk or ride. Two verbs: on foot, or on wheels?',
        board: {
          title: 'RUSS 104 · Lesson 3: идти and ехать',
          lines: [
            'идти = to go on foot',
            'ехать = to go by vehicle',
            'Я иду пешком.   Я еду на автобусе.',
            'На чём ты едешь? = How are you getting there?',
          ],
        },
      },
      {
        say: 'First идти, which you used as a chunk. Here is the whole row. Every form keeps the stem ид-, and the ending is always stressed: иду́, идёшь.',
        board: {
          title: 'идти, to go on foot',
          lines: [
            'я иду        мы идём',
            'ты идёшь     вы идёте',
            'он, она идёт    они идут',
          ],
        },
      },
      {
        say: 'Now ехать, “to go by vehicle”: a car, a bus, a train, a bicycle, the metro. Watch the stem: the infinitive has х, but every form has д.',
        board: {
          title: 'ехать, to go by vehicle',
          lines: [
            'я еду        мы едем',
            'ты едешь     вы едете',
            'он, она едет    они едут',
          ],
        },
      },
      { say: 'Stress helps. Ехать stresses the first syllable: е́ду, е́дешь. Идти stresses the ending: иду́, идёшь. The stress gives away which verb you hear.' },
      { phrase: { text: 'Я иду пешком.', say: 'ya ee-DOO pyesh-KOHM', means: 'I am going on foot.' } },
      { phrase: { text: 'Мы едем домой.', say: 'my YEH-dyem dah-MOY', means: 'We are going home (by vehicle).' } },
      { say: 'Same trip, different transport. Walking is идти, and any wheel or rail is ехать. If you step into a taxi, you switch from иду to еду.' },
      { say: 'Practice a mini-chat. Ты едешь на автобусе? Нет, я иду пешком. It is a real exchange you may hear on any street, and each verb fits its answer.' },
      {
        say: 'You say what you ride on with на and the prepositional, as in Lesson 1: на автобусе, on a bus. Метро and такси never change.',
        board: {
          title: 'на + vehicle',
          lines: [
            'на автобусе · на поезде · на машине',
            'на трамвае · на велосипеде · на мотоцикле',
            'на метро · на такси (never change)',
            'пешком = on foot (no на)',
          ],
        },
      },
      { phrase: { text: 'Я еду на метро.', say: 'ya YEH-doo nah mee-TROH', means: 'I am going by metro.' } },
      { speak: { text: 'Я еду на автобусе.', say: 'ya YEH-doo nah ahf-TOH-boo-syeh', means: 'I am going by bus.' } },
      { speak: { text: 'На чём ты едешь?', say: 'nah chyom ty YEH-dyesh', means: 'How are you going? (by what)' } },
      {
        check: {
          ask: 'You get into a taxi. Which verb do you use?',
          replies: ['ехать', 'идти'],
          right: 0,
          why: 'A taxi has wheels, so ехать. Идти is for your own two feet only.',
        },
      },
      {
        say: 'And where to? The same в or на with the accusative from last lesson. Я еду в Москву. Мы едем домой. Я иду на работу. Nothing new.',
        board: {
          title: 'Where to? by what?',
          lines: [
            'Я еду в Москву на поезде.',
            'Он едет на работу на автобусе.',
            'Мы идём в школу пешком.',
            'Москва → Москву: -а becomes -у',
          ],
        },
      },
      { say: 'A heads-up. A bus is also said to “walk” along its route: Автобус идёт в центр. And a habit, “I walk every day,” has its own verbs.' },
      { say: 'Those are for RUSS 201, and so is flying, which has a verb of its own. For now, one trip at a time: right now, I am going, by foot or by wheels.' },
      {
        say: 'At a ticket window you ask for a ticket to somewhere with до, “as far as.” After до the noun takes the genitive, the case you used after нет.',
        board: {
          title: 'Один билет до …',
          lines: [
            'Один билет до Москвы, пожалуйста.',
            'до Москвы   до центра   до вокзала',
            'до + genitive, like нет + genitive',
            'Москва → Москвы: -а becomes -ы',
          ],
        },
      },
      { phrase: { text: 'Один билет до Москвы, пожалуйста.', say: 'ah-DEEN bee-LYET dah mahsk-VY pah-ZHAHL-stah', means: 'One ticket to Moscow, please.' } },
      {
        check: {
          ask: 'Which is right? «Они ___ в школу пешком.»',
          replies: ['едут', 'идут', 'идёшь'],
          right: 1,
          why: 'Пешком means on foot, so идти. Они goes with идут. Идёшь is for ты, and едут is for a vehicle.',
        },
      },
      {
        solve: {
          title: 'Choose the form',
          prompt: 'Fill in with the right form of ехать: «Мы ___ в Москву на поезде.» Type the one word.',
          answer: 'едем',
          accept: ['edem', 'yedem'],
          hints: ['Мы goes with the form ending -ем.', 'The stem is ед-, and the ending is -ем.'],
          solution: 'Мы едем, from ехать: я еду, ты едешь, он едет, мы едем. A train is a vehicle, so ехать, not идти.',
          after: 'Мы едем. Easy once you hear the pattern.',
        },
      },
      {
        lab: {
          title: 'Choosing the verb for each card',
          at: 0,
          intro: 'Back at the demonstration table. I have cards for ways of traveling. Pick each up and complete the sentence with the right verb.',
          steps: [
            {
              do: 'Pick up the bus card',
              ask: 'Я ___ на автобусе.',
              replies: ['иду', 'еду'],
              right: 1,
              why: 'A bus is a vehicle: Я еду на автобусе.',
            },
            {
              do: 'Pick up the pair of shoes',
              ask: 'Я ___ пешком.',
              replies: ['иду', 'еду'],
              right: 0,
              why: 'Пешком is on foot, so идти: Я иду пешком.',
            },
            {
              do: 'Pick up the tram card',
              ask: 'Мы ___ на трамвае.',
              replies: ['идём', 'едем'],
              right: 1,
              why: 'A tram is a vehicle, and мы takes -ем: Мы едем на трамвае.',
            },
            {
              do: 'Pick up the train ticket',
              ask: 'Она ___ в Москву на поезде.',
              replies: ['идёт', 'едет'],
              right: 1,
              why: 'A train is a vehicle: Она едет. Она takes the same ending as он.',
            },
            {
              do: 'Pick up the bicycle card',
              ask: 'How do you say “you go by bicycle” to a friend?',
              replies: ['Ты идёшь на велосипеде', 'Ты едешь на велосипеде'],
              right: 1,
              why: 'A bicycle has wheels, so ехать: Ты едешь на велосипеде. Not идёшь.',
            },
          ],
          record: 'Write three trips you could be on right now: one on foot, one by road, one by rail.',
          after: 'On foot is идти, on wheels is ехать. The cards line up, and so does the grammar.',
        },
      },
      { translate: { ask: 'Write in Russian: I am going by metro.', accept: ['Я еду на метро', 'Еду на метро', 'ya edu na metro', 'edu na metro', 'ya yedu na metro', 'yedu na metro'], hint: 'Ехать, because the metro is a vehicle.' } },
      { translate: { ask: 'Write in Russian: We are going to school on foot.', accept: ['Мы идём в школу пешком', 'Мы идем в школу пешком', 'Идём в школу пешком', 'Мы идём пешком в школу', 'my idyom v shkolu peshkom', 'my idem v shkolu peshkom', 'my idyem v shkolu peshkom', 'idem v shkolu peshkom', 'idyom v shkolu peshkom'], hint: 'Идти, with мы. School is в школу, with the accusative.' } },
      {
        listen: {
          text: 'Один билет до Москвы, пожалуйста.',
          ask: 'What does the speaker want?',
          replies: ['A ticket to Moscow', 'A ticket from Moscow', 'A seat on a bus'],
          right: 0,
          why: 'ah-DEEN bee-LYET dah mahsk-VY: билет is a ticket, до Москвы is as far as Moscow.',
        },
      },
      { speak: { text: 'Я иду на работу пешком.', say: 'ya ee-DOO nah rah-BOH-too pyesh-KOHM', means: 'I am walking to work.' } },
      {
        explain: {
          ask: 'Explain when to use идти and when to use ехать, with an example of each.',
          look: ['foot', 'vehicle', 'иду', 'еду'],
          model: 'Идти is for going on foot and ехать is for going by vehicle. Я иду пешком is “I am going on foot,” and Я еду на автобусе is “I am going by bus.”',
        },
      },
      { pause: 'Вопросы? Any questions about идти, ехать or the tickets? Ask me: hold V to talk, or type it.' },
      { say: 'At a station ticket window you could buy your own ticket now. Один билет до Москвы, пожалуйста. Then you ride, and that is ехать.' },
    ],
    recap: [
      'Идти is for going on foot, and ехать is for riding: a car, a bus, a train, a bicycle, the metro. Pick by how you move.',
      'Идти: иду, идёшь, идёт, идём, идёте, идут. Ехать: еду, едешь, едет, едем, едете, едут.',
      'Say the vehicle with на and the prepositional: на автобусе, на поезде. Метро and такси do not change. Пешком is on foot.',
      'До + the genitive says as far as: Один билет до Москвы, пожалуйста.',
    ],
    words: [
      { term: 'идти', means: 'to go on foot', say: 'eet-TEE' },
      { term: 'ехать', means: 'to go by vehicle', say: 'YEH-khaht' },
      { term: 'иду, идёшь, идёт', means: 'I am, you are, he is going (on foot)', say: 'ee-DOO, ee-DYOSH, ee-DYOT' },
      { term: 'еду, едешь, едет', means: 'I am, you are, he is going (by vehicle)', say: 'YEH-doo, YEH-dyesh, YEH-dyet' },
      { term: 'пешком', means: 'on foot', say: 'pyesh-KOHM' },
      { term: 'автобус', means: 'bus', say: 'ahf-TOH-boos' },
      { term: 'поезд', means: 'train', say: 'POH-yest' },
      { term: 'такси', means: 'taxi', say: 'tahk-SEE' },
      { term: 'машина', means: 'car', say: 'mah-SHEE-nah' },
      { term: 'билет', means: 'ticket', say: 'bee-LYET' },
      { term: 'до', means: 'as far as, to', say: 'doh' },
      { term: 'на чём', means: 'by what, on what', say: 'nah chyom' },
    ],
    homework: {
      deed: 'Write six sentences about how you get to the places you go',
      how: 'Think of six places you might head to today (school, work, a shop, a friend’s). For each, write how you are getting there, as if on the way now: «Я иду в магазин пешком», «Я еду на работу на автобусе». Use идти for walking and ехать for a vehicle, with на + the vehicle. Say them aloud. (Trips you make every week, as a habit, take other verbs, in RUSS 201.)',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ104-4',
    title: 'Directions and signs: прямо, направо, налево; ВХОД, ВЫХОД',
    minutes: 14,
    goals: [
      'Ask the way: Скажите, пожалуйста, где вокзал? Как пройти в библиотеку?',
      'Follow directions: Идите прямо, потом направо, поверните налево',
      'Read the signs ВХОД, ВЫХОД, КАССА, ОТКРЫТО, ЗАКРЫТО, ОТ СЕБЯ, НА СЕБЯ',
    ],
    steps: [
      {
        say: 'Привет! You can say where you are and where you are going. Now the last skill of your first Russian: asking the way, and reading the signs around you.',
        board: {
          title: 'RUSS 104 · Lesson 4: Directions and signs',
          lines: [
            'Скажите, пожалуйста, где вокзал?',
            'прямо = straight   направо = right   налево = left',
            'Как пройти в библиотеку?',
            'ВХОД = entrance   ВЫХОД = exit',
          ],
        },
      },
      { say: 'A map on your phone is fine, but people still ask, and asking is how you hear the language. Stand tall, smile, and say Извините.' },
      { say: 'Start by asking. Скажите, пожалуйста, you know. Add где and the place, and you have the plainest question in any city.' },
      { phrase: { text: 'Скажите, пожалуйста, где вокзал?', say: 'skah-ZHEE-tyeh pah-ZHAHL-stah gdyeh vahk-ZAHL', means: 'Tell me, please, where is the station?' } },
      { say: 'Another favorite is Как пройти …? “How do I get to …?” After в or на the place takes the accusative, because you are going there.' },
      { phrase: { text: 'Как пройти в библиотеку?', say: 'kahk prigh-TEE v beeb-lee-ah-TYEH-koo', means: 'How do I get to the library?' } },
      {
        say: 'The answer comes in short commands. Идите прямо is “go straight.” Then потом, “then,” and the turn: направо or налево. Say them all aloud.',
        board: {
          title: 'Directions',
          lines: [
            'Идите прямо.   Go straight.',
            'Поверните направо.   Turn right.',
            'Поверните налево.   Turn left.',
            'потом = then   дальше = further',
            'близко = close   далеко = far',
          ],
        },
      },
      { phrase: { text: 'Идите прямо, потом направо.', say: 'ee-DEE-tyeh PRYAH-mah pah-TOHM nah-PRAH-vah', means: 'Go straight, then turn right.' } },
      { speak: { text: 'Поверните налево.', say: 'pah-veer-NEE-tyeh nah-LYEH-vah', means: 'Turn left.' } },
      { say: 'Дальше means further, so Идите дальше is “keep going.” Близко is close, and далеко is far: Это близко is a happy answer for a walker.' },
      { speak: { text: 'Это далеко?', say: 'EH-tah dah-lee-KOH', means: 'Is it far?' } },
      {
        check: {
          ask: 'You hear «Идите прямо, потом налево». After going straight, which way do you turn?',
          replies: ['Right', 'Left', 'You turn around'],
          right: 1,
          why: 'Налево is to the left, and направо is to the right. Прямо means straight ahead, and потом means then.',
        },
      },
      { say: 'Sometimes the answer is too fast. Do not be shy. Say «Извините, я не понимаю» and then «Повторите, пожалуйста,» which is “please repeat.”' },
      { say: 'Say thanks when they finish: Спасибо большое. They will answer Пожалуйста or Не за что, and you already know both of those.' },
      { phrase: { text: 'Повторите, пожалуйста.', say: 'pahf-tah-REE-tyeh pah-ZHAHL-stah', means: 'Please repeat that.' } },
      { speak: { text: 'Говорите медленно, пожалуйста.', say: 'gah-vah-REE-tyeh MYEHD-lyen-nah pah-ZHAHL-stah', means: 'Please speak slowly.' } },
      {
        say: 'Now the signs. Capital letters are everywhere in Russian public life, and you read them the way you read everything else. Here are the first ones.',
        board: {
          title: 'The first signs',
          lines: [
            'ВХОД = entrance        ВЫХОД = exit',
            'КАССА = ticket office, cash desk',
            'ТУАЛЕТ = restroom',
            'ОТКРЫТО = open        ЗАКРЫТО = closed',
          ],
        },
      },
      {
        say: 'Doors have two tiny signs worth knowing. ОТ СЕБЯ means “away from yourself,” which is push. НА СЕБЯ means “toward yourself,” which is pull.',
        board: {
          title: 'Push or pull?',
          lines: [
            'ОТ СЕБЯ = push (away from you)',
            'НА СЕБЯ = pull (toward you)',
            'In the metro: ВЫХОД В ГОРОД = exit to the street',
            'ПЕРЕХОД = passage to another line',
          ],
        },
      },
      { phrase: { text: 'Следующая станция.', say: 'SLYEH-doo-yoo-shchah-yah STAHN-tsee-yah', means: 'The next station.' } },
      { say: 'On a Moscow metro train you hear that phrase before every stop, in a recorded voice. It is great listening practice.' },
      {
        check: {
          ask: 'Which sign tells you where to go out of a station?',
          replies: ['ВХОД', 'КАССА', 'ВЫХОД'],
          right: 2,
          why: 'Выход is the exit. Вход is the entrance, and касса is the ticket office.',
        },
      },
      {
        check: {
          ask: 'A door says ОТ СЕБЯ. What do you do?',
          replies: ['Push it', 'Pull it', 'Knock'],
          right: 0,
          why: 'От себя means away from yourself, so you push. На себя, toward yourself, means pull.',
        },
      },
      {
        lab: {
          title: 'A station in miniature',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a little railway station with painted signs. We will follow directions and read what is on it.',
          steps: [
            {
              do: 'Read the sign over the left door',
              see: 'The sign says ВХОД. I tap it. “Entrance,” I say. This is where passengers come in from the street.',
            },
            {
              do: 'Find the ticket window',
              ask: 'Which sign marks it?',
              replies: ['ВЫХОД', 'КАССА', 'ВХОД'],
              right: 1,
              why: 'Касса is the ticket office, where you buy your один билет до …',
            },
            {
              do: 'Follow «Идите прямо, потом направо»',
              ask: 'After going straight, you turn …',
              replies: ['to the left', 'to the right', 'back'],
              right: 1,
              why: 'Направо is to the right. First straight, then right.',
            },
            {
              do: 'Find the way out',
              ask: 'Which sign do you follow to leave the station?',
              replies: ['КАССА', 'ВХОД', 'ВЫХОД'],
              right: 2,
              why: 'Выход is the exit. You will find it on every station and every shop door.',
            },
          ],
          record: 'Write the directions from your front door to the nearest shop in Russian.',
          after: 'You can find a station, a ticket window and the way out. That is the whole journey.',
        },
      },
      { translate: { ask: 'Write in Russian: Excuse me, where is the station?', accept: ['Извините, где вокзал', 'Скажите, пожалуйста, где вокзал', 'Простите, где вокзал', 'Извините, где станция', 'Простите, где станция', 'izvinite gde vokzal', 'izvinite gdye vokzal', 'prostite gde vokzal', 'izvinite gde stantsiya', 'izvinite gde stantsiia', 'skazhite pozhaluysta gde vokzal'], hint: 'Извините, then где and the place.' } },
      { translate: { ask: 'Write in Russian: Go straight, then left.', accept: ['Идите прямо, потом налево', 'Идите прямо, потом поверните налево', 'Прямо, потом налево', 'idite pryamo potom nalevo', 'idite pryamo potom povernite nalevo', 'pryamo potom nalevo', 'idite priamo potom nalevo'], hint: 'Идите прямо, потом …' } },
      {
        listen: {
          text: 'Идите прямо, потом направо.',
          ask: 'What are you told to do?',
          replies: ['Go straight, then turn right', 'Turn right, then go straight', 'Go straight, then turn left'],
          right: 0,
          why: 'ee-DEE-tyeh PRYAH-mah pah-TOHM nah-PRAH-vah: прямо is straight, потом is then, направо is right.',
        },
      },
      {
        note: {
          prompt: 'Write the directions to somewhere near you, using прямо, направо or налево, and потом.',
          example: 'Идите прямо, потом налево. Магазин близко.',
        },
      },
      { pause: 'Вопросы? Any questions about directions or signs? Ask me: hold V to talk, or type it.' },
      { say: 'That closes your first four Russian classes. You can read it, say it, buy with it, and now find your way. Счастливого пути! Have a good trip.' },
    ],
    recap: [
      'Ask the way: Скажите, пожалуйста, где вокзал? or Как пройти в библиотеку?',
      'Directions: Идите прямо, потом направо or налево. Поверните = turn. Близко is close and далеко is far.',
      'If you miss it, say Я не понимаю, then Повторите, пожалуйста or Говорите медленно.',
      'Signs: ВХОД, ВЫХОД, КАССА, ОТКРЫТО, ЗАКРЫТО. A door says ОТ СЕБЯ to push and НА СЕБЯ to pull.',
    ],
    words: [
      { term: 'прямо', means: 'straight', say: 'PRYAH-mah' },
      { term: 'направо', means: 'to the right', say: 'nah-PRAH-vah' },
      { term: 'налево', means: 'to the left', say: 'nah-LYEH-vah' },
      { term: 'идите', means: 'go (polite)', say: 'ee-DEE-tyeh' },
      { term: 'поверните', means: 'turn (polite)', say: 'pah-veer-NEE-tyeh' },
      { term: 'потом', means: 'then, later', say: 'pah-TOHM' },
      { term: 'близко', means: 'close, near', say: 'BLEES-kah' },
      { term: 'далеко', means: 'far', say: 'dah-lee-KOH' },
      { term: 'повторите', means: 'repeat (polite)', say: 'pahf-tah-REE-tyeh' },
      { term: 'вход', means: 'entrance', say: 'fkhoht' },
      { term: 'выход', means: 'exit', say: 'VY-khaht' },
      { term: 'касса', means: 'ticket office, cash desk', say: 'KAH-sah' },
      { term: 'открыто', means: 'open', say: 'aht-KRY-tah' },
      { term: 'закрыто', means: 'closed', say: 'zah-KRY-tah' },
    ],
    homework: {
      deed: 'Write and say directions from your door to a real place near you',
      how: 'Pick a place within walking distance: a shop, a park, a bus stop. Write five sentences of directions in Russian using Идите прямо, потом, Поверните налево or направо, and Это близко. Then read them aloud to someone, or to yourself, and walk it to see whether you wrote it right.',
    },
  },
  // ───────────────────────────── Lesson 5
  {
    id: 'russ104-5',
    title: 'Where or where to? Sorting a whole day of places',
    minutes: 13,
    goals: [
      'Sort a day of places into Где? and Куда? by whether someone stands or moves',
      'Use new places: в аптеке, в банк, в музей, на площади, на остановку',
      'Catch the three usual slips and check your own sentences in ten seconds',
    ],
    steps: [
      {
        say: 'Привет! Unit one gave you the two questions. This unit is practice: a whole day of places, and a habit for checking your own sentences.',
        board: {
          title: 'RUSS 104 · Lesson 5: Sorting a day',
          lines: [
            'Standing still → Где? → в/на + prepositional (-е)',
            'Moving there → Куда? → в/на + accusative',
            'Ask the question first, then pick the ending',
            'Three slips to catch today',
          ],
        },
      },
      { say: 'The test is one question. Is anyone arriving somewhere? If the sentence says where someone is, that is Где. If they are heading there, that is Куда.' },
      {
        say: 'Here are four new places. Say each pair aloud. The first is where you are standing, the second is where you are going.',
        board: {
          title: 'More places',
          lines: [
            'аптека    в аптеке    →  в аптеку',
            'банк      в банке     →  в банк',
            'библиотека  в библиотеке  →  в библиотеку',
            'музей     в музее     →  в музей',
          ],
        },
      },
      { phrase: { text: 'Я в библиотеке.', say: 'ya v beeb-lee-ah-TYEH-kyeh', means: 'I am in the library.' } },
      { phrase: { text: 'Я иду в аптеку.', say: 'ya ee-DOO v ahp-TYEH-koo', means: 'I am going to the pharmacy.' } },
      { say: 'Музей ends in -й. In the prepositional it takes -е: в музее. Going there it does not change at all: в музей. Masculine places stay the same.' },
      { say: 'Quick drill, aloud. Где папа? Папа в банке. Куда папа идёт? Папа идёт в банк. Same word, same в, and only the ending moves.' },
      {
        say: 'Two more places take на. A square, площадь, ends in a soft sign and is feminine. It takes -и for where, and does not change for where to.',
        board: {
          title: 'Soft sign, feminine',
          lines: [
            'площадь → на площади (where)',
            'площадь → на площадь (where to)',
            'остановка → на остановке → на остановку',
            'Feminine -ь: -и for Где, no change for Куда',
          ],
        },
      },
      { phrase: { text: 'Мы на площади.', say: 'my nah PLOH-shchah-dee', means: 'We are on the square.' } },
      { phrase: { text: 'Я иду на остановку.', say: 'ya ee-DOO nah ah-stah-NOHF-koo', means: 'I am going to the bus stop.' } },
      { speak: { text: 'Мы идём в музей.', say: 'my ee-DYOM v moo-ZYEY', means: 'We are going to the museum.' } },
      { speak: { text: 'Папа в банке.', say: 'PAH-pah v BAHN-kyeh', means: 'Dad is in the bank.' } },
      { say: 'Words with в and на do not follow logic. You met на почте and в школе in unit one. Today: в аптеке, в банке, на остановке, на площади. Learn pairs.' },
      {
        check: {
          ask: 'Where is Dad? He is in the bank. «Папа ___.»',
          replies: ['в банк', 'в банке', 'в банка'],
          right: 1,
          why: 'Where he is takes the prepositional: банке. В банк would mean he is heading to the bank.',
        },
      },
      {
        say: 'Three slips make most of the mistakes here. Learn to hear them. Each one is a mismatch between the question you mean and the ending you wrote.',
        board: {
          title: 'Three slips',
          lines: [
            '1. Я иду в школе ✗ → в школу (moving needs -у)',
            '2. Я в школу ✗ → в школе (standing needs -е)',
            '3. Я на школе ✗ → в школе (wrong little word)',
            'Fix: name the question, then pick the ending',
          ],
        },
      },
      { say: 'Check your own sentence in ten seconds. Say the question aloud, then read your ending against the rule. Do it every time until it is a habit.' },
      {
        check: {
          ask: 'You are going to the square. «Я иду на ___.»',
          replies: ['площади', 'площадя', 'площадь'],
          right: 2,
          why: 'Feminine nouns in -ь do not change for Куда: на площадь. На площади answers Где.',
        },
      },
      {
        solve: {
          title: 'Count the Куда sentences',
          prompt: 'Read: 1) Я иду в музей. 2) Мы в аптеке. 3) Она идёт на площадь. 4) Он на остановке. 5) Я иду домой. How many sentences answer Куда?',
          answer: 3,
          hints: [
            'Куда means someone is moving. Look for иду or идёт.',
            'Sentences 2 and 4 have no verb of motion: those answer Где.',
            'Sentences 1, 3 and 5 move. That is three.',
          ],
          solution: 'Куда: 1) иду в музей, 3) идёт на площадь, 5) иду домой. Где: 2) в аптеке, 4) на остановке. Three sentences answer Куда.',
          after: 'Three. Counting like this is a real way to check your own page.',
        },
      },
      {
        check: {
          ask: 'Which sentence has a mistake?',
          replies: ['Я иду в банк.', 'Мы на площади.', 'Папа в музее.', 'Мама идёт в аптеке.'],
          right: 3,
          why: 'Идёт means she is moving, so the place needs the accusative: в аптеку. The other three are right.',
        },
      },
      {
        lab: {
          title: 'Dasha’s day of flags',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has a paper map and flag cards for a whole day. Help her put the right ending on each flag.',
          steps: [
            {
              do: 'Flag the library: Mom is inside',
              ask: 'Мама ___.',
              replies: ['в библиотеке', 'в библиотеку'],
              right: 0,
              why: 'She is standing there, so Где: the prepositional, библиотеке.',
            },
            {
              do: 'Flag the pharmacy: Mom is heading there',
              ask: 'Мама идёт в ___.',
              replies: ['аптеке', 'аптеку'],
              right: 1,
              why: 'Идёт means moving, so Куда: аптеку, with -у.',
            },
            {
              do: 'Flag the square: we are standing on it',
              ask: 'Мы ___ площади.',
              replies: ['на', 'в'],
              right: 0,
              why: 'A square is an open place, so на площади.',
            },
            {
              do: 'Flag the museum: we are heading there',
              ask: 'Мы идём в ___.',
              replies: ['музее', 'музея', 'музей'],
              right: 2,
              why: 'Куда, and музей is masculine and not alive, so the accusative looks the same: в музей.',
            },
            {
              do: 'Flag the bus stop: I am standing there',
              ask: 'Я на ___.',
              replies: ['остановку', 'остановке'],
              right: 1,
              why: 'Standing there is Где, so the prepositional: на остановке.',
            },
          ],
          record: 'Write two flags of your own: one place where you stand today, one place you go tomorrow.',
          after: 'Dasha pins the last flag. Every ending came from one question. Always ask it first.',
        },
      },
      { speak: { text: 'Мама идёт в аптеку.', say: 'MAH-mah ee-DYOT v ahp-TYEH-koo', means: 'Mom is going to the pharmacy.' } },
      { translate: { ask: 'Write in Russian: I am going to the library.', accept: ['Я иду в библиотеку', 'ya idu v biblioteku', 'idu v biblioteku', 'Иду в библиотеку'], hint: 'Я иду + в + the accusative of библиотека (-а becomes -у).' } },
      { translate: { ask: 'Write in Russian: We are on the square.', accept: ['Мы на площади', 'my na ploshchadi', 'my na ploschadi'], hint: 'Мы + на + площадь with -и.' } },
      {
        listen: {
          text: 'Я иду на остановку.',
          ask: 'What is the speaker doing?',
          replies: ['Going to the bus stop', 'Standing at the bus stop', 'Going to the museum'],
          right: 0,
          why: 'Иду plus the ending -у in остановку means going there. Standing there would be остановке.',
        },
      },
      { say: 'Notice what you did not need: no word for “am,” and no extra word for “to.” The ending on the noun carries the whole idea.' },
      { say: 'With two places, take one sentence at a time. Я иду в аптеку. Мама в банке. One person moves and takes -у, the other stands and takes -е.' },
      { note: { prompt: 'Write five place sentences from your own day: three with Где and two with Куда. Underline each ending.', example: 'Я в библиотеке. Мама на работе. Я иду на остановку.' } },
      { pause: 'Вопросы? Any questions about Где or Куда, or the slips? Ask me: hold V to talk, or type it.' },
      { say: 'Good work. Next you will sharpen идти and ехать, so each person in the sentence gets the right form.' },
    ],
    recap: [
      'Ask the question first: Где? takes the prepositional, Куда? takes the accusative. The ending follows the question.',
      'New pairs: в аптеке → в аптеку, в банке → в банк, в музее → в музей, на площади → на площадь, на остановке → на остановку.',
      'Feminine nouns in -ь, like площадь, take -и for Где and do not change for Куда.',
      'Check your own sentence: name the question, read the ending against the rule, and fix the three usual slips.',
    ],
    words: [
      { term: 'аптека', means: 'pharmacy', say: 'ahp-TYEH-kah' },
      { term: 'банк', means: 'bank', say: 'bahnk' },
      { term: 'библиотека', means: 'library', say: 'beeb-lee-ah-TYEH-kah' },
      { term: 'музей', means: 'museum', say: 'moo-ZYEY' },
      { term: 'площадь', means: 'square (feminine)', say: 'PLOH-shchaht’' },
      { term: 'остановка', means: 'bus stop', say: 'ah-stah-NOHF-kah' },
      { term: 'ошибка', means: 'mistake', say: 'ah-SHEEP-kah' },
      { term: 'проверить', means: 'to check', say: 'prah-VYEH-reet’' },
    ],
    homework: {
      deed: 'Write ten place sentences: five with Где and five with Куда',
      how: '1. List ten real places you go in a week, in Russian if you know the word, or look it up. 2. Write five sentences that say where you are (Я в …) and five that say where you are going (Я иду в …). 3. For each, name the question and check the ending. 4. Look up any ending you doubt in a Wiktionary noun table. 5. Read the ten sentences aloud and record them on your phone.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────── Lesson 6
  {
    id: 'russ104-6',
    title: 'Every person of идти and ехать, and the right vehicle',
    minutes: 13,
    goals: [
      'Say all six forms of идти and ехать, from я to они',
      'Pick the verb from the transport, never “иду на автобусе”',
      'Ask and answer Куда? and На чём? in one exchange',
    ],
    steps: [
      {
        say: 'Привет! In unit one you met иду and еду mostly for one person. Today the whole family of forms, and a rule for which verb goes with which vehicle.',
        board: {
          title: 'RUSS 104 · Lesson 6: идти and ехать',
          lines: [
            'я иду · ты идёшь · он идёт',
            'мы идём · вы идёте · они идут',
            'я еду · ты едешь · он едет',
            'мы едем · вы едете · они едут',
          ],
        },
      },
      { say: 'Notice the shape. Every form of идти starts ид-, and every form of ехать starts ед-. The endings: идти has -ём, -ёте, -ут; ехать has -ем, -ете, -ут.' },
      {
        say: 'The stress is on the ending in идти: иду́, идёшь, идём. In ехать it sits on the stem: е́ду, е́дем, е́дут. Say the two rows once each, slowly.',
        board: {
          title: 'Where the stress falls',
          lines: [
            'идти: иду́ · идёшь · идём · идёте · иду́т (the ending)',
            'ехать: е́ду · е́дешь · е́дем · е́дете · е́дут (the stem)',
            'The letter ё is always stressed: идёшь, идём',
            'мы идём / мы едем: first vowel tells them apart',
          ],
        },
      },
      { phrase: { text: 'Мы едем в Москву.', say: 'my YEH-dyem v mahsk-VOO', means: 'We are going to Moscow (by vehicle).' } },
      { phrase: { text: 'Они идут в парк.', say: 'ah-NEE ee-DOOT f PAHRK', means: 'They are walking to the park.' } },
      { phrase: { text: 'Вы едете на работу?', say: 'vy YEH-dyeh-tyeh nah rah-BOH-too', means: 'Are you going to work? (by vehicle)' } },
      { phrase: { text: 'На чём вы едете?', say: 'nah CHYOM vy YEH-dyeh-tyeh', means: 'How are you getting there? (polite)' } },
      {
        say: 'Now the vehicles. After на, a vehicle takes the prepositional, just like a place: на автобусе, на метро, на такси. These are the common ones.',
        board: {
          title: 'на + vehicle',
          lines: [
            'на автобусе · на трамвае · на метро (no change)',
            'на поезде · на машине · на такси (no change)',
            'на велосипеде · пешком (on foot, no на)',
            'Planes use another verb: я лечу на самолёте',
          ],
        },
      },
      { say: 'A bicycle counts as a vehicle, so Я еду на велосипеде. Planes take a third verb, лететь, which is only a heads-up. This class stays on the ground.' },
      {
        say: 'Here is the rule that fixes the biggest slip. If you say на plus a vehicle, you need ехать. If you say пешком, or no vehicle at all, you need идти.',
        board: {
          title: 'The slip to catch',
          lines: [
            'Я иду на автобусе ✗',
            'Я еду на автобусе ✓',
            'Я иду пешком ✓   Я еду пешком ✗',
            'Vehicle word → ехать. Feet → идти.',
          ],
        },
      },
      {
        check: {
          ask: 'You take the bus to work. Which sentence is right?',
          replies: ['Я иду на автобусе.', 'Я еду на автобусе.', 'Я еду пешком.'],
          right: 1,
          why: 'A vehicle means ехать, and the vehicle takes на plus the prepositional: на автобусе. Пешком belongs with идти.',
        },
      },
      { speak: { text: 'Я еду на автобусе.', say: 'ya YEH-doo nah ahf-TOH-boo-syeh', means: 'I am going by bus.' } },
      { speak: { text: 'Мы идём пешком.', say: 'my ee-DYOM pyesh-KOHM', means: 'We are going on foot.' } },
      { speak: { text: 'Они едут на поезде.', say: 'ah-NEE YEH-doot nah POH-yez-dyeh', means: 'They are going by train.' } },
      { say: 'Куда and На чём go together. Куда вы едете? В Москву. На чём? На поезде. Two questions, two answers, and one whole trip.' },
      { say: 'Вы is both “you, all of you” and the polite “you.” So Вы едете can speak to one person you do not know well. Мы and они need their own forms.' },
      { say: 'One heads-up so you are not surprised on a stop. Signs and announcements say Автобус идёт, the bus goes, with идти. The rider still says я еду.' },
      { say: 'To say you do not go, put не before the verb: Я не иду. Я не еду на автобусе. Nothing else changes, and the stress stays where it was.' },
      {
        say: 'A four-step check keeps you honest. Always do it in this order, and you will almost never choose the wrong verb.',
        board: {
          title: 'Check a trip sentence',
          lines: [
            '1. Find the travel word: пешком or на + vehicle',
            '2. Pick the verb: идти or ехать',
            '3. Pick the form for the person: я, мы, они …',
            '4. Put the place after в or на, in the accusative',
          ],
        },
      },
      {
        check: {
          ask: 'We are going by metro. «Мы ___ на метро.»',
          replies: ['идём', 'едем', 'идут'],
          right: 1,
          why: 'A vehicle means ехать, and the мы form is едем. Идём would mean you are walking.',
        },
      },
      {
        solve: {
          title: 'The missing verb',
          prompt: 'Type the missing word. «Они ___ в школу пешком.» (They walk to school.)',
          answer: 'идут',
          accept: ['idut'],
          hints: [
            'Пешком means on foot, so the verb is a form of идти.',
            'The subject is они, they. The они form of идти ends in -ут.',
            'Идти, они: идут.',
          ],
          solution: 'Пешком → идти. Они → идут. The full sentence is Они идут в школу пешком.',
          after: 'Идут. Subject first, then the verb that goes with it.',
        },
      },
      {
        lab: {
          title: 'The travel board',
          at: 0,
          intro: 'Come to the demonstration table. I have a little board of roads and tracks. Put each traveler on the right one, and give the right verb.',
          steps: [
            {
              do: 'Put the bicycle on the road',
              ask: 'Он ___ на велосипеде.',
              replies: ['идёт', 'едет'],
              right: 1,
              why: 'A bicycle is a vehicle, so ехать: он едет на велосипеде.',
            },
            {
              do: 'Put the walkers on the footpath',
              ask: 'Они ___ в парк пешком.',
              replies: ['идут', 'едут'],
              right: 0,
              why: 'Пешком means on foot, so идти. The они form is идут.',
            },
            {
              do: 'Seat the family in the car',
              ask: 'Мы ___ на машине.',
              replies: ['идём', 'едем', 'идёте'],
              right: 1,
              why: 'На машине is a vehicle, so ехать. The мы form is едем.',
            },
            {
              do: 'Question the tram rider',
              ask: 'Which question asks how someone travels?',
              replies: ['Куда вы едете?', 'На чём вы едете?', 'Где вы едете?'],
              right: 1,
              why: 'На чём asks by what, on what. Куда asks where to.',
            },
            {
              do: 'Check the bus rider’s sentence',
              ask: 'Which is right for a person on the bus?',
              replies: ['Я иду на автобусе.', 'Я иду пешком на автобусе.', 'Я еду на автобусе.'],
              right: 2,
              why: 'A person riding says ехать: я еду на автобусе.',
            },
          ],
          record: 'Write how you got to two places this week, with the right verb and vehicle.',
          after: 'Every verb came from the travel word. Vehicle, ехать. Feet, идти.',
        },
      },
      { translate: { ask: 'Write in Russian: We are going to the museum on foot.', accept: ['Мы идём в музей пешком', 'Мы идём пешком в музей', 'Мы идём в музей', 'my idyom v muzey peshkom', 'my idem v muzey peshkom', 'my idem v muzey'], hint: 'Мы идём + в + музей + пешком.' } },
      { translate: { ask: 'Write in Russian: They are going to Moscow by train.', accept: ['Они едут в Москву на поезде', 'Они едут на поезде в Москву', 'oni edut v moskvu na poezde'], hint: 'Они едут + в Москву + на поезде.' } },
      {
        listen: {
          text: 'Мы едем на автобусе.',
          ask: 'How are they traveling?',
          replies: ['On foot', 'By bus', 'By taxi'],
          right: 1,
          why: 'Едем tells you a vehicle, and на автобусе names it: by bus.',
        },
      },
      {
        explain: {
          ask: 'Explain how you choose between идти and ехать, and where the vehicle goes in the sentence.',
          look: ['идти', 'ехать', 'пешком', 'на'],
          model: 'Use идти for walking and пешком. Use ехать when you ride a vehicle, and put the vehicle after на in the prepositional: я еду на автобусе.',
        },
      },
      { pause: 'Вопросы? Any questions about the six forms or the vehicles? Ask me: hold V to talk, or type it.' },
      { say: 'Next lesson you will use these verbs at the ticket window, where one more small word, до, joins the sentence.' },
    ],
    recap: [
      'Идти: иду, идёшь, идёт, идём, идёте, идут. Ехать: еду, едешь, едет, едем, едете, едут.',
      'A vehicle means ехать, with на plus the prepositional: на автобусе, на поезде. Feet means идти, with пешком.',
      'На чём? asks by what. Куда? asks where to. Together they say the whole trip.',
      'Buses and trains “go” with идти in announcements, but the person riding says я еду.',
    ],
    words: [
      { term: 'мы идём, вы идёте, они идут', means: 'we, you, they go (on foot)', say: 'my ee-DYOM, vy ee-DYOH-tyeh, ah-NEE ee-DOOT' },
      { term: 'мы едем, вы едете, они едут', means: 'we, you, they go (by vehicle)', say: 'my YEH-dyem, vy YEH-dyeh-tyeh, ah-NEE YEH-doot' },
      { term: 'велосипед', means: 'bicycle', say: 'vyeh-lah-see-PYET' },
      { term: 'трамвай', means: 'tram', say: 'trahm-VAY' },
      { term: 'самолёт', means: 'airplane', say: 'sah-mah-LYOT' },
      { term: 'лечу', means: 'I fly', say: 'lee-CHOO' },
      { term: 'пешком', means: 'on foot', say: 'pyesh-KOHM' },
      { term: 'на чём', means: 'by what, on what', say: 'nah CHYOM' },
    ],
    homework: {
      deed: 'Write six trips from your week with the right verb and vehicle',
      how: '1. Think of six trips you made this week (school, work, a shop, a friend’s house). 2. For each write one Russian sentence: Я иду … or Я еду на … with the place after в or на. 3. Check each pair: vehicle word means ехать, feet means идти. 4. Add the question На чём ты едешь? for two of them. 5. Say all six aloud and keep the page.',
    },
  },

  // ───────────────────────────── Lesson 7
  {
    id: 'russ104-7',
    title: 'Tickets and fares: до, из and the price in rubles',
    minutes: 14,
    goals: [
      'Ask for a ticket with до and the genitive, one way or round trip',
      'Say where a train comes from and goes to: из Москвы в Казань',
      'Ask the price and read the answer in rubles',
    ],
    steps: [
      {
        say: 'Привет! Time for the ticket window. You know до from unit one and the genitive from RUSS 103. Today they work together with prices.',
        board: {
          title: 'RUSS 104 · Lesson 7: Tickets',
          lines: [
            'Один билет до Казани, пожалуйста.',
            'Поезд из Москвы в Казань.',
            'Туда и обратно. Сколько стоит?',
            'Билет стоит четыреста пятьдесят рублей.',
          ],
        },
      },
      { say: 'До means as far as, and takes the genitive. Из means out of, from, and takes the genitive too. В with the accusative says where the train is heading.' },
      {
        say: 'Look at how one city changes. Москва becomes Москвы after до and из, but stays Москву after в. Казань is feminine with a soft sign.',
        board: {
          title: 'Three cities, three cases',
          lines: [
            'Москва → до Москвы · из Москвы · в Москву',
            'Казань → до Казани · из Казани · в Казань',
            'Санкт-Петербург → до Санкт-Петербурга',
            'Сочи never changes: до Сочи, из Сочи, в Сочи',
          ],
        },
      },
      { say: 'The pattern from RUSS 103 holds: feminine -а becomes -ы, masculine adds -а. The new one is the soft sign: Казань becomes Казани, with -и.' },
      { phrase: { text: 'Один билет до Казани.', say: 'ah-DEEN bee-LYET dah kah-ZAH-nee', means: 'One ticket to Kazan.' } },
      { phrase: { text: 'Туда и обратно, пожалуйста.', say: 'too-DAH ee ahb-RAHT-nah pah-ZHAHL-stah', means: 'Round trip, please.' } },
      { phrase: { text: 'Поезд из Москвы в Санкт-Петербург.', say: 'POH-yest eez mahsk-VY f sahnkt-pee-teer-BOORK', means: 'The train from Moscow to St. Petersburg.' } },
      { phrase: { text: 'Сколько стоит билет?', say: 'SKOHL-kah STOH-eet bee-LYET', means: 'How much is the ticket?' } },
      {
        check: {
          ask: 'One ticket to Kazan. «Один билет до ___, пожалуйста.»',
          replies: ['Казань', 'Казана', 'Казани'],
          right: 2,
          why: 'До takes the genitive, and feminine -ь becomes -и: Казани. Казань is the plain name, and Казана would treat it as masculine.',
        },
      },
      {
        say: 'Count tickets like you counted rubles. Один билет, два билета, три билета, четыре билета, but пять билетов. The same three shapes as рубль.',
        board: {
          title: 'Tickets and rubles',
          lines: [
            '1 билет · 2–4 билета · 5+ билетов',
            '1 рубль · 2–4 рубля · 5+ рублей',
            '450 = четыреста пятьдесят рублей',
            'Сдача = change (money back)',
          ],
        },
      },
      {
        say: 'Prices use the hundreds you know from RUSS 103. Say them in words before you read a bigger number, so you can hear what the clerk says.',
        board: {
          title: 'The hundreds',
          lines: [
            '100 сто · 200 двести · 300 триста',
            '400 четыреста · 500 пятьсот',
            '450 = четыреста пятьдесят',
            '1000 = тысяча · 1350 = тысяча триста пятьдесят',
          ],
        },
      },
      { say: 'In front of a window the words to know are касса, билет, туда и обратно and сдача. Read them before you stand in the queue.' },
      { say: 'Round trip means one trip each way. Many tickets cost twice the one-way price for туда и обратно. Check the total before you pay.' },
      { say: 'If the clerk asks when, add на сегодня for today or на завтра for tomorrow: Один билет до Казани на завтра, пожалуйста.' },
      { say: 'Practise the three cities aloud: до Москвы, до Казани, до Сочи. The last one never changes, so it is the easy one to start with.' },
      {
        solve: {
          title: 'Three tickets',
          prompt: 'One ticket to Kazan costs 450 rubles. You buy three tickets, one way. How many rubles do you pay in all?',
          answer: 1350,
          unit: 'rubles',
          hints: [
            'Multiply the price by the number of tickets.',
            '450 × 3. Do 400 × 3 first, then 50 × 3.',
            '1200 + 150 = 1350.',
          ],
          solution: '450 × 3 = 1350. You say: тысяча триста пятьдесят рублей.',
          after: 'Тысяча триста пятьдесят. Say the sum aloud before you hand over cash.',
        },
      },
      {
        solve: {
          title: 'Round trips and change',
          prompt: 'A one-way ticket is 450 rubles. You buy two round-trip tickets (each is two one-way trips) and pay with 2000 rubles. How much change do you get?',
          answer: 200,
          unit: 'rubles',
          hints: [
            'Each round trip is 2 × 450. How many one-way trips in all?',
            '2 round trips = 4 one-way trips. 4 × 450 = 1800.',
            '2000 − 1800 = 200.',
          ],
          solution: '4 one-way trips × 450 = 1800. Change = 2000 − 1800 = 200 rubles. The clerk says: Сдача двести рублей.',
          after: 'Двести рублей. Checking change is an honest habit, not rudeness.',
        },
      },
      {
        check: {
          ask: 'A train goes from Moscow to Kazan. «Поезд из Москвы ___ Казань.»',
          replies: ['до', 'в', 'на'],
          right: 1,
          why: 'В plus the accusative says where it is heading: в Казань. До would mean as far as, and needs the genitive.',
        },
      },
      { speak: { text: 'Один билет до Москвы.', say: 'ah-DEEN bee-LYET dah mahsk-VY', means: 'One ticket to Moscow.' } },
      { speak: { text: 'Два билета, пожалуйста.', say: 'dvah bee-LYEH-tah pah-ZHAHL-stah', means: 'Two tickets, please.' } },
      { speak: { text: 'Билет стоит четыреста рублей.', say: 'bee-LYET STOH-eet chee-TY-ryeh-stah roob-LYEY', means: 'The ticket costs four hundred rubles.' } },
      {
        lab: {
          title: 'The ticket window',
          at: 2,
          intro: 'Come to the kiosk. Aunt Zina has turned her little window into a ticket office for today. I will be the passenger, and you check my words.',
          steps: [
            { do: 'Hear the first request', see: 'Passenger: «Один билет до Казани, пожалуйста.» Zina nods and taps the keys.' },
            {
              do: 'Choose the clerk’s question',
              ask: 'Which question asks if you want to come back too?',
              replies: ['Туда и обратно?', 'Сколько стоит?', 'Где касса?'],
              right: 0,
              why: 'Туда и обратно means round trip. She asks it so she can price the right ticket.',
            },
            {
              do: 'Say where the train goes',
              ask: 'Which sentence is right?',
              replies: ['Поезд из Москва в Казань.', 'Поезд из Москвы в Казань.', 'Поезд из Москвы до Казань.'],
              right: 1,
              why: 'Из takes the genitive (Москвы) and в takes the accusative (Казань). До would need Казани.',
            },
            {
              do: 'Read the price',
              ask: 'Zina says «Двести двадцать рублей». How much?',
              replies: ['220 rubles', '202 rubles', '2200 rubles'],
              right: 0,
              why: 'Двести is 200 and двадцать is 20, so 220. The word рублей closes the sum.',
            },
            {
              do: 'Pay and check the change',
              ask: 'You pay 500 for a 450 ticket. Change?',
              replies: ['500', '450', '50'],
              right: 2,
              why: '500 − 450 = 50. The clerk says: Сдача пятьдесят рублей.',
            },
          ],
          record: 'Write your own ticket request for a trip you would like: from where, to where, one way or round trip.',
          after: 'Well done. Zina stamps the slip. Always say the sum before you pay.',
        },
      },
      { translate: { ask: 'Write in Russian: One ticket to Kazan, please.', accept: ['Один билет до Казани, пожалуйста', 'Один билет до Казани', 'odin bilet do kazani', 'odin bilet do kazani pozhaluysta'], hint: 'Один билет до + the genitive of Казань.' } },
      { translate: { ask: 'Write in Russian: How much is the ticket?', accept: ['Сколько стоит билет?', 'Сколько стоит билет', 'skolko stoit bilet'], hint: 'Сколько стоит + билет.' } },
      {
        listen: {
          text: 'Билет стоит четыреста пятьдесят рублей.',
          ask: 'How much is the ticket?',
          replies: ['540 rubles', '450 rubles', '405 rubles'],
          right: 1,
          why: 'Четыреста is 400 and пятьдесят is 50: 450. The word рублей ends the sentence.',
        },
      },
      { note: { prompt: 'Write the whole exchange at a ticket window for a trip you would like, from your “один билет” to your “спасибо”.', example: '— Один билет до Казани, пожалуйста. — Туда и обратно? — Да. Сколько стоит? — Девятьсот рублей.' } },
      { say: 'Your own check at the window: right city, right ending, right number of tickets, right price. Four things, and then Спасибо большое.' },
      { pause: 'Вопросы? Any questions about до, из, в or the prices? Ask me: hold V to talk, or type it.' },
      { say: 'Travelers who read the ticket carefully before the train comes rarely get on the wrong one. Next lesson: directions.' },
    ],
    recap: [
      'До takes the genitive: до Москвы, до Казани. Из takes it too. В with the accusative says the destination: в Казань.',
      'Feminine -а becomes -ы, feminine -ь becomes -и, masculine adds -а. Сочи never changes.',
      'Билет, билета, билетов and рубль, рубля, рублей follow the same three-shape pattern.',
      'Туда и обратно means round trip. Say the total aloud and check your change.',
    ],
    words: [
      { term: 'до', means: 'as far as, to', say: 'doh' },
      { term: 'из', means: 'out of, from', say: 'eez' },
      { term: 'туда и обратно', means: 'round trip', say: 'too-DAH ee ahb-RAHT-nah' },
      { term: 'билет', means: 'ticket', say: 'bee-LYET' },
      { term: 'касса', means: 'ticket office', say: 'KAHS-sah' },
      { term: 'сдача', means: 'change (money back)', say: 'ZDAH-chah' },
      { term: 'Казань', means: 'Kazan (a city)', say: 'kah-ZAHN’' },
      { term: 'Санкт-Петербург', means: 'St. Petersburg', say: 'sahnkt-pee-teer-BOORK' },
      { term: 'Сочи', means: 'Sochi (a city)', say: 'SOH-chee' },
    ],
    homework: {
      deed: 'Plan a Russian train trip and write the ticket request',
      how: '1. Open the Russian Railways site and look at the search form without buying anything (if it will not load from where you are, search for a picture of a Russian train ticket instead). 2. Choose two cities, such as Москва and Казань. 3. Write the request: Один билет до …, туда и обратно. Put the city in the genitive. 4. Write one sentence with из and в: Поезд из … в … . 5. Write a price you saw in rubles, in words, with рубль, рубля or рублей correctly. Keep the page.',
      link: 'https://www.rzd.ru',
    },
  },

  // ───────────────────────────── Lesson 8
  {
    id: 'russ104-8',
    title: 'Directions step by step: the route, the turn, the minutes',
    minutes: 13,
    goals: [
      'Follow a three-turn route and say which way you are facing at the end',
      'Give directions with прямо, направо, налево and до plus the genitive',
      'Ask how far it is in minutes, and repeat directions back to check them',
    ],
    steps: [
      {
        say: 'Привет! You can read ВХОД and say направо. Now a real walk: three turns, a traffic light, and a person who talks a little too fast.',
        board: {
          title: 'RUSS 104 · Lesson 8: Directions',
          lines: [
            'Идите прямо до светофора.',
            'На перекрёстке поверните налево.',
            'Перейдите улицу.',
            'Это пять минут пешком.',
          ],
        },
      },
      { say: 'До works the same way here: до светофора, as far as the traffic light. A светофор is masculine, so it takes -а in the genitive.' },
      {
        say: 'Here is the toolkit. Every phrase is a command you will hear, so learn the form you will hear, not just the word.',
        board: {
          title: 'Directions toolkit',
          lines: [
            'Идите прямо / дальше · Поверните направо / налево',
            'Перейдите улицу · на перекрёстке (at the crossing)',
            'напротив = opposite · рядом = nearby',
            'Это недалеко / далеко',
          ],
        },
      },
      { phrase: { text: 'Идите прямо до светофора.', say: 'ee-DEE-tyeh PRYAH-mah dah svyeh-tah-FOH-rah', means: 'Go straight as far as the traffic light.' } },
      { phrase: { text: 'На перекрёстке поверните налево.', say: 'nah pyeh-ryeh-KRYOHST-kyeh pah-veer-NEE-tyeh nah-LYEH-vah', means: 'At the crossing, turn left.' } },
      { phrase: { text: 'Перейдите улицу.', say: 'pyeh-ryey-DEE-tyeh OO-lee-tsoo', means: 'Cross the street.' } },
      { say: 'Notice улицу: after перейдите, the street is the thing you cross, so it takes the accusative, with -у. You already know that ending.' },
      {
        say: 'Distance comes in minutes. Минута has the same three shapes as рубль: одна минута, две минуты, пять минут. A walk is пешком, so you say it that way.',
        board: {
          title: 'How far?',
          lines: [
            'Сколько минут идти? = How many minutes to walk?',
            'Одна минута · две минуты · пять минут',
            'Это пять минут пешком.',
            'Это недалеко. Это далеко.',
          ],
        },
      },
      { phrase: { text: 'Сколько минут идти?', say: 'SKOHL-kah mee-NOOT eet-TEE', means: 'How many minutes is the walk?' } },
      { speak: { text: 'Это пять минут пешком.', say: 'EH-tah pyaht’ mee-NOOT pyesh-KOHM', means: 'It is five minutes on foot.' } },
      { speak: { text: 'Это недалеко.', say: 'EH-tah nyeh-dah-lee-KOH', means: 'It is not far.' } },
      { speak: { text: 'Как пройти в аптеку?', say: 'kahk prahy-TEE v ahp-TYEH-koo', means: 'How do I get to the pharmacy?' } },
      { say: 'To a stranger always use Вы: Извините, как пройти? The command Идите is already the вы form. To a friend you would say Иди, with no -те.' },
      {
        say: 'Put it together. This is a whole exchange, from asking to thanking, and you can now say every word of it.',
        board: {
          title: 'A direction call in full',
          lines: [
            'Извините, как пройти в аптеку?',
            'Идите прямо до светофора, потом налево.',
            'Это пять минут пешком.',
            'Спасибо большое! — Не за что.',
          ],
        },
      },
      { say: 'The stems help you hear. Лев- is left (налево, левый) and прав- is right (направо, правый). Правильно, correct, comes from the same stem прав-.' },
      { say: 'Three pieces make a route: where to start, where to turn, and how long it takes. Say them in that order and your own directions are easy to follow.' },
      { say: 'Say thanks and mean it: Спасибо большое. Someone who gave you directions will usually answer Пожалуйста or Не за что.' },
      {
        check: {
          ask: 'Someone says «Идите прямо до светофора». Where do you stop?',
          replies: ['At the traffic light', 'At the crossing after it', 'At the pharmacy'],
          right: 0,
          why: 'До светофора means as far as the traffic light. After it comes the next instruction, with потом.',
        },
      },
      { say: 'When directions go fast, repeat them back as a question: Прямо, потом направо, правильно? One word, and the person fixes any slip.' },
      {
        solve: {
          title: 'Which way are you facing?',
          prompt: 'You stand facing north. You hear: «Идите прямо, потом направо, потом налево, потом налево.» After all three turns, which direction are you facing? (north, east, south or west)',
          answer: 'west',
          accept: ['West', 'W'],
          hints: [
            'Draw a compass. Start facing north. Прямо does not turn you.',
            'Направо turns you right: north becomes east. Then налево turns you left: east becomes north.',
            'One more налево: north becomes west.',
          ],
          solution: 'North → right → east. East → left → north. North → left → west. You end facing west.',
          after: 'West. Drawing it on paper is the sure way to follow a route.',
        },
      },
      {
        solve: {
          title: 'How long is the walk?',
          prompt: 'The route says: «Идите прямо три минуты, потом направо и ещё две минуты.» (ещё means another.) How many minutes do you walk in all?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'The first stretch is three minutes. The second is two more.',
            'Add them: 3 + 2.',
            'Five minutes. You would say пять минут.',
          ],
          solution: '3 + 2 = 5 minutes, пять минут. Note that the word after пять is the genitive plural: минут.',
          after: 'Пять минут. Add up the pieces and you know when to give up and ask again.',
        },
      },
      {
        check: {
          ask: 'You hear «Прямо, потом направо». Which repeat-back is right?',
          replies: ['Прямо, потом налево, правильно?', 'Направо, потом прямо, правильно?', 'Прямо, потом направо, правильно?'],
          right: 2,
          why: 'Repeat the same order with the same words: прямо, потом направо. Правильно? means “is that right?”.',
        },
      },
      {
        lab: {
          title: 'The map and the little traveler',
          at: 0,
          intro: 'Come to the demonstration table. I have laid a street map and a wooden traveler. I will give you directions; you tell me what the traveler does.',
          steps: [
            { do: 'Hear the first direction', see: 'The traveler faces the wooden street ahead. I say: «Идите прямо до светофора.»' },
            {
              do: 'Move him to the light',
              ask: 'Where does he stop?',
              replies: ['At the traffic light', 'At the station', 'At the end of the street'],
              right: 0,
              why: 'До светофора means as far as the traffic light, and the genitive светофора follows до.',
            },
            {
              do: 'Turn at the crossing',
              ask: '«На перекрёстке поверните налево.» Which way?',
              replies: ['Right', 'Left', 'Back'],
              right: 1,
              why: 'Налево is to the left. Направо would be to the right.',
            },
            {
              do: 'Cross the street',
              ask: '«Перейдите улицу.» What does he do?',
              replies: ['Crosses the street', 'Walks along it', 'Turns around'],
              right: 0,
              why: 'Перейти means to cross. The street takes the accusative: улицу.',
            },
            {
              do: 'Repeat the directions back',
              ask: 'Which is the best check after «Прямо, потом налево»?',
              replies: ['Прямо, потом направо, правильно?', 'Налево, потом прямо, правильно?', 'Прямо, потом налево, правильно?'],
              right: 2,
              why: 'Say the same words in the same order. If they say Нет, you hear the fix at once.',
            },
          ],
          record: 'Write three directions in Russian for getting from your door to a shop, with one до plus the genitive.',
          after: 'The traveler reaches the pharmacy. A calm repeat-back is the best tool a stranger in a street has.',
        },
      },
      { translate: { ask: 'Write in Russian: Go straight as far as the traffic light.', accept: ['Идите прямо до светофора', 'idite pryamo do svetofora', 'Идите прямо до светофора.'], hint: 'Идите прямо до + the genitive of светофор.' } },
      { translate: { ask: 'Write in Russian: Turn left, then cross the street.', accept: ['Поверните налево, потом перейдите улицу', 'Поверните налево, потом перейдите улицу.', 'poverni nalevo potom pereydite ulitsu', 'povernite nalevo potom pereydite ulitsu'], hint: 'Поверните налево, потом перейдите + улицу.' } },
      {
        listen: {
          text: 'Это пять минут пешком.',
          ask: 'How far is it?',
          replies: ['Five minutes on foot', 'Five stops on the metro', 'Fifteen minutes by bus'],
          right: 0,
          why: 'Пять минут пешком is five minutes on foot. Пешком is the walking word.',
        },
      },
      { note: { prompt: 'Write directions in Russian from a place you know to another, three steps, then a repeat-back question.', example: 'Идите прямо до светофора, потом налево. Это пять минут пешком. Прямо, потом налево, правильно?' } },
      { pause: 'Вопросы? Any questions about the route words, minutes or repeating back? Ask me: hold V to talk, or type it.' },
      { say: 'Unit three is the real thing: the metro, a train booking, an address and a hotel. You have the tools for each now.' },
    ],
    recap: [
      'Идите прямо до светофора. На перекрёстке поверните налево. Перейдите улицу. These are the commands you will hear.',
      'Draw a route on paper: прямо does not turn you, направо turns right, налево turns left.',
      'Distance comes in minutes: одна минута, две минуты, пять минут. Это пять минут пешком.',
      'Repeat directions back in the same order as a question with правильно?',
    ],
    words: [
      { term: 'светофор', means: 'traffic light', say: 'svyeh-tah-FOR' },
      { term: 'перекрёсток', means: 'crossing, intersection', say: 'pyeh-ryeh-KRYOH-stahk' },
      { term: 'перейти', means: 'to cross', say: 'pyeh-ryey-TEE' },
      { term: 'минута', means: 'minute', say: 'mee-NOO-tah' },
      { term: 'недалеко', means: 'not far', say: 'nyeh-dah-lee-KOH' },
      { term: 'напротив', means: 'opposite', say: 'nah-PROH-teef' },
      { term: 'рядом', means: 'nearby', say: 'RYAH-dahm' },
      { term: 'правильно', means: 'correct, right', say: 'PRAH-veel’-nah' },
      { term: 'ещё', means: 'more, another', say: 'yeh-SHCHYOH' },
    ],
    homework: {
      deed: 'Write and test a three-turn route, with a repeat-back',
      how: '1. Choose a real route you walk, about five minutes, such as home to a shop. 2. Write it in Russian in three steps with прямо, направо or налево, and one до plus the genitive. 3. Add the walk time: Это … минут пешком. 4. Draw it on paper with a compass and check the final direction. 5. Read it aloud to a friend or record it, then repeat it back as a question with правильно?',
    },
  },
  // ───────────────────────────── Lesson 9
  {
    id: 'russ104-9',
    title: 'Riding the Moscow metro: the map, the signs, the stops',
    minutes: 13,
    goals: [
      'Read the metro’s own words: ПЕРЕХОД, ВЫХОД В ГОРОД, Следующая станция',
      'Say where you are and where you are heading by metro, and ask where an exit is',
      'Send a colleague a short message about your trip in Russian',
    ],
    steps: [
      {
        say: 'Привет! Unit three is the work itself: real tasks. Case one. It is your first morning at a new office, and the office is by a metro station.',
        board: {
          title: 'RUSS 104 · Lesson 9: The metro',
          lines: [
            'Case: your first morning at a new office',
            'Tool: the metro map, схема метро',
            'Words: ПЕРЕХОД, ВЫХОД В ГОРОД, Осторожно',
            'Result: a short message to your team lead',
          ],
        },
      },
      { say: 'Your team lead, Irina Sergeyevna, texts you only: «Метро «Парк культуры»». That is the whole address. It is how people really send a meeting place.' },
      { say: 'The map is a diagram. Each line has a number and a color, each stop is a named dot, and a transfer joins lines. The Ring line circles the center.' },
      {
        say: 'A station name goes in quotes and stays as it is. The word станция changes around it, as you have learned to change every place word.',
        board: {
          title: 'станция «Курская»',
          lines: [
            'Я на станции «Курская». (where)',
            'Как пройти на станцию «Курская»? (where to)',
            'Я еду до станции «Курская». (as far as)',
            'The name stays; станция takes the case',
          ],
        },
      },
      { phrase: { text: 'Как пройти на станцию «Курская»?', say: 'kahk prahy-TEE nah STAHN-tsee-yoo koor-SKAH-yah', means: 'How do I get to Kurskaya station?' } },
      { phrase: { text: 'Где выход в город?', say: 'gdyeh VY-khaht v GOH-raht', means: 'Where is the exit to the street?' } },
      { phrase: { text: 'Где переход?', say: 'gdyeh pyeh-ryeh-KHOHT', means: 'Where is the transfer passage?' } },
      {
        say: 'The signs underground are words you already know, plus two new ones. Follow them like a path, because they are the quickest guide you have.',
        board: {
          title: 'Signs and voices',
          lines: [
            'ВЫХОД В ГОРОД = exit to the street',
            'ПЕРЕХОД = passage to another line',
            'Осторожно, двери закрываются.',
            'Следующая станция — «Охотный Ряд».',
          ],
        },
      },
      { say: 'Осторожно means careful. Двери закрываются means the doors are closing. A recorded voice says it at every stop, just before the doors shut.' },
      { phrase: { text: 'Осторожно, двери закрываются.', say: 'ah-stah-ROZH-nah DVYEH-ree zah-kry-VAH-yoo-tsah', means: 'Careful, the doors are closing.' } },
      { say: 'To ride, you need a ticket or card from the КАССА or a machine, and your stop and the next one in your head. Many riders add a transit app.' },
      { say: 'A real trip needs a plan B. If you miss your stop, get off at the next one and come back. Nobody minds, and the trains are frequent.' },
      {
        say: 'A few habits of the people who ride every day. They are simple, and they keep you safe and out of the way.',
        board: {
          title: 'Riding well',
          lines: [
            'Escalator: stand right, walk on the left',
            'Know your stop and the one after it',
            'Keep bags close, and step back from the doors',
            'Before any real trip: read your government’s travel advice',
          ],
        },
      },
      { say: 'Russian is also an everyday language in Kazakhstan, Belarus, Kyrgyzstan and other countries. These words go further than one city.' },
      {
        check: {
          ask: 'You must change to another line. Which sign do you follow?',
          replies: ['ВХОД', 'ПЕРЕХОД', 'ВЫХОД В ГОРОД'],
          right: 1,
          why: 'Переход is the passage between lines. Выход в город goes up to the street, and вход is an entrance.',
        },
      },
      {
        solve: {
          title: 'How many stops?',
          prompt: 'An imaginary line runs: Речная, Лесная, Центральная, Парковая, Южная. You board at Лесная and get off at Южная. How many stops do you ride?',
          answer: 3,
          unit: 'stops',
          hints: [
            'Do not count the station where you board.',
            'After Лесная come Центральная, Парковая and Южная.',
            'That is three stops, including the one where you get off.',
          ],
          solution: 'After Лесная: Центральная (1), Парковая (2), Южная (3). You ride three stops. Always count the arrivals, not the stations you start from.',
          after: 'Three stops. Counting arrivals is how you know when to stand up.',
        },
      },
      {
        check: {
          ask: 'The voice says «Осторожно, двери закрываются.» What should you do?',
          replies: ['Step back from the doors', 'Buy a ticket', 'Get off at the next stop'],
          right: 0,
          why: 'Осторожно means careful and двери закрываются means the doors are closing, so keep clear of them.',
        },
      },
      { speak: { text: 'Я на станции «Курская».', say: 'ya nah STAHN-tsee-ee koor-SKAH-yah', means: 'I am at Kurskaya station.' } },
      { speak: { text: 'Я еду до станции «Парк культуры».', say: 'ya YEH-doo dah STAHN-tsee-ee PAHRK kool’-TOO-ry', means: 'I am riding as far as Park Kultury station.' } },
      { speak: { text: 'Следующая станция «Курская».', say: 'SLYEH-doo-yoo-shchah-yah STAHN-tsee-yah koor-SKAH-yah', means: 'The next station is Kurskaya.' } },
      {
        lab: {
          title: 'A metro in miniature',
          at: 0,
          intro: 'Come to the demonstration table. I have a painted metro map with three stations and two lines. We are going to plan your first morning on it.',
          steps: [
            {
              do: 'Find the way up',
              ask: 'Which sign leads up to the street?',
              replies: ['ВЫХОД В ГОРОД', 'ПЕРЕХОД', 'КАССА'],
              right: 0,
              why: 'Выход в город is the way up to the street. Переход joins two lines.',
            },
            {
              do: 'Plan the change',
              ask: 'You are on one line and need another. What do you look for?',
              replies: ['ВХОД', 'ПЕРЕХОД', 'ВЫХОД В ГОРОД'],
              right: 1,
              why: 'A transfer between lines is a переход.',
            },
            {
              do: 'Say where you are',
              ask: 'Which sentence says you are at Лесная station?',
              replies: ['Я на станцию «Лесная».', 'Я до станции «Лесная».', 'Я на станции «Лесная».'],
              right: 2,
              why: 'Standing there is Где, so на станции, the prepositional. На станцию would be going there.',
            },
            {
              do: 'Say where you are heading',
              ask: 'You are riding to Центральная. Which is right?',
              replies: ['Я еду на станции «Центральная».', 'Я еду на станцию «Центральная».'],
              right: 1,
              why: 'Куда takes the accusative, станцию. Еду is right because the metro is a vehicle.',
            },
            {
              do: 'Choose the message',
              ask: 'Which message to your team lead is correct?',
              replies: ['Я на станции «Лесная». Еду до станции «Парковая».', 'Я на станцию «Лесная». Еду до станции «Парковая».', 'Я на станции «Лесная». Иду на метро до «Парковая».'],
              right: 0,
              why: 'На станции for where you are, еду for a vehicle, до станции for as far as. The third uses иду with a vehicle.',
            },
          ],
          record: 'Write your own message to a colleague: where you are now and where you are heading by metro.',
          after: 'Good. Short, correct and calm is exactly what a real message looks like.',
        },
      },
      {
        say: 'The result of the case is a message. Keep it short. Greet the person, say where you are, say where you are going, and stop. Here is one.',
        board: {
          title: 'A message to Irina',
          lines: [
            'Здравствуйте, Ирина Сергеевна!',
            'Я на станции «Курская».',
            'Еду до станции «Парк культуры».',
            'Это недалеко. Спасибо!',
          ],
        },
      },
      { translate: { ask: 'Write in Russian: Where is the exit to the street?', accept: ['Где выход в город?', 'Где выход в город', 'gde vykhod v gorod'], hint: 'Где выход + в город.' } },
      { translate: { ask: 'Write in Russian: I am at Kurskaya station.', accept: ['Я на станции «Курская»', 'Я на станции Курская', 'ya na stantsii kurskaya', 'na stantsii kurskaya'], hint: 'Я + на + станции (prepositional) + the name.' } },
      {
        listen: {
          text: 'Осторожно, двери закрываются. Следующая станция — Охотный Ряд.',
          ask: 'What does the voice announce?',
          replies: ['The doors are closing; the next station is Okhotny Ryad', 'The train is stopping; exit to the city', 'The doors are opening at Okhotny Ryad'],
          right: 0,
          why: 'Двери закрываются means the doors are closing, and следующая станция is the next station.',
        },
      },
      { note: { prompt: 'Write the message you would send your team lead on your first morning: where you are and where you are heading, three short sentences.', example: 'Здравствуйте! Я на станции «Курская». Еду до станции «Парк культуры».' } },
      { pause: 'Вопросы? Any questions about the metro, the signs or the message? Ask me: hold V to talk, or type it.' },
      { say: 'You now have a real tool: a station name and three small words. Next: a train ticket for a longer trip, booked for someone else.' },
    ],
    recap: [
      'The name stays in quotes and станция takes the case: на станции (where), на станцию (where to), до станции (as far as).',
      'ПЕРЕХОД joins lines, ВЫХОД В ГОРОД goes up to the street, and «Осторожно, двери закрываются» means step back.',
      'Count arrivals, not the station you start from, to know how many stops you ride.',
      'A good message is short: a greeting, where you are, where you are heading, thanks. Check your government’s travel advice before a real trip.',
    ],
    words: [
      { term: 'схема', means: 'diagram, map (of lines)', say: 'SKHYEH-mah' },
      { term: 'линия', means: 'line', say: 'LEE-nee-yah' },
      { term: 'станция', means: 'station', say: 'STAHN-tsee-yah' },
      { term: 'переход', means: 'transfer passage', say: 'pyeh-ryeh-KHOHT' },
      { term: 'выход в город', means: 'exit to the street', say: 'VY-khaht v GOH-raht' },
      { term: 'осторожно', means: 'careful', say: 'ah-stah-ROZH-nah' },
      { term: 'двери', means: 'doors', say: 'DVYEH-ree' },
      { term: 'закрываются', means: 'are closing', say: 'zah-kry-VAH-yoo-tsah' },
      { term: 'следующая', means: 'next (feminine)', say: 'SLYEH-doo-yoo-shchah-yah' },
      { term: 'карта', means: 'card, map', say: 'KAHR-tah' },
    ],
    homework: {
      deed: 'Plan a metro trip in Russian from a real map and write the message',
      how: '1. Open the Moscow Metro’s site or the Russian Wikipedia article on the metro and look at the map. Buy nothing. 2. Choose two stations on the same line and write: Я на станции «A». Я еду до станции «B». 3. Find one transfer station and write one sentence about it with переход. 4. Count the stops with the rule: arrivals only. 5. Write a three-sentence message to an imaginary team lead and read it aloud.',
      link: 'https://www.mosmetro.ru',
    },
  },

  // ───────────────────────────── Lesson 10
  {
    id: 'russ104-10',
    title: 'Booking a train ticket: the search form and your e-ticket',
    minutes: 14,
    goals: [
      'Fill in a train search in Russian: Откуда, Куда, Дата',
      'Read an e-ticket: поезд, вагон, место, отправление, прибытие',
      'Report a booking to a manager in a short, correct message',
    ],
    steps: [
      {
        say: 'Привет! Case two. Irina asks you to book a seat to St. Petersburg for a conference. You will use the railway’s own page, which is in Russian.',
        board: {
          title: 'RUSS 104 · Lesson 10: A train ticket',
          lines: [
            'Case: book a seat for a conference trip',
            'Tool: the railway’s site or app',
            'Document: an electronic ticket in your name',
            'Result: a short report to Irina',
          ],
        },
      },
      { say: 'Every field on the form is a word you can read. Practice here first. In the homework you will only look at the real page, and buy nothing.' },
      {
        say: 'A search form asks three things: from where, to where, and when. The exact labels change from time to time, but they are words like these.',
        board: {
          title: 'The search form',
          lines: [
            'Откуда: Москва',
            'Куда: Санкт-Петербург',
            'Туда: the date you go · Обратно: the date back',
            'Найти билеты = Find tickets',
          ],
        },
      },
      { phrase: { text: 'Откуда? Москва. Куда? Санкт-Петербург.', say: 'aht-KOO-dah mahsk-VAH. koo-DAH sahnkt-pee-teer-BOORK', means: 'From where? Moscow. To where? St. Petersburg.' } },
      {
        say: 'The results show a row for each train. This one is made up for practice. Сапсан is a fast train on this route, but the times and price are invented.',
        board: {
          title: 'One result (an example)',
          lines: [
            'Поезд: «Сапсан»',
            'Отправление: 08:30 из Москвы',
            'Прибытие: 12:10 в Санкт-Петербург',
            'Цена: 3200 рублей',
          ],
        },
      },
      { say: 'Утра means in the morning, дня in the afternoon, вечера in the evening. So в восемь утра is at eight a.m., and в восемь вечера is at eight p.m.' },
      { phrase: { text: 'Отправление из Москвы в восемь утра.', say: 'aht-prahv-LYEH-nee-yeh eez mahsk-VY v VOH-seem OO-trah', means: 'Departure from Moscow at eight in the morning.' } },
      { phrase: { text: 'Прибытие в Санкт-Петербург в двенадцать.', say: 'pree-BY-tee-yeh f sahnkt-pee-teer-BOORK v dvyeh-NAHD-tsaht’', means: 'Arrival in St. Petersburg at twelve.' } },
      {
        say: 'After you pay, the ticket carries the traveler’s name and a document number. A conductor or a gate checks them against the passport.',
        board: {
          title: 'The electronic ticket',
          lines: [
            'Пассажир (ФИО): name as in the passport',
            'Паспорт: its number',
            'Вагон 5 · Место 12',
            'Электронный билет = e-ticket',
          ],
        },
      },
      { phrase: { text: 'Вагон пять, место двенадцать.', say: 'vah-GOHN pyaht’, MYEH-stah dvyeh-NAHD-tsaht’', means: 'Car five, seat twelve.' } },
      { phrase: { text: 'Паспорт, пожалуйста.', say: 'PAHS-pahrt pah-ZHAHL-stah', means: 'Passport, please. (the conductor’s words)' } },
      { say: 'The standard for a ticket is exactness. The name must match the passport letter for letter. A mismatch can get you refused at boarding.' },
      { say: 'Read the fine print before you pay: the refund rules and the change rules. Every fare has them, and the page shows them in plain words.' },
      { say: 'The ethics are simple too. Book only with the traveler’s own details and consent, and never post a ticket online. It holds a name and a number.' },
      { say: 'One more habit: save the ticket twice, once in the app and once as a screenshot or a printout. A dead phone battery is the oldest problem in travel.' },
      {
        check: {
          ask: 'Which word on a ticket tells you which carriage to board?',
          replies: ['Место', 'Вагон', 'Прибытие'],
          right: 1,
          why: 'Вагон is the carriage. Место is the seat inside it, and прибытие is the arrival time.',
        },
      },
      {
        solve: {
          title: 'How long is the trip?',
          prompt: 'Departure 08:30, arrival 12:10 on the same day. How many minutes does the trip take?',
          answer: 220,
          unit: 'minutes',
          hints: [
            'From 08:30 to 12:30 is four hours. How far is 12:10 from that?',
            'Four hours is 240 minutes, and 12:10 is 20 minutes earlier than 12:30.',
            '240 − 20 = 220 minutes, which is 3 hours 40.',
          ],
          solution: '08:30 to 11:30 is 180 minutes. 11:30 to 12:10 is 40 more. 180 + 40 = 220 minutes, or три часа сорок минут.',
          after: 'Two hundred twenty minutes. The total tells you what to tell the manager.',
        },
      },
      {
        check: {
          ask: 'Which word is the time the train reaches the city?',
          replies: ['Прибытие', 'Отправление', 'Вагон'],
          right: 0,
          why: 'Прибытие is arrival. Отправление is departure.',
        },
      },
      {
        solve: {
          title: 'The cost for two',
          prompt: 'In the example the ticket costs 3200 rubles. You book two tickets, one for you and one for a colleague, both one way. What is the total?',
          answer: 6400,
          unit: 'rubles',
          hints: [
            'Multiply the price by two.',
            '3200 × 2: double 3000 first, then 200.',
            '6000 + 400 = 6400.',
          ],
          solution: '3200 × 2 = 6400 rubles. That would be шесть тысяч четыреста рублей, a good number to put in your message.',
          after: 'Шесть тысяч четыреста. The total belongs in the message too.',
        },
      },
      {
        check: {
          ask: 'Why must the name on the ticket match the passport?',
          replies: ['It is checked against your ID when you travel', 'It makes the ticket cheaper', 'It makes the train faster'],
          right: 0,
          why: 'Conductors and gates compare the ticket with the passport, so the two must agree exactly.',
        },
      },
      { speak: { text: 'Один билет до Санкт-Петербурга, пожалуйста.', say: 'ah-DEEN bee-LYET dah sahnkt-pee-teer-BOOR-gah pah-ZHAHL-stah', means: 'One ticket to St. Petersburg, please.' } },
      { speak: { text: 'Когда отправление?', say: 'kahg-DAH aht-prahv-LYEH-nee-yeh', means: 'When is the departure?' } },
      { speak: { text: 'Билет электронный.', say: 'bee-LYET eh-lyek-TROHN-nyy', means: 'The ticket is electronic.' } },
      {
        lab: {
          title: 'The ticket in blocks',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has spelled out a ticket, one word per row. Help her read it and fill the gaps.',
          steps: [
            {
              do: 'Read the first block word',
              ask: 'Which word means “carriage”?',
              replies: ['ВАГОН', 'МЕСТО', 'ПОЕЗД'],
              right: 0,
              why: 'Вагон is the carriage of a train.',
            },
            {
              do: 'Read the second block word',
              ask: 'Which word means “seat”?',
              replies: ['ДАТА', 'МЕСТО', 'ВАГОН'],
              right: 1,
              why: 'Место is the seat, and also “place.”',
            },
            {
              do: 'Read the times',
              ask: 'The row says ОТПРАВЛЕНИЕ 08:30. What happens at 08:30?',
              replies: ['The train arrives', 'The ticket office opens', 'The train leaves'],
              right: 2,
              why: 'Отправление is departure: the train leaves at 08:30.',
            },
            {
              do: 'Open the message',
              ask: 'Which first line begins a polite message to a manager?',
              replies: ['Здравствуйте, Ирина Сергеевна!', 'Привет, Ира!', 'Паспорт, пожалуйста.'],
              right: 0,
              why: 'Здравствуйте plus a name and patronymic is the polite way to greet a manager.',
            },
            {
              do: 'Check the name field',
              ask: 'Your passport says Ann Lee. What goes in the ticket’s name field?',
              replies: ['Annie L.', 'Ann Lee, exactly as in the passport', 'Any name you like'],
              right: 1,
              why: 'The ticket must match the passport exactly, in the same spelling.',
            },
          ],
          record: 'Write a ticket for yourself on paper with the words вагон, место, отправление and прибытие and made-up numbers.',
          after: 'Now the ticket is just words. Here is the report to Irina.',
        },
      },
      {
        say: 'The result of the case is a report in a few lines. Greet her, give the train, car and seat, give the departure, and say the ticket is electronic.',
        board: {
          title: 'A report to Irina',
          lines: [
            'Здравствуйте, Ирина Сергеевна!',
            'Билет в Санкт-Петербург: вагон 5, место 12.',
            'Отправление из Москвы в 08:30.',
            'Билет электронный. Спасибо!',
          ],
        },
      },
      { translate: { ask: 'Write in Russian: Car five, seat twelve.', accept: ['Вагон пять, место двенадцать', 'Вагон 5, место 12', 'vagon pyat mesto dvenadtsat'], hint: 'Вагон + the number, место + the number.' } },
      { translate: { ask: 'Write in Russian: One ticket to St. Petersburg, round trip.', accept: ['Один билет до Санкт-Петербурга, туда и обратно', 'Один билет в Санкт-Петербург, туда и обратно', 'odin bilet do sankt-peterburga tuda i obratno'], hint: 'Один билет до + the genitive, then туда и обратно.' } },
      {
        listen: {
          text: 'Вагон три, место восемь.',
          ask: 'Where do you sit?',
          replies: ['Car 8, seat 3', 'Car 3, seat 8', 'Car 38'],
          right: 1,
          why: 'Вагон три is car three, and место восемь is seat eight. The carriage comes first.',
        },
      },
      { note: { prompt: 'Write your own report to a manager: the train, the car and seat, the departure and a closing thanks, in four short lines.', example: 'Здравствуйте! Вагон 4, место 20. Отправление в девять утра. Билет электронный.' } },
      { pause: 'Вопросы? Any questions about the form, the ticket or the report? Ask me: hold V to talk, or type it.' },
      { say: 'Booking is about details. You read the ticket, you checked the name and you reported clearly. Next: addresses.' },
    ],
    recap: [
      'A train search asks Откуда (from), Куда (to) and the date. Results show Отправление, Прибытие and Цена.',
      'An e-ticket lists the passenger, the passport number, the Вагон and the Место. The name must match the passport exactly.',
      'Утра, дня and вечера say morning, afternoon and evening: в восемь утра.',
      'A good report: greeting, train, car and seat, departure, thanks. Book only with the traveler’s own details and consent.',
    ],
    words: [
      { term: 'откуда', means: 'from where', say: 'aht-KOO-dah' },
      { term: 'вагон', means: 'carriage, car', say: 'vah-GOHN' },
      { term: 'место', means: 'seat, place', say: 'MYEH-stah' },
      { term: 'отправление', means: 'departure', say: 'aht-prahv-LYEH-nee-yeh' },
      { term: 'прибытие', means: 'arrival', say: 'pree-BY-tee-yeh' },
      { term: 'паспорт', means: 'passport', say: 'PAHS-pahrt' },
      { term: 'цена', means: 'price', say: 'tseh-NAH' },
      { term: 'электронный билет', means: 'e-ticket', say: 'eh-lyek-TROHN-nyy bee-LYET' },
      { term: 'утра', means: 'in the morning', say: 'OO-trah' },
      { term: 'вечера', means: 'in the evening', say: 'VYEH-chee-rah' },
    ],
    homework: {
      deed: 'Look at a real train search in Russian and write the report',
      how: '1. Open the Russian Railways page and read the search form without buying anything (if it will not load from where you are, search for a picture of a Russian train search page). 2. Search a trip such as Москва to Санкт-Петербург for any future date and copy two result rows in Russian, with times and price. 3. Write the number of minutes for one trip with the subtraction. 4. Write a four-line report to a manager using the pattern on the board. 5. Read it aloud and keep the page.',
      link: 'https://www.rzd.ru',
    },
  },

  // ───────────────────────────── Lesson 11
  {
    id: 'russ104-11',
    title: 'Addresses: writing, reading and saying one aloud',
    minutes: 13,
    goals: [
      'Read and write a Russian address line with г., ул., д. and кв.',
      'Say an address aloud with the entrance, floor and flat',
      'Understand street names like улица Ленина and площадь Революции',
    ],
    steps: [
      {
        say: 'Привет! Case three. Irina asks you to send a document by courier, and the courier calls. Then you read a label on a parcel. Addresses are the work.',
        board: {
          title: 'RUSS 104 · Lesson 11: Addresses',
          lines: [
            'Case: a courier asks for the address',
            'Tool: a map site, such as 2ГИС or Яндекс Карты',
            'Document: an address line on a label',
            'Result: the address, said clearly aloud',
          ],
        },
      },
      { say: 'The courier calls and says «Какой адрес?» That means what is the address. You need the pieces ready, in the order a courier wants them.' },
      {
        say: 'A written address runs from the biggest to the smallest, city, street, house and flat, the reverse of an American label. Learn the short forms.',
        board: {
          title: 'An address line',
          lines: [
            'г. Москва, ул. Тверская, д. 7, кв. 12',
            'г. = город (city) · ул. = улица (street)',
            'д. = дом (house, building number)',
            'кв. = квартира (flat, apartment)',
          ],
        },
      },
      { say: 'Other street words you will see: пр-т is проспект, an avenue; пер. is переулок, a lane; пл. is площадь, a square; наб. is набережная, an embankment.' },
      {
        say: 'Many streets are named for a person or an idea, and then the name is in the genitive, the case of “of.” You know it from до and from RUSS 103.',
        board: {
          title: 'Street names',
          lines: [
            'улица Ленина = Lenin Street (the street of Lenin)',
            'площадь Революции = Revolution Square',
            'улица Горького = Gorky Street',
            'But Тверская улица: an adjective, not genitive',
          ],
        },
      },
      { phrase: { text: 'Мой адрес: улица Тверская, дом семь.', say: 'moy AHD-rees: OO-lee-tsah tvyer-SKAH-yah, dohm syem’', means: 'My address: Tverskaya Street, house seven.' } },
      { phrase: { text: 'Квартира двенадцать, третий этаж.', say: 'kvahr-TEE-rah dvyeh-NAHD-tsaht’, TRYEH-tee eh-TAHSH', means: 'Flat twelve, third floor.' } },
      { phrase: { text: 'Подъезд два.', say: 'pahd-YEZD dvah', means: 'Entrance two.' } },
      { phrase: { text: 'Это улица Ленина?', say: 'EH-tah OO-lee-tsah LYEH-nee-nah', means: 'Is this Lenin Street?' } },
      { say: 'A big building has several entrances, подъезды, each with its own stairs. Say the house, entrance, floor and flat, and the courier finds you.' },
      {
        say: 'The first floor is первый этаж, the street level. The next two are второй and третий. Learn them as pairs with этаж. Flats run on.',
        board: {
          title: 'Entrance, floor, flat',
          lines: [
            'первый этаж · второй этаж · третий этаж',
            'подъезд один · подъезд два',
            'Flat numbers run on through the whole building',
            'Домофон = door intercom (you may need a code)',
          ],
        },
      },
      { say: 'Numbers get misheard on a phone. Say them slowly: дом семь, квартира двенадцать, and say each twice if the courier asks.' },
      { say: 'To check a destination, type the address into a map site such as 2ГИС or Яндекс Карты and see that the pin is on the right street.' },
      { say: 'Ethics: an address is private. Share yours only with services you trust, and never post someone else’s. Practice with a public place, like a library.' },
      { say: 'Say the whole thing once more in the order a courier wants it: дом, подъезд, этаж, квартира. House, entrance, floor, flat. It becomes automatic.' },
      {
        check: {
          ask: 'What does д. 7 mean on a label?',
          replies: ['Street 7', 'House 7', 'Flat 7'],
          right: 1,
          why: 'Д. is дом, the house or building number. Ул. is the street and кв. is the flat.',
        },
      },
      {
        solve: {
          title: 'Which floor is the flat on?',
          prompt: 'Each floor of a building has 4 flats, numbered in order from the first floor up, so flats 1 to 4 are on floor 1. On which floor is flat 22?',
          answer: 6,
          unit: 'floor',
          hints: [
            'Floor 1 holds flats 1–4. Floor 2 holds flats 5–8. Keep going.',
            'Floor 5 holds flats 17–20. What does floor 6 hold?',
            'Floor 6 holds flats 21–24, so flat 22 is on floor 6.',
          ],
          solution: '22 ÷ 4 = 5.5, so round up: floor 6. Flats 21–24 are on floor 6, шестой этаж.',
          after: 'Шестой этаж. This sum saves a lot of knocking on wrong doors.',
        },
      },
      {
        check: {
          ask: 'Which part of an address line comes first on a typical label?',
          replies: ['кв. 12', 'д. 7', 'г. Москва'],
          right: 2,
          why: 'The line runs from the biggest to the smallest: city first, flat last.',
        },
      },
      {
        check: {
          ask: 'What is площадь Революции?',
          replies: ['Revolution Square', 'Revolution Street', 'Red Square'],
          right: 0,
          why: 'Площадь is a square, and Революции is the genitive: “of the Revolution.”',
        },
      },
      { speak: { text: 'Какой адрес?', say: 'kah-KOY AHD-rees', means: 'What is the address?' } },
      { speak: { text: 'Мой адрес: улица Тверская, дом семь.', say: 'moy AHD-rees: OO-lee-tsah tvyer-SKAH-yah, dohm syem’', means: 'My address: Tverskaya Street, house seven.' } },
      { speak: { text: 'Третий этаж, квартира двенадцать.', say: 'TRYEH-tee eh-TAHSH, kvahr-TEE-rah dvyeh-NAHD-tsaht’', means: 'Third floor, flat twelve.' } },
      {
        lab: {
          title: 'The address blocks',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has made cards for the short forms of an address. Help her match them and put a line in order.',
          steps: [
            {
              do: 'Match ул.',
              ask: 'Which word is ул. short for?',
              replies: ['площадь', 'улица', 'проспект'],
              right: 1,
              why: 'Ул. is улица, a street. Пл. is площадь and пр-т is проспект.',
            },
            {
              do: 'Match д.',
              ask: 'Which word is д. short for?',
              replies: ['дом', 'двор', 'дверь'],
              right: 0,
              why: 'Д. is дом, the house. Двор is a yard and дверь is a door.',
            },
            {
              do: 'Match кв.',
              ask: 'Which word is кв. short for?',
              replies: ['квартал', 'квартира', 'касса'],
              right: 1,
              why: 'Кв. is квартира, the flat. Квартал is a block of a city.',
            },
            {
              do: 'Order the line',
              ask: 'Which line is in the usual order?',
              replies: ['д. 7, ул. Тверская, г. Москва, кв. 12', 'г. Москва, ул. Тверская, д. 7, кв. 12', 'кв. 12, г. Москва, д. 7, ул. Тверская'],
              right: 1,
              why: 'City, street, house, flat: biggest to smallest.',
            },
            {
              do: 'Help the courier',
              ask: 'What does a courier need to find you?',
              replies: ['Only the street', 'Only the flat number', 'House, entrance, floor and flat'],
              right: 2,
              why: 'A big building has many entrances and floors, so each piece narrows the search.',
            },
          ],
          record: 'Write the address of a public place near you in Russian order, with the short forms.',
          after: 'Well matched. Now the courier’s question has an answer you can say.',
        },
      },
      { translate: { ask: 'Write in Russian: Flat twelve, third floor.', accept: ['Квартира двенадцать, третий этаж', 'Квартира 12, третий этаж', 'Третий этаж, квартира двенадцать', 'kvartira dvenadtsat tretiy etazh'], hint: 'Квартира + the number, третий этаж.' } },
      { translate: { ask: 'Write in Russian: My address is Tverskaya Street, house seven.', accept: ['Мой адрес: улица Тверская, дом семь', 'Мой адрес улица Тверская, дом 7', 'Мой адрес: Тверская улица, дом семь', 'moy adres ulitsa tverskaya dom sem'], hint: 'Мой адрес + улица Тверская + дом + the number.' } },
      {
        listen: {
          text: 'Улица Ленина, дом пять.',
          ask: 'What address is it?',
          replies: ['Lenin Street, house 5', 'Lenin Street, flat 5', 'Lenin Avenue, house 15'],
          right: 0,
          why: 'Улица Ленина is Lenin Street and дом пять is house five.',
        },
      },
      { note: { prompt: 'Write the address of a public place you know, such as a library, in the Russian order with г., ул., д.', example: 'г. Сиэтл, ул. Четвёртая, д. 1000' } },
      { pause: 'Вопросы? Any questions about the short forms, the order or saying an address? Ask me: hold V to talk, or type it.' },
      { say: 'An address said clearly is a service to someone. Next lesson, a hotel desk and a taxi, where you will use every piece of this.' },
    ],
    recap: [
      'A written address runs from the biggest to the smallest: г. Москва, ул. Тверская, д. 7, кв. 12.',
      'Short forms: ул. улица, д. дом, кв. квартира, пр-т проспект, пл. площадь. Streets named for people use the genitive: улица Ленина.',
      'A courier needs the house, the entrance (подъезд), the floor (этаж) and the flat. Say numbers slowly.',
      'Addresses are private: share yours only with trusted services and practice with public places.',
    ],
    words: [
      { term: 'адрес', means: 'address', say: 'AHD-rees' },
      { term: 'город', means: 'city, town', say: 'GOH-raht' },
      { term: 'проспект', means: 'avenue', say: 'prah-SPYEKT' },
      { term: 'переулок', means: 'lane', say: 'pyeh-ryeh-OO-lahk' },
      { term: 'дом', means: 'house, building', say: 'dohm' },
      { term: 'квартира', means: 'flat, apartment', say: 'kvahr-TEE-rah' },
      { term: 'этаж', means: 'floor, storey', say: 'eh-TAHSH' },
      { term: 'подъезд', means: 'entrance (of a building)', say: 'pahd-YEZD' },
      { term: 'курьер', means: 'courier', say: 'koo-RYER' },
      { term: 'домофон', means: 'door intercom', say: 'dah-mah-FOHN' },
    ],
    homework: {
      deed: 'Write a public address in Russian order and say it aloud',
      how: '1. Choose a public building near you, such as a library, and find its address on its website. 2. Write it in the Russian order with the short forms and the street name in Cyrillic letters: г. …, ул. …, д. … . 3. Write how you would say it in words, with дом and the number. 4. Find the building on a map site and check the street. 5. Say the address aloud twice, slowly, and keep the page. Do not use your home address.',
      link: 'https://www.openstreetmap.org',
    },
  },

  // ───────────────────────────── Lesson 12
  {
    id: 'russ104-12',
    title: 'Hotel check-in and a taxi: help a colleague arrive',
    minutes: 14,
    goals: [
      'Check in with У меня бронь на … and read a booking: Заезд, Выезд, номер, завтрак',
      'Tell a driver where to go and ask the fare: Мне на вокзал, до вокзала',
      'Write a short handoff note about the stay for a colleague',
    ],
    steps: [
      {
        say: 'Привет! Case four. A colleague arrives tomorrow, and Irina asks you to get her to her hotel. The documents are the booking and the passport.',
        board: {
          title: 'RUSS 104 · Lesson 12: Hotel and taxi',
          lines: [
            'Case: a colleague arrives and needs a room',
            'Document: the booking confirmation, and the passport',
            'Tools: the hotel desk, a taxi app',
            'Result: a handoff note for the colleague',
          ],
        },
      },
      { say: 'A booking confirmation is short, and every field is a word. Here is one. It is made up, but it looks like the ones that real hotels send.' },
      {
        say: 'Заезд and выезд are check-in and check-out. The times shown are common ones, but every hotel sets its own. Read yours.',
        board: {
          title: 'A booking (an example)',
          lines: [
            'Гостиница «Центральная»',
            'Заезд: 14:00 · Выезд: 12:00',
            'Номер 312 · две ночи',
            'Завтрак включён · 4500 рублей за ночь',
          ],
        },
      },
      { phrase: { text: 'У меня бронь на две ночи.', say: 'oo myeh-NYAH brohn’ nah dvyeh NOH-chee', means: 'I have a reservation for two nights.' } },
      { phrase: { text: 'Вот мой паспорт.', say: 'voht moy PAHS-pahrt', means: 'Here is my passport.' } },
      { phrase: { text: 'Во сколько завтрак?', say: 'vah SKOHL-kah ZAHF-trahk', means: 'What time is breakfast?' } },
      { say: 'У меня бронь is the usual way to say I have a reservation. На две ночи says how long, with на and the accusative, and ночи is the form after две.' },
      {
        say: 'Here are the words of the desk. The receptionist asks «У вас бронь?» and then, almost always, for your passport.',
        board: {
          title: 'At the desk',
          lines: [
            'заезд = check-in · выезд = check-out',
            'номер = room (and also number)',
            'завтрак = breakfast · за ночь = per night',
            'У вас бронь? — Да. Паспорт, пожалуйста.',
          ],
        },
      },
      { say: 'Prices over a thousand use тысяча. One thousand is тысяча, two to four are тысячи, five and more are тысяч. So 4500 is четыре тысячи пятьсот рублей.' },
      { phrase: { text: 'Сколько стоит номер за ночь?', say: 'SKOHL-kah STOH-eet NOH-myer zah NOHCH’', means: 'How much is a room per night?' } },
      {
        say: 'Now the taxi. To tell a driver where to go, people say Мне, which means to me, then в or на and the place in the accusative. It is a fixed pattern.',
        board: {
          title: 'Telling a driver',
          lines: [
            'Мне на вокзал, пожалуйста.',
            'Мне в гостиницу. Мне в аэропорт.',
            'Сколько стоит до вокзала?',
            'До + genitive: вокзал → до вокзала',
          ],
        },
      },
      { say: 'If a word is lost, spell it or write it. Show the address on your phone. A driver or a receptionist is happy to read what you cannot say yet.' },
      { say: 'Safety: order a taxi from an official app or let the hotel call one, and before you get in check that the car and driver match the app.' },
      { say: 'Ethics: confirm the guest’s name as in her passport, keep every receipt, and never accept a ride from a stranger offering it at the airport door.' },
      {
        check: {
          ask: 'What is заезд on a booking?',
          replies: ['Check-out', 'Check-in', 'Breakfast'],
          right: 1,
          why: 'Заезд is check-in, the day and time you arrive. Выезд is check-out.',
        },
      },
      {
        solve: {
          title: 'The cost of the stay',
          prompt: 'The room costs 4500 rubles a night, breakfast included. Your colleague stays three nights. What is the total in rubles?',
          answer: 13500,
          unit: 'rubles',
          hints: [
            'Multiply the price by the number of nights.',
            '4500 × 3: do 4000 × 3 first, then 500 × 3.',
            '12000 + 1500 = 13500.',
          ],
          solution: '4500 × 3 = 13500 rubles, тринадцать тысяч пятьсот рублей. The note to the colleague can give this total.',
          after: 'Тринадцать тысяч пятьсот. Say the total in the note, so there are no surprises.',
        },
      },
      {
        check: {
          ask: 'You tell a taxi driver you need the station. Which is right?',
          replies: ['Я иду в вокзал.', 'Мне на вокзал, пожалуйста.', 'Мне на вокзале, пожалуйста.'],
          right: 1,
          why: 'Мне plus на plus the accusative is the pattern: Мне на вокзал. На вокзале would say where something is.',
        },
      },
      {
        solve: {
          title: 'Early arrival',
          prompt: 'Your colleague’s train arrives at 10:00, but check-in is at 14:00. How many hours early does she arrive?',
          answer: 4,
          unit: 'hours',
          hints: [
            'Subtract the arrival from the check-in time.',
            '14:00 − 10:00.',
            'Four hours. A good note says where she can leave her bag.',
          ],
          solution: '14:00 − 10:00 = 4 hours. A good handoff note would tell the colleague to ask the desk to keep her bag until check-in.',
          after: 'Four hours. Thinking ahead is the whole job.',
        },
      },
      {
        check: {
          ask: 'How do you say 5000 rubles?',
          replies: ['пять тысяч рублей', 'пять тысячи рублей', 'пять тысяча рубля'],
          right: 0,
          why: 'From five on, the genitive plural is used for both words: пять тысяч рублей.',
        },
      },
      { speak: { text: 'У меня бронь на две ночи.', say: 'oo myeh-NYAH brohn’ nah dvyeh NOH-chee', means: 'I have a reservation for two nights.' } },
      { speak: { text: 'Во сколько завтрак?', say: 'vah SKOHL-kah ZAHF-trahk', means: 'What time is breakfast?' } },
      { speak: { text: 'Мне на вокзал, пожалуйста.', say: 'mnyeh nah vahk-ZAHL pah-ZHAHL-stah', means: 'To the station, please.' } },
      {
        lab: {
          title: 'The front desk',
          at: 2,
          intro: 'Come to the kiosk. Aunt Zina has put on a hotel cap, and her window is today’s front desk. I am the guest. Tell me what to do at each step.',
          steps: [
            { do: 'Hear the greeting', see: 'Zina smiles and says: «Здравствуйте! У вас бронь?» She is asking whether you have a reservation.' },
            {
              do: 'Answer her',
              ask: 'Which answer fits?',
              replies: ['У вас бронь на две ночи.', 'У меня бронь на две ночи.', 'Я бронь иду.'],
              right: 1,
              why: 'У меня бронь means I have a reservation. У вас would mean you have one, which is what she asked.',
            },
            {
              do: 'Show your passport',
              ask: 'What does she say next?',
              replies: ['Следующая станция.', 'Паспорт, пожалуйста.', 'Сколько стоит?'],
              right: 1,
              why: 'A hotel will ask for the passport at check-in. That is normal.',
            },
            {
              do: 'Ask about breakfast',
              ask: 'Which question asks the time of breakfast?',
              replies: ['Где завтрак?', 'Сколько стоит завтрак?', 'Во сколько завтрак?'],
              right: 2,
              why: 'Во сколько means at what time. Где asks where, and сколько стоит asks the price.',
            },
            {
              do: 'Read the price',
              ask: '«Номер стоит три тысячи рублей.» How much?',
              replies: ['300 rubles', '3000 rubles', '13 rubles'],
              right: 1,
              why: 'Три тысячи is three thousand. Тысячи follows two, three and four.',
            },
          ],
          record: 'Write the three lines you would say at a front desk: the reservation, the passport, a question about breakfast.',
          after: 'Zina stamps the key card. Now the handoff note for the colleague.',
        },
      },
      {
        say: 'The result is a short handoff note, the kind a colleague can read on her phone in the taxi: the hotel, the room, the stay and the first plan.',
        board: {
          title: 'A handoff note',
          lines: [
            'Гостиница «Центральная», улица Тверская, дом 7.',
            'Номер 312. Две ночи.',
            'Завтрак в восемь утра.',
            'Такси до вокзала: четыреста рублей.',
          ],
        },
      },
      { translate: { ask: 'Write in Russian: I have a reservation for two nights.', accept: ['У меня бронь на две ночи', 'u menya bron na dve nochi', 'u menya bron’ na dve nochi'], hint: 'У меня бронь + на две ночи.' } },
      { translate: { ask: 'Write in Russian, to a driver: To the station, please.', accept: ['Мне на вокзал, пожалуйста', 'Мне на вокзал', 'mne na vokzal', 'mne na vokzal pozhaluysta'], hint: 'Мне + на + вокзал.' } },
      {
        listen: {
          text: 'Номер стоит четыре тысячи рублей.',
          ask: 'How much is the room?',
          replies: ['4000 rubles', '400 rubles', '4 rubles'],
          right: 0,
          why: 'Четыре тысячи is four thousand. Four hundred would be четыреста.',
        },
      },
      { note: { prompt: 'Write your own handoff note for a guest: hotel and address, the room, how many nights, breakfast, and the first plan.', example: 'Гостиница «Центральная», дом 7. Номер 312. Две ночи. Завтрак в восемь утра.' } },
      { pause: 'Вопросы? Any questions about the booking, the desk or the taxi? Ask me: hold V to talk, or type it.' },
      { say: 'Unit three is done. You have done a metro trip, a ticket, an address and a stay, all in Russian. Now one project of your own.' },
    ],
    recap: [
      'У меня бронь на … says I have a reservation for …. Заезд is check-in, выезд check-out, за ночь per night.',
      'Тысяча, тысячи, тысяч follow the same pattern as рубль: 4500 is четыре тысячи пятьсот рублей.',
      'To a driver: Мне на вокзал, пожалуйста. Мне plus в or на plus the accusative. Ask the fare with до and the genitive.',
      'Check names against the passport, use an official taxi app, keep receipts, and end with a clear handoff note.',
    ],
    words: [
      { term: 'бронь', means: 'reservation', say: 'brohn’' },
      { term: 'заезд', means: 'check-in', say: 'ZAH-yezd' },
      { term: 'выезд', means: 'check-out', say: 'VY-yezd' },
      { term: 'номер', means: 'room, number', say: 'NOH-myer' },
      { term: 'ночь', means: 'night', say: 'nohch’' },
      { term: 'завтрак', means: 'breakfast', say: 'ZAHF-trahk' },
      { term: 'тысяча', means: 'thousand', say: 'TY-syah-chah' },
      { term: 'гостиница', means: 'hotel', say: 'gah-STEE-nee-tsah' },
      { term: 'аэропорт', means: 'airport', say: 'ah-eh-rah-POHRT' },
      { term: 'мне на …', means: 'I need to go to … (to a driver)', say: 'mnyeh nah' },
    ],
    homework: {
      deed: 'Read a hotel page in Russian and write a handoff note',
      how: '1. Search the web for a hotel in a Russian-speaking city and open its Russian page, or any booking page in Russian. Book nothing. 2. Copy the hotel name and the price per night, and write the price in words with тысяча. 3. Write the check-in and check-out times with Заезд and Выезд. 4. Write a handoff note of four short lines using the pattern on the board. 5. Say three of the lines aloud and keep the page.',
    },
  },
  // ───────────────────────────── Lesson 13
  {
    id: 'russ104-13',
    title: 'Plan it: a Russian-language guide to your own town',
    minutes: 13,
    goals: [
      'Choose a reader, a starting point and six public places for your guide',
      'Draft one place card in Russian from a pattern of four lines',
      'Make a table of facts and a plan for four sittings',
    ],
    steps: [
      {
        say: 'Привет! Unit four is one project in four lessons: a one-page Russian guide to your own town, for a Russian-speaking visitor. Today you plan it.',
        board: {
          title: 'RUSS 104 · Lesson 13: Plan it',
          lines: [
            'Project: «Добро пожаловать!», a guide to my town',
            'Reader: a Russian-speaking visitor',
            'Six public places, one card each',
            'Four sittings: plan, write, check, show',
          ],
        },
      },
      { say: 'Why this project? Russian speakers live in many towns, and a friend or partner may really use it. It uses где, куда, ехать, до and prices.' },
      { say: 'First choose a starting point where a visitor would arrive: a station, a bus terminal or an airport. Every card begins from there.' },
      { say: 'Then choose six public places: a library, a museum, a park, a bank. Public only. Your home, your school’s address and anyone’s home stay out.' },
      {
        say: 'Each place gets a card of four lines. Learn the pattern now, and you will only have to fill it in. Here is a card with its four lines.',
        board: {
          title: 'One card, four lines',
          lines: [
            'Центральная библиотека (the heading)',
            '1. Где: Библиотека на Мейн-стрит.',
            '2. Как ехать: Вы едете на автобусе номер пять.',
            '3. Как идти: Идите прямо до светофора.',
            '4. Цена: Вход бесплатный.',
          ],
        },
      },
      { phrase: { text: 'Добро пожаловать!', say: 'dah-BROH pah-ZHAH-lah-vaht’', means: 'Welcome!' } },
      { phrase: { text: 'Музей на площади.', say: 'moo-ZYEY nah PLOH-shchah-dee', means: 'The museum is on the square.' } },
      { phrase: { text: 'Вы едете на автобусе номер пять.', say: 'vy YEH-dyeh-tyeh nah ahf-TOH-boo-syeh NOH-myer pyaht’', means: 'You take bus number five.' } },
      { phrase: { text: 'Билет стоит три доллара.', say: 'bee-LYET STOH-eet tree DOHL-lah-rah', means: 'The ticket costs three dollars.' } },
      {
        say: 'Dollars count just like rubles. Один доллар, два доллара, пять долларов. And for free, say бесплатно, or вход бесплатный for a free entrance.',
        board: {
          title: 'Prices in dollars',
          lines: [
            '1 доллар · 2–4 доллара · 5+ долларов',
            'Билет стоит два доллара.',
            'бесплатно = free of charge',
            'Вход бесплатный. = Entrance is free.',
          ],
        },
      },
      { say: 'The cards are for a reader, so think of one person: a visitor, a friend from afar or a language partner. Write for that person, not a teacher.' },
      { say: 'Collect facts before you write any Russian. Use official websites or visit the place. Write the facts in English first, so nothing is lost.' },
      {
        say: 'A table keeps it clear. Use paper, or a spreadsheet such as Google Sheets or Excel. One row a place, one column for each of the four lines.',
        board: {
          title: 'The plan table',
          lines: [
            'Place · Street · Transport and bus number',
            'Walk from the stop · Price',
            '1  Library · Main St · bus 5 · light, left · free',
            '2  Museum · the square · bus 5 · 2 min · $3',
            'Six rows. Check each fact on an official page.',
          ],
        },
      },
      { say: 'Write English names in Russian letters by sounding them out: Main Street becomes Мейн-стрит. Such foreign names do not change, so it is on Мейн-стрит.' },
      { say: 'One rule for your limits: say only what you can say with what you know. A short correct card beats a long wrong one. Too hard? Shorten it.' },
      {
        check: {
          ask: 'Which is a good choice for one of your six places?',
          replies: ['Your home address', 'The central library', 'A friend’s house'],
          right: 1,
          why: 'Public places only. A library is open to everyone, and an address of a home is private.',
        },
      },
      {
        solve: {
          title: 'How many sentences?',
          prompt: 'Your guide has six cards, and each card has four lines, one sentence each. How many sentences do you have to write in all?',
          answer: 24,
          unit: 'sentences',
          hints: [
            'Six cards with four sentences each.',
            'Multiply six by four.',
            '6 × 4 = 24.',
          ],
          solution: '6 cards × 4 sentences = 24. That is a lot at once, but only four sentences a card, so you will write one card at a time.',
          after: 'Twenty-four. A big job looks small once you count it.',
        },
      },
      {
        check: {
          ask: 'A visitor takes bus five. Which sentence is correct?',
          replies: ['Вы идёте на автобусе номер пять.', 'Вы едете на автобусе номер пять.', 'Вы едете на автобус номер пять.'],
          right: 1,
          why: 'A vehicle means ехать, and the vehicle takes на plus the prepositional: на автобусе. The first uses the walking verb.',
        },
      },
      {
        check: {
          ask: 'Which is right: «Билет стоит пять ___»?',
          replies: ['доллар', 'доллара', 'долларов'],
          right: 2,
          why: 'From five on, the genitive plural is used: пять долларов. Доллара goes with two, three and four.',
        },
      },
      { speak: { text: 'Библиотека на Мейн-стрит.', say: 'beeb-lee-ah-TYEH-kah nah MEYN-street', means: 'The library is on Main Street.' } },
      { speak: { text: 'Идите прямо до светофора.', say: 'ee-DEE-tyeh PRYAH-mah dah svyeh-tah-FOH-rah', means: 'Go straight as far as the traffic light.' } },
      { speak: { text: 'Вы едете на метро.', say: 'vy YEH-dyeh-tyeh nah myeh-TROH', means: 'You take the metro.' } },
      {
        lab: {
          title: 'Sorting the lines into cards',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has a heap of loose lines from a guide. Help her put each on the right line of the card.',
          steps: [
            {
              do: 'Sort «Музей на площади.»',
              ask: 'Which line of the card is it?',
              replies: ['Где (where it is)', 'Как ехать (by what)', 'Цена (price)'],
              right: 0,
              why: 'It says where the museum stands. That is the first line, Где.',
            },
            {
              do: 'Sort «Вы едете на автобусе номер пять.»',
              ask: 'Which line of the card is it?',
              replies: ['Где (where it is)', 'Цена (price)', 'Как ехать (by what)'],
              right: 2,
              why: 'It says how to get there. That is Как ехать.',
            },
            {
              do: 'Sort «Билет стоит три доллара.»',
              ask: 'Which line of the card is it?',
              replies: ['Цена (price)', 'Как идти (directions)', 'Где (where it is)'],
              right: 0,
              why: 'It names a price, so it belongs on the line Цена.',
            },
            {
              do: 'Sort «Идите прямо до светофора.»',
              ask: 'Which line of the card is it?',
              replies: ['Где (where it is)', 'Цена (price)', 'Как идти (directions)'],
              right: 2,
              why: 'It tells you how to walk from the stop, so it goes on Как идти.',
            },
            {
              do: 'Choose the best six',
              ask: 'Which six places make the best guide for a visitor?',
              replies: ['Six shops you like', 'Six places a visitor needs: station, library, museum, bank, pharmacy, park', 'Your home and five friends’ homes'],
              right: 1,
              why: 'A guide serves the reader: places a visitor needs and that are public.',
            },
          ],
          record: 'Write your starting point and your list of six places, in English first.',
          after: 'Dasha pins the cards in order. With the pattern, the project is a matter of filling in.',
        },
      },
      { translate: { ask: 'Write in Russian: Welcome!', accept: ['Добро пожаловать!', 'Добро пожаловать', 'dobro pozhalovat’', 'dobro pozhalovat'], hint: 'Two words: добро …' } },
      { translate: { ask: 'Write in Russian: The ticket costs three dollars.', accept: ['Билет стоит три доллара', 'bilet stoit tri dollara'], hint: 'Билет стоит + три + доллара.' } },
      {
        listen: {
          text: 'Вы едете на автобусе номер пять.',
          ask: 'How does the visitor go?',
          replies: ['By bus number five', 'On foot, five minutes', 'By metro, line five'],
          right: 0,
          why: 'Едете and на автобусе say by bus, and номер пять is number five.',
        },
      },
      { note: { prompt: 'Write your reader, your starting point and your six places, one line each, in English. Then write your first heading in Russian.', example: 'Reader: a friend from Kazan. Start: the bus station. Places: library, museum, park, bank, pharmacy, city hall.' } },
      { pause: 'Вопросы? Any questions about the project, the cards or the plan? Ask me: hold V to talk, or type it.' },
      { say: 'You have a reader, a pattern and a table to fill. Next lesson you write the six cards. Keep your table close.' },
    ],
    recap: [
      'The project is a one-page Russian guide to your own town, for a Russian-speaking visitor, with six public places on six cards.',
      'Each card has four lines: Где, Как ехать, Как идти, Цена. A heading names the place.',
      'Collect facts first in a table, then write only what you can say. Foreign names stay as they are: на Мейн-стрит. Dollars count like rubles.',
      'Public places only. Never your home address, and a short correct card beats a long wrong one.',
    ],
    words: [
      { term: 'добро пожаловать', means: 'welcome', say: 'dah-BROH pah-ZHAH-lah-vaht’' },
      { term: 'гость', means: 'guest, visitor', say: 'gohst’' },
      { term: 'путеводитель', means: 'guidebook', say: 'poo-tee-vah-DEE-tyel’' },
      { term: 'доллар', means: 'dollar', say: 'DOHL-lahr' },
      { term: 'бесплатно', means: 'free of charge', say: 'bees-PLAHT-nah' },
      { term: 'карточка', means: 'card (small)', say: 'KAHR-tahch-kah' },
      { term: 'план', means: 'plan', say: 'plahn' },
      { term: 'номер', means: 'number', say: 'NOH-myer' },
    ],
    homework: {
      deed: 'Choose six public places and make your plan table',
      how: '1. Choose a starting point for a visitor and six public places in your town. 2. Make a table on paper or in a spreadsheet: place, street, transport and bus number, walk from the stop, price. 3. Fill in real facts from each place’s official page, in English. 4. Write the six place names in Russian letters by sounding them out. 5. Write a four-sitting plan with a date for each, and name your reader. Keep the table.',
    },
  },

  // ───────────────────────────── Lesson 14
  {
    id: 'russ104-14',
    title: 'Do it: write six place cards in your own Russian',
    minutes: 14,
    goals: [
      'Turn each row of your table into four correct Russian lines',
      'Check endings with the rules and a Wiktionary table',
      'Read each card aloud and mark anything you doubt',
    ],
    steps: [
      {
        say: 'Привет! Today the project gets written. You turn your table into six cards, one row at a time, using only the Russian you have learned.',
        board: {
          title: 'RUSS 104 · Lesson 14: Write it',
          lines: [
            'A row becomes four lines',
            'Где · Как ехать · Как идти · Цена',
            'Check each ending with the rule',
            'Put ? by anything you doubt, and go on',
          ],
        },
      },
      {
        say: 'Here is a worked card from the plan table’s first row. Each line comes from one cell, and each ending from one rule. Read it before you start.',
        board: {
          title: 'A worked card',
          lines: [
            'Центральная библиотека',
            'Библиотека на Мейн-стрит.',
            'Вы едете на автобусе до остановки «Библиотека».',
            'Идите прямо до светофора, потом налево.',
            'Вход бесплатный.',
          ],
        },
      },
      { say: 'Look at line three. До остановки is as far as the stop: остановка takes the genitive, -и. The stop’s name stays in quotes, as a station’s name did.' },
      {
        say: 'Foreign names are the easy part: they do not change. A name in quotes stays whole while the word before it takes the case.',
        board: {
          title: 'Names that stay',
          lines: [
            'на Мейн-стрит (Main Street)',
            'в парке «Вашингтон»: the name stays in quotes',
            'до остановки «Библиотека»',
            'Common words still take cases: в парке, до остановки',
          ],
        },
      },
      { phrase: { text: 'Библиотека на Мейн-стрит.', say: 'beeb-lee-ah-TYEH-kah nah MEYN-streeht', means: 'The library is on Main Street.' } },
      { phrase: { text: 'Вход бесплатный.', say: 'FKHOHT bees-PLAHT-nyy', means: 'The entrance is free.' } },
      { phrase: { text: 'Вы едете на автобусе до остановки «Библиотека».', say: 'vy YEH-dyeh-tyeh nah ahf-TOH-boo-syeh dah ah-stah-NOHF-kee beeb-lee-ah-TYEH-kah', means: 'You take the bus to the “Library” stop.' } },
      { phrase: { text: 'Идите прямо до светофора, потом налево.', say: 'ee-DEE-tyeh PRYAH-mah dah svyeh-tah-FOH-rah, pah-TOHM nah-LYEH-vah', means: 'Go straight to the traffic light, then left.' } },
      {
        say: 'When an ending is in doubt, look the word up in Wiktionary. Its table for a Russian noun shows every case, and you only need three of them.',
        board: {
          title: 'Which case do I need?',
          lines: [
            'Где? → prepositional (в/на + -е)',
            'Куда? → accusative (в/на + -у)',
            'до / из → genitive (до остановки)',
            'Vehicle → ехать · Feet → идти',
          ],
        },
      },
      { say: 'Keep the sentences short and in the present tense. You do not need the past or the future for a guide, and short sentences are easy to check.' },
      { say: 'A word about whole-sentence translators. They hide what you do not know and may use grammar you cannot check. Use them to compare, not to write.' },
      { say: 'Do not fear repeating yourself. A guide may say Вы едете on every card. Repeating a pattern that is right is how you get it right every time.' },
      { say: 'Work in rounds. Do all the Где lines first, then all the Как ехать lines, then Как идти, then Цена. One kind of ending at a time stays in your head.' },
      { say: 'When you doubt something, write a question mark and go on. Do not stop. Finish the draft first, then deal with every question mark in one sitting.' },
      { say: 'Save your work in two places, such as the computer and a photo of the paper. Losing a draft is the commonest way to lose a project.' },
      {
        check: {
          ask: 'The stop is called «Библиотека». Which phrase gets the visitor to it?',
          replies: ['до остановки «Библиотека»', 'до остановка «Библиотека»', 'до остановку «Библиотека»'],
          right: 0,
          why: 'До takes the genitive, and остановка becomes остановки. The stop’s name stays in quotes.',
        },
      },
      {
        solve: {
          title: 'The accusative',
          prompt: 'Type the missing word. «Вы идёте в ___.» (library, библиотека)',
          answer: 'библиотеку',
          accept: ['biblioteku'],
          hints: [
            'Куда takes the accusative, so a feminine noun in -а changes.',
            'Feminine -а becomes -у.',
            'Библиотека becomes библиотеку.',
          ],
          solution: 'Куда → accusative. Feminine -а → -у: библиотека → библиотеку. The line is Вы идёте в библиотеку.',
          after: 'Библиотеку. The same rule you learned in lesson two, doing a real job.',
        },
      },
      {
        check: {
          ask: 'The visitor walks from the stop. Which sentence is right?',
          replies: ['Вы идёте на автобусе', 'Вы идёте пешком', 'Вы едете пешком'],
          right: 1,
          why: 'Пешком means on foot, so идти: Вы идёте пешком. На автобусе needs ехать.',
        },
      },
      {
        solve: {
          title: 'The time budget',
          prompt: 'The first card takes you 20 minutes. Each of the other five cards takes 10 minutes. How many minutes do all six take?',
          answer: 70,
          unit: 'minutes',
          hints: [
            'Five cards at 10 minutes each is how many minutes?',
            'Add the first card’s 20 minutes.',
            '50 + 20 = 70.',
          ],
          solution: '5 × 10 = 50 minutes for the five cards, plus 20 for the first: 70 minutes, a bit over an hour.',
          after: 'Seventy minutes. That fits in one sitting, or two short ones.',
        },
      },
      {
        check: {
          ask: 'How is a foreign street name like Main Street usually written after на?',
          replies: ['Мейн-стриту', 'Мейн-стрит, unchanged', 'Мейну-стрита'],
          right: 1,
          why: 'Foreign street names do not take case endings: на Мейн-стрит. The little word на carries the meaning.',
        },
      },
      { speak: { text: 'Вход бесплатный.', say: 'FKHOHT bees-PLAHT-nyy', means: 'The entrance is free.' } },
      { speak: { text: 'Вы идёте в библиотеку.', say: 'vy ee-DYOH-tyeh v beeb-lee-ah-TYEH-koo', means: 'You are going to the library.' } },
      { speak: { text: 'Вы идёте пешком.', say: 'vy ee-DYOH-tyeh pyesh-KOHM', means: 'You are walking.' } },
      {
        lab: {
          title: 'The card workshop',
          at: 0,
          intro: 'Come to the demonstration table. I have six card drafts pinned up, each with one slip. For each, choose the version a visitor can trust.',
          steps: [
            {
              do: 'Fix the Где line',
              ask: 'Which line is right?',
              replies: ['Музей на площадь.', 'Музей на площади.', 'Музей на площадя.'],
              right: 1,
              why: 'Where it stands takes the prepositional: на площади.',
            },
            {
              do: 'Fix the transport line',
              ask: 'Which line is right?',
              replies: ['Вы идёте на метро.', 'Вы едете на метре.', 'Вы едете на метро.'],
              right: 2,
              why: 'A vehicle takes ехать, and метро never changes: на метро.',
            },
            {
              do: 'Fix the directions line',
              ask: 'Which line is right?',
              replies: ['Идите прямо до светофора.', 'Идите прямо до светофор.', 'Идите прямо на светофора.'],
              right: 0,
              why: 'До takes the genitive: светофора, with -а.',
            },
            {
              do: 'Fix the price line',
              ask: 'Which line is right?',
              replies: ['Билет стоит два долларов.', 'Билет стоит два доллар.', 'Билет стоит два доллара.'],
              right: 2,
              why: 'After two, three and four the form is доллара.',
            },
            {
              do: 'Read the card aloud',
              ask: 'Why read a card aloud before you call it done?',
              replies: ['You hear slips your eyes skip', 'It makes the card longer', 'It is a rule'],
              right: 0,
              why: 'Reading aloud slows you down, and the ear catches an ending the eye passed over.',
            },
          ],
          record: 'Write the Где line and the Как ехать line for your first place.',
          after: 'Every card you fix this way is a card a visitor can read without stumbling.',
        },
      },
      { translate: { ask: 'Write in Russian: The library is on Main Street.', accept: ['Библиотека на Мейн-стрит', 'biblioteka na meyn-strit', 'biblioteka na meyn strit'], hint: 'Библиотека + на + Мейн-стрит.' } },
      { translate: { ask: 'Write in Russian: The entrance is free.', accept: ['Вход бесплатный', 'Вход бесплатно', 'vkhod besplatnyy', 'vkhod besplatnyj'], hint: 'Вход + бесплатный.' } },
      {
        listen: {
          text: 'Вы едете на автобусе до остановки «Библиотека».',
          ask: 'Where does the bus take you?',
          replies: ['To the Library stop', 'To the museum', 'To the station'],
          right: 0,
          why: 'До остановки «Библиотека» is as far as the Library stop. Едете and на автобусе say you go by bus.',
        },
      },
      { note: { prompt: 'Write your first card now, all four lines, and put a question mark by anything you doubt.', example: 'Центральная библиотека. Библиотека на Мейн-стрит. Вы едете на автобусе номер пять. Вход бесплатный.' } },
      { pause: 'Вопросы? Any questions about the cards, the cases or the doubts? Ask me: hold V to talk, or type it.' },
      { say: 'You have written real Russian for a real reader. Next: the checking, which is what turns a draft into something you can trust.' },
    ],
    recap: [
      'A table row becomes a four-line card: Где (на/в + prepositional), Как ехать (ехать + на + vehicle), Как идти (до + genitive), Цена.',
      'Foreign names stay as they are: на Мейн-стрит, до остановки «Библиотека». Common words still take their cases.',
      'Work in rounds, one kind of ending at a time, and put a question mark by anything you doubt.',
      'Use a dictionary table for endings and a translator only to compare. Read each card aloud before it is done.',
    ],
    words: [
      { term: 'вход', means: 'entrance', say: 'fkhoht' },
      { term: 'бесплатный', means: 'free of charge (adjective)', say: 'bees-PLAHT-nyy' },
      { term: 'платный', means: 'paid, with a fee', say: 'PLAHT-nyy' },
      { term: 'предложение', means: 'sentence', say: 'pryed-lah-ZHEH-nee-yeh' },
      { term: 'слово', means: 'word', say: 'SLOH-vah' },
      { term: 'таблица', means: 'table, chart', say: 'tah-BLEE-tsah' },
      { term: 'образец', means: 'sample, model', say: 'ah-brah-ZYETS' },
      { term: 'словарь', means: 'dictionary', say: 'slah-VAHR’' },
    ],
    homework: {
      deed: 'Write all six place cards in Russian from your plan table',
      how: '1. Open your plan table and the worked card. 2. Write the six cards in four lines each: Где, Как ехать, Как идти, Цена, with a heading. 3. Work in rounds: all the Где lines, then all the Как ехать lines, and so on. 4. Put a question mark by every ending or word you doubt, and look at least five of them up in a Wiktionary table. 5. Read each card aloud and keep the draft.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────── Lesson 15
  {
    id: 'russ104-15',
    title: 'Check it: the error hunt and a second reader',
    minutes: 14,
    goals: [
      'Find and fix four kinds of slip in a sample card',
      'Check your own cards with the question test, a reverse check and a read-aloud',
      'Ask a second reader for help and keep a corrections list',
    ],
    steps: [
      {
        say: 'Привет! A draft is not a guide. Today you check your six cards. It is the lesson that makes the project trustworthy, and it is the one people skip.',
        board: {
          title: 'RUSS 104 · Lesson 15: Check it',
          lines: [
            'Ask the question: Где? Куда? На чём? До?',
            'Read it aloud, slowly',
            'Reverse check: what does it say back?',
            'A second reader: a real person',
          ],
        },
      },
      {
        say: 'Start with a sample. This card has four slips, one of each kind you have learned to catch. Read each line and name the question before you judge it.',
        board: {
          title: 'A sample card with four slips',
          lines: [
            'Библиотека в улице Мира.',
            'Вы идёте в библиотеке.',
            'Вы идёте на автобусе.',
            'Билет стоит три долларов.',
          ],
        },
      },
      { say: 'Line one: улица takes на, not в. Line two: идёте means moving, so it needs -у. Line three: a vehicle needs едете. Line four: after три it is доллара.' },
      { phrase: { text: 'Библиотека на улице Мира.', say: 'beeb-lee-ah-TYEH-kah nah OO-lee-tsyeh MEE-rah', means: 'The library is on Mira Street.' } },
      { phrase: { text: 'Вы идёте в библиотеку.', say: 'vy ee-DYOH-tyeh v beeb-lee-ah-TYEH-koo', means: 'You are going to the library.' } },
      { phrase: { text: 'Вы едете на автобусе.', say: 'vy YEH-dyeh-tyeh nah ahf-TOH-boo-syeh', means: 'You are going by bus.' } },
      { phrase: { text: 'Билет стоит три доллара.', say: 'bee-LYET STOH-eet tree DOHL-lah-rah', means: 'The ticket costs three dollars.' } },
      {
        say: 'Those four slips are the whole checklist. Run it on every card, line by line, in this order. It takes about two minutes a card.',
        board: {
          title: 'The four checks',
          lines: [
            '1. Where or where to: the ending matches the question',
            '2. The little word: в or на for this place',
            '3. The verb: vehicle → ехать, feet → идти',
            '4. The count: 1 доллар · 2–4 доллара · 5+ долларов',
          ],
        },
      },
      { say: 'Spelling and typing next. Look up any doubtful word in a dictionary. A Russian keyboard layout on your phone or computer lets you type Cyrillic.' },
      { say: 'Read it slowly, one word at a time, with a finger on the page. Your eyes jump over endings, and a finger does not.' },
      { say: 'Reverse check: put your Russian into a translator and read the English back. If it is not what you meant, find the word. Seek problems, not fixes.' },
      { say: 'Then a second reader: a Russian-speaking friend, a teacher or a language partner. Ask: is anything wrong or unnatural? Thank them for each fix.' },
      {
        say: 'Here is what a corrections list looks like. Three columns, one row a slip. It takes a minute to keep, and it is the best map of your own habits.',
        board: {
          title: 'A corrections list',
          lines: [
            'Wrong → Right → Why',
            'в улице → на улице → улица takes на',
            'идёте на автобусе → едете → vehicle: ехать',
            'три долларов → три доллара → 2–4: -а',
          ],
        },
      },
      { say: 'Keep a corrections list: wrong, right, why. After a few cards you see which slip is yours. That is the one to watch every time.' },
      { say: 'When you share with a stranger online, share only the guide. Never send your address, full name or school, and do not meet anyone in person.' },
      {
        check: {
          ask: 'Which is the corrected version of «Библиотека в улице Мира»?',
          replies: ['Библиотека на улицу Мира.', 'Библиотека на улице Мира.', 'Библиотека в улицу Мира.'],
          right: 1,
          why: 'Улица goes with на, and where it stands takes the prepositional: на улице. The others have the wrong ending.',
        },
      },
      {
        solve: {
          title: 'Your error rate',
          prompt: 'You check your 24 sentences and find 6 with a mistake. What percentage of your sentences had a mistake?',
          answer: 25,
          unit: '%',
          hints: [
            'Divide the sentences with a mistake by all the sentences.',
            '6 ÷ 24.',
            '6 ÷ 24 = 0.25, which is 25 percent.',
          ],
          solution: '6 ÷ 24 = 0.25 = 25%. After the fixes, check again: the number should fall.',
          after: 'Twenty-five percent. A number like this shows you whether the checking works.',
        },
      },
      {
        check: {
          ask: 'What is the best use of a translation tool in checking?',
          replies: ['To find lines that do not mean what you meant', 'To write the whole guide', 'To replace a second reader'],
          right: 0,
          why: 'A tool can show you a line that reads wrong in English, but it can also be wrong itself. It does not replace your own checks or a real reader.',
        },
      },
      {
        check: {
          ask: 'A reader says «Вы идёте на автобусе» is wrong. What do you do first?',
          replies: ['Delete the card', 'Ask why, fix it to «едете», and add it to your list', 'Argue that it is fine'],
          right: 1,
          why: 'A correction is information. Ask why, fix it, and record it so the same slip does not come back.',
        },
      },
      { speak: { text: 'Библиотека на улице Мира.', say: 'beeb-lee-ah-TYEH-kah nah OO-lee-tsyeh MEE-rah', means: 'The library is on Mira Street.' } },
      { speak: { text: 'Вы едете на автобусе.', say: 'vy YEH-dyeh-tyeh nah ahf-TOH-boo-syeh', means: 'You are going by bus.' } },
      { speak: { text: 'Билет стоит три доллара.', say: 'bee-LYET STOH-eet tree DOHL-lah-rah', means: 'The ticket costs three dollars.' } },
      {
        lab: {
          title: 'The error hunt',
          at: 0,
          intro: 'Come to the demonstration table. The sample card is pinned to the board with its four slips. Read each line, find what is wrong and say how to fix it.',
          steps: [
            {
              do: 'Read line one',
              ask: '«Библиотека в улице Мира.» What is wrong?',
              replies: ['The little word: it should be на', 'The ending of Мира', 'Nothing'],
              right: 0,
              why: 'Улица takes на: на улице Мира.',
            },
            {
              do: 'Read line two',
              ask: '«Вы идёте в библиотеке.» What is wrong?',
              replies: ['The verb', 'The little word в', 'The ending: it should be -у'],
              right: 2,
              why: 'Идёте means moving, so Куда: в библиотеку.',
            },
            {
              do: 'Read line three',
              ask: '«Вы идёте на автобусе.» What is wrong?',
              replies: ['The ending', 'The place', 'The verb: it should be едете'],
              right: 2,
              why: 'A vehicle means ехать: Вы едете на автобусе.',
            },
            {
              do: 'Read line four',
              ask: '«Билет стоит три долларов.» What is wrong?',
              replies: ['It should be доллара', 'It should be доллар', 'Nothing'],
              right: 0,
              why: 'After три the form is доллара.',
            },
            {
              do: 'Count the slips',
              ask: 'How many mistakes are on the card?',
              replies: ['Two', 'Three', 'Four'],
              right: 2,
              why: 'One in every line: the little word, the ending, the verb and the count.',
            },
          ],
          record: 'Find one real slip in your own draft and write wrong, right and why.',
          after: 'Four for four. Hunting for slips on purpose makes you good at it.',
        },
      },
      { translate: { ask: 'Write in Russian: You are going to the library.', accept: ['Вы идёте в библиотеку', 'Вы идете в библиотеку', 'vy idyote v biblioteku', 'vy idete v biblioteku'], hint: 'Вы идёте + в + библиотеку.' } },
      { translate: { ask: 'Write in Russian: The ticket costs two dollars.', accept: ['Билет стоит два доллара', 'bilet stoit dva dollara'], hint: 'Билет стоит + два + доллара.' } },
      {
        listen: {
          text: 'Вы идёте в библиотеку.',
          ask: 'What does the speaker tell you?',
          replies: ['You are walking to the library', 'You are in the library', 'You are riding to the library'],
          right: 0,
          why: 'Идёте means on foot, and библиотеку with -у means going there.',
        },
      },
      {
        explain: {
          ask: 'Explain how you check a card for mistakes, and why a second reader helps.',
          look: ['question', 'aloud', 'reader', 'list'],
          model: 'I name the question for each line and check the ending, the little word, the verb and the count. I read it aloud, run a reverse check, and ask a second reader, because I miss my own slips. I keep a corrections list.',
        },
      },
      { pause: 'Вопросы? Any questions about checking, the reverse test or finding a reader? Ask me: hold V to talk, or type it.' },
      { say: 'Checked work is the difference between a draft and a guide. Next, the last lesson: finishing it and showing it to a real person.' },
    ],
    recap: [
      'Run four checks on each line: where or where to, the little word в or на, the verb (vehicle ехать, feet идти) and the count.',
      'Read aloud, look words up, and use a translator only to find lines that read wrong, never as the author.',
      'Ask a second reader, thank them, and keep a corrections list of wrong, right and why.',
      'Share only the guide with strangers, never your address, full name or school.',
    ],
    words: [
      { term: 'исправить', means: 'to correct, fix', say: 'ees-prah-VEET’' },
      { term: 'читатель', means: 'reader', say: 'chee-TAH-tyel’' },
      { term: 'совет', means: 'advice', say: 'sah-VYET' },
      { term: 'помощь', means: 'help', say: 'POH-mahshch' },
      { term: 'неправильно', means: 'incorrectly, wrong', say: 'nyeh-PRAH-veel’-nah' },
      { term: 'вопрос', means: 'question', say: 'vahp-ROHS' },
      { term: 'список', means: 'list', say: 'SPEE-sahk' },
      { term: 'проверка', means: 'check, test', say: 'prah-VYER-kah' },
    ],
    homework: {
      deed: 'Check all six cards, fix them and ask a second reader',
      how: '1. Run the four checks on every line of your six cards and fix each slip. 2. Do a reverse check on two cards in a translation tool and note anything that reads wrong. 3. Write a corrections list: wrong, right and why, for at least five fixes. 4. Ask one real person who reads Russian, such as a teacher, a friend or a language-exchange partner, to look at one card, and write down what they say. Share only the guide. 5. Count how many sentences had a mistake and work out the percentage.',
    },
  },

  // ───────────────────────────── Lesson 16
  {
    id: 'russ104-16',
    title: 'Show it: layout, résumé line and interview story',
    minutes: 13,
    goals: [
      'Lay out the guide as one clean page and credit your sources',
      'Show it to a real reader and tell what you made in one honest line',
      'Name the project on a résumé or in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Привет! The last lesson of the project: finish the guide, show it to a real person, and say what you did in a way an employer or school understands.',
        board: {
          title: 'RUSS 104 · Lesson 16: Show it',
          lines: [
            'One page: title, small map, six cards',
            'Russian large, English small beneath it',
            'Credit your map and your sources',
            'Show it to one real reader',
          ],
        },
      },
      {
        say: 'Start with the title. Добро пожаловать в plus your town in the accusative. A city like Сиэтл looks the same after в.',
        board: {
          title: 'The page',
          lines: [
            'Добро пожаловать в Сиэтл!',
            'A small map with six numbered places',
            'Six cards: Russian first, English beneath',
            'Credits: map © OpenStreetMap contributors',
          ],
        },
      },
      { phrase: { text: 'Добро пожаловать в Сиэтл!', say: 'dah-BROH pah-ZHAH-lah-vaht’ f see-EHTL', means: 'Welcome to Seattle!' } },
      { say: 'Any word processor will do, such as Google Docs or Word. Keep it to one page, easy to read on a phone, and export a PDF so it looks the same for all.' },
      { say: 'Credit what you did not make. A map from OpenStreetMap needs the line © OpenStreetMap contributors. Use only your own photos, and name your sources.' },
      { phrase: { text: 'Это мой путеводитель.', say: 'EH-tah moy poo-tee-vah-DEE-tyel’', means: 'This is my guidebook.' } },
      { phrase: { text: 'Я учу русский язык.', say: 'ya oo-CHOO ROO-skeey yah-ZYK', means: 'I am learning Russian.' } },
      { phrase: { text: 'Я немного говорю по-русски.', say: 'ya nyeh-MNOH-gah gah-vah-RYOO pah-ROO-skee', means: 'I speak a little Russian.' } },
      { say: 'Keep the project. A finished guide in a folder or on a page of your own is something you can point to, so save the PDF and your drafts together.' },
      { say: 'Show it to a real reader first. Ask one thing: could you find the places with this? Their answer tells you more than your own reading of it ever will.' },
      {
        say: 'Now the résumé. One line, specific and true. Say what you made, how big it was and what skills it used. Do not claim a level you do not have.',
        board: {
          title: 'On a résumé',
          lines: [
            'Wrote a one-page Russian guide to Seattle',
            'Six places: routes, prices, directions',
            'Skills: Russian (beginner), research, layout',
            'Say “beginner,” not “fluent”',
          ],
        },
      },
      { say: 'Beginner is an honest word here: simple travel tasks, with help. The usual scale calls that A1. The official Russian test for foreigners is TORFL.' },
      {
        say: 'In an interview, tell it as a short story: what, why, how and what happened. Thirty seconds is enough, and a real reader’s comment is your ending.',
        board: {
          title: 'The 30-second story',
          lines: [
            'What: a one-page Russian guide to my town',
            'Why: Russian speakers visit and need one',
            'How: I planned, wrote, checked and tested it',
            'Result: a real reader said …',
          ],
        },
      },
      { say: 'If you can, add one Russian sentence: Я немного говорю по-русски. Interviewers like true and specific. Never claim more than you can do on the spot.' },
      { say: 'What next? RUSS 201 teaches the past tense, so you can tell where you went. RUSS 202 is plans and opinions. Keep going a little each day.' },
      {
        solve: {
          title: 'Ten hours of practice',
          prompt: 'You practice Russian 20 minutes a day. How many days does it take to reach 10 hours (600 minutes) of practice?',
          answer: 30,
          unit: 'days',
          hints: [
            'Ten hours is 600 minutes.',
            'Divide 600 by 20.',
            '600 ÷ 20 = 30.',
          ],
          solution: '10 hours = 600 minutes. 600 ÷ 20 = 30 days. Twenty minutes a day for a month is ten hours of real Russian.',
          after: 'Thirty days. Small, steady practice beats a long sitting once a month.',
        },
      },
      {
        check: {
          ask: 'How should you describe your Russian on a résumé after this class?',
          replies: ['Fluent', 'Native-level', 'Beginner: can handle simple travel tasks', 'Professional translator'],
          right: 2,
          why: 'Be exact and honest. Beginner is true for you, and a true line is worth more than a big one an interviewer can test.',
        },
      },
      {
        check: {
          ask: 'Which is the right credit line for a map taken from OpenStreetMap?',
          replies: ['No credit is needed', '© OpenStreetMap contributors', 'Map by me'],
          right: 1,
          why: 'OpenStreetMap’s data is free to use, but its license asks you to credit it with that line.',
        },
      },
      {
        check: {
          ask: 'Who should see your guide first?',
          replies: ['A real reader who can tell you what is unclear', 'Nobody', 'A stranger, with your home address on it'],
          right: 0,
          why: 'A reader shows you what you cannot see yourself. Never put your home address on a page you share.',
        },
      },
      { speak: { text: 'Я немного говорю по-русски.', say: 'ya nyeh-MNOH-gah gah-vah-RYOO pah-ROO-skee', means: 'I speak a little Russian.' } },
      { speak: { text: 'Я учу русский язык.', say: 'ya oo-CHOO ROO-skeey yah-ZYK', means: 'I am learning Russian.' } },
      { speak: { text: 'Добро пожаловать!', say: 'dah-BROH pah-ZHAH-lah-vaht’', means: 'Welcome!' } },
      { translate: { ask: 'Write in Russian: I am learning Russian.', accept: ['Я учу русский язык', 'Я учу русский', 'ya uchu russkiy yazyk', 'ya uchu russkij yazyk', 'ya uchu russkiy'], hint: 'Я учу + русский язык.' } },
      { translate: { ask: 'Write in Russian: I speak a little Russian.', accept: ['Я немного говорю по-русски', 'Я говорю немного по-русски', 'ya nemnogo govoryu po-russki'], hint: 'Я немного говорю по-… (the adverb for “in Russian”).' } },
      {
        listen: {
          text: 'Это мой путеводитель.',
          ask: 'What does the speaker say?',
          replies: ['This is my house', 'This is my guidebook', 'This is my ticket'],
          right: 1,
          why: 'Путеводитель is a guidebook, and мой means my.',
        },
      },
      {
        explain: {
          ask: 'In your own words, as for an interview: what did you make, how did you check it and who saw it?',
          look: ['guide', 'checked', 'reader', 'Russian'],
          model: 'I made a one-page Russian guide to my town with six places, routes, prices and directions. I checked every line for ending, verb and count, and a real reader told me what to change.',
        },
      },
      { pause: 'Вопросы? Any questions about the layout, the résumé line or the interview story? Ask me: hold V to talk, or type it.' },
      { say: 'You have finished unit four and the whole class. You made something real, and you can show it. Поздравляю! See you in RUSS 201.' },
    ],
    recap: [
      'Finish as one page: Добро пожаловать в … , a small numbered map, six cards with the Russian first, credits, and a PDF.',
      'Show it to a real reader first, and credit what you did not make: map © OpenStreetMap contributors.',
      'On a résumé: one specific, true line and an honest level, “beginner,” never “fluent.”',
      'In an interview: what, why, how and the result in thirty seconds, plus Я немного говорю по-русски. Then learn on with RUSS 201.',
    ],
    words: [
      { term: 'путеводитель', means: 'guidebook', say: 'poo-tee-vah-DEE-tyel’' },
      { term: 'резюме', means: 'résumé', say: 'ree-zyoo-MEH' },
      { term: 'собеседование', means: 'interview', say: 'sah-bee-SYEH-dah-vah-nee-yeh' },
      { term: 'портфолио', means: 'portfolio', say: 'pahrt-FOH-lee-oh' },
      { term: 'проект', means: 'project', say: 'prah-YEKT' },
      { term: 'начинающий', means: 'beginner', say: 'nah-chee-NAH-yoo-shchee' },
      { term: 'немного', means: 'a little', say: 'nyeh-MNOH-gah' },
      { term: 'по-русски', means: 'in Russian', say: 'pah-ROO-skee' },
      { term: 'учу', means: 'I am learning, I teach', say: 'oo-CHOO' },
    ],
    homework: {
      deed: 'Finish the guide as a PDF, show it to a reader, write your résumé line',
      how: '1. Lay out one page: the title Добро пожаловать в … , a small map with six numbered places if you can credit it, and the six cards with the Russian large and English beneath. 2. Add credits for your map and sources, and export it as a PDF. 3. Show it to one real reader and write down what they say. 4. Write a one-line résumé entry and a 30-second interview story with what, why, how and the result. 5. Say Я немного говорю по-русски aloud and record the story. Keep all of it as a portfolio piece.',
      link: 'https://www.openstreetmap.org/copyright',
    },
  },
];

export const EXAM = [
  {
    ask: 'Anna is in the library. Which sentence is right?',
    replies: ['Анна в библиотеку', 'Анна в библиотеке', 'Анна на библиотеке', 'Анна в библиотека'],
    right: 1,
    why: 'Where she is takes в and the prepositional ending -е: в библиотеке. В библиотеку would be where she is going.',
  },
  {
    ask: 'Which question asks “where to?”, about movement toward a place?',
    replies: ['Где?', 'Кто?', 'Куда?', 'Что?'],
    right: 2,
    why: 'Куда asks where to, with the accusative. Где asks where, and takes the prepositional.',
  },
  {
    ask: 'How do you say “I am going to work” on foot?',
    replies: ['Я иду на работе', 'Я иду на работу', 'Я еду на работе', 'Я иду в работа'],
    right: 1,
    why: 'Movement to a place takes the accusative: на работу. Иду is for going on foot.',
  },
  {
    ask: 'Boris is at the post office, standing at the counter. Which is right?',
    replies: ['Борис в почте', 'Борис на почту', 'Борис в почту', 'Борис на почте'],
    right: 3,
    why: 'The post office takes на, and where takes the prepositional: на почте. На почту is where he is going.',
  },
  {
    ask: 'You are riding a bus. Which sentence is right?',
    replies: ['Я еду на автобусе', 'Я иду на автобусе', 'Я еду автобусе', 'Я иду автобус'],
    right: 0,
    why: 'A bus is a vehicle, so ехать, and the vehicle takes на and the prepositional: на автобусе.',
  },
  {
    ask: 'What does «Идите прямо, потом направо» tell you to do?',
    replies: ['Turn right, then go straight', 'Go straight, then turn left', 'Go back, then turn right', 'Go straight, then turn right'],
    right: 3,
    why: 'Прямо is straight, потом is then, and направо is right. Налево would be left.',
  },
  {
    ask: 'Which sign shows you where to leave a station?',
    replies: ['ВХОД', 'КАССА', 'ВЫХОД', 'ЗАКРЫТО'],
    right: 2,
    why: 'Выход is the exit. Вход is the entrance, and касса is the ticket office.',
  },
  {
    ask: 'A door says НА СЕБЯ. What do you do?',
    replies: ['Pull it', 'Push it', 'Knock on it', 'Leave it'],
    right: 0,
    why: 'На себя means toward yourself, so you pull. От себя is away from yourself, so you push.',
  },
  {
    ask: 'At the ticket window: «Один билет ___, пожалуйста.» (to Moscow)',
    replies: ['до Москву', 'до Москва', 'до Москвы', 'до Москве'],
    right: 2,
    why: 'До takes the genitive, the case you used after нет: Москва becomes Москвы.',
  },
  {
    ask: 'How do you say “I am going home”?',
    replies: ['Я дома', 'Я иду дома', 'Я иду в домой', 'Я иду домой'],
    right: 3,
    why: 'Домой is the going-home word. Дома means at home, and it would answer Где, not Куда.',
  },
  {
    ask: 'You are standing in the library and tell a friend where you are. «Я ___.»',
    replies: ['в библиотеку', 'на библиотеке', 'в библиотеке', 'в библиотека'],
    right: 2,
    why: 'Where you are takes the prepositional: в библиотеке. В библиотеку would mean you are heading there.',
  },
  {
    ask: 'They ride a tram to work. «Они ___ на трамвае.»',
    replies: ['идут', 'едут', 'идёт', 'едет'],
    right: 1,
    why: 'A vehicle means ехать, and они takes едут. Идут would be walking.',
  },
  {
    ask: 'At the ticket window: «Один билет до ___, пожалуйста.» (to Kazan)',
    replies: ['Казань', 'Казана', 'Казаню', 'Казани'],
    right: 3,
    why: 'До takes the genitive, and a feminine noun in -ь ends in -и: Казани.',
  },
  {
    ask: 'You face north and hear «Идите прямо, потом налево, потом налево.» Which way do you face at the end?',
    replies: ['South', 'North', 'East', 'West'],
    right: 0,
    why: 'Left from north is west, and left again is south. Прямо does not turn you.',
  },
  {
    ask: 'In a metro station, which sign leads you to another line?',
    replies: ['ВЫХОД В ГОРОД', 'ПЕРЕХОД', 'КАССА', 'ВХОД'],
    right: 1,
    why: 'Переход is the passage between lines. Выход в город leads up to the street.',
  },
  {
    ask: 'A train ticket says Вагон 3, Место 8. What does that tell you?',
    replies: ['Car 8, seat 3', 'Platform 3, car 8', 'Car 3, seat 8', 'Platform 8, seat 3'],
    right: 2,
    why: 'Вагон is the carriage and место is the seat: car 3, seat 8. The platform is a different word.',
  },
  {
    ask: 'On an address label, what does кв. 12 mean?',
    replies: ['House 12', 'Street 12', 'Floor 12', 'Flat 12'],
    right: 3,
    why: 'Кв. is квартира, the flat or apartment. House is д. (дом), and street is ул. (улица).',
  },
  {
    ask: 'How do you say 3000 rubles?',
    replies: ['три тысячи рублей', 'три тысяч рублей', 'три тысяча рубля', 'тридцать рублей'],
    right: 0,
    why: 'Тысячи goes with two to four, and рублей follows a thousand. Тридцать is thirty.',
  },
  {
    ask: 'How should you describe your Russian on a résumé after this class?',
    replies: ['Fluent', 'Native-level', 'Beginner: can handle simple travel tasks', 'Professional translator'],
    right: 2,
    why: 'Be exact and honest. A true line about a real project is worth more than a big claim an interviewer can test.',
  },
  {
    ask: 'You find «Вы идёте на автобусе» in your guide. What is the best fix?',
    replies: ['«Вы едете на автобусе»: a vehicle needs ехать', '«Вы идёте на автобусу»', '«Вы идёте на автобус»', 'Leave it: both verbs mean the same'],
    right: 0,
    why: 'A vehicle means ехать, with на plus the prepositional: на автобусе. Идти is for feet.',
  },
];
