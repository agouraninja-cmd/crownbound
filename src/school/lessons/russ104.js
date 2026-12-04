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
          intro: 'Back at the demonstration table. I have cards for ways of travelling. Pick each up and complete the sentence with the right verb.',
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
];
