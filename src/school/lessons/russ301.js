// RUSS 301 — Reading Real Russian. Professor Arkady Skvortsov, the Samovar Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The seventh Russian class, after RUSS 202. Lesson 1 puts the six cases to work together:
// each case's question and job, one noun through all six (сестра, брат, стол), word order
// that moves while the endings hold who-did-what, the animate accusative (Олега, брата),
// the cases that look alike (дочь, окно) where order and sense decide, and the prepositions
// that choose a case. Lesson 2 is word-building: the root пис-, prefixes (о-, за-, пере-,
// под-, над-, вы-, у-), the root ход (вход, выход, переход, приходить, уходить), suffixes
// (-тель, -ание), and how a prefix makes a new verb with its own imperfective partner.
// Lesson 3 is handwriting (cursive т, д, и, п as m, g, u, n) and messages (спс, пжл, прив,
// норм, кст, щас, чё, a row of closing brackets as a smile). Lesson 4 reads a menu (со
// сметаной, из грибов, в соусе, без сахара), two headlines, and eight lines of Pushkin
// («Я помню чудное мгновенье», 1825), reading the cases inside the verse.
// The stations: the demonstration table (0), the samovar table with Lyudmila Petrovna (1),
// the train compartment with Kostya (2). “Ты” / “вы”, names and manners are RUSS 302’s.
//
// “say” lines are plain letters, the stressed syllable in capitals. Where a learner cannot
// type Cyrillic, translate steps also take romanization. Stress marks are not written in
// the Russian itself, as in real texts.

