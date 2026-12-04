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
];
