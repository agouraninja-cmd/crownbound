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
];
