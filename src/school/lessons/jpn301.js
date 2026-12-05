// JPN 301 — Reading Real Japanese. Professor Noboru Tsukamoto, the Moon Window
// Room in the Sakura Pavilion. The first reading class: how kanji are built
// (radicals that hint at meaning, a part that hints at sound), why most have two
// readings (on and kun) and what okurigana do; the long noun-describing clauses
// of written Japanese (a plain-form clause set in front of its noun, no "that" or
// "which") and a four-step way to untangle a long sentence; the stock of words on
// menus, signs and notices (set meals, -chū, -kinshi, tax, hours, closing days);
// and one short, made-up news story read with a dictionary (headlines, plain
// style, finding the dictionary form, looking up whole words). Kanji are used
// from here on, with the reading beside any that has not been taught; a `say`
// line gives the Hepburn romanization and, where it fits, an English-friendly
// respelling with no capitals. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn301-1',
    title: 'How kanji work: radicals, two readings and okurigana',
    minutes: 14,
    goals: [
      'Break an unknown kanji into its parts and guess at its meaning',
      'Tell the kun reading from the on reading, and know which to expect',
      'Use okurigana to read words like 食べる and 大きい',
    ],
    steps: [
      {
        say: 'Welcome back. This class is about reading. Today you learn how kanji are built, so that a new one is a puzzle, not a wall.',
        board: {
          title: 'JPN 301 · How kanji work',
          lines: [
            'Kanji carry meaning; kana carry sound and grammar',
            'Radicals: the parts inside a kanji',
            'Two readings: on (Chinese) and kun (Japanese)',
            'Okurigana: the kana written after the kanji',
          ],
        },
      },
      { say: 'Kanji came to Japan from China over a thousand years ago. The Japanese borrowed the characters, but they kept their own spoken words.' },
      {
        say: 'Look at a real sentence. The content words are kanji. The grammar is hiragana. That split is the first thing to see on any page.',
        board: {
          title: 'Kanji for content, kana for grammar',
          lines: [
            '私は学生です。',
            'watashi wa gakusei desu.',
            '私 = I · 学生 = student  (kanji: the meaning)',
            'は · です  (hiragana: the grammar)',
          ],
        },
      },
      { say: 'You see the kanji wall behind me. Japan’s everyday list has 2,136 kanji. Children learn the first 1,026 in six years. You do not need them all today.' },
      {
        say: 'Most kanji are built from parts. The part that hints at meaning is the radical. Learn a few radicals and a stranger starts to talk.',
        board: {
          title: 'Four radicals',
          lines: [
            '氵 water: 海 umi sea · 池 ike pond · 泳ぐ oyogu swim',
            '言 words: 話す hanasu talk · 語 go language · 読む yomu read',
            '木 tree: 林 hayashi woods · 森 mori forest',
            '亻 person: 休む yasumu rest · 住む sumu live',
            'A radical is a hint, not a whole answer',
          ],
        },
      },
      { say: '休む is a person leaning on a tree: rest. And 森 is three trees: a forest. Whoever designed these kanji had a sense of humor.' },
      {
        check: {
          ask: 'You meet 語 for the first time. It has 言 on its left. What is your best first guess?',
          replies: ['It has to do with water', 'It has to do with words or language', 'It has to do with a person resting'],
          right: 1,
          why: '言 is the words radical. 語 is go, “language”, as in 日本語. The radical points to the area; it does not give the whole meaning.',
        },
      },
      {
        say: 'Here is a harder one. 湖. Water on the left, so it is about water. It means lake: mizuumi. The right-hand part is a sound hint: ko.',
        board: {
          title: 'A part for meaning, a part for sound',
          lines: [
            '湖 ko / mizuumi — lake: 氵 (water) + 胡 (ko)',
            '青 sei is the sound part in all three of these:',
            '晴 sei — clear sky (日 sun)',
            '清 sei — clean, pure (氵 water)',
            '静 sei — quiet (also shizuka)',
          ],
        },
      },
      { phrase: { text: '日本語', say: 'nihongo · nee-hohn-goh', means: 'the Japanese language' } },
      {
        say: 'Now the surprise. Most kanji have at least two readings. 山 is yama when it stands alone, but san in 富士山. Which one is it? It depends.',
        board: {
          title: 'On and kun readings',
          lines: [
            '山: kun やま yama · on サン san (富士山 Fujisan)',
            '水: kun みず mizu · on スイ sui (水曜日 suiyōbi)',
            '人: kun ひと hito · on ジン jin / ニン nin (日本人 nihonjin)',
            '月: kun つき tsuki · on ゲツ getsu / ガツ gatsu (一月 ichigatsu)',
            'Dictionaries print on in katakana, kun in hiragana',
          ],
        },
      },
      { say: 'The on reading is the old Chinese sound, bent to fit Japanese. The kun reading is the native Japanese word that the kanji was matched with.' },
      { phrase: { text: '富士山', say: 'Fujisan · foo-jee-sahn', means: 'Mount Fuji (the on reading, san)' } },
      { speak: { text: '山は大きいです。', say: 'yama wa ōkii desu · yah-mah wah oh-kee-ee dess', means: 'The mountain is big' } },
      { say: 'A rule of thumb: a kanji alone is usually read kun (山 yama, 人 hito). In a word of two or more kanji it is usually read on (日本語, 学生).' },
      { say: 'Usually, not always. 本 is hon even alone, and names like 山田, Yamada, keep the kun reading inside a compound. Treat the rule as a good first guess.' },
      {
        check: {
          ask: 'You know 火曜日 is kayōbi. 火山 means “volcano”. Which reading is your best guess?',
          replies: ['hiyama', 'kazan', 'hiyaman'],
          right: 1,
          why: 'A compound is usually read on. 火 is ka (as in kayōbi), and 山 becomes zan. Kazan, volcano.',
        },
      },
      {
        say: 'Third thing: okurigana. These are the kana after a kanji. In 食べる, the kanji 食 holds the meaning. The べる carries the verb ending.',
        board: {
          title: 'Okurigana',
          lines: [
            '食べる taberu · 食べます tabemasu · 食べた tabeta',
            'The kanji stays. The kana after it changes.',
            '大きい ōkii (big) · 大学 daigaku (university)',
            '小さい chiisai (small) · 小学生 shōgakusei',
            '新しい atarashii (new) · 新宿 Shinjuku',
          ],
        },
      },
      { say: 'Okurigana tell you which reading you have. 大きい ends in い, so it is the kun ōki-. 大学 has no kana, so it is the on dai.' },
      { say: 'And watch 生. It is sei in 学生, ikiru in 生きる, umareru in 生まれる. When a kanji has many readings, check its neighbors and its okurigana first.' },
      { phrase: { text: '食べる', say: 'taberu · tah-beh-roo', means: 'to eat (食 + okurigana べる)' } },
      { phrase: { text: '大きい山', say: 'ōkii yama · oh-kee-ee yah-mah', means: 'a big mountain' } },
      { phrase: { text: '私は学生です。', say: 'watashi wa gakusei desu · wah-tah-shee wah gah-koo-seh dess', means: 'I am a student' } },
      { speak: { text: '日本語', say: 'nihongo · nee-hohn-goh', means: 'the Japanese language' } },
      { speak: { text: '森の学校', say: 'mori no gakkō · moh-ree noh gahk-koh', means: 'the school in the forest' } },
      // the first lab: Ren's comics, with furigana
      {
        lab: {
          title: 'Decoding kanji at the bookstall',
          at: 2,
          intro: 'Come over to the bookstall. Ren has a comic and some kanji we have not studied. Use the parts and the readings.',
          steps: [
            { do: 'Open the comic and look beside the kanji', see: 'Tiny kana are printed beside the hard kanji: furigana. Comics and children’s books print them everywhere. Newspapers print them only now and then.' },
            {
              do: 'Read the title: 森の学校',
              ask: 'The kanji 森 is three trees. What does it suggest?',
              replies: ['A forest', 'A single tree', 'A house'],
              right: 0,
              why: 'Three trees make a forest: mori. The title is “The School in the Forest”.',
            },
            {
              do: 'Find a harbor page: 港',
              ask: 'You see 港 with the water radical. What kind of word is it likely to be?',
              replies: ['A mountain path', 'A tree', 'Something about water, such as a harbor'],
              right: 2,
              why: 'The water radical 氵 hints at water. 港 is minato, a harbor. Ren’s furigana agrees: みなと.',
            },
            {
              do: 'Read the sign 日本人',
              ask: 'Ren asks which reading of 人 fits in 日本人 (a Japanese person).',
              replies: ['hito', 'jin', 'tsuki'],
              right: 1,
              why: 'In a compound the on reading is the safe guess: nihonjin. Alone, 人 is hito. In 三人, it is nin.',
            },
            {
              do: 'Add okurigana to 食',
              ask: 'Ren writes 食 on a card. Which spelling is “to eat”, taberu?',
              replies: ['食べる', '食る', '食いる'],
              right: 0,
              why: '食べる: the kanji plus the okurigana べる. The kana carry the verb ending. Without them it would not be a verb.',
            },
          ],
          record: 'Pick three kanji from today and write what the parts of each tell you about its meaning.',
          after: 'Reading kanji is detective work. You now carry the first tools: the radical, the neighbors and the kana after it.',
        },
      },
      { translate: { ask: 'Type the reading of 山 as a word on its own (romaji is fine)', accept: ['やま', 'yama'], hint: 'ya…' } },
      { translate: { ask: 'Type the reading of 学生 (romaji is fine)', accept: ['がくせい', 'gakusei'], hint: 'It is the on reading: gaku…' } },
      { translate: { ask: 'Write “to eat” in Japanese, with okurigana (kana or romaji)', accept: ['食べる', 'たべる', 'taberu'], hint: 'the kanji 食 plus べ…' } },
      {
        listen: {
          text: '山は大きいです。',
          ask: 'What did she say?',
          replies: ['The mountain is big', 'The sea is big', 'The mountain is far'],
          right: 0,
          why: 'Yama wa ōkii desu: the mountain is big. 海 would be umi, the sea.',
        },
      },
      {
        check: {
          ask: 'The word 小さい ends in さい. Which reading of 小 is it using?',
          replies: ['The on reading, shō', 'The native reading, chii-', 'The reading ko-ko'],
          right: 1,
          why: 'The okurigana さい mark the native stem: chiisa-i. Compounds like 小学生 (shōgakusei) use the on reading shō.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick three kanji from today. For each, write its parts, a guess at its meaning, and one reading.',
          example: '森 — three trees → forest — mori',
        },
      },
      { say: 'Good. From now on, when a kanji looks strange, ask three questions. What is the radical? What are its neighbors? What follows it?' },
    ],
    recap: [
      'Kanji carry the meaning and kana carry the grammar; most kanji have a radical that hints at meaning and a part that hints at sound.',
      'Most kanji have a kun reading (native) and an on reading (Chinese); alone it is usually kun, in a compound usually on.',
      'Okurigana, the kana after a kanji, carry the ending and show which reading you have: 食べる, 大きい.',
      'Furigana are small kana beside a kanji; comics and children’s books print them, newspapers seldom do.',
    ],
    words: [
      { term: '漢字 (kanji)', means: 'Chinese characters used in Japanese', say: 'kahn-jee' },
      { term: '音読み (on’yomi)', means: 'the Chinese-derived reading of a kanji', say: 'ohn-yoh-mee' },
      { term: '訓読み (kun’yomi)', means: 'the native Japanese reading of a kanji', say: 'koon-yoh-mee' },
      { term: '送り仮名 (okurigana)', means: 'kana after a kanji, showing the ending and reading', say: 'oh-koo-ree-gah-nah' },
      { term: '振り仮名 (furigana)', means: 'small kana printed beside a kanji', say: 'foo-ree-gah-nah' },
      { term: '山 (yama)', means: 'mountain', say: 'yah-mah' },
      { term: '森 (mori)', means: 'forest', say: 'moh-ree' },
      { term: '海 (umi)', means: 'sea', say: 'oo-mee' },
      { term: '湖 (mizuumi)', means: 'lake', say: 'mee-zoo-oo-mee' },
      { term: '日本語 (nihongo)', means: 'the Japanese language', say: 'nee-hohn-goh' },
      { term: '食べる (taberu)', means: 'to eat', say: 'tah-beh-roo' },
      { term: '大きい (ōkii)', means: 'big', say: 'oh-kee-ee' },
      { term: '小さい (chiisai)', means: 'small', say: 'chee-sah-ee' },
    ],
    homework: {
      deed: 'Decode ten kanji by their parts and readings',
      how: 'Open a Japanese comic page, a children’s book or the Japanese Wikipedia. Copy ten kanji. For each, name the radical, guess the meaning, then check it at jisho.org (search by pasting the kanji). Mark each one on or kun.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn301-2',
    title: 'Long sentences: clauses that describe a noun',
    minutes: 14,
    goals: [
      'Put a plain-form clause in front of a noun, the way Japanese does',
      'Find the main verb and the clause that describes a noun',
      'Read a long sentence by bracketing the clause first',
    ],
    steps: [
      {
        say: 'Written Japanese loves long sentences. They are not as scary as they look. Most of them are one noun with a lot of description hung in front.',
        board: {
          title: 'JPN 301 · Clauses before nouns',
          lines: [
            'English: the book that I read (the clause comes after)',
            'Japanese: 読んだ本 (the clause comes BEFORE the noun)',
            'No “that”, “which” or “who”: the plain form does it',
            'Find the noun, then the clause that leads to it',
          ],
        },
      },
      {
        say: 'Start small. 本 is a book. Put a plain-form verb right before it and you have “the book (I) read”. Add words to the left, one at a time.',
        board: {
          title: 'Building the clause',
          lines: [
            '本 hon — a book',
            '読んだ本 yonda hon — the book (I) read',
            '昨日読んだ本 kinō yonda hon — the book I read yesterday',
            '私が昨日読んだ本 watashi ga kinō yonda hon',
            '= the book that I read yesterday',
          ],
        },
      },
      { phrase: { text: '昨日読んだ本', say: 'kinō yonda hon · kee-noh yohn-dah hohn', means: 'the book I read yesterday' } },
      { say: 'Notice 私が, not 私は. Inside the clause, the one who acts is normally marked with が. A は belongs to the whole sentence, so it stays outside.' },
      { say: 'In writing you may also see の in that spot: 私の読んだ本. It means the same thing as 私が読んだ本. Do not take it for “my”.' },
      {
        say: 'Other words go in front of a noun the same way. An い-adjective goes in as it is. A な-adjective keeps its な. A verb takes its plain form.',
        board: {
          title: 'What can stand before a noun',
          lines: [
            '安い店 yasui mise — a cheap shop',
            '静かな町 shizuka na machi — a quiet town',
            '先生が書いた本 sensei ga kaita hon',
            '食べなかったケーキ tabenakatta kēki — the cake not eaten',
            '住んでいる町 sunde iru machi — the town (one) lives in',
          ],
        },
      },
      { speak: { text: '静かな町', say: 'shizuka na machi · shee-zoo-kah nah mah-chee', means: 'a quiet town' } },
      { phrase: { text: '友だちが住んでいる町', say: 'tomodachi ga sunde iru machi', means: 'the town where my friend lives' } },
      { say: 'See 住んでいる町? English needs “where”. Japanese uses no word at all: the verb 住んでいる sits in front of 町, and 町 is the place.' },
      {
        check: {
          ask: 'What does 先生が書いた本 mean?',
          replies: ['The teacher’s book', 'The book the teacher wrote', 'The teacher who wrote a book'],
          right: 1,
          why: '書いた is the plain past, right before 本, so “the teacher wrote” describes the book. “The teacher’s book” would be 先生の本.',
        },
      },
      { say: 'That last pair is a trap. 先生の本 is the teacher’s book. 先生が書いた本 is the book the teacher wrote. One small word changes the whole picture.' },
      {
        say: 'Now a method. When a long sentence stops you, do these four things in order. Do them with a pencil if you like.',
        board: {
          title: 'Untangling a long sentence',
          lines: [
            '1  Find the main verb at the very end (です, ます, た, る)',
            '2  Find a plain verb or adjective right before a noun',
            '3  Read that clause from its verb back to its start',
            '4  Say “the noun that …”, then drop it into the sentence',
          ],
        },
      },
      {
        say: 'Let us run the method on a real-sounding sentence. It has the shape of a hundred sentences you will meet.',
        board: {
          title: 'Worked example',
          lines: [
            '私が昨日駅の近くで見つけた店は、とても安いです。',
            'Main: 店は、とても安いです = The shop is very cheap.',
            'Clause: 私が昨日駅の近くで見つけた = I found (it) near the station yesterday',
            'The noun it describes: 店 (mise, shop)',
            'The shop I found near the station yesterday is very cheap.',
          ],
        },
      },
      { say: 'No word means “that” or “where”. 見つけた sits right before 店, and that closeness is the whole signal. Brackets first, translation second.' },
      { speak: { text: '私が昨日駅の近くで見つけた店', say: 'watashi ga kinō eki no chikaku de mitsuketa mise', means: 'the shop I found near the station yesterday' } },
      { speak: { text: '昨日読んだ本', say: 'kinō yonda hon · kee-noh yohn-dah hohn', means: 'the book I read yesterday' } },
      { phrase: { text: '先生が書いた本', say: 'sensei ga kaita hon · sen-seh gah kah-ee-tah hohn', means: 'the book the teacher wrote' } },
      {
        say: 'Descriptions can stack. In 駅の近くにある小さい店, two things describe the shop: it is near the station, and it is small.',
        board: {
          title: 'Stacked descriptions',
          lines: [
            '駅の近くにある小さい店',
            'eki no chikaku ni aru chiisai mise',
            'near the station + there is + small + shop',
            '= the small shop near the station',
          ],
        },
      },
      { phrase: { text: '駅の近くにある小さい店', say: 'eki no chikaku ni aru chiisai mise', means: 'the small shop near the station' } },
      {
        check: {
          ask: 'In 昨日買った本は高いです, which part describes 本?',
          replies: ['昨日買った', '本は高い', '高いです'],
          right: 0,
          why: '買った is the plain past, right before 本: “the book (I) bought yesterday”. 高いです (it is expensive) is the main verb of the sentence.',
        },
      },
      // the second lab: the sentence strips
      {
        lab: {
          title: 'Sentence strips on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have a sentence cut into strips. We will find the clause and clip it out.',
          steps: [
            { do: 'Read the whole strip aloud', see: 'The strip says 私が昨日駅の近くで見つけた店は、とても安いです。 Professor Tsukamoto slides a paper bracket over the long middle part.' },
            {
              do: 'Find the main verb',
              ask: 'Which word closes the whole sentence?',
              replies: ['見つけた', '近くで', '安いです'],
              right: 2,
              why: '安いです ends the sentence, so it is the main verb. 見つけた closes only the clause inside the bracket.',
            },
            {
              do: 'Find the noun the clause describes',
              ask: 'Which noun does 見つけた describe?',
              replies: ['駅', '店', '私'],
              right: 1,
              why: '見つけた sits right before 店. “The shop (that) I found.” 駅 is only where it happened.',
            },
            {
              do: 'Ask who found the shop',
              ask: 'Inside the clause, who did the finding?',
              replies: ['The shop', 'The station', 'I (私が)'],
              right: 2,
              why: 'The actor inside a clause takes が: 私が見つけた. I found it.',
            },
            {
              do: 'Try the second strip: 友だちが住んでいる町は静かです。',
              ask: 'What is quiet?',
              replies: ['The town where my friend lives', 'My friend', 'The station'],
              right: 0,
              why: '友だちが住んでいる町: “the town where my friend lives”. 静かです is the main verb, and the town is what is quiet.',
            },
          ],
          record: 'Pick a long sentence from any Japanese page. Copy it, then bracket the clause before each noun.',
          after: 'That is the trick. Brackets first, translation second. Even a news sentence comes apart when you start at the end.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): the book I read yesterday', accept: ['昨日読んだ本', '私が昨日読んだ本', 'きのう読んだ本', '昨日よんだ本', 'きのうよんだほん', 'わたしがきのうよんだほん', 'kino yonda hon', 'kinō yonda hon', 'kinou yonda hon', 'watashi ga kinō yonda hon', 'watashi ga kinou yonda hon'], hint: 'kinō … hon' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): a quiet town', accept: ['静かな町', 'しずかな町', 'しずかなまち', 'shizuka na machi', 'shizukana machi'], hint: 'shizuka … machi' } },
      {
        listen: {
          text: '先生が書いた本',
          ask: 'What did she say?',
          replies: ['The teacher’s book', 'The book the teacher wrote', 'The book the teacher bought'],
          right: 1,
          why: 'Sensei ga kaita hon: “the book the teacher wrote”. For “the teacher’s book” you would hear sensei no hon.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a friend how you untangle a long Japanese sentence with a clause before a noun.',
          look: ['verb', 'end', 'noun', 'clause', 'plain', 'bracket'],
          model: 'Find the main verb at the end. Find a plain verb or adjective right before a noun: that is a clause describing it. Read the clause back from its verb, then put “the noun that …” into the sentence.',
        },
      },
      { say: 'You will use this every time you read. Next time you take it into real places: menus, signs and notices on a wall.' },
    ],
    recap: [
      'A clause comes before its noun, in the plain form, with no word for “that”: 読んだ本, the book (I) read.',
      'Inside the clause the actor takes が (or の in writing): 私が昨日読んだ本. A な-adjective keeps its な: 静かな町.',
      'Method: find the main verb at the end, find the clause before a noun, read it back from its verb, then fit it in.',
      '先生の本 is the teacher’s book; 先生が書いた本 is the book the teacher wrote.',
    ],
    words: [
      { term: '昨日 (kinō)', means: 'yesterday', say: 'kee-noh' },
      { term: '読む (yomu)', means: 'to read', say: 'yoh-moo' },
      { term: '買う (kau)', means: 'to buy', say: 'kah-oo' },
      { term: '書く (kaku)', means: 'to write', say: 'kah-koo' },
      { term: '見つける (mitsukeru)', means: 'to find', say: 'mee-tsoo-keh-roo' },
      { term: '住む (sumu)', means: 'to live (somewhere)', say: 'soo-moo' },
      { term: '店 (mise)', means: 'shop', say: 'mee-seh' },
      { term: '町 (machi)', means: 'town', say: 'mah-chee' },
      { term: '近く (chikaku)', means: 'near; the area nearby', say: 'chee-kah-koo' },
      { term: '安い (yasui)', means: 'cheap', say: 'yah-soo-ee' },
      { term: '高い (takai)', means: 'expensive; tall', say: 'tah-kah-ee' },
      { term: '静か (shizuka)', means: 'quiet', say: 'shee-zoo-kah' },
    ],
    homework: {
      deed: 'Bracket the clause in five real Japanese sentences',
      how: 'Take five sentences from a Japanese news site written for learners, a manga page or a web page. Copy each one, put brackets round every clause before a noun, then write the English. Check unfamiliar words at jisho.org.',
      link: 'https://www3.nhk.or.jp/news/easy/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn301-3',
    title: 'Menus, signs and notices as they are really printed',
    minutes: 14,
    goals: [
      'Read the stock of words on menus, prices and tax lines',
      'Read the signs that follow a pattern: -中 and -禁止',
      'Read a closing notice with its dates and hours',
    ],
    steps: [
      {
        say: 'Real Japanese is on every street. Today we read the three kinds of text you will meet first: menus, signs and notices.',
        board: {
          title: 'JPN 301 · Menus, signs, notices',
          lines: [
            'Menus: dishes, sizes, prices, tax',
            'Signs: short, built on a few patterns (-中, -禁止)',
            'Notices: dates, hours and a reason',
            'A small stock of words covers most of them',
          ],
        },
      },
      { say: 'These texts have no hiragana to help you and no sentences to lean on. But they repeat. Learn the stock, and half of the street opens up.' },
      {
        say: 'Menus first. A 定食 is a set meal: a main dish with rice, soup and pickles. Most small restaurants have a board of them.',
        board: {
          title: 'On a menu',
          lines: [
            '定食 teishoku — set meal (main, rice, soup, pickles)',
            '焼き魚 yakizakana — grilled fish · 唐揚げ karaage — fried chicken',
            '牛丼 gyūdon — beef bowl · 豚 buta pork · 鶏 tori chicken',
            'ご飯 gohan — rice · 味噌汁 misoshiru — miso soup',
            '大盛り ōmori — a larger portion',
          ],
        },
      },
      {
        say: 'Then the price line. 税込 means tax included. 税抜 or 税別 means tax is not in the number. Then the bill is higher than the menu says.',
        board: {
          title: 'The price line',
          lines: [
            '850円 — 850 yen',
            '税込 zeikomi — tax included',
            '税抜 zeinuki · 税別 zeibetsu — tax not included',
            'Consumption tax: 10% (8% on takeout food and groceries)',
          ],
        },
      },
      { say: 'The 10% and 8% are the rates at the time of writing. If you are traveling, check the current rate. The idea stays the same.' },
      {
        check: {
          ask: 'The menu says 唐揚げ定食 900円(税抜). You eat in, and tax is 10%. What do you pay?',
          replies: ['900円', '1,000円', '990円'],
          right: 2,
          why: '税抜 means tax is not included. 900 + 10% (90) = 990円. Had it said 税込, 900円 would be the final price.',
        },
      },
      { phrase: { text: '焼き魚定食 850円(税込)', say: 'yakizakana teishoku happyaku gojū en, zeikomi', means: 'grilled fish set meal, 850 yen with tax' } },
      {
        say: 'Now signs. A big family of them ends in 中, which you have met before. After a noun, 中 means “in the middle of”, so it works like “-ing”.',
        board: {
          title: 'Signs that end in 中 (chū)',
          lines: [
            '営業中 eigyōchū — open for business',
            '準備中 junbichū — getting ready (not open yet)',
            '工事中 kōjichū — under construction',
            '使用中 shiyōchū — in use (a restroom: occupied)',
          ],
        },
      },
      { say: 'A shop often hangs one board with 営業中 on one side and 準備中 on the other. Turn it over: open, or not yet. It is not “closed forever”.' },
      {
        say: 'Another family is built on 禁, “prohibit”: 禁止, “prohibited”. The front of the sign tells you what is forbidden.',
        board: {
          title: 'Prohibitions (禁止) and door words',
          lines: [
            '禁煙 kin’en — no smoking',
            '駐車禁止 chūsha kinshi — no parking',
            '撮影禁止 satsuei kinshi — no photos',
            '立入禁止 tachiiri kinshi — no entry',
            '押 push · 引 pull · 無料 free · 有料 paid',
          ],
        },
      },
      { say: 'On glass doors, 押 is push and 引 is pull. 無料 is “no fee”, since 無 is without and 料 is fee. Its opposite, 有料, means you pay.' },
      { speak: { text: '準備中', say: 'junbichū · joon-bee-choo', means: 'getting ready (not open yet)' } },
      { speak: { text: '無料', say: 'muryō · moo-ryoh', means: 'free of charge' } },
      { phrase: { text: '禁煙', say: 'kin’en · keen-ehn', means: 'no smoking' } },
      { phrase: { text: '営業中', say: 'eigyōchū · eh-gyoh-choo', means: 'open for business' } },
      {
        check: {
          ask: 'A café door shows 準備中 at 11 a.m. What do you do?',
          replies: ['Walk in: it is open', 'Come back soon: it is not open yet', 'Never come back: it closed for good'],
          right: 1,
          why: '準備中 is “in the middle of getting ready”. The shop will open later. A closed day would say 休業 or 定休日.',
        },
      },
      {
        say: 'Last, notices. They tell you dates, hours and sometimes why. Read the dates first, then the verb at the end.',
        board: {
          title: 'A closing notice',
          lines: [
            'お知らせ oshirase — Notice',
            '12月29日(金)から1月3日(水)まで、お休みします。',
            '1月4日(木)から、営業します。',
            '営業時間 午前11時〜午後9時 · 定休日 水曜日',
          ],
        },
      },
      { say: '午前 is gozen, a.m., and 午後 is gogo, p.m. 定休日 is the regular closing day, a day every week. A one-time closing says 臨時休業, “temporary closing”.' },
      { phrase: { text: '本日は休業です。', say: 'honjitsu wa kyūgyō desu · hohn-jee-tsoo wah kyoo-gyoh dess', means: 'We are closed today' } },
      { speak: { text: '本日は休業です。', say: 'honjitsu wa kyūgyō desu · hohn-jee-tsoo wah kyoo-gyoh dess', means: 'We are closed today' } },
      { phrase: { text: '定休日は水曜日です。', say: 'teikyūbi wa suiyōbi desu · teh-kyoo-bee wah soo-ee-yoh-bee dess', means: 'Our regular closing day is Wednesday' } },
      // the third lab: the tea house, with Mrs. Shirakawa
      {
        lab: {
          title: 'The tea house menu and door',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa has hung a sign on the door and a menu board by the window. Read them.',
          steps: [
            {
              do: 'Read the door sign: 準備中',
              ask: 'The sign shows 準備中. Can you go in now?',
              replies: ['Yes, they are open', 'Not yet: they are getting ready', 'No, it is closed for good'],
              right: 1,
              why: '準備中: preparing. She flips it to 営業中 when the first pot is ready.',
            },
            {
              do: 'Read the menu board',
              ask: '抹茶 600円, 煎茶 500円, 和菓子 350円 (all 税込). You want matcha and a sweet. How much?',
              replies: ['850円', '1,050円', '950円'],
              right: 2,
              why: '抹茶 is powdered green tea, 煎茶 is steeped green tea and 和菓子 is a Japanese sweet. 600 + 350 = 950円, tax already in.',
            },
            { do: 'Look at the seasonal card', see: 'A small card reads 季節の和菓子 (kisetsu no wagashi): the sweet of the season. Wagashi change with the seasons, like the season words on the wall.' },
            {
              do: 'Read the hours paper',
              ask: 'It says 営業時間 午前10時〜午後5時. When does the tea house close?',
              replies: ['10 a.m.', '5 a.m.', '5 p.m.'],
              right: 2,
              why: '午前 is a.m. and 午後 is p.m., so 午前10時〜午後5時 is 10 a.m. to 5 p.m. It closes at 5 in the afternoon.',
            },
            {
              do: 'Check the closing day',
              ask: 'Under the hours: 定休日 水曜日. Should you plan to come on a Wednesday?',
              replies: ['No: Wednesday is the regular closing day', 'Yes: Wednesday is the only open day', 'Yes: everything is free on Wednesday'],
              right: 0,
              why: '定休日 is the regular day off. Wednesday is when the tea house is always closed.',
            },
          ],
          record: 'Write the hours, the closing day and the price of one drink and one sweet, in Japanese, as you read them.',
          after: 'You just read a whole shop front. Nothing there was a sentence, yet you knew what to do. That is real reading.',
        },
      },
      { translate: { ask: 'Type the reading of 無料 (romaji is fine)', accept: ['むりょう', 'muryō', 'muryou', 'muryoo'], hint: 'mu… and a long o at the end' } },
      { translate: { ask: 'What does 準備中 mean? Type it in English.', accept: ['getting ready', 'preparing', 'preparing to open', 'not open yet', 'not yet open', 'being prepared', 'in preparation'], hint: '準備 is preparations; 中 is “in the middle of”.' } },
      {
        listen: {
          text: '本日は休業です。',
          ask: 'What did she say?',
          replies: ['We are closed today', 'We are open until nine', 'Entry is free today'],
          right: 0,
          why: 'Honjitsu wa kyūgyō desu: 本日 is today, 休業 is closed for business. You will see this on doors.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three signs, menus or notices you can picture (or find online). For each, write the key kanji and what it means.',
          example: '営業中 — open · 禁煙 — no smoking · 税込 — tax included',
        },
      },
      { say: 'Well done. Next time you will read the hardest everyday text of all: a news story, with a dictionary beside you.' },
    ],
    recap: [
      'On a menu, 定食 is a set meal; 税込 means the tax is in the price, 税抜 or 税別 means it is not.',
      'Signs follow patterns: -中 means “in the middle of” (営業中, 準備中, 工事中) and -禁止 means “prohibited”.',
      '押 is push, 引 is pull, 無料 is free, 有料 is paid.',
      'Notices give dates, 午前 and 午後 hours, a 定休日 (every week) or 臨時休業 (one time).',
    ],
    words: [
      { term: '定食 (teishoku)', means: 'set meal', say: 'teh-shoh-koo' },
      { term: '営業中 (eigyōchū)', means: 'open for business', say: 'eh-gyoh-choo' },
      { term: '準備中 (junbichū)', means: 'getting ready; not open yet', say: 'joon-bee-choo' },
      { term: '禁止 (kinshi)', means: 'prohibited', say: 'keen-shee' },
      { term: '無料 (muryō)', means: 'free of charge', say: 'moo-ryoh' },
      { term: '税込 (zeikomi)', means: 'tax included', say: 'zeh-koh-mee' },
      { term: '定休日 (teikyūbi)', means: 'regular closing day', say: 'teh-kyoo-bee' },
      { term: '本日 (honjitsu)', means: 'today (formal)', say: 'hohn-jee-tsoo' },
      { term: '午前 (gozen)', means: 'a.m.', say: 'goh-zen' },
      { term: '午後 (gogo)', means: 'p.m.', say: 'goh-goh' },
      { term: 'お知らせ (oshirase)', means: 'notice; announcement', say: 'oh-shee-rah-seh' },
      { term: '休業 (kyūgyō)', means: 'closed for business', say: 'kyoo-gyoh' },
      { term: '押す (osu)', means: 'to push', say: 'oh-soo' },
      { term: '引く (hiku)', means: 'to pull', say: 'hee-koo' },
    ],
    homework: {
      deed: 'Read a real Japanese menu or notice and note the key facts',
      how: 'Search the web for a Japanese restaurant menu or shop page (try “ラーメン メニュー” or a station-front café). Find the dishes, one price and whether it says 税込 or 税抜, the hours (営業時間) and the closing day (定休日). Write them down in Japanese.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn301-4',
    title: 'A short news story, with a dictionary at your side',
    minutes: 14,
    goals: [
      'Read a headline and fill in what it leaves out',
      'Find a verb’s dictionary form and look up whole words',
      'Follow a four-sentence news story and say what happened and why',
    ],
    steps: [
      {
        say: 'Newspaper Japanese is the hardest everyday Japanese there is, and the most rewarding. Today you read one short story with a dictionary.',
        board: {
          title: 'JPN 301 · A short news story',
          lines: [
            'A headline, then who, when, what and why',
            'News uses the plain style: た, る, だ — not です/ます',
            'Find the dictionary form first, then look it up',
            'Look up whole words, not one kanji at a time',
          ],
        },
      },
      { say: 'The story is made up for practice. But it is written the way local news really is, so every habit you pick up here carries over.' },
      {
        say: 'Start with the headline. Headlines drop verbs and small particles to be short. You fill the gaps back in.',
        board: {
          title: 'The headline',
          lines: [
            '市立図書館 開館時間を延長',
            'shiritsu toshokan, kaikan jikan o enchō',
            '市立 city-run · 図書館 library',
            '開館時間 opening hours · 延長 extension',
            '= City library extends its opening hours',
          ],
        },
      },
      { say: 'Do not be surprised if a page is vertical. Many newspapers and novels run top to bottom, and the columns go from right to left.' },
      {
        say: 'The story is four sentences. Read the first two, and notice how each ends. News ends in the plain form.',
        board: {
          title: 'Sentences 1 and 2',
          lines: [
            'つきみ市は十二日、市立図書館の開館時間を四月から延ばすと発表した。',
            'Tsukimi-shi wa jūninichi, … nobasu to happyō shita.',
            'On the 12th, the city announced longer hours from April.',
            'これまでは午前九時から午後五時までだったが、四月からは午後八時まで利用できる。',
            'Until now 9 to 5, but from April it can be used until 8 p.m.',
          ],
        },
      },
      { say: 'Look at the first sentence. 発表した at the end is the main verb. What was announced sits just before と: 市立図書館の開館時間を四月から延ばす.' },
      { say: 'A date opens the sentence with no に: 十二日、. In dates past ten you say the number plus にち: じゅうににち, the 12th.' },
      {
        say: 'Sentences 3 and 4 give the reason, and a quote. Watch the clause in front of 声, “voices”. It is the same trick you learned last time.',
        board: {
          title: 'Sentences 3 and 4',
          lines: [
            '仕事や学校の帰りに本を借りたいという声が多かったためだ。',
            'It is because many asked to borrow books on the way home.',
            '市の担当者は「ぜひ利用してください」と話している。',
            'A city official says, “Please do use it.”',
          ],
        },
      },
      { say: '借りたいという声 is a clause before a noun, with という joining them: “voices that say they want to borrow”. ためだ closes it with “it is because of this”.' },
      { say: 'And 〜と話している is the quote ending. What comes before と is what the person says. Reporters use it all the time.' },
      {
        check: {
          ask: 'In 十二日、 the date opens the sentence. How is 十二日 read?',
          replies: ['jūnichi', 'jūninichi', 'jūsannichi'],
          right: 1,
          why: 'Past ten, the days are the number plus nichi: 12th is jūninichi. The exceptions are 14th, 20th and 24th, and the first ten days.',
        },
      },
      {
        say: 'Now the dictionary. A dictionary lists the dictionary form, so you cannot look up 発表した. You must go back to 発表する first.',
        board: {
          title: 'Back to the dictionary form',
          lines: [
            '食べた → 食べる  (drop た, add る)',
            '書いた → 書く  (いた → く)',
            '読んだ → 読む  (んだ → む)',
            '買った → 買う  (った → う, つ or る: try each)',
            '多かった → 多い  (adjectives: かった → い)',
          ],
        },
      },
      { say: 'If the first guess is not in the dictionary, try the next. A website like jisho.org will often work the form out for you.' },
      {
        say: 'Look up whole words, not single kanji. 発表 is “announce”, but 発 (emit) and 表 (show) only hint at it. The whole word has its own entry.',
        board: {
          title: 'A dictionary habit',
          lines: [
            '1  Copy the whole word, not one kanji',
            '2  Go to the dictionary form first',
            '3  Skip the little grammar words (は が を と)',
            '4  If no entry, split the word and look up the parts',
            '5  Draw the kanji on your phone, or search by radical',
          ],
        },
      },
      { phrase: { text: '市立図書館', say: 'shiritsu toshokan · shee-ree-tsoo toh-shoh-kahn', means: 'city library' } },
      { phrase: { text: '開館時間', say: 'kaikan jikan · kah-ee-kahn jee-kahn', means: 'opening hours' } },
      { phrase: { text: '発表した', say: 'happyō shita · hahp-pyoh shee-tah', means: 'announced (plain past)' } },
      { phrase: { text: '利用できる', say: 'riyō dekiru · ree-yoh deh-kee-roo', means: 'can be used' } },
      { speak: { text: '市立図書館', say: 'shiritsu toshokan · shee-ree-tsoo toh-shoh-kahn', means: 'city library' } },
      { speak: { text: '四月から午後八時まで利用できる。', say: 'shigatsu kara gogo hachiji made riyō dekiru', means: 'From April it can be used until 8 p.m.' } },
      { speak: { text: '「ぜひ利用してください」', say: 'zehi riyō shite kudasai · zeh-hee ree-yoh sheh-teh koo-dah-sigh', means: '“Please do use it”' } },
      // the fourth lab: the newspaper, with Ren
      {
        lab: {
          title: 'Reading the story with Ren’s dictionary',
          at: 2,
          intro: 'Back to the bookstall. Ren has today’s paper open and his pocket dictionary out. Let us read the story together.',
          steps: [
            {
              do: 'Read the headline: 市立図書館 開館時間を延長',
              ask: 'What is the story about?',
              replies: ['A new library is being built', 'The city library will keep longer hours', 'The library is closing'],
              right: 1,
              why: '開館時間 is opening hours and 延長 is extension. The city library is extending its opening hours.',
            },
            {
              do: 'Read sentence 1 from the end',
              ask: 'It ends with 発表した. What does that tell you?',
              replies: ['Someone announced something', 'Someone is about to ask a question', 'Someone will announce it next week'],
              right: 0,
              why: '発表した is the plain past of 発表する, “to announce”. The sentence reports what the city announced.',
            },
            { do: 'Look up 延ばす with Ren', see: 'Ren turns the page: のばす, to extend, to stretch, to put off. His dictionary also lists 延びる (nobiru): to be extended. One word is “do it”, the other “it happens”.' },
            {
              do: 'Read sentence 2 for the hours',
              ask: 'Until what time can people use the library from April?',
              replies: ['Until 9 a.m.', 'Until 5 p.m.', 'Until 8 p.m.'],
              right: 2,
              why: '午後八時まで利用できる: they can use it until 8 p.m. The old closing time was 午後五時, 5 p.m.',
            },
            {
              do: 'Read sentence 3 for the reason',
              ask: 'Why did the city extend the hours?',
              replies: ['People wanted to borrow books after work or school', 'The old building needed repairs', 'The library was too crowded at noon'],
              right: 0,
              why: '借りたいという声が多かった: there were many voices saying they want to borrow. ためだ ends the sentence with “it is because of this”.',
            },
          ],
          record: 'Write a two-sentence English summary of the story, and mark the word that was hardest to find.',
          after: 'You read a news story. Slowly, yes, but you did it with the same tools every reader uses: the verb at the end, the clause, the dictionary.',
        },
      },
      { translate: { ask: 'Type the reading of 図書館 (romaji is fine)', accept: ['としょかん', 'toshokan'], hint: 'to… kan' } },
      { translate: { ask: 'Type the dictionary form of 借りた (kana, kanji or romaji)', accept: ['借りる', 'かりる', 'kariru'], hint: 'It ends in …ru.' } },
      {
        listen: {
          text: '四月から午後八時まで',
          ask: 'What did she say?',
          replies: ['From April until 8 p.m.', 'From 8 p.m. until April', 'From April at 5 p.m.'],
          right: 0,
          why: 'Shigatsu kara gogo hachiji made: from April, until 8 p.m. 四月 is April, 午後 is p.m.',
        },
      },
      {
        check: {
          ask: 'In 「ぜひ利用してください」と話している, what does the part before と tell you?',
          replies: ['Who is speaking', 'Where it was said', 'What the person said'],
          right: 2,
          why: 'The quote sits before と, and 話している says that the person is saying it. Who comes earlier, as the topic: 市の担当者は.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would read an unknown news sentence with a dictionary, step by step.',
          look: ['verb', 'dictionary form', 'clause', 'whole word', 'plain', 'noun'],
          model: 'Find the main verb at the end and its dictionary form. Bracket any clause before a noun. Look up whole words, not single kanji; if there is no entry, split the word. Then fit the pieces together.',
        },
      },
      { say: 'That is the whole class. Read ten minutes a day, with a dictionary and a little patience, and by the end of a year the page will be yours.' },
    ],
    recap: [
      'A headline drops verbs and particles; fill them in. News is written in the plain form, and 〜と話している introduces a quote.',
      'Before a dictionary, go back to the dictionary form: 発表した → 発表する, 借りた → 借りる, 書いた → 書く, 多かった → 多い.',
      'Look up whole words first; if there is no entry, split the word and look up the parts.',
      'A clause before a noun joined by という (借りたいという声) means “voices that say …”; ため gives the reason.',
    ],
    words: [
      { term: '市立 (shiritsu)', means: 'city-run; municipal', say: 'shee-ree-tsoo' },
      { term: '図書館 (toshokan)', means: 'library', say: 'toh-shoh-kahn' },
      { term: '開館 (kaikan)', means: 'opening of a library or hall', say: 'kah-ee-kahn' },
      { term: '発表する (happyō suru)', means: 'to announce', say: 'hahp-pyoh soo-roo' },
      { term: '延ばす (nobasu)', means: 'to extend; to put off', say: 'noh-bah-soo' },
      { term: '利用する (riyō suru)', means: 'to use', say: 'ree-yoh soo-roo' },
      { term: '担当者 (tantōsha)', means: 'person in charge', say: 'tahn-toh-shah' },
      { term: '声 (koe)', means: 'voice; request or opinion', say: 'koh-eh' },
      { term: '借りる (kariru)', means: 'to borrow', say: 'kah-ree-roo' },
      { term: '多い (ōi)', means: 'many; a lot', say: 'oh-ee' },
      { term: '帰り (kaeri)', means: 'the way home; return', say: 'kah-eh-ree' },
      { term: '辞書 (jisho)', means: 'dictionary', say: 'jee-shoh' },
    ],
    homework: {
      deed: 'Read one learner’s news story with a dictionary',
      how: 'Open NHK NEWS WEB EASY, the news site for learners (it prints furigana). Pick one short story. Find the main verbs, bracket each clause before a noun, and look up every unknown word at jisho.org. Then write a two-sentence English summary.',
      link: 'https://www3.nhk.or.jp/news/easy/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jpn301-5',
    title: 'Practice: unknown kanji, built from their parts',
    minutes: 13,
    goals: [
      'Guess the meaning of a new kanji from its radical and its neighbors',
      'Add two known kanji together to read a new compound',
      'Catch look-alike kanji before they give you a wrong word',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we practice on new kanji until the three looks come without thinking.',
        board: {
          title: 'JPN 301 · Practice: unknown kanji',
          lines: [
            'Look 1: the radical, which hints at the area of meaning',
            'Look 2: the other kanji in the word',
            'Look 3: the kana that follow (okurigana)',
            'Then check: a dictionary, every time',
          ],
        },
      },
      { say: 'Rule one of practice: guess first, then check. A guess you made yourself sticks. A meaning you only looked up slides away by tomorrow.' },
      {
        say: 'Start with a word you may not know. Take 電車 apart. You know 電 from 電話 and 電気, and you know 車 from the word for a car.',
        board: {
          title: '電車 and its parts',
          lines: [
            '電 den — electricity (電話 denwa, 電気 denki)',
            '車 kuruma / sha — car, vehicle',
            '電車 densha = electric + vehicle = train',
            'Guess from the parts, then confirm in the dictionary',
          ],
        },
      },
      { say: 'A new kanji is often an old friend in a new word. That is why a student who reads a little every day grows faster than one who studies lists.' },
      {
        say: 'A few more radicals will pay you back all year. Each one points at an area of meaning, not at the exact word.',
        board: {
          title: 'More radicals to know',
          lines: [
            '辶 movement: 道 michi road · 近い chikai near',
            '糸 thread: 紙 kami paper · 線 sen line',
            '心 heart: 思う omou to think',
            '扌 hand: 持つ motsu to hold',
            'The radical is a hint, never the whole answer',
          ],
        },
      },
      { phrase: { text: '電車で学校へ行きます。', say: 'densha de gakkō e ikimasu · dehn-shah deh gahk-koh eh ee-kee-mahss', means: 'I go to school by train' } },
      { say: 'Two known kanji can add up to a new word. 休日: rest plus day, a day off. 人口: person plus mouth, the number of mouths: population.' },
      {
        say: 'Here are five compounds you can solve from parts you already own. Say each meaning before you read my answer.',
        board: {
          title: 'Compounds you can solve',
          lines: [
            '休日 kyūjitsu — rest + day = day off',
            '人口 jinkō — person + mouth = population',
            '図書館 toshokan — plan + writing + hall = library',
            '駅前 ekimae — station + front = in front of the station',
            '出口 deguchi — go out + mouth = exit',
          ],
        },
      },
      {
        check: {
          ask: '持 has 扌 on its left. What is your best first guess about its meaning?',
          replies: ['It has to do with water', 'It has to do with the hand, such as holding', 'It has to do with a road'],
          right: 1,
          why: '扌 is the hand radical. 持つ is motsu, to hold or carry. 待つ, with a different left part, is matsu, to wait.',
        },
      },
      { phrase: { text: '図書館で本を読みます。', say: 'toshokan de hon o yomimasu · toh-shoh-kahn deh hohn oh yoh-mee-mahss', means: 'I read a book at the library' } },
      { speak: { text: '待ってください。', say: 'matte kudasai · maht-teh koo-dah-sah-ee', means: 'Please wait' } },
      { say: 'Notice the sound of 出口: deguchi, with a g. Sounds change when two words join. Lesson six is all about that, so for now just let it ring.' },
      { phrase: { text: '休日は家にいます。', say: 'kyūjitsu wa ie ni imasu · kyoo-jee-tsoo wah ee-eh nee ee-mahss', means: 'On my day off I stay home' } },
      {
        check: {
          ask: 'You meet 休日 for the first time. You know 休 (rest) and 日 (day). What is your best guess?',
          replies: ['A rest day, a day off', 'The day the shop opens', 'A day of the week'],
          right: 0,
          why: '休 is rest and 日 is day, so 休日 is a day off, kyūjitsu. Parts you already know usually add up to the meaning.',
        },
      },
      {
        say: 'Now the biggest first-year trap: look-alikes. A wrong look-alike gives you a wrong word with a straight face, so read the radical before the whole.',
        board: {
          title: 'Look-alikes: check before you guess',
          lines: [
            '大 dai big · 犬 inu dog — the dot at the upper right',
            '持つ motsu hold · 待つ matsu wait',
            '扌 is a hand · 彳 is a step (a small road)',
            '土 tsuchi earth · 士 shi a scholar or warrior',
            'One tiny stroke can change the whole word',
          ],
        },
      },
      { speak: { text: '駅の出口はどこですか。', say: 'eki no deguchi wa doko desu ka · eh-kee noh deh-goo-chee wah doh-koh dess kah', means: 'Where is the station exit?' } },
      {
        say: 'Here is the habit that makes this stick. Four steps, in order. Do them on paper for a week and they become automatic.',
        board: {
          title: 'The check habit',
          lines: [
            '1 Guess the meaning from the parts',
            '2 Guess the reading from the neighbors',
            '3 Paste the whole word, not one kanji, into jisho.org',
            '4 If you were wrong, say why in one line',
          ],
        },
      },
      { say: 'Step three matters. Paste the whole word. A single kanji has many entries, but 電車 has exactly the one you need.' },
      { say: 'Step four is the secret. Write one line on why you were off: a look-alike, a reading, a radical. In a month your list will teach you more than I can.' },
      { phrase: { text: '人口は多いです。', say: 'jinkō wa ōi desu · jeen-koh wah oh-ee dess', means: 'The population is large' } },
      { speak: { text: '人口は多いです。', say: 'jinkō wa ōi desu · jeen-koh wah oh-ee dess', means: 'The population is large' } },
      {
        lab: {
          title: 'Ren’s unknown signs',
          at: 2,
          intro: 'Come over to the bookstall. Ren has pinned up some signs with kanji we have not studied. Use the three looks on each.',
          steps: [
            {
              do: 'Look at the sign 近道',
              ask: '近道 has 辶 in both kanji. What do you guess it is about?',
              replies: ['A road or way, such as a shortcut', 'A kind of food', 'A season'],
              right: 0,
              why: '辶 is movement and roads. 近 is near and 道 is road: a shortcut, chikamichi.',
            },
            {
              do: 'Read the sign 電話',
              ask: 'You know 話 (talk) and the 電 from 電車. What is 電話?',
              replies: ['A telephone', 'A train ticket', 'A news story'],
              right: 0,
              why: 'Electricity plus talk: a telephone, denwa. Parts you know give you the word.',
            },
            { do: 'Spot the look-alike', see: 'Ren puts 犬 beside 大. Dog, inu, and big, dai. The little dot makes all the difference.' },
            {
              do: 'Read 紙の本 on a card',
              ask: '紙 has 糸 (thread) in it. The card says 紙の本. What kind of book is it?',
              replies: ['A paper book', 'A silk book', 'A comic'],
              right: 0,
              why: '紙 is kami, paper. 紙の本 is a paper book, as against an e-book.',
            },
          ],
          record: 'In your own words: which of the three looks solved the most signs for you?',
          after: 'Good reading. You guessed, you checked, and you named what you got wrong. That is how readers grow.',
        },
      },
      { translate: { ask: 'Type the reading of 電車 (romaji is fine)', accept: ['でんしゃ', 'densha'], hint: 'den…' } },
      { translate: { ask: 'Write “library” in Japanese (kanji, kana or romaji)', accept: ['図書館', 'としょかん', 'toshokan'], hint: 'to…' } },
      {
        listen: {
          text: '電車で図書館へ行きます。',
          ask: 'What did she say?',
          replies: ['I go to the library by train', 'I go to school by bus', 'I read at the station'],
          right: 0,
          why: 'Densha de toshokan e ikimasu: I go to the library by train. 電車 is train and 図書館 is library.',
        },
      },
      {
        check: {
          ask: '犬 looks like 大. What tells them apart?',
          replies: ['They are the same kanji written two ways', '犬 has no horizontal line', '犬 has an extra dot at the upper right'],
          right: 2,
          why: '犬 is inu, dog: it is 大 with a dot. A dot or a stroke can change the whole word.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Pick two kanji you got wrong or almost wrong today. Write what fooled you and how you will catch it next time.',
          example: '待 vs 持 — I read the wrong left part. Next time: look at the radical first.',
        },
      },
    ],
    recap: [
      'Guess first, then check: radical for the area, neighboring kanji for the reading, okurigana for the ending, and the dictionary last.',
      'Two kanji you know usually add up to a new word: 休 + 日 = 休日, 電 + 車 = 電車.',
      'Look-alikes cause the most first-year mistakes: 犬 and 大, 持 and 待. Read the radical before the whole.',
      'Paste the whole word into the dictionary, and write one line on why you were wrong.',
    ],
    words: [
      { term: '電車 (densha)', means: 'train', say: 'dehn-shah' },
      { term: '図書館 (toshokan)', means: 'library', say: 'toh-shoh-kahn' },
      { term: '休日 (kyūjitsu)', means: 'a day off', say: 'kyoo-jee-tsoo' },
      { term: '人口 (jinkō)', means: 'population', say: 'jeen-koh' },
      { term: '出口 (deguchi)', means: 'exit', say: 'deh-goo-chee' },
      { term: '道 (michi)', means: 'road, way', say: 'mee-chee' },
      { term: '紙 (kami)', means: 'paper', say: 'kah-mee' },
      { term: '持つ (motsu)', means: 'to hold, to carry', say: 'moh-tsoo' },
      { term: '待つ (matsu)', means: 'to wait', say: 'mah-tsoo' },
      { term: '犬 (inu)', means: 'dog', say: 'ee-noo' },
      { term: '近い (chikai)', means: 'near', say: 'chee-kah-ee' },
      { term: '思う (omou)', means: 'to think', say: 'oh-moh-oo' },
    ],
    homework: {
      deed: 'Guess and check twelve new kanji compounds',
      how: '1) Open a Japanese page you like: a comic page, a children’s book site or a Japanese Wikipedia article. 2) Copy twelve compounds you cannot read. 3) For each, write a guess at the meaning from its parts. 4) Check each whole word at jisho.org. 5) Next to each, write right, close or wrong, and one line on why. Keep the page.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jpn301-6',
    title: 'Practice: sound changes, special readings and dates',
    minutes: 13,
    goals: [
      'Predict the common sound changes when two words join into one',
      'Read the everyday words that have a reading of their own',
      'Read the days of the month and common dates without stalling',
    ],
    steps: [
      {
        say: 'Today is for the readings that do not follow the rule of thumb. There are not many of them, but they are the words you meet every day.',
        board: {
          title: 'JPN 301 · Practice: odd readings',
          lines: [
            'Voicing: 手 te + 紙 kami = 手紙 tegami',
            'Doubling: 学 gaku + 校 kō = 学校 gakkō',
            'Counters bend: 一本 ippon · 三本 sanbon',
            'A few words have a reading all their own',
            'Dates: 一日 tsuitachi … 十日 tōka',
          ],
        },
      },
      { say: 'Do not panic about these. A reader meets them again and again, and each time the word becomes a familiar face.' },
      { say: 'Think of them as three small families: words that join, number words that bend, and a handful of loners. We take them in that order.' },
      {
        say: 'First, voicing. When two words join, the start of the second word often turns voiced. Say te and kami, and you get tegami: a letter.',
        board: {
          title: 'Voicing (rendaku)',
          lines: [
            '手紙 tegami — letter (kami → gami)',
            '出口 deguchi · 入口 iriguchi (kuchi → guchi)',
            '本棚 hondana — bookshelf (tana → dana)',
            '花火 hanabi — fireworks (hi → bi)',
            'Often k→g, t→d, h→b in the second word',
          ],
        },
      },
      { say: 'This is called rendaku. It is a habit, not a law. So learn each word as a whole. After thirty words the habit becomes a hunch.' },
      { phrase: { text: '手紙を書きます。', say: 'tegami o kakimasu · teh-gah-mee oh kah-kee-mahss', means: 'I write a letter' } },
      {
        check: {
          ask: '手 is te and 紙 is kami. How is 手紙, a letter, read?',
          replies: ['tekami', 'tegami', 'teshi'],
          right: 1,
          why: 'Rendaku: the k of kami turns into g. Tegami, a letter. This habit is common, but dictionaries and your ear give the final word.',
        },
      },
      {
        say: 'Second, doubling and counters. A small っ appears when a sound is cut short, and number words bend all the time.',
        board: {
          title: 'Doubling and counters',
          lines: [
            '学校 gakkō (gaku + kō)',
            '一回 ikkai — once (ichi + kai)',
            '一本 ippon · 二本 nihon · 三本 sanbon',
            '一分 ippun · 二分 nifun · 三分 sanpun',
            'Counters bend: look them up once, then they stick',
          ],
        },
      },
      { say: 'Time words bend a lot. 三分 is sanpun, three minutes, not sanfun. If a number and a counter sound odd together, expect a sound change.' },
      { phrase: { text: '入口はどこですか。', say: 'iriguchi wa doko desu ka · ee-ree-goo-chee wah doh-koh dess kah', means: 'Where is the entrance?' } },
      {
        say: 'Third, words with a reading of their own. Do not take them apart. You already say them. The skill is to match the sound you know to the kanji you see.',
        board: {
          title: 'Words with their own reading',
          lines: [
            '今日 kyō · 昨日 kinō · 明日 ashita',
            '今年 kotoshi · 大人 otona',
            '一人 hitori · 二人 futari',
            '上手 jōzu · 時計 tokei · 部屋 heya',
            'Learn them whole: neither on nor kun by the parts',
          ],
        },
      },
      { phrase: { text: '今日は五月三日です。', say: 'kyō wa gogatsu mikka desu · kyoh wah goh-gahts meek-kah dess', means: 'Today is May 3rd' } },
      { speak: { text: '二人で行きます。', say: 'futari de ikimasu · foo-tah-ree deh ee-kee-mahss', means: 'The two of us will go' } },
      {
        check: {
          ask: 'A sign says 一人 and 二人. How are the first two people-counts read?',
          replies: ['hitori, futari', 'ichinin, ninin', 'ichijin, nijin'],
          right: 0,
          why: 'The first two are special: hitori and futari. From three on it is regular: sannin, yonin, gonin.',
        },
      },
      {
        say: 'Fourth, dates. Days 1 to 10, the 14th, the 20th and the 24th have readings of their own. The rest are mostly a number plus 日.',
        board: {
          title: 'The days of the month',
          lines: [
            '一日 tsuitachi · 二日 futsuka · 三日 mikka',
            '四日 yokka · 五日 itsuka · 六日 muika',
            '七日 nanoka · 八日 yōka · 九日 kokonoka',
            '十日 tōka · 二十日 hatsuka',
            '十一日 jūichinichi · 十四日 jūyokka · 二十四日 nijūyokka',
          ],
        },
      },
      { say: 'Dates run month then day. 五月三日 is gogatsu mikka, May 3rd. The months are regular: 一月 ichigatsu up to 十二月 jūnigatsu.' },
      { speak: { text: '明日は十日です。', say: 'ashita wa tōka desu · ah-shee-tah wah toh-kah dess', means: 'Tomorrow is the tenth' } },
      {
        check: {
          ask: 'A poster says 五月五日. Which is the fifth day, read the Japanese way?',
          replies: ['gonichi', 'gokka', 'itsuka'],
          right: 2,
          why: 'The first ten days have special readings, and itsuka is the fifth. 二日 is futsuka, the 2nd, while 二日間 (futsukakan) means a span of two days.',
        },
      },
      {
        say: 'Last, a safety net for the day you meet a reading you do not know. Four steps, always the same.',
        board: {
          title: 'Your safety net',
          lines: [
            '1 Say your best guess aloud',
            '2 Does it sound like a word you know?',
            '3 If not, try the voiced or doubled form',
            '4 Still stuck? Look up the whole word',
            'Then add the surprise to your own list',
          ],
        },
      },
      { say: 'Keep a surprise list. Every odd reading goes in. After ten words you will see the same few come back again and again.' },
      {
        lab: {
          title: 'The tea class calendar',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa has a calendar of her tea classes, and every date is in kanji. Read them with her.',
          steps: [
            {
              do: 'Read the first lesson date: 三日',
              ask: 'Mrs. Shirakawa points at 三日. How is it read?',
              replies: ['sannichi', 'mikka', 'sanka'],
              right: 1,
              why: '三日 is mikka, the third. The first ten days have their own readings.',
            },
            {
              do: 'Read the second lesson date: 二十日',
              ask: 'Which is the twentieth?',
              replies: ['hatsuka', 'nijūnichi', 'futsuka'],
              right: 0,
              why: 'The twentieth is hatsuka. Futsuka is the 2nd: a very common mix-up.',
            },
            { do: 'Read the name tag: 二人', see: 'The tag says 二人. Mrs. Shirakawa smiles: futari, two people. Two come to every class.' },
            {
              do: 'Read the poster 今年の五月',
              ask: 'When is 今年の五月?',
              replies: ['This May', 'Last May', 'Next May'],
              right: 0,
              why: '今年 is kotoshi, this year. 去年 is last year and 来年 is next year.',
            },
          ],
          record: 'Write two dates from this month in kanji, then say each one aloud.',
          after: 'Good. Dates are a small set. After a week of reading calendars they take no thought at all.',
        },
      },
      { speak: { text: '本棚はどこですか。', say: 'hondana wa doko desu ka · hohn-dah-nah wah doh-koh dess kah', means: 'Where is the bookshelf?' } },
      { say: 'Say each new word aloud twice before moving on. Your ear remembers a sound change long after your eye has forgotten the rule.' },
      { phrase: { text: '一人で行きます。', say: 'hitori de ikimasu · hee-toh-ree deh ee-kee-mahss', means: 'I will go alone' } },
      { translate: { ask: 'Type the reading of 手紙 (romaji is fine)', accept: ['てがみ', 'tegami'], hint: 'te…' } },
      { translate: { ask: 'Write “today” in Japanese (kanji, kana or romaji)', accept: ['今日', 'きょう', 'kyō', 'kyou'], hint: 'ky…' } },
      {
        listen: {
          text: '明日は八日です。',
          ask: 'What did she say?',
          replies: ['Tomorrow is the 2nd', 'Tomorrow is the 8th', 'Tomorrow is the 10th'],
          right: 1,
          why: 'Ashita wa yōka desu: tomorrow is the 8th. 十日 would be tōka and 二日 futsuka.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Start your surprise list. Write five words from today whose reading surprised you, with the reading beside each.',
          example: '今日 — kyō, not konnichi',
        },
      },
    ],
    recap: [
      'When two words join, the second often turns voiced (rendaku): 手紙 tegami, 出口 deguchi. It is a habit, so learn each word whole.',
      'Counters and number words bend their sound: 一本 ippon, 三本 sanbon, 三分 sanpun.',
      'Everyday words have a reading of their own: 今日 kyō, 昨日 kinō, 明日 ashita, 一人 hitori, 二人 futari.',
      'The first ten days and the twentieth have special readings (tsuitachi to tōka, hatsuka); a date runs month then day.',
    ],
    words: [
      { term: '手紙 (tegami)', means: 'letter', say: 'teh-gah-mee' },
      { term: '学校 (gakkō)', means: 'school', say: 'gahk-koh' },
      { term: '一人 (hitori)', means: 'one person, alone', say: 'hee-toh-ree' },
      { term: '二人 (futari)', means: 'two people', say: 'foo-tah-ree' },
      { term: '今日 (kyō)', means: 'today', say: 'kyoh' },
      { term: '昨日 (kinō)', means: 'yesterday', say: 'kee-noh' },
      { term: '明日 (ashita)', means: 'tomorrow', say: 'ah-shee-tah' },
      { term: '今年 (kotoshi)', means: 'this year', say: 'koh-toh-shee' },
      { term: '上手 (jōzu)', means: 'skilled', say: 'joh-zoo' },
      { term: '時計 (tokei)', means: 'clock, watch', say: 'toh-keh-ee' },
      { term: '部屋 (heya)', means: 'room', say: 'heh-yah' },
      { term: '三日 (mikka)', means: 'the third (of a month)', say: 'meek-kah' },
      { term: '二十日 (hatsuka)', means: 'the twentieth (of a month)', say: 'hah-tsoo-kah' },
    ],
    homework: {
      deed: 'Read a month of Japanese calendar and log ten odd readings',
      how: '1) Search “カレンダー 今月” (calendar, this month) and open a Japanese calendar page. 2) Read the dates aloud: the 1st to the 10th, the 14th, the 20th, the 24th. 3) Write ten words from the page or a Japanese site whose reading surprised you. 4) Check each at jisho.org and write the reading. Keep the list: it is the start of your surprise list.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jpn301-7',
    title: 'Practice: longer clauses, という and sneaky nouns',
    minutes: 14,
    goals: [
      'Say what job the noun does inside the clause that describes it',
      'Read という as “called” and as “the story that”',
      'Untangle a sentence with stacked descriptions',
    ],
    steps: [
      {
        say: 'You know the four steps from unit one. Today they get harder: longer clauses, sneakier nouns, and one small word you will meet constantly.',
        board: {
          title: 'JPN 301 · Practice: long noun clauses',
          lines: [
            '1 Main verb at the end',
            '2 A plain verb or adjective right before a noun',
            '3 Read the clause from its verb back',
            '4 Say “the noun that …”, then drop it in',
          ],
        },
      },
      { say: 'A clause does not always give its noun the same job. Sometimes the noun is the thing read. Sometimes it is the one acting, or the place.' },
      {
        say: 'Look at the same noun in different roles. Ask one question each time: inside its clause, what is this noun doing?',
        board: {
          title: 'The noun’s job inside the clause',
          lines: [
            '読んだ本 — the book (I) read · the object',
            '本を書いた先生 — the teacher who wrote the book · the doer',
            '先生が住んでいる町 — the town the teacher lives in · place',
            '先生が来た日 — the day the teacher came · time',
            'Ask: what job does the noun do in its clause?',
          ],
        },
      },
      { say: 'In 本を書いた先生, the clause already has its object: 本を. The only job left for 先生 is the one who wrote. That is how you read who does what.' },
      { phrase: { text: '本を書いた先生', say: 'hon o kaita sensei · hohn oh kah-ee-tah sen-seh', means: 'the teacher who wrote the book' } },
      {
        check: {
          ask: 'What does 本を書いた先生 mean?',
          replies: ['The book the teacher wrote', 'The teacher who wrote the book', 'The teacher’s book'],
          right: 1,
          why: '本を stands inside the clause as its object, so 先生 is the one who wrote. “The book the teacher wrote” would be 先生が書いた本.',
        },
      },
      { say: 'Now a small word you will see everywhere: という. After a name it means “called”. After a clause it means “the fact that” or “the story that”.' },
      {
        say: 'という joins a name or a whole statement to its noun. It is the written language’s way of pointing at what something is called.',
        board: {
          title: 'という',
          lines: [
            '「さくら」という店 — a shop called Sakura',
            '山田さんという人 — a person called Mr. Yamada',
            '明日休みだという話 — word that tomorrow is off',
            '雨が降るといううわさ — a rumor that it will rain',
            'という links a name or a story to its noun',
          ],
        },
      },
      { phrase: { text: '「さくら」という店', say: 'Sakura to iu mise · sah-koo-rah toh ee-oo mee-seh', means: 'a shop called Sakura' } },
      { speak: { text: '山田さんという人', say: 'Yamada-san to iu hito · yah-mah-dah-sahn toh ee-oo hee-toh', means: 'a person called Mr. Yamada' } },
      {
        check: {
          ask: 'What does 「月見」という喫茶店 mean? (喫茶店 is a café.)',
          replies: ['A café that says Tsukimi', 'A café that sells moon cakes', 'A café called Tsukimi'],
          right: 2,
          why: 'という after a name means “called”. Tsukimi (moon viewing) is the café’s name, so it is the café called Tsukimi.',
        },
      },
      { say: 'The next trap is stacking. Japanese may pile several descriptions before one noun, often with commas for breathing room. Work from the noun backward.' },
      {
        say: 'Find the noun at the end. Then peel off each description, one at a time, from the nearest to the farthest.',
        board: {
          title: 'Stacked descriptions',
          lines: [
            '駅の近くにある、私がよく行く、古い本屋',
            'Noun: 本屋 honya, a bookshop',
            'Near the station · I often go there · old',
            'The old bookshop near the station that I often go to',
            'The commas only give you a rest between the pieces',
          ],
        },
      },
      { speak: { text: '私がよく行く古い本屋', say: 'watashi ga yoku iku furui honya · wah-tah-shee gah yoh-koo ee-koo foo-roo-ee hohn-yah', means: 'the old bookshop I often go to' } },
      { say: 'When 時 (toki, time) follows a plain verb, you have a clause again. 日本に行った時 is “when (I) went to Japan”. 時 is a noun like any other.' },
      { phrase: { text: '日本に行った時', say: 'nihon ni itta toki · nee-hohn nee eet-tah toh-kee', means: 'when I went to Japan' } },
      { say: 'Now the の mix-up. 私の読んだ本 can look like “my book”, but with a verb right after の, the の is just が. It is the book that I read.' },
      {
        say: 'Here it is, side by side. Notice what follows the の. A noun after it means “of”. A plain verb after it means the の stands in for が.',
        board: {
          title: 'Two small traps',
          lines: [
            '私の本 — my book (の is possessive)',
            '私の読んだ本 — the book I read (の = が)',
            '日本に行った時 — when (I) went to Japan',
            'Plain verb + noun = clause, even when the noun is 時',
            'Noun + の + noun = “of”, with no verb in sight',
          ],
        },
      },
      {
        check: {
          ask: 'In 私の読んだ本, what does の do?',
          replies: ['It stands in for が: the book I read', 'It means “my”, so this is my book', 'It means “about”, so a book about me'],
          right: 0,
          why: 'A plain verb follows the の, so the clause is 私が読んだ: “I read”. In a clause, の can stand in for が.',
        },
      },
      {
        say: 'One worked sentence, start to finish. Find the main verb, find the clause, name the noun’s job, then say it in English.',
        board: {
          title: 'Worked example',
          lines: [
            '私が先月友だちと行った店は、駅の近くにあります。',
            'Main: 店は、駅の近くにあります = The shop is near the station.',
            'Clause: 私が先月友だちと行った = I went there with a friend last month',
            'Noun: 店 is the place the clause’s verb goes to',
            'The shop I went to with a friend last month is near the station.',
          ],
        },
      },
      { say: 'Nothing in the sentence means “to” or “which”. 行った right before 店 is all the grammar you get. Brackets first, English second, always.' },
      { say: 'To check yourself, put the noun back inside the clause as a full sentence: 私は先月友だちと店に行った. If that makes sense, your reading holds.' },
      { speak: { text: '駅の近くにある店', say: 'eki no chikaku ni aru mise · eh-kee noh chee-kah-koo nee ah-roo mee-seh', means: 'a shop near the station' } },
      { phrase: { text: '母が作った料理', say: 'haha ga tsukutta ryōri · hah-hah gah tsoo-koot-tah ryoh-ree', means: 'the food my mother made' } },
      { translate: { ask: 'Write in Japanese: the food my mother made', accept: ['母が作った料理', 'ははがつくったりょうり', 'haha ga tsukutta ryōri', 'haha ga tsukutta ryouri'], hint: 'haha ga … ryōri' } },
      { translate: { ask: 'Write in Japanese: a shop called Sakura', accept: ['さくらという店', 'さくらというみせ', 'sakura to iu mise'], hint: 'さくら… 店' } },
      {
        listen: {
          text: '先生が書いた本は面白いです。',
          ask: 'What did she say?',
          replies: ['The book the teacher wrote is interesting', 'The teacher who likes books is interesting', 'The teacher’s book is expensive'],
          right: 0,
          why: 'Sensei ga kaita hon wa omoshiroi desu: the book the teacher wrote is interesting. 書いた stands right before 本.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Take one long sentence you have met. Write its noun, its clause, and the job the noun does inside the clause.',
          example: '先生が書いた本 — noun: 本 — clause: 先生が書いた — the thing written (object)',
        },
      },
    ],
    recap: [
      'Inside its clause the noun can be the object, the doer, a place or a time: ask what job it does, and the sentence opens up.',
      'という after a name means “called”; after a clause it means “the story that”: 「さくら」という店.',
      'Stacked descriptions are read from the noun backward; commas only give you a rest.',
      'の before a plain verb stands in for が (私の読んだ本); to check, put the noun back inside the clause as a full sentence.',
    ],
    words: [
      { term: '店 (mise)', means: 'shop', say: 'mee-seh' },
      { term: '本屋 (honya)', means: 'bookshop', say: 'hohn-yah' },
      { term: '喫茶店 (kissaten)', means: 'café', say: 'kees-sah-tehn' },
      { term: '時 (toki)', means: 'time, when', say: 'toh-kee' },
      { term: '町 (machi)', means: 'town', say: 'mah-chee' },
      { term: '料理 (ryōri)', means: 'cooking, a dish', say: 'ryoh-ree' },
      { term: '話 (hanashi)', means: 'talk, story', say: 'hah-nah-shee' },
      { term: 'うわさ (uwasa)', means: 'rumor', say: 'oo-wah-sah' },
      { term: '先月 (sengetsu)', means: 'last month', say: 'sehn-geh-tsoo' },
      { term: 'という (to iu)', means: 'called; the story that', say: 'toh ee-oo' },
    ],
    homework: {
      deed: 'Untangle five long sentences from a real page',
      how: '1) Open a Japanese page with real sentences: NHK NEWS WEB EASY, a blog post or a Wikipedia article. 2) Copy five sentences that have a clause before a noun. 3) For each, bracket the clause, circle the noun, and write the noun’s job (object, doer, place, time). 4) Write the English meaning, then check any unknown word at jisho.org. 5) Mark any sentence you got wrong and why.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jpn301-8',
    title: 'Practice: hours, ages, limits and train timetables',
    minutes: 14,
    goals: [
      'Read opening hours, closing days and the words that set them',
      'Tell 以上, 以下 and 未満 apart on an age or number limit',
      'Read a timetable line: destination, departure, arrival, platform',
    ],
    steps: [
      {
        say: 'Real notices are packed with numbers. The little words around the numbers are the rules. Mix them up and you miss a train or pay a fee.',
        board: {
          title: 'JPN 301 · Practice: hours and timetables',
          lines: [
            '営業時間 hours · 定休日 closing day',
            '平日 weekdays · 土日祝 weekends and holidays',
            '18歳以上 · 18歳未満 · 小学生以下',
            '東京行き · 7:30発 · 8:05着 · 3番線',
          ],
        },
      },
      {
        say: 'Start with hours. A shop door often prints two blocks, one for weekdays and one for weekends, and the closing day in a third line.',
        board: {
          title: 'Hours',
          lines: [
            '営業時間 11:00〜21:00 (L.O. 20:30)',
            '平日 weekdays · 土日祝 Sat, Sun, holidays',
            '定休日 水曜日 — closed every Wednesday',
            '〜から from · 〜まで until',
            'L.O. = last order: the kitchen stops before closing',
          ],
        },
      },
      { say: '平日 is Monday to Friday. 祝 stands for a national holiday, so 土日祝 is Saturday, Sunday and holidays. Many shops keep different hours for the two groups.' },
      { phrase: { text: '平日は九時から六時までです。', say: 'heijitsu wa kuji kara rokuji made desu · hay-jee-tsoo wah koo-jee kah-rah roh-koo-jee mah-deh dess', means: 'On weekdays, nine to six' } },
      {
        say: 'Next, limits. Four words show up on every ticket booth. The trick is whether the number itself is included.',
        board: {
          title: 'Ages and limits',
          lines: [
            '18歳以上 — 18 and over (18 is in)',
            '18歳未満 — under 18 (18 is out)',
            '小学生以下 — elementary students and younger',
            '3名まで — up to three people',
            '以上 and 以下 include the number; 未満 does not',
          ],
        },
      },
      { say: '未満 is the one that trips people. 十八歳未満 means under eighteen, and an eighteen-year-old is not in that group.' },
      {
        check: {
          ask: 'A ticket booth says 小学生以下は無料. Your friend is in middle school (中学生). Is the ticket free?',
          replies: ['Yes, everyone under 18 is free', 'Yes, 以下 includes middle school students', 'No: elementary students and younger only'],
          right: 2,
          why: '小学生以下 reaches up to elementary school students and down from there. A middle school student is above that, so a ticket is needed.',
        },
      },
      { phrase: { text: '小学生以下は無料です。', say: 'shōgakusei ika wa muryō desu · shoh-gahk-seh-ee ee-kah wah moo-ryoh dess', means: 'Elementary students and younger are free' } },
      {
        say: 'A few more words set the rules on notices. You will see each of them again within a week of reading real Japanese.',
        board: {
          title: 'Words that set the rules',
          lines: [
            '要予約 — reservation required',
            '先着順 — first come, first served',
            '無料 free · 有料 paid',
            '税込 tax in · 税抜 tax not in',
            '〜のみ — only, nothing else',
          ],
        },
      },
      { say: 'のみ is a written-style “only”. 現金のみ means cash only. You will see it on shop doors and on ticket machines.' },
      { phrase: { text: '現金のみです。', say: 'genkin nomi desu · gehn-keen noh-mee dess', means: 'Cash only' } },
      { speak: { text: '要予約です。', say: 'yō yoyaku desu · yoh yoh-yah-koo dess', means: 'A reservation is required' } },
      {
        say: 'Now timetables. Read them in this order: where the train goes, when it leaves, which platform. The type of train comes last.',
        board: {
          title: 'Timetables',
          lines: [
            '東京行き — bound for Tokyo',
            '7:30発 — departs 7:30 · 8:05着 — arrives 8:05',
            '3番線 — platform 3',
            '普通 local · 快速 rapid · 急行 express · 特急 limited express',
            'Check 行き (where to) and 発 (when) before you board',
          ],
        },
      },
      { say: '発 and 着 are one-letter words that matter. 発 is leaving and 着 is arriving. Timetables often show times as 18:30; subtract twelve and it is 6:30 p.m.' },
      {
        check: {
          ask: 'A timetable line shows 7:30発 and 8:05着. When do you leave and when do you arrive?',
          replies: ['Leave 7:30, arrive 8:05', 'Arrive 7:30, leave 8:05', 'Leave and arrive both at 7:30'],
          right: 0,
          why: '発 is leaving and 着 is arriving: leave 7:30, arrive 8:05, a trip of thirty-five minutes.',
        },
      },
      { speak: { text: '何時発ですか。', say: 'nanji hatsu desu ka · nahn-jee hah-tsoo dess kah', means: 'What time does it leave?' } },
      { phrase: { text: '東京行きは三番線です。', say: 'Tōkyō-yuki wa sanbansen desu · toh-kyoh-yoo-kee wah sahn-bahn-sehn dess', means: 'The train for Tokyo is on platform 3' } },
      { say: 'A last trap: weekday and weekend blocks. A timetable may have two grids, 平日 and 土休日. A Saturday train needs the second grid, not the first.' },
      {
        say: 'Here is a way to check yourself. Run it on every notice for a week and it becomes a reflex.',
        board: {
          title: 'Check your own reading',
          lines: [
            '1 Underline each number',
            '2 Name the word touching it (から, まで, 発, 着, 以上 …)',
            '3 Say it as a full sentence',
            '4 Does it fit your plan: day, hour, age, tax?',
            'If not, find the one word you misread',
          ],
        },
      },
      { say: 'Try one. 平日 9:00〜18:00, 土日祝 10:00〜17:00, 定休日 水曜. Tuesday at 3 p.m.: open. Wednesday: closed. Saturday at 6 p.m.: closed already.' },
      {
        check: {
          ask: 'A café notice says only 平日 9:00〜18:00. It is Saturday at 10 a.m. What does this tell you?',
          replies: ['It is open, since 9 to 18 covers 10', 'Nothing yet: 平日 is weekdays, so look for the weekend hours', 'It is closed, because it is Saturday'],
          right: 1,
          why: '平日 means weekdays only. Weekend hours are usually printed on a separate line after 土日祝. Do not guess: find that line.',
        },
      },
      {
        lab: {
          title: 'Ren’s timetable and leaflet',
          at: 2,
          intro: 'Come to the bookstall. Ren is planning a day trip. He has a pocket timetable and a leaflet for a small museum.',
          steps: [
            {
              do: 'Read the leaflet’s hours',
              ask: 'It says 土日祝 10:00〜17:00 and 定休日 月曜. You arrive on a Monday. What happens?',
              replies: ['It is open from 10 to 17', 'It is closed: Monday is the regular closing day', 'It is open, but with a fee'],
              right: 1,
              why: '定休日 is the regular closing day. Monday is closed every week, so the weekend hours do not matter. (Some places move the closing day when Monday is a national holiday, and say so on the notice.)',
            },
            {
              do: 'Read the price',
              ask: 'The leaflet says 料金 大人 500円(税込). You are an adult. What do you pay?',
              replies: ['500円', '550円, because tax is added', 'Nothing'],
              right: 0,
              why: '税込 means the tax is already included. 500円 is all you pay.',
            },
            {
              do: 'Read the timetable line 9:10発 快速 東京行き 2番線',
              ask: 'Which part tells you where to stand on the station?',
              replies: ['9:10', '東京行き', '2番線'],
              right: 2,
              why: '番線 counts platforms, so 2番線 is platform 2. 9:10 is the time and 東京行き is where the train goes.',
            },
            {
              do: 'Read the reservation rule',
              ask: 'It says 小学生以下は要予約. Your sister is in sixth grade (小学六年生). What must she do?',
              replies: ['Nothing: she can walk in', 'Reserve first', 'Pay double'],
              right: 1,
              why: '小学生以下 includes sixth graders, and 要予約 means a reservation is required. She must reserve first.',
            },
          ],
          record: 'Write the museum’s rules in your own words: hours, closing day, price and the reservation rule.',
          after: 'Good. You turned a crowded leaflet into four facts. That is exactly what a reader does with a notice.',
        },
      },
      { speak: { text: '土日は休みです。', say: 'donichi wa yasumi desu · doh-nee-chee wah yah-soo-mee dess', means: 'We are closed on weekends' } },
      { translate: { ask: 'Type the reading of 平日 (romaji is fine)', accept: ['へいじつ', 'heijitsu'], hint: 'hei…' } },
      { translate: { ask: 'Write “cash only” in Japanese (kanji, kana or romaji)', accept: ['現金のみ', 'げんきんのみ', 'genkin nomi'], hint: 'gen…' } },
      {
        listen: {
          text: '東京行きは三番線です。',
          ask: 'Which platform did she say?',
          replies: ['Platform 2', 'Platform 3', 'Platform 13'],
          right: 1,
          why: 'Tōkyō-yuki wa sanbansen desu: platform 3. The train goes to Tokyo, and 三 is three.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the four questions you will ask of every notice, in your own words, and one notice you will try them on.',
          example: 'When? Who? How much? What must I do?',
        },
      },
    ],
    recap: [
      'Read hours in blocks: 平日 and 土日祝, then the closing day 定休日, and check 〜から and 〜まで.',
      '以上 and 以下 include the number; 未満 does not. 十八歳未満 means under eighteen.',
      '要予約, 先着順, 無料, 有料, 税込, 税抜 and 〜のみ set the rules on a notice: spot them first.',
      'In a timetable read the destination (〜行き), then 発 (leaves), 着 (arrives) and the platform (番線).',
    ],
    words: [
      { term: '営業時間 (eigyō jikan)', means: 'business hours', say: 'eh-ee-gyoh jee-kahn' },
      { term: '定休日 (teikyūbi)', means: 'regular closing day', say: 'teh-kyoo-bee' },
      { term: '平日 (heijitsu)', means: 'weekday', say: 'heh-ee-jee-tsoo' },
      { term: '以上 (ijō)', means: 'this number and above', say: 'ee-joh' },
      { term: '以下 (ika)', means: 'this number and below', say: 'ee-kah' },
      { term: '未満 (miman)', means: 'under, not including', say: 'mee-mahn' },
      { term: '無料 (muryō)', means: 'free of charge', say: 'moo-ryoh' },
      { term: '税込 (zeikomi)', means: 'tax included', say: 'zeh-ee-koh-mee' },
      { term: '現金 (genkin)', means: 'cash', say: 'gehn-keen' },
      { term: '発 (hatsu)', means: 'departing', say: 'hah-tsoo' },
      { term: '着 (chaku)', means: 'arriving', say: 'chah-koo' },
      { term: '番線 (bansen)', means: 'platform number', say: 'bahn-sehn' },
      { term: '要予約 (yō yoyaku)', means: 'reservation required', say: 'yoh yoh-yah-koo' },
    ],
    homework: {
      deed: 'Read five notices and write When, Who, How much, What to do',
      how: '1) Open the Japanese websites of five places: a museum, a zoo, a library, a restaurant or a rail company (search the name plus 営業時間 or 時刻表). 2) For each, find the hours page. 3) Make a table with four columns: When, Who (ages or limits), How much, What to do (reservation, cash only). 4) Fill it in English from the Japanese. 5) Circle any word you were unsure of and look it up at jisho.org.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jpn301-9',
    title: 'On the job: a customer’s email, read and reported',
    minutes: 13,
    goals: [
      'Read a short business email in order: subject, opening, facts, request',
      'Tell までに (by a deadline) from まで (until)',
      'Report what an email says to a manager in three honest lines',
    ],
    steps: [
      {
        say: 'Today the reading becomes a job skill. A Japanese email arrives, someone has to understand it, and that someone is you.',
        board: {
          title: 'JPN 301 · On the job: a customer email',
          lines: [
            '件名 subject line · 本文 the body',
            'いつもお世話になっております — the stock opening',
            '〜までに — by (a deadline)',
            'ご確認ください — please check',
            'Your task: tell your manager what it says, in English',
          ],
        },
      },
      { say: 'Picture the job. You work at a U.S. shop selling Japanese pens. A customer in Japan writes in Japanese, and your manager asks: what do they want?' },
      {
        say: 'Here is the email, shortened. Do not translate yet. First look at its shape: a subject line, an opening, two facts and a request.',
        board: {
          title: 'The email',
          lines: [
            '件名：ご注文について',
            'いつもお世話になっております。',
            '先日注文した商品がまだ届いていません。',
            '注文番号は12345です。金曜日までにご確認ください。',
          ],
        },
      },
      { say: 'Read it the way a worker does. First the subject line, 件名. It tells you the topic before you read a word of the body: ご注文について, about an order.' },
      { say: 'The opening, いつもお世話になっております, is not news. It is a stock greeting, like “Hello, and thank you for your business”. Notice it, then move on.' },
      {
        say: 'Now the body, piece by piece. Every piece uses something you have practiced.',
        board: {
          title: 'Break down the body',
          lines: [
            '先日 senjitsu — the other day',
            '注文した商品 — the product (I) ordered',
            'まだ届いていません — it has not arrived yet',
            '注文番号 — order number · 金曜日までに — by Friday',
            'ご確認ください — please check',
          ],
        },
      },
      { say: '注文した商品 is a noun clause again: 注文した describes 商品, the product I ordered. You can read this part already. That is the point of unit two.' },
      { phrase: { text: 'まだ届いていません。', say: 'mada todoite imasen · mah-dah toh-doh-ee-teh ee-mah-sen', means: 'It has not arrived yet' } },
      { say: 'まだ…ていません means “not yet”. The customer is stating a fact and asking for a check. This is a calm email, not an angry one.' },
      {
        say: 'Now the small word that costs people money: までに. It sets a deadline for one action. Plain まで means a span that keeps going.',
        board: {
          title: 'まで and までに',
          lines: [
            '金曜日まで働く — work until Friday (all week)',
            '金曜日までに送る — send by Friday (once)',
            'までに: a deadline for one action',
            'まで: how long something keeps going',
            'Ask yourself: one act, or a stretch of time?',
          ],
        },
      },
      {
        check: {
          ask: 'What does 金曜日までに in the email mean?',
          replies: ['By Friday, a deadline', 'Until Friday, with the job going on all week', 'After Friday'],
          right: 0,
          why: 'までに marks a deadline for one action: check this by Friday. まで alone would mean the checking goes on until Friday.',
        },
      },
      { phrase: { text: '金曜日までにお願いします。', say: 'kinyōbi made ni onegai shimasu · keen-yoh-bee mah-deh nee oh-neh-guy shee-mahss', means: 'Please do it by Friday' } },
      { say: 'Be careful with numbers. 12345 is the order number, so copy it exactly. In email, numbers and dates are what must never be guessed.' },
      { speak: { text: 'ご注文ありがとうございます。', say: 'go-chūmon arigatō gozaimasu · goh-choo-mohn ah-ree-gah-toh goh-zah-ee-mahss', means: 'Thank you for your order' } },
      {
        check: {
          ask: 'In 先日注文した商品, which word is the noun, and which part describes it?',
          replies: ['Noun 先日; clause 商品', 'Noun 商品; clause 先日注文した', 'Noun 注文; clause 先日'],
          right: 1,
          why: '注文した sits right before 商品, so 商品 is the noun, and “ordered the other day” describes it: the product I ordered the other day.',
        },
      },
      { say: 'Tools of the trade: the email, a dictionary like jisho.org and a machine translator for a second opinion. It checks your reading, never replaces it.' },
      { say: 'Ethics: a customer’s name, address and order number are private. Follow your company’s rule on online translators, or paste only the sentences.' },
      { phrase: { text: '件名はご注文についてです。', say: 'kenmei wa go-chūmon ni tsuite desu · kehn-meh-ee wah goh-choo-mohn nee tsoo-ee-teh dess', means: 'The subject is about an order' } },
      { phrase: { text: 'ご確認をお願いします。', say: 'go-kakunin o onegai shimasu · goh-kah-koo-neen oh oh-neh-guy shee-mahss', means: 'Please check it' } },
      {
        say: 'Now the report. A good handoff is short and says what is certain and what is not. Four lines usually do it.',
        board: {
          title: 'The handoff to your manager',
          lines: [
            'Who: a customer in Japan',
            'What: order 12345 has not arrived yet',
            'Ask: please check it',
            'Deadline: by Friday',
            'Not sure about: anything you could not read',
          ],
        },
      },
      { speak: { text: '確認します。', say: 'kakunin shimasu · kah-koo-neen shee-mahss', means: 'I will check' } },
      { say: 'You need not answer in perfect Japanese today. Polite style is for JPN 302. Your job is to read it right and tell the right person.' },
      { translate: { ask: 'Type the reading of 注文 (romaji is fine)', accept: ['ちゅうもん', 'chūmon', 'chuumon', 'chumon'], hint: 'chū…' } },
      { translate: { ask: 'Write “I will check” in Japanese (kanji, kana or romaji)', accept: ['確認します', 'かくにんします', 'kakunin shimasu'], hint: 'kaku…' } },
      { speak: { text: '少々お待ちください。', say: 'shōshō omachi kudasai · shoh-shoh oh-mah-chee koo-dah-sah-ee', means: 'Please wait a moment' } },
      {
        listen: {
          text: '金曜日までに届けてください。',
          ask: 'What is she asking?',
          replies: ['Cancel the order', 'Deliver it after Friday', 'Deliver it by Friday'],
          right: 2,
          why: 'Kinyōbi made ni todokete kudasai: please deliver it by Friday. までに is the deadline.',
        },
      },
      {
        check: {
          ask: 'A machine translation says “The parcel has arrived”, but the Japanese says まだ届いていません. What do you do?',
          replies: ['Trust the machine: it is probably right', 'Send the machine’s version to your manager', 'Trust what you read: まだ…ていません is “not yet”, so report that it has not arrived'],
          right: 2,
          why: 'The Japanese is the source. まだ…ていません means “not yet”. When a translation and your careful reading disagree, go back to the words and report what they say.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: how do you find the deadline in an email, and why is までに different from まで?',
          look: ['by', 'deadline', 'until', 'までに'],
          model: 'I look for the number or day next to までに. までに means by that time, a deadline for one action. まで means until, a stretch of time that keeps going.',
        },
      },
    ],
    recap: [
      'Read an email in order: subject (件名), the stock opening, the facts, then the request.',
      'までに is a deadline (by Friday); まで is a stretch of time (until Friday).',
      'Copy numbers, days and names exactly; use the dictionary and a machine translator to check your reading, never to replace it.',
      'A handoff is short: who, what, ask, deadline, and what you are not sure about.',
    ],
    words: [
      { term: '件名 (kenmei)', means: 'subject line', say: 'kehn-meh-ee' },
      { term: '注文 (chūmon)', means: 'an order', say: 'choo-mohn' },
      { term: '商品 (shōhin)', means: 'product, goods', say: 'shoh-heen' },
      { term: '届く (todoku)', means: 'to arrive, to reach', say: 'toh-doh-koo' },
      { term: '確認 (kakunin)', means: 'confirmation, checking', say: 'kah-koo-neen' },
      { term: '先日 (senjitsu)', means: 'the other day', say: 'sehn-jee-tsoo' },
      { term: '金曜日 (kinyōbi)', means: 'Friday', say: 'keen-yoh-bee' },
      { term: '注文番号 (chūmon bangō)', means: 'order number', say: 'choo-mohn bahn-goh' },
      { term: 'までに (made ni)', means: 'by (a deadline)', say: 'mah-deh nee' },
      { term: 'お願いします (onegai shimasu)', means: 'please', say: 'oh-neh-guy shee-mahss' },
    ],
    homework: {
      deed: 'Read a real Japanese notice and report it in three lines',
      how: '1) Open the お知らせ (notices) page of a Japanese shop, museum or company: search “お知らせ 配送” or “お知らせ 営業時間”. 2) Pick one notice that has a date and something to do. 3) Find the subject, the facts, the date and the action. 4) Write a three-line English report: what, when, what to do. 5) Add one line: “Not sure about: …”. Keep it.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jpn301-10',
    title: 'On the job: a form, filled in line by line',
    minutes: 14,
    goals: [
      'Read the labels on a Japanese form and know what each box wants',
      'Convert a Japanese era year (令和, 平成, 昭和) to a Western year',
      'Spot required boxes, notes and circle-one instructions',
    ],
    steps: [
      {
        say: 'Forms are where reading meets real life. A box filled in wrong can mean a rejected application, so today we go slowly and exactly.',
        board: {
          title: 'JPN 301 · On the job: forms',
          lines: [
            '氏名 name · ふりがな its reading',
            '生年月日 date of birth · 住所 address',
            '電話番号 phone · 必須 required',
            '記入 fill in · 署名 signature',
            '令和 · 平成 · 昭和 — the year names',
          ],
        },
      },
      { say: 'Picture the job. You work at a community center desk. A Japanese visitor wants to join a class, and you read the form with them so no box is wrong.' },
      { say: 'A form is a list of labels and blanks. Read each kanji label as a question. The box beside it is the answer.' },
      {
        say: 'Here are the labels you will meet on almost every form. Say each one aloud as you read it.',
        board: {
          title: 'The labels',
          lines: [
            '氏名 shimei — full name (ふりがな: its reading)',
            '生年月日 seinengappi — date of birth',
            '住所 jūsho — address · 〒 postal code',
            '電話番号 denwa bangō — phone number',
            'メールアドレス — email address',
          ],
        },
      },
      { phrase: { text: 'お名前を記入してください。', say: 'onamae o kinyū shite kudasai · oh-nah-mah-eh oh kee-nyoo shee-teh koo-dah-sah-ee', means: 'Please write your name' } },
      { say: 'ふりがな asks for the reading of your name in small kana, above or beside the kanji. A kanji name can be read several ways, so the form asks.' },
      { say: 'A name in the Roman alphabet is usually written in katakana: Mike becomes マイク and Emily becomes エミリー. Ask the person which spelling they prefer.' },
      { speak: { text: 'お名前はなんですか。', say: 'onamae wa nan desu ka · oh-nah-mah-eh wah nahn dess kah', means: 'What is your name?' } },
      {
        say: 'Next, dates. Japan counts years by eras, named for an emperor’s reign, and many forms ask for the birth year in either system.',
        board: {
          title: 'Dates and eras',
          lines: [
            '2026年 = 令和8年 (Reiwa 8)',
            '令和 + 2018 = the Western year',
            '平成 + 1988 = the Western year (平成10 → 1998)',
            '昭和 + 1925 = the Western year (昭和60 → 1985)',
            '西暦 seireki = Western · 和暦 wareki = era',
          ],
        },
      },
      { say: 'Reiwa began in 2019, so its first year is 2019. That is why you add 2018: 令和8年 is 2018 plus 8, which is 2026.' },
      {
        check: {
          ask: 'You see 令和8年 on a form. Which Western year is it?',
          replies: ['2016', '2026', '2008'],
          right: 1,
          why: '令和 plus 2018: 2018 + 8 = 2026. Reiwa 1 is 2019, so Reiwa 8 is 2026.',
        },
      },
      { phrase: { text: '生年月日を書きます。', say: 'seinengappi o kakimasu · seh-ee-nehn-gahp-pee oh kah-kee-mahss', means: 'I write my date of birth' } },
      {
        say: 'Now the small marks that carry big rules. A form uses them to tell you what is required and how to answer.',
        board: {
          title: 'Markers on a form',
          lines: [
            '必須 hissu — required · 任意 nin’i — optional',
            '※ — a note mark: read what follows',
            '該当する方に○ — circle the one that applies',
            '○をつけてください — please circle',
            '記入例 kinyūrei — an example of a filled form',
          ],
        },
      },
      { say: 'The mark ※ means “note”. The rule after it is often the one that matters: a deadline, a limit, a condition. Read it before you fill the box.' },
      {
        check: {
          ask: 'A box is marked 必須. What does that mean?',
          replies: ['Required: it must be filled in', 'Optional: leave it blank if you like', 'For children only'],
          right: 0,
          why: '必須 is “required” (hissu). Optional boxes say 任意. Leaving a required box empty is the most common reason a form is sent back.',
        },
      },
      { say: 'Ethics: give only what the form asks, to a place you trust. Optional boxes may stay blank. Never write a password or a card number on a form.' },
      { phrase: { text: '住所はどこですか。', say: 'jūsho wa doko desu ka · joo-shoh wah doh-koh dess kah', means: 'Where is your address?' } },
      { speak: { text: '電話番号を教えてください。', say: 'denwa bangō o oshiete kudasai · dehn-wah bahn-goh oh oh-shee-eh-teh koo-dah-sah-ee', means: 'Please tell me your phone number' } },
      { say: 'If the form has a 記入例, copy its style exactly: it is the clerk’s own answer key. It shows the kana, the dates and a good address.' },
      { phrase: { text: '電話番号は必須です。', say: 'denwa bangō wa hissu desu · dehn-wah bahn-goh wah hees-soo dess', means: 'The phone number is required' } },
      {
        say: 'For someone else’s form, read each label aloud and let them give the answer. You read; they decide. Then run this check.',
        board: {
          title: 'Final check before you hand it over',
          lines: [
            '1 No required (必須) box empty',
            '2 Dates in the right system (西暦 or 和暦)',
            '3 The reading of the name in the ふりがな box',
            '4 Every ※ note read',
            '5 Nothing written that the form did not ask for',
          ],
        },
      },
      {
        lab: {
          title: 'Mrs. Shirakawa’s tea class form',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa has a sign-up form for her tea class. Read it with her, line by line.',
          steps: [
            {
              do: 'Read the name line',
              ask: 'The line says 氏名 and ふりがな. Where does the kana reading of your name go?',
              replies: ['In the ふりがな box, in small kana', 'In the phone box', 'Nowhere: kana is not allowed'],
              right: 0,
              why: 'ふりがな asks for the reading of the name in kana. It sits beside or above the 氏名 box.',
            },
            {
              do: 'Read the birth date line',
              ask: 'A guest writes 平成8年4月3日. Which Western year is that? (平成 + 1988)',
              replies: ['2008', '1988', '1996'],
              right: 2,
              why: '平成 plus 1988: 1988 + 8 = 1996. A guest born on 3 April 1996 would write 平成8年4月3日.',
            },
            { do: 'Read the note under the form', see: 'Below the form: ※は必須です。 Mrs. Shirakawa taps each ※ and says hissu: every box marked with it must be filled in.' },
            {
              do: 'Read the checkbox line',
              ask: 'The form says 該当する方に○をつけてください. What do you do?',
              replies: ['Circle the option that applies to you', 'Write the word in full', 'Cross out every option'],
              right: 0,
              why: '該当する方 is “the one that applies”, and ○をつけてください is “please circle it”.',
            },
          ],
          record: 'Write the five labels of a form you know best (氏名, 住所 …) and what each one wants.',
          after: 'Good. A form is only a list of questions. Read each one as a question and the whole page loosens up.',
        },
      },
      { translate: { ask: 'Type the reading of 住所 (romaji is fine)', accept: ['じゅうしょ', 'jūsho', 'juusho', 'jusho'], hint: 'jū…' } },
      { translate: { ask: 'Write “phone number” in Japanese (kanji, kana or romaji)', accept: ['電話番号', 'でんわばんごう', 'denwa bangō', 'denwa bangou'], hint: 'denwa …' } },
      { speak: { text: 'ここに名前を書いてください。', say: 'koko ni namae o kaite kudasai · koh-koh nee nah-mah-eh oh kah-ee-teh koo-dah-sah-ee', means: 'Please write your name here' } },
      {
        listen: {
          text: 'お名前を記入してください。',
          ask: 'What is she asking you to do?',
          replies: ['Pay now', 'Fill in your name', 'Sign at the door'],
          right: 1,
          why: 'Onamae o kinyū shite kudasai: please fill in your name. 記入 is “filling in” and お名前 is your name, politely.',
        },
      },
      {
        check: {
          ask: 'A form has a birth year of 昭和60年. Which Western year is it? (昭和 + 1925)',
          replies: ['1960', '1925', '1985'],
          right: 2,
          why: '昭和 plus 1925: 1925 + 60 = 1985. Showa 1 is 1926, which is why you add 1925.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the three most important things to check on a Japanese form before you hand it in.',
          example: 'Required boxes full · dates in the right system · the ふりがな reading',
        },
      },
    ],
    recap: [
      'A form is a list of kanji labels and blanks: 氏名, 生年月日, 住所, 電話番号. Read each label as a question.',
      'Era years convert by adding a number: 令和 + 2018, 平成 + 1988, 昭和 + 1925.',
      '必須 means required, 任意 optional; ※ marks a note; 該当する方に○ means circle the one that applies.',
      'Give only what is asked, copy the 記入例 if there is one, and check required boxes, dates and the name’s reading.',
    ],
    words: [
      { term: '氏名 (shimei)', means: 'full name', say: 'shee-meh-ee' },
      { term: '住所 (jūsho)', means: 'address', say: 'joo-shoh' },
      { term: '生年月日 (seinengappi)', means: 'date of birth', say: 'seh-ee-nehn-gahp-pee' },
      { term: '電話番号 (denwa bangō)', means: 'phone number', say: 'dehn-wah bahn-goh' },
      { term: '必須 (hissu)', means: 'required', say: 'hees-soo' },
      { term: '記入 (kinyū)', means: 'filling in', say: 'kee-nyoo' },
      { term: '署名 (shomei)', means: 'signature', say: 'shoh-meh-ee' },
      { term: '令和 (Reiwa)', means: 'the current era, from 2019', say: 'reh-ee-wah' },
      { term: '西暦 (seireki)', means: 'the Western calendar year', say: 'seh-ee-reh-kee' },
    ],
    homework: {
      deed: 'Fill in a practice Japanese form with made-up details',
      how: '1) Search “申込書 サンプル” or “図書館 利用者登録 申込書” and open a sample or a city library’s sign-up form. 2) Print it or copy it into a document. 3) Fill it in as practice with made-up details: never your real address or phone. 4) Circle every ※ note and every 必須 box. 5) Write the English meaning beside each label. Do not submit it anywhere.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jpn301-11',
    title: 'On the job: packages, labels and warnings',
    minutes: 14,
    goals: [
      'Read the main boxes of a Japanese food label: ingredients, date, storage',
      'Tell 賞味期限 (best-before) from 消費期限 (use-by)',
      'Spot allergen words and warning words, and know when to ask a person',
    ],
    steps: [
      {
        say: 'Labels are the most practical Japanese you will read. A label can tell you what is inside a package and when it must be eaten.',
        board: {
          title: 'JPN 301 · On the job: labels and warnings',
          lines: [
            '賞味期限 best-before · 消費期限 use-by',
            '原材料名 ingredients · 内容量 amount',
            '保存方法 storage · 要冷蔵 keep cold',
            '注意 caution · 警告 warning · 危険 danger',
            'アレルギー表示 allergy labelling',
          ],
        },
      },
      { say: 'Picture the job. You work at a U.S. Asian grocery. A snack comes with only a Japanese label, and a customer asks what is in it and how long it keeps.' },
      {
        say: 'A Japanese label is a table of boxes, each with a kanji heading. Read the headings first, and the facts sit right beside them.',
        board: {
          title: 'The headings',
          lines: [
            '名称 — name of the product',
            '原材料名 — ingredients, biggest amount first',
            '内容量 — contents (grams or pieces)',
            '賞味期限 — best-before date',
            '保存方法 — how to store it',
          ],
        },
      },
      { say: 'Ingredients run from the greatest amount to the least. Dates run year, month, day: 2027.3.15 is 15 March 2027.' },
      { phrase: { text: '賞味期限はいつですか。', say: 'shōmi kigen wa itsu desu ka · shoh-mee kee-gehn wah ee-tsoo dess kah', means: 'When is the best-before date?' } },
      {
        say: 'Two kinds of date look alike, and the difference matters. One is about taste, the other about safety.',
        board: {
          title: 'Two kinds of date',
          lines: [
            '賞味期限 shōmi kigen — best-before: quality',
            '消費期限 shōhi kigen — use-by: safety',
            'Best-before is about quality; use-by is about safety',
            'Use-by: do not eat it after the date',
            'Fresh foods like a bento carry 消費期限',
          ],
        },
      },
      {
        check: {
          ask: 'A bento label says 消費期限 2027.3.15. What does it tell you?',
          replies: ['It was made on that date', 'Do not eat it after that date: it is a safety date', 'It tastes best before that date, but is fine after'],
          right: 1,
          why: '消費期限 is the use-by date, about safety. 賞味期限 is best-before, about quality. Fresh foods carry the use-by date.',
        },
      },
      {
        say: 'Storage words tell you what the maker needs from you: 要冷蔵 is keep refrigerated, 直射日光を避けて is out of direct sunlight, 開封後 is after opening.',
      },
      { speak: { text: '要冷蔵です。', say: 'yō reizō desu · yoh reh-ee-zoh dess', means: 'Keep it refrigerated' } },
      {
        say: 'Eight main allergens must be shown by law: the seven below and walnut. Learn these words first. They are the ones that matter most to a customer.',
        board: {
          title: 'Allergens',
          lines: [
            '卵 tamago egg · 乳 nyū milk · 小麦 komugi wheat',
            'えび shrimp · かに crab · そば buckwheat',
            '落花生 rakkasei peanut · くるみ walnut',
            '〜を含む — contains ~',
            'Look for 含む near the ingredient list',
          ],
        },
      },
      { phrase: { text: '小麦と乳が入っています。', say: 'komugi to nyū ga haitte imasu · koh-moo-gee toh nyoo gah high-teet-eh ee-mahss', means: 'It contains wheat and milk' } },
      { say: 'Important: for a serious allergy, a quick reading is not enough. Ask a person who reads Japanese, or the maker. Never call food safe on a guess.' },
      {
        check: {
          ask: 'The label’s last line says 小麦・乳成分を含む. What are 小麦 and 乳?',
          replies: ['Wheat and milk, two common allergens', 'Wheat and sugar', 'Milk and salt'],
          right: 0,
          why: '小麦 is komugi, wheat, and 乳 is milk. 含む means “contains”. This is the allergen line.',
        },
      },
      {
        say: 'Now warnings. Japanese uses three strengths, and the kanji tell you which. Learn the three and you will read danger quickly.',
        board: {
          title: 'Warnings',
          lines: [
            '注意 chūi — caution',
            '警告 keikoku — warning',
            '危険 kiken — danger (the strongest)',
            '火気厳禁 — no open flame',
            '乾燥剤 — a drying packet: not food',
          ],
        },
      },
      { say: 'The packet marked 乾燥剤 is a desiccant. It keeps the snack dry, and it is not food. Do not eat it. You will find one in many packages.' },
      { say: 'Also look for 取扱説明書, the instruction manual, and 使用前に, “before use”. If a product could hurt someone, find an official translation.' },
      { speak: { text: '原材料名を読みます。', say: 'genzairyōmei o yomimasu · gehn-zah-ee-ryoh-meh-ee oh yoh-mee-mahss', means: 'I read the ingredients' } },
      {
        check: {
          ask: 'A tiny packet in the bag says 乾燥剤. What is it?',
          replies: ['A seasoning to add', 'A free gift', 'A drying packet: do not eat it'],
          right: 2,
          why: '乾燥剤 is a desiccant. It absorbs moisture to keep the food dry. It is not food and should not be eaten.',
        },
      },
      {
        say: 'Last, the note to your colleague. Say what the label says, what you are not sure of, and who can confirm it. No guesses for the customer.',
        board: {
          title: 'Your note to a colleague',
          lines: [
            'Product: rice crackers, 80 g',
            'Allergens shown: wheat, milk',
            'Best before: 15 March 2027',
            'Store: cool, out of direct sunlight',
            'Not sure about: any word I could not read',
          ],
        },
      },
      {
        lab: {
          title: 'Ren’s snack package',
          at: 2,
          intro: 'Come to the bookstall. Ren has brought in a snack with a Japanese label, and a customer is waiting for answers.',
          steps: [
            {
              do: 'Read the date',
              ask: 'The package says 賞味期限 2027.3.15 and no 消費期限. What kind of date is it?',
              replies: ['A best-before date, about quality', 'A use-by date, about safety', 'The date it was made'],
              right: 0,
              why: '賞味期限 is best-before, about quality. A dry snack carries a best-before date, not a use-by.',
            },
            { do: 'Find the allergens', see: 'At the bottom: 原材料の一部に小麦・乳成分を含む。 Ren points at 小麦 and 乳: wheat and milk, in part of the ingredients.' },
            {
              do: 'Read the storage line',
              ask: 'It says 直射日光を避け、涼しい所で保存. How should it be kept?',
              replies: ['In the freezer', 'Cool and out of direct sunlight', 'In the sun to keep it dry'],
              right: 1,
              why: '直射日光を避け is “away from direct sunlight” and 涼しい所 is a cool place.',
            },
            {
              do: 'Answer the customer',
              ask: 'A customer says she is allergic to wheat. What do you tell her?',
              replies: ['It looks fine to me', 'Wheat is a small part, so it is safe', 'It contains wheat, so it is not suitable for her'],
              right: 2,
              why: 'The label lists wheat. Never call a food safe on a guess. Tell her what the label says and let her decide.',
            },
          ],
          record: 'Write your note to a colleague about this snack: product, allergens, date and storage.',
          after: 'Good. You read what the label says, and you did not guess about what it does not say. That is the whole skill.',
        },
      },
      { phrase: { text: '保存方法は要冷蔵です。', say: 'hozon hōhō wa yō reizō desu · hoh-zohn hoh-hoh wah yoh reh-ee-zoh dess', means: 'To store it: keep it refrigerated' } },
      { phrase: { text: '開封後はお早めに。', say: 'kaifūgo wa ohayame ni · kah-ee-foo-goh wah oh-hah-yah-meh nee', means: 'Please eat soon after opening' } },
      { translate: { ask: 'Type the reading of 賞味期限 (romaji is fine)', accept: ['しょうみきげん', 'shōmi kigen', 'shoumi kigen', 'shomi kigen'], hint: 'shō…' } },
      { translate: { ask: 'Write “wheat” in Japanese (kanji, kana or romaji)', accept: ['小麦', 'こむぎ', 'komugi'], hint: 'ko…' } },
      { speak: { text: '内容量は八十グラムです。', say: 'nairyō wa hachijū guramu desu · nah-ee-ryoh wah hah-chee-joo goo-rah-moo dess', means: 'The contents are 80 grams' } },
      {
        listen: {
          text: '要冷蔵です。',
          ask: 'What must you do with it?',
          replies: ['Keep it in the refrigerator', 'Heat it in a microwave', 'Eat it at once'],
          right: 0,
          why: 'Yō reizō desu: keep it refrigerated. 冷蔵 is refrigeration, and 要 means “required”.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the five headings you will look for first on any Japanese food label, in order.',
          example: '名称, 原材料名, 内容量, 賞味期限, 保存方法',
        },
      },
    ],
    recap: [
      'Read a food label by its headings: 名称, 原材料名, 内容量, 賞味期限 or 消費期限, 保存方法.',
      '賞味期限 is best-before (quality); 消費期限 is use-by (safety). Dates run year, month, day.',
      'Learn the allergen words (卵, 乳, 小麦, えび, かに, そば, 落花生, くるみ) and 含む; never call food safe on a guess.',
      '注意, 警告 and 危険 are three strengths of warning; 乾燥剤 is a drying packet, not food.',
    ],
    words: [
      { term: '賞味期限 (shōmi kigen)', means: 'best-before date', say: 'shoh-mee kee-gehn' },
      { term: '消費期限 (shōhi kigen)', means: 'use-by date', say: 'shoh-hee kee-gehn' },
      { term: '原材料名 (genzairyōmei)', means: 'ingredients', say: 'gehn-zah-ee-ryoh-meh-ee' },
      { term: '内容量 (nairyō)', means: 'contents, amount', say: 'nah-ee-ryoh' },
      { term: '保存方法 (hozon hōhō)', means: 'how to store', say: 'hoh-zohn hoh-hoh' },
      { term: '要冷蔵 (yō reizō)', means: 'keep refrigerated', say: 'yoh reh-ee-zoh' },
      { term: '開封後 (kaifūgo)', means: 'after opening', say: 'kah-ee-foo-goh' },
      { term: '小麦 (komugi)', means: 'wheat', say: 'koh-moo-gee' },
      { term: '乳 (nyū)', means: 'milk', say: 'nyoo' },
      { term: '卵 (tamago)', means: 'egg', say: 'tah-mah-goh' },
      { term: '落花生 (rakkasei)', means: 'peanut', say: 'rahk-kah-seh-ee' },
      { term: '注意 (chūi)', means: 'caution', say: 'choo-ee' },
      { term: '警告 (keikoku)', means: 'warning', say: 'keh-ee-koh-koo' },
      { term: '危険 (kiken)', means: 'danger', say: 'kee-kehn' },
    ],
    homework: {
      deed: 'Read the label of one Japanese product and fill a card',
      how: '1) Find a Japanese package: a snack from your kitchen or an Asian grocery, or a product page on a Japanese shopping site such as Rakuten. 2) Find these boxes: 名称, 原材料名, 内容量, 賞味期限 or 消費期限, 保存方法. 3) Write each answer on a card in English. 4) List every allergen word (卵, 乳, 小麦 …) you find. 5) Write what you were not sure of. This is practice reading only: do not use it to decide whether a food is safe for an allergy.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jpn301-12',
    title: 'On the job: telling others what a Japanese notice says',
    minutes: 14,
    goals: [
      'Turn a Japanese notice into a three-line report: what, when, what to do',
      'Check numbers, days and negatives before you report',
      'Use a dictionary and a machine translation as checks, and know when to hire a professional',
    ],
    steps: [
      {
        say: 'This is the lesson where all of unit two comes together. You read a real notice, work out what it says, and tell someone who cannot read it.',
        board: {
          title: 'JPN 301 · On the job: report what it says',
          lines: [
            'Read · bracket · list the facts',
            'Who · what · when · where · what to do',
            'Check numbers, dates and “not”',
            'Say how sure you are',
            'Tools: dictionary, popup dictionary, machine translation',
          ],
        },
      },
      { say: 'Picture the job. Your company has a Japanese office, or your neighbors are Japanese. A notice arrives and someone asks: what does this say?' },
      {
        say: 'Here is the notice. Do not translate word by word. Read to the end first, then find the main verb, then go back.',
        board: {
          title: 'The notice',
          lines: [
            'お知らせ',
            '来月から、ごみの収集日が変わります。',
            '燃えるごみ：月曜日・木曜日',
            '資源ごみ：水曜日　朝8時までに出してください。',
          ],
        },
      },
      { say: 'The main verb is 変わります: something changes. 来月から is “from next month” and ごみの収集日 is trash collection day. The days change.' },
      {
        say: 'Now list the facts, in the order a reader needs them: what changed, when, the new days and what to do.',
        board: {
          title: 'The facts, in order',
          lines: [
            'What: trash collection days change',
            'When: from next month',
            'Burnable trash (燃えるごみ): Monday and Thursday',
            'Recyclables (資源ごみ): Wednesday',
            'What to do: put it out by 8 a.m.',
          ],
        },
      },
      { phrase: { text: '来月から収集日が変わります。', say: 'raigetsu kara shūshūbi ga kawarimasu · rye-geh-tsoo kah-rah shoo-shoo-bee gah kah-wah-ree-mahss', means: 'From next month the collection days change' } },
      { say: '出してください is the action: please put it out. 朝八時までに is the deadline, by 8 a.m. Both pieces are from this unit: までに, and a request with ください.' },
      { phrase: { text: '朝八時までに出してください。', say: 'asa hachiji made ni dashite kudasai · ah-sah hah-chee-jee mah-deh nee dah-shee-teh koo-dah-sah-ee', means: 'Please put it out by 8 a.m.' } },
      {
        check: {
          ask: 'What does 朝八時までに出してください ask for?',
          replies: ['Put it out after 8 a.m.', 'Put it out at 8 p.m.', 'Put it out by 8 a.m.'],
          right: 2,
          why: '朝 is morning, 八時 is eight o’clock and までに is a deadline: put it out by 8 a.m. 出してください is “please put it out”.',
        },
      },
      { say: 'Now the details that cause real trouble: numbers, days and negatives. A reader who swaps 月曜日 and 木曜日 has helped nobody.' },
      {
        say: 'Here is the list I want you to run on every notice. It takes about a minute, and it catches almost every mistake.',
        board: {
          title: 'Check list for a report',
          lines: [
            '1 Numbers and times: copy exactly',
            '2 Days and dates: read them aloud',
            '3 Negatives: 〜ません, 〜ない, 禁止, 不可',
            '4 Who must act, and by when',
            '5 Say what you could not read',
          ],
        },
      },
      { speak: { text: '燃えるごみは月曜日と木曜日です。', say: 'moeru gomi wa getsuyōbi to mokuyōbi desu · moh-eh-roo goh-mee wah getsu-yoh-bee toh moku-yoh-bee des', means: 'Burnable trash is Monday and Thursday' } },
      { say: 'Machine translation is a useful second pair of eyes. Compare it with your reading. When they disagree, the Japanese is the source.' },
      {
        check: {
          ask: 'A machine translation says trash goes out Tuesday and Thursday. The notice shows 月曜日・木曜日. What do you report?',
          replies: ['Tuesday and Thursday: the machine knows best', 'Monday and Thursday: the Japanese is the source', 'Both versions, without choosing'],
          right: 1,
          why: 'Check the source. 月曜日 is Monday. A report with the wrong day helps nobody. Go back to the Japanese and report what it says.',
        },
      },
      { say: 'A popup dictionary for your browser, such as Yomitan, shows a word’s meaning when you hover. It is free. jisho.org does the same in a tab.' },
      { say: 'Know your limits. A gist is fine for a trash notice. A contract, medical form or immigration paper needs a certified translator. Say so.' },
      { speak: { text: '資源ごみは水曜日です。', say: 'shigen gomi wa suiyōbi desu · shee-gehn goh-mee wah soo-ee-yoh-bee dess', means: 'Recyclables are on Wednesday' } },
      { speak: { text: '来月から変わります。', say: 'raigetsu kara kawarimasu · rye-geh-tsoo kah-rah kah-wah-ree-mahss', means: 'It changes from next month' } },
      {
        say: 'Now the report itself. Three lines, in the order the reader needs them, and one honest note about what you are not sure of.',
        board: {
          title: 'Your three-line report',
          lines: [
            'From next month, collection days change.',
            'Burnable: Mon and Thu. Recyclables: Wed.',
            'Put it out by 8 a.m. on those days.',
            'Not sure about: the name on the stamp.',
          ],
        },
      },
      { say: 'Offer the Japanese original next to your report. It lets a reader check you, which is a mark of a careful worker, not a weak one.' },
      {
        lab: {
          title: 'The notice board',
          at: 0,
          intro: 'Come to the demonstration table. I have pinned the trash notice up. We will read it like a worker who has to report it.',
          steps: [
            {
              do: 'Find the main verb',
              ask: 'In 来月から収集日が変わります, which word is the main verb?',
              replies: ['来月', '収集日', '変わります'],
              right: 2,
              why: '変わります (kawarimasu) comes at the end and means “changes”. The rest says when and what.',
            },
            {
              do: 'List the days',
              ask: '燃えるごみ：月曜日・木曜日. How many days a week is burnable trash collected?',
              replies: ['Twice: Monday and Thursday', 'Once: Monday', 'Every day'],
              right: 0,
              why: 'Two days are listed, Monday and Thursday. The dot ・ between them means “and”.',
            },
            { do: 'Compare with a machine translation', see: 'The professor shows a machine version: “Trash collection will change next month.” It matches your reading but leaves out the 8 a.m. deadline. A good report adds it.' },
            {
              do: 'Write the first line of your report',
              ask: 'Which first line is best?',
              replies: ['From next month, trash collection days change.', 'The notice is about trash.', 'Trash is bad.'],
              right: 0,
              why: 'A good first line says what changed and when. The others say nothing a reader can use.',
            },
          ],
          record: 'Write your own three-line report of the notice, then add one line: “Not sure about: …”.',
          after: 'That is the whole job: read, check, report, and say how sure you are. Employers pay for exactly that.',
        },
      },
      { phrase: { text: '資源ごみは水曜日です。', say: 'shigen gomi wa suiyōbi desu · shee-gehn goh-mee wah soo-ee-yoh-bee dess', means: 'Recyclables are on Wednesday' } },
      { phrase: { text: '何曜日ですか。', say: 'nan’yōbi desu ka · nahn-yoh-bee dess kah', means: 'What day is it?' } },
      { translate: { ask: 'Type the reading of 来月 (romaji is fine)', accept: ['らいげつ', 'raigetsu'], hint: 'rai…' } },
      { translate: { ask: 'Write “burnable trash” in Japanese (kanji, kana or romaji)', accept: ['燃えるごみ', 'もえるごみ', '燃えるゴミ', 'もえるゴミ', 'moeru gomi'], hint: 'It starts with the verb 燃える' } },
      {
        listen: {
          text: '資源ごみは水曜日です。',
          ask: 'On which day is recycling collected?',
          replies: ['Monday', 'Wednesday', 'Thursday'],
          right: 1,
          why: 'Shigen gomi wa suiyōbi desu: recyclables are on Wednesday. 水曜日 is Wednesday.',
        },
      },
      {
        check: {
          ask: 'The notice is a lease with a penalty clause. What should you do?',
          replies: ['Say you cannot certify it and suggest a professional translator', 'Give a quick summary and tell them to sign', 'Run it through a machine translator and send it'],
          right: 0,
          why: 'A contract needs a certified translator. A gist is fine for a trash notice, but a signature has real consequences. Say so plainly.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: what do you check before you report a Japanese notice to someone else?',
          look: ['numbers', 'days', 'negatives', 'not sure'],
          model: 'I copy the numbers and times exactly, read the days aloud, watch for negatives, and say what the notice asks people to do and by when. I add what I am not sure about.',
        },
      },
    ],
    recap: [
      'Read a notice to the end, find the main verb, then list the facts: what changed, when, the new days and what to do.',
      'Check numbers, days of the week and negatives every time; a wrong day or a missed “not” helps nobody.',
      'A dictionary, a popup dictionary and a machine translation are checks on your reading; when they disagree, the Japanese is the source.',
      'Report in three lines, say what you are not sure of, and send contracts and medical or immigration papers to a certified translator.',
    ],
    words: [
      { term: 'お知らせ (oshirase)', means: 'a notice, an announcement', say: 'oh-shee-rah-seh' },
      { term: '収集日 (shūshūbi)', means: 'collection day', say: 'shoo-shoo-bee' },
      { term: '燃えるごみ (moeru gomi)', means: 'burnable trash', say: 'moh-eh-roo goh-mee' },
      { term: '資源ごみ (shigen gomi)', means: 'recyclables', say: 'shee-gehn goh-mee' },
      { term: '来月 (raigetsu)', means: 'next month', say: 'rye-geh-tsoo' },
      { term: '変わる (kawaru)', means: 'to change', say: 'kah-wah-roo' },
      { term: '出す (dasu)', means: 'to put out, to hand in', say: 'dah-soo' },
      { term: '朝 (asa)', means: 'morning', say: 'ah-sah' },
      { term: '曜日 (yōbi)', means: 'day of the week', say: 'yoh-bee' },
    ],
    homework: {
      deed: 'Report a real Japanese notice in three lines and check it',
      how: '1) Find a real notice on a Japanese city or rail website: search “ごみ 収集日” (trash days) or “運行情報” (train service information). 2) Read it, find the main verb, and list the facts. 3) Write a three-line English report: what, when, what to do. 4) Run your check list: numbers, days, negatives. 5) Compare with a machine translation and note any difference. Keep the page.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jpn301-13',
    title: 'Project: choose your text and plan the reading sheet',
    minutes: 12,
    goals: [
      'Choose one real Japanese text that is right for you to read',
      'Set a goal and a plan for the project in four sittings',
      'Build the empty reading sheet, ready to fill',
    ],
    steps: [
      {
        say: 'For these four lessons you build one thing: a reading sheet for one real Japanese text. It is yours to keep, and it shows what you can read.',
        board: {
          title: 'JPN 301 · Your project: a reading sheet',
          lines: [
            'One real Japanese text, about 150–400 characters',
            'A sheet: brackets, 20 words, a summary, a stuck list',
            'Four sittings: plan, read, check, finish',
            'Keep it. Show it.',
          ],
        },
      },
      {
        say: 'A reading sheet is one page. Five sections, each one a skill from this class. Nothing on it is new: you are putting your tools to work.',
        board: {
          title: 'The sheet, section by section',
          lines: [
            '1 The text (or its link) and where it is from',
            '2 Brackets on your three longest sentences',
            '3 Twenty words: dictionary form · reading · meaning',
            '4 A summary in English, three to five sentences',
            '5 The stuck list: three things that stopped you',
          ],
        },
      },
      { say: 'Today is planning. The most important choice you make is the text. A bad text turns the project into a chore. A good one feels like detective work.' },
      {
        say: 'Here is how to choose. Real, short, about something you care about, and not too hard. Those four rules cover almost every good choice.',
        board: {
          title: 'Choosing your text',
          lines: [
            'Real, not made for a lesson: a menu, notice, news story',
            'Short: about 150 to 400 characters',
            'About something you care about',
            'If over one word in five is new, pick an easier one',
            'Furigana is fine: NHK NEWS WEB EASY prints it',
          ],
        },
      },
      { phrase: { text: '何を読みますか。', say: 'nani o yomimasu ka · nah-nee oh yoh-mee-mahss kah', means: 'What will you read?' } },
      { say: 'Good sources: a restaurant’s Japanese page, a train notice, a museum’s visiting page, a product page, or a short NHK NEWS WEB EASY story.' },
      { say: 'A note on copyright. For study you may read and mark up any public page. If you share your sheet, link to the text and quote only a few lines.' },
      {
        check: {
          ask: 'Which text is the best choice for this project?',
          replies: ['A 20-page contract', 'A novel chapter', 'A 250-character notice from a shop you like'],
          right: 2,
          why: 'Short, real and about something you care about. A contract is too long and too formal, and a novel chapter is too long and full of words you do not yet know.',
        },
      },
      { phrase: { text: 'これは短いお知らせです。', say: 'kore wa mijikai oshirase desu · koh-reh wah mee-jee-kah-ee oh-shee-rah-seh dess', means: 'This is a short notice' } },
      { say: 'Now test your choice. Read its first two sentences and count the words you do not know. If more than one in five is new, choose another text.' },
      { speak: { text: '辞書で調べます。', say: 'jisho de shirabemasu · jee-shoh deh shee-rah-beh-mahss', means: 'I look it up in a dictionary' } },
      {
        check: {
          ask: 'About half the words in the first two sentences are new to you. What do you do?',
          replies: ['Pick an easier text for this project', 'Carry on and look up everything', 'Skip those sentences'],
          right: 0,
          why: 'A text with half its words unknown is too hard to read, so you would only be looking things up. Choose an easier one and keep the project fun.',
        },
      },
      { say: 'Set your goal in one sentence: by the end I can tell a friend what this text says, and show how I know. A goal you can say aloud, you will meet.' },
      {
        say: 'Then plan the four sittings. Each one is fifteen to forty-five minutes, and each lesson in this unit is one of them.',
        board: {
          title: 'Plan your four sittings',
          lines: [
            'Sitting 1 · Plan: text, goal, a blank sheet',
            'Sitting 2 · Do: read, bracket, word list, draft',
            'Sitting 3 · Check: dictionary, machine, a person',
            'Sitting 4 · Finish: tidy, show, say it in 30 seconds',
            'Each sitting is 15 to 45 minutes',
          ],
        },
      },
      { say: 'Make the sheet today, even empty: five headings on a page or in a document. An empty frame is easy to start with, and you only have to fill it.' },
      { phrase: { text: '新しい言葉が二十あります。', say: 'atarashii kotoba ga nijū arimasu · ah-tah-rah-sheeh koh-toh-bah gah nee-joo ah-ree-mahss', means: 'There are twenty new words' } },
      { say: 'Pick a tool you will not fight: paper, a text document or a spreadsheet with a column each for word, reading and meaning. Plain paper works well.' },
      { say: 'Plan for being stuck. Decide where you will look: jisho.org for words, your unit-one notes for kanji, and your surprise list for odd readings.' },
      { say: 'Also name a person to read your finished sheet: a teacher, a Japanese-speaking friend or an exchange partner. You will need them in sitting three.' },
      { phrase: { text: '目標を決めます。', say: 'mokuhyō o kimemasu · moh-koo-hyoh oh kee-meh-mahss', means: 'I set a goal' } },
      { speak: { text: '計画を立てます。', say: 'keikaku o tatemasu · keh-ee-kah-koo oh tah-teh-mahss', means: 'I make a plan' } },
      { speak: { text: '来週までに読みます。', say: 'raishū made ni yomimasu · rye-shoo mah-deh nee yoh-mee-mahss', means: 'I will read it by next week' } },
      { translate: { ask: 'Type the reading of 計画 (romaji is fine)', accept: ['けいかく', 'keikaku', 'keekaku'], hint: 'kei…' } },
      { translate: { ask: 'Write “dictionary” in Japanese (kanji, kana or romaji)', accept: ['辞書', 'じしょ', 'jisho'], hint: 'ji…' } },
      {
        listen: {
          text: '来週までに読みます。',
          ask: 'When will she read it?',
          replies: ['After next week', 'Last week', 'By next week'],
          right: 2,
          why: 'Raishū made ni yomimasu: I will read it by next week. までに sets a deadline, and 来週 is next week.',
        },
      },
      {
        check: {
          ask: 'Which of these belongs on the reading sheet?',
          replies: ['A machine translation, with no work of yours', 'Brackets on your longest sentences, and a stuck list', 'The whole article, copied for posting online'],
          right: 1,
          why: 'The sheet shows your work: brackets, a word list, a summary and a stuck list. A machine version alone shows nothing of yours, and copying a whole article is not yours to share.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the text you chose, where it is from, and your one-sentence goal for it.',
          example: 'A ramen shop’s hours page. Goal: I can tell a friend when it is open and how to book.',
        },
      },
    ],
    recap: [
      'The project is one reading sheet for one real Japanese text: brackets, a twenty-word list, an English summary and a stuck list.',
      'Choose a text that is real, short (150–400 characters), about something you care about, and not too hard.',
      'Set a one-sentence goal and plan four sittings: plan, do, check, finish.',
      'Build the empty sheet today, name where you will look when stuck, and name a person who can check it.',
    ],
    words: [
      { term: '計画 (keikaku)', means: 'a plan', say: 'keh-ee-kah-koo' },
      { term: '辞書 (jisho)', means: 'dictionary', say: 'jee-shoh' },
      { term: '目標 (mokuhyō)', means: 'a goal, a target', say: 'moh-koo-hyoh' },
      { term: '言葉 (kotoba)', means: 'word, language', say: 'koh-toh-bah' },
      { term: '短い (mijikai)', means: 'short', say: 'mee-jee-kah-ee' },
      { term: '来週 (raishū)', means: 'next week', say: 'rye-shoo' },
      { term: '読む (yomu)', means: 'to read', say: 'yoh-moo' },
      { term: '決める (kimeru)', means: 'to decide, to choose', say: 'kee-meh-roo' },
    ],
    homework: {
      deed: 'Choose your text and build the empty reading sheet',
      how: '1) Find three possible Japanese texts, each 150–400 characters: a shop’s page, a notice, an NHK NEWS WEB EASY story. 2) For each, read the first two sentences and count the new words. 3) Choose the one with the fewest new words that you still care about. 4) On paper or in a document, write the five headings of the sheet and the text’s link. 5) Write your one-sentence goal and the name of a person who could check your work.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jpn301-14',
    title: 'Project: read it, bracket it and build the word list',
    minutes: 13,
    goals: [
      'Read your text in four passes instead of word by word',
      'Bracket the noun clauses in your three longest sentences',
      'Build a word list in dictionary form and draft your summary',
    ],
    steps: [
      {
        say: 'Today you do the work. Do not read word by word from the top. Read in passes: each has one small job, and together they open the text.',
        board: {
          title: 'JPN 301 · Your project: do it',
          lines: [
            'Pass 1: skim — numbers, names, katakana',
            'Pass 2: bracket the clauses, find the verb',
            'Pass 3: look up whole words',
            'Pass 4: draft the summary',
            'Set a timer: thirty minutes',
          ],
        },
      },
      { say: 'Pass one is a skim. Find what you already own: numbers, names, katakana words and kanji you know. It shows the shape and how much you already read.' },
      {
        say: 'On this pass you do not look up anything. You only mark what you recognize.',
        board: {
          title: 'Pass 1: the skim',
          lines: [
            'Underline numbers, dates and prices',
            'Underline names and katakana words',
            'Circle kanji you know',
            'Count: how much is already yours?',
            'Do not look up anything yet',
          ],
        },
      },
      { phrase: { text: 'まず全体を読みます。', say: 'mazu zentai o yomimasu · mah-zoo zehn-tah-ee oh yoh-mee-mahss', means: 'First I read the whole thing' } },
      { say: 'Pass two is brackets. Take your three longest sentences. Find each main verb, then bracket any clause that stands before a noun, as in unit two.' },
      {
        say: 'Here is what a bracketed sentence looks like on your sheet. The clause goes in square brackets, and the main verb gets underlined.',
        board: {
          title: 'Pass 2: bracket',
          lines: [
            '[私が先月行った]店は、駅の近くにあります。',
            'Main verb: あります (at the end)',
            'Clause: [私が先月行った] describes the noun 店',
            'The shop [I went to last month] is near the station',
            'Do this for your three longest sentences',
          ],
        },
      },
      { phrase: { text: '動詞は文の終わりです。', say: 'dōshi wa bun no owari desu · doh-shee wah boon noh oh-wah-ree dess', means: 'The verb is at the end of the sentence' } },
      {
        check: {
          ask: 'In 先生が書いた本を読みました, which part is the clause that describes 本?',
          replies: ['本を読みました', '先生が書いた本を', '先生が書いた'],
          right: 2,
          why: '書いた sits right before 本, so 先生が書いた describes it: the book the teacher wrote. 本を読みました is the main sentence.',
        },
      },
      { say: 'Pass three is the word list. Look up whole words, and write each in its dictionary form: 書いた goes back to 書く, and 食べた goes back to 食べる.' },
      {
        say: 'One row of the list holds three things: the word, its reading and its meaning. Twenty rows are enough.',
        board: {
          title: 'One row of the word list',
          lines: [
            '書く · かく · to write',
            '食べる · たべる · to eat',
            '店 · みせ · shop',
            '営業時間 · えいぎょうじかん · business hours',
            'Twenty rows is enough: choose the useful words',
          ],
        },
      },
      { say: 'Which twenty? Take the words that appear more than once, then the ones that carry the meaning of a sentence. Names and numbers need no lookup.' },
      { speak: { text: '動詞を探します。', say: 'dōshi o sagashimasu · doh-shee oh sah-gah-shee-mahss', means: 'I look for the verb' } },
      {
        check: {
          ask: 'Your text says 書いた. What goes on your word list?',
          replies: ['書いた', '書く', '書る'],
          right: 1,
          why: 'The list holds the dictionary form. The plain past いた goes back to く: 書いた → 書く, the form you would look up.',
        },
      },
      { say: 'As you look each word up, mark what is special: an on or kun reading, a sound change, a special reading. Your unit-two notes pay off right here.' },
      { phrase: { text: '名詞の前をよく見ます。', say: 'meishi no mae o yoku mimasu · meh-ee-shee noh mah-eh oh yoh-koo mee-mahss', means: 'I look closely at what comes before the noun' } },
      { phrase: { text: '二十の言葉を調べました。', say: 'nijū no kotoba o shirabemashita · nee-joo noh koh-toh-bah oh shee-rah-beh-mah-shee-tah', means: 'I looked up twenty words' } },
      {
        say: 'Pass four is the draft. Write the summary in English without looking at the Japanese, then compare it with the text and fix it.',
        board: {
          title: 'Draft the summary',
          lines: [
            'Write three to five sentences',
            'First: what is this text, who wrote it?',
            'Then: the main facts, with numbers exact',
            'Last: what a reader should do',
            'Mark every guess with a question mark',
          ],
        },
      },
      { say: 'Marking guesses with a question mark is good practice. It is honest, and it tells you exactly what to ask your checker in the next lesson.' },
      { speak: { text: '全体を読みます。', say: 'zentai o yomimasu · zehn-tah-ee oh yoh-mee-mahss', means: 'I read the whole thing' } },
      { speak: { text: '要約を書きます。', say: 'yōyaku o kakimasu · yoh-yah-koo oh kah-kee-mahss', means: 'I write a summary' } },
      { say: 'Start your stuck list as you go. When you stall, write what stopped you: a kanji, a clause, a word. You need three entries by the end.' },
      { say: 'Keep a rhythm: thirty minutes, then a break. If you have not finished, stop and mark where you are. Tired reading is wrong reading.' },
      {
        lab: {
          title: 'Reading Ren’s shop sign',
          at: 2,
          intro: 'Come to the bookstall. Ren has a shop sign to read: ご来店ありがとうございます。午前十時から午後七時まで営業しています。毎週水曜日は定休日です。',
          steps: [
            {
              do: 'Pass 1: skim for the numbers',
              ask: 'Which part of the sign gives the hours?',
              replies: ['午前十時から午後七時まで', '毎週水曜日', 'ご来店ありがとうございます'],
              right: 0,
              why: '午前十時 is 10 a.m. and 午後七時 is 7 p.m., joined by から and まで: from 10 a.m. until 7 p.m.',
            },
            {
              do: 'Pass 2: find the main verb',
              ask: 'In 午前十時から午後七時まで営業しています, which word is the main verb?',
              replies: ['午後七時', '営業しています', '午前十時'],
              right: 1,
              why: '営業しています sits at the end: “is open for business”. The times before it say when.',
            },
            {
              do: 'Pass 3: look up 定休日',
              ask: '定休日 came up in lesson eight. What does it mean?',
              replies: ['The regular closing day', 'The opening time', 'A holiday sale'],
              right: 0,
              why: '定休日 is the regular closing day. 毎週水曜日 means every Wednesday, so the shop closes every Wednesday.',
            },
            {
              do: 'Pass 4: draft the summary',
              ask: 'Which draft is best?',
              replies: ['They sell things.', 'Open 10 a.m. to 7 p.m.; closed Wednesdays.', 'Open every day.'],
              right: 1,
              why: 'A good draft keeps the facts exact: hours and the closing day. The others lose facts or get one wrong.',
            },
          ],
          record: 'Write a two-sentence summary of Ren’s sign and mark any guess with a question mark.',
          after: 'Four passes and a clear summary. That is the whole method, and now you do it on your own text.',
        },
      },
      { translate: { ask: 'Type the reading of 動詞 (romaji is fine)', accept: ['どうし', 'dōshi', 'doushi', 'doshi'], hint: 'dō…' } },
      { translate: { ask: 'Write “I look up a word” in Japanese (kana or romaji)', accept: ['言葉を調べます', 'ことばをしらべます', 'kotoba o shirabemasu'], hint: 'kotoba o …' } },
      {
        listen: {
          text: 'まず全体を読みます。',
          ask: 'What does she do first?',
          replies: ['Looks up every word', 'Reads the whole thing', 'Writes the summary'],
          right: 1,
          why: 'Mazu zentai o yomimasu: first I read the whole thing. 全体 is “the whole”, and the skim comes before any lookup.',
        },
      },
      {
        check: {
          ask: 'Your first draft holds a sentence you are guessing at. What do you do?',
          replies: ['Hide it so the sheet looks sure', 'Mark it with a question mark and check it later', 'Delete the sentence'],
          right: 1,
          why: 'A question mark is honest, and it gives you the exact thing to ask a checker. Hiding it or deleting it loses the lesson.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write one thing that stopped you today and what fixed it. This is the first line of your stuck list.',
          example: '待 vs 持 — I read the wrong radical. I checked the left part first.',
        },
      },
    ],
    recap: [
      'Read in four passes: skim for what you know, bracket the clauses, look up whole words in dictionary form, then draft the summary.',
      'Bracket the clause before a noun in your three longest sentences and underline each main verb.',
      'The word list holds the dictionary form, the reading and the meaning; twenty rows are enough.',
      'Mark guesses with a question mark, and keep a stuck list as you go.',
    ],
    words: [
      { term: '全体 (zentai)', means: 'the whole', say: 'zehn-tah-ee' },
      { term: '動詞 (dōshi)', means: 'verb', say: 'doh-shee' },
      { term: '名詞 (meishi)', means: 'noun', say: 'meh-ee-shee' },
      { term: '要約 (yōyaku)', means: 'a summary', say: 'yoh-yah-koo' },
      { term: '調べる (shiraberu)', means: 'to look up, to check', say: 'shee-rah-beh-roo' },
      { term: '探す (sagasu)', means: 'to look for', say: 'sah-gah-soo' },
      { term: '終わり (owari)', means: 'the end', say: 'oh-wah-ree' },
      { term: '休憩 (kyūkei)', means: 'a break, a rest', say: 'kyoo-keh-ee' },
    ],
    homework: {
      deed: 'Read your text in four passes and build your word list',
      how: '1) Set a timer for thirty minutes. 2) Pass 1: skim and underline the numbers, names and kanji you know. 3) Pass 2: bracket the clauses in your three longest sentences and underline each main verb. 4) Pass 3: look up twenty whole words at jisho.org and write each in dictionary form with its reading and meaning. 5) Pass 4: draft a three-to-five-sentence English summary, marking guesses with a question mark. Start your stuck list.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jpn301-15',
    title: 'Project: check it with a dictionary, a machine and a person',
    minutes: 13,
    goals: [
      'Check your word list and readings against the dictionary',
      'Compare your summary with a machine translation and decide who is right',
      'Ask a real person three exact questions and fix your sheet',
    ],
    steps: [
      {
        say: 'A first draft is never the end. Today you check your sheet three ways, and each check catches a different kind of mistake.',
        board: {
          title: 'JPN 301 · Your project: check and improve',
          lines: [
            'Check 1: the dictionary — forms and readings',
            'Check 2: a machine translation — compare',
            'Check 3: a person — ask three exact questions',
            'Fix, then re-read tomorrow',
            'Mark each: right · close · wrong',
          ],
        },
      },
      { say: 'Check one is the dictionary. Look again at every word on your list. Is it in dictionary form? Does the reading match? Are special readings marked?' },
      {
        say: 'These are the mistakes the dictionary catches best. They are the same ones you met in units one and two.',
        board: {
          title: 'Mistakes the dictionary catches',
          lines: [
            'A conjugated form on the list (書いた, not 書く)',
            'A wrong reading (rendaku, 日, 人)',
            'A look-alike kanji (持 for 待, 犬 for 大)',
            'The wrong meaning for this sentence',
            'Words with several meanings: pick the one that fits',
          ],
        },
      },
      { say: 'That last one matters. Many words have several meanings. Read to the example sentences and pick the meaning that fits your text, not the first.' },
      { phrase: { text: '辞書で調べました。', say: 'jisho de shirabemashita · jee-shoh deh shee-rah-beh-mah-shee-tah', means: 'I checked it in a dictionary' } },
      {
        check: {
          ask: 'A dictionary gives three meanings for a word on your list. How do you choose?',
          replies: ['Always take the first one', 'Take the one that fits the sentence, after reading its examples', 'Take the longest one'],
          right: 1,
          why: 'The first meaning is only the most common one. Read the examples and pick the one that makes your sentence make sense.',
        },
      },
      { say: 'Check two is a machine translation. Paste a sentence or two into a translator and compare the result with your summary. Do not copy it. Compare it.' },
      {
        say: 'Look for these four things when you compare. Wherever you differ, one of you is wrong, and the Japanese will tell you which.',
        board: {
          title: 'Comparing with a machine',
          lines: [
            'Same facts? Numbers, days, names',
            'A “not” missing or added?',
            'A clause attached to the wrong noun?',
            'Where you differ, go back to the Japanese',
            'Mark who was right: you, the machine, or neither',
          ],
        },
      },
      { phrase: { text: '機械翻訳と比べます。', say: 'kikai honyaku to kurabemasu · kee-kah-ee hohn-yah-koo toh koo-rah-beh-mahss', means: 'I compare it with a machine translation' } },
      { say: 'Machines are strong on common sentences and weak on missing context, names and left-out subjects. You know what the text is for. You check each other.' },
      {
        check: {
          ask: 'The machine says “open on Tuesdays”. The text shows 水曜日. What do you do?',
          replies: ['Go with the machine', 'Delete the line', 'Check the Japanese: 水曜日 is Wednesday, so the machine was wrong'],
          right: 2,
          why: '水曜日 is Wednesday. The Japanese is the source. When a machine and the text disagree, trust the text and note who was wrong.',
        },
      },
      { say: 'If it is truly unclear, write “unclear” on your sheet. That is honest. Privacy: paste only public text, never a private message or personal details.' },
      { speak: { text: '間違いを直します。', say: 'machigai o naoshimasu · mah-chee-gah-ee oh nah-oh-shee-mahss', means: 'I fix the mistakes' } },
      { say: 'Check three is a person: a teacher, a Japanese-speaking friend or a language-exchange partner. Make it easy: ask exact questions, not “is it good?”' },
      {
        say: 'Three exact questions are enough. Give them the text and your guess side by side, so that they only have to nod or correct.',
        board: {
          title: 'Three exact questions',
          lines: [
            '1 Is my reading of this sentence right?',
            '2 Is this the right meaning of this word here?',
            '3 Did I miss a “not”, a number or a deadline?',
            'Give them the text and your guess side by side',
            'Thank them, and write down what you learned',
          ],
        },
      },
      { phrase: { text: '友だちに聞きます。', say: 'tomodachi ni kikimasu · toh-moh-dah-chee nee kee-kee-mahss', means: 'I ask a friend' } },
      { say: 'No person nearby? Ask a public language-learning community about one sentence, with your own guess. People help when you have done the work first.' },
      { say: 'Take corrections without defending. Each one is data for your stuck list. What kind of mistake was it: a look-alike, a reading, a clause or a meaning?' },
      {
        check: {
          ask: 'Which is the best question to ask a Japanese-speaking friend about your sheet?',
          replies: ['Is my reading of this one sentence right? I think it says …', 'Is it good?', 'Can you do it for me?'],
          right: 0,
          why: 'An exact question with your own guess is quick to answer and shows you did the work. “Is it good?” gives you nothing to fix.',
        },
      },
      { phrase: { text: 'この文は正しいですか。', say: 'kono bun wa tadashii desu ka · koh-noh boon wah tah-dah-shee dess kah', means: 'Is this sentence correct?' } },
      { speak: { text: '意味を確かめます。', say: 'imi o tashikamemasu · ee-mee oh tah-shee-kah-meh-mahss', means: 'I make sure of the meaning' } },
      { speak: { text: 'これで合っていますか。', say: 'kore de atte imasu ka · koh-reh deh aht-teh ee-mahss kah', means: 'Is this right?' } },
      {
        lab: {
          title: 'A teacher’s corrections',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa has agreed to read your sheet, and she has a pencil.',
          steps: [
            { do: 'Show her your sentence', see: 'You show Mrs. Shirakawa your reading of 来月から営業時間が変わります: “Business hours change from next week.” She smiles and points at 来月.' },
            {
              do: 'Read her correction',
              ask: '来月 is raigetsu. What did she correct?',
              replies: ['Next week should be next month', 'Business hours should be closing days', 'Change should be stay'],
              right: 0,
              why: '来月 is next month, and 来週 is next week. Both words start with 来, so a skimming reader swaps them: an easy mix-up.',
            },
            {
              do: 'Name the kind of mistake',
              ask: 'What kind of mistake was it?',
              replies: ['A similar-looking word', 'A missing negative', 'A clause on the wrong noun'],
              right: 0,
              why: '来月 and 来週 share 来, so a reader who skims gets one for the other. It is the look-alike kind.',
            },
            {
              do: 'Write it on the stuck list',
              ask: 'Which entry will help you most next time?',
              replies: ['“I was wrong.”', '“Japanese is hard.”', '“来月 not 来週: check the second kanji.”'],
              right: 2,
              why: 'A good entry names the exact mistake and the habit that prevents it. “I was wrong” teaches nothing.',
            },
          ],
          record: 'Write one correction you would expect on your own sheet, and how you would catch it.',
          after: 'Corrections are the fastest teacher. Write each one on the stuck list, and it will not fool you twice.',
        },
      },
      { say: 'After the three checks, fix the sheet. Put corrections in a different color and keep the first draft. The difference is proof of learning.' },
      { translate: { ask: 'Type the reading of 翻訳 (romaji is fine)', accept: ['ほんやく', 'honyaku'], hint: 'hon…' } },
      { translate: { ask: 'Write “mistake” in Japanese (kanji, kana or romaji)', accept: ['間違い', 'まちがい', 'machigai'], hint: 'machi…' } },
      {
        listen: {
          text: 'この文は正しいですか。',
          ask: 'What is she asking?',
          replies: ['Where is the station?', 'Is this sentence correct?', 'What time is it?'],
          right: 1,
          why: 'Kono bun wa tadashii desu ka: is this sentence correct? 正しい is “correct” and 文 is “sentence”.',
        },
      },
      { say: 'Last, the next-day test. Tomorrow, read the text again with the sheet covered. If you can still say what it says, you have really read it.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: what does each check catch: the dictionary, a machine translation and a person?',
          look: ['dictionary', 'machine', 'person', 'reading'],
          model: 'The dictionary catches wrong forms, readings and meanings. A machine translation shows where my summary differs on facts, numbers and a missing “not”. A person catches what I cannot see, such as context.',
        },
      },
    ],
    recap: [
      'The dictionary catches wrong forms, wrong readings, look-alike kanji and the wrong meaning among several.',
      'Compare with a machine translation but never copy it; when you differ, go back to the Japanese, and write “unclear” if it truly is.',
      'Ask a real person three exact questions with your own guess beside the text.',
      'Fix the sheet, keep the first draft, and re-read the text tomorrow with the sheet covered.',
    ],
    words: [
      { term: '翻訳 (honyaku)', means: 'translation', say: 'hohn-yah-koo' },
      { term: '間違い (machigai)', means: 'a mistake', say: 'mah-chee-gah-ee' },
      { term: '正しい (tadashii)', means: 'correct', say: 'tah-dah-shee' },
      { term: '直す (naosu)', means: 'to fix, to correct', say: 'nah-oh-soo' },
      { term: '比べる (kuraberu)', means: 'to compare', say: 'koo-rah-beh-roo' },
      { term: '聞く (kiku)', means: 'to ask, to listen', say: 'kee-koo' },
      { term: '意味 (imi)', means: 'meaning', say: 'ee-mee' },
      { term: '例文 (reibun)', means: 'an example sentence', say: 'reh-ee-boon' },
      { term: '確かめる (tashikameru)', means: 'to make sure', say: 'tah-shee-kah-meh-roo' },
    ],
    homework: {
      deed: 'Check your sheet three ways and fix it',
      how: '1) Dictionary: re-check every word on your list at jisho.org; fix forms, readings and meanings in a new color. 2) Machine: paste two sentences of your public text into a translator, compare with your summary and note who was right. 3) Person: send a teacher, friend or language-exchange partner three exact questions with the text and your guess. 4) Write each correction on your stuck list, with the kind of mistake it was. 5) Re-read the text tomorrow with the sheet covered.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jpn301-16',
    title: 'Project: finish the sheet and show what you can read',
    minutes: 13,
    goals: [
      'Finish the reading sheet as one clean, honest page',
      'Say what you did in thirty seconds, and name it honestly on a résumé',
      'Choose what to read next and keep a reading log',
    ],
    steps: [
      {
        say: 'Today you finish. A finished sheet is clean, honest and short enough to show in a minute. Then we decide what to do with it.',
        board: {
          title: 'JPN 301 · Your project: finish and show',
          lines: [
            'Tidy the sheet to one clean page',
            'Say it in thirty seconds',
            'Name it honestly on a résumé',
            'Keep it in a portfolio',
            'Choose what to read next',
          ],
        },
      },
      {
        say: 'Tidy first. One page, five parts, in the same order every time. A reader should find any part in a second.',
        board: {
          title: 'The finished page',
          lines: [
            'Title: what the text is and where it came from',
            'Brackets: three long sentences, main verb marked',
            'Words: twenty rows — form · reading · meaning',
            'Summary: three to five English sentences',
            'Stuck list: what stopped you · what fixed it',
          ],
        },
      },
      { say: 'Add a note at the bottom: how long it took, the tools you used and what you would change. That shows reflection, which teachers and employers like.' },
      { phrase: { text: '日本語の文章を読みました。', say: 'nihongo no bunshō o yomimashita · nee-hohn-goh noh boon-shoh oh yoh-mee-mah-shee-tah', means: 'I read a Japanese text' } },
      { say: 'Now the thirty-second talk. You will be asked about this in an interview, in a class or by a friend. Practice a three-part answer.' },
      {
        say: 'Situation, action, result, and a look ahead. About five sentences, said aloud once, and timed.',
        board: {
          title: 'Say it in thirty seconds',
          lines: [
            'Situation: I read a real Japanese notice about …',
            'Action: I bracketed clauses, built a word list, checked it',
            'Result: I can tell what it says, and I know what I got wrong',
            'Next: I am reading … now',
            'About five sentences, said aloud once',
          ],
        },
      },
      { say: 'Say it aloud once, right now, and time it. If it runs past forty seconds, cut the middle. People remember the first and the last sentence.' },
      { speak: { text: '毎日十分読みます。', say: 'mainichi juppun yomimasu · mah-ee-nee-chee joop-poon yoh-mee-mahss', means: 'I read ten minutes every day' } },
      {
        check: {
          ask: 'You are asked about your project in an interview. What is the best way to answer?',
          replies: ['Situation, action, result, then what is next', 'A long list of every word you looked up', 'Say only that it was hard'],
          right: 0,
          why: 'A short story with a beginning, what you did, what came of it and what is next. It is easy to listen to and easy to remember.',
        },
      },
      { say: 'Next, the résumé. Be exact and honest about your level. Describe what you did, not a label you have not earned.' },
      {
        say: 'Here are two lines that are honest and two that are not. An employer can check a claim with a short test, and a false one costs you.',
        board: {
          title: 'A résumé line, honestly',
          lines: [
            'Good: Read and summarized real Japanese notices',
            'and menus using a dictionary',
            'Good: Studied written Japanese: kanji, clauses, notices',
            'Avoid: “Fluent in Japanese”',
            'Avoid: a JLPT level you have not passed',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for someone who has done this project?',
          replies: ['Fluent in Japanese (JLPT N1)', 'Native-level reader', 'Read and summarized real Japanese notices and menus with a dictionary'],
          right: 2,
          why: 'It says what you did, in terms anyone can check. A level or a label you have not earned will fall apart in the first question.',
        },
      },
      { say: 'A real test is the honest proof. The JLPT has five levels, N5 to N1, N5 the easiest. It is usually held in July and December: check its official site.' },
      { phrase: { text: '新しい言葉を覚えました。', say: 'atarashii kotoba o oboemashita · ah-tah-rah-shee koh-toh-bah oh oh-boh-eh-mah-shee-tah', means: 'I learned new words' } },
      { say: 'For a portfolio, save the sheet as a PDF with the text linked, not copied. One strong page beats ten messy ones. Never post a whole article.' },
      {
        check: {
          ask: 'You want to share your sheet online. What is the right way?',
          replies: ['Copy the whole article onto the page', 'Link to the text and show only your notes and a few quoted lines', 'Post it without saying where the text is from'],
          right: 1,
          why: 'Your notes are yours. The article belongs to its publisher, so link to it and quote only a few lines, and say where it came from.',
        },
      },
      { say: 'In an interview for a job that touches Japanese, bring the sheet. Say what you can read now and what you cannot yet, and what you are doing about it.' },
      { phrase: { text: '履歴書に書きます。', say: 'rirekisho ni kakimasu · ree-reh-kee-shoh nee kah-kee-mahss', means: 'I write it on my résumé' } },
      { phrase: { text: '毎日少しずつ読みます。', say: 'mainichi sukoshi zutsu yomimasu · mah-ee-nee-chee skoh-shee zoo-tsoo yoh-mee-mahss', means: 'I read a little every day' } },
      { say: 'What next? Read a little every day. Free graded readers are books at your level, and NHK NEWS WEB EASY is a daily news site for learners.' },
      { say: 'Keep your word list in a flashcard app such as Anki, and a reading log: date, text, minutes, new words. Ten minutes a day beats an hour on Sunday.' },
      { speak: { text: '練習が大切です。', say: 'renshū ga taisetsu desu · rehn-shoo gah tah-ee-seh-tsoo dess', means: 'Practice is important' } },
      { speak: { text: '次も頑張ります。', say: 'tsugi mo ganbarimasu · tsoo-gee moh gahn-bah-ree-mahss', means: 'I will do my best next time too' } },
      {
        lab: {
          title: 'Practice showing the sheet',
          at: 0,
          intro: 'Come to the demonstration table. I will play an interviewer, and you will show me your sheet.',
          steps: [
            {
              do: 'Pick your résumé line',
              ask: 'Which line fits someone who read real notices with a dictionary?',
              replies: ['Read real Japanese notices with a dictionary and summarized them in English', 'Fluent in Japanese', 'JLPT N3 certified'],
              right: 0,
              why: 'It says exactly what you did, and you can show the sheet to prove it.',
            },
            {
              do: 'Answer “What did you learn?”',
              ask: 'Which answer shows reflection?',
              replies: ['I learned that look-alike kanji fooled me, so I now check the radical first', 'I learned Japanese', 'Nothing much'],
              right: 0,
              why: 'It names a specific mistake and the habit that fixes it. Specifics show you really did the work.',
            },
            { do: 'Answer “What can’t you read yet?”', see: 'The professor nods: an honest limit is a strength. Say what you cannot yet read, then name the text you will read to close the gap.' },
            {
              do: 'Close the talk',
              ask: 'Which closing line is best?',
              replies: ['Next I will read a short NHK story every day for a month', 'That is all', 'I hope that is fine'],
              right: 0,
              why: 'A concrete next step shows direction. It is a strong last sentence, and last sentences are remembered.',
            },
          ],
          record: 'Write your own thirty-second talk in five sentences and say it aloud once.',
          after: 'Good. You can now show what you read, say how you did it and say what comes next.',
        },
      },
      { translate: { ask: 'Type the reading of 毎日 (romaji is fine)', accept: ['まいにち', 'mainichi'], hint: 'mai…' } },
      { translate: { ask: 'Write “I read every day” in Japanese (kana or romaji)', accept: ['毎日読みます', 'まいにちよみます', 'mainichi yomimasu'], hint: 'mainichi …' } },
      {
        listen: {
          text: '毎日十分読みます。',
          ask: 'How long does she read each day?',
          replies: ['An hour', 'Ten minutes', 'Three minutes'],
          right: 1,
          why: 'Mainichi juppun yomimasu: I read ten minutes every day. 十分 is juppun, ten minutes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the next three things you will read, and how many minutes a day you will give to it.',
          example: 'An NHK NEWS WEB EASY story a day · a graded reader · my favorite shop’s page · 10 minutes',
        },
      },
    ],
    recap: [
      'Finish as one page: the text and its source, brackets on three sentences, a twenty-word list, an English summary and the stuck list.',
      'Say it in thirty seconds: situation, action, result, next. Time it aloud once.',
      'Put it on a résumé honestly: what you did, not a level you have not earned. The JLPT is the real proof of a level.',
      'Share by linking to the text, not copying it; keep reading a little every day, with a word list in a flashcard app and a reading log.',
    ],
    words: [
      { term: '文章 (bunshō)', means: 'a piece of writing, a text', say: 'boon-shoh' },
      { term: '覚える (oboeru)', means: 'to learn, to remember', say: 'oh-boh-eh-roo' },
      { term: '毎日 (mainichi)', means: 'every day', say: 'mah-ee-nee-chee' },
      { term: '少しずつ (sukoshi zutsu)', means: 'little by little', say: 'skoh-shee zoo-tsoo' },
      { term: '次 (tsugi)', means: 'next', say: 'tsoo-gee' },
      { term: '履歴書 (rirekisho)', means: 'résumé', say: 'ree-reh-kee-shoh' },
      { term: '面接 (mensetsu)', means: 'an interview', say: 'mehn-seh-tsoo' },
      { term: '合格 (gōkaku)', means: 'passing a test', say: 'goh-kah-koo' },
      { term: '練習 (renshū)', means: 'practice', say: 'rehn-shoo' },
    ],
    homework: {
      deed: 'Finish your reading sheet, record your 30-second talk and plan next',
      how: '1) Make the sheet one clean page and save it as a PDF or photo. 2) Add the bottom note: time taken, tools, one thing to change. 3) Write a résumé line that is honest about what you did. 4) Say your thirty-second talk aloud, once, and record it on your phone. 5) Write the next three texts you will read and a reading log with today’s first entry. 6) Show the sheet to one person.',
      link: 'https://www.jlpt.jp/e/',
    },
  },
];

export const EXAM = [
  {
    ask: 'The kanji 海 (sea), 池 (pond) and 泳 (swim) all begin with 氵. What does that shared part tell you?',
    replies: ['They are about water', 'They are all read the same way', 'They are all verbs', 'They all end in okurigana'],
    right: 0,
    why: '氵 is the water radical. It hints at the area of meaning, not the reading or the part of speech.',
  },
  {
    ask: '晴, 清 and 静 all contain 青 and are all read sei. What does the shared 青 mainly give them?',
    replies: ['Their meaning: blue', 'Their okurigana', 'Their sound', 'Their stroke order'],
    right: 2,
    why: 'Many kanji pair a meaning part with a sound part. The shared 青 gives the sound sei; 日, 氵 and the rest hint at meaning.',
  },
  {
    ask: 'Which is the kun reading of 山, the one it has when it stands alone?',
    replies: ['san', 'yama', 'zan', 'sen'],
    right: 1,
    why: 'Alone, 山 is yama (kun). San is the on reading, as in 富士山, and zan appears in words like 火山.',
  },
  {
    ask: 'Which rule of thumb best predicts the reading of 学 and 生 in 学生 (gakusei)?',
    replies: ['A kanji with okurigana is read on', 'A kanji alone is always read on', 'Names are always read on', 'In a compound a kanji is usually read on'],
    right: 3,
    why: 'In a word of two or more kanji, the on reading is the usual one: gaku + sei. The rule has exceptions, such as names like 山田.',
  },
  {
    ask: 'In 食べる, what is the job of the okurigana べる?',
    replies: ['They carry the verb ending and show the reading', 'They tell you the radical', 'They show the pitch of the word', 'They are only there for children'],
    right: 0,
    why: 'The kanji holds the meaning and the okurigana carry the ending, which is why 食べます and 食べた keep 食 and change the kana.',
  },
  {
    ask: 'What does 友だちが見た映画 mean? (映画 eiga is “movie”.)',
    replies: ['My friend who saw a movie', 'My friend’s movie', 'The movie my friend saw', 'The movie that saw my friend'],
    right: 2,
    why: '見た is the plain past right before 映画, so “my friend saw” describes the movie. “My friend’s movie” would be 友だちの映画.',
  },
  {
    ask: 'In 私が昨日行った店は安いです, which part is left once you take the clause out?',
    replies: ['私が昨日行った', '店は安いです', '昨日行った店', '私は店です'],
    right: 1,
    why: 'The clause 私が昨日行った describes 店 (the shop I went to yesterday). What remains is 店は安いです: the shop is cheap.',
  },
  {
    ask: 'A restaurant door shows 準備中 at 11 a.m. What should you do?',
    replies: ['Walk in and sit down', 'Pay at the door', 'Stay away for good: it is closed', 'Come back soon: it is not open yet'],
    right: 3,
    why: '準備中 is “getting ready”. It is a sign for before opening, and a closed day would read 休業 or 定休日.',
  },
  {
    ask: 'The menu says 唐揚げ定食 800円(税抜). You eat in and the tax is 10%. What do you pay?',
    replies: ['880円', '800円', '900円', '1,000円'],
    right: 0,
    why: '税抜 means the tax is not in the number. 800 + 10% (80) = 880円. If it said 税込, the 800円 would already include the tax.',
  },
  {
    ask: 'A news story says 書いた. Which is the dictionary form you should look up?',
    replies: ['書る', '書う', '書く', '書いる'],
    right: 2,
    why: 'The plain past いた goes back to く: 書いた → 書く. Verbs like 食べた go back to 食べる, and 読んだ goes back to 読む.',
  },
  {
    ask: 'Which text is the best choice for a reading project like yours?',
    replies: ['A 20-page contract', 'A novel chapter', 'A 250-character notice from a shop you care about', 'A text in which half the words are new'],
    right: 2,
    why: 'Short, real and about something you care about. A contract and a novel chapter are too long, and a text with half its words new turns reading into lookup.',
  },
  {
    ask: '手 is te and 紙 is kami. How is 手紙, a letter, read?',
    replies: ['tekami', 'teshi', 'tegamu', 'tegami'],
    right: 3,
    why: 'Rendaku: the k of kami turns into g when the two words join. Tegami is a letter. Learn each such word whole.',
  },
  {
    ask: 'What does 「さくら」という店 mean?',
    replies: ['A shop called Sakura', 'A shop that sells cherry blossoms', 'A shop that says Sakura', 'A shop near Sakura'],
    right: 0,
    why: 'という after a name means “called”. 「さくら」という店 is a shop called Sakura.',
  },
  {
    ask: 'What does 友だちが住んでいる町 mean?',
    replies: ['A friend who lives in town', 'The town where my friend lives', 'My friend’s town house', 'The town my friend sold'],
    right: 1,
    why: '友だちが住んでいる is the clause, and 町 is the place the verb is about: the town where my friend lives. No word means “where”.',
  },
  {
    ask: 'A sign says 十八歳未満お断り (“not accepted”). Is an 18-year-old turned away?',
    replies: ['Yes, 未満 includes 18', 'Yes, all teenagers are turned away', 'Only if they have no ID', 'No, 未満 does not include 18'],
    right: 3,
    why: '未満 means under, and the number itself is not included. Eighteen is not under eighteen, so an 18-year-old is not turned away.',
  },
  {
    ask: 'A snack says 賞味期限 2027.3.15. What kind of date is it?',
    replies: ['A use-by date about safety', 'A best-before date about quality', 'The date it was made', 'The date it was shipped'],
    right: 1,
    why: '賞味期限 is best-before, about quality. The use-by date, about safety, is 消費期限. Dates run year, month, day.',
  },
  {
    ask: 'A form asks for 令和5年 in Western years. Which is it? (令和 + 2018)',
    replies: ['2023', '2013', '2005', '2015'],
    right: 0,
    why: '令和 plus 2018: 2018 + 5 = 2023. Reiwa 1 is 2019, which is why you add 2018.',
  },
  {
    ask: 'An email says 金曜日までにご確認ください. What is being asked?',
    replies: ['Check it on Friday only', 'Check it every day until Friday', 'Check it by Friday at the latest', 'Check it after Friday'],
    right: 2,
    why: 'までに is a deadline for one action: check it by Friday. Plain まで would mean something goes on until Friday.',
  },
  {
    ask: 'The notice shows 月曜日・木曜日, but a machine translation says Tuesday and Thursday. What do you report?',
    replies: ['Tuesday and Thursday, as the machine says', 'Monday and Thursday: the Japanese is the source', 'Tuesday, to be safe', 'Neither day'],
    right: 1,
    why: '月曜日 is Monday. When a machine and the text disagree, go back to the Japanese and report what it says.',
  },
  {
    ask: 'Which résumé line about your reading project is honest?',
    replies: ['Fluent in Japanese', 'JLPT N2 level reader', 'Native-level reading skills', 'Read and summarized real Japanese notices with a dictionary'],
    right: 3,
    why: 'It says what you did, in terms anyone can check. A level you have not passed or a vague label will not survive a question.',
  },
];