const PAUSE = 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ301-1',
    title: 'Six cases at a glance: who did what to whom',
    minutes: 14,
    goals: [
      'Say what job each of the six cases does and the question it answers',
      'Tell who did what to whom in any word order by the endings',
      'Pick the case a common preposition asks for (в, на, с, без, к, о)',
    ],
    steps: [
      {
        say: 'Добро пожаловать. Welcome to RUSS 301. This year you read real Russian, and today you learn how a sentence holds together.',
        board: {
          title: 'RUSS 301 · Lesson 1: Six cases at a glance',
          lines: [
            'Word order is free: the endings carry the meaning',
            'Six cases, six questions',
            'One noun through all six',
            'Prepositions choose a case',
          ],
        },
      },
      { say: 'In English, “Dog bites man” and “Man bites dog” are different news. Only the order changed. In Russian the order can change and the news stays.' },
      {
        say: 'You have met the cases one at a time. Here they are together, each with its question and its job. Three first.',
        board: {
          title: 'Six cases: the first three',
          lines: [
            'кто? что?     the doer; the dictionary form: брат',
            'кого? чего?   “of”; нет, у, из, от, без, до: нет брата',
            'кому? чему?   “to”: мне, к, по: пишу брату',
            'The question word names the case.',
          ],
        },
      },
      {
        say: 'And the other three. Accusative is the thing acted on. Instrumental is “with” or “by means of.” Prepositional only ever follows a preposition.',
        board: {
          title: 'Six cases: the other three',
          lines: [
            'кого? что?     the thing acted on: вижу сестру',
            'кем? чем?      with, by means of: с братом, ручкой',
            'о ком? о чём?  about; in, on (где?): о брате, в школе',
            'Only the prepositional always needs a preposition.',
          ],
        },
      },
      {
        say: 'Now watch one noun change. Look only at the endings. They are the signals you will read all year.',
        board: {
          title: 'One noun, six cases',
          lines: [
            'сестра · сестры · сестре · сестру · сестрой · сестре',
            'брат · брата · брату · брата · братом · брате',
            'стол · стола · столу · стол · столом · столе',
            'Order: кто, кого, кому, кого/что, кем, о ком',
            'Living masculine: accusative = genitive (брата)',
          ],
        },
      },
      { say: 'Two things to notice. A feminine noun in -а takes -у as its object: сестру. And a living masculine noun puts the object in the genitive shape: брата.' },
      { phrase: { text: 'Брат любит сестру.', say: 'braht LYOO-beet sees-TROO', means: 'The brother loves the sister.' } },
      { say: 'Брат is the doer, a plain nominative. Сестру ends in -у, so she is the one loved. Now I will turn the sentence around.' },
      { phrase: { text: 'Сестру любит брат.', say: 'sees-TROO LYOO-beet braht', means: 'The brother loves the sister. (same news)' } },
      { speak: { text: 'Брат любит сестру.', say: 'braht LYOO-beet sees-TROO', means: 'The brother loves the sister.' } },
      {
        check: {
          ask: 'Кота видит Маша. Who sees whom?',
          replies: ['Masha sees the cat', 'The cat sees Masha', 'Masha and the cat see each other'],
          right: 0,
          why: 'Маша is the plain nominative, so she is the doer. Кота is the accusative of кот, a living masculine noun, in the genitive shape. The cat is seen.',
        },
      },
      { say: 'Now a sentence with every job. Count the cases as I say it: who writes, with whom, to whom, what, and about what.' },
      { phrase: { text: 'Сестра с подругой пишут брату письмо о Москве.', say: 'sees-TRAH s pah-DROO-goy PEE-shoot BRAH-too pees-MOH ah mahs-KVYEH', means: 'The sister and her friend are writing the brother a letter about Moscow.' } },
      {
        listen: {
          text: 'Брат пишет сестре письмо.',
          ask: 'Who is getting the letter?',
          replies: ['The sister', 'The brother', 'The mother'],
          right: 0,
          why: 'Сестре is the dative: to the sister. Брат is the nominative, the one writing. Письмо, the thing written, is the accusative, and it looks like the nominative.',
        },
      },
      { say: 'Not every pair of endings can tell you. Some words look the same as subject and as object. Then word order, and common sense, decide.' },
      { say: 'Мама любит дочь. Дочь has the same shape in both cases. Neuter nouns and non-living masculine ones such as окно and стол do this too.' },
      {
        check: {
          ask: 'Брата любит сестра. Who loves whom?',
          replies: ['The brother loves the sister', 'They love each other', 'The sister loves the brother', 'Nobody loves anyone'],
          right: 2,
          why: 'Брата is a living masculine in the accusative, in the genitive shape: he is the one loved. Сестра is the nominative: she is the doer. The order is flipped on purpose.',
        },
      },
      {
        say: 'Finally, little words choose cases for you. Learn each preposition with its case and you can read where, with whom and about what.',
        board: {
          title: 'Prepositions choose a case',
          lines: [
            'в, на + where?     prepositional: в Москве, на столе',
            'в, на + where to?  accusative: в Москву, на стол',
            'с (with) + instrumental · без + genitive: с братом, без брата',
            'к + dative: к брату · о (about) + prepositional: о брате',
            'у, из, от, до + genitive: у брата, из Москвы',
          ],
        },
      },
      { phrase: { text: 'Я иду к брату.', say: 'ya ee-DOO k BRAH-too', means: 'I am going to my brother’s.' } },
      { phrase: { text: 'Мы говорим о сестре.', say: 'mih gah-vah-REEM ah sees-TRYEH', means: 'We are talking about my sister.' } },
      { speak: { text: 'Я иду к брату.', say: 'ya ee-DOO k BRAH-too', means: 'I am going to my brother’s.' } },
      { phrase: { text: 'Чай без сахара.', say: 'chai byez SAH-khah-rah', means: 'Tea without sugar.' } },
      { speak: { text: 'Чай без сахара.', say: 'chai byez SAH-khah-rah', means: 'Tea without sugar.' } },
      {
        lab: {
          title: 'The sentence cards',
          at: 0,
          intro: 'Come to the demonstration table. I have cards, each with one sentence. Read who did what to whom from the endings alone.',
          steps: [
            {
              do: 'Turn over «Сестру любит брат»',
              ask: 'Who loves whom?',
              replies: ['The sister loves the brother', 'The brother loves the sister'],
              right: 1,
              why: 'Сестру ends in -у: accusative, the one loved. Брат is the plain nominative, the doer. The order is only a style choice.',
            },
            {
              do: 'Turn over «Олега видит Маша»',
              ask: 'Who sees whom?',
              replies: ['Oleg sees Masha', 'Masha sees Oleg'],
              right: 1,
              why: 'Маша is the nominative. Олега is a living masculine in the accusative, which has the genitive shape. Masha is the one looking.',
            },
            { do: 'Turn over «Мама любит дочь»', see: 'Дочь looks the same as subject and as object. No ending helps. Order decides: the mother loves the daughter. A native reader takes the first noun as the doer.' },
            {
              do: 'Turn over «Брат пишет сестре письмо»',
              ask: 'Which word is in the dative: the one who gets it?',
              replies: ['сестре', 'брат', 'письмо'],
              right: 0,
              why: 'Сестре ends in -е, the dative of сестра: to the sister. Брат is the doer. Письмо is the thing given, in the accusative.',
            },
            { do: 'Turn over «Чай с лимоном»', see: 'С asks for the instrumental, and лимоном ends in -ом. Tea with lemon. Whenever you see с and a noun ending in -ом, -ой or -ей, think “with.”' },
          ],
          record: 'Write one five-word Russian sentence about someone you know, then rewrite it with the words in a different order.',
          after: 'That is how a Russian reader works: find the endings first and the order second.',
        },
      },
      { translate: { ask: 'Write in Russian: The brother loves the sister.', accept: ['Брат любит сестру', 'Сестру любит брат', 'brat lyubit sestru', 'sestru lyubit brat'], hint: 'Брат + любит + сестру (-у for the object).' } },
      { translate: { ask: 'Write in Russian: Tea with lemon.', accept: ['Чай с лимоном', 'chay s limonom', 'chai s limonom'], hint: 'Чай + с + лимон in the instrumental.' } },
      { say: 'One more small test of how far the cases reach. You already use two of them every time you say what you have, or do not have.' },
      {
        check: {
          ask: 'У сестры нет брата. What does it say?',
          replies: ['The sister has a brother', 'The sister has no brother', 'The brother has no sister'],
          right: 1,
          why: 'У + genitive says who has, and нет + genitive says there is none. Сестры and брата are both genitive: “at the sister’s there is no brother.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can Russian move words around and still say who did what to whom?',
          look: ['ending', 'case', 'accusative', 'nominative'],
          model: 'Each noun carries an ending that shows its job: the doer is in the nominative and the thing acted on takes the accusative ending, such as -у. So the words can move and the endings still say who did what. Where two words look alike, order and sense decide.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Six cases, six questions: кто, кого, кому, кого/что, кем, о ком.',
      'The endings say who did what to whom, so the order can move: Сестру любит брат.',
      'A living masculine object takes the genitive shape (брата); some words look the same in two cases, so order decides.',
      'Prepositions pick a case: на столе, на стол, с братом, без брата, к брату, о брате.',
    ],
    words: [
      { term: 'падеж', means: 'case (nominative, genitive …)', say: 'pah-DYOSH' },
      { term: 'окончание', means: 'ending', say: 'ah-kahn-CHAH-nee-yeh' },
      { term: 'кого', means: 'whom (accusative and genitive)', say: 'kah-VOH' },
      { term: 'кому', means: 'to whom (dative)', say: 'kah-MOO' },
      { term: 'кем', means: 'by whom, with whom (instrumental)', say: 'kyem' },
      { term: 'брат', means: 'brother', say: 'braht' },
      { term: 'сестра', means: 'sister', say: 'sees-TRAH' },
      { term: 'письмо', means: 'letter', say: 'pees-MOH' },
      { term: 'любит', means: 'loves, likes', say: 'LYOO-beet' },
      { term: 'дочь', means: 'daughter', say: 'dohch' },
      { term: 'без', means: 'without (+ genitive)', say: 'byez' },
      { term: 'сахар', means: 'sugar', say: 'SAH-khahr' },
    ],
    homework: {
      deed: 'Mark the case of every noun in six real Russian sentences',
      how: 'Find six short sentences in Russian (a children’s page, a recipe or a news site). For each noun write its case (nominative, genitive, dative, accusative, instrumental or prepositional) and what gave it away: an ending or a preposition. Check any doubt in Wiktionary.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ301-2',
    title: 'Word-building: roots and prefixes (писать, подпись, описать)',
    minutes: 14,
    goals: [
      'Split a long Russian word into prefix, root and ending',
      'Guess what a word means from the root пис- or ход and a prefix',
      'Use -тель and -ание to turn a verb into a person or a thing',
    ],
    steps: [
      {
        say: 'Hello again. Long Russian words look scary and are usually Lego. Today I give you the blocks and show you how they snap.',
        board: {
          title: 'RUSS 301 · Lesson 2: Word-building',
          lines: [
            'Prefix + root + suffix + ending',
            'The root пис-: write',
            'The root ход: go, walking',
            'Suffixes: -тель, -ание',
          ],
        },
      },
      { say: 'English does it too. Describe, subscribe and inscription all hold the Latin root scribere, to write. Russian builds the same way from its own pieces.' },
      {
        say: 'Start with a root. The root carries the idea. Everything else changes it a little. Here is a family around “write.”',
        board: {
          title: 'The root пис- (write)',
          lines: [
            'писать — to write (я пишу: с turns into ш)',
            'письмо — a letter',
            'писатель — a writer',
            'записка — a note',
            'письменный — written (adjective)',
          ],
        },
      },
      { say: 'Notice the root bends a little: пис- in писать, пиш- in пишу, письм- in письмо. A root is a family, not a single spelling. Now the prefixes.' },
      {
        say: 'A prefix sits in front of the root and steers it. Learn these five and you can already guess dozens of words.',
        board: {
          title: 'Five prefixes on пис-',
          lines: [
            'о-     about, around     описать — describe',
            'за-    down, in          записать — write down',
            'пере-  over, again       переписать — rewrite, copy',
            'под-   under             подписать — sign',
            'над-   above             надпись — an inscription',
          ],
        },
      },
      { say: 'Look at подпись, a signature. Под is under and пис is write: literally “under-write.” Subscribe says the same in Latin: sub, under, scribere, write.' },
      { phrase: { text: 'Запишите мой номер, пожалуйста.', say: 'zah-pee-SHEE-tyeh moy NOH-myer pah-ZHAH-loo-stah', means: 'Please write down my number.' } },
      { phrase: { text: 'Подпишите здесь, пожалуйста.', say: 'pahd-pee-SHEE-tyeh zdyes pah-ZHAH-loo-stah', means: 'Please sign here.' } },
      { speak: { text: 'Подпишите здесь, пожалуйста.', say: 'pahd-pee-SHEE-tyeh zdyes pah-ZHAH-loo-stah', means: 'Please sign here.' } },
      {
        check: {
          ask: 'You meet «выписать». The root is пис- and the prefix is вы-, out. Best guess?',
          replies: ['to write again', 'to write under', 'to write out, copy out', 'to write badly'],
          right: 2,
          why: 'Вы- means out, so выписать is to write out: to copy out, or to write out a prescription. The same word is used when a hospital writes a patient out and discharges him.',
        },
      },
      {
        say: 'Prefixes also touch aspect, which you know from RUSS 201. Записать, to write down once, has a partner for repeating: записывать.',
        board: {
          title: 'A prefix makes a pair of verbs',
          lines: [
            'написать / писать — to write (done / doing)',
            'описать / описывать — to describe',
            'записать / записывать — to write down',
            'подписать / подписывать — to sign',
            'Подписывайтесь! = Subscribe! (подписаться, to sign up)',
          ],
        },
      },
      { say: 'Now the same game with a second root: ход, a going or a walking. It comes from ходить, to walk. The signs on every Russian building use it.' },
      {
        say: 'Put the same prefixes on it and the signs read themselves.',
        board: {
          title: 'The root ход (going)',
          lines: [
            'вход = в + ход — in-going: entrance',
            'выход = вы + ход — out-going: exit',
            'переход = пере + ход — a crossing',
            'проход = про + ход — a way through',
            'входить / выходить / переходить: enter / exit / cross',
          ],
        },
      },
      { say: 'You have met this idea before. Пошёл, пришёл and ушёл from RUSS 201 are the same kinds of prefixes on the past of идти, to go.' },
      { phrase: { text: 'Вход. Выход.', say: 'FKHOHT. VIH-khaht', means: 'Entrance. Exit.' } },
      { phrase: { text: 'Где расписание поездов?', say: 'gdyeh rahs-pee-SAH-nee-yeh pah-yez-DOHF', means: 'Where is the train timetable?' } },
      { speak: { text: 'Вход. Выход.', say: 'FKHOHT. VIH-khaht', means: 'Entrance. Exit.' } },
      {
        say: 'One more block: the suffix. A -тель on a verb’s root makes a person who does it. And -ание makes the thing done, or the result.',
        board: {
          title: 'Suffixes: the person and the result',
          lines: [
            'писать → писатель — a writer',
            'читать → читатель — a reader',
            'учить → учитель — a teacher',
            'описать → описание — a description',
            'рас + пис + ание → расписание — a timetable',
          ],
        },
      },
      {
        check: {
          ask: 'Which part is the root in «подписчик», a subscriber?',
          replies: ['под', 'пис', 'чик'],
          right: 1,
          why: 'Под- is the prefix, under. Пис- is the root, write. -чик is a suffix for a person. A subscriber is literally an “under-writer-person.” The root is always the idea in the middle.',
        },
      },
      { say: 'A method for any long word. Mark the ending first, then the prefix, then any suffix. What is left in the middle is the root. Try it in the lab.' },
      {
        lab: {
          title: 'The timetable and the signs',
          at: 2,
          intro: 'Come over to the train compartment. Kostya has the timetable and a few signs. Take each word apart before you translate it.',
          steps: [
            { do: 'Read the timetable on the wall', see: 'Расписание поездов. Рас- plus пис- plus -ание: “a writing out,” a thing written out in order. Kostya taps it: a schedule is just a plan written down.' },
            {
              do: 'Read the sign over the door: ВЫХОД',
              ask: 'What does вы- add to ход?',
              replies: ['out', 'in', 'over'],
              right: 0,
              why: 'Вы- means out. Выход is the out-going, the exit. The opposite sign is ВХОД, with в-, in.',
            },
            {
              do: 'Listen to Kostya: «Поезд уходит в шесть»',
              ask: 'What does the prefix у- do here?',
              replies: ['away: the train leaves', 'toward: the train arrives', 'through: it passes'],
              right: 0,
              why: 'Ходит is goes. У- adds away, so уходит means goes away: leaves. Arriving is приходит, with при-, toward.',
            },
            { do: 'Read the card in the window: ПОДПИСЬ', see: 'Под- under, пис write: a signature, the writing under a paper. It is the same shape as the English subscribe, which is why it feels familiar.' },
            {
              do: 'Kostya says: «Он писатель»',
              ask: 'What is he?',
              replies: ['A writer', 'A reader', 'A teacher'],
              right: 0,
              why: 'Писатель is пис- plus -тель: a person who writes. A reader is читатель and a teacher is учитель.',
            },
          ],
          record: 'Pick three new words from today. Write each as prefix + root + ending, and your guess at its meaning.',
          after: 'You took every word apart without a dictionary. That is the skill.',
        },
      },
      { translate: { ask: 'Write in Russian: He is a writer.', accept: ['Он писатель', 'Он — писатель', 'on pisatel', 'on pisatel\''], hint: 'Он + пис- + -тель.' } },
      { translate: { ask: 'Write in Russian: Please sign here.', accept: ['Подпишите здесь, пожалуйста', 'Подпишите здесь', 'Пожалуйста, подпишите здесь', 'podpishite zdes pozhaluysta', 'podpishite zdes', 'pozhaluysta podpishite zdes'], hint: 'Под- + писать in the polite command, then здесь.' } },
      { speak: { text: 'Запишите мой номер, пожалуйста.', say: 'zah-pee-SHEE-tyeh moy NOH-myer pah-ZHAH-loo-stah', means: 'Please write down my number.' } },
      {
        listen: {
          text: 'Подпишите здесь.',
          ask: 'What does he want?',
          replies: ['Open the door', 'Sign here', 'Write down a number'],
          right: 1,
          why: 'Подпишите is the polite command from подписать: sign. Здесь means here. A number would be запишите, with за-, write down.',
        },
      },
      {
        note: {
          prompt: 'Take three words from today’s families and split each: prefix, root, ending, plus your guess at the meaning.',
          example: 'пере-пис-ка: re + write + noun ending: correspondence, writing back and forth.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A word is blocks: prefix, root, suffix, ending. The root carries the idea.',
      'Roots bend a little (пис-, пиш-, письм-) and prefixes steer them: описать, записать, переписать, подписать.',
      'The root ход builds the signs: вход, выход, переход, проход; при- and у- give приходить and уходить.',
      '-тель makes a person (писатель, читатель, учитель); -ание makes a result (описание, расписание).',
    ],
    words: [
      { term: 'корень', means: 'root', say: 'KOH-ryen’' },
      { term: 'приставка', means: 'prefix', say: 'pree-STAHF-kah' },
      { term: 'суффикс', means: 'suffix', say: 'SOO-fiks' },
      { term: 'писать', means: 'to write', say: 'pee-SAHT’' },
      { term: 'подпись', means: 'signature', say: 'POHD-pees’' },
      { term: 'описать', means: 'to describe (done)', say: 'ah-pee-SAHT’' },
      { term: 'записать', means: 'to write down (done)', say: 'zah-pee-SAHT’' },
      { term: 'расписание', means: 'timetable, schedule', say: 'rahs-pee-SAH-nee-yeh' },
      { term: 'писатель', means: 'writer', say: 'pee-SAH-tyel’' },
      { term: 'вход', means: 'entrance', say: 'fkhoht' },
      { term: 'выход', means: 'exit', say: 'VIH-khaht' },
      { term: 'переход', means: 'a crossing', say: 'pyeh-ryeh-KHOHT' },
    ],
    homework: {
      deed: 'Split ten long Russian words into prefix, root and ending',
      how: 'On a Russian news or shop site pick ten long words. For each, write prefix + root + suffix + ending, guess the meaning, then check your guess in Wiktionary. Which pieces came back again and again?',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ301-3',
    title: 'Handwriting and messages: cursive т, д, и; спс, пжл',
    minutes: 14,
    goals: [
      'Read the cursive forms of т, д, и and п in a short handwritten note',
      'Read common text-message shortcuts such as спс, пжл, прив and норм',
      'Understand a row of closing brackets and know when not to copy a shortcut',
    ],
    steps: [
      {
        say: 'Здравствуйте! Print is tidy, but people write by hand and by thumb. Today you learn to read both without panic.',
        board: {
          title: 'RUSS 301 · Lesson 3: Handwriting and messages',
          lines: [
            'Cursive: т looks like m, д like g, и like u',
            'Bars over and under keep letters apart',
            'Shortcuts: спс, пжл, прив, норм, кст',
            'A row of brackets is a smile',
          ],
        },
      },
      { say: 'You will meet this in real life: a note on a door, a form to fill in, a message from a friend. None of it is in print, so it all needs reading.' },
      { say: 'Most Russians write in cursive. Some letters change shape, and a few of them look like Latin letters that mean something else entirely.' },
      {
        say: 'The big four. The shapes are only roughly like these letters, but the likeness is how everyone learns them.',
        board: {
          title: 'Four cursive letters',
          lines: [
            'т looks like m        тут → “mym”',
            'д looks like g        да → “ga”',
            'и looks like u        и → “u”',
            'п looks like n        писать → “nucamb”',
            'Italic type does the same: т m, д g, и u, п n',
          ],
        },
      },
      { say: 'Careful: г sounds like g but does not look like it in cursive. It is д that wears the g shape.' },
      { say: 'And a row of т, и, ш, п, м is a fence of the same short strokes. That is why many people add a bar over т and a bar under ш, to tell them apart.' },
      { say: 'Read handwriting by shape, then by sense. Match the letters, then ask whether the word fits. Context is half of reading anyone’s handwriting.' },
      { phrase: { text: 'У вас красивый почерк.', say: 'oo vahs krah-SEE-vih POH-cherk', means: 'You have beautiful handwriting.' } },
      { phrase: { text: 'Пишите печатными буквами.', say: 'pee-SHEE-tyeh pyeh-CHAHT-nih-mee BOOK-vah-mee', means: 'Write in block letters. (the form’s instruction)' } },
      { speak: { text: 'У вас красивый почерк.', say: 'oo vahs krah-SEE-vih POH-cherk', means: 'You have beautiful handwriting.' } },
      {
        check: {
          ask: 'Which letter wears the shape of a Latin g in cursive?',
          replies: ['г', 'д', 'ц'],
          right: 1,
          why: 'Д is the one shaped like g. Г sounds like g, but that does not mean it looks like one. This trips up most beginners.',
        },
      },
      {
        say: 'Now messages. People type fast and shorten what they can. Many shortcuts clip the end of a word, or keep just its consonants.',
        board: {
          title: 'Shortcuts you will see',
          lines: [
            'спс = спасибо         thanks',
            'пжл, пжлст = пожалуйста   please / you’re welcome',
            'прив = привет        hi',
            'норм = нормально     fine, OK',
            'кст = кстати         by the way',
          ],
        },
      },
      {
        say: 'A few more. And the smile: a row of closing brackets is a smile, and the more of them, the bigger it is.',
        board: {
          title: 'More, and the smile',
          lines: [
            'щас = сейчас          right now',
            'чё = что             what (casual)',
            'СПб = Санкт-Петербург · “по мск” = Moscow time',
            'Привет!)))           hi, with a big smile',
            'ё is often typed as е: всё → все, берёт → берет',
          ],
        },
      },
      { say: 'Many people type without capitals or full stops. That is speed, not rudeness. One closing bracket is a gentle smile; an opening one, (, is a sad face.' },
      { say: 'Read these and enjoy them. In a formal message or to a stranger, write the whole word. A spelled-out «спасибо» is never wrong.' },
      { say: 'Time to say some of it. Notice that спасибо за чай uses за and the accusative: thanks for the tea. You can thank for anything the same way.' },
      { phrase: { text: 'Спасибо за чай!', say: 'spah-SEE-bah zah chai', means: 'Thanks for the tea!' } },
      { phrase: { text: 'Привет! Как дела?', say: 'pree-VYET kahk dee-LAH', means: 'Hi! How are you?' } },
      { speak: { text: 'Спасибо за чай!', say: 'spah-SEE-bah zah chai', means: 'Thanks for the tea!' } },
      { speak: { text: 'Нормально, спасибо.', say: 'nahr-MAHL’-nah, spah-SEE-bah', means: 'Fine, thanks.' } },
      {
        check: {
          ask: 'A friend texts «норм, а ты?». What is she saying?',
          replies: ['No, and you?', 'Fine, and you?', 'Normal? Who are you?'],
          right: 1,
          why: 'Норм is нормально, fine or OK, clipped short. А ты? is “and you?” in the friendly form. It is not a “no.”',
        },
      },
      {
        lab: {
          title: 'Lyudmila Petrovna’s notes',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna leaves her notes in a hurry. Read them as written, handwriting and texts both.',
          steps: [
            {
              do: 'Read the note under the samovar: it looks like “mym”',
              ask: 'Which word is it?',
              replies: ['тут — here', 'там — there', 'дом — house'],
              right: 0,
              why: 'Т looks like m and у like y, so тут is “mym.” Там would be “mam,” with an а in the middle. Check the middle letter, then check the sense.',
            },
            {
              do: 'Read the napkin: it looks like “nucamb”',
              ask: 'What is the word?',
              replies: ['писать — to write', 'пить — to drink', 'петь — to sing'],
              right: 0,
              why: 'N is п, u is и, c is с, a is а, m is т and b is ь: писать. Match every shape; пить is much shorter.',
            },
            {
              do: 'Read her text: «Спс за чай!)))»',
              ask: 'What does she mean?',
              replies: ['Thanks for the tea, with a big smile', 'Sorry about the tea', 'Where is the tea?'],
              right: 0,
              why: 'Спс is спасибо, за чай is “for the tea,” and the three brackets are a big smile.',
            },
            {
              do: 'Read her next text: «Прив! Щас буду, кст, купила варенье)»',
              ask: 'What does she say she bought?',
              replies: ['Tea', 'Jam', 'Bread'],
              right: 1,
              why: 'Прив is hi, щас is right now, кст is by the way, and купила варенье is “I bought jam.” You read the whole line from the shortcuts and your old words.',
            },
          ],
          record: 'Write a short message to a friend in Russian using one shortcut. Then write it again in full words.',
          after: 'Handwriting and texts are the Russian you will meet most. You can read both now.',
        },
      },
      { translate: { ask: 'Write in Russian: Thanks for the tea!', accept: ['Спасибо за чай', 'spasibo za chay', 'spasibo za chai'], hint: 'Спасибо + за + чай (the thing thanked for).' } },
      { translate: { ask: 'Write in Russian: Hi, how are you?', accept: ['Привет, как дела', 'Привет! Как дела?', 'privet kak dela', 'privet, kak dela'], hint: 'Привет, then как дела.' } },
      { speak: { text: 'Привет! Как дела?', say: 'pree-VYET kahk dee-LAH', means: 'Hi! How are you?' } },
      {
        listen: {
          text: 'Пишите печатными буквами.',
          ask: 'What does the form ask?',
          replies: ['Sign here', 'Write your age', 'Write in block letters'],
          right: 2,
          why: 'Печатными буквами is “in printed letters.” Forms ask for it so that your handwriting can be read: the same trouble as т, и and ш in a row.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you read a handwritten Russian word that looks like a row of m’s and u’s?',
          look: ['т', 'и', 'bar', 'letters', 'shape'],
          model: 'I would remember that cursive т looks like m, и looks like u, д like g and п like n, then match each shape to its sound and check that the word makes sense. Sometimes a bar over т or under ш helps tell letters apart.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cursive т looks like m, д like g, и like u and п like n. Г sounds like g but is not the g shape.',
      'A bar over т and under ш keeps a row of short strokes readable.',
      'Messages shorten words: спс, пжл, прив, норм, кст, щас, чё. Read them freely; write the whole word when it is formal.',
      'A row of closing brackets is a smile: more brackets, bigger smile.',
    ],
    words: [
      { term: 'почерк', means: 'handwriting', say: 'POH-cherk' },
      { term: 'буква', means: 'letter (of the alphabet)', say: 'BOOK-vah' },
      { term: 'печатный', means: 'printed, in block letters', say: 'pyeh-CHAHT-nih-y' },
      { term: 'записка', means: 'a note', say: 'zah-PEES-kah' },
      { term: 'сообщение', means: 'message', say: 'sah-ahp-SHEH-nee-yeh' },
      { term: 'спасибо', means: 'thank you (спс)', say: 'spah-SEE-bah' },
      { term: 'пожалуйста', means: 'please; you’re welcome (пжл)', say: 'pah-ZHAH-loo-stah' },
      { term: 'привет', means: 'hi (прив)', say: 'pree-VYET' },
      { term: 'нормально', means: 'fine, OK (норм)', say: 'nahr-MAHL’-nah' },
      { term: 'кстати', means: 'by the way (кст)', say: 'KSTAH-tee' },
      { term: 'сейчас', means: 'now (щас, informal)', say: 'see-CHAHS' },
    ],
    homework: {
      deed: 'Write ten words in cursive and read ten more',
      how: 'Write ten Russian words by hand in cursive: тут, да, писать and seven of your own. Then find a handwritten sample online (search “русский рукописный текст”) and read ten words from it. Check any word you cannot read.',
      link: 'https://en.wikipedia.org/wiki/Russian_alphabet',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ301-4',
    title: 'A menu, a headline and eight lines of Pushkin',
    minutes: 14,
    goals: [
      'Read a Russian menu line by finding its dish and its little preposition',
      'Read a news headline: who did what, and where',
      'Read eight lines of Pushkin and name the case of the key words',
    ],
    steps: [
      {
        say: 'Last lesson of the unit, and the best one. You read three real things today: a menu, a headline and a poem. I brought tea for the third.',
        board: {
          title: 'RUSS 301 · Lesson 4: Real texts',
          lines: [
            'A menu: dish + с / из / в / без',
            'A headline: the past for news, no “is”, a label and a colon',
            'Pushkin: free word order, endings hold it together',
          ],
        },
      },
      { say: 'The method is the same for all three. Find the plain nominative noun. Then read each ending. Then guess any long word from its pieces.' },
      { say: 'A menu first. Its sections are Закуски, starters; Супы, soups; Горячие блюда, hot dishes; Десерты, desserts; and Напитки, drinks.' },
      { say: 'You may also see компот, a sweet drink of stewed fruit, and квас, a drink brewed from bread. Both are everyday drinks, not exotic ones.' },
      {
        say: 'The little phrase uses the prepositions you know. Watch the case after each. It tells you what goes with what.',
        board: {
          title: 'How a menu line works',
          lines: [
            'Блины со сметаной — with sour cream (с + instrumental)',
            'Суп из грибов — made from mushrooms (из + genitive)',
            'Курица в соусе — in a sauce (в + prepositional)',
            'Чай без сахара — without sugar (без + genitive)',
          ],
        },
      },
      { phrase: { text: 'Борщ со сметаной.', say: 'borshch sah smee-TAH-noy', means: 'Borscht with sour cream.' } },
      { phrase: { text: 'Пельмени с мясом.', say: 'pyel-MYEH-nee s MYAH-sahm', means: 'Dumplings with meat.' } },
      { phrase: { text: 'Что вы порекомендуете?', say: 'shtoh vih pah-ryeh-kah-myen-DOO-yeh-tyeh', means: 'What do you recommend?' } },
      { phrase: { text: 'Счёт, пожалуйста.', say: 'shchyot pah-ZHAH-loo-stah', means: 'The bill, please.' } },
      { speak: { text: 'Борщ со сметаной.', say: 'borshch sah smee-TAH-noy', means: 'Borscht with sour cream.' } },
      { speak: { text: 'Что вы порекомендуете?', say: 'shtoh vih pah-ryeh-kah-myen-DOO-yeh-tyeh', means: 'What do you recommend?' } },
      {
        check: {
          ask: 'You read «Салат с курицей». What do you get?',
          replies: ['Salad with chicken', 'Chicken made from salad', 'Salad without chicken'],
          right: 0,
          why: 'С asks for the instrumental, and курицей ends in -ей: with chicken. Without chicken would be без курицы, with без and the genitive.',
        },
      },
      {
        say: 'Now a headline. News writers pack a story into one line, so the grammar has to carry everything.',
        board: {
          title: 'Two headlines',
          lines: [
            'В Москве открылась новая станция метро',
            'A new metro station opened in Moscow.',
            'Погода: сегодня в Петербурге дождь',
            'Weather: rain in Petersburg today.',
            'News often uses the past; Russian drops the present “is”.',
          ],
        },
      },
      { say: 'В Москве is “in Moscow.” Открылась is past and feminine, to agree with станция, the doer.' },
      { say: 'In the second line the colon only labels the topic. There is no verb: Russian leaves out the present “is.”' },
      {
        check: {
          ask: '«Школьники из Казани победили на олимпиаде». Where did they win?',
          replies: ['At an olympiad', 'In Kazan', 'In a school'],
          right: 0,
          why: 'На олимпиаде is “at the olympiad” (на + prepositional). Из Казани means they are from Kazan (из + genitive), not that they won there.',
        },
      },
      {
        listen: {
          text: 'В Москве открылась новая станция метро.',
          ask: 'What is the news?',
          replies: ['A metro station closed in Moscow', 'Moscow has a new school', 'A new metro station opened in Moscow'],
          right: 2,
          why: 'Открылась is opened, and the doer, станция, is the nominative: a new station. В Москве puts it in Moscow.',
        },
      },
      {
        say: 'Now the poem. Alexander Pushkin wrote «Я помню чудное мгновенье» in 1825. Every Russian schoolchild knows it. Here are its first eight lines.',
        board: {
          title: 'Pushkin, lines 1–4',
          lines: [
            'Я помню чудное мгновенье:',
            'Передо мной явилась ты,',
            'Как мимолётное виденье,',
            'Как гений чистой красоты.',
          ],
        },
      },
      {
        say: 'The next four. Notice the rhymes: ты and красоты, ты and суеты. And notice how loosely the words are placed.',
        board: {
          title: 'Pushkin, lines 5–8',
          lines: [
            'В томленьях грусти безнадёжной,',
            'В тревогах шумной суеты,',
            'Звучал мне долго голос нежный',
            'И снились милые черты.',
          ],
        },
      },
      { say: 'Say it two lines at a time. Poetry is made to be heard: lines two, four, six and eight all rhyme on -ты: ты, красоты, суеты, черты.' },
      { phrase: { text: 'Я помню чудное мгновенье: Передо мной явилась ты,', say: 'ya POHM-nyoo CHOOD-nah-yeh mgnah-VYEN-yeh. PYEH-ryeh-dah mnoy yah-VEE-lahs’ tih', means: 'I remember a wondrous moment: you appeared before me,' } },
      { phrase: { text: 'Как мимолётное виденье, Как гений чистой красоты.', say: 'kahk mee-mah-LYOHT-nah-yeh VEE-dyen-yeh, kahk GYEH-nee CHEES-toy krah-sah-TIH', means: 'like a fleeting vision, like a spirit of pure beauty.' } },
      { phrase: { text: 'В томленьях грусти безнадёжной, В тревогах шумной суеты,', say: 'v tah-MLYEN-yakh GROO-stee byez-nah-DYOZH-noy, v tryeh-VOH-gakh SHOOM-noy soo-yeh-TIH', means: 'In the languor of hopeless sadness, in the cares of noisy bustle,' } },
      { phrase: { text: 'Звучал мне долго голос нежный И снились милые черты.', say: 'zvoo-CHAHL mnyeh DOHL-gah GOH-lahs NYEZH-nih. ee SNEE-lees’ MEE-lih-yeh chyer-TIH', means: 'a gentle voice sounded in me a long time, and dear features came in dreams.' } },
      { speak: { text: 'Я помню чудное мгновенье: Передо мной явилась ты,', say: 'ya POHM-nyoo CHOOD-nah-yeh mgnah-VYEN-yeh. PYEH-ryeh-dah mnoy yah-VEE-lahs’ tih', means: 'I remember a wondrous moment: you appeared before me,' } },
      { speak: { text: 'Как мимолётное виденье, Как гений чистой красоты.', say: 'kahk mee-mah-LYOHT-nah-yeh VEE-dyen-yeh, kahk GYEH-nee CHEES-toy krah-sah-TIH', means: 'like a fleeting vision, like a spirit of pure beauty.' } },
      {
        say: 'Now read the grammar inside the verse. Poets scramble the order, and you only have the endings to hold the sentence together.',
        board: {
          title: 'Cases inside the poem',
          lines: [
            'Передо мной явилась ты — ты is the doer; мной, instrumental',
            'Звучал мне долго голос нежный — голос is the doer; мне, dative',
            'И снились милые черты — черты, nominative plural, is the doer',
            'гений чистой красоты — “a spirit of pure beauty” (genitive)',
          ],
        },
      },
      {
        check: {
          ask: 'In «Звучал мне долго голос нежный», what sounded for a long time?',
          replies: ['A noisy crowd', 'A friend', 'A gentle voice'],
          right: 2,
          why: 'Голос нежный is the doer: the nominative “gentle voice.” Мне is the dative: it sounded to me, in me. Poets put the doer almost last, and the endings still say who did what.',
        },
      },
      { say: 'Back to the samovar. Lyudmila Petrovna keeps a menu card there and, framed on the wall, the same poem. Read both just as you did.' },
      {
        lab: {
          title: 'The menu card and the framed poem',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has a menu card, and a poem framed on the wall. Read what is written.',
          steps: [
            {
              do: 'Read the soup line: «Суп из грибов»',
              ask: 'What is it?',
              replies: ['Mushroom soup', 'Soup for mushrooms', 'Soup without mushrooms'],
              right: 0,
              why: 'Из asks for the genitive: soup made from mushrooms. Грибов is the genitive plural of грибы. Without would be без грибов.',
            },
            {
              do: 'Read the main-course line: «Курица в сливочном соусе»',
              ask: 'How is the chicken served?',
              replies: ['Chicken without sauce', 'Chicken for the cream', 'Chicken in a cream sauce'],
              right: 2,
              why: 'Сливочном comes from сливки, cream. В asks for the prepositional here (where?), so в соусе is “in a sauce.” It is a creamy sauce.',
            },
            {
              do: 'Read the drinks line: «Чай с лимоном, без сахара»',
              ask: 'How do you get the tea?',
              replies: ['With lemon, without sugar', 'With sugar, without lemon', 'Without either'],
              right: 0,
              why: 'С лимоном is with lemon (instrumental). Без сахара is without sugar (genitive). Read each little word with its case.',
            },
            {
              do: 'Read line 4 of the framed poem: «Как гений чистой красоты»',
              ask: 'Which is the English?',
              replies: ['Like a spirit of pure beauty', 'Like a pure genius with beauty', 'Like pure beauty for a genius'],
              right: 0,
              why: 'Чистой красоты are both genitive feminine: “of pure beauty.” The genitive after гений is the same “of” you saw on the board. Гений here is a spirit or guardian.',
            },
          ],
          record: 'Write what you saw: one menu line, in English, with the case of its last noun.',
          after: 'A menu, a headline and a poem. Real texts, and all three opened with the same keys.',
        },
      },
      { translate: { ask: 'Write in Russian: The bill, please.', accept: ['Счёт, пожалуйста', 'Счёт пожалуйста', 'schyot pozhaluysta', 'shchyot pozhaluysta', 'schet pozhaluysta', 'shchet pozhaluysta'], hint: 'Счёт, then the polite word.' } },
      { translate: { ask: 'Write in Russian: Pancakes with sour cream.', accept: ['Блины со сметаной', 'bliny so smetanoy'], hint: 'Блины + со (с before см) + сметаной.' } },
      {
        note: {
          prompt: 'Pick a real menu line or headline in Russian. Write it, an English meaning, and the case of its last noun.',
          example: 'Борщ со сметаной: borscht with sour cream; сметаной is instrumental, after со.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A menu line is a dish plus a little phrase: со сметаной, из грибов, в соусе, без сахара. Read the preposition with its case.',
      'Headlines often use the past for news, put a label before a colon, and leave out the present “is”.',
      'In verse, the doer can come last: голос нежный, черты. The endings still say who did what.',
      'One method reads all three: find the nominative, read each ending, and guess long words from their parts.',
    ],
    words: [
      { term: 'меню', means: 'menu', say: 'myeh-NYOO' },
      { term: 'закуски', means: 'starters', say: 'zah-KOOS-kee' },
      { term: 'блины', means: 'pancakes (thin, like crêpes)', say: 'blee-NIH' },
      { term: 'сметана', means: 'sour cream', say: 'smee-TAH-nah' },
      { term: 'счёт', means: 'the bill', say: 'shchyot' },
      { term: 'заголовок', means: 'headline', say: 'zah-gah-LOH-vahk' },
      { term: 'стихотворение', means: 'poem', say: 'stee-khah-tvah-RYEH-nee-yeh' },
      { term: 'строка', means: 'a line (of verse)', say: 'strah-KAH' },
      { term: 'рифма', means: 'rhyme', say: 'REEF-mah' },
      { term: 'мгновенье', means: 'a moment', say: 'mgnah-VYEN-yeh' },
      { term: 'красота', means: 'beauty', say: 'krah-sah-TAH' },
      { term: 'голос', means: 'voice', say: 'GOH-lahs' },
    ],
    homework: {
      deed: 'Read a real Russian menu and a headline, then learn four lines of Pushkin',
      how: 'Find a restaurant menu or a news page in Russian online. Read ten lines: write each in English and the case of its last noun. Then copy the first four lines of Pushkin’s poem by hand and say them aloud three times.',
      link: 'https://ru.wikisource.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'russ301-5',
    title: 'Adjectives follow their nouns: новую книгу, в новой школе',
    minutes: 12,
    goals: [
      'Match an adjective to its noun by gender, number and case',
      'Read the feminine, masculine and neuter adjective endings in the singular',
      'Catch the three usual slips: false pairing, living objects, and -ой',
    ],
    steps: [
      {
        say: 'Здравствуйте. In unit one you read the cases on nouns. Real sentences also carry adjectives, and they change too. Today you practice on them.',
        board: {
          title: 'RUSS 301 · Lesson 5: Adjectives in the cases',
          lines: [
            'The adjective copies its noun: gender, number, case',
            'новая книга, новую книгу, о новой книге',
            'новый стол, нового брата, в новом доме',
            'Read the noun first, then check the pair',
          ],
        },
      },
      { say: 'Russian has no word like “the” or “a,” so the adjective ending does extra work. It tells you which noun it belongs to, and what that noun is doing.' },
      {
        say: 'Feminine first. You know -ая in the dictionary form. Watch what happens to it. The accusative is -ую, and four cases share -ой.',
        board: {
          title: 'A feminine pair: новая книга',
          lines: [
            'nominative: новая книга · accusative: новую книгу',
            'genitive: новой книги · dative: новой книге',
            'instrumental: новой книгой · prepositional: о новой книге',
            'One ending, -ой, in four cases: the noun helps you choose',
          ],
        },
      },
      { say: 'Say it aloud: новая, новую, новой. The vowel before the last letter is your clue: -а- is the doer, -у- the thing acted on, -о- most of the rest.' },
      { say: 'That -ой is the first trap. After о it is prepositional, after с instrumental, after без or из genitive. The little word decides.' },
      {
        check: {
          ask: 'In «Мы говорим о новой школе», which case is новой школе?',
          replies: ['Prepositional, after о', 'Instrumental, with', 'Nominative, the doer'],
          right: 0,
          why: 'О (about) always asks for the prepositional. Новой is -ой, which several cases share, so the preposition decides. Without it, the doer would be новая школа.',
        },
      },
      {
        say: 'Masculine and neuter. Dictionary form -ый or -ой, then -ого for the genitive, -ому for the dative, -ым and -ом after that.',
        board: {
          title: 'Masculine and neuter',
          lines: [
            'новый стол · нового стола · новому столу',
            'новым столом · о новом столе',
            'Living: вижу нового брата (accusative = genitive)',
            'Neuter: новое окно · в новом окне',
          ],
        },
      },
      { say: 'Second trap, from lesson one: a living masculine object takes the genitive shape on both words, нового брата, but новый стол.' },
      { phrase: { text: 'Я читаю новую книгу.', say: 'ya chee-TAH-yoo NOH-voo-yoo KNEE-goo', means: 'I am reading a new book.' } },
      { phrase: { text: 'Мы живём в новом доме.', say: 'mih zhih-VYOM v NOH-vahm DOH-myeh', means: 'We live in a new house.' } },
      { phrase: { text: 'Я иду к старому другу.', say: 'ya ee-DOO k STAH-rah-moo DROO-goo', means: 'I am going to see an old friend.' } },
      { phrase: { text: 'Она говорит о новой учительнице.', say: 'ah-NAH gah-vah-REET ah NOH-voy oo-CHEE-tyel’-nee-tseh', means: 'She is talking about the new teacher.' } },
      { say: 'Look at к старому другу. К asks for the dative, so both words wear dative endings, -ому and -у. A pair always moves together.' },
      { speak: { text: 'Я читаю новую книгу.', say: 'ya chee-TAH-yoo NOH-voo-yoo KNEE-goo', means: 'I am reading a new book.' } },
      { speak: { text: 'Мы живём в новом доме.', say: 'mih zhih-VYOM v NOH-vahm DOH-myeh', means: 'We live in a new house.' } },
      { speak: { text: 'Я иду к старому другу.', say: 'ya ee-DOO k STAH-rah-moo DROO-goo', means: 'I am going to see an old friend.' } },
      { say: 'You said them well if every adjective ending matched its noun. If one did not, say the pair again, slowly, noun first.' },
      {
        check: {
          ask: 'Why is it «Я люблю старого друга» but «Я люблю старый дом»?',
          replies: ['Друг is living, so the object takes the genitive shape', 'Друг is feminine', 'Дом is plural'],
          right: 0,
          why: 'Друг is a living masculine, so its accusative looks like the genitive, and its adjective follows: старого друга. Дом is not living, so the accusative looks like the nominative.',
        },
      },
      {
        say: 'Third trap: pairing an adjective with the nearest noun. Always test the pair: gender, number and case must all agree. Here is a quick test card.',
        board: {
          title: 'Test the pair',
          lines: [
            'большой дом брата — big house, or big brother?',
            'большой is masculine, nominative: it fits дом',
            'брата is genitive: “the brother’s house”',
            'Mismatch means look again; the ending tells you',
          ],
        },
      },
      { say: 'Labels are the best practice: short, real and full of pairs. Let us go and read a whole shelf of them.' },
      {
        lab: {
          title: 'The pantry shelf',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has labeled her pantry shelf by hand. Read each label, adjectives and all.',
          steps: [
            {
              do: 'Read the jar: «Варенье из чёрной смородины»',
              ask: 'What kind of jam is it?',
              replies: ['Black currant jam', 'Jam for black currants', 'Black tea with jam'],
              right: 0,
              why: 'Из asks for the genitive: made from. Чёрной смородины are both genitive feminine, with -ой and -ы. Чёрной agrees with смородины.',
            },
            {
              do: 'Read the honey: «Мёд от местного пчеловода»',
              ask: 'Where is the honey from?',
              replies: ['A local beekeeper', 'For a local beekeeper', 'With a local beekeeper'],
              right: 0,
              why: 'От asks for the genitive: from. Местного пчеловода are both genitive masculine, with -ого and -а. They agree.',
            },
            { do: 'Read the shelf sign: «Чай в красивых стаканах»', see: 'В with the prepositional plural, -ах, and красивых matching it with -ых: tea in beautiful glasses. The adjective copies number and case as well as gender.' },
            {
              do: 'Read the gift tag: «Подарок для хорошей хозяйки»',
              ask: 'Who is the gift for?',
              replies: ['A good hostess', 'From a good hostess', 'About a good hostess'],
              right: 0,
              why: 'Для asks for the genitive: for. Хорошей хозяйки are both genitive feminine. The -ой ending here is the genitive, not the nominative хорошая.',
            },
          ],
          record: 'Pick one label and write it in English, then name the case of its adjective.',
          after: 'Adjectives are the same as nouns, with the same endings to read. You can check any pair now.',
        },
      },
      { say: 'Now you write. Choose the noun’s case first, then give the adjective the ending that matches it.' },
      { translate: { ask: 'Write in Russian: I am reading a new book.', accept: ['Я читаю новую книгу', 'ya chitayu novuyu knigu'], hint: 'Я читаю + новую книгу (-ую, -у).' } },
      { translate: { ask: 'Write in Russian: We live in a new house.', accept: ['Мы живём в новом доме', 'Мы живем в новом доме', 'my zhivyom v novom dome', 'my zhivem v novom dome'], hint: 'Мы живём + в + новом доме.' } },
      {
        listen: {
          text: 'Он пишет письмо старому другу.',
          ask: 'Who is getting the letter?',
          replies: ['An old friend', 'An old teacher', 'An old brother'],
          right: 0,
          why: 'Старому другу has -ому and -у: the dative, to an old friend. Он is the writer and письмо is the thing written.',
        },
      },
      { say: 'Pairs are the skeleton of a sentence. Spot them and half of it is read before you reach the verb.' },
      {
        note: {
          prompt: 'Write two noun-and-adjective pairs from today, with the case of each and the ending that gave it away.',
          example: 'новой школе: prepositional (after о), -ой and -е.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An adjective copies its noun’s gender, number and case, so the ending tells you which noun it belongs to.',
      'Feminine: новая, новую, новой. Masculine: новый, нового, новому, новым, новом. Neuter: новое.',
      'Three slips: reading -ой as a nominative, forgetting the living object’s genitive shape, pairing with the nearest noun.',
    ],
    words: [
      { term: 'новый', means: 'new', say: 'NOH-vih-y' },
      { term: 'старый', means: 'old', say: 'STAH-rih-y' },
      { term: 'большой', means: 'big', say: 'bahl’-SHOY' },
      { term: 'красивый', means: 'beautiful', say: 'krah-SEE-vih-y' },
      { term: 'хороший', means: 'good', say: 'khah-ROH-shee-y' },
      { term: 'чёрный', means: 'black', say: 'CHYOR-nih-y' },
      { term: 'варенье', means: 'jam', say: 'vah-RYEN’-yeh' },
      { term: 'смородина', means: 'currant', say: 'smah-ROH-dee-nah' },
      { term: 'учительница', means: 'a woman teacher', say: 'oo-CHEE-tyel’-nee-tsah' },
      { term: 'хозяйка', means: 'hostess, woman of the house', say: 'khah-ZYAI-kah' },
    ],
    homework: {
      deed: 'Pair and label eight adjectives and nouns in real Russian text',
      how: '1) Open a Russian page (a Russian Wikipedia article about a city works). 2) Copy eight phrases that hold an adjective and a noun. 3) For each, write the noun’s gender and case and the ending of the adjective. 4) Circle any pair you doubt and look the noun up on Wiktionary, whose declension table shows every case. 5) Save the list to show.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'russ301-6',
    title: 'Plurals in every case: друзья, с друзьями, о друзьях',
    minutes: 12,
    goals: [
      'Read the plural endings in all six cases: -ы, -ов, -ам, -ами, -ах',
      'Tell a living plural object from a thing, and read plural adjectives',
      'Spot the masculine plurals in -а that trick readers: поезда, дома',
    ],
    steps: [
      {
        say: 'Hello again. Everything so far was one thing at a time. Real texts are full of friends, books and tickets, so today is the plural.',
        board: {
          title: 'RUSS 301 · Lesson 6: Plurals in the cases',
          lines: [
            'Plural: -ы, -и, -а, -я in the nominative',
            'книги, столы, друзья',
            'Then one set of endings per case',
            'The plural has less to remember than the singular',
          ],
        },
      },
      { say: 'The good news: the dative, instrumental and prepositional plural do not care about gender. They are the same for every noun. Learn them once.' },
      {
        say: 'Here is the whole set, on three nouns. The first and the last three are the ones to burn in.',
        board: {
          title: 'Plural in all cases',
          lines: [
            'nom: столы · книги · друзья',
            'gen: столов · книг · друзей',
            'dat: столам · книгам · друзьям',
            'instr: столами · книгами · друзьями',
            'prep: о столах · о книгах · о друзьях',
          ],
        },
      },
      { say: 'The genitive plural is the odd one: -ов, -ей, or no ending at all. So книг and друзей and столов all say “of several.”' },
      {
        say: 'And the accusative plural, with the same rule you know: a thing looks like the nominative, a living being looks like the genitive.',
        board: {
          title: 'Accusative plural',
          lines: [
            'things: читаю книги, вижу столы (as nominative)',
            'living: вижу друзей (as genitive)',
            'Adjectives: новые книги · новых друзей',
            'Plural adjective: -ые, -ых, -ым, -ыми, -ых',
          ],
        },
      },
      {
        check: {
          ask: 'Which one means “with the books”?',
          replies: ['с книгой', 'с книгами', 'с книгам'],
          right: 1,
          why: 'С asks for the instrumental, and the instrumental plural ends in -ами: книгами. С книгой is the singular and с книгам would be a dative form.',
        },
      },
      { phrase: { text: 'У меня много друзей.', say: 'oo mee-NYA MNOH-gah droo-ZEY', means: 'I have many friends.' } },
      { phrase: { text: 'Я пью чай с друзьями.', say: 'ya pyoo chai s droo-ZYA-mee', means: 'I drink tea with my friends.' } },
      { phrase: { text: 'Мы говорим о новых книгах.', say: 'mih gah-vah-REEM ah NOH-vihkh KNEE-gakh', means: 'We are talking about new books.' } },
      { phrase: { text: 'Я иду в гости к друзьям.', say: 'ya ee-DOO v GOH-stee k droo-ZYAM', means: 'I am going to visit my friends.' } },
      { say: 'Notice много takes the genitive plural: много друзей. And нет does too: нет билетов, no tickets. A quantity word asks for the “of” case.' },
      { say: 'Say them aloud: книгам, книгами, книгах. Keep the endings -ам, -ами and -ах in your ear: they are the same for every noun.' },
      { speak: { text: 'У меня много друзей.', say: 'oo mee-NYA MNOH-gah droo-ZEY', means: 'I have many friends.' } },
      { speak: { text: 'Я пью чай с друзьями.', say: 'ya pyoo chai s droo-ZYA-mee', means: 'I drink tea with my friends.' } },
      { speak: { text: 'Я иду в гости к друзьям.', say: 'ya ee-DOO v GOH-stee k droo-ZYAM', means: 'I am going to visit my friends.' } },
      { say: 'Good. Notice that the stress often moves in the plural: друг, but друзья. When you are unsure, check a dictionary.' },
      {
        check: {
          ask: '«Я иду к друзьям». What does к друзьям say?',
          replies: ['Going to my friends', 'Going with my friends', 'Going from my friends'],
          right: 0,
          why: 'К asks for the dative, and друзьям is the dative plural: to the friends. With friends would be с друзьями and from friends от друзей.',
        },
      },
      {
        say: 'One more classic trap: some masculine nouns make the plural in -а, not столы but поезда, дома, города. It looks like a genitive singular.',
        board: {
          title: 'The -а plural',
          lines: [
            'поезд, поезда (one train, trains)',
            'дом, дома · город, города · учитель, учителя',
            'Same shape as the genitive singular: поезда',
            'Context decides: Поезда идут. = The trains run.',
          ],
        },
      },
      { say: 'Kostya’s compartment has plurals everywhere: seats, tickets, trains. Walk over and read what is on the wall.' },
      {
        lab: {
          title: 'Kostya’s compartment',
          at: 2,
          intro: 'Come to the train compartment. Kostya has a timetable and a notice on the wall. Read them in the plural.',
          steps: [
            {
              do: 'Read the notice: «В вагоне нет свободных мест»',
              ask: 'What does it say?',
              replies: ['There are no free seats in the car', 'There are many free seats in the car', 'Free seats are in the car'],
              right: 0,
              why: 'Нет asks for the genitive plural. Свободных мест are both genitive plural: no free seats. Вагон is a railway car.',
            },
            {
              do: 'Listen to Kostya: «Я еду к друзьям в Казань»',
              ask: 'Where is he going?',
              replies: ['To see his friends in Kazan', 'Away from his friends in Kazan', 'With his friends to Kazan'],
              right: 0,
              why: 'К друзьям is the dative plural: to the friends. В Казань with the accusative says where to.',
            },
            { do: 'Read the timetable: «Поезда до Москвы идут каждый час»', see: 'Поезда is the nominative plural of поезд, an -а plural: the trains. «До Москвы» is the genitive, as до asks. Trains to Moscow run every hour.' },
            {
              do: 'Read the ticket window sign: «Билетов нет»',
              ask: 'Which case is билетов?',
              replies: ['Genitive plural', 'Dative plural', 'Prepositional plural'],
              right: 0,
              why: 'Нет asks for the genitive, and -ов is a masculine genitive plural. “No tickets” is what the sign says.',
            },
          ],
          record: 'Write one plural phrase from the compartment and the case you found.',
          after: 'The plural runs on a handful of endings, and now you can read them.',
        },
      },
      { say: 'Writing the plural is harder than reading it, so go slowly: pick the case first, then add its ending.' },
      { say: 'A reading tip: when you see -ов, -ей, or a bare noun after много or нет, the “of several” case is on duty.' },
      { translate: { ask: 'Write in Russian: I have many friends.', accept: ['У меня много друзей', 'u menya mnogo druzey', 'u menya mnogo druzei'], hint: 'У меня + много + друзей (genitive plural).' } },
      { translate: { ask: 'Write in Russian: We are talking about new books.', accept: ['Мы говорим о новых книгах', 'my govorim o novykh knigakh', 'my govorim o novyh knigah'], hint: 'Мы говорим + о + новых книгах (-ых, -ах).' } },
      {
        listen: {
          text: 'Я читаю интересные книги.',
          ask: 'What does the speaker read?',
          replies: ['Interesting books', 'An interesting book', 'About interesting books'],
          right: 0,
          why: 'Интересные книги is the accusative plural of things, which looks like the nominative: -ые and -и. There is no preposition, so it is not “about.”',
        },
      },
      { say: 'Plural adjectives are easy: -ые, -ых, -ым, -ыми, -ых for every gender. Pair them with the noun as you did in the singular.' },
      {
        explain: {
          ask: 'In your own words: how do you tell the genitive plural from the others, and what does it mean?',
          look: ['genitive', 'plural', 'много', 'нет', 'of'],
          model: 'The genitive plural ends in -ов, -ей or nothing at all, like столов, друзей, книг. It is the “of several” case, and it comes after много, нет, без and у. The other plural cases have -ам, -ами, -ах for every noun.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plural cases: nominative -ы/-и, genitive -ов/-ей/none, dative -ам, instrumental -ами, prepositional -ах.',
      'The accusative plural is a thing’s nominative or a living being’s genitive: книги but друзей.',
      'Some masculine plurals end in -а: поезда, дома, города. Do not take them for a genitive.',
    ],
    words: [
      { term: 'друзья', means: 'friends', say: 'droo-ZYA' },
      { term: 'много', means: 'many, a lot of (+ genitive)', say: 'MNOH-gah' },
      { term: 'билет', means: 'ticket', say: 'bee-LYET' },
      { term: 'поезд', means: 'train', say: 'POH-yezd' },
      { term: 'вагон', means: 'railway car', say: 'vah-GOHN' },
      { term: 'место', means: 'seat, place', say: 'MYEH-stah' },
      { term: 'свободный', means: 'free, available', say: 'svah-BOHD-nih-y' },
      { term: 'гости', means: 'guests', say: 'GOH-stee' },
      { term: 'интересный', means: 'interesting', say: 'een-tee-RYES-nih-y' },
    ],
    homework: {
      deed: 'Make a plural chart for five nouns and use each in a sentence',
      how: '1) Pick five nouns from this class (книга, друг, билет, место, стол). 2) On Wiktionary, copy each noun’s plural forms in all six cases into a table. 3) Underline the ending in each. 4) Write one real sentence for each noun in the plural. 5) Photograph or save the page.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'russ301-7',
    title: 'Taking a long word apart: prefix, root, suffix, ending',
    minutes: 13,
    goals: [
      'Take apart a long word in four steps and guess its meaning',
      'Use the roots говор-, дел- and нос- with their prefixes',
      'Read words made with -ник and -чик and their prefix partners',
    ],
    steps: [
      {
        say: 'Здравствуйте. Last time you met пис- and the prefixes. Now you take words apart yourself, with a method you can use on a word you have never seen.',
        board: {
          title: 'RUSS 301 · Lesson 7: Taking a word apart',
          lines: [
            '1 Cut off the ending: -а, -и, -ть',
            '2 Peel off prefixes: пере-, до-, раз-, при-',
            '3 Find the root: говор-, дел-, нос-',
            '4 Look at the suffix: -ник, -чик, -тель',
          ],
        },
      },
      { say: 'Always go in that order, from the outside in. The root carries the idea, and everything else steers it. A long word is a short idea with parts on it.' },
      {
        say: 'First family: говор-, to speak. Watch the prefixes change the idea.',
        board: {
          title: 'The root говор- (speak)',
          lines: [
            'говорить — to speak',
            'разговор — a conversation',
            'договор — an agreement, a contract',
            'переговоры — negotiations (plural only)',
          ],
        },
      },
      { say: 'Look at договор: до- is “up to the point of.” An agreement is something talked over until it holds.' },
      {
        say: 'Second family: дел-, to do or make. Here the prefix changes how far the doing goes. You saw doing versus done in RUSS 201.',
        board: {
          title: 'The root дел- (do, make)',
          lines: [
            'делать — to do (doing) · сделать — to do (done)',
            'переделать — to redo',
            'доделать — to finish off',
            'пере- again · до- all the way to the end',
          ],
        },
      },
      {
        check: {
          ask: 'Using пере- (again) and дел-, what does «переделать» mean?',
          replies: ['To redo', 'To finish off', 'To carry away'],
          right: 0,
          why: 'Пере- means again or over, and дел- is do: to do over, to redo. Finishing off is доделать, with до-.',
        },
      },
      {
        say: 'Third family: нос-, to carry. The pairs here are irregular, so learn each pair as a pair. But the prefix idea is the same: in, out, away, over.',
        board: {
          title: 'The root нос- (carry)',
          lines: [
            'приносить / принести — to bring',
            'уносить / унести — to carry away',
            'выносить / вынести — to carry out',
            'переносить / перенести — to move (a date, or a thing)',
          ],
        },
      },
      { say: 'Pairs to learn: приносить and принести both mean bring. The first is the doing verb, the second the done one, like читать and прочитать.' },
      { phrase: { text: 'Принесите, пожалуйста, чай.', say: 'pree-nyeh-SEE-tyeh, pah-ZHAH-loo-stah, chai', means: 'Please bring the tea.' } },
      { phrase: { text: 'Мы перенесли встречу на завтра.', say: 'mih pyeh-ryeh-nyes-LEE FSTRYEH-choo nah ZAHF-trah', means: 'We moved the meeting to tomorrow.' } },
      { phrase: { text: 'Мне надо переделать работу.', say: 'mnyeh NAH-dah pyeh-ryeh-DYEH-laht’ rah-BOH-too', means: 'I need to redo the work.' } },
      { phrase: { text: 'Договор уже готов.', say: 'dah-gah-VOR oo-ZHEH gah-TOHF', means: 'The agreement is already ready.' } },
      {
        say: 'Now suffixes. -ник and -чик make a person or a thing tied to the root. -чик is common for a person who does a job, and -ник for tools and things.',
        board: {
          title: 'Suffixes -ник and -чик',
          lines: [
            'чайник — a kettle (чай + ник)',
            'учебник — a textbook · ученик — a pupil',
            'переводчик — a translator (перевод + чик)',
            'холодильник — a refrigerator (холод, cold)',
          ],
        },
      },
      { say: 'Notice принесите ends in -те: that is the polite request you met with пожалуйста. It comes from the done verb принести.' },
      { speak: { text: 'Принесите, пожалуйста, чай.', say: 'pree-nyeh-SEE-tyeh, pah-ZHAH-loo-stah, chai', means: 'Please bring the tea.' } },
      { speak: { text: 'У нас новый чайник.', say: 'oo nahs NOH-vih-y CHAI-neek', means: 'We have a new kettle.' } },
      { speak: { text: 'Мы перенесли встречу на завтра.', say: 'mih pyeh-ryeh-nyes-LEE FSTRYEH-choo nah ZAHF-trah', means: 'We moved the meeting to tomorrow.' } },
      {
        check: {
          ask: 'Which part of «переводчик» tells you it is a person who does the job?',
          replies: ['-чик', 'пере-', 'вод'],
          right: 0,
          why: 'The suffix -чик makes a doer, like in переводчик, a translator. Пере- is the prefix (across) and вод is part of the root перевод, translation.',
        },
      },
      { say: 'Now take cards apart at the table. Say each step out loud as you do it: ending, prefix, root, suffix.' },
      {
        lab: {
          title: 'The word cards',
          at: 0,
          intro: 'Come to the demonstration table. I have word cards, each a long word. Take them apart with the four steps.',
          steps: [
            {
              do: 'Turn over «разговор»',
              ask: 'Which part is the root?',
              replies: ['говор', 'раз', 'вор'],
              right: 0,
              why: 'Раз- is the prefix (apart, about), говор is the root, speak, and the word has no ending. A conversation is a speaking-about.',
            },
            {
              do: 'Turn over «переводчик»',
              ask: 'What does it mean?',
              replies: ['A translator', 'A place for translating', 'A book of translations'],
              right: 0,
              why: 'Перевод is translation, and -чик makes the person who does it: a translator. A place or a book would use other suffixes.',
            },
            { do: 'Turn over «холодильник»', see: 'Холод is cold, and the suffix makes a thing that does it: a refrigerator. You can guess it even if you have never seen the word. That is the point of the method.' },
            {
              do: 'Turn over «выносить мусор»',
              ask: 'What does the prefix вы- add to носить?',
              replies: ['Out: to carry out the trash', 'Back: to bring back the trash', 'Again: to redo the trash'],
              right: 0,
              why: 'Вы- is out, and носить is carry. Выносить мусор is to take out the trash. In the same way выход is the way out.',
            },
          ],
          record: 'Take apart one long word of your own and write its pieces.',
          after: 'Every word you take apart is two more you can read. Keep the four steps handy.',
        },
      },
      { say: 'When you write, build up instead of down: start from the root, then add the prefix and suffix you need.' },
      { translate: { ask: 'Write in Russian: Please bring tea.', accept: ['Принесите, пожалуйста, чай', 'Принесите чай, пожалуйста', 'Принесите чай', 'prinesite pozhaluysta chay', 'prinesite chay pozhaluysta'], hint: 'Принесите + пожалуйста + чай.' } },
      { translate: { ask: 'Write in Russian: We have a new kettle.', accept: ['У нас новый чайник', 'u nas novyy chaynik', 'u nas novyi chainik'], hint: 'У нас + новый чайник (nominative: it is there).' } },
      {
        listen: {
          text: 'Мы перенесли встречу на завтра.',
          ask: 'What happened to the meeting?',
          replies: ['It was moved to tomorrow', 'It was cancelled', 'It was held tomorrow'],
          right: 0,
          why: 'Перенесли is пере- (over) plus нести: moved to another time. На завтра is “for tomorrow.” It is not cancelled and not yet held.',
        },
      },
      { say: 'You will not find every word in a dictionary, but you can often find its parts. That is a reader’s superpower.' },
      {
        note: {
          prompt: 'Pick a long Russian word from a sign or a page. Write its pieces, your guess at its meaning, and then the dictionary’s.',
          example: 'переводчик: пере- + вод + -чик, a person who translates.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Four steps from the outside in: cut the ending, peel the prefixes, find the root, read the suffix.',
      'The root carries the idea: говор-, дел-, нос-. Prefixes steer it: пере- again, до- finish, раз- apart, вы- out.',
      '-чик and -тель make a person who does the job; -ник makes a tool or thing, like чайник.',
    ],
    words: [
      { term: 'разговор', means: 'conversation', say: 'rahz-gah-VOR' },
      { term: 'договор', means: 'agreement, contract', say: 'dah-gah-VOR' },
      { term: 'переговоры', means: 'negotiations', say: 'pyeh-ryeh-gah-VOH-rih' },
      { term: 'переделать', means: 'to redo', say: 'pyeh-ryeh-DYEH-laht’' },
      { term: 'принести', means: 'to bring (done)', say: 'pree-nyes-TEE' },
      { term: 'перенести', means: 'to move, to reschedule', say: 'pyeh-ryeh-nyes-TEE' },
      { term: 'переводчик', means: 'translator', say: 'pyeh-ryeh-VOHD-cheek' },
      { term: 'чайник', means: 'kettle', say: 'CHAI-neek' },
      { term: 'учебник', means: 'textbook', say: 'oo-CHEB-neek' },
      { term: 'холодильник', means: 'refrigerator', say: 'khah-lah-DEEL’-neek' },
    ],
    homework: {
      deed: 'Build a word-family chart for three roots and fifteen words',
      how: '1) Choose three roots from this lesson (говор-, дел-, нос-) or one of your own. 2) On Wiktionary, look up each root’s word and open its “Derived terms.” 3) Copy five words for each root into a table. 4) Cut each word into prefix, root, suffix and ending with slashes. 5) Add a guess and the true meaning. Save the table.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'russ301-8',
    title: 'Reading a real note and a chat thread, line by line',
    minutes: 12,
    goals: [
      'Decode cursive lookalike words by matching every shape and checking the sense',
      'Read a short note and a casual chat thread with its shortcuts',
      'Know what to write in full when the message is not casual',
    ],
    steps: [
      {
        say: 'Здравствуйте. In lesson three you learned the shapes. Today is practice with the things people actually leave and send: a note on a door, a chat.',
        board: {
          title: 'RUSS 301 · Lesson 8: Real notes and chats',
          lines: [
            'Match every shape, then check the sense',
            'A note is short: read it whole',
            'A chat is casual: read it as speech',
            'In formal writing, use whole words',
          ],
        },
      },
      { say: 'First a drill. I give you what a cursive word looks like in Latin letters, and you work out the Russian. Remember: т is m, д is g, и is u.' },
      {
        say: 'Four of them. Match each letter in turn, and then ask whether the word fits where you found it.',
        board: {
          title: 'Lookalike decoding',
          lines: [
            'nognucb → подпись (a signature)',
            'myga → туда (to there)',
            'numb → пить (to drink)',
            'gamb → дать (to give)',
          ],
        },
      },
      { say: 'Read letter by letter at first. A tired reader guesses from the first two shapes and gets fooled by look-alike words. Take the long way round.' },
      {
        check: {
          ask: 'A handwritten word looks like “myga”. Which is it?',
          replies: ['туда', 'тута', 'тумана'],
          right: 0,
          why: 'Т is m, у is y, д is g and а is a: туда, to there. Check the letters one by one, and the length. Тута and тумана do not match.',
        },
      },
      {
        say: 'Now a real note, stuck on a door. Short, no punctuation to speak of. Read it as it is.',
        board: {
          title: 'A note on a door',
          lines: [
            'Буду в 6.',
            'Ключ у соседки.',
            'Не звони, телефон сел.',
            'Спасибо!)',
          ],
        },
      },
      { say: 'Буду is “I will be,” and в 6 gives the time. Ключ у соседки: the key is with the neighbor, у plus the genitive. «Телефон сел»: my phone died.' },
      { phrase: { text: 'Ключ у соседки.', say: 'klyooch oo sah-SYET-kee', means: 'The key is with the neighbor.' } },
      { phrase: { text: 'Давай завтра в шесть!', say: 'dah-VAI ZAHF-trah f SHEST’', means: 'Let’s say tomorrow at six!' } },
      {
        say: 'Now a chat. Read it the way a friend would say it. The shortcuts from lesson three are all here, with two new ones.',
        board: {
          title: 'A chat thread',
          lines: [
            '— Прив! Ты щас где?',
            '— Дома) а ты?',
            '— Тоже. Кст, спс за вчера!',
            '— Пжл) Давай завтра в 6?',
            '— Ок. Мб в кафе?',
          ],
        },
      },
      { say: 'Дома is “at home.” Тоже is “me too.” Вчера is yesterday. Мб is “maybe,” ок is OK, давай is “let’s.” No capitals, hardly any full stops.' },
      {
        say: 'A few more you will see: др for a birthday, and the greeting that goes with it.',
        board: {
          title: 'More: др, мб, ок, ладно',
          lines: [
            'др = день рождения · С др! = Happy birthday!',
            'мб = может быть · ок = OK',
            'ладно = fine, all right · давай = let’s',
            'To a stranger or at work: write the whole word',
          ],
        },
      },
      { phrase: { text: 'С днём рождения!', say: 'z dnyom razh-DYEH-nee-ya', means: 'Happy birthday!' } },
      { phrase: { text: 'Может быть, в кафе?', say: 'MOH-zhet bit’ f kah-FEH', means: 'Maybe at a cafe?' } },
      { speak: { text: 'Ключ у соседки.', say: 'klyooch oo sah-SYET-kee', means: 'The key is with the neighbor.' } },
      { speak: { text: 'С днём рождения!', say: 'z dnyom razh-DYEH-nee-ya', means: 'Happy birthday!' } },
      { speak: { text: 'Давай завтра в шесть!', say: 'dah-VAI ZAHF-trah f SHEST’', means: 'Let’s say tomorrow at six!' } },
      {
        check: {
          ask: 'A friend texts «Мб в кафе?». What does she suggest?',
          replies: ['Maybe a cafe?', 'Mom is in a cafe', 'No cafe at all'],
          right: 0,
          why: 'Мб is clipped from может быть, “maybe.” The question mark and в кафе make it a suggestion: maybe at a cafe? It is not about a mother.',
        },
      },
      {
        lab: {
          title: 'Lyudmila Petrovna’s phone',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna left her notes and her phone. Read what she wrote, shortcuts and all.',
          steps: [
            {
              do: 'Read the note by the samovar: «Ключ у соседки, чай на столе»',
              ask: 'Where is the tea?',
              replies: ['On the table', 'In the cup', 'With the neighbor'],
              right: 0,
              why: 'На столе is “on the table” (на plus the prepositional). The key is with the neighbor, and the tea is on the table.',
            },
            {
              do: 'Read her text: «Пжл) Ок, давай завтра в 6»',
              ask: 'What is she saying?',
              replies: ['You’re welcome, OK, let’s say tomorrow at six', 'Please, no, not tomorrow', 'Sorry, I can’t come tomorrow'],
              right: 0,
              why: 'Пжл is пожалуйста, here “you’re welcome.” Ок is OK, давай завтра is “let’s say tomorrow,” and в 6 gives the time. The bracket is a smile.',
            },
            {
              do: 'Read her birthday text: «С др, Костя!)))»',
              ask: 'What does she say?',
              replies: ['Happy birthday, Kostya!', 'See you, Kostya!', 'Thanks, Kostya!'],
              right: 0,
              why: 'Др is день рождения. С др is С днём рождения, with a big smile in the brackets.',
            },
            { do: 'Read the end of her text: «мб в кафе, мне норм»', see: 'Мб is maybe and норм is fine: “maybe at a cafe, that works for me.” Мне норм is casual; to a boss you would write «Меня это устраивает» or a plain «Хорошо».' },
          ],
          record: 'Write a four-line chat in Russian using three shortcuts. Then rewrite it in whole words.',
          after: 'A door note, a chat, a birthday text: you read all of it with the same two habits, shapes first, then sense.',
        },
      },
      { say: 'Writing is the reverse of reading. Say the shortcut, then spell out the whole word to prove you know it.' },
      { say: 'A bracket after a word works like a smile at the end of a sentence. Two or three make it warmer.' },
      { translate: { ask: 'Write in Russian: Happy birthday!', accept: ['С днём рождения', 'С днем рождения', 's dnyom rozhdeniya', 's dnem rozhdeniya'], hint: 'С + днём рождения.' } },
      { translate: { ask: 'Write in Russian: The key is with the neighbor (a woman).', accept: ['Ключ у соседки', 'klyuch u sosedki'], hint: 'Ключ + у + соседки (genitive).' } },
      {
        listen: {
          text: 'Давай завтра в шесть.',
          ask: 'What is she suggesting?',
          replies: ['Tomorrow at six', 'Today at six', 'Tomorrow at three'],
          right: 0,
          why: 'Давай is “let’s,” завтра is tomorrow and в шесть is at six. It is a suggestion, not a statement.',
        },
      },
      { say: 'Давай завтра is friendly. To a boss, write the whole request: «Можно завтра в шесть?» Same idea, longer words.' },
      {
        explain: {
          ask: 'In your own words: what are your two habits for reading a messy handwritten note or a casual chat?',
          look: ['shape', 'sense', 'letters', 'shortcut', 'context'],
          model: 'First I match every cursive shape to a letter, like т as m and д as g. Then I check whether the word makes sense where I found it. In a chat I expand shortcuts like мб and пжл, and I write whole words myself when the message is formal.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Decode cursive by matching every shape, then test the sense: подпись, туда, пить, дать.',
      'Notes are short and chats are casual: read them as speech, with shortcuts like мб, ок, др and ладно.',
      'To a stranger, a boss or a form, write whole words. Whole words are never wrong.',
    ],
    words: [
      { term: 'подпись', means: 'a signature', say: 'POHD-pees’' },
      { term: 'ключ', means: 'key', say: 'klyooch' },
      { term: 'соседка', means: 'a woman neighbor', say: 'sah-SYET-kah' },
      { term: 'кафе', means: 'cafe', say: 'kah-FEH' },
      { term: 'вчера', means: 'yesterday', say: 'fchee-RAH' },
      { term: 'завтра', means: 'tomorrow', say: 'ZAHF-trah' },
      { term: 'давай', means: 'let’s', say: 'dah-VAI' },
      { term: 'ладно', means: 'fine, all right', say: 'LAHD-nah' },
      { term: 'день рождения', means: 'birthday', say: 'dyen razh-DYEH-nee-ya' },
      { term: 'может быть', means: 'maybe', say: 'MOH-zhet bit’' },
    ],
    homework: {
      deed: 'Write a short chat by hand, then write it again in whole words',
      how: '1) By hand in cursive, write a six-line chat in Russian between two friends about a meeting. 2) Use at least four shortcuts from this lesson. 3) Read it back out loud. 4) Rewrite it as a formal message in whole words, starting with Здравствуйте. 5) Photograph both versions.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'russ301-9',
    title: 'On the job: a customer’s email (заказ, посылка, проверьте)',
    minutes: 13,
    goals: [
      'Read a customer’s short email in Russian and find what is asked',
      'Write a polite reply from set phrases and keep the numbers exact',
      'Handle a customer’s private details the way a careful employee does',
    ],
    steps: [
      {
        say: 'Здравствуйте. Now we leave practice and go to work. Imagine you answer the email for a small online tea shop, and today a letter comes in Russian.',
        board: {
          title: 'RUSS 301 · Lesson 9: A customer’s email',
          lines: [
            'The job: read it, find the questions, reply politely',
            'Tools: your email, a list of set phrases, a dictionary',
            'Care: exact numbers, private details kept private',
            'Result: a short reply the customer can use',
          ],
        },
      },
      { say: 'Most customer emails are short and follow a pattern: a greeting, what happened, what the person wants, thanks and a name. Here is the letter.' },
      {
        say: 'Read it once without stopping. Then we go through it.',
        board: {
          title: 'The customer’s email',
          lines: [
            'Здравствуйте!',
            'Я заказала у вас чай две недели назад. Номер заказа 4821.',
            'Посылку я ещё не получила. Пожалуйста, проверьте заказ',
            'и напишите мне. Спасибо. Анна Сергеева',
          ],
        },
      },
      {
        say: 'Заказала and получила end in -ла: a woman is writing. Две недели назад is “two weeks ago.” Ещё не получила is “has not received yet.”',
        board: {
          title: 'Reading it',
          lines: [
            'заказала, получила: -ла means a woman wrote it',
            'две недели назад — two weeks ago',
            'ещё не получила — has not received yet',
            'проверьте, напишите — polite requests ending -те',
            'Посылку: accusative, the thing she has not got',
          ],
        },
      },
      { say: 'Ends in -те: that is how Russians ask politely. Two requests here: check the order, and write to me. Those are the two jobs your reply must do.' },
      {
        check: {
          ask: 'In «Я заказала чай», which word shows that a woman wrote it?',
          replies: ['заказала', 'чай', 'я'],
          right: 0,
          why: 'The past tense takes an ending for the writer’s gender: -ла for a woman, no ending for a man (заказал). Я and чай do not change.',
        },
      },
      {
        say: 'Now the reply. A good one answers each question and tells her what happens next. Keep it short. Here is a safe pattern.',
        board: {
          title: 'The reply',
          lines: [
            'Здравствуйте, Анна!',
            'Спасибо за письмо. Мы проверили ваш заказ.',
            'Посылка уже в пути.',
            'С уважением, Иван',
          ],
        },
      },
      { say: 'Use вы with a customer, as in any work email. Each line is a pattern you can reuse. Keep a sheet of such lines: that is how real support teams work.' },
      { phrase: { text: 'Спасибо за письмо.', say: 'spah-SEE-bah zah pees-MOH', means: 'Thank you for your letter.' } },
      { phrase: { text: 'Мы проверили ваш заказ.', say: 'mih prah-VYEH-ree-lee vahsh zah-KAHS', means: 'We checked your order.' } },
      { phrase: { text: 'Посылка уже в пути.', say: 'pah-SIL-kah oo-ZHEH f poo-TEE', means: 'The parcel is already on its way.' } },
      { phrase: { text: 'С уважением, Иван.', say: 's oo-vah-ZHEH-nee-yem ee-VAHN', means: 'Respectfully, Ivan. (the usual sign-off)' } },
      {
        say: 'A word on care. Her email holds a name and an order number. A free online translator may keep what you paste into it.',
        board: {
          title: 'Do and do not',
          lines: [
            'Do: read first, then answer every question asked',
            'Do: copy numbers exactly: 4821',
            'Do not: paste private details into a free translator',
            'Do not: promise what you have not checked',
          ],
        },
      },
      { say: 'Translation tools such as Google Translate or DeepL are fine for a first look at an unfamiliar word, but follow your company’s rule on customer data.' },
      { say: 'Say each reply line aloud. A reply you can say smoothly is a reply you can write without a dictionary.' },
      { speak: { text: 'Спасибо за письмо.', say: 'spah-SEE-bah zah pees-MOH', means: 'Thank you for your letter.' } },
      { speak: { text: 'Мы проверили ваш заказ.', say: 'mih prah-VYEH-ree-lee vahsh zah-KAHS', means: 'We checked your order.' } },
      { speak: { text: 'Посылка уже в пути.', say: 'pah-SIL-kah oo-ZHEH f poo-TEE', means: 'The parcel is already on its way.' } },
      {
        check: {
          ask: 'A customer’s email has her address, and one sentence you are unsure of. What is the careful move?',
          replies: ['Ask a colleague or use the company’s approved tool', 'Paste it all into any free website', 'Guess and reply fast'],
          right: 0,
          why: 'Her details are private, and a guess can promise the wrong thing. Ask someone who reads Russian, or use the tool your company allows.',
        },
      },
      { say: 'Let us practice on the cards. Each is one email, as a support desk would see it in the morning.' },
      {
        lab: {
          title: 'The inbox cards',
          at: 0,
          intro: 'Come to the demonstration table. I have four inbox cards, as a support desk would get them. Read each and say what is asked.',
          steps: [
            {
              do: 'Read the subject line: «Вопрос по заказу № 4821»',
              ask: 'What is it about?',
              replies: ['A question about order No. 4821', 'An answer from order No. 4821', 'A gift for order No. 4821'],
              right: 0,
              why: 'Вопрос is a question, and по заказу is “about the order” (по plus the dative). № is the number sign, the same as in English.',
            },
            {
              do: 'Read a second email: «Когда придёт посылка?»',
              ask: 'What does the customer want to know?',
              replies: ['When the parcel will arrive', 'Where the shop is', 'How much it costs'],
              right: 0,
              why: 'Когда is when, придёт is “will come” and посылка is the parcel. «Когда придёт посылка?» is a very common question for a shop.',
            },
            {
              do: 'Choose an opening for a customer',
              ask: 'Which opening is right for an unknown customer?',
              replies: ['Здравствуйте, Анна!', 'Привет, Аня!', 'Эй, Анна!'],
              right: 0,
              why: 'Здравствуйте is the polite, formal hello. Привет is for friends, and Эй is rude. Anna rather than Аня also keeps it formal.',
            },
            { do: 'Read the sign-off: «С уважением»', see: 'Literally “with respect.” It is the standard close of a work email, like “Sincerely.” «С уважением» plus your name is never wrong.' },
          ],
          record: 'Write your reply to the customer in English first, then pick the Russian lines from today.',
          after: 'A customer’s email is a small, patterned text. With the pattern and a list of set phrases, you can serve it.',
        },
      },
      { say: 'Replies in Russian use the same few patterns, so writing them is mostly choosing. Pick the line, then check its endings.' },
      { translate: { ask: 'Write in Russian: Thank you for your letter.', accept: ['Спасибо за письмо', 'Спасибо за ваше письмо', 'spasibo za pismo', 'spasibo za vashe pismo'], hint: 'Спасибо + за + письмо.' } },
      { translate: { ask: 'Write in Russian: The parcel is already on its way.', accept: ['Посылка уже в пути', 'posylka uzhe v puti'], hint: 'Посылка + уже + в пути.' } },
      {
        listen: {
          text: 'Я ещё не получила посылку.',
          ask: 'What is the problem?',
          replies: ['She has not received the parcel yet', 'She sent the parcel', 'She lost her letter'],
          right: 0,
          why: 'Ещё не получила is “has not received yet.” The -ла ending shows a woman is speaking, and посылку is the thing not received.',
        },
      },
      { say: 'If the customer is angry, the reply stays calm and short. Thank, say what you checked, say what comes next.' },
      {
        note: {
          prompt: 'Write the three steps you would take to answer a customer in a language you read better than you write.',
          example: 'Read it all, list the questions, answer each with a set phrase and keep the numbers exact.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A customer’s email is a pattern: greeting, what happened, what is wanted, thanks, name. Find the questions first.',
      'Reply politely with set phrases: Спасибо за письмо, Мы проверили заказ, Посылка уже в пути, С уважением.',
      'Keep numbers exact and customer details private; ask for help rather than guess.',
    ],
    words: [
      { term: 'заказ', means: 'an order', say: 'zah-KAHS' },
      { term: 'посылка', means: 'a parcel', say: 'pah-SIL-kah' },
      { term: 'письмо', means: 'a letter, an email', say: 'pees-MOH' },
      { term: 'номер', means: 'number', say: 'NOH-myer' },
      { term: 'проверить', means: 'to check', say: 'prah-VYEH-reet’' },
      { term: 'получить', means: 'to receive', say: 'pah-loo-CHEET’' },
      { term: 'вопрос', means: 'a question', say: 'vah-PROHS' },
      { term: 'когда', means: 'when', say: 'kahg-DAH' },
      { term: 'уважение', means: 'respect', say: 'oo-vah-ZHEH-nee-yeh' },
    ],
    homework: {
      deed: 'Read a Russian customer email and write a four-line reply',
      how: '1) Copy the customer email from this lesson into a document. 2) Underline each question or request, and write each in English. 3) Write a four-line reply in Russian from the patterns of this lesson, starting with Здравствуйте and ending with С уважением and your name. 4) Check every number against the email. 5) Save the file as customer-reply.txt and ask a Russian speaker or your professor to read it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'russ301-10',
    title: 'On the job: forms, listings and abbreviations (ул., д., кв.)',
    minutes: 13,
    goals: [
      'Read the fields of a Russian guest form and an address with its abbreviations',
      'Read dates the Russian way and a short apartment listing',
      'Handle passport and personal details with care',
    ],
    steps: [
      {
        say: 'Здравствуйте. Today you work the front desk at a hostel. A Russian-speaking guest arrives, and the desk has a form in Russian, and a flyer for a flat.',
        board: {
          title: 'RUSS 301 · Lesson 10: Forms and listings',
          lines: [
            'The job: read a form, an address, a listing',
            'Tools: the form, a pen, a dictionary',
            'Care: dates and digits exactly, passports private',
            'Result: a form filled in correctly',
          ],
        },
      },
      { say: 'Forms look fussy, but each field is one short phrase, often in the genitive. Learn the fields once and every Russian form opens up.' },
      {
        say: 'First the guest card. Notice the name has three parts, and the surname comes first.',
        board: {
          title: 'The guest card',
          lines: [
            'Фамилия · Имя · Отчество (surname, name, patronymic)',
            'Дата рождения: 05.03.1990 (day.month.year)',
            'Гражданство · Номер паспорта',
            'Дата приезда · Дата отъезда · Подпись',
          ],
        },
      },
      { say: 'Dates run day, month, year. So 05.03.1990 is the fifth of March, not the third of May. A reader who guesses the order can easily get it wrong.' },
      {
        check: {
          ask: 'A Russian form says 07.04.2001. What is the date?',
          replies: ['7 April 2001', '4 July 2001', '7 April 2010'],
          right: 0,
          why: 'Russian dates put the day first, then the month, then the year. 07.04.2001 is 7 April 2001. Americans write month first, so they misread it.',
        },
      },
      {
        say: 'Next, the address. It is full of short forms. Every Russian address says city, street, house and flat, and each has a short sign.',
        board: {
          title: 'Address abbreviations',
          lines: [
            'г. город · ул. улица · д. дом · кв. квартира',
            'пр. проспект · пл. площадь · м. метро',
            'г. Казань, ул. Баумана, д. 5, кв. 12',
            'City, street, house, flat: six-digit postal code first',
          ],
        },
      },
      { say: 'Notice the order of an address: big to small, city then street then house then flat. English goes the other way.' },
      { phrase: { text: 'Улица Баумана, дом пять, квартира двенадцать.', say: 'OO-lee-tsah BOW-mah-nah, dohm pyaht’, kvahr-TEE-rah dvee-NAHT-tsaht’', means: 'Bauman Street, house five, flat twelve.' } },
      { phrase: { text: 'Заполните анкету, пожалуйста.', say: 'zah-pahl-NEE-tyeh ahn-KYEH-too, pah-ZHAH-loo-stah', means: 'Please fill in the form.' } },
      { phrase: { text: 'Подпишите здесь, пожалуйста.', say: 'pahd-pee-SHEE-tyeh zdyes’, pah-ZHAH-loo-stah', means: 'Please sign here.' } },
      {
        say: 'Now the flyer. Listings are written in a hurry, so almost everything is shortened and the verb is dropped.',
        board: {
          title: 'A listing',
          lines: [
            'Сдаётся 2-комнатная квартира, 45 кв. м, 3 этаж.',
            'М. Сокольники. Мебель, техника. Без животных.',
            '40 000 ₽ в месяц.',
            'сдаётся = is for rent · снимать = to rent as a tenant',
          ],
        },
      },
      { say: 'Кв. м is square meters; кв. alone is a flat. Мебель, техника is furniture and appliances. Без животных is “no pets,” a genitive.' },
      { phrase: { text: 'Сдаётся квартира без животных.', say: 'sdah-YOT-sya kvahr-TEE-rah byez zhih-VOHT-nihkh', means: 'A flat is for rent, no pets.' } },
      {
        say: 'A word on care. A passport number is private. Copy only what the form asks, keep the form out of sight and never text a photo of it.',
        board: {
          title: 'Care with forms',
          lines: [
            'Copy numbers and dates exactly, digit by digit',
            'Keep the order of the form’s fields',
            'Ask the guest if a handwritten digit is unclear',
            'Never store or send a passport number casually',
          ],
        },
      },
      { say: 'Say these aloud. Заполните and подпишите both end in -те: the polite request, as in lesson nine.' },
      { speak: { text: 'Заполните анкету, пожалуйста.', say: 'zah-pahl-NEE-tyeh ahn-KYEH-too, pah-ZHAH-loo-stah', means: 'Please fill in the form.' } },
      { speak: { text: 'Подпишите здесь, пожалуйста.', say: 'pahd-pee-SHEE-tyeh zdyes’, pah-ZHAH-loo-stah', means: 'Please sign here.' } },
      { speak: { text: 'Сдаётся квартира без животных.', say: 'sdah-YOT-sya kvahr-TEE-rah byez zhih-VOHT-nihkh', means: 'A flat is for rent, no pets.' } },
      {
        check: {
          ask: 'A listing says «Без животных». What does a renter learn?',
          replies: ['No pets are allowed', 'Only pets are allowed', 'It has a garden'],
          right: 0,
          why: 'Без is “without,” and животных is the genitive plural: without animals. In a listing that means no pets.',
        },
      },
      { say: 'Let us read a real-looking card and a flyer. Go slowly over every digit: that is where forms go wrong.' },
      {
        lab: {
          title: 'The guest card and the flyer',
          at: 0,
          intro: 'Come to the demonstration table. A guest has filled in a card, and a flyer is pinned beside it. Read both.',
          steps: [
            {
              do: 'Read the name on the card: Иванова Мария Петровна',
              ask: 'Which word is the patronymic?',
              replies: ['Петровна', 'Мария', 'Иванова'],
              right: 0,
              why: 'Петровна is made from the father’s name, Pyotr: Maria, daughter of Pyotr. Иванова is the surname and Мария the given name.',
            },
            {
              do: 'Read the birth date: 12.11.1998',
              ask: 'Which month is it?',
              replies: ['November', 'December', 'January'],
              right: 0,
              why: 'The day comes first. 12.11.1998 is the 12th of November, 1998.',
            },
            { do: 'Read her address: г. Казань, ул. Баумана, д. 5, кв. 12', see: 'Г. is city, ул. is street, д. is house and кв. is flat: Kazan, Bauman Street, house 5, flat 12. Written the way Russian addresses always are.' },
            {
              do: 'Read the flyer: «3 этаж, мебель, техника»',
              ask: 'What does the flat have?',
              replies: ['Furniture and appliances, on the third floor', 'A third bedroom and a kitchen', 'A garden and three pets'],
              right: 0,
              why: 'Этаж is a floor, so 3 этаж is the third floor. Мебель is furniture, and техника here means appliances.',
            },
          ],
          record: 'Fill in a Russian guest card for a made-up guest: surname, name, patronymic, birth date, address.',
          after: 'A form is a list of small questions. Now you can read the questions and check the answers.',
        },
      },
      { say: 'When you write, use the polite -те form for a guest. A bare «Подпиши» would be too familiar for a stranger.' },
      { translate: { ask: 'Write in Russian: Please sign here.', accept: ['Подпишите здесь, пожалуйста', 'Подпишите здесь', 'Подпишите, пожалуйста, здесь', 'podpishite zdes pozhaluysta', 'podpishite zdes'], hint: 'Подпишите + здесь + пожалуйста.' } },
      { translate: { ask: 'Write in Russian: Please fill in the form.', accept: ['Заполните анкету, пожалуйста', 'Заполните анкету', 'Заполните, пожалуйста, анкету', 'zapolnite anketu pozhaluysta', 'zapolnite anketu'], hint: 'Заполните + анкету (accusative) + пожалуйста.' } },
      {
        listen: {
          text: 'Дата приезда: пятое марта.',
          ask: 'What does the guest give?',
          replies: ['The arrival date, the fifth of March', 'The birth date, the fifth of May', 'The departure date, the fifth of March'],
          right: 0,
          why: 'Дата приезда is arrival date, and пятое марта is the fifth of March, with March in the genitive. Отъезда would be departure.',
        },
      },
      { say: 'One last habit: when a digit is unclear, ask the guest. A wrong digit in a form can mean a wrong booking.' },
      {
        explain: {
          ask: 'In your own words: how should you read the date 04.05.2003 on a Russian form, and why?',
          look: ['day', 'month', 'fourth', 'May', 'first'],
          model: 'The day comes first, then the month, then the year, so 04.05.2003 is the fourth of May, 2003. An American might read it as April 5, so I check the order every time.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A guest form is a list of short fields: Фамилия, Имя, Отчество, Дата рождения, Номер паспорта. Surname comes first.',
      'Dates run day.month.year. Addresses use г., ул., д., кв., and listings drop verbs: Сдаётся …, Без животных.',
      'Copy digits exactly and treat passport and personal details as private.',
    ],
    words: [
      { term: 'анкета', means: 'a form, questionnaire', say: 'ahn-KYEH-tah' },
      { term: 'фамилия', means: 'surname', say: 'fah-MEE-lee-ya' },
      { term: 'отчество', means: 'patronymic (middle name)', say: 'OHT-chest-vah' },
      { term: 'адрес', means: 'address', say: 'AH-drees' },
      { term: 'улица', means: 'street', say: 'OO-lee-tsah' },
      { term: 'квартира', means: 'flat, apartment', say: 'kvahr-TEE-rah' },
      { term: 'этаж', means: 'floor, storey', say: 'eh-TAHSH' },
      { term: 'паспорт', means: 'passport', say: 'PAHS-pahrt' },
      { term: 'животные', means: 'animals, pets', say: 'zhih-VOHT-nih-yeh' },
      { term: 'сдаётся', means: 'is for rent', say: 'sdah-YOT-sya' },
    ],
    homework: {
      deed: 'Fill in a Russian guest card for a made-up guest and decode an address',
      how: '1) Search for a sample “анкета гостя” (guest form) online, or copy the fields from this lesson into a document. 2) Fill it in for an invented guest, with a made-up name, a date written day.month.year and a made-up address such as г. Казань, ул. Баумана, д. 5, кв. 12. 3) Write each abbreviation out in full. 4) Leave the passport number as xxxx: never use a real one. 5) Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'russ301-11',
    title: 'On the job: a headline desk — read, check, summarize',
    minutes: 13,
    goals: [
      'Read neutral Russian headlines that use the future, из-за and о + prepositional',
      'Write a short, accurate English summary that says no more than the text',
      'Keep names spelled the same way every time',
    ],
    steps: [
      {
        say: 'Здравствуйте. Today you are the intern at a newsletter that follows Russian-language news. The editor wants four items summarized by noon.',
        board: {
          title: 'RUSS 301 · Lesson 11: The headline desk',
          lines: [
            'The job: read, check, summarize for an editor',
            'Tools: Wiktionary, a translator for a second look',
            'Care: say no more than the text says',
            'Result: a line per item, a source line, a list of doubts',
          ],
        },
      },
      { say: 'This is real work for researchers and translators. A summary says what the text says, and not a word more.' },
      {
        say: 'Here are four items from a city news page. Read them without a dictionary first.',
        board: {
          title: 'Four headlines',
          lines: [
            'В субботу в парке пройдёт ярмарка',
            'Из-за дождя матч перенесли на завтра',
            'Музей откроет выставку о Пушкине',
            'Новый автобус свяжет центр города и аэропорт',
          ],
        },
      },
      {
        say: 'Headlines are compressed, and a few habits repeat. Learn them and a whole page of news gets easy.',
        board: {
          title: 'How headlines read',
          lines: [
            'A done verb in the future means “will”: пройдёт, откроет',
            'из-за + genitive = because of: из-за дождя',
            'на завтра = for tomorrow (a plan moved)',
            'о + prepositional = about: о Пушкине',
          ],
        },
      },
      { say: 'Перенесли is the prefix пере- again, from lesson seven: moved to another time. Using your word-building, you can read it without a dictionary.' },
      {
        check: {
          ask: 'A headline says «Матч перенесли на завтра». What happened to the match?',
          replies: ['It was moved to tomorrow', 'It was cancelled', 'It was won tomorrow'],
          right: 0,
          why: 'Перенесли is “moved to another time,” and на завтра is “for tomorrow.” Cancelled would be a different word, отменили. Never turn a move into a cancellation.',
        },
      },
      { phrase: { text: 'В субботу в парке пройдёт ярмарка.', say: 'v soo-BOH-too f PAHR-kyeh prahy-DYOT YAHR-mahr-kah', means: 'A fair will be held in the park on Saturday.' } },
      { phrase: { text: 'Из-за дождя матч перенесли на завтра.', say: 'eez-zah dahzh-DYAH MAHCH pyeh-ryeh-nyes-LEE nah ZAHF-trah', means: 'Because of rain the match was moved to tomorrow.' } },
      { phrase: { text: 'Музей откроет выставку о Пушкине.', say: 'moo-ZEY aht-KROH-yet VIH-stahf-koo ah POOSH-kee-nyeh', means: 'The museum will open an exhibition about Pushkin.' } },
      { phrase: { text: 'Новый автобус свяжет центр и аэропорт.', say: 'NOH-vih-y ahf-TOH-boos SVYAH-zhet tsentr ee ah-eh-rah-PORT', means: 'A new bus will link the center and the airport.' } },
      {
        say: 'Now write the summary. One line per item: who, what, when, where. Add a source line, and a short list of anything you are unsure of.',
        board: {
          title: 'A summary for the editor',
          lines: [
            'Source: the newspaper’s name and date, as printed',
            'One line per item: who, what, when, where',
            'For claims: say “according to …”',
            'Doubts: list them, do not hide them',
          ],
        },
      },
      { say: 'Names are where careless work shows. Pick one English spelling and use it every time, following your outlet’s style or a standard system.' },
      {
        say: 'Look at how Russian letters become English. Sh, ch and zh are one letter each in Russian, so keep them as pairs.',
        board: {
          title: 'Names in English',
          lines: [
            'ж zh · х kh · ц ts · ч ch · ш sh · щ shch',
            'Systems: BGN/PCGN, ISO 9, or your editor’s style',
            'Same name, same spelling, every time',
            'ё is often printed as е: look the name up',
          ],
        },
      },
      { say: 'Say them aloud. Spoken, you hear that the verb stands before its subject: пройдёт ярмарка. Russian news often does that.' },
      { speak: { text: 'В субботу в парке пройдёт ярмарка.', say: 'v soo-BOH-too f PAHR-kyeh prahy-DYOT YAHR-mahr-kah', means: 'A fair will be held in the park on Saturday.' } },
      { speak: { text: 'Из-за дождя матч перенесли на завтра.', say: 'eez-zah dahzh-DYAH MAHCH pyeh-ryeh-nyes-LEE nah ZAHF-trah', means: 'Because of rain the match was moved to tomorrow.' } },
      { speak: { text: 'Музей откроет выставку о Пушкине.', say: 'moo-ZEY aht-KROH-yet VIH-stahf-koo ah POOSH-kee-nyeh', means: 'The museum will open an exhibition about Pushkin.' } },
      {
        check: {
          ask: 'A source says «Ярмарка пройдёт в парке». Which summary line is accurate?',
          replies: ['A fair will be held in the park.', 'A fair was held in the park.', 'Fairs are held in every park.'],
          right: 0,
          why: 'Пройдёт is the future of a done verb: will take place. Do not change the tense, and do not add a date the headline does not give.',
        },
      },
      { say: 'Let us work the desk. Each card is one item, and you decide what you may safely write about it.' },
      {
        lab: {
          title: 'The headline desk',
          at: 0,
          intro: 'Come to the demonstration table. The editor’s four headlines are on cards. Read each and decide what you may write.',
          steps: [
            {
              do: 'Read: «Из-за дождя матч перенесли на завтра»',
              ask: 'Why was the match moved?',
              replies: ['Because of rain', 'In spite of rain', 'After rain'],
              right: 0,
              why: 'Из-за plus the genitive means “because of”: из-за дождя. After rain would be после дождя, and in spite of is a different phrase.',
            },
            {
              do: 'Read: «Музей откроет выставку о Пушкине»',
              ask: 'Which word gives the topic of the exhibition?',
              replies: ['Пушкине', 'Музей', 'Выставку'],
              right: 0,
              why: 'О plus the prepositional means “about,” and Пушкине is the prepositional of Пушкин: an exhibition about Pushkin.',
            },
            { do: 'Write the summary line for the museum item', see: '“A museum will open an exhibition about Pushkin.” The headline gives no date and no museum name, so the line gives none. Write: date not stated, and put it on the doubts list.' },
            { do: 'Check the name «Пушкин» for the editor', see: 'Alexander Pushkin is spelled Pushkin in English. Use that one spelling in every line, and note it in the source line if the outlet spells it differently.' },
          ],
          record: 'Write one summary line and one doubt about an item you read today.',
          after: 'A good summary is short, exact and honest about what it does not know.',
        },
      },
      { say: 'Writing headline Russian is harder than reading it, so you will use patterns: the future, из-за and о.' },
      { translate: { ask: 'Write in Russian: A fair will be held in the park on Saturday.', accept: ['В субботу в парке пройдёт ярмарка', 'В субботу в парке пройдет ярмарка', 'В парке в субботу пройдёт ярмарка', 'V subbotu v parke proydyot yarmarka', 'v subbotu v parke proydet yarmarka'], hint: 'В субботу + в парке + пройдёт ярмарка.' } },
      { translate: { ask: 'Write in Russian: because of the rain', accept: ['Из-за дождя', 'Из за дождя', 'iz-za dozhdya', 'iz za dozhdya'], hint: 'Из-за + дождь in the genitive.' } },
      {
        listen: {
          text: 'Музей откроет выставку о Пушкине.',
          ask: 'What will the museum do?',
          replies: ['Open an exhibition about Pushkin', 'Close an exhibition', 'Sell Pushkin’s books'],
          right: 0,
          why: 'Откроет is “will open.” Выставку is the exhibition and о Пушкине is “about Pushkin.” Nothing is said about closing or selling.',
        },
      },
      { say: 'A last rule: if two outlets say different things, report both and say who said which. Never merge them into one smooth line.' },
      {
        explain: {
          ask: 'In your own words: what are the three rules for writing a fair summary of a headline?',
          look: ['says', 'tense', 'name', 'source', 'doubt'],
          model: 'Say no more than the text says, keep its tense, spell each name the same way, give the source and list anything I am unsure of instead of hiding it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Headlines use the future of a done verb for “will” and из-за, на завтра and о + prepositional.',
      'A summary says what the text says and no more: keep the tense, add no dates, do not turn a move into a cancellation.',
      'Spell each name one way, give the source, and list your doubts.',
    ],
    words: [
      { term: 'ярмарка', means: 'a fair', say: 'YAHR-mahr-kah' },
      { term: 'матч', means: 'a match, game', say: 'mahch' },
      { term: 'музей', means: 'museum', say: 'moo-ZEY' },
      { term: 'выставка', means: 'exhibition', say: 'VIH-stahf-kah' },
      { term: 'автобус', means: 'bus', say: 'ahf-TOH-boos' },
      { term: 'аэропорт', means: 'airport', say: 'ah-eh-rah-PORT' },
      { term: 'дождь', means: 'rain', say: 'dohzhd’' },
      { term: 'из-за', means: 'because of (+ genitive)', say: 'eez-zah' },
      { term: 'откроет', means: 'will open', say: 'aht-KROH-yet' },
      { term: 'пройдёт', means: 'will take place', say: 'prahy-DYOT' },
    ],
    homework: {
      deed: 'Summarize four Russian headlines in English, with source and doubts',
      how: '1) Open a Russian city or culture news page. 2) Copy four headlines with the page name and date. 3) For each, write one line of English: who, what, when, where, saying nothing the headline does not say. 4) Spell each name one way. 5) End with a list of anything you could not read or are unsure of. Save it as one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'russ301-12',
    title: 'On the job: a guest notice, translated and handed off',
    minutes: 13,
    goals: [
      'Translate a short notice in four steps: read, glossary, draft, check',
      'Spot trap words such as номер and выезд and choose the right English',
      'Write a hand-off note that says what is done, checked and still open',
    ],
    steps: [
      {
        say: 'Здравствуйте. Today you work as a translator. A small hotel in Kazan sends a notice to its guests. Your client wants it in English by tomorrow.',
        board: {
          title: 'RUSS 301 · Lesson 12: A notice, handed off',
          lines: [
            'The job: translate a short notice for a client',
            'Tools: a glossary sheet, a dictionary, a second reader',
            'Care: sense first, no additions, flag what is unclear',
            'Result: the English text and a hand-off note',
          ],
        },
      },
      { say: 'Translators work in a repeatable way: read for sense, build a glossary, draft, check against the source, then have someone else check.' },
      {
        say: 'First, the notice. Read the whole of it before you translate a single word.',
        board: {
          title: 'The notice',
          lines: [
            'Уважаемые гости!',
            'Просим вас не курить в номерах.',
            'Завтрак с 8:00 до 10:00. Выезд до 12:00.',
            'Спасибо за понимание.',
          ],
        },
      },
      {
        say: 'Next, a glossary: a small table in Google Sheets or Excel with the Russian, the English and a note. One row for each word that gave you pause.',
        board: {
          title: 'The glossary sheet',
          lines: [
            'Уважаемые гости | Dear guests | formal opening',
            'Просим вас | We ask you | polite “please”',
            'номер | hotel room | also “number”',
            'Выезд | Check-out | not “exit”',
          ],
        },
      },
      { say: 'The glossary keeps your choices consistent. Agencies keep such lists, with past sentences, in a computer-assisted translation tool.' },
      {
        say: 'Now the trap words. Every language has a few. Номер is both “number” and a hotel room, and here it is a room.',
        board: {
          title: 'Trap words',
          lines: [
            'номер = hotel room, or a number: the sense picks',
            'выезд = check-out (also: leaving by vehicle)',
            'просим = we ask: a polite request, not an order',
            'понимание = understanding: “thank you for understanding”',
          ],
        },
      },
      {
        check: {
          ask: 'A notice says «Выезд до 12:00». Which English is best for a hotel?',
          replies: ['Check-out by 12:00', 'Exit at 12:00', 'Departure at midnight'],
          right: 0,
          why: 'In a hotel, выезд is check-out, and до is “by” or “until.” 12:00 is noon on a 24-hour clock, so it is not midnight, which is usually written 00:00.',
        },
      },
      { phrase: { text: 'Уважаемые гости!', say: 'oo-vah-ZHAH-eh-mih-yeh GOH-stee', means: 'Dear guests!' } },
      { phrase: { text: 'Просим вас не курить в номерах.', say: 'PROH-seem vahs nyeh koo-REET’ v NOH-myeh-rakh', means: 'We ask you not to smoke in the rooms.' } },
      { phrase: { text: 'Завтрак с восьми до десяти.', say: 'ZAHF-trahk s vahs’-MEE dah dyeh-syah-TEE', means: 'Breakfast from eight to ten.' } },
      { phrase: { text: 'Спасибо за понимание.', say: 'spah-SEE-bah zah pah-nee-MAH-nee-yeh', means: 'Thank you for understanding.' } },
      { say: 'Draft in plain, polite hotel style. “We ask you not to smoke in the rooms” is natural. “Do not smoke” would be harsher than the Russian.' },
      { say: 'Say the notice aloud once through. A translator who can say the source hears its tone, and tone is half of the job.' },
      { speak: { text: 'Уважаемые гости!', say: 'oo-vah-ZHAH-eh-mih-yeh GOH-stee', means: 'Dear guests!' } },
      { speak: { text: 'Завтрак с восьми до десяти.', say: 'ZAHF-trahk s vahs’-MEE dah dyeh-syah-TEE', means: 'Breakfast from eight to ten.' } },
      { speak: { text: 'Спасибо за понимание.', say: 'spah-SEE-bah zah pah-nee-MAH-nee-yeh', means: 'Thank you for understanding.' } },
      {
        say: 'Last, the hand-off. Do not just send the file. Say what you did, what you checked and what you could not settle, so the client can decide.',
        board: {
          title: 'The hand-off note',
          lines: [
            'Done: the notice in English; glossary of 12 terms',
            'Checked: times, the no-smoking line, the greeting',
            'Question: may guests smoke outside? (unclear)',
            'Not done: the other signs in the lobby',
          ],
        },
      },
      { say: 'Two standards: many agencies follow ISO 17100, which asks for a second linguist’s check. And official papers often need a certified translator.' },
      {
        check: {
          ask: 'Your client sends a lease and asks for a quick translation to sign. What do you tell them?',
          replies: ['It may need a certified translator or a lawyer', 'Translate it quickly and wish them luck', 'Skip the hard parts and say nothing'],
          right: 0,
          why: 'A signed legal paper can cost real money if a word is wrong. Say plainly when a job needs a certified translator or a lawyer, and flag it rather than guess.',
        },
      },
      { say: 'Let us act as the second reader. A fresh pair of eyes finds what the first translator read over.' },
      {
        lab: {
          title: 'The glossary and the draft',
          at: 0,
          intro: 'Come to the demonstration table. The notice is on a card, with my draft beside it. Check it as the second reader would.',
          steps: [
            {
              do: 'Read the line: «Просим вас не курить в номерах»',
              ask: 'What is номерах in this line?',
              replies: ['Rooms', 'Numbers', 'Telephones'],
              right: 0,
              why: 'В номерах is “in the rooms,” the prepositional plural of номер. In a hotel notice that is the sense. “Numbers” would make no sense with курить, to smoke.',
            },
            {
              do: 'Read the breakfast line: «Завтрак с 8:00 до 10:00»',
              ask: 'Which English is right?',
              replies: ['Breakfast from 8:00 to 10:00', 'Breakfast at 8:00 for 10 people', 'Breakfast after 10:00'],
              right: 0,
              why: 'С plus до is “from … to.” Russians use the 24-hour clock, so 8:00 is eight in the morning and 10:00 is ten.',
            },
            { do: 'Write the hand-off question for «Просим вас не курить»', see: '“The notice says not to smoke in the rooms. May guests smoke elsewhere, for example outside? Not stated.” A question you ask is better than a rule you invent.' },
            { do: 'Hand the draft to the second reader', see: 'A second reader checks it against the Russian, line by line: numbers, tone, anything added or lost. Fix what they find, and keep a note of each change.' },
          ],
          record: 'Write your own hand-off note: what is done, what you checked and what is open.',
          after: 'Translators are trusted because they show their work. Your notes are part of the product.',
        },
      },
      { say: 'Going from English into Russian is rarer for a beginner, but short set phrases like these are safe to write.' },
      { translate: { ask: 'Write in Russian: Thank you for understanding.', accept: ['Спасибо за понимание', 'spasibo za ponimanie'], hint: 'Спасибо + за + понимание.' } },
      { translate: { ask: 'Write in Russian: Dear guests!', accept: ['Уважаемые гости', 'uvazhaemye gosti'], hint: 'Уважаемые + гости.' } },
      {
        listen: {
          text: 'Завтрак с восьми до десяти.',
          ask: 'When is breakfast?',
          replies: ['From eight to ten', 'From six to eight', 'Until twelve'],
          right: 0,
          why: 'Восьми and десяти are the genitive forms of eight and ten: с восьми до десяти. Завтрак is breakfast.',
        },
      },
      {
        note: {
          prompt: 'List the four steps of a translation job, and the one thing you would put in a hand-off note.',
          example: 'Read, glossary, draft, check. In the hand-off I would put my open questions.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A translator reads for sense, builds a glossary, drafts, checks against the source and has a second reader look.',
      'Trap words need context: номер (room or number), выезд (check-out), просим (a polite request).',
      'Hand off with a note: what is done, what is checked, what is open. Say when a job needs a certified translator.',
    ],
    words: [
      { term: 'гость', means: 'guest', say: 'GOHST’' },
      { term: 'уважаемый', means: 'dear, respected (in a letter)', say: 'oo-vah-ZHAH-eh-mih-y' },
      { term: 'просить', means: 'to ask, to request', say: 'prah-SEET’' },
      { term: 'курить', means: 'to smoke', say: 'koo-REET’' },
      { term: 'завтрак', means: 'breakfast', say: 'ZAHF-trahk' },
      { term: 'выезд', means: 'check-out, departure', say: 'VIH-ezd' },
      { term: 'понимание', means: 'understanding', say: 'pah-nee-MAH-nee-yeh' },
      { term: 'перевод', means: 'a translation', say: 'pyeh-ryeh-VOHT' },
      { term: 'словарь', means: 'dictionary, glossary', say: 'slah-VAHR’' },
    ],
    homework: {
      deed: 'Translate a short Russian notice and write a hand-off note',
      how: '1) Find a short real notice in Russian (a museum’s visitor rules or a hotel’s rules, under 60 words). 2) Open a spreadsheet and make a glossary with columns Russian, English, note: ten rows. 3) Draft the English. 4) Check each number and each verb against the Russian. 5) Write a five-line hand-off note: done, checked, open questions. Save the notice, the glossary and the note in one folder.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'russ301-13',
    title: 'Project, step 1: choose a text and plan the page',
    minutes: 12,
    goals: [
      'Choose a real Russian recipe that is the right size and level for the project',
      'Read amounts and measures: два стакана муки, щепотка соли, по вкусу',
      'Write a one-page plan with a goal, a layout, a reader and four dates',
    ],
    steps: [
      {
        say: 'Здравствуйте. For four lessons you build one real thing: a bilingual page. A Russian recipe, translated by you, with a glossary, checked and kept.',
        board: {
          title: 'RUSS 301 · Lesson 13: Plan your project',
          lines: [
            '13 Plan: pick a text, set the page',
            '14 Do: read, draft, build the glossary',
            '15 Check: compare, ask a reader, fix',
            '16 Finish: polish, show, name it',
          ],
        },
      },
      { say: 'Why a recipe? It is short and real, it has numbers you can check, and a friend can cook from your page at the end. That tests your reading.' },
      {
        say: 'First choose the text. Size and level matter more than the dish.',
        board: {
          title: 'Choosing the text',
          lines: [
            'A recipe of 120 to 200 words, one you would cook',
            'From a real Russian site, cookbook or family card',
            'Most lines readable with a dictionary',
            'For study and to show privately: name the source',
          ],
        },
      },
      { say: 'A quick test: read the first two lines. If each holds three words you cannot look up, choose a simpler or shorter text.' },
      {
        say: 'Recipes use the genitive for amounts: a measure, then the thing measured in the “of” case. You know that case, so it will look familiar.',
        board: {
          title: 'Amounts: a measure, then the genitive',
          lines: [
            '2 стакана муки · стакан молока',
            'щепотка соли · соль, сахар по вкусу',
            '1 ст. л. сахара (столовая ложка, a tablespoon)',
            '1 ч. л. = чайная ложка (a teaspoon) · г, мл',
          ],
        },
      },
      {
        check: {
          ask: 'In «2 стакана муки», what case is муки, and why?',
          replies: ['Genitive, after a measure', 'Accusative, the object', 'Instrumental, with'],
          right: 0,
          why: 'After a measure the thing measured stands in the genitive, the “of” case: two glasses of flour. Two glasses is in the genitive singular form too, стакана, because it follows the number 2.',
        },
      },
      { say: 'Take the project in its right size. Four short sittings of homework will finish a one-page recipe, and a long text will not finish at all.' },
      { phrase: { text: 'Возьмите два стакана муки.', say: 'vahz-MEE-tyeh dvah stah-KAH-nah moo-KEE', means: 'Take two glasses of flour.' } },
      { phrase: { text: 'Добавьте щепотку соли.', say: 'dah-BAHV’-tyeh shchyeh-POHT-koo SOH-lee', means: 'Add a pinch of salt.' } },
      { phrase: { text: 'Сахар по вкусу.', say: 'SAH-khahr pah FKOO-soo', means: 'Sugar to taste.' } },
      { phrase: { text: 'Нужен стакан молока.', say: 'NOO-zhen stah-KAHN mah-lah-KAH', means: 'A glass of milk is needed.' } },
      { say: 'Now the plan. A project that never gets written down tends not to get finished, so you write a plan sheet. It takes five minutes.' },
      {
        say: 'Here is the shape of the finished page, so you know what you are aiming at.',
        board: {
          title: 'The page you will make',
          lines: [
            'Left column: the Russian, line by line',
            'Right column: your English',
            'Below: a glossary of 20 words',
            'And three notes: where an ending told you something',
          ],
        },
      },
      {
        say: 'And the plan sheet itself. Aim is one sentence, and it is the test you will use in lesson fifteen.',
        board: {
          title: 'Your plan sheet',
          lines: [
            'Source: title, site, date you read it',
            'Goal: a friend can cook it from my English',
            'Four dates: one for each lesson’s homework',
            'Reader: who will check it for me?',
          ],
        },
      },
      { say: 'Find a reader now: a Russian-speaking friend, a teacher or a language-exchange partner. A fresh pair of eyes makes a draft a finished page.' },
      { say: 'Say the recipe phrases aloud. Возьмите and добавьте end in -те, the polite command, which you will meet in every Russian recipe.' },
      { speak: { text: 'Возьмите два стакана муки.', say: 'vahz-MEE-tyeh dvah stah-KAH-nah moo-KEE', means: 'Take two glasses of flour.' } },
      { speak: { text: 'Добавьте щепотку соли.', say: 'dah-BAHV’-tyeh shchyeh-POHT-koo SOH-lee', means: 'Add a pinch of salt.' } },
      { speak: { text: 'Сахар по вкусу.', say: 'SAH-khahr pah FKOO-soo', means: 'Sugar to taste.' } },
      {
        check: {
          ask: 'Why write “a friend can cook it from my English” as the goal?',
          replies: ['It gives you a test for the finished page', 'It makes the page longer', 'It is a rule of Russian grammar'],
          right: 0,
          why: 'A goal you can test tells you when you are done and what to check. “Translate a recipe” does not; “a friend can cook it” does.',
        },
      },
      { say: 'A measure and its genitive are easy to write. Say the number, the measure, then the thing measured in the “of” case.' },
      { say: 'A tip for the plan: choose a text you would really cook. You will check your work better if you care how the dish turns out.' },
      { translate: { ask: 'Write in Russian: two glasses of flour', accept: ['Два стакана муки', 'dva stakana muki'], hint: 'Два + стакана + муки.' } },
      { translate: { ask: 'Write in Russian: a pinch of salt', accept: ['Щепотка соли', 'shchepotka soli', 'schepotka soli'], hint: 'Щепотка + соли (genitive).' } },
      {
        listen: {
          text: 'Нужен стакан молока.',
          ask: 'What is needed?',
          replies: ['A glass of milk', 'A glass of flour', 'A bottle of milk'],
          right: 0,
          why: 'Нужен is “is needed,” стакан is the glass and молока is the genitive of молоко, milk: a glass of milk.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s goal in one sentence and the date you will do each of the four sittings.',
          example: 'Goal: a friend can cook blini from my English. Dates: Mon, Wed, Fri, Sun.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: one real recipe in Russian, translated with a glossary, checked and shown, in four sittings.',
      'Choose a text of 120–200 words that you would cook and mostly can read with a dictionary.',
      'Amounts use the genitive: два стакана муки, щепотка соли. Write a goal you can test, a layout, four dates and a reader.',
    ],
    words: [
      { term: 'рецепт', means: 'recipe', say: 'ryeh-TSEPT' },
      { term: 'мука', means: 'flour', say: 'moo-KAH' },
      { term: 'молоко', means: 'milk', say: 'mah-lah-KOH' },
      { term: 'соль', means: 'salt', say: 'sohl’' },
      { term: 'сахар', means: 'sugar', say: 'SAH-khahr' },
      { term: 'стакан', means: 'a glass (also a measure)', say: 'stah-KAHN' },
      { term: 'ложка', means: 'a spoon', say: 'LOHSH-kah' },
      { term: 'щепотка', means: 'a pinch', say: 'shchyeh-POHT-kah' },
      { term: 'по вкусу', means: 'to taste', say: 'pah FKOO-soo' },
      { term: 'добавить', means: 'to add', say: 'dah-BAH-veet’' },
    ],
    homework: {
      deed: 'Project step 1: pick a Russian recipe and write the plan sheet',
      how: '1) Find a Russian recipe of 120 to 200 words (a Russian recipe site, a cookbook, or a family recipe card) that you would cook. 2) Copy it into a document with the source name and the date. 3) Write the plan sheet: the goal “a friend can cook it from my English,” the page layout, four dates, and the name of a reader. 4) Read the first four lines and circle every word you do not know. 5) Save the plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'russ301-14',
    title: 'Project, step 2: read it, draft it, build the glossary',
    minutes: 13,
    goals: [
      'Read a recipe sentence by sentence: verb first, then endings',
      'Draft a literal gloss and then a smooth English line for each step',
      'Keep a glossary of dictionary forms and mark doubts with a question mark',
    ],
    steps: [
      {
        say: 'Здравствуйте. This is the longest sitting of the project. You have your text. Now you read it, draft it and start the glossary.',
        board: {
          title: 'RUSS 301 · Lesson 14: Do it',
          lines: [
            'Step 2: read, gloss, draft, log words',
            'Method: one sentence at a time',
            'Mark doubts with “?” and keep going',
            'Result: a full rough draft and 20 glossary words',
          ],
        },
      },
      { say: 'A recipe is a good first text because each sentence is an order. Russian recipes use the polite command, Смешайте, Добавьте: easy to spot.' },
      {
        say: 'Here is the method. Follow the same five moves for every sentence and you will not get lost.',
        board: {
          title: 'Sentence by sentence',
          lines: [
            '1 Read it all once, no dictionary',
            '2 Find the verb: Смешайте, Добавьте, Жарьте',
            '3 Endings: who or what is acted on?',
            '4 Literal gloss, then smooth English',
            '5 Mark “?” and move on',
          ],
        },
      },
      {
        say: 'A short recipe in the order a cook follows it. Read each line with the method.',
        board: {
          title: 'A recipe in order',
          lines: [
            'Смешайте муку с сахаром и солью.',
            'Взбейте яйца с молоком.',
            'Налейте тесто на горячую сковороду.',
            'Жарьте по минуте с каждой стороны.',
            'Подавайте со сметаной.',
          ],
        },
      },
      {
        say: 'The verb gives the action. The endings then give the rest: what is acted on, with what, and where it goes.',
        board: {
          title: 'Reading the endings',
          lines: [
            'муку, тесто, сковороду: what is acted on (accusative)',
            'с сахаром, с молоком: with (instrumental)',
            'на горячую сковороду: onto a hot pan (where to)',
            'со сметаной: with sour cream',
          ],
        },
      },
      {
        check: {
          ask: 'In «Налейте тесто на горячую сковороду», which word is what you pour?',
          replies: ['тесто', 'сковороду', 'горячую'],
          right: 0,
          why: 'Тесто is the object of Налейте: you pour the batter. Сковороду, with на, is where it goes, and горячую is the adjective that agrees with сковороду: a hot pan.',
        },
      },
      { say: 'Take the first line. Смешайте is the verb. Муку is the thing mixed, in the accusative, and с сахаром and солью say what it is mixed with.' },
      { phrase: { text: 'Смешайте муку с сахаром.', say: 'smeh-SHAI-tyeh moo-KOO s SAH-khah-rahm', means: 'Mix the flour with the sugar.' } },
      { phrase: { text: 'Взбейте яйца с молоком.', say: 'VZBEY-tyeh YAI-tsah s mah-lah-KOHM', means: 'Beat the eggs with the milk.' } },
      { phrase: { text: 'Налейте тесто на сковороду.', say: 'nah-LEY-tyeh TYEH-stah nah skah-vah-rah-DOO', means: 'Pour the batter onto the pan.' } },
      { phrase: { text: 'Подавайте со сметаной.', say: 'pah-dah-VAI-tyeh sah smee-TAH-noy', means: 'Serve with sour cream.' } },
      { say: 'Now the glossary. For each new word, record the dictionary form, not the form you met. You met муку, but you log мука. Then it is easy to look up.' },
      {
        say: 'Keep it as a table, in a document or a spreadsheet. Twenty words is the target, and it is plenty.',
        board: {
          title: 'The glossary log',
          lines: [
            'Russian form · dictionary form · English · line',
            'муку · мука · flour · line 1',
            'тесто · тесто · batter, dough · line 3',
            'Log the dictionary form, not the ending',
          ],
        },
      },
      { say: 'When a sentence will not open after two tries, write a question mark by it and move on. You will come back with fresh eyes in lesson fifteen.' },
      { say: 'Say the lines aloud as a cook would. Hearing the command verbs fix them in your ear, and they will be the same in every recipe.' },
      { speak: { text: 'Смешайте муку с сахаром.', say: 'smeh-SHAI-tyeh moo-KOO s SAH-khah-rahm', means: 'Mix the flour with the sugar.' } },
      { speak: { text: 'Взбейте яйца с молоком.', say: 'VZBEY-tyeh YAI-tsah s mah-lah-KOHM', means: 'Beat the eggs with the milk.' } },
      { speak: { text: 'Подавайте со сметаной.', say: 'pah-dah-VAI-tyeh sah smee-TAH-noy', means: 'Serve with sour cream.' } },
      {
        check: {
          ask: 'What do you do with a sentence you cannot read after two tries?',
          replies: ['Mark it with a question mark and move on', 'Stop until you can read it', 'Invent a meaning that fits'],
          right: 0,
          why: 'Moving on keeps you going, and a question mark keeps the doubt honest. Invented meanings are the worst: they look right and are wrong.',
        },
      },
      { say: 'Let us read her recipe together, one line at a time, with the method. Say each move out loud as you do it.' },
      {
        lab: {
          title: 'Lyudmila Petrovna’s recipe',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has her blini recipe written out. Read it with the method, sentence by sentence.',
          steps: [
            {
              do: 'Read the second line: «Взбейте яйца с молоком»',
              ask: 'What do you beat?',
              replies: ['The eggs, with milk', 'The milk, with eggs', 'The flour'],
              right: 0,
              why: 'Яйца is the object of Взбейте, what you beat. С молоком is “with milk,” the instrumental.',
            },
            {
              do: 'Read the fourth line: «Жарьте по минуте с каждой стороны»',
              ask: 'How long do you fry each side?',
              replies: ['About a minute a side', 'Ten minutes', 'Until black'],
              right: 0,
              why: 'По минуте is “a minute each,” and с каждой стороны is “from each side.” Жарьте is the command to fry.',
            },
            { do: 'Read the last line: «Подавайте со сметаной»', see: 'Подавайте is the command to serve, and со сметаной is “with sour cream,” with со because the next word begins with two consonants. Serve with sour cream.' },
            {
              do: 'Log the word «муку» in the glossary',
              ask: 'Which form do you write down?',
              replies: ['мука', 'муку', 'муки'],
              right: 0,
              why: 'The dictionary form is the nominative, мука. Муку was the accusative you met in the sentence. A glossary of dictionary forms can be looked up.',
            },
          ],
          record: 'Write the first three lines of your own recipe in English, flagging anything doubtful with a ?.',
          after: 'That is the method. Do it line by line and a page that looked impossible becomes a list of small jobs.',
        },
      },
      { say: 'When you write, begin with the command verb, then add what is acted on in the accusative and the with-words in the instrumental.' },
      { translate: { ask: 'Write in Russian: Mix the flour with sugar.', accept: ['Смешайте муку с сахаром', 'smeshayte muku s sakharom', 'smeshaite muku s saharom'], hint: 'Смешайте + муку + с сахаром.' } },
      { translate: { ask: 'Write in Russian: Beat the eggs with milk.', accept: ['Взбейте яйца с молоком', 'vzbeyte yaytsa s molokom', 'vzbeite yaitsa s molokom'], hint: 'Взбейте + яйца + с молоком.' } },
      {
        listen: {
          text: 'Жарьте по минуте с каждой стороны.',
          ask: 'How long per side?',
          replies: ['About a minute', 'Ten minutes', 'Until burnt'],
          right: 0,
          why: 'По минуте is a minute each time, so a minute on each side. С каждой стороны means from each side.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you read one recipe sentence, and what do you do with a word you cannot read?',
          look: ['verb', 'ending', 'gloss', 'glossary', 'question'],
          model: 'I find the verb first, then use the endings to see what is acted on and with what, make a literal gloss and then a smooth English line. I log new words in dictionary form and mark a doubt with a question mark.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read a recipe sentence by sentence: find the command verb, read the endings, gloss literally, then smooth.',
      'Log words in dictionary form, aiming at 20, and mark doubts with “?” instead of inventing.',
      'Drafting is the longest step: finish a whole rough draft, then stop and let it rest.',
    ],
    words: [
      { term: 'яйца', means: 'eggs', say: 'YAI-tsah' },
      { term: 'тесто', means: 'dough, batter', say: 'TYEH-stah' },
      { term: 'сковорода', means: 'frying pan', say: 'skah-vah-rah-DAH' },
      { term: 'смешать', means: 'to mix', say: 'smee-SHAHT’' },
      { term: 'взбить', means: 'to beat, whisk', say: 'vzbeet’' },
      { term: 'налить', means: 'to pour', say: 'nah-LEET’' },
      { term: 'жарить', means: 'to fry', say: 'ZHAH-reet’' },
      { term: 'подавать', means: 'to serve', say: 'pah-dah-VAHT’' },
      { term: 'горячий', means: 'hot', say: 'gah-RYAH-chee-y' },
      { term: 'сторона', means: 'a side', say: 'stah-rah-NAH' },
    ],
    homework: {
      deed: 'Project step 2: a rough draft of your whole recipe and a glossary',
      how: '1) Make a page with two columns, the Russian on the left. 2) Work through your recipe one sentence at a time: find the verb, read the endings, write a literal gloss, then a smooth English line on the right. 3) Log at least 20 words in dictionary form with their English and the line. 4) Put a ? by every doubt. 5) Add three notes on places where an ending told you who did what. Save the draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'russ301-15',
    title: 'Project, step 3: check your draft and make it better',
    minutes: 13,
    goals: [
      'Run three checks: the source, the cook and a Russian-speaking reader',
      'Ask a reader politely in Russian and thank them',
      'Keep a change log and fix the typical slips',
    ],
    steps: [
      {
        say: 'Здравствуйте. You have a rough draft. Today it becomes a good one. Checking is where a draft earns trust, so take it as seriously as the writing.',
        board: {
          title: 'RUSS 301 · Lesson 15: Check and improve',
          lines: [
            'Step 3: check, ask a reader, fix, log',
            'Wait a day: fresh eyes catch more',
            'Three checks: source, cook, reader',
            'Result: a corrected page and a change log',
          ],
        },
      },
      { say: 'First, rest. Put the draft away for a day if you can. Slips you read straight past when you were writing jump out when you come back.' },
      {
        say: 'Three checks, each catching a different kind of error. Do them in this order.',
        board: {
          title: 'Three checks',
          lines: [
            '1 Source check: every line against the Russian',
            '2 Cook check: the English alone, can a friend follow?',
            '3 Reader check: a Russian speaker reads both',
            'Fix after each check, and note the change',
          ],
        },
      },
      {
        say: 'Start with the source check, with the Russian and your English side by side. Go line by line, and tick things off.',
        board: {
          title: 'Source check list',
          lines: [
            'Numbers: 2 стакана = 2 glasses',
            'Units: ст. л. tablespoon, ч. л. teaspoon, г, мл',
            'Every command verb has an English step',
            'Every “?” answered, or flagged for your reader',
          ],
        },
      },
      {
        check: {
          ask: 'Which check catches an ingredient you dropped from the English?',
          replies: ['The source check, line against line', 'Reading only the English', 'A spelling check'],
          right: 0,
          why: 'Only a line-by-line comparison with the Russian shows what the English left out. Reading the English alone cannot tell you what is missing from it.',
        },
      },
      {
        say: 'The cook check comes next. Read only your English, as if you could not read Russian. Where would a friend stop and ask what you mean?',
        board: {
          title: 'Typical slips',
          lines: [
            'Mixing up the doer and the thing acted on',
            'ложка with no ст. or ч.: ask, or flag it',
            'Dropping по вкусу (to taste)',
            'Translating word by word, not step by step',
          ],
        },
      },
      { say: 'Say your steps in the order a cook does them. If you must say “and then” a lot, check that no step is missing. If you cook it, watch the hot pan.' },
      {
        say: 'The reader check is the one that makes it trustworthy. You ask a Russian speaker to read both columns. Give them a short, polite request.',
        board: {
          title: 'Asking a reader',
          lines: [
            'Проверьте, пожалуйста, мой перевод.',
            'Спасибо за помощь!',
            'Ask three things: meaning? numbers? anything odd?',
            'Thank them in Russian',
          ],
        },
      },
      { say: 'Notice how soft the request is: пожалуйста, and the polite -те. A reader helping for free deserves the politest Russian you have.' },
      { phrase: { text: 'Проверьте, пожалуйста, мой перевод.', say: 'prah-VYEHR’-tyeh, pah-ZHAH-loo-stah, moy pyeh-ryeh-VOHT', means: 'Please check my translation.' } },
      { phrase: { text: 'Спасибо за помощь!', say: 'spah-SEE-bah zah POH-mahshch', means: 'Thanks for the help!' } },
      { phrase: { text: 'Это правильно?', say: 'EH-tah PRAH-veel’-nah', means: 'Is this correct?' } },
      { phrase: { text: 'Здесь ошибка: надо «со сметаной».', say: 'zdyes’ ah-SHIP-kah, NAH-dah sah smee-TAH-noy', means: 'There is a mistake here: it should be “со сметаной.”' } },
      { say: 'When the reader finds a mistake, do not argue. Check the source and your English, fix it and thank them. Every fix is one you will not repeat.' },
      { say: 'Say these aloud. They are short, reusable lines, good for any reader and any text, not only this recipe.' },
      { speak: { text: 'Проверьте, пожалуйста, мой перевод.', say: 'prah-VYEHR’-tyeh, pah-ZHAH-loo-stah, moy pyeh-ryeh-VOHT', means: 'Please check my translation.' } },
      { speak: { text: 'Спасибо за помощь!', say: 'spah-SEE-bah zah POH-mahshch', means: 'Thanks for the help!' } },
      { speak: { text: 'Это правильно?', say: 'EH-tah PRAH-veel’-nah', means: 'Is this correct?' } },
      {
        check: {
          ask: 'Your source says only «1 ложка сахара». What do you write?',
          replies: ['“1 spoon of sugar (size not stated)” and a flag for your reader', 'One tablespoon, because it is more common', 'Nothing: leave the sugar out'],
          right: 0,
          why: 'Ложка alone is a spoon of unstated size. Pick nothing for the reader: write what the source says, mark the gap, and ask.',
        },
      },
      {
        lab: {
          title: 'Kostya reads your draft',
          at: 2,
          intro: 'Come to the train compartment. Kostya reads Russian and has offered to look at a draft. Watch the checks he runs.',
          steps: [
            {
              do: 'He compares the Russian line with the draft “cold pot”',
              ask: 'How many things are wrong?',
              replies: ['Two: cold and pot', 'One: cold', 'None'],
              right: 0,
              why: 'Горячую is hot, not cold, and сковороду is a frying pan, not a pot. The source check catches both.',
            },
            { do: 'He reads the English alone: “Cook until done.”', see: 'No time given, though the Russian says a minute a side. Kostya writes in the margin: “Where is по минуте?” The cook check shows what a reader cannot find out.' },
            {
              do: 'He asks you: «Это правильно?»',
              ask: 'What does he want to know?',
              replies: ['Whether it is correct', 'Whether it is tasty', 'Whether it is finished'],
              right: 0,
              why: 'Правильно is “correct, right.” Это правильно? is how a reader checks a point with the author.',
            },
            { do: 'Open the change log', see: 'Line 3: “pot” changed to “pan.” Line 4: added “a minute a side.” Every change gets a line, a reason and a date, so you can see your draft improve.' },
          ],
          record: 'Write the first three entries in your change log: the line, the change and the reason.',
          after: 'A page that has been checked three ways can be trusted. Now fix what you found.',
        },
      },
      { say: 'Writing thanks in Russian is a courtesy that readers remember. A reader who feels thanked will help with your next page too.' },
      { say: 'A last method: cover the Russian, translate your English back into Russian, and compare. Differences point to slips.' },
      { translate: { ask: 'Write in Russian: Thanks for the help!', accept: ['Спасибо за помощь', 'spasibo za pomoshch', 'spasibo za pomosh'], hint: 'Спасибо + за + помощь.' } },
      { translate: { ask: 'Write in Russian: Is this correct?', accept: ['Это правильно', 'eto pravilno'], hint: 'Это + правильно.' } },
      {
        listen: {
          text: 'Здесь ошибка: надо «со сметаной».',
          ask: 'What does the reader say?',
          replies: ['A mistake here: it should be «со сметаной»', 'This is correct', 'The sour cream is gone'],
          right: 0,
          why: 'Ошибка is a mistake, and надо is “it should be, it is necessary.” He points out the mistake and gives the fix.',
        },
      },
      {
        note: {
          prompt: 'Write your plan for the three checks: which day you start, who your reader is and what you will ask them.',
          example: 'Source check Tuesday, cook check Wednesday, my friend Dina reads Thursday.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Rest the draft, then run three checks: source (line by line), cook (the English alone) and a Russian-speaking reader.',
      'The usual slips: doer and object swapped, a measure with no unit, a dropped по вкусу, word-by-word translation.',
      'Ask politely (Проверьте, пожалуйста…), take corrections gladly, and log every change with its reason.',
    ],
    words: [
      { term: 'ошибка', means: 'a mistake', say: 'ah-SHIP-kah' },
      { term: 'правильно', means: 'correct, correctly', say: 'PRAH-veel’-nah' },
      { term: 'черновик', means: 'a draft', say: 'chyer-nah-VEEK' },
      { term: 'исправить', means: 'to fix, correct', say: 'ees-PRAH-veet’' },
      { term: 'сравнить', means: 'to compare', say: 'srahv-NEET’' },
      { term: 'читатель', means: 'reader', say: 'chee-TAH-tyel’' },
      { term: 'помощь', means: 'help', say: 'POH-mahshch' },
      { term: 'число', means: 'a number', say: 'chees-LOH' },
      { term: 'пропустить', means: 'to skip, leave out', say: 'prah-poo-STEET’' },
    ],
    homework: {
      deed: 'Project step 3: check your draft three ways and keep a change log',
      how: '1) Rest the draft for a day. 2) Source check: put the Russian and the English side by side and tick every number, unit and command verb; fix what you find. 3) Cook check: read only the English and mark every place a friend would get stuck; fix those. 4) Send your page to your reader with Проверьте, пожалуйста, мой перевод, and ask about meaning, numbers and anything odd. 5) Keep a change log of at least five changes, each with the line and the reason.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'russ301-16',
    title: 'Project, step 4: finish it, show it, name it',
    minutes: 12,
    goals: [
      'Finish the page with a title, a source credit and a reader’s note',
      'Name the project honestly on a résumé and in a portfolio',
      'Tell the project in thirty seconds and choose what to read next',
    ],
    steps: [
      {
        say: 'Здравствуйте. This is the last sitting. You finish the page, and you learn to show it, because work that nobody can see does not help you.',
        board: {
          title: 'RUSS 301 · Lesson 16: Finish and show it',
          lines: [
            'Step 4: polish, credit, save, show',
            'Name it on a résumé and in a portfolio',
            'Tell it in thirty seconds',
            'Choose what to read next',
          ],
        },
      },
      { say: 'Polish first. Read the page once more from top to bottom for spelling and layout, and fix what the reader found. Then it is ready to show.' },
      {
        say: 'A finished page has the same parts every time.',
        board: {
          title: 'The finished page',
          lines: [
            'Title in Russian and English',
            'Two columns, glossary, three case notes',
            'Source: title, site, date read',
            'Reader: who checked it, and when',
          ],
        },
      },
      { say: 'Always credit the source. It is honest and it tells a reader where to find the original. To share publicly, ask permission or use a free text.' },
      {
        check: {
          ask: 'Why should the page name its source?',
          replies: ['It is honest and respects the author', 'It makes the page longer', 'Russian grammar requires it'],
          right: 0,
          why: 'Crediting a source is basic honesty and lets others check your work. It also protects you: a page that names its source cannot be taken for a claim of authorship.',
        },
      },
      {
        say: 'Save it as a PDF, plus the editable file. Keep both in a folder you can find, such as a portfolio folder with a clear name.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: Russian, reading (say your level honestly)',
            'Project: Translated a one-page Russian recipe, with',
            'a 20-word glossary, checked line by line and by a reader',
            'Add a link to the PDF; do not claim fluency',
          ],
        },
      },
      { say: 'Honest is stronger than grand. “Reading Russian, with a project to show” beats “fluent,” and a reader can check it in a minute.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Translated a one-page Russian recipe, reviewed by a Russian speaker', 'Fluent in Russian', 'Professional Russian translator'],
          right: 0,
          why: 'It says what you did and how it was checked, and a reader can see the proof. “Fluent” and “professional” claim far more than one page shows.',
        },
      },
      { say: 'Now say it in Russian. Notice перевёл for a man, перевела for a woman: the past ending shows who is speaking, as you saw in lesson nine.' },
      { phrase: { text: 'Я перевёл рецепт блинов.', say: 'ya pyeh-ryeh-VYOL ryeh-TSEPT blee-NOHF', means: 'I translated a pancake recipe. (a woman: перевела)' } },
      { phrase: { text: 'Я читаю по-русски.', say: 'ya chee-TAH-yoo pah-ROO-skee', means: 'I read Russian.' } },
      { phrase: { text: 'Это мой первый перевод.', say: 'EH-tah moy PYER-vih-y pyeh-ryeh-VOHT', means: 'This is my first translation.' } },
      { phrase: { text: 'Я хочу читать больше.', say: 'ya khah-CHOO chee-TAHT’ BOHL’-sheh', means: 'I want to read more.' } },
      {
        say: 'For an interview, tell it in thirty seconds. Four short parts, in order.',
        board: {
          title: 'In an interview, thirty seconds',
          lines: [
            'Situation: I wanted to read real Russian',
            'What I did: read, glossed, drafted, checked',
            'How I checked: source, cook, a Russian reader',
            'What I learned: endings carry the meaning',
          ],
        },
      },
      { say: 'Practice it aloud twice. Short and specific wins: name the page, the checks and one thing you learned. Do not read from a script.' },
      { say: 'These are short sentences you can really use. Say them aloud until they come out in one breath.' },
      { speak: { text: 'Я читаю по-русски.', say: 'ya chee-TAH-yoo pah-ROO-skee', means: 'I read Russian.' } },
      { speak: { text: 'Это мой первый перевод.', say: 'EH-tah moy PYER-vih-y pyeh-ryeh-VOHT', means: 'This is my first translation.' } },
      { speak: { text: 'Я хочу читать больше.', say: 'ya khah-CHOO chee-TAHT’ BOHL’-sheh', means: 'I want to read more.' } },
      {
        say: 'And what next? Reading is a daily habit, so build on what you have.',
        board: {
          title: 'What to read next',
          lines: [
            'Short tales and graded readers, in small pieces',
            'Texts you care about: menus, news, poems',
            'Ten minutes a day, with a word log',
            'RUSS 302: speaking with people',
          ],
        },
      },
      {
        check: {
          ask: 'In an interview, what makes your project convincing?',
          replies: ['A real page, and how you checked it', 'A long list of words', 'A promise to improve later'],
          right: 0,
          why: 'Proof beats promise. A real page, a description of the checks and a reader’s name show habits that carry over to any job that needs careful reading.',
        },
      },
      { say: 'You did something real in four sittings. The page you made is a piece of evidence that you can read, check and finish.' },
      { translate: { ask: 'Write in Russian: I read Russian.', accept: ['Я читаю по-русски', 'Я читаю по русски', 'ya chitayu po-russki', 'ya chitayu po russki'], hint: 'Я читаю + по-русски.' } },
      { translate: { ask: 'Write in Russian: This is my first translation.', accept: ['Это мой первый перевод', 'eto moy pervyy perevod', 'eto moi pervyi perevod'], hint: 'Это + мой первый перевод.' } },
      {
        listen: {
          text: 'Я хочу читать больше.',
          ask: 'What does the speaker want?',
          replies: ['To read more', 'To write more', 'To eat more'],
          right: 0,
          why: 'Хочу is “I want,” читать is “to read” and больше is “more.” It is the sentence of a learner who means to keep going.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for the project, and your thirty-second answer in four short sentences.',
          example: 'Translated a one-page Russian recipe with a 20-word glossary, checked line by line and by a Russian speaker.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a title in both languages, a source credit, the reader’s name and the date, and save a PDF.',
      'Name it honestly: say what you did and how it was checked, and do not claim fluency.',
      'Tell it in thirty seconds: situation, what you did, how you checked, what you learned. Then keep reading ten minutes a day.',
    ],
    words: [
      { term: 'перевёл', means: 'translated (a man; a woman: перевела)', say: 'pyeh-ryeh-VYOL' },
      { term: 'блины', means: 'pancakes', say: 'blee-NIH' },
      { term: 'по-русски', means: 'in Russian', say: 'pah-ROO-skee' },
      { term: 'первый', means: 'first', say: 'PYER-vih-y' },
      { term: 'хотеть', means: 'to want', say: 'khah-TYET’' },
      { term: 'больше', means: 'more', say: 'BOHL’-sheh' },
      { term: 'источник', means: 'a source', say: 'ees-TOCH-neek' },
      { term: 'результат', means: 'a result', say: 'ryeh-zool’-TAHT' },
      { term: 'проект', means: 'a project', say: 'prah-YEKT' },
    ],
    homework: {
      deed: 'Project step 4: finish the page, save a PDF and write your résumé line',
      how: '1) Fix everything your reader found and read the page once more for spelling. 2) Add a title in Russian and English, the source (title, site, date read) and your reader’s name, if they agree to be named. 3) Save it as a PDF and keep the editable file with it. 4) Write your résumé line and your thirty-second answer. 5) Show the page to one real person and tell it aloud in thirty seconds.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Анну видит Олег. Who sees whom?',
    replies: ['Anna sees Oleg', 'Oleg sees Anna', 'They see each other', 'They both see a friend'],
    right: 1,
    why: 'Олег is the plain nominative, so he is the doer. Анну ends in -у: Anna is the one seen, the accusative. The order is only a style choice.',
  },
  {
    ask: 'In «Я пишу письмо брату», which job does брату do?',
    replies: ['The doer of the writing', 'The thing written', 'To whom: the dative', 'With whom: the instrumental'],
    right: 2,
    why: 'Брату ends in -у as the dative of брат: to the brother. Я is the doer and письмо the thing written.',
  },
  {
    ask: 'Which form completes: «Мы говорим о ___»?',
    replies: ['сестре', 'сестру', 'сестра', 'сестрой'],
    right: 0,
    why: 'О (about) takes the prepositional, and the prepositional of сестра is сестре. Сестру is the accusative, сестра the nominative and сестрой the instrumental.',
  },
  {
    ask: 'Which part do писать, подпись and описать share as their root?',
    replies: ['под', 'пис', 'оп', 'ать'],
    right: 1,
    why: 'Пис- is the root, write. Под- and о- are prefixes (under, about) and -ать is a verb ending. The prefixes only steer the idea.',
  },
  {
    ask: 'The root is ход (going). A sign says «ВЫХОД». With вы- meaning “out,” what is it?',
    replies: ['Entrance', 'Crossing', 'Waiting room', 'Exit'],
    right: 3,
    why: 'Вы- plus ход is out-going: exit. Entrance is вход with в-, in, and a crossing is переход.',
  },
  {
    ask: 'The word «читатель» is a verb root plus the suffix -тель. A suffix like that makes…',
    replies: ['a place', 'an action', 'a person who does it', 'an adjective'],
    right: 2,
    why: 'A -тель on a verb root makes a person who does the thing: читатель, a reader, like писатель, a writer, and учитель, a teacher.',
  },
  {
    ask: 'Which cursive letter looks like a Latin u?',
    replies: ['и', 'у', 'ч', 'ь'],
    right: 0,
    why: 'Cursive и looks like a u. Cursive у has a tail and looks more like y, and ь looks like b. Cursive т looks like m, д like g and п like n.',
  },
  {
    ask: 'A friend texts «Спс!))». What does she mean?',
    replies: ['Sorry, with a smile', 'Please stop', 'Hi, how are you', 'Thanks, with a smile'],
    right: 3,
    why: 'Спс is спасибо, thanks. A row of closing brackets is a smile, and more brackets is a bigger one.',
  },
  {
    ask: 'What does the menu line «Пельмени со сметаной, без лука» mean?',
    replies: ['Dumplings with sour cream, without onion', 'Dumplings with onion, without sour cream', 'Dumplings without sour cream or onion', 'Sour cream with onion dumplings'],
    right: 0,
    why: 'Со asks for the instrumental: with sour cream. Без asks for the genitive: without onion, лука from лук. Read each little word with its case.',
  },
  {
    ask: 'In «Звучал мне долго голос нежный», which word is the doer, the one that sounded?',
    replies: ['мне', 'долго', 'голос', 'нежный'],
    right: 2,
    why: 'Голос is the plain nominative: the voice sounded. Мне is the dative (to me), долго an adverb (a long time), and нежный an adjective belonging to голос.',
  },
  {
    ask: 'Which phrase means “about a new school”?',
    replies: ['о новую школу', 'о новой школе', 'о новая школа', 'о новым школом'],
    right: 1,
    why: 'О (about) takes the prepositional, and a feminine prepositional is -ой and -е: о новой школе. The adjective copies its noun’s gender and case.',
  },
  {
    ask: 'Which means “with friends”?',
    replies: ['с друзей', 'с друзьям', 'с друзьях', 'с друзьями'],
    right: 3,
    why: 'С asks for the instrumental, and the instrumental plural ends in -ами or -ями: с друзьями. Друзьям is dative, друзьях prepositional and друзей genitive.',
  },
  {
    ask: 'The root of «переделать» is дел-, “do.” With пере-, “again,” what does it mean?',
    replies: ['to redo', 'to finish off', 'to carry away', 'to bring'],
    right: 0,
    why: 'Пере- means again or over, so переделать is to do over. To finish off is доделать with до-, and the other two come from the root нос-.',
  },
  {
    ask: 'A friend texts «Мб в кафе?». What does she suggest?',
    replies: ['Mom is in the cafe', 'No cafe', 'Maybe in a cafe?', 'The cafe is closed'],
    right: 2,
    why: 'Мб is a clipped может быть, “maybe.” With в кафе and the question mark, it is a suggestion: maybe at a cafe?',
  },
  {
    ask: 'In «Я ещё не получила посылку», which word shows that a woman wrote it?',
    replies: ['посылку', 'получила', 'ещё', 'не'],
    right: 1,
    why: 'The past tense takes -ла for a woman and no ending for a man: получила. The other words do not change with the speaker.',
  },
  {
    ask: 'A Russian form shows the date 03.09.1999. Which date does it mean?',
    replies: ['March 9, 1999', '3 June 1999', '9 March 2003', '3 September 1999'],
    right: 3,
    why: 'Russian dates run day, month, year, so 03.09.1999 is the third of September. Reading it in the American order gives March 9, a different date.',
  },
  {
    ask: 'A headline says «Музей откроет выставку о Пушкине». Which summary line is accurate?',
    replies: ['A museum will open an exhibition about Pushkin.', 'A museum opened an exhibition by Pushkin.', 'A museum closed an exhibition about Pushkin.', 'Pushkin will visit a museum on Friday.'],
    right: 0,
    why: 'Откроет is the future, “will open,” and о Пушкине is “about Pushkin.” Do not change the tense, the topic or add a date the headline does not give.',
  },
  {
    ask: 'A hotel notice says «Выезд до 12:00». What is the best English?',
    replies: ['Exit at midnight', 'Departure for 12 people', 'Check-out by 12:00', 'Breakfast until 12:00'],
    right: 2,
    why: 'In a hotel, выезд is check-out and до means “by” or “until.” 12:00 on a 24-hour clock is noon. Midnight would be 00:00.',
  },
  {
    ask: 'In a recipe, «Налейте тесто на горячую сковороду», what do you pour, and where?',
    replies: ['The pan, onto the batter', 'The batter, onto a hot pan', 'Hot water, onto the batter', 'The batter, into a cold pot'],
    right: 1,
    why: 'Тесто is the object of Налейте: the batter. На горячую сковороду is “onto a hot frying pan,” where it goes. Горячую is hot, and сковороду is a frying pan.',
  },
  {
    ask: 'Your source says only «1 ложка сахара». What is the best choice in your translation?',
    replies: ['Write 1 tablespoon', 'Write 1 teaspoon', 'Write “1 spoon (size not stated)” and ask your reader', 'Leave the sugar out'],
    right: 2,
    why: 'Ложка alone does not say whether it is ст. л. or ч. л. Write what the source says, mark the gap and ask, rather than choose a size and hope.',
  },
];
