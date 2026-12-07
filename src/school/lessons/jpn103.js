// JPN 103 — Getting Things Done & First Kanji. Professor Ayumi Mizushima, the
// Kana Room in the Sakura Pavilion. The third Japanese class: numbers up to
// 10,000 with the irregular hundreds and thousands, yen, and "Ikura desu ka?";
// this, that and that over there (kore, sore, are, dore and kono, sono, ano,
// dono) with "… o kudasai"; ordering a meal and counting things with
// hitotsu, futatsu, mittsu, people with hitori, futari, san-nin and flat things
// with -mai; and the first 24 kanji: the numbers, the money, the days of the
// week, and 人 大 小, with the rules of stroke order. Everything else is in
// hiragana and katakana; kanji are shown, with their kana, only where the
// lesson teaches them (the last lesson), plus 本 glimpsed inside 日本.
// Past tense and the te-form wait for JPN 201 and JPN 104; 102's verbs,
// particles and adjectives are recycled throughout. A `say` line gives the
// Hepburn romanization, then a plain-letter respelling with no capitals. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn103-1',
    title: 'Numbers, yen and “Ikura desu ka?” (How much is it?)',
    minutes: 14,
    goals: [
      'Count from 1 to 99, then in hundreds, thousands and ten-thousands',
      'Say prices in yen, including the irregular 300, 600 and 800',
      'Ask “Ikura desu ka?” and understand the answer',
    ],
    steps: [
      {
        say: 'Welcome back. Today you learn to ask how much something costs and to understand the answer. That is half of shopping in any country.',
        board: {
          title: 'JPN 103 · Numbers, Yen and Prices',
          lines: [
            'いくら ですか。 Ikura desu ka? — How much is it?',
            'ごひゃく えん です。 — It is 500 yen.',
            'Today: numbers up to 10,000',
          ],
        },
      },
      { say: 'You already know one to ten from the clock. Numbers in Japanese are wonderfully regular, so ten is the key. After that you just add them up.' },
      {
        say: 'Eleven is “ten-one”, twenty is “two-ten”, twenty-one is “two-ten-one”. Think of it as arithmetic you speak.',
        board: {
          title: '11 to 99',
          lines: [
            '10 じゅう   11 じゅういち   12 じゅうに',
            '20 にじゅう   21 にじゅういち',
            '30 さんじゅう   50 ごじゅう',
            '99 きゅうじゅうきゅう',
            '0 ゼロ (or れい)',
          ],
        },
      },
      { phrase: { text: 'さんじゅうご', say: 'sanjūgo · sahn-joo-goh', means: '35 (three-ten-five)' } },
      { speak: { text: 'よんじゅうに', say: 'yonjūni · yohn-joo-nee', means: '42' } },
      {
        say: 'Now hundreds. Hyaku is 100. Two hundred is nihyaku. But look: three, six and eight change the sound. Learn those three and the hundreds are done.',
        board: {
          title: 'Hundreds',
          lines: [
            '100 ひゃく   200 にひゃく',
            '300 さんびゃく   400 よんひゃく',
            '500 ごひゃく   600 ろっぴゃく',
            '700 ななひゃく   800 はっぴゃく',
            '900 きゅうひゃく',
          ],
        },
      },
      { say: 'The troublemakers are 300, 600 and 800: sanbyaku, roppyaku, happyaku. The h turns into a b or a p for easier speech. Say them aloud ten times.' },
      { phrase: { text: 'ろっぴゃく', say: 'roppyaku · rohp-pyah-koo', means: '600' } },
      {
        check: {
          ask: 'How do you say 600?',
          replies: ['ろくひゃく', 'ろっぴゃく', 'ろっひゃく'],
          right: 1,
          why: 'Six plus hyaku becomes roppyaku, with a held beat and a p. Rokuhyaku is a common slip, and people will understand it, but it sounds wrong.',
        },
      },
      {
        say: 'Thousands work the same way. Sen is 1,000. Three and eight change again: sanzen and hassen. The others are regular.',
        board: {
          title: 'Thousands',
          lines: [
            '1,000 せん   2,000 にせん',
            '3,000 さんぜん   4,000 よんせん',
            '5,000 ごせん   6,000 ろくせん',
            '7,000 ななせん   8,000 はっせん',
            '9,000 きゅうせん',
          ],
        },
      },
      { phrase: { text: 'はっせん', say: 'hassen · hahs-sen', means: '8,000' } },
      {
        say: 'Here is a surprise. Japanese groups numbers by four digits, not three. Ten thousand is one new word: まん, man. Ten thousand is ichiman, “one man”.',
        board: {
          title: 'Ten thousand: まん',
          lines: [
            '10,000 いちまん',
            '20,000 にまん',
            '12,500 いちまん にせん ごひゃく',
            '100,000 じゅうまん (ten man)',
            'You always say the “one”: いちまん',
          ],
        },
      },
      { speak: { text: 'いちまん にせん ごひゃく', say: 'ichiman nisen gohyaku · ee-chee-mahn nee-sen goh-hyah-koo', means: '12,500' } },
      {
        check: {
          ask: 'How do you say 20,000?',
          replies: ['にせん', 'にじゅうせん', 'にまん', 'ふたまん'],
          right: 2,
          why: 'Ten thousand is man, so 20,000 is niman: “two man”. This is why big numbers in Japanese take some getting used to.',
        },
      },
      {
        say: 'The money is yen, えん. Prices are almost always written in digits with a yen sign, like ¥500. You say the number and then えん.',
        board: {
          title: 'Yen and “how much”',
          lines: [
            '¥500 → ごひゃく えん',
            '¥1,200 → せん にひゃく えん',
            '¥3,600 → さんぜん ろっぴゃく えん',
            'ラーメンは いくら ですか。',
            'ぜんぶで いくら ですか。 — How much altogether?',
          ],
        },
      },
      { phrase: { text: 'ラーメンは いくら ですか', say: 'rāmen wa ikura desu ka · rah-men wah ee-koo-rah dess kah', means: 'How much is the ramen?' } },
      { speak: { text: 'ぜんぶで いくら ですか', say: 'zenbu de ikura desu ka · zen-boo deh ee-koo-rah dess kah', means: 'How much altogether?' } },
      { say: 'A quirk for coins: four yen is よえん, yo-en, not yon-en. In a shop most prices are in hundreds, so you will not meet it often.' },
      { say: 'For 400, 700 and 900, use the plain readings: よんひゃく, ななひゃく, きゅうひゃく. In money, you do not say し, しち or く.' },
      { say: 'Two shop facts. Prices on tags and menus in Japan usually already include tax, so the number you see is what you pay. And there is no tipping.' },
      // lab: the noodle counter
      {
        lab: {
          title: 'Reading the menu at the noodle counter',
          at: 2,
          intro: 'Go to the noodle counter. Daigo has his menu board up, with prices. Read each price aloud, then ask for the total.',
          steps: [
            { do: 'Look at the board', see: 'The board lists ラーメン ¥800, ぎょうざ ¥500, ビール ¥650. Each price sits in digits next to the dish, as on most menus.' },
            {
              do: 'Read the price of the ramen',
              ask: 'Which says ¥800?',
              replies: ['はっぴゃく えん', 'ろっぴゃく えん', 'ななひゃく えん'],
              right: 0,
              why: '800 is happyaku, one of the three irregular hundreds. Roppyaku is 600 and nanahyaku is 700.',
            },
            {
              do: 'Read the price of the beer',
              ask: 'Which says ¥650?',
              replies: ['ろくひゃく ごじゅう えん', 'ろっぴゃく ごじゅう えん', 'ろっぴゃく ろくじゅう えん'],
              right: 1,
              why: '600 is roppyaku and 50 is gojū: roppyaku gojū en. Five tens, one number, no extra words.',
            },
            { do: 'Ask Daigo ぜんぶで いくら ですか', see: 'He adds in his head: “ラーメンと ぎょうざで、せん さんびゃく えん です。” Ramen and gyōza come to ¥1,300.' },
            {
              do: 'Ask the total for one ramen and one beer',
              ask: 'Daigo says “せん よんひゃく ごじゅう えん。” What is the total?',
              replies: ['¥1,450', '¥14,050', '¥450'],
              right: 0,
              why: 'Sen is 1,000, yonhyaku is 400, gojū is 50: ¥1,450. That is ¥800 plus ¥650. Without sen it would be only ¥450.',
            },
          ],
          record: 'Write three prices from your day in Japanese words, such as a coffee, a lunch and a book.',
          after: 'Numbers and prices, with a real menu. Every shop in Japan will ask you this.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): How much is it?', accept: ['いくらですか', 'ikura desu ka'], hint: 'iku… desu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): 300 yen', accept: ['さんびゃくえん', 'さんびゃく えん', 'sanbyaku en', 'sanbyakuen'], hint: 'san… en' } },
      {
        listen: {
          text: 'せん にひゃく えん です',
          ask: 'What was the price?',
          replies: ['¥120', '¥1,200', '¥12,000'],
          right: 1,
          why: 'Sen is 1,000 and nihyaku is 200, so ¥1,200. Without sen it would be ¥200, and man would make it ¥12,000.',
        },
      },
      {
        check: {
          ask: 'Which is the right way to say ¥3,000?',
          replies: ['さんせん えん', 'さんぜん えん', 'さんぜん ひゃく えん'],
          right: 1,
          why: 'Three thousand is sanzen, with a z. Sansen is a tempting slip, but 3,000 is one of the sound-change numbers.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the numbers 300, 600, 800, 3,000 and 8,000 in romaji, each spoken the correct way.',
          example: '300 sanbyaku · 600 roppyaku · 800 happyaku · 3,000 sanzen · 8,000 hassen',
        },
      },
      { say: 'Numbers are the base for everything else in this class. The more you say them aloud, the sooner they become automatic.' },
    ],
    recap: [
      'Tens are built by arithmetic: じゅうに is 12, にじゅうご is 25. Ten thousand is まん, and you say いちまん.',
      'The irregular sounds are 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3,000 さんぜん and 8,000 はっせん.',
      'Prices are number + えん. Ask “いくら ですか”, and “ぜんぶで いくら ですか” for the total.',
      'Japanese counts in groups of four digits, so 100,000 is じゅうまん, “ten man”.',
    ],
    words: [
      { term: 'いくら (ikura)', means: 'how much', say: 'ee-koo-rah' },
      { term: 'えん (en)', means: 'yen', say: 'en' },
      { term: 'ひゃく (hyaku)', means: 'hundred', say: 'hyah-koo' },
      { term: 'せん (sen)', means: 'thousand', say: 'sen' },
      { term: 'まん (man)', means: 'ten thousand', say: 'mahn' },
      { term: 'ぜんぶで (zenbu de)', means: 'altogether; in total', say: 'zen-boo deh' },
      { term: 'ゼロ／れい (zero, rei)', means: 'zero', say: 'zeh-roh, reh-ee' },
      { term: 'ごひゃく (gohyaku)', means: '500', say: 'goh-hyah-koo' },
      { term: 'さんびゃく (sanbyaku)', means: '300', say: 'sahm-byah-koo' },
      { term: 'はっぴゃく (happyaku)', means: '800', say: 'hahp-pyah-koo' },
    ],
    homework: {
      deed: 'Read ten Japanese prices aloud, and total a shopping list',
      how: 'Open the menu or product page of any Japanese restaurant or store online (try a ramen chain or a convenience store site). Read ten prices aloud in Japanese. Then pick three items and say the total in Japanese, with ぜんぶで.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn103-2',
    title: 'This and that: kore, sore, are and “… o kudasai”',
    minutes: 13,
    goals: [
      'Point things out with これ, それ and あれ, and ask with どれ',
      'Put この, その and あの in front of a noun',
      'Ask for something with “… を ください”',
    ],
    steps: [
      {
        say: 'Last time you asked how much. But how do you say which thing? In Japanese the word for “this” depends on where it is, and who is near it.',
        board: {
          title: 'JPN 103 · This and that',
          lines: [
            'これ kore — this (near me)',
            'それ sore — that (near you)',
            'あれ are — that over there (far from both)',
            'どれ dore — which?',
          ],
        },
      },
      { say: 'English has this and that. Japanese has three: near me, near you, and far from us both. It depends on who is close to the thing.' },
      {
        say: 'Say you are holding a pen. To you it is これ. To me, across the table, the same pen is それ. A pen on a shelf far from us both is あれ.',
        board: {
          title: 'Kore, sore, are',
          lines: [
            'これは ペンです — This is a pen (I hold it)',
            'それは ペンです — That is a pen (you hold it)',
            'あれは とけいです — That is a clock (far away)',
            'これは なん ですか。 — What is this?',
          ],
        },
      },
      { phrase: { text: 'これは なん ですか', say: 'kore wa nan desu ka · koh-reh wah nahn dess kah', means: 'What is this?' } },
      { speak: { text: 'それは ペンです', say: 'sore wa pen desu · soh-reh wah pen dess', means: 'That is a pen' } },
      {
        check: {
          ask: 'A shopkeeper points at the bag you are holding. What word does she use?',
          replies: ['これ', 'それ', 'あれ'],
          right: 1,
          why: 'The bag is near you, the listener, so she says それ. Kore would be a thing near her, and are something far from you both.',
        },
      },
      {
        say: 'To put these words before a noun, change them: この, その, あの, どの. The ending is の, no, and a noun has to follow it: この かばん, this bag.',
        board: {
          title: 'この その あの どの + noun',
          lines: [
            'この かばん kono kaban — this bag',
            'その かさ sono kasa — that umbrella (by you)',
            'あの ひと ano hito — that person (over there)',
            'どの かばん ですか。 — Which bag?',
          ],
        },
      },
      { say: 'Dore asks “which one?” among three or more things. “Dore ni shimasu ka?” means “Which will you take?” You answer with kore, sore or are.' },
      { say: 'Be careful: これ stands alone, and この needs a noun. “Kono wa” and “kore kaban” are both wrong. If a noun follows, use the の form.' },
      { phrase: { text: 'この かばんは いくら ですか', say: 'kono kaban wa ikura desu ka · koh-noh kah-bahn wah ee-koo-rah dess kah', means: 'How much is this bag?' } },
      {
        check: {
          ask: 'Which sentence is right for “How much is that umbrella (near you)?”',
          replies: ['それ かさは いくらですか', 'その かさは いくらですか', 'これ かさは いくらですか'],
          right: 1,
          why: 'A noun follows, so the の form is needed: sono kasa wa ikura desu ka. Sore can’t sit in front of a noun.',
        },
      },
      {
        say: 'Now the shopper’s phrase. Name the thing, add を, o, then ください, kudasai: “please give me.” Kore o kudasai: “This one, please.”',
        board: {
          title: '… を ください',
          lines: [
            'これを ください — This one, please',
            'その かさを ください — That umbrella, please',
            'みずを ください — Water, please',
            'あれを おねがいします — That one, please (also fine)',
          ],
        },
      },
      { phrase: { text: 'これを ください', say: 'kore o kudasai · koh-reh oh koo-dah-sigh', means: 'This one, please' } },
      { speak: { text: 'これを ください', say: 'kore o kudasai · koh-reh oh koo-dah-sigh', means: 'This one, please' } },
      { say: 'Kudasai is friendly and direct, and it is perfect for a shop. Add おねがいします for more politeness. And all of it starts with すみません, excuse me.' },
      { say: 'One small word does a lot: の, no, joins two nouns. わたしの かばん is “my bag”. せんせいの ペン is “the teacher’s pen”. It works like ’s in English.' },
      { phrase: { text: 'これは わたしの かばん です', say: 'kore wa watashi no kaban desu · koh-reh wah wah-tah-shee noh kah-bahn dess', means: 'This is my bag' } },
      { say: 'And here is the best survival phrase a learner has. Point at anything and ask how to say it. People love to teach you.' },
      { phrase: { text: 'にほんごで なんと いいますか', say: 'nihongo de nan to iimasu ka · nee-hohn-goh deh nahn toh ee-ee-mahss kah', means: 'How do you say this in Japanese?' } },
      { speak: { text: 'すみません', say: 'sumimasen · soo-mee-mah-sen', means: 'Excuse me (to get attention)' } },
      {
        say: 'When you choose between things, say に します, ni shimasu: “I’ll go with this.” And to say no thanks, だいじょうぶ です is a soft, polite refusal.',
        board: {
          title: 'Choosing and declining',
          lines: [
            'これに します — I’ll take this one',
            'ふくろは いりますか。 — Do you need a bag?',
            'いいえ、だいじょうぶ です。 — No, I’m fine.',
            'おべんとうを あたためますか。 — Shall I heat it?',
            'はい、おねがいします。 — Yes, please.',
          ],
        },
      },
      // lab: the demonstration table
      {
        lab: {
          title: 'Kore, sore, are on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out an umbrella, a bag and a pen. We are going to point at things, and then shop.',
          steps: [
            { do: 'Pick up the pen', see: 'You hold the pen. You look at me: “これは ペンです。” This is a pen. Kore, because you hold it.' },
            {
              do: 'I hold up a notebook. Point at it',
              ask: 'The notebook is in my hand, not yours. Which word?',
              replies: ['これ', 'それ', 'あれ'],
              right: 1,
              why: 'It is near the listener, so sore. Kore is for things near you, the speaker.',
            },
            {
              do: 'Point at the scroll on the far wall',
              ask: 'It is far from both of us. Which word?',
              replies: ['これ', 'それ', 'あれ'],
              right: 2,
              why: 'Far from both: are. This is the third of the three, for things neither of us can touch.',
            },
            {
              do: 'Play the shopkeeper’s part: I ask “どれに しますか”',
              ask: 'I am holding the umbrella and asking which one you want. How do you take it?',
              replies: ['それに します。', 'これを します。', 'あれに します。'],
              right: 0,
              why: 'Sore ni shimasu: “I’ll take that one.” Ni shimasu is how you choose, and I am holding it, so sore. Are is for things far from us both.',
            },
            { do: 'Ask for it politely', see: 'You say “この かさを ください。” and I hand it over: “どうぞ。” — here you are. You answer “ありがとう ございます。”' },
          ],
          record: 'Write three sentences using kore, sore and are about objects around you.',
          after: 'Where the thing stands decides the word. That one idea carries you through every shop, kitchen and market.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): What is this?', accept: ['これはなんですか', 'これは なんですか', 'kore wa nan desu ka'], hint: 'kore wa … desu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): This one, please', accept: ['これを ください', 'これをください', 'kore o kudasai', 'kore wo kudasai'], hint: 'kore … kudasai' } },
      {
        listen: {
          text: 'あの ひとは せんせい です',
          ask: 'Who is the teacher?',
          replies: ['The person near me', 'The person far away', 'The person near you'],
          right: 1,
          why: 'Ano hito is “that person over there”, far from both of you. Kono would be near the speaker.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three “this/that” words and an example of each. Then write what you would say to ask for a thing in a shop.',
          example: 'これ — this, in my hand · それ — that, in yours · あれ — that, far away · これを ください',
        },
      },
      { say: 'You can now point out anything in a shop and ask for it. Next lesson we turn that into a full meal order.' },
    ],
    recap: [
      'これ is near me, それ near you, あれ far from both, どれ is “which?”. They stand alone.',
      'この, その, あの and どの always come before a noun: この かばん.',
      '“Noun を ください” is how you ask for something. Add すみません to start, おねがいします to soften.',
      'これに します means “I’ll take this one”, and だいじょうぶ です is a polite no thanks.',
    ],
    words: [
      { term: 'これ (kore)', means: 'this (near me)', say: 'koh-reh' },
      { term: 'それ (sore)', means: 'that (near you)', say: 'soh-reh' },
      { term: 'あれ (are)', means: 'that over there', say: 'ah-reh' },
      { term: 'どれ (dore)', means: 'which one', say: 'doh-reh' },
      { term: 'この／その／あの (kono, sono, ano)', means: 'this / that / that over there (+ noun)', say: 'koh-noh, soh-noh, ah-noh' },
      { term: 'ください (kudasai)', means: 'please give me', say: 'koo-dah-sigh' },
      { term: 'に します (ni shimasu)', means: 'I’ll take; I’ll go with', say: 'nee shee-mahss' },
      { term: 'だいじょうぶ (daijōbu)', means: 'fine; no thanks', say: 'dye-joh-boo' },
      { term: 'かさ (kasa)', means: 'umbrella', say: 'kah-sah' },
      { term: 'かばん (kaban)', means: 'bag', say: 'kah-bahn' },
      { term: 'ペン (pen)', means: 'pen', say: 'pen' },
      { term: 'すみません (sumimasen)', means: 'excuse me', say: 'soo-mee-mah-sen' },
    ],
    homework: {
      deed: 'Name ten things around you with これ, それ or あれ',
      how: 'Walk around your home or a store. Point at ten things and say, in Japanese, これは ___ です, それは ___ です or あれは ___ です. Look up each noun, in katakana if it is borrowed. Then practice “これを ください” aloud with three of them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn103-3',
    title: 'Ordering a meal and counting: hitotsu, futatsu, mittsu',
    minutes: 14,
    goals: [
      'Count things from one to ten with hitotsu, futatsu, mittsu',
      'Order a meal: “Ramen o futatsu kudasai”',
      'Say how many people, and use the key phrases of a restaurant',
    ],
    steps: [
      {
        say: 'Time for the noodle counter. To order a meal you need one more tool: counting things. Japanese has a second set of numbers for exactly that.',
        board: {
          title: 'JPN 103 · Ordering and counting',
          lines: [
            'ひとつ 1   ふたつ 2   みっつ 3   よっつ 4',
            'いつつ 5   むっつ 6   ななつ 7   やっつ 8',
            'ここのつ 9   とお 10',
          ],
        },
      },
      { say: 'This set ends in つ, tsu, up to nine. Ten is とお, to-o. It works for almost any object: bowls, apples, rooms. Past ten, you use the plain numbers.' },
      { phrase: { text: 'ひとつ ふたつ みっつ', say: 'hitotsu futatsu mittsu · hee-toh-tsoo foo-tah-tsoo meet-tsoo', means: 'one, two, three (things)' } },
      { speak: { text: 'ひとつ ふたつ みっつ', say: 'hitotsu futatsu mittsu · hee-toh-tsoo foo-tah-tsoo meet-tsoo', means: 'one, two, three (things)' } },
      {
        say: 'Now where the number goes. It comes after the thing and its particle, right before the verb or ください. And there is no particle after it.',
        board: {
          title: 'Thing を number ください',
          lines: [
            'ラーメンを ひとつ ください — One ramen, please',
            'ラーメンを ふたつ ください — Two ramen, please',
            'ビールを みっつ ください — Three beers, please',
            'No particle after the number',
          ],
        },
      },
      { phrase: { text: 'ラーメンを ふたつ ください', say: 'rāmen o futatsu kudasai · rah-men oh foo-tah-tsoo koo-dah-sigh', means: 'Two ramen, please' } },
      {
        check: {
          ask: 'Which sentence orders three beers?',
          replies: ['ビールを みっつ ください', 'みっつを ビール ください', 'ビール みっつを ください'],
          right: 0,
          why: 'Thing, を, number, ください: bīru o mittsu kudasai. The number sits between the thing and the verb with no particle of its own.',
        },
      },
      { speak: { text: 'みずを ひとつ ください', say: 'mizu o hitotsu kudasai · mee-zoo oh hee-toh-tsoo koo-dah-sigh', means: 'One water, please' } },
      {
        say: 'People have their own counting words. One person is ひとり, two people is ふたり. After that, add にん: さんにん, よにん, ごにん.',
        board: {
          title: 'Counting people',
          lines: [
            '1 ひとり   2 ふたり',
            '3 さんにん   4 よにん',
            '5 ごにん   6 ろくにん',
            'なんめいさま ですか。 — How many people?',
            'ふたり です。 — Two of us.',
          ],
        },
      },
      { say: 'The first two are irregular, and four is よにん, yo-nin, never yon-nin. When you walk in, the host asks how many. Hold up fingers, and say it.' },
      { phrase: { text: 'ふたり です', say: 'futari desu · foo-tah-ree dess', means: 'There are two of us' } },
      {
        say: 'Now the restaurant itself. Here are the phrases you will use in a noodle shop or a family restaurant, in the order you need them.',
        board: {
          title: 'In the restaurant',
          lines: [
            'いらっしゃいませ — Welcome (you needn’t answer)',
            'メニューを おねがいします — The menu, please',
            'おすすめは なん ですか。 — What do you recommend?',
            'ここで たべます / もちかえりで — Eat here / to go',
            'おかいけいを おねがいします — The check, please',
          ],
        },
      },
      { phrase: { text: 'おすすめは なん ですか', say: 'osusume wa nan desu ka · oh-soo-soo-meh wah nahn dess kah', means: 'What do you recommend?' } },
      { say: 'In many ramen shops you buy a ticket from a machine at the door, then hand it to the cook. Look for a picture on each button.' },
      { say: 'Before you eat, say いただきます, itadakimasu. When you finish, ごちそうさまでした. You met both on your first day, and they never go out of style.' },
      { say: 'Water and a hot towel, おしぼり, oshibori, usually arrive free when you sit down. You rarely need to ask. Just say どうも, thanks.' },
      { say: 'Daigo’s favorite question is なにに しますか, “What will you have?” Answer with the dish and に します: ラーメンに します, “I’ll have the ramen.”' },
      { say: 'And if you want more, say もう ひとつ ください, “one more, please.” Mō hitotsu: it works for anything countable, from gyōza to cups of tea.' },
      { speak: { text: 'おかいけいを おねがいします', say: 'okaikei o onegaishimasu · oh-kigh-keh oh oh-neh-guy-shee-mahss', means: 'The check, please' } },
      {
        check: {
          ask: 'You are leaving the restaurant. What do you say to ask for the bill?',
          replies: ['メニューを おねがいします', 'おかいけいを おねがいします', 'おすすめは なんですか'],
          right: 1,
          why: 'Okaikei is the check. Menyū is the menu and osusume the recommendation. Many people also make an X with two index fingers to ask for it.',
        },
      },
      // lab: the noodle counter
      {
        lab: {
          title: 'Ordering a meal at the noodle counter',
          at: 2,
          intro: 'Go to the noodle counter, with a friend by your side. Daigo will greet you, and you order for both of you, in Japanese.',
          steps: [
            { do: 'Step up to the counter', see: 'Daigo calls: “いらっしゃいませ！ なんめいさま ですか。” Welcome! How many are you?' },
            {
              do: 'Answer him: it is you and one friend',
              ask: 'How do you say there are two of you?',
              replies: ['ふたり です。', 'ふたつ です。', 'にひき です。'],
              right: 0,
              why: 'Futari: two people. Futatsu counts things, not people. Daigo nods and shows you two seats.',
            },
            {
              do: 'Order two bowls of ramen',
              ask: 'Which sentence orders them?',
              replies: ['ラーメンを ふたり ください', 'ラーメンを ふたつ ください', 'ラーメンを ふたつを ください'],
              right: 1,
              why: 'Bowls are things, so futatsu: rāmen o futatsu kudasai. Futari is only for people.',
            },
            { do: 'Add something to drink', see: 'You say “ビールを ひとつ ください”. Daigo smiles: “はい、ラーメン ふたつと ビール ひとつ。” He lists it back to check.' },
            {
              do: 'Ask whether to eat in or take away',
              ask: 'He asks “ここで たべますか。” You will eat here. Answer?',
              replies: ['はい、ここで たべます。', 'いいえ、ここに たべます。', 'はい、ここを たべます。'],
              right: 0,
              why: 'Hai, koko de tabemasu: yes, I’ll eat here. で marks where an action happens, as in the last class.',
            },
            { do: 'When you finish, bow and thank him', see: 'You say “ごちそうさまでした”. Daigo bows too: “ありがとう ございました！” The best meal compliment there is.' },
          ],
          record: 'Write the full conversation you had with Daigo, in romaji or kana, line by line.',
          after: 'That is a full meal order, start to finish. In Japan, servers will smile when you do this, and they will remember it.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Two ramen, please', accept: ['ラーメンを ふたつ ください', 'ラーメンをふたつください', 'rāmen o futatsu kudasai', 'ramen o futatsu kudasai', 'ramen wo futatsu kudasai'], hint: 'ramen o … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): There are three of us', accept: ['さんにん です', 'さんにんです', 'sannin desu', 'san nin desu', 'san-nin desu'], hint: 'san… desu' } },
      {
        listen: {
          text: 'ビールを みっつ ください',
          ask: 'What was ordered?',
          replies: ['Two beers', 'Three beers', 'One beer'],
          right: 1,
          why: 'Mittsu is three: bīru o mittsu kudasai. Futatsu is two and hitotsu is one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the ten counting words, hitotsu to tō, then a full order for yourself and a friend.',
          example: 'ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお · ふたりです。 ラーメンを ふたつ ください。',
        },
      },
      { say: 'One more counter for later: まい, mai, for flat things like tickets and plates. Ichimai, nimai, sanmai. It is regular, and you will need it soon.' },
    ],
    recap: [
      'Count things with ひとつ, ふたつ, みっつ … ここのつ, とお. Past ten, use the plain numbers.',
      'Order with “thing を number ください”. The number has no particle of its own.',
      'People: ひとり, ふたり, then さんにん, よにん, ごにん. The host asks なんめいさま ですか.',
      'In the restaurant: メニューを おねがいします, おすすめは なんですか, ここで / もちかえりで, おかいけいを おねがいします.',
    ],
    words: [
      { term: 'ひとつ (hitotsu)', means: 'one (thing)', say: 'hee-toh-tsoo' },
      { term: 'ふたつ (futatsu)', means: 'two (things)', say: 'foo-tah-tsoo' },
      { term: 'みっつ (mittsu)', means: 'three (things)', say: 'meet-tsoo' },
      { term: 'ひとり (hitori)', means: 'one person', say: 'hee-toh-ree' },
      { term: 'ふたり (futari)', means: 'two people', say: 'foo-tah-ree' },
      { term: 'メニュー (menyū)', means: 'menu', say: 'meh-nyoo' },
      { term: 'おすすめ (osusume)', means: 'recommendation', say: 'oh-soo-soo-meh' },
      { term: 'おかいけい (okaikei)', means: 'the check; the bill', say: 'oh-kigh-keh' },
      { term: 'みず (mizu)', means: 'water', say: 'mee-zoo' },
      { term: 'ビール (bīru)', means: 'beer', say: 'bee-roo' },
      { term: 'もちかえり (mochikaeri)', means: 'takeout; to go', say: 'moh-chee-kah-eh-ree' },
      { term: 'ごちそうさまでした (gochisōsama deshita)', means: 'thank you for the meal', say: 'goh-chee-soh-sah-mah desh-tah' },
    ],
    homework: {
      deed: 'Practice a full restaurant order in Japanese aloud',
      how: 'Choose two dishes from a Japanese menu online. Say the full scene aloud, playing both parts: the host’s なんめいさま ですか, your answer, your order with numbers, the question about eating in, and the check. Record it on your phone and listen once.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn103-4',
    title: 'First kanji: 一 二 三, 円, 日 月 火 水 木 金 土, 人 大 小',
    minutes: 14,
    goals: [
      'Read and write the number kanji, 円 and the seven day kanji',
      'Read 人, 大 and 小, and write each stroke in the right order',
      'Read a price tag and a weekday in kanji',
    ],
    steps: [
      {
        say: 'Today you meet the third kind of Japanese writing: kanji. They came from China, and each is a whole idea. You know the sounds. Now meet the pictures.',
        board: {
          title: 'JPN 103 · First kanji',
          lines: [
            'Kanji = a meaning, not just a sound',
            'Learn the stroke order from day one',
            'Today: 24 kanji you will see on every price tag',
          ],
        },
      },
      { say: 'Most kanji have more than one reading, and you learn each one in a real word. Today, every kanji comes with the reading it has in the word.' },
      {
        say: 'Start with the numbers. One, two and three are just lines: one stroke, two, three. Four to ten are harder, but they appear everywhere.',
        board: {
          title: 'The numbers 1 to 10',
          lines: [
            '一 いち 1    二 に 2    三 さん 3',
            '四 し・よん 4    五 ご 5    六 ろく 6',
            '七 しち・なな 7    八 はち 8',
            '九 く・きゅう 9    十 じゅう 10',
            'Numbers 1–3 are 1, 2 and 3 strokes',
          ],
        },
      },
      { phrase: { text: '三', say: 'san · sahn', means: 'three (three strokes)' } },
      {
        say: 'Now the big ones and the money. 百 is 100, 千 is 1,000, and 万 is 10,000. And 円, en, is the yen. You read price tags just by knowing these four.',
        board: {
          title: 'Hundreds, thousands, yen',
          lines: [
            '百 ひゃく 100    千 せん 1,000',
            '万 まん 10,000    円 えん yen',
            '五百円 ごひゃくえん — 500 yen',
            '千二百円 せんにひゃくえん — 1,200 yen',
            '一万円 いちまんえん — 10,000 yen',
          ],
        },
      },
      { phrase: { text: '五百円', say: 'gohyakuen · goh-hyah-koo-en', means: '500 yen' } },
      { speak: { text: '五百円', say: 'gohyakuen · goh-hyah-koo-en', means: '500 yen' } },
      {
        check: {
          ask: 'A sign says 三千円. How much is it?',
          replies: ['300 yen', '3,000 yen', '30,000 yen', '13,000 yen'],
          right: 1,
          why: '三 is three and 千 is a thousand: sanzen-en, 3,000 yen. 300 would use 百 and 30,000 would use 万.',
        },
      },
      {
        say: 'Now the seven days. Each day’s kanji is a thing in nature. Every day name ends in 曜日, yōbi, a block you can simply learn to recognize.',
        board: {
          title: 'The days of the week',
          lines: [
            '日曜日 にちようび Sun    月曜日 げつようび Mon',
            '火曜日 かようび Tue    水曜日 すいようび Wed',
            '木曜日 もくようび Thu    金曜日 きんようび Fri',
            '土曜日 どようび Sat',
            '日 sun · 月 moon · 火 fire · 水 water · 木 tree · 金 gold · 土 earth',
          ],
        },
      },
      { say: 'Sun, moon, fire, water, tree, gold, earth: that is the whole week. Once you know what each picture means, the weekday name almost reads itself.' },
      { say: 'The same two kanji, 日 and 月, also mean “day” and “month”. So 日曜日 is the sun’s day, and you will meet 月 again inside every date.' },
      { phrase: { text: '日本', say: 'nihon · nee-hohn', means: 'Japan (sun-origin)' } },
      { phrase: { text: '月曜日', say: 'getsuyōbi · geh-tsoo-yoh-bee', means: 'Monday' } },
      { speak: { text: '三人', say: 'sannin · sahn-neen', means: 'three people' } },
      { speak: { text: '金曜日', say: 'kinyōbi · keen-yoh-bee', means: 'Friday' } },
      {
        check: {
          ask: 'A shop sign says 火曜日 休み. Which day is the shop closed? (休み means “closed”.)',
          replies: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'],
          right: 2,
          why: 'Fire is 火, ka: kayōbi, Tuesday. A sign like this is real: many shops close one weekday.',
        },
      },
      {
        say: 'Three more kanji for people and size. 人 is a person: two legs walking. 大 is big, a person with arms stretched out. 小 is small, a tiny thing.',
        board: {
          title: '人 大 小',
          lines: [
            '人 ひと person — 三人 さんにん, three people',
            '一人 ひとり · 二人 ふたり (irregular)',
            '大 だい big — 大きい おおきい',
            '小 しょう small — 小さい ちいさい',
            '日本 にほん Japan (日 + 本: sun-origin)',
          ],
        },
      },
      { say: 'See how 大きい and 小さい add hiragana after the kanji? Kanji carry the meaning, and the hiragana carry the grammar. You will master this in 301.' },
      {
        say: 'Last, how to write them. Order matters, and a few rules cover nearly all kanji. Learn them now, and your writing will always look right.',
        board: {
          title: 'Stroke order rules',
          lines: [
            '1 Top to bottom   2 Left to right',
            '3 Horizontal before vertical when they cross: 十 土 木',
            '4 In 小, the middle stroke first, then the sides',
            '5 In 人 and 大, the left stroke before the right',
            '6 Boxes like 日: left, top and right, middle, close the bottom',
          ],
        },
      },
      { say: 'Counts to remember: 一 is 1 stroke, 二 is 2, 三 is 3, 日 月 火 水 木 are 4 each, 土 is 3, 人 is 2, 大 and 小 are 3, 金 is 8.' },
      // lab: the calligraphy desk
      {
        lab: {
          title: 'Writing kanji at the calligraphy desk',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka is lettering tomorrow’s price board for Daigo, and she will show you each stroke.',
          steps: [
            { do: 'Watch her write 三', see: 'Three horizontal lines, top first, with the bottom one the longest. “きれい ですね。” She hands you the brush.' },
            {
              do: 'Write 木, tree',
              ask: 'She asks which stroke comes first in 木.',
              replies: ['The horizontal line across', 'The long vertical line', 'The left slanting stroke'],
              right: 0,
              why: 'A horizontal before a vertical when they cross: first the line across, then the vertical, then the two slanting strokes.',
            },
            {
              do: 'Count the strokes of 日',
              ask: 'How many strokes does 日, the sun, have?',
              replies: ['3', '4', '5'],
              right: 1,
              why: 'Four: the left side, the top and right, the middle bar, and the bottom that closes it.',
            },
            {
              do: 'Haruka holds up her board: 八百円',
              ask: 'What does the price on her board say?',
              replies: ['80 yen', '800 yen', '8,000 yen'],
              right: 1,
              why: '八 is eight and 百 is hundred: happyaku-en, 800 yen. Eight thousand would use 千.',
            },
            { do: 'Write 小 and 大 side by side', see: 'You put the middle stroke of 小 first, then two small sides. For 大 the horizontal bar comes first, then the left stroke, then the right. Haruka says: “じょうずです！”' },
          ],
          record: 'Write the number, day and person kanji you can, with their readings and stroke counts.',
          after: 'Kanji that you write by hand stay in memory far longer than kanji you only see. Five minutes with a pen each day is enough.',
        },
      },
      { translate: { ask: 'Write the reading of 水曜日 in romaji', accept: ['すいようび', 'suiyōbi', 'suiyobi', 'suiyoubi', 'suiyoobi'], hint: 'sui… (water)' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): 500 yen', accept: ['五百円', 'ごひゃくえん', 'gohyaku en', 'gohyakuen'], hint: 'go… en' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Sunday', accept: ['日曜日', 'にちようび', 'nichiyōbi', 'nichiyobi', 'nichiyoubi', 'nichiyoobi'], hint: 'nichi… (sun)' } },
      {
        listen: {
          text: 'どようび',
          ask: 'Which day did you hear?',
          replies: ['Thursday', 'Friday', 'Saturday', 'Sunday'],
          right: 2,
          why: 'Do is earth, 土: doyōbi, Saturday. Kin is gold (Friday) and moku is tree (Thursday).',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the seven weekday kanji with their pictures in words, in your own way of remembering them.',
          example: '日 sun, Sunday · 月 moon, Monday · 火 fire, Tuesday · 水 water, Wednesday · 木 tree, Thursday · 金 gold, Friday · 土 earth, Saturday',
        },
      },
      { say: 'In this class you went from numbers and prices to shopping and ordering, and now you read kanji. In the next class we go out and find the way.' },
    ],
    recap: [
      'Kanji are meaning-pictures. Learn the reading the word uses, and learn the stroke order from the start.',
      'Numbers: 一 二 三 … 十, then 百 (100), 千 (1,000), 万 (10,000), and 円 (yen): 五百円 is 500 yen.',
      'The days: 日 月 火 水 木 金 土 plus 曜日: sun, moon, fire, water, tree, gold, earth.',
      '人 is a person, 大 is big and 小 is small. Top to bottom, left to right, horizontals first when lines cross.',
    ],
    words: [
      { term: '一 二 三 (ichi, ni, san)', means: 'one, two, three', say: 'ee-chee, nee, sahn' },
      { term: '円 (en)', means: 'yen', say: 'en' },
      { term: '百 (hyaku)', means: 'hundred', say: 'hyah-koo' },
      { term: '千 (sen)', means: 'thousand', say: 'sen' },
      { term: '万 (man)', means: 'ten thousand', say: 'mahn' },
      { term: '日 (nichi, hi)', means: 'sun; day', say: 'nee-chee, hee' },
      { term: '月 (getsu, tsuki)', means: 'moon; month', say: 'geh-tsoo, tsoo-kee' },
      { term: '火 (ka, hi)', means: 'fire', say: 'kah, hee' },
      { term: '水 (sui, mizu)', means: 'water', say: 'soo-ee, mee-zoo' },
      { term: '木 (moku, ki)', means: 'tree; wood', say: 'moh-koo, kee' },
      { term: '金 (kin, kane)', means: 'gold; money', say: 'keen, kah-neh' },
      { term: '土 (do, tsuchi)', means: 'earth; soil', say: 'doh, tsoo-chee' },
      { term: '人 (hito, nin)', means: 'person', say: 'hee-toh, neen' },
      { term: '大 (dai, ōkii)', means: 'big', say: 'dye, oh-kee' },
    ],
    homework: {
      deed: 'Write ten kanji by hand, in the right stroke order',
      how: 'On paper, write each of the 24 kanji from today in the right stroke order, saying its reading as you write. Choose ten and write each five times. Then read a real Japanese price or weekday in an online menu, a store flyer or a train timetable, and say it aloud.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jpn103-5',
    title: 'Prices fast: adding yen and checking your change',
    minutes: 14,
    goals: [
      'Read any price up to 99,999 yen aloud without stopping to work it out',
      'Add up a small order and check the total before you pay',
      'Handle paying, change and receipts with the phrases a clerk uses',
    ],
    steps: [
      {
        say: 'You know the numbers. Today we make them fast, because real prices come at you quickly, and a clerk will not wait while you count on your fingers.',
        board: {
          title: 'JPN 103 · Prices fast',
          lines: [
            'Read it · Add it · Check it',
            'Then pay, and check the change',
            'おつり otsuri — change (money back)',
          ],
        },
      },
      { say: 'First, reading. You will not translate digit by digit. You will find the groups and say each one. Here are the steps I use.' },
      {
        say: 'Look for the man group first, then thousands, then hundreds, then the last two digits. Let us run one through: 23,450 yen.',
        board: {
          title: 'Reading ¥23,450',
          lines: [
            '1 Man group: 2 → にまん',
            '2 Thousands: 3 → さんぜん',
            '3 Hundreds: 4 → よんひゃく',
            '4 Tens: 50 → ごじゅう',
            'にまん さんぜん よんひゃく ごじゅう えん',
          ],
        },
      },
      { phrase: { text: 'にまん さんぜん よんひゃく ごじゅう えん', say: 'niman sanzen yonhyaku gojū en · nee-mahn sahn-zen yohn-hyah-koo goh-joo en', means: '¥23,450' } },
      { say: 'Here is the mistake almost everyone makes. The comma in 23,450 follows the 23, so you want to say “twenty-three.” But the man group is only the 2.' },
      { say: 'Japanese counts in fours, so do not trust the comma. Find the man group yourself: it is every digit before the last four. Here, just the 2.' },
      { say: 'A quick test: count four digits in from the right. Everything left of those four is the man number. In 123,450 that is 12, so じゅうにまん.' },
      { speak: { text: 'さんまん ごせん えん', say: 'sanman gosen en · sahn-mahn goh-sen en', means: '¥35,000' } },
      {
        check: {
          ask: 'A tag reads ¥42,000. How do you say it?',
          replies: ['よんまん にせん えん', 'よんじゅうにせん えん', 'よんせん にまん えん'],
          right: 0,
          why: 'The man group is 4: yonman. Then 2,000 is nisen. Together yonman nisen en. Forty-two thousand is built on man, not on a “forty-two” word.',
        },
      },
      {
        say: 'Now adding. The clerk uses a register, so you check in your head. Round every price to the nearest hundred, add those, and see if you are close.',
        board: {
          title: 'Add it, then check it',
          lines: [
            'ラーメン ¥800 + ぎょうざ ¥480',
            '= ¥1,280',
            'Check: 800 + 500 = 1,300 → close, so OK',
            'Say it back: せん にひゃく はちじゅう えん',
          ],
        },
      },
      { phrase: { text: 'ぜんぶで せん にひゃく はちじゅう えん ですね', say: 'zenbu de sen nihyaku hachijū en desu ne · zen-boo deh sen nee-hyah-koo hah-chee-joo en dess neh', means: 'That is ¥1,280 altogether, right?' } },
      { say: 'Notice the ね, ne, at the end. It means “right?” Saying the total back with ね is a polite way to confirm that you and the clerk agree on the number.' },
      { solve: {
          title: 'Add up a lunch',
          prompt: 'You order ラーメン ¥800, ぎょうざ ¥480 and ビール ¥650. What is the total, in yen?',
          answer: 1930,
          tolerance: 0.5,
          unit: 'yen',
          accept: ['¥1,930', '1930 yen'],
          hints: ['Add the three prices: 800 + 480 + 650.', '800 + 480 is 1,280. Then add 650.'],
          solution: '800 + 480 = 1,280. 1,280 + 650 = 1,930. In Japanese: せん きゅうひゃく さんじゅう えん. Rounded check: 800 + 500 + 650 = 1,950, which is close.',
          after: 'Good. Rounded, you got 1,950, so 1,930 looks right. That is the check habit.',
        } },
      {
        say: 'Now paying. The clerk says the amount you hand over aloud, and gives you change, おつり. Here are the clerk’s lines and yours.',
        board: {
          title: 'Paying and change',
          lines: [
            'これで おねがいします — With this, please',
            'せんえん おあずかり します — Received ¥1,000',
            'おつりは ごひゃくえん です — Your change is ¥500',
            'レシートは いりません — No receipt, thanks',
          ],
        },
      },
      { phrase: { text: 'せんえん おあずかり します', say: 'sen en oazukari shimasu · sen en oh-ah-zoo-kah-ree shee-mahss', means: 'Received ¥1,000 (what a clerk says)' } },
      { phrase: { text: 'おつりは ごひゃくえん です', say: 'otsuri wa gohyaku en desu · oh-tsoo-ree wah goh-hyah-koo en dess', means: 'Your change is ¥500' } },
      { speak: { text: 'これで おねがいします', say: 'kore de onegai shimasu · koh-reh deh oh-neh-guy shee-mahss', means: 'With this, please (when you pay)' } },
      { speak: { text: 'レシートは いりません', say: 'reshīto wa irimasen · reh-shee-toh wah ee-ree-mah-sen', means: 'I do not need a receipt' } },
      { say: 'Many shops have a little tray by the register. You put your money on the tray, not in the clerk’s hand, and take your change from the tray.' },
      { say: 'If you do not catch a number, do not guess. Say “もういちど おねがいします,” once more, please. Clerks hear it all day, and nobody minds.' },
      { translate: { ask: 'Write in Japanese (romaji is fine): Once more, please', accept: ['もういちど おねがいします', 'もう いちど おねがいします', 'mō ichido onegaishimasu', 'mou ichido onegaishimasu', 'mo ichido onegaishimasu'], hint: 'mō ichido …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): ¥1,280', accept: ['せん にひゃく はちじゅう えん', 'せんにひゃくはちじゅうえん', 'sen nihyaku hachijū en', 'sen nihyaku hachiju en'], hint: 'sen … hachijū en' } },
      {
        lab: {
          title: 'Checking a receipt at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo has handed you a bill. We will read it, add it up, and pay.',
          steps: [
            { do: 'Read the bill', see: 'Daigo’s slip shows: ラーメン ¥800, ぎょうざ ¥480, ぜんぶで ¥1,280. He holds out his hand.' },
            {
              do: 'Pay with a 1,000-yen note',
              ask: 'You hand him one 1,000-yen note. What do you owe?',
              replies: ['Nothing, it is enough', '¥280 more', '¥1,280 more'],
              right: 1,
              why: 'The bill is ¥1,280 and you gave ¥1,000. So you still owe ¥280. Always compare the note with the total.',
            },
            { do: 'Add a 500-yen coin and give it', see: 'Daigo says “せんごひゃくえん おあずかり します。” He counts ¥1,500 aloud and gives you back ¥220.' },
            {
              do: 'Check the change',
              ask: 'You paid ¥1,500 for a ¥1,280 bill. What should your change be?',
              replies: ['¥120', '¥220', '¥280'],
              right: 1,
              why: '1,500 minus 1,280 is 220. If a clerk ever gives you a different number, you can ask “もういちど おねがいします.”',
            },
          ],
          record: 'Write your own mistake: which number did you find hardest to say fast, and why?',
          after: 'Read, add, check, pay. That cycle is what a real shop counter feels like.',
        },
      },
      {
        listen: {
          text: 'にまん ごせん えん です',
          ask: 'What was the price?',
          replies: ['¥20,500', '¥25,000', '¥2,500'],
          right: 1,
          why: 'Niman is 20,000 and gosen is 5,000: ¥25,000. Dropping the man group would leave ¥5,000, a very different price.',
        },
      },
      {
        check: {
          ask: 'You pay ¥2,000 for a ¥1,350 order. What change do you expect?',
          replies: ['¥550', '¥650', '¥750'],
          right: 1,
          why: '2,000 minus 1,350 is 650. A quick way: count up from 1,350 to 1,400 (50), then to 2,000 (600). Total 650.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why can you not trust the comma when you read ¥23,450 in Japanese? How do you read it instead?',
          look: ['four', 'man', 'comma', 'three', 'group'],
          model: 'English commas mark groups of three digits, but Japanese numbers group by four, with man (10,000). So I find the man group first (2 in 23,450), then say the rest: niman sanzen yonhyaku gojū.',
        },
      },
      { say: 'Good work. Read it, add it, check it, say it back. Next time we practice the little words that point at things.' },
    ],
    recap: [
      'Read a price by groups: man, then thousands, hundreds, tens. Do not trust the comma; Japanese groups by fours.',
      'Add a small order, then check it by rounding to the nearest hundred. Say the total back with ね.',
      'Paying: これで おねがいします. Clerk: ○○えん おあずかり します, おつりは ○○えん です. Say もういちど おねがいします if you miss a number.',
    ],
    words: [
      { term: 'おつり (otsuri)', means: 'change (money back)', say: 'oh-tsoo-ree' },
      { term: 'おあずかり します (oazukari shimasu)', means: 'I have received (money)', say: 'oh-ah-zoo-kah-ree shee-mahss' },
      { term: 'レシート (reshīto)', means: 'receipt', say: 'reh-shee-toh' },
      { term: 'いりません (irimasen)', means: 'I do not need it', say: 'ee-ree-mah-sen' },
      { term: 'もういちど (mō ichido)', means: 'once more', say: 'moh ee-chee-doh' },
      { term: 'ぜんぶで (zenbu de)', means: 'altogether', say: 'zen-boo deh' },
      { term: 'ですね (desu ne)', means: 'is that right?', say: 'dess neh' },
      { term: 'これで (kore de)', means: 'with this', say: 'koh-reh deh' },
    ],
    homework: {
      deed: 'Read ten real yen prices aloud and add up one pretend order',
      how: '1. Open any store flyer or online menu from a Japanese shop (a convenience store or ramen chain site works). 2. Find ten prices and write each one in Japanese words on paper. 3. Pick three items and add them; write the total and the rounded check. 4. Say the total back with ですね, aloud. Keep the page.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jpn103-6',
    title: 'Pointing and choosing: kore, sono, dore on the spot',
    minutes: 13,
    goals: [
      'Choose これ, それ or あれ by where the thing is and who is near it',
      'Use この, その, あの and どの correctly before a noun',
      'Choose, decline or ask politely with に します, ちょっと and どれ',
    ],
    steps: [
      {
        say: 'In the first unit you learned the words. Today you use them at speed, in a shop, where the thing and the person keep moving.',
        board: {
          title: 'JPN 103 · Pointing and choosing',
          lines: [
            'これ · それ · あれ · どれ (stand alone)',
            'この · その · あの · どの + noun',
            'これに します — I’ll take this',
          ],
        },
      },
      { say: 'The rule is about distance and the listener. Ask yourself two questions. Is it near me? Is it near you? That gives you the word.' },
      { say: 'Picture a shop counter between you and the clerk. What lies on your side is これ. What lies on her side is それ. What sits on the far shelf is あれ.' },
      {
        say: 'Here is a simple map. Near the speaker is これ. Near the listener is それ. Far from both is あれ. When you ask, どれ means which one, among three or more.',
        board: {
          title: 'Where is it?',
          lines: [
            'Near me → これ / この',
            'Near you → それ / その',
            'Far from us both → あれ / あの',
            'Which one? → どれ / どの',
          ],
        },
      },
      { phrase: { text: 'どれが いいですか', say: 'dore ga ii desu ka · doh-reh gah ee dess kah', means: 'Which one is good? (Which would you like?)' } },
      { say: 'The common mistake is to say それ for what you hold. A thing in your own hand is これ. A shopkeeper holding her own bag says これ, and you say それ for it.' },
      { say: 'Across a table it works the same way for both of you. Each person calls the thing near them これ, and the thing near the other person それ.' },
      {
        say: 'Another common mistake: これ かばん. It is wrong, because これ cannot sit in front of a noun. Say この かばん. Same for それ and あれ.',
        board: {
          title: 'Alone, or before a noun',
          lines: [
            'これ は ペン です — kore stands alone',
            'この ペン は いくら ですか — kono needs a noun',
            'これ ペン ✗   この ペン ✓',
            'それ かばん ✗   その かばん ✓',
          ],
        },
      },
      { phrase: { text: 'あの かばんは いくら ですか', say: 'ano kaban wa ikura desu ka · ah-noh kah-bahn wah ee-koo-rah dess kah', means: 'How much is that bag over there?' } },
      { speak: { text: 'この かばんを ください', say: 'kono kaban o kudasai · koh-noh kah-bahn oh koo-dah-sigh', means: 'This bag, please' } },
      {
        check: {
          ask: 'You are looking at a shirt on a hanger across the shop. It is far from you and the clerk. How do you point it out?',
          replies: ['この シャツ', 'その シャツ', 'あの シャツ'],
          right: 2,
          why: 'It is far from you both, so あの. Kono is for something near you, sono for something near the listener.',
        },
      },
      {
        say: 'Now choosing. When you decide, say これに します. If you are not sure, “ちょっと” helps a lot. ちょっと means “a little,” but in a shop it softens a no.',
        board: {
          title: 'Choose, soften, decline',
          lines: [
            'これに します — I’ll go with this',
            'ちょっと たかい です — It’s a bit expensive',
            'ちょっと… — Hmm, a bit…',
            'また きます — I’ll come again',
          ],
        },
      },
      { phrase: { text: 'ちょっと たかい です', say: 'chotto takai desu · choht-toh tah-kigh dess', means: 'It is a little expensive' } },
      { phrase: { text: 'これに します', say: 'kore ni shimasu · koh-reh nee shee-mahss', means: 'I’ll take this one' } },
      { say: 'Japanese often refuses softly. If a clerk answers ちょっと… to your request, the answer is probably no, even though she did not say “no.” Listen for that.' },
      { say: 'You can decline softly too. A shop clerk offers a bag, and you say だいじょうぶ です, I’m fine, or ちょっと… and a small bow. Nobody is offended.' },
      { speak: { text: 'ちょっと たかい です', say: 'chotto takai desu · choht-toh tah-kigh dess', means: 'It is a little expensive' } },
      { speak: { text: 'あれは なん ですか', say: 'are wa nan desu ka · ah-reh wah nahn dess kah', means: 'What is that over there?' } },
      {
        lab: {
          title: 'A small shop on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a bag, an umbrella and a notebook. I will move them. You choose the word each time.',
          steps: [
            {
              do: 'I hold the bag up to you',
              ask: 'The bag is in my hand. I am asking about it. Which word do you use?',
              replies: ['これ', 'それ', 'あれ'],
              right: 1,
              why: 'It is in my hand, so it is near me, the person you are asking, and not near you. You call it それ. A thing in your own hand would be これ.',
            },
            { do: 'Pick up the umbrella yourself', see: 'The umbrella is in your hand now. To you it is これ. To me across the table it is それ.' },
            {
              do: 'Point at the scroll on the far wall',
              ask: 'Which sentence asks its price?',
              replies: ['あれは いくら ですか', 'これ かばんは いくら ですか', 'それは なん ですか'],
              right: 0,
              why: 'It is far from both of us, so あれ. The second sentence has これ before a noun, and the third asks “what,” not “how much.”',
            },
            {
              do: 'I show you three notebooks',
              ask: 'Which sentence picks one of the three?',
              replies: ['どれを ください', 'これに します', 'あれを いくら'],
              right: 1,
              why: 'You have chosen, so これに します. どれ is a question, and the third sentence is not a sentence.',
            },
          ],
          record: 'Write one real thing near you now, one near a friend, and one far away, each with the right word.',
          after: 'Near me, near you, far from both. Ask the two questions, and you will get it right.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): It is a little expensive', accept: ['ちょっと たかい です', 'ちょっとたかいです', 'chotto takai desu'], hint: 'chotto … desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I’ll take this one', accept: ['これに します', 'これにします', 'kore ni shimasu'], hint: 'kore ni …' } },
      {
        listen: {
          text: 'どれに しますか',
          ask: 'What did she ask?',
          replies: ['How much is it?', 'Which one will you take?', 'What is this?'],
          right: 1,
          why: 'Dore ni shimasu ka asks which one you will take. Ikura would be the price, and nan would be “what.”',
        },
      },
      {
        check: {
          ask: 'The clerk says “ちょっと…” when you ask for a discount. What does she most likely mean?',
          replies: ['Yes, a small one', 'Wait a moment', 'No, probably not'],
          right: 2,
          why: 'A trailing ちょっと… is a soft way to say no. Learning to hear it will save you from misreading a polite refusal.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your two questions for choosing between これ, それ and あれ, and one example for each in a shop.',
          example: 'Near me? これ. Near you? それ. Far from both? あれ. これは いくら ですか。 / それを ください。 / あれは なん ですか。',
        },
      },
      { say: 'Good. You can now point, choose and say no politely. In the next lesson you combine this with counting, to order for a group.' },
      { say: 'One more habit: when you are unsure which word to use, point with a finger and say あれ or これ anyway. A gesture and a smile carry you far.' },
    ],
    recap: [
      'Ask two questions: near me? near you? これ is near me, それ near you, あれ far from both, どれ is which.',
      'Before a noun use この, その, あの, どの. これ かばん is wrong; この かばん is right.',
      'Choose with これに します. A soft ちょっと… is often a polite no. Use ちょっと たかい です to say it costs a bit too much.',
    ],
    words: [
      { term: 'どれ (dore)', means: 'which one (of three or more)', say: 'doh-reh' },
      { term: 'どの (dono)', means: 'which … (before a noun)', say: 'doh-noh' },
      { term: 'いい (ii)', means: 'good; fine', say: 'ee' },
      { term: 'たかい (takai)', means: 'expensive; tall', say: 'tah-kigh' },
      { term: 'やすい (yasui)', means: 'cheap', say: 'yah-soo-ee' },
      { term: 'ちょっと (chotto)', means: 'a little; a bit', say: 'choht-toh' },
      { term: 'に します (ni shimasu)', means: 'I will choose', say: 'nee shee-mahss' },
      { term: 'また (mata)', means: 'again', say: 'mah-tah' },
    ],
    homework: {
      deed: 'Name ten things around you with これ, それ or あれ and say them aloud',
      how: '1. Stand in one room. Pick ten objects: some in your hand, some near a family member or friend (or an imagined listener), some across the room. 2. Write ten short sentences like これは ペン です, それは かさ です, あれは とけい です. 3. Say each aloud while pointing. 4. Keep the page and mark any you were unsure about.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jpn103-7',
    title: 'Orders for a group: things, people and flat things',
    minutes: 14,
    goals: [
      'Order two or more dishes in one sentence using と',
      'Pick hitotsu, nin or mai for the thing you are counting',
      'Read an order back and fix it if the kitchen got it wrong',
    ],
    steps: [
      {
        say: 'Last unit you ordered one thing. Real tables order several, and the counters have to be right. Today we practice a whole order.',
        board: {
          title: 'JPN 103 · Orders for a group',
          lines: [
            'ラーメンを ふたつと ぎょうざを ひとつ',
            'と = and (joining things)',
            'Count: things · people · flat things',
          ],
        },
      },
      { say: 'One rule to hold onto: each number sits right after the thing it counts. Keep that, and a long order stays clear.' },
      { say: 'To join two things in an order, put と, to, between them. In English you would say “and.” The number goes after each thing, just like before.' },
      {
        say: 'The pattern repeats. Thing, を, number, と, thing, を, number, ください. The last ください ends the whole order, so you only say it once.',
        board: {
          title: 'Order two things',
          lines: [
            'ラーメンを ふたつと',
            'ぎょうざを ひとつ ください',
            'ラーメンを ふたつ、ぎょうざを ひとつ',
            'ください (once, at the end)',
          ],
        },
      },
      { phrase: { text: 'ラーメンを ふたつと ぎょうざを ひとつ ください', say: 'rāmen o futatsu to gyōza o hitotsu kudasai', means: 'Two ramen and one gyōza, please' } },
      { say: 'Now choose the right counter. A bowl or a dish is a thing, so use hitotsu, futatsu, mittsu. People are counted with にん. Flat things use まい.' },
      {
        say: 'You may hear the whole row: hitotsu, futatsu, mittsu, yottsu, itsutsu, muttsu, nanatsu, yattsu, kokonotsu, tō. Ten is tō, with no tsu.',
        board: {
          title: 'Counting things to ten',
          lines: [
            'ひとつ ふたつ みっつ よっつ いつつ',
            'むっつ ななつ やっつ ここのつ とお',
            'People: ひとり ふたり さんにん よにん',
            'Flat: いちまい にまい さんまい',
          ],
        },
      },
      { phrase: { text: 'よっつ いつつ むっつ', say: 'yottsu itsutsu muttsu · yoht-tsoo ee-tsoo-tsoo moot-tsoo', means: 'four, five, six (things)' } },
      { phrase: { text: 'いちまい ください', say: 'ichimai kudasai · ee-chee-my koo-dah-sigh', means: 'One (flat thing), please' } },
      { phrase: { text: 'よにん です', say: 'yonin desu · yoh-neen dess', means: 'There are four of us' } },
      { say: 'A common mistake: using people words for food, or thing words for people. Futari means two people. Futatsu means two things.' },
      { say: 'A tip: if you get stuck on a counter, use hitotsu, futatsu and so on. Everyone will understand you, and it gets you through most shops.' },
      { speak: { text: 'ビールを ふたつと ぎょうざを みっつ', say: 'bīru o futatsu to gyōza o mittsu · bee-roo oh foo-tah-tsoo toh gyoh-zah oh meet-tsoo', means: 'Two beers and three gyōza' } },
      { speak: { text: 'よにん です', say: 'yonin desu · yoh-neen dess', means: 'There are four of us' } },
      {
        say: 'Here are the three counters side by side, so you can see which to reach for. Ask yourself: is it a thing, a person or something flat?',
        board: {
          title: 'Which counter?',
          lines: [
            'Food dishes, cups, bags → ひとつ ふたつ みっつ',
            'People → ひとり ふたり さんにん',
            'Tickets, plates, paper → いちまい にまい さんまい',
            'Over ten things → plain numbers: じゅういち こ …',
          ],
        },
      },
      { say: 'The server reads your order back and ends with ね. If it is right, say はい. If it is wrong, say “ちがいます,” chigaimasu, it is different, and say it again.' },
      { speak: { text: 'ちがいます', say: 'chigaimasu · chee-guy-mah-soo', means: 'That is not right (it is different)' } },
      {
        check: {
          ask: 'You ordered two ramen. The server says “ラーメンを みっつ ですね。” What do you do?',
          replies: ['Say はい', 'Say ちがいます, then ふたつ', 'Say ください'],
          right: 1,
          why: 'Three is wrong. Say ちがいます, then repeat the number: ラーメンを ふたつ です. Fixing it now costs one sentence; fixing it later costs a bowl of noodles.',
        },
      },
      {
        check: {
          ask: 'You want three paper napkins, which are flat. Which phrase asks for them?',
          replies: ['ナプキンを みっつ ください', 'ナプキンを さんにん ください', 'ナプキンを さんまい ください'],
          right: 2,
          why: 'Flat things take まい: sanmai. Mittsu would pass for most things, but a flat one has its own counter. Sannin is only for people.',
        },
      },
      { solve: {
          title: 'Price a table’s order',
          prompt: 'A table orders ラーメン ×2 at ¥800 each and ぎょうざ ×1 at ¥500. What is the total, in yen?',
          answer: 2100,
          tolerance: 0.5,
          unit: 'yen',
          accept: ['¥2,100', '2100 yen'],
          hints: ['Multiply first: 2 × 800.', '2 × 800 = 1,600. Then add 500.'],
          solution: '2 × 800 = 1,600. Add the gyōza: 1,600 + 500 = 2,100. In Japanese: にせん ひゃく えん.',
          after: 'Yes, ¥2,100. A good habit: multiply the counts first, then add.',
        } },
      {
        lab: {
          title: 'A group order at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Two friends are with you. Daigo is ready. Order for the table and check what he reads back.',
          steps: [
            {
              do: 'Tell Daigo how many you are',
              ask: 'There are three of you. Which sentence do you say?',
              replies: ['みっつ です', 'さんにん です', 'さんまい です'],
              right: 1,
              why: 'People take にん: sannin. Mittsu is for things and sanmai is for flat things like tickets.',
            },
            { do: 'Order ramen ×2 and gyōza ×1', see: 'You say the order. Daigo reads it back: “ラーメンを ふたつと ぎょうざを ひとつ ですね。” He starts the pot.' },
            {
              do: 'Daigo checks the order again',
              ask: 'He says “ぎょうざを ふたつ ですね。” You wanted one. What do you say?',
              replies: ['はい、おねがいします', 'ちがいます、ひとつ です', 'ふたり です'],
              right: 1,
              why: 'Gyōza is two in his version but one in yours, so you correct it: ちがいます, ひとつ です.',
            },
            {
              do: 'He puts down three paper place mats',
              ask: 'Which counter fits place mats, which are flat?',
              replies: ['さんにん', 'さんまい', 'みっつ'],
              right: 1,
              why: 'Flat things like tickets, plates and mats use まい: sanmai. It is regular, so ichimai, nimai, sanmai.',
            },
          ],
          record: 'Write an order for your own family or friends, with the counters, in Japanese.',
          after: 'You ordered for a group, fixed a mistake and used all three counters. That is real restaurant skill.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Two ramen and one gyōza, please', accept: ['ラーメンを ふたつと ぎょうざを ひとつ ください', 'ラーメンをふたつとぎょうざをひとつください', 'rāmen o futatsu to gyōza o hitotsu kudasai', 'ramen o futatsu to gyoza o hitotsu kudasai', 'ramen wo futatsu to gyoza wo hitotsu kudasai'], hint: 'ramen o … to gyōza o … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): There are four of us', accept: ['よにん です', 'よにんです', 'yonin desu', 'yo nin desu', 'yo-nin desu'], hint: 'yo… desu' } },
      {
        listen: {
          text: 'ビールを ひとつと ぎょうざを ふたつ ください',
          ask: 'What was ordered?',
          replies: ['Two beers and one gyōza', 'One beer and two gyōza', 'One beer and one gyōza'],
          right: 1,
          why: 'Each number follows its own thing: ビール ひとつ, ぎょうざ ふたつ. The counts do not swap.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three counters you used today, with one example of each that you could use at a real table.',
          example: 'Things: ラーメンを ふたつ · People: さんにん です · Flat: きっぷを いちまい',
        },
      },
      { say: 'Nice work. Notice that the counters do not change what you are ordering, only how you count it. Say each one aloud until it feels natural.' },
      { say: 'Next time you read the signs that go with all this. The prices, the days and the sizes are written in kanji, so we practice reading them.' },
    ],
    recap: [
      'Join dishes with と: ラーメンを ふたつと ぎょうざを ひとつ ください. Say ください once, at the end.',
      'Choose the counter: things hitotsu to とお, people ひとり ふたり さんにん, flat things まい.',
      'Read the order back. If it is wrong, say ちがいます and give the right number straight away.',
    ],
    words: [
      { term: 'と (to)', means: 'and (joining things)', say: 'toh' },
      { term: 'よっつ (yottsu)', means: 'four things', say: 'yoht-tsoo' },
      { term: 'いつつ (itsutsu)', means: 'five things', say: 'ee-tsoo-tsoo' },
      { term: 'むっつ (muttsu)', means: 'six things', say: 'moot-tsoo' },
      { term: 'とお (tō)', means: 'ten things', say: 'toh' },
      { term: 'よにん (yonin)', means: 'four people', say: 'yoh-neen' },
      { term: 'まい (mai)', means: 'counter for flat things', say: 'my' },
      { term: 'ちがいます (chigaimasu)', means: 'that is different; no, wrong', say: 'chee-guy-mah-soo' },
    ],
    homework: {
      deed: 'Write and say three real group orders, with the right counters',
      how: '1. Look up the English or Japanese menu of a ramen or izakaya chain online. 2. Imagine a group of four. Write three different orders, each with two dishes, using と and the right counters. 3. Write the total for each order from the menu prices. 4. Say each order aloud, and record the best one on your phone.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jpn103-8',
    title: 'Kanji in the wild: price tags, calendars and menus',
    minutes: 13,
    goals: [
      'Read prices written in kanji, such as 三千五百円 and 一万二千円',
      'Spot the look-alikes that mix up beginners, and tell them apart',
      'Check your own writing against the stroke order rules',
    ],
    steps: [
      {
        say: 'In unit one you learned 24 kanji. Now you read them where they actually appear: on tags, menus, calendars and the buttons of a ticket machine.',
        board: {
          title: 'JPN 103 · Kanji in the wild',
          lines: [
            'Prices: 五百円 · 三千五百円',
            'Days: 月 火 水 木 金 土 日',
            'Sizes: 大 · 小',
          ],
        },
      },
      { say: 'Real signs are rarely tidy. Prices come in a hurry, in odd fonts, next to photos. Today the goal is to read them calmly, one place word at a time.' },
      { say: 'Prices in kanji work like the spoken ones. You read the digits, in order, with the place words 千 sen, 百 hyaku and 万 man between them.' },
      {
        say: 'One quirk for a single hundred or thousand. On tags, 百 and 千 can stand alone, but 万 is almost always written with 一 in front: 一万円.',
        board: {
          title: 'Kanji prices',
          lines: [
            '三千五百円 — さんぜん ごひゃく えん, ¥3,500',
            '一万二千円 — いちまん にせん えん, ¥12,000',
            '百円 — ひゃく えん, ¥100',
            '千円 — せん えん, ¥1,000',
          ],
        },
      },
      { phrase: { text: '三千五百円', say: 'sanzen gohyaku en · sahn-zen goh-hyah-koo en', means: '¥3,500' } },
      { phrase: { text: '一万二千円', say: 'ichiman nisen en · ee-chee-mahn nee-sen en', means: '¥12,000' } },
      { say: 'A trap: 一万二千円 is not “one thousand, two hundred.” The 万 makes it ten thousand. Always find the biggest place word first, then read on from there.' },
      { say: 'Read from the biggest place word to the smallest. First 万, then 千, then 百, with the number before each. That is the same order as spoken.' },
      { solve: {
          title: 'Add two kanji prices',
          prompt: 'A shop sells a bag for 三千五百円 and a hat for 一万円. What do the two cost together, in yen?',
          answer: 13500,
          tolerance: 0.5,
          unit: 'yen',
          accept: ['¥13,500', '13500 yen'],
          hints: ['Change each price into digits first: 三千五百円 is 3,500.', '一万円 is 10,000. Then add 3,500.'],
          solution: '三千五百円 = 3,500 and 一万円 = 10,000. Together: 13,500 yen, read いちまん さんぜん ごひゃく えん.',
          after: 'Right. Turn each kanji price into digits first, then add.',
        } },
      {
        say: 'Now the days. A shop sign may say 火曜日 休み, closed on Tuesday. Shop hours may list 月 to 金. Often only the first kanji is used, such as 土 and 日.',
        board: {
          title: 'Days on a sign',
          lines: [
            '月 火 水 木 金 — Mon to Fri',
            '土 日 — Sat and Sun',
            '水曜日 休み — closed Wednesday',
            '日 means sun, Sunday and also day',
          ],
        },
      },
      { phrase: { text: '土曜日', say: 'doyōbi · doh-yoh-bee', means: 'Saturday' } },
      { phrase: { text: '金曜日', say: 'kin’yōbi · keen-yoh-bee', means: 'Friday' } },
      { say: 'Vending machines and ticket machines use the same kanji, often with only a price and a size. Knowing 円, 大 and 小 means you can use them without help.' },
      { say: 'Next, the look-alikes. Beginners most often confuse 土 with 士, 千 with 干, and 日 with 月. The difference is one stroke, or the width of a box.' },
      {
        say: 'Here is how to tell them apart. In 土 the bottom line is longer. In 千 the top stroke slants. 日 is nearly square, and 月 is narrow with an open leg.',
        board: {
          title: 'Look-alikes',
          lines: [
            '土 (earth): the lower line is longer',
            '千 (1,000): a slanted stroke on top',
            '日 (sun): nearly square',
            '月 (moon): narrower, with a hook',
          ],
        },
      },
      { speak: { text: '日曜日', say: 'nichiyōbi · nee-chee-yoh-bee', means: 'Sunday' } },
      { speak: { text: '水曜日 休み', say: 'suiyōbi yasumi · soo-ee-yoh-bee yah-soo-mee', means: 'Closed on Wednesday' } },
      { speak: { text: 'さんぜん ごひゃく えん', say: 'sanzen gohyaku en · sahn-zen goh-hyah-koo en', means: '¥3,500' } },
      {
        check: {
          ask: 'A tag reads 一万二千円. How much is it?',
          replies: ['¥1,200', '¥12,000', '¥120,000'],
          right: 1,
          why: 'One man is 10,000 and two sen is 2,000: 12,000 yen. ¥1,200 would be 千二百円.',
        },
      },
      {
        check: {
          ask: 'A cafe sign says 月 火 水 木 金 9:00 から 18:00. When is the cafe open?',
          replies: ['Weekends', 'Monday to Friday', 'Every day'],
          right: 1,
          why: '月 火 水 木 金 are Monday to Friday, in order. The weekend days would be 土 and 日.',
        },
      },
      {
        lab: {
          title: 'Writing and reading kanji at the calligraphy desk',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has set out a practice grid. You will write, then read, then spot a look-alike.',
          steps: [
            { do: 'Write 土 on the grid', see: 'Haruka watches. “Horizontal first, then the vertical, and the long line at the bottom.” You write it in three strokes.' },
            {
              do: 'Read her sign',
              ask: 'Her board says 木曜日 休み. Which day is the shop closed?',
              replies: ['Tuesday', 'Thursday', 'Saturday'],
              right: 1,
              why: '木 is tree and 木曜日 is Thursday, mokuyōbi. Tuesday is 火曜日 and Saturday is 土曜日.',
            },
            {
              do: 'Check the stroke order of 小',
              ask: 'Which stroke is written first in 小?',
              replies: ['The left dot', 'The right dot', 'The middle vertical line'],
              right: 2,
              why: 'In 小 the middle stroke goes first, then the left dot, then the right dot.',
            },
            {
              do: 'Compare 日 and 月',
              ask: 'Which one is narrower and has the open leg?',
              replies: ['月', '日'],
              right: 0,
              why: '月 is narrower, with a hook and open lower leg. 日 is nearly a closed square.',
            },
          ],
          record: 'Write the pair of look-alikes that confuse you most, with your own trick for telling them apart.',
          after: 'You read and wrote real kanji. These few characters carry most of what a price tag says.',
        },
      },
      { translate: { ask: 'Write the reading of 三千五百円 in romaji', accept: ['さんぜん ごひゃく えん', 'さんぜんごひゃくえん', 'sanzen gohyaku en', 'sanzengohyakuen'], hint: 'san… gohyaku en' } },
      { translate: { ask: 'Write the reading of 土曜日 in romaji', accept: ['どようび', 'doyōbi', 'doyobi', 'doyoubi', 'doyoobi'], hint: 'do… (earth)' } },
      {
        listen: {
          text: 'せんえん です',
          ask: 'Which tag was read out?',
          replies: ['百円', '千円', '一万円'],
          right: 1,
          why: 'Sen en is 千円, 1,000 yen. 百円 would be hyaku en and 一万円 would be ichiman en.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you read 一万二千円, and how do you tell 日 and 月 apart?',
          look: ['man', 'sen', 'square', 'narrow', 'order'],
          model: 'I read it from the biggest place word: 一万 is 10,000 and 二千 is 2,000, so 12,000 yen, ichiman nisen en. 日 is nearly square. 月 is narrower with an open leg.',
        },
      },
      { say: 'A habit to keep: when you meet a kanji you do not know, write down its shape and look it up later. Do not skip it. That is how the rest are learned.' },
      { say: 'Good. That finishes your practice. Next we go out of the classroom and look at how people do this work every day.' },
    ],
    recap: [
      'Kanji prices read from the biggest place word: 一万二千円 is いちまん にせん えん, ¥12,000. Change them into digits before you add.',
      'Signs use single day kanji: 月 火 水 木 金 for the working week, 土 日 for the weekend, with 曜日 for “day of the week.”',
      'Look-alikes: 土 has the longer line at the bottom; 千 has a slanted top; 日 is square and 月 is narrow with an open leg.',
    ],
    words: [
      { term: '千円 (sen en)', means: '1,000 yen', say: 'sen en' },
      { term: '一万円 (ichiman en)', means: '10,000 yen', say: 'ee-chee-mahn en' },
      { term: '休み (yasumi)', means: 'closed; day off', say: 'yah-soo-mee' },
      { term: '曜日 (yōbi)', means: 'day of the week', say: 'yoh-bee' },
      { term: '大 (dai)', means: 'large (size)', say: 'dye' },
      { term: '小 (shō)', means: 'small (size)', say: 'shoh' },
      { term: 'から (kara)', means: 'from', say: 'kah-rah' },
      { term: 'まで (made)', means: 'until', say: 'mah-deh' },
    ],
    homework: {
      deed: 'Find ten real kanji prices or weekdays online and write them out in kana',
      how: '1. Open a Japanese shop, restaurant or train-company website. 2. Find ten places where a price, a weekday or a size (大 or 小) appears in kanji. 3. Copy each onto paper and write its reading underneath in kana. 4. Mark the two you found hardest and rewrite each three times, with the right stroke order. Keep the page.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jpn103-9',
    title: 'At the convenience store: the register script',
    minutes: 13,
    goals: [
      'Answer the clerk’s questions at a convenience store register',
      'Say the clerk’s own lines when it is your turn behind the counter',
      'Pay with cash or card and check the total and change',
    ],
    steps: [
      {
        say: 'Convenience stores, konbini, are open all day and sell lunches, drinks and more. Many students take a part-time job behind one of those registers.',
        board: {
          title: 'JPN 103 · The konbini register',
          lines: [
            'コンビニ konbini — convenience store',
            'レジ reji — the register',
            'いらっしゃいませ — Welcome (the clerk says it)',
            'The clerk speaks first. Your job is to answer.',
          ],
        },
      },
      { say: 'Today you hear the script from both sides: first as the customer who answers it, then as the new clerk who has to say it, quickly and kindly.' },
      {
        say: 'Here is the clerk’s script, in order. Every customer hears nearly the same five lines, so once you know them, you know the whole job at the register.',
        board: {
          title: 'The clerk’s script',
          lines: [
            '1 いらっしゃいませ。 — Welcome.',
            '2 おべんとうは あたためますか。 — Shall I warm it?',
            '3 ふくろは いりますか。 — Do you need a bag?',
            '4 ぜんぶで ○○えん です。 — That is ¥○○.',
            '5 ありがとう ございました。 — Thank you very much.',
          ],
        },
      },
      { say: 'The clerk is not being rude by speaking fast. It is a service script, said thousands of times a week, and the store expects only a brief answer.' },
      { say: 'Line two is あたためますか. Atatamemasu is “warm it up”. A boxed lunch, a bento, can go in the microwave, so the clerk asks every time.' },
      { say: 'Line three is ふくろは いりますか, do you need a bag? Since 2020, stores in Japan charge a few yen for plastic bags. That is why the clerk asks.' },
      {
        say: 'Now your answers. They are short and polite. You know most of these words from the restaurant lessons, so you are only using them in a new place.',
        board: {
          title: 'Your answers',
          lines: [
            'はい、おねがいします。 — Yes, please.',
            'いいえ、だいじょうぶです。 — No, I’m fine.',
            'ふくろは いりません。 — I don’t need a bag.',
            'これで おねがいします。 — With this, please.',
          ],
        },
      },
      { phrase: { text: 'おべんとうは あたためますか', say: 'obentō wa atatamemasu ka', means: 'Shall I warm the bento?' } },
      { phrase: { text: 'ふくろは いりますか', say: 'fukuro wa irimasu ka', means: 'Do you need a bag?' } },
      { speak: { text: 'はい、おねがいします', say: 'hai, onegai shimasu', means: 'Yes, please' } },
      { speak: { text: 'いいえ、だいじょうぶです', say: 'iie, daijōbu desu', means: 'No, I’m fine' } },
      {
        say: 'Paying comes next. Cash is げんきん. Cards and tap-to-pay cards, such as Suica, are very common too. Say how you pay, then wait for the total.',
        board: {
          title: 'Paying',
          lines: [
            'げんきんで おねがいします — Cash, please',
            'カードで おねがいします — Card, please',
            'ICカードで おねがいします — Tap card, please',
            'おつりは ごひゃくえん です — Your change is ¥500',
          ],
        },
      },
      { phrase: { text: 'げんきんで おねがいします', say: 'genkin de onegai shimasu', means: 'Cash, please' } },
      { speak: { text: 'ふくろは いりません', say: 'fukuro wa irimasen', means: 'I don’t need a bag' } },
      { phrase: { text: 'カードで おねがいします', say: 'kādo de onegai shimasu', means: 'Card, please' } },
      { phrase: { text: 'ぜんぶで ごひゃく ろくじゅう えん です', say: 'zenbu de gohyaku rokujū en desu', means: 'That is ¥560 in total' } },
      { say: 'At the end, the clerk bows a little and says ありがとう ございました. A small nod, or a quiet ありがとう, is the right reply from you.' },
      { say: 'You will often hear ○○えんに なります, “that comes to ○○ yen”. It means the same as です here. Listen for the number and ignore the extra words.' },
      { say: 'If you miss a question, the clerk asks again, often with a gesture. Chopsticks (おはし) and point cards come up too: いいえ、だいじょうぶです.' },
      { say: 'A clerk says the script in about six seconds. As a customer, do not try to catch every word. Catch four things: warm it, bag, total, and how to pay.' },
      {
        lab: {
          title: 'The register on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a toy register, a bento and a bag. I am the clerk first. Then we switch.',
          steps: [
            { do: 'Put the bento on the counter', see: 'I bow and say “いらっしゃいませ！” You do not have to answer the greeting. A small nod is the normal reply.' },
            {
              do: 'Answer “おべんとうは あたためますか”',
              ask: 'You want your bento warm. What do you say?',
              replies: ['いいえ、ふくろを ください', 'はい、おねがいします', 'これで おねがいします'],
              right: 1,
              why: 'Yes, please warm it: はい、おねがいします. The second reply answers a different question, about paying.',
            },
            {
              do: 'Answer “ふくろは いりますか”',
              ask: 'You have your own bag. What is a polite answer?',
              replies: ['ふくろを ください', 'はい、おねがいします', 'いいえ、だいじょうぶです'],
              right: 2,
              why: 'いいえ、だいじょうぶです says no thanks politely. The other two would get you a bag.',
            },
            {
              do: 'Hear the total: ろっぴゃく はちじゅう えん',
              ask: 'How much did I say?',
              replies: ['¥608', '¥680', '¥8,060'],
              right: 1,
              why: 'Roppyaku is 600 and hachijū is 80, so ¥680. Remember that 600 changes its sound.',
            },
            { do: 'Switch: you are the clerk now', see: 'You say the five lines in order to me. I play a customer who is in a hurry, and I answer in two words each time. Keep your voice calm and friendly.' },
          ],
          record: 'Write the five clerk lines in order, from memory, in kana.',
          after: 'You have been customer and clerk. That is one script learned from both ends.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I don’t need a bag', accept: ['ふくろは いりません', 'ふくろはいりません', 'fukuro wa irimasen'], hint: 'fukuro wa …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Cash, please', accept: ['げんきんで おねがいします', 'げんきんでおねがいします', 'genkin de onegaishimasu', 'genkin de onegai shimasu'], hint: 'genkin de …' } },
      {
        listen: {
          text: 'ふくろは いりますか',
          ask: 'What did the clerk ask?',
          replies: ['Do you need a bag?', 'Shall I warm it?', 'How much is it?'],
          right: 0,
          why: 'Fukuro is bag, and irimasu ka asks whether you need it. Atatamemasu would be warming, and ikura would be the price.',
        },
      },
      {
        check: {
          ask: 'A clerk says “ぜんぶで よんひゃく ろくじゅう えん です.” You hand over a ¥500 coin. What is your change?',
          replies: ['¥140', '¥60', '¥40'],
          right: 2,
          why: 'Yonhyaku is 400 and rokujū is 60, so the total is ¥460. 500 minus 460 is ¥40. Always check the change.',
        },
      },
      {
        check: {
          ask: 'You are new behind the register. A customer puts down a bento. Which line comes first after the greeting?',
          replies: ['ぜんぶで ○○えん です', 'おべんとうは あたためますか', 'ありがとう ございました'],
          right: 1,
          why: 'Warming comes while the item is still on the counter. The total comes after the questions, and thanks comes last.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make your own register card: the five clerk lines and your four answers, in kana, in the order you will hear them.',
          example: 'いらっしゃいませ → (nod) · あたためますか → はい、おねがいします · ふくろは いりますか → いいえ、だいじょうぶです',
        },
      },
    ],
    recap: [
      'The register script runs in order: welcome, warm it?, bag?, the total, thank you. Catch four things: warm it, bag, total and how to pay.',
      'Answer with はい、おねがいします or いいえ、だいじょうぶです, and say ふくろは いりません when you do not need a bag.',
      'Pay with “げんきんで / カードで おねがいします”, then check the total and your change.',
    ],
    words: [
      { term: 'コンビニ (konbini)', means: 'convenience store', say: 'kohn-bee-nee' },
      { term: 'レジ (reji)', means: 'register; checkout', say: 'reh-jee' },
      { term: 'おべんとう (obentō)', means: 'boxed lunch', say: 'oh-ben-toh' },
      { term: 'あたためます (atatamemasu)', means: 'warm it up', say: 'ah-tah-tah-meh-mahss' },
      { term: 'ふくろ (fukuro)', means: 'bag', say: 'foo-koo-roh' },
      { term: 'いりますか (irimasu ka)', means: 'do you need it?', say: 'ee-ree-mahss kah' },
      { term: 'げんきん (genkin)', means: 'cash', say: 'gen-keen' },
      { term: 'カード (kādo)', means: 'card', say: 'kah-doh' },
      { term: 'ありがとう ございました (arigatō gozaimashita)', means: 'thank you very much', say: 'ah-ree-gah-toh goh-zigh-mahsh-tah' },
    ],
    homework: {
      deed: 'Make a register card and role-play a konbini visit aloud',
      how: '1. On a small card, write the five clerk lines and your four answers in kana. 2. Pick a bento and a drink from a Japanese convenience store website and write their prices. 3. Say the whole scene aloud twice, playing both customer and clerk. 4. Record it on your phone and keep the card.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jpn103-10',
    title: 'Taking an order: slip, read-back and kitchen call',
    minutes: 14,
    goals: [
      'Write a table’s order on a slip with items, counts and a total',
      'Read an order back to the table and fix a mistake before it reaches the kitchen',
      'Call the order to the kitchen in short, clear phrases',
    ],
    steps: [
      {
        say: 'A server moves an order from a table to a kitchen without mistakes. That takes three things: a slip, a read-back and a kitchen call.',
        board: {
          title: 'JPN 103 · Working the floor',
          lines: [
            'The slip: what, how many, how much',
            'The read-back: say it so the table can say “yes”',
            'The kitchen call: short and clear',
          ],
        },
      },
      { say: 'Today you are Daigo’s new server at the noodle counter. Most pieces you know; a few new phrases come as we go. Now you use them in sequence.' },
      {
        say: 'First the slip. A paper slip is called a でんぴょう. You write the table, the dishes, the counts and the price, so that nothing depends on memory.',
        board: {
          title: 'An order slip, table 4',
          lines: [
            'テーブル 4 — よにん (4 people)',
            'ラーメン ×2    ¥800 × 2 = ¥1,600',
            'ぎょうざ ×1    ¥500',
            'ビール ×1      ¥650',
            'ごうけい  ¥2,750',
          ],
        },
      },
      { say: 'Notice the slip does not hold sentences. It holds a dish, a number and a price. The same three things make up the order you read back aloud.' },
      { say: 'Now greeting and seating. You say いらっしゃいませ, then ask how many are in the party, then show them to a table. Here is the question.' },
      { phrase: { text: 'なんめいさま ですか', say: 'nan mei sama desu ka', means: 'How many in your party?' } },
      { phrase: { text: 'こちらへ どうぞ', say: 'kochira e dōzo', means: 'This way, please' } },
      {
        say: 'Taking the order, you ask ごちゅうもんは？ Then you write, and read it back with ね so they can confirm. (A formal place says でよろしいですか.)',
        board: {
          title: 'The read-back',
          lines: [
            'ごちゅうもんは？ — Your order?',
            'ラーメンを ふたつと、ぎょうざを ひとつ ですね。',
            'はい — Yes, that is right.',
            'ちがいます — No, that is different.',
            'ビールを ひとつ ですね。 — One beer, right?',
          ],
        },
      },
      { speak: { text: 'ラーメンを ふたつと、ぎょうざを ひとつ ですね', say: 'rāmen o futatsu to, gyōza o hitotsu desu ne', means: 'Two ramen and one gyōza, right?' } },
      { speak: { text: 'なんめいさま ですか', say: 'nanmeisama desu ka', means: 'How many in your party?' } },
      { speak: { text: 'しょうしょう おまちください', say: 'shōshō omachi kudasai', means: 'Please wait a moment' } },
      { say: 'For a long order, read it back in two halves. People hold a short list in mind much better than a long one, and a table can correct each half.' },
      {
        say: 'Last, the kitchen call. A kitchen is noisy, so calls are short: the table, the dish, the count. The cook answers はい.',
        board: {
          title: 'Calling the kitchen',
          lines: [
            'よんばん、ラーメン ふたつ！ — Table four, two ramen!',
            'ぎょうざ ひとつ！ — One gyōza!',
            'はい！ — Got it! (the cook)',
            'ビール ひとつ、おねがいします。',
          ],
        },
      },
      { phrase: { text: 'よんばん、ラーメン ふたつ', say: 'yon ban, rāmen futatsu', means: 'Table four, two ramen' } },
      { phrase: { text: 'ぎょうざ ひとつ、おねがいします', say: 'gyōza hitotsu, onegai shimasu', means: 'One gyōza, please (to the kitchen)' } },
      { say: 'One part is not about language at all. If a customer says they have a food allergy, a server never guesses. Tell the kitchen and the manager at once.' },
      { say: 'Be polite at the table. Servers bow slightly, speak calmly, and never rush a guest who is still choosing. Patience is part of the service.' },
      { say: 'Before you walk away, check the slip once. Does every dish have a count? Does the table number match? A ten-second check saves a wrong plate.' },
      { say: 'A server who is unsure of a word says もういちど おねがいします and writes down the number. Asking again is part of the job, not a failure.' },
      {
        lab: {
          title: 'Taking an order at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo has handed you a slip. A table of four will order, and you take it.',
          steps: [
            { do: 'Greet and ask how many', see: 'You say “いらっしゃいませ。なんめいさま ですか。” The guest holds up four fingers and says “よにん です。” You seat them.' },
            { do: 'Write down the order', see: 'The table says “ラーメンを ふたつと ぎょうざを ふたつ、ビールを ふたつ ください。” You write: ラーメン ×2, ぎょうざ ×2, ビール ×2.' },
            {
              do: 'Read back the dishes',
              ask: 'Which read-back matches your slip?',
              replies: ['ラーメンを ふたつと ぎょうざを ふたつ、ビールを ふたつ ですね', 'ラーメンを ふたつと ぎょうざを ひとつ、ビールを ふたつ ですね', 'ラーメンを よっつと ぎょうざを ふたつ ですね'],
              right: 0,
              why: 'Each dish keeps its own count: two, two, two. Changing a count or dropping a dish would send the wrong food to the table.',
            },
            {
              do: 'Add the slip: ラーメン ¥800 × 2, ぎょうざ ¥500 × 2, ビール ¥650 × 2',
              ask: 'What is the total on the slip?',
              replies: ['¥3,300', '¥3,900', '¥3,950'],
              right: 1,
              why: '800 × 2 is 1,600, 500 × 2 is 1,000, 650 × 2 is 1,300. Together ¥3,900. Multiply each line, then add.',
            },
            { do: 'Call the kitchen', see: 'You call out “よんばん、ラーメン ふたつ、ぎょうざ ふたつ、ビール ふたつ！” Daigo calls back “はい！” and the pot goes on.' },
          ],
          record: 'Write one order slip for a table of three that you invent, with a total.',
          after: 'Slip, read-back, kitchen call. That is the working core of a restaurant’s front of house.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): How many are in your party?', accept: ['なんめいさま ですか', 'なんめいさまですか', 'nan mei sama desu ka', 'nanmei sama desu ka', 'nanmeisama desu ka'], hint: 'nan mei …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Table four, two ramen', accept: ['よんばん、ラーメン ふたつ', 'よんばん ラーメン ふたつ', 'yon ban, rāmen futatsu', 'yonban ramen futatsu', 'yon ban ramen futatsu'], hint: 'yon … ramen …' } },
      {
        listen: {
          text: 'ぎょうざを みっつ ですね',
          ask: 'What is the server confirming?',
          replies: ['One gyōza', 'Two gyōza', 'Three gyōza'],
          right: 2,
          why: 'Mittsu is three. A read-back with ですね asks the table to say yes or no, so a wrong number gets caught.',
        },
      },
      {
        check: {
          ask: 'The table said “ビールを ふたつ.” You read back “ビールを みっつ ですね.” What should the guest say?',
          replies: ['はい', 'ちがいます、ふたつ です', 'おねがいします'],
          right: 1,
          why: 'Three is wrong, so the guest corrects it: ちがいます、ふたつ です. A softer way is いえ、ふたつ です. That correction is exactly why you read back.',
        },
      },
      {
        check: {
          ask: 'A guest tells you they have a serious food allergy. What does a good server do?',
          replies: ['Choose a safe-looking dish and say nothing', 'Tell the kitchen and the manager right away', 'Ignore it, because the cook knows'],
          right: 1,
          why: 'Allergies are a safety matter. A server never guesses; the kitchen and the manager must hear it, in your own language if you must.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a server read the order back, and what are the three parts of the job in this lesson?',
          look: ['slip', 'read', 'kitchen', 'mistake', 'confirm'],
          model: 'A read-back lets the table confirm or correct the order before it reaches the kitchen, so mistakes are cheap to fix. The job has three parts: the slip, the read-back and the kitchen call.',
        },
      },
    ],
    recap: [
      'A server’s order moves in three steps: a written slip (dish, count, price), a read-back with ですね, and a short kitchen call.',
      'Ask なんめいさま ですか, take the order, read it back, and correct any mistake with ちがいます and the right number.',
      'Call the kitchen with the table, the dish and the count: よんばん、ラーメン ふたつ. Allergies go straight to the kitchen and manager.',
    ],
    words: [
      { term: 'でんぴょう (denpyō)', means: 'order slip; bill slip', say: 'den-pyoh' },
      { term: 'なんめいさま (nanmeisama)', means: 'how many people (polite)', say: 'nahn-meh-ee-sah-mah' },
      { term: 'こちらへ どうぞ (kochira e dōzo)', means: 'this way, please', say: 'koh-chee-rah eh doh-zoh' },
      { term: 'ごちゅうもん (gochūmon)', means: 'your order', say: 'goh-choo-mohn' },
      { term: 'しょうしょう おまちください (shōshō omachi kudasai)', means: 'please wait a moment', say: 'shoh-shoh oh-mah-chee koo-dah-sigh' },
      { term: 'よんばん (yonban)', means: 'number four', say: 'yohn-bahn' },
      { term: 'ごうけい (gōkei)', means: 'total', say: 'goh-keh-ee' },
      { term: 'ですね (desu ne)', means: 'right? (confirming)', say: 'dess neh' },
    ],
    homework: {
      deed: 'Write two order slips and read each one back aloud',
      how: '1. Pick a Japanese restaurant menu online and imagine a table of three. 2. Write two different order slips: table number, dishes, counts, price lines and a total. 3. Read each back aloud with ですね, then call the kitchen the way you practiced. 4. Record one read-back on your phone and keep both slips.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jpn103-11',
    title: 'The ticket machine and the menu board',
    minutes: 13,
    goals: [
      'Read the buttons of a ticket machine for kanji prices and sizes',
      'Use a machine step by step, then give your ticket to the staff',
      'Work out the cost of an order with extras before you press',
    ],
    steps: [
      {
        say: 'Many small ramen shops in Japan have no waiter. You buy a ticket at a machine by the door and hand it to the cook. It is quick if you can read it.',
        board: {
          title: 'JPN 103 · The ticket machine',
          lines: [
            '券売機 kenbaiki — ticket machine',
            '食券 shokken — meal ticket',
            'Buttons show a dish, a price and often a size',
          ],
        },
      },
      { say: 'Today you are the customer, and your job is a calm walk through the machine. Everything on the buttons is a kanji you already know, plus a few kana.' },
      {
        say: 'Here is a typical button panel. Each button has a dish in kana and a price in kanji or digits. Read the price first, the part you know best.',
        board: {
          title: 'A button panel',
          lines: [
            'ラーメン    九百円',
            'みそラーメン  千円',
            'ぎょうざ    四百八十円',
            'ライス      百五十円',
            '大もり  +百円',
          ],
        },
      },
      { phrase: { text: '九百円', say: 'kyūhyaku en', means: '¥900' } },
      { phrase: { text: '千円', say: 'sen en', means: '¥1,000' } },
      { phrase: { text: '四百八十円', say: 'yonhyaku hachijū en', means: '¥480' } },
      { say: 'Prices on a machine are sometimes in digits only, such as ¥900, and sometimes in kanji. You can now read both.' },
      { say: 'The reading is the same you practiced. 九百 is きゅうひゃく, nine hundred. 八十 is はちじゅう, eighty. Nothing here is new, only the writing.' },
      { say: '大もり means a bigger portion. 大 is “big”, from the first unit, and the rest is in kana. The “+” sign tells you it costs extra, so add it to the price.' },
      {
        say: 'Now the steps at the machine. Most machines work in this order. Learn it and the machine will not rush you.',
        board: {
          title: 'Using the machine',
          lines: [
            '1 Put money in (most take it first)',
            '2 Press the dish button',
            '3 Press 大もり if you want a big portion',
            '4 Take your ticket and your change',
            '5 Give the ticket to the staff: おねがいします',
          ],
        },
      },
      { say: 'Many machines take only cash; newer ones take cards or IC cards. If the buttons have no English, a photo of the dish is usually there.' },
      { say: 'Some machines want the money first and the button second. Others work the other way round. If nothing happens, look for a small sign beside the slot.' },
      {
        say: 'The shop may also post a menu board on the wall, with the same dishes. The board shows what the machine offers, so read it while you wait your turn.',
        board: {
          title: 'On the wall',
          lines: [
            '本日の おすすめ (ほんじつ) — today’s special',
            'ラーメン 大 / 小 — big / small',
            '人気 (にんき) No.1 — most popular',
            'Look for kanji you know: 大 小 円 and the numbers',
          ],
        },
      },
      { say: 'If the line is long behind you, do not worry. Step to the side to count your change. People are patient with someone who is clearly working it out.' },
      { say: 'When you hand over the ticket, you can add おおもりで おねがいします, big portion, please. A sign may say おみずは セルフです: water is self-serve.' },
      { speak: { text: 'おねがいします', say: 'onegai shimasu', means: 'Here you go, please (handing over the ticket)' } },
      { speak: { text: 'ライスも ください', say: 'raisu mo kudasai', means: 'Rice too, please' } },
      { speak: { text: 'おおもりで おねがいします', say: 'ōmori de onegai shimasu', means: 'Big portion, please' } },
      { phrase: { text: 'おみずは セルフです', say: 'omizu wa serufu desu', means: 'The water is self-serve' } },
      { solve: {
          title: 'Add up your ticket',
          prompt: 'Buttons: ラーメン 九百円, ぎょうざ 四百八十円, 大もり +百円. You press ラーメン, 大もり and ぎょうざ. What is the total, in yen?',
          answer: 1480,
          tolerance: 0.5,
          unit: 'yen',
          accept: ['¥1,480', '1480 yen'],
          hints: ['Write each one in digits: 900, 480 and 100.', '900 + 100 is 1,000. Then add 480.'],
          solution: '九百円 = 900. 大もり +百円 = 100. 四百八十円 = 480. 900 + 100 + 480 = 1,480 yen. Insert at least that much before you press.',
          after: 'Right: ¥1,480. Add before you press, so the machine never surprises you.',
        } },
      {
        lab: {
          title: 'A ticket machine at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo has put a ticket machine by the curtain. Read the buttons, buy a ticket and hand it over.',
          steps: [
            { do: 'Look at the buttons', see: 'The panel reads ラーメン 九百円, みそラーメン 千円, ぎょうざ 四百八十円, ライス 百五十円 and a small 大もり +百円 button.' },
            {
              do: 'Choose みそラーメン',
              ask: 'How much does みそラーメン cost?',
              replies: ['¥100', '¥1,000', '¥10,000'],
              right: 1,
              why: '千 is one thousand. 百円 would be ¥100, and ten thousand needs 万.',
            },
            {
              do: 'Add a rice and a big portion',
              ask: 'Rice is 百五十円 and the big portion is +百円. What do the two add?',
              replies: ['¥150', '¥250', '¥350'],
              right: 1,
              why: '百五十 is 150, and +百 is 100. Together ¥250.',
            },
            { do: 'Insert ¥2,000 and press your buttons', see: 'The machine prints your ticket and drops your change. You check the coins, step aside and carry the ticket to the counter.' },
            { do: 'Give the ticket to Daigo', see: 'You say “おおもりで おねがいします。” Daigo takes the ticket, nods and says “はい、ありがとう ございます！”' },
          ],
          record: 'Write three buttons from any menu you can find, with their readings in kana.',
          after: 'Read, add, press, hand over. A machine that looked like a wall of kanji is just a menu.',
        },
      },
      { translate: { ask: 'Write the reading of 千円 in romaji', accept: ['せんえん', 'sen en', 'senen'], hint: 'sen …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Big portion, please', accept: ['おおもりで おねがいします', 'おおもりでおねがいします', 'ōmori de onegaishimasu', 'omori de onegaishimasu', 'oomori de onegaishimasu', 'ōmori de onegai shimasu', 'omori de onegai shimasu'], hint: 'ōmori de …' } },
      {
        listen: {
          text: 'ひゃくごじゅう えん',
          ask: 'Which button was read out?',
          replies: ['百五十円', '千五百円', '一万五千円'],
          right: 0,
          why: 'Hyaku is 100 and gojū is 50: 百五十円, ¥150. 千五百円 would be sen gohyaku, ¥1,500.',
        },
      },
      {
        check: {
          ask: 'A button reads 二千円 and the next reads 二百円. Which costs less?',
          replies: ['二千円', '二百円', 'They cost the same'],
          right: 1,
          why: '二百 is 200, but 二千 is 2,000. A single place-word kanji decides the size of the price, so read it carefully.',
        },
      },
      {
        check: {
          ask: 'You put in ¥1,000 and the ticket costs ¥900. What do you do first?',
          replies: ['Take your ticket and your change', 'Press the button again', 'Give the ticket back to the machine'],
          right: 0,
          why: 'The machine returns ¥100 with the ticket. Always take both before you step away. Counting your change is polite and normal.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five steps of using a ticket machine in your own words, then one price with an extra, added up.',
          example: 'Money in, press the dish, press 大もり, take ticket and change, hand it over. ラーメン 九百円 + 大もり 百円 = 1,000 yen.',
        },
      },
    ],
    recap: [
      'A ticket machine is a menu: kana for the dish, kanji or digits for the price, and 大 for a bigger portion.',
      'The order is money in, dish, extras, ticket and change, then hand the ticket to the staff with おねがいします.',
      'Add the prices before you press. 九百円, 千円 and 四百八十円 read as 900, 1,000 and 480.',
    ],
    words: [
      { term: '券売機 (kenbaiki)', means: 'ticket machine', say: 'ken-bye-kee' },
      { term: '食券 (shokken)', means: 'meal ticket', say: 'shoh-ken' },
      { term: 'みそラーメン (miso rāmen)', means: 'miso ramen', say: 'mee-soh rah-men' },
      { term: 'ライス (raisu)', means: 'rice', say: 'rye-soo' },
      { term: 'おおもり (ōmori)', means: 'big portion', say: 'oh-moh-ree' },
      { term: 'おつり (otsuri)', means: 'change', say: 'oh-tsoo-ree' },
      { term: 'セルフ (serufu)', means: 'self-serve', say: 'seh-roo-foo' },
      { term: 'おみず (omizu)', means: 'water (polite)', say: 'oh-mee-zoo' },
    ],
    homework: {
      deed: 'Read ten menu or ticket-machine prices in kanji and add two orders',
      how: '1. Search online for a ramen shop’s ticket machine (photos of kenbaiki) or a Japanese menu with kanji prices. 2. Write ten prices in digits next to their kanji. 3. Make two orders, each with a main, an extra and a total. 4. Say each total aloud in Japanese. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jpn103-12',
    title: 'Receipts, tax and a trip budget in a spreadsheet',
    minutes: 14,
    goals: [
      'Find the total and the tax on a Japanese receipt',
      'Work out 10 percent and 8 percent consumption tax',
      'Set up a simple yen budget in a spreadsheet and report it to a travel partner',
    ],
    steps: [
      {
        say: 'Everyone who lives in or visits Japan handles receipts. A receipt shows what you paid and how much was tax. Today you read one and check it.',
        board: {
          title: 'JPN 103 · Receipts and a budget',
          lines: [
            'レシート — the receipt',
            '合計 gōkei — total',
            '税 zei — tax',
            'A receipt is a record: read it, check it, keep it.',
          ],
        },
      },
      { say: 'You also need a place to put it all. People budgeting a trip keep a small list in a spreadsheet, such as Excel or Google Sheets.' },
      {
        say: 'First, the receipt. This one is from a convenience store. Look for three things: the items, the 合計 line, which is the total, and the tax lines.',
        board: {
          title: 'A konbini receipt',
          lines: [
            'おにぎり ※    ¥150',
            'おちゃ ※       ¥160',
            'ノート         ¥200',
            '合計           ¥510',
            '(※) = 8% items   お預り ¥1,000',
          ],
        },
      },
      { say: 'A ※ often marks items at the lower 8 percent tax. Takeout food is 8 percent, the same food eaten in the shop 10, and alcohol is always 10.' },
      { say: 'Almost everything else, such as a notebook, is taxed at 10 percent. That is Japan’s consumption tax, しょうひぜい, and it is inside the tag’s price.' },
      { say: 'Because tag prices include tax, you rarely add it in a shop. You do add it when a price is shown before tax, as on some business sites.' },
      {
        say: 'To add tax yourself, multiply. Ten percent: multiply by 1.1. Eight percent: multiply by 1.08. A ¥500 takeout bento before tax becomes ¥540.',
        board: {
          title: 'Adding tax',
          lines: [
            '10%: price × 1.1    ¥1,000 → ¥1,100',
            '8%:  price × 1.08   ¥500 → ¥540',
            'In a sheet: =B2*1.1    =B3*1.08',
            'Check: 10% of 1,000 is 100',
          ],
        },
      },
      { phrase: { text: 'ぜいこみ せんひゃくえん', say: 'zeikomi sen hyaku en', means: '¥1,100 with tax included' } },
      { phrase: { text: 'おつりは よんひゃく きゅうじゅう えん', say: 'otsuri wa yonhyaku kyūjū en', means: 'Your change is ¥490' } },
      { phrase: { text: 'ごうけいは いくら ですか', say: 'gōkei wa ikura desu ka', means: 'How much is the total?' } },
      { phrase: { text: 'ぜいぬき せんえん', say: 'zeinuki sen en', means: '¥1,000 before tax' } },
      { speak: { text: 'ごうけいは ごひゃく よんじゅう えん です', say: 'gōkei wa gohyaku yonjū en desu', means: 'The total is ¥540' } },
      { speak: { text: 'ぜんぶで いくら ですか', say: 'zenbu de ikura desu ka', means: 'How much altogether?' } },
      { speak: { text: 'レシートを ください', say: 'reshīto o kudasai', means: 'A receipt, please' } },
      { say: 'A receipt is also a record. Keep the ones that matter, such as a big purchase. A phone photo of a receipt is fine and takes up no room.' },
      { say: 'Now the budget. Open a sheet and make four columns: day, what, yen and a note. Add a row for each purchase. A sum at the bottom gives your total.' },
      {
        say: 'Formulas start with an equals sign. =SUM(C2:C8) adds the yen in cells C2 to C8. Check the sum by eye once, and the sheet keeps you honest.',
        board: {
          title: 'A trip budget, in a sheet',
          lines: [
            'A: Day   B: What   C: Yen   D: Note',
            'Mon   ramen          900',
            'Mon   train          330',
            'Tue   bento          540',
            'Total  =SUM(C2:C4)   → 1,770',
          ],
        },
      },
      { say: 'Label every row honestly, even the small ones. A budget with missing coffee and trains is a budget that surprises you at the end of the week.' },
      { say: 'To report the result to a travel partner, two lines are enough: the total spent so far, and what is left. Numbers first, comments second.' },
      { solve: {
          title: 'Add tax to a takeout bento',
          prompt: 'A takeout bento is ¥500 before tax, at the 8 percent rate. What does it cost with tax, in yen?',
          answer: 540,
          tolerance: 0.5,
          unit: 'yen',
          accept: ['¥540', '540 yen'],
          hints: ['Eight percent of 500 is 40.', 'Add the tax: 500 + 40.'],
          solution: '8% of 500 = 500 × 0.08 = 40. 500 + 40 = 540 yen. In a sheet: =500*1.08.',
          after: 'Yes, ¥540. In Japan food you carry out is 8 percent, but eaten in the shop it is 10.',
        } },
      { solve: {
          title: 'Yen into dollars',
          prompt: 'Suppose the rate is 150 yen to the dollar. (Real rates change every day.) How many dollars is ¥4,500?',
          answer: 30,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$30', '30 dollars'],
          hints: ['Divide the yen by the rate.', '4,500 ÷ 150 is 30.'],
          solution: '4,500 yen ÷ 150 yen per dollar = 30 dollars. In a sheet: =4500/150. Always look up today’s rate before you travel.',
          after: 'Right, $30. For a real trip, check a bank or card rate on the day.',
        } },
      {
        lab: {
          title: 'Checking a receipt at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have a receipt from a convenience store. We will read it and check the math.',
          steps: [
            { do: 'Read the receipt', see: 'It lists おにぎり ¥150 ※, おちゃ ¥160 ※, ノート ¥200 and 合計 ¥510. The ※ marks the food and drink.' },
            {
              do: 'Add the three prices',
              ask: 'Does ¥510 match the items?',
              replies: ['Yes, 150 + 160 + 200 is 510', 'No, it should be ¥610', 'No, it should be ¥450'],
              right: 0,
              why: '150 + 160 is 310, and 310 + 200 is 510. The total matches. Checking takes ten seconds and catches real mistakes.',
            },
            { do: 'Look at the payment line', see: 'It says お預り ¥1,000 and おつり ¥490. A clerk wrote “received” and “change”, the same words you learned for paying.' },
            {
              do: 'Check the change',
              ask: 'The bill is ¥510 and you paid ¥1,000. What is the change?',
              replies: ['¥590', '¥490', '¥510'],
              right: 1,
              why: '1,000 minus 510 is 490. The receipt agrees.',
            },
          ],
          record: 'Copy a receipt’s total and tax lines, and write what each word means.',
          after: 'Total, tax, payment and change. The same four lines are on every receipt in the country.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): A receipt, please', accept: ['レシートを ください', 'レシートをください', 'reshīto o kudasai', 'reshito o kudasai', 'rēshīto o kudasai', 'reshito wo kudasai'], hint: 'reshīto o …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The total is ¥540', accept: ['ごうけいは ごひゃく よんじゅう えん です', 'ごうけいは ごひゃくよんじゅうえんです', 'gōkei wa gohyaku yonjū en desu', 'gokei wa gohyaku yonju en desu', 'goukei wa gohyaku yonjuu en desu'], hint: 'gōkei wa …' } },
      {
        listen: {
          text: 'ぜいこみ せんひゃく えん です',
          ask: 'What was the price?',
          replies: ['¥1,100 with tax', '¥1,000 before tax', '¥100'],
          right: 0,
          why: 'Zeikomi means tax included. Sen is 1,000 and hyaku is 100, so ¥1,100.',
        },
      },
      {
        check: {
          ask: 'A price is ¥2,000 before tax at 10 percent. What do you pay?',
          replies: ['¥2,010', '¥2,100', '¥2,200'],
          right: 2,
          why: 'Ten percent of 2,000 is 200, so the price with tax is ¥2,200. ¥2,100 would be only 5 percent.',
        },
      },
      {
        check: {
          ask: 'On a sheet, cells C2 to C8 hold your daily costs. Which formula gives the total?',
          replies: ['=C2+C8', '=SUM(C2:C8)', '=TOTAL(C2)'],
          right: 1,
          why: '=SUM(C2:C8) adds every cell from C2 to C8. The first adds only two cells, and the third is not a real formula.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two-line report you would send a travel partner about your budget so far: what you spent and what is left.',
          example: 'Spent so far: ¥18,400 (ramen, trains, one bento). Left: ¥31,600 of ¥50,000. Tomorrow’s plan: about ¥6,000.',
        },
      },
    ],
    recap: [
      'A receipt shows items, the 合計 total, the tax and the payment. Check the sum, then check the change.',
      'Japan’s tax is 10 percent, or 8 percent on takeout food and groceries (not alcohol); tags usually include it already. Multiply by 1.1 or 1.08.',
      'A spreadsheet needs four columns and =SUM(). Report to a partner with numbers first: spent, left, next.',
    ],
    words: [
      { term: 'レシート (reshīto)', means: 'receipt', say: 'reh-shee-toh' },
      { term: '合計 (gōkei)', means: 'total', say: 'goh-keh-ee' },
      { term: '税 (zei)', means: 'tax', say: 'zeh-ee' },
      { term: 'しょうひぜい (shōhizei)', means: 'consumption tax', say: 'shoh-hee-zeh-ee' },
      { term: 'ぜいこみ (zeikomi)', means: 'tax included', say: 'zeh-ee-koh-mee' },
      { term: 'ぜいぬき (zeinuki)', means: 'before tax', say: 'zeh-ee-noo-kee' },
      { term: 'お預り (oazukari)', means: 'amount received', say: 'oh-ah-zoo-kah-ree' },
      { term: 'おつり (otsuri)', means: 'change', say: 'oh-tsoo-ree' },
    ],
    homework: {
      deed: 'Build a small yen budget sheet and send a two-line report',
      how: '1. Open Google Sheets or Excel and make four columns: day, what, yen, note. 2. Fill in ten real or imagined purchases from a Japanese menu or store site, with tax added by formula where needed. 3. Add a =SUM total. 4. Write a two-line report (spent, left) and send it to a friend or save it. Keep the file.',
      link: 'https://docs.google.com/spreadsheets',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jpn103-13',
    title: 'Your project, step one: plan your Order Card',
    minutes: 13,
    goals: [
      'Choose one real meal and write down the scene you will practice',
      'Cut your list to a dozen phrases you will really say',
      'Plan the order, its cost and a four-step schedule',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: an Order Card. It is a one-page pocket guide to a whole meal, plus a recording of you using it.',
        board: {
          title: 'JPN 103 · The Order Card project',
          lines: [
            'One page + one recording + one real try',
            '13 Plan · 14 Build · 15 Check · 16 Show',
            'Homework each lesson is that step, in real life',
          ],
        },
      },
      { say: 'Why a card? Numbers, pointing, counting and kanji all meet at a restaurant table. A card makes them usable on the day, with a server waiting.' },
      { say: 'Be realistic about time. Fifteen to forty minutes a sitting is plenty. A small project that you finish beats a big one that you drop.' },
      { say: 'Step one is a plan. People who finish projects do not start with the work. They start by deciding what “finished” looks like, in one sentence.' },
      {
        say: 'Here is the goal for your project. Read it twice. Everything you choose this week is checked against it.',
        board: {
          title: 'Finished means…',
          lines: [
            'A page I can read at a glance in a restaurant',
            'A recording of me ordering for two, 2 minutes',
            'One real try: a restaurant, or a friend role-playing',
          ],
        },
      },
      { say: 'Choose your place. Best is a real Japanese restaurant near you, or a ramen shop with an online menu. A place you might visit makes it matter.' },
      { say: 'If no Japanese restaurant is near, use an online menu and a friend or relative to play the server. That counts. What matters is a real person.' },
      {
        say: 'Now list the scene in order. Every visit has the same stages. (Some shops have you pay at a register by the door.)',
        board: {
          title: 'The scene, in order',
          lines: [
            '1 Arrive: ふたり です。',
            '2 Ask: メニューを おねがいします。',
            '3 Order: ○○を ふたつ ください。',
            '4 Ask or choose: おすすめは なんですか。',
            '5 Pay, thank: おかいけい… ごちそうさまでした。',
          ],
        },
      },
      { phrase: { text: 'ふたり です', say: 'futari desu', means: 'Two of us' } },
      { phrase: { text: 'メニューを おねがいします', say: 'menyū o onegai shimasu', means: 'The menu, please' } },
      { say: 'Your card must fit your level: numbers, これ and この, counting, ください and kanji, plus the few set phrases on this board.' },
      { phrase: { text: 'ひとつ ください', say: 'hitotsu kudasai', means: 'One, please' } },
      { phrase: { text: 'これを ください', say: 'kore o kudasai', means: 'This one, please' } },
      { say: 'Limit the card to about twelve phrases. A card with forty phrases is a textbook, and you will not find anything on it when a server is waiting.' },
      {
        say: 'Next, the order. Pick two dishes and a drink from the menu, write their prices, and work out the bill before you go. That is your first number check.',
        board: {
          title: 'What goes on the card',
          lines: [
            'Top: the twelve phrases',
            'Middle: your order, counts and prices',
            'Bottom: numbers you expect to read, 円',
            'One side of one page. Big, clear kana.',
          ],
        },
      },
      { speak: { text: 'ふたり です', say: 'futari desu', means: 'Two of us' } },
      { speak: { text: 'おすすめは なんですか', say: 'osusume wa nan desu ka', means: 'What do you recommend?' } },
      { speak: { text: 'おかいけいを おねがいします', say: 'okaikei o onegai shimasu', means: 'The check, please' } },
      { say: 'Finally the schedule. Four sittings of fifteen to forty minutes: plan today, build, check, finish. Put them on your calendar now, with the real dates.' },
      { solve: {
          title: 'Budget your planned order',
          prompt: 'Your plan: みそラーメン ¥1,000 × 2 and ライス ¥150 × 1. Prices include tax. What is the total you plan to pay, in yen?',
          answer: 2150,
          tolerance: 0.5,
          unit: 'yen',
          accept: ['¥2,150', '2150 yen'],
          hints: ['Multiply the ramen first: 2 × 1,000.', '2,000 + 150 is the total.'],
          solution: '2 × 1,000 = 2,000. Add the rice, 150. Total 2,150 yen: にせん ひゃく ごじゅう えん, or nisen hyaku gojū en. Plan the bill before you go.',
          after: 'Right: ¥2,150. A planned total is also a check on the server’s bill.',
        } },
      {
        lab: {
          title: 'Planning the card at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a menu and a blank card. Let us plan it together, one choice at a time.',
          steps: [
            { do: 'Pick a place', see: 'You choose a ramen shop with a menu online. I write its name at the top of the blank card and ask you to circle two dishes and a drink.' },
            {
              do: 'Choose how many phrases to include',
              ask: 'How many phrases should the card hold?',
              replies: ['About twelve', 'Every phrase from the class', 'Only two'],
              right: 0,
              why: 'About twelve is enough to cover a visit and short enough to read at a glance. Too many is unreadable; too few leaves gaps.',
            },
            {
              do: 'Order the stages',
              ask: 'Which stage comes right after you sit down?',
              replies: ['Paying', 'Asking for the menu', 'Saying thank you for the meal'],
              right: 1,
              why: 'You ask for the menu, then choose and order, then pay, then thank. The card follows the order the visit happens in.',
            },
            { do: 'Set the dates', see: 'You write four dates in the margin: plan, build, check, finish. I tell you the check date is the one most people skip, and it is the one that makes the card good.' },
          ],
          record: 'Write your one-sentence goal for the project, and the place you chose.',
          after: 'A place, twelve phrases, an order and four dates. That is a plan.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): The menu, please', accept: ['メニューを おねがいします', 'メニューをおねがいします', 'menyū o onegaishimasu', 'menyu o onegaishimasu', 'menyu o onegai shimasu', 'menyū o onegai shimasu'], hint: 'menyū o …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): What do you recommend?', accept: ['おすすめは なんですか', 'おすすめは なん ですか', 'osusume wa nan desu ka', 'osusume wa nandesu ka'], hint: 'osusume wa …' } },
      {
        listen: {
          text: 'ふたりです。メニューを おねがいします',
          ask: 'What did the guest say?',
          replies: ['There are two of us, and the menu please', 'There are three of us, and the check please', 'One person, and a water please'],
          right: 0,
          why: 'Futari is two people, and menyū o onegai shimasu asks for the menu. Together they are the usual start of a visit.',
        },
      },
      {
        check: {
          ask: 'You are planning your card and have 30 phrases. What should you do?',
          replies: ['Print all 30 in tiny type', 'Cut it to about twelve you will really say', 'Add 10 more to be safe'],
          right: 1,
          why: 'A card you can read at a glance beats a long list. Keep the phrases you will really say, and leave the rest in your notebook.',
        },
      },
      {
        check: {
          ask: 'Why work out the bill for your planned order before you go?',
          replies: ['It makes the meal cheaper', 'It lets you check the server’s total', 'It is required by the restaurant'],
          right: 1,
          why: 'You will know roughly what to expect, so you can spot a wrong number in a second. It is also good practice with kanji and yen.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your plan: the place, your one-sentence goal, the twelve phrases you will include, and the four dates.',
          example: 'Place: Ramen Ichi. Goal: order for two without looking. Phrases: ふたりです, メニューを…, おかいけいを… Dates: Mon, Wed, Fri, Sun.',
        },
      },
    ],
    recap: [
      'A project starts with “finished” in one sentence: a card, a recording and one real try.',
      'The scene has five stages: arrive, ask for the menu, order, ask or choose, pay and thank. A dozen phrases cover them.',
      'Plan the order and its bill beforehand, and put four sittings on your calendar with real dates.',
    ],
    words: [
      { term: 'メニュー (menyū)', means: 'menu', say: 'meh-nyoo' },
      { term: 'ふたり (futari)', means: 'two people', say: 'foo-tah-ree' },
      { term: 'おすすめ (osusume)', means: 'recommendation', say: 'oh-soo-soo-meh' },
      { term: 'おかいけい (okaikei)', means: 'the check', say: 'oh-kigh-keh' },
      { term: 'ごちそうさまでした (gochisōsama deshita)', means: 'thank you for the meal', say: 'goh-chee-soh-sah-mah desh-tah' },
      { term: 'ください (kudasai)', means: 'please give me', say: 'koo-dah-sigh' },
      { term: 'おねがいします (onegai shimasu)', means: 'please', say: 'oh-neh-guy shee-mahss' },
      { term: 'ラーメン (rāmen)', means: 'ramen', say: 'rah-men' },
    ],
    homework: {
      deed: 'Plan your Order Card: choose the place and list the scene',
      how: '1. Choose a real Japanese restaurant near you, or a ramen shop with an online menu. 2. Write your goal in one sentence. 3. Write the five stages of the visit and choose about twelve phrases. 4. Pick two dishes and a drink, write their prices and the total. 5. Put four dates on your calendar. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jpn103-14',
    title: 'Your project, step two: build the card and rehearse',
    minutes: 13,
    goals: [
      'Write your Order Card on one page in clear kana',
      'Add your planned order, with prices written the Japanese way',
      'Rehearse in three passes and record your first take',
    ],
    steps: [
      {
        say: 'Your plan is on paper. Now you build the card, then say it aloud. A card you have only written is half done. The other half is your mouth.',
        board: {
          title: 'JPN 103 · Build and rehearse',
          lines: [
            'Write it clearly, in kana, one side of a page',
            'Add your order with prices',
            'Say it three times: read, cover, free',
          ],
        },
      },
      { say: 'Start with layout. Draw three boxes: phrases at the top, your order in the middle, numbers at the bottom. A clear layout means you find things fast.' },
      { say: 'Write in kana, big enough to read at arm’s length. Use romaji only small, as a helper. The goal is to read the kana, not lean on the romaji.' },
      {
        say: 'Here is how a finished card might look. Yours will use your own place and dishes, but the three boxes will be the same.',
        board: {
          title: 'A sample Order Card',
          lines: [
            'ふたり です / メニューを おねがいします',
            'みそラーメンを ふたつ ください',
            'ライスを ひとつ ください',
            'ぜんぶで にせん ひゃく ごじゅう えん',
            '百 千 円   300 さんびゃく · 600 ろっぴゃく',
          ],
        },
      },
      { phrase: { text: 'みそラーメンを ふたつ ください', say: 'miso rāmen o futatsu kudasai', means: 'Two miso ramen, please' } },
      { phrase: { text: 'ぜんぶで いくら ですか', say: 'zenbu de ikura desu ka', means: 'How much altogether?' } },
      { phrase: { text: 'ライスを ひとつ ください', say: 'raisu o hitotsu kudasai', means: 'One rice, please' } },
      {
        say: 'You need your card at hand but not open. Fold it small, keep it in a pocket or your phone case, and look at it only if you are truly stuck.',
        board: {
          title: 'Fold, carry, peek',
          lines: [
            'Fold the page to the size of a train ticket',
            'Keep it in a pocket or phone case',
            'Peek only when stuck, then close it',
          ],
        },
      },
      { phrase: { text: 'ぜんぶで にせん ひゃく ごじゅう えん', say: 'zenbu de nisen hyaku gojū en', means: 'Altogether ¥2,150' } },
      { say: 'Put the tricky numbers on the card: 300, 600 and 800, and 3,000 and 8,000. They are the ones people stumble on when they are nervous.' },
      { say: 'Add the kanji you expect to meet on this menu: 円, the numbers, 大 and 小. Write each with its reading beside it. Eight or ten is enough.' },
      {
        say: 'Now rehearse, in three passes. Read the card aloud. Then cover it and say it. Then say it as a scene, as if the server were there.',
        board: {
          title: 'Three passes',
          lines: [
            '1 Read it aloud, slowly, from the card',
            '2 Cover the card, say it, peek only when stuck',
            '3 Say it as a scene, with a real or imagined server',
            'Record pass three. Listen once.',
          ],
        },
      },
      { say: 'Watch your sounds. Long and short vowels change meaning: おじさん is an uncle, おじいさん is a grandfather. Small っ matters too: きて is “come”, きって is a stamp.' },
      { speak: { text: 'みそラーメンを ふたつ ください', say: 'miso rāmen o futatsu kudasai', means: 'Two miso ramen, please' } },
      { speak: { text: 'ライスを ひとつ ください', say: 'raisu o hitotsu kudasai', means: 'One rice, please' } },
      { speak: { text: 'ぜんぶで にせん ひゃく ごじゅう えん', say: 'zenbu de nisen hyaku gojū en', means: 'Altogether ¥2,150' } },
      { say: 'Keep each sentence even: one beat for each kana letter, small ゃ ゅ ょ riding with the one before. Clap the beats once if it helps.' },
      { say: 'Rehearse standing up, as you will at a counter, and out loud. Whispering or silent reading does not train your mouth the way a real voice does.' },
      { say: 'When a pass goes badly, do not start over. Mark the line that broke, repeat just that line five times, and then run the whole scene again.' },
      {
        lab: {
          title: 'Writing the card at the calligraphy desk',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has a blank card and a practice grid. You will letter your phrases and check the numbers.',
          steps: [
            { do: 'Letter the top box', see: 'You write ふたり です and メニューを おねがいします in clear kana. Haruka nods: “おおきく かきましょう。” Write big, she says.' },
            {
              do: 'Write the price of your order',
              ask: 'Which line is right for ¥2,150?',
              replies: ['にせん ひゃく ごじゅう えん', 'にひゃく せん ごじゅう えん', 'にせん ごじゅう ひゃく えん'],
              right: 0,
              why: 'Nisen is 2,000, hyaku is 100, gojū is 50: ¥2,150. Place words always run from biggest to smallest.',
            },
            { do: 'Add the kanji box', see: 'You copy 円, 百, 千, 大 and 小 with their readings. Haruka reminds you of the order: 日 is four strokes, left side first, then top and right, middle, bottom.' },
            {
              do: 'Check the small っ',
              ask: 'Which word needs the small っ?',
              replies: ['ろっぴゃく (600)', 'ひゃく (100)', 'ごひゃく (500)'],
              right: 0,
              why: 'Roppyaku has the held beat: ろっぴゃく. Gohyaku and hyaku have none.',
            },
          ],
          record: 'Count the lines on your finished card and check each one against your plan.',
          after: 'A card written in your own hand and checked line by line. That is half the project.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): One rice, please', accept: ['ライスを ひとつ ください', 'ライスをひとつください', 'raisu o hitotsu kudasai', 'raisu wo hitotsu kudasai'], hint: 'raisu o …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Two of us', accept: ['ふたり です', 'ふたりです', 'futari desu'], hint: 'futari …' } },
      {
        listen: {
          text: 'みそラーメンを みっつ ください',
          ask: 'What was ordered?',
          replies: ['Two miso ramen', 'Three miso ramen', 'One miso ramen'],
          right: 1,
          why: 'Mittsu is three things. Futatsu would be two and hitotsu would be one.',
        },
      },
      {
        check: {
          ask: 'Your rehearsal goes badly on one sentence. What is the best next move?',
          replies: ['Start the whole scene again', 'Repeat just that line five times, then run the scene', 'Skip that sentence'],
          right: 1,
          why: 'Fixing the one broken line is faster than redoing everything. Then run the whole scene again so it fits back in.',
        },
      },
      {
        check: {
          ask: 'What is the right order of the three rehearsal passes?',
          replies: ['Scene, read, cover', 'Cover, scene, read', 'Read, cover, scene'],
          right: 2,
          why: 'Read first, so the words are in your head. Cover the card so memory does the work. Then say it as a real scene.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how will you rehearse your card, and what do you do when one line keeps going wrong?',
          look: ['read', 'cover', 'scene', 'record', 'line'],
          model: 'I read the card aloud, then cover it and say it, then say it as a scene and record that. If one line breaks, I repeat just that line five times and then run the scene again.',
        },
      },
    ],
    recap: [
      'Build the card in three boxes: phrases, your order with prices, and the numbers and kanji you expect to read.',
      'Rehearse in three passes: read it, cover it, say it as a scene. Record pass three and listen once.',
      'When a line breaks, fix just that line five times and run the whole scene again. Keep vowels and small っ right.',
    ],
    words: [
      { term: 'かきます (kakimasu)', means: 'to write', say: 'kah-kee-mahss' },
      { term: 'いいます (iimasu)', means: 'to say', say: 'ee-ee-mahss' },
      { term: 'おおきく (ōkiku)', means: 'big (written big)', say: 'oh-kee-koo' },
      { term: 'ゆっくり (yukkuri)', means: 'slowly', say: 'yook-koo-ree' },
      { term: 'れんしゅう (renshū)', means: 'practice', say: 'ren-shoo' },
      { term: 'ぜんぶで (zenbu de)', means: 'altogether', say: 'zen-boo deh' },
      { term: 'おじさん (ojisan)', means: 'uncle; middle-aged man', say: 'oh-jee-sahn' },
      { term: 'おじいさん (ojīsan)', means: 'grandfather', say: 'oh-jee-ee-sahn' },
    ],
    homework: {
      deed: 'Write your Order Card and record a rehearsal of the whole scene',
      how: '1. On one page, draw three boxes and fill them: phrases, order with prices, numbers and kanji with readings. 2. Do the three passes: read, cover, scene. 3. Record pass three on your phone, about two minutes. 4. Mark two spots that went wrong. Keep the card and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jpn103-15',
    title: 'Your project, step three: check and improve it',
    minutes: 13,
    goals: [
      'Check your recording against a native speaker’s voice',
      'Name your errors and fix the biggest ones first',
      'Make a stronger second take and a cleaner card',
    ],
    steps: [
      {
        say: 'You have a card and a recording. Now comes the step that makes work good: checking it, honestly, against something outside yourself.',
        board: {
          title: 'JPN 103 · Check and improve',
          lines: [
            'Listen · Compare · List errors · Fix · Retake',
            'Fix the biggest two first',
            'One change at a time',
          ],
        },
      },
      { say: 'Start by listening to your own recording once, with the card in front of you. Do not judge. Just put a mark beside every line that sounded wrong.' },
      { say: 'Then compare with a real voice. Forvo is a free site where native speakers record words. Type in a word and listen to a few speakers, not just one.' },
      {
        say: 'Here is a checklist of the places people usually slip. Go down the list, one by one, against your recording.',
        board: {
          title: 'The checklist',
          lines: [
            'Numbers: 300 · 600 · 800, then 3,000 and 8,000',
            'Pointing: この before a noun, これ alone',
            'Counters: ふたつ for things, ふたり for people',
            'Beats: long vowels and small っ',
            'End: ください once, ですね to confirm',
          ],
        },
      },
      { say: 'Ask your listener one question: “Which line did you not understand?” Their answer shows where a real server would also stumble.' },
      {
        say: 'Here is a worked example of a real error list. Notice that each entry says what I said, what is right, and how I will practice it.',
        board: {
          title: 'An error list',
          lines: [
            '1 ろくひゃく → ろっぴゃく · say it ten times',
            '2 これ かばん → この かばん · rewrite the card',
            '3 forgot ですね · add it to the card',
          ],
        },
      },
      { say: 'Be specific when you list an error. “My Japanese is bad” helps no one. “I said ろくひゃく for 600” tells you exactly what to change.' },
      { phrase: { text: 'さんびゃく', say: 'sanbyaku', means: '300' } },
      { phrase: { text: 'さんぜん', say: 'sanzen', means: '3,000' } },
      { phrase: { text: 'はっせん', say: 'hassen', means: '8,000' } },
      { phrase: { text: 'はっぴゃく', say: 'happyaku', means: '800' } },
      { say: 'Then rank them. A wrong number can cost you money, so fix numbers first. A slightly flat vowel costs nothing, so it can wait for the next pass.' },
      {
        say: 'Change one thing at a time. If you fix five things in one take, you cannot tell which fix worked. Fix two, record, listen, then fix the next two.',
        board: {
          title: 'One change at a time',
          lines: [
            'Take 1: find the errors',
            'Take 2: fix the top two only',
            'Take 3: fix the next two',
            'Keep every take. Compare the first with the last.',
          ],
        },
      },
      { speak: { text: 'ろっぴゃく えん', say: 'roppyaku en', means: '¥600' } },
      { speak: { text: 'この かばんを ください', say: 'kono kaban o kudasai', means: 'This bag, please' } },
      { speak: { text: 'もういちど おねがいします', say: 'mō ichido onegai shimasu', means: 'Once more, please' } },
      { say: 'A live test is better still. Ask a friend or relative to be your server. They only need to listen and react. You will learn a lot.' },
      { say: 'Do not expect perfection. A server can understand a learner’s accent with ease. What stops understanding is a wrong word or number, not an accent.' },
      { say: 'Then the cover test for the card. Look at the card for ten seconds and put it down. Can you say the order without it? Mark every line you could not.' },
      { solve: {
          title: 'Score your own take',
          prompt: 'You said 12 phrases on your recording and 9 came out clean on the first listen. What percent were clean?',
          answer: 75,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['75%', '75 percent'],
          hints: ['Divide the clean ones by all of them: 9 ÷ 12.', '9 ÷ 12 is 0.75, so write it as a percent.'],
          solution: '9 ÷ 12 = 0.75, which is 75 percent. Next take, aim at the three that slipped: 12 minus 9 is 3.',
          after: 'Seventy-five percent is a good start. Now the three that slipped are your list.',
        } },
      {
        lab: {
          title: 'Checking a take at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo will play the server for your recording. You listen to your take and check it together.',
          steps: [
            { do: 'Play your recording aloud', see: 'Daigo listens with his arms folded. “ゆっくりで いいですね。” Slowly is good, he says. He circles two of your lines with a pencil.' },
            {
              do: 'Check the number he circled',
              ask: 'He circled ろくひゃく for ¥600. What should it be?',
              replies: ['ろっぴゃく', 'ろくせん', 'ろくまん'],
              right: 0,
              why: 'Six plus hyaku becomes roppyaku, with a held beat and a p. Rokuhyaku is a common slip.',
            },
            {
              do: 'Check the second line',
              ask: 'He circled これ かばんを ください. What is wrong?',
              replies: ['Nothing is wrong', 'これ cannot stand before a noun: say この', 'It should be あれ'],
              right: 1,
              why: 'These words change before a noun: この かばん. The word これ stands alone, as in これを ください.',
            },
            { do: 'Record take two', see: 'You fix just those two lines and say the scene again. Daigo plays both takes back to back. The second one is clearly stronger, and you can hear why.' },
          ],
          record: 'List your top three errors, each with its correct form beside it.',
          after: 'Listen, list, rank, fix two, record again. That is how professionals improve anything.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): 800 yen', accept: ['はっぴゃく えん', 'はっぴゃくえん', 'happyaku en', 'happyakuen'], hint: 'happ… en' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): This bag, please', accept: ['この かばんを ください', 'このかばんをください', 'kono kaban o kudasai', 'kono kaban wo kudasai'], hint: 'kono … o kudasai' } },
      {
        listen: {
          text: 'ろっぴゃく えん です',
          ask: 'How much was it?',
          replies: ['¥300', '¥600', '¥800'],
          right: 1,
          why: 'Roppyaku is 600. Sanbyaku is 300 and happyaku is 800. The three sound-changers are close, so listen for the first sounds.',
        },
      },
      {
        check: {
          ask: 'You find five errors in one take. Which should you fix first?',
          replies: ['The ones that could cost you money, like a number', 'The easiest one', 'The one you like least'],
          right: 0,
          why: 'Rank by cost. A wrong number may change your bill, while a small accent slip will not. Fix the costly ones first.',
        },
      },
      {
        check: {
          ask: 'Why compare your take with a native speaker’s voice on a site like Forvo?',
          replies: ['To copy their accent perfectly', 'To hear a model outside your own head', 'To avoid practicing aloud'],
          right: 1,
          why: 'You cannot hear your own mistakes well. A model gives you something outside yourself to compare against.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your three biggest errors from the check, with the correct form of each and one way you will practice it.',
          example: 'ろくひゃく → ろっぴゃく (say it ten times). これ かばん → この かばん. Forgot ですね at the end.',
        },
      },
    ],
    recap: [
      'Check against something outside yourself: your own recording with marks, a native voice on a site like Forvo, and a live friend.',
      'List errors specifically, rank them by what they would cost, and fix the top two first. Change one thing at a time.',
      'Run the cover test on the card, and retake the recording. Compare the first take with the last to see the gain.',
    ],
    words: [
      { term: 'ろっぴゃく (roppyaku)', means: '600', say: 'rohp-pyah-koo' },
      { term: 'さんびゃく (sanbyaku)', means: '300', say: 'sahm-byah-koo' },
      { term: 'はっぴゃく (happyaku)', means: '800', say: 'hahp-pyah-koo' },
      { term: 'ちがいます (chigaimasu)', means: 'that is different', say: 'chee-guy-mah-soo' },
      { term: 'もういちど (mō ichido)', means: 'once more', say: 'moh ee-chee-doh' },
      { term: 'ゆっくり (yukkuri)', means: 'slowly', say: 'yook-koo-ree' },
      { term: 'じょうず (jōzu)', means: 'skilled; good at', say: 'joh-zoo' },
      { term: 'まちがい (machigai)', means: 'a mistake', say: 'mah-chee-guy' },
    ],
    homework: {
      deed: 'Check your take against native audio, list errors and record take two',
      how: '1. Listen to your recording and mark every line that sounded wrong. 2. Look up three of your words on forvo.com and listen to two speakers each. 3. List your top three errors, ranked, with the right form. 4. Fix the top two, record take two, and compare. Keep both takes and the list.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jpn103-16',
    title: 'Your project, step four: finish it, use it and show it',
    minutes: 13,
    goals: [
      'Finish your card and a clean final recording',
      'Use it in real life, or in a role-play with a real person',
      'Describe the project honestly on a résumé or in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last step. You have a card and a checked recording. Now you finish it, use it, and learn to tell other people honestly what you made.',
        board: {
          title: 'JPN 103 · Finish and show',
          lines: [
            'Finish: a clean card, a final take',
            'Use: one real try',
            'Show: say it truthfully, keep it, plan the next step',
          ],
        },
      },
      { say: 'Finishing is a decision. A card is never perfect. When your top errors are fixed and the card reads at a glance, stop adjusting and start using it.' },
      { say: 'If you cannot get to a restaurant this week, do the role-play with a real person at home. Use a printed menu, a real bill and a real total.' },
      { say: 'Make a clean copy. Rewrite the card neatly, with every correction from last time. Then record your final take, with the card closed.' },
      {
        say: 'Now use it in real life. The best test is a Japanese restaurant or ramen shop. Go with a friend and order from your card in Japanese.',
        board: {
          title: 'Your real try',
          lines: [
            'Go: a Japanese restaurant, with a friend or alone',
            'Or: a friend plays the server, with a real menu',
            'Say your order. Check the bill against your plan.',
            'Afterward, write down what worked.',
          ],
        },
      },
      { say: 'If you go, the server may answer in English or be delighted. Both are fine. Smile, finish your sentence, say ありがとう ございます. No tipping in Japan.' },
      { phrase: { text: 'ありがとう ございます', say: 'arigatō gozaimasu', means: 'Thank you very much' } },
      { phrase: { text: 'ごちそうさまでした', say: 'gochisōsama deshita', means: 'Thank you for the meal' } },
      { phrase: { text: 'おみずを ください', say: 'omizu o kudasai', means: 'Water, please' } },
      { phrase: { text: 'これは おいしい です', say: 'kore wa oishii desu', means: 'This is delicious' } },
      { speak: { text: 'ふたり です。メニューを おねがいします', say: 'futari desu. menyū o onegai shimasu', means: 'Two of us. The menu, please.' } },
      { speak: { text: 'みそラーメンを ふたつ ください', say: 'miso rāmen o futatsu kudasai', means: 'Two miso ramen, please' } },
      { speak: { text: 'おかいけいを おねがいします', say: 'okaikei o onegai shimasu', means: 'The check, please' } },
      {
        say: 'After the real try, write three lines. What you said that worked, what you could not say, and what you will fix. It becomes your next study list.',
        board: {
          title: 'After the real try',
          lines: [
            'Worked: ふたり です, the order, the number check',
            'Stuck: a word I did not know',
            'Fix: add it to the card and practice',
          ],
        },
      },
      { say: 'Now showing. A project is worth more when you can describe it truthfully: what you made, what you can do, and your level. Claim no more.' },
      {
        say: 'On a résumé or in a portfolio, a line like this is honest and clear. It names the level, the skills and the evidence, and nothing grander.',
        board: {
          title: 'Saying it honestly',
          lines: [
            'Beginner Japanese (self-study, JPN 103)',
            'Can order, count and pay in Japanese; read ~24 kanji',
            'Evidence: my Order Card and a recording',
            'In an interview: にほんごが すこし わかります。',
          ],
        },
      },
      { say: 'In an interview, say it plainly: “I study Japanese. I can order a meal and read prices. Here is a recording.” An honest beginner is believable.' },
      { say: 'What next? Your next class, JPN 104, teaches you to get around: directions, trains and station kanji. After that comes the past tense, in JPN 201.' },
      { say: 'For a goal, the JLPT is the standard test of Japanese. Its easiest level is N5. Look at its official page and the sample questions.' },
      { solve: {
          title: 'Plan your next ten weeks of kanji',
          prompt: 'You know 24 kanji. You plan to learn 4 new kanji each week. How many kanji will you know after 10 weeks?',
          answer: 64,
          tolerance: 0.5,
          unit: 'kanji',
          accept: ['64 kanji'],
          hints: ['New kanji: 4 a week for 10 weeks is 4 × 10.', '40 new ones, plus the 24 you already know.'],
          solution: '4 × 10 = 40 new kanji. 24 + 40 = 64 kanji. Small steady steps add up faster than people expect.',
          after: 'Sixty-four. Four a week for a few months takes you well beyond this class.',
        } },
      {
        lab: {
          title: 'Showing the card at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo will be the server one last time. You order from your card and report the result.',
          steps: [
            { do: 'Sit and ask for the menu', see: 'Daigo bows. “いらっしゃいませ。なんめいさま ですか。” You say “ふたり です。メニューを おねがいします。”' },
            {
              do: 'Order from your card',
              ask: 'Which order matches your plan: two miso ramen and one rice?',
              replies: ['みそラーメンを ふたつ ください', 'みそラーメンを ふたつと ライスを ひとつ ください', 'ライスを ふたつ ください'],
              right: 1,
              why: 'The answer has both dishes with と, and each with its own count: two ramen, one rice.',
            },
            {
              do: 'Check the bill',
              ask: 'Daigo says にせん ひゃく ごじゅう えん です. Does it match your plan of ¥2,150?',
              replies: ['Yes, it matches', 'No, it should be ¥2,500', 'No, it should be ¥1,150'],
              right: 0,
              why: 'Nisen is 2,000, hyaku is 100, gojū is 50: ¥2,150. It matches your plan.',
            },
            { do: 'Thank him on your way out', see: 'You say “ごちそうさまでした。” Daigo bows and calls “ありがとう ございました！” You walk out with a card, a recording and a real meal behind you.' },
          ],
          record: 'Write your résumé line and a two-sentence caption for the project.',
          after: 'Plan, build, check, show. You finished a real project in a language you could not read last month.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you for the meal', accept: ['ごちそうさまでした', 'gochisōsama deshita', 'gochisosama deshita', 'gochisousama deshita'], hint: 'gochisō …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The check, please', accept: ['おかいけいを おねがいします', 'おかいけいをおねがいします', 'okaikei o onegaishimasu', 'okaikei o onegai shimasu', 'okaikei wo onegaishimasu'], hint: 'okaikei o …' } },
      {
        listen: {
          text: 'おかいけいを おねがいします',
          ask: 'What did the guest ask for?',
          replies: ['The menu', 'The check', 'Some water'],
          right: 1,
          why: 'Okaikei is the check. Menyū would be the menu and omizu would be water.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for a student who finished this class?',
          replies: ['Fluent in Japanese', 'Beginner Japanese: can order, count and pay; read about 24 kanji', 'Native-level Japanese speaker'],
          right: 1,
          why: 'It names the level and the skills, and the project is the evidence. Overclaiming gets caught in the first sentence of a real conversation.',
        },
      },
      {
        check: {
          ask: 'After your real try, what is the most useful thing to write down?',
          replies: ['Only what went well', 'What worked, what you could not say, and what to fix', 'Nothing, since it is over'],
          right: 1,
          why: 'The gaps are your next study list. Keeping them is how one project turns into the next.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line, a two-sentence caption for your card, and the one thing you will study next.',
          example: 'Beginner Japanese: I can order a meal, count, and read prices. I made an Order Card and recorded it. Next: JPN 104 and ten more kanji.',
        },
      },
    ],
    recap: [
      'Finish by decision: fix the top errors, make a clean copy, record a final take, and then use it in real life with a person.',
      'After the real try, write what worked, what you could not say and what to fix. The gaps become your next study list.',
      'Describe the project honestly: level, skills and evidence. Plan the next steps: JPN 104, more kanji and, if you like, the JLPT.',
    ],
    words: [
      { term: 'ありがとう ございます (arigatō gozaimasu)', means: 'thank you very much', say: 'ah-ree-gah-toh goh-zigh-mahss' },
      { term: 'ごちそうさまでした (gochisōsama deshita)', means: 'thank you for the meal', say: 'goh-chee-soh-sah-mah desh-tah' },
      { term: 'すこし (sukoshi)', means: 'a little', say: 'skoh-shee' },
      { term: 'わかります (wakarimasu)', means: 'I understand', say: 'wah-kah-ree-mahss' },
      { term: 'にほんご (nihongo)', means: 'the Japanese language', say: 'nee-hohn-goh' },
      { term: 'べんきょう (benkyō)', means: 'study', say: 'ben-kyoh' },
      { term: 'つぎ (tsugi)', means: 'next', say: 'tsoo-gee' },
      { term: 'じょうず (jōzu)', means: 'skilled; good at', say: 'joh-zoo' },
    ],
    homework: {
      deed: 'Finish your Order Card, use it in real life and write your résumé line',
      how: '1. Make a clean copy of your card and record a final take with the card closed. 2. Use it: order in Japanese at a Japanese restaurant or shop, or have a friend play the server with a real menu. 3. Write three lines: what worked, what you could not say, what to fix. 4. Write one honest résumé line and a two-sentence caption, then show the card and recording to someone. Keep everything.',
      link: 'https://www.jlpt.jp/e/',
    },
  },
];

export const EXAM = [
  {
    ask: 'How do you say 800 yen?',
    replies: ['はっぴゃく えん', 'ななひゃく えん', 'ろっぴゃく えん', 'はちひゃく えん'],
    right: 0,
    why: '800 is happyaku, one of the sound-change hundreds (300, 600, 800). Hachihyaku is a tempting slip.',
  },
  {
    ask: 'A price tag reads せん にひゃく えん. How much is it?',
    replies: ['¥120', '¥12,000', '¥200', '¥1,200'],
    right: 3,
    why: 'Sen is 1,000 and nihyaku is 200: ¥1,200.',
  },
  {
    ask: 'How do you say 30,000?',
    replies: ['さんぜん', 'さんびゃく', 'さんまん', 'さんじゅうせん'],
    right: 2,
    why: 'Ten thousand is man, so 30,000 is sanman. Japanese counts in groups of four digits.',
  },
  {
    ask: 'You are holding a bag. A shopkeeper asks about it. Which word does she use for your bag?',
    replies: ['これ', 'あれ', 'どれ', 'それ'],
    right: 3,
    why: 'The bag is near you, the listener, so she says それ. Kore is near the speaker, and are far from both.',
  },
  {
    ask: 'Which sentence is right for “How much is that bag (near you)?”',
    replies: ['それ かばんは いくら ですか', 'その かばんは いくら ですか', 'あれ かばんは いくら ですか', 'これ かばんは いくら ですか'],
    right: 1,
    why: 'A noun follows, so the の form is needed: sono kaban wa ikura desu ka. Sore, are and kore stand alone.',
  },
  {
    ask: 'You want to order two bowls of ramen. What do you say?',
    replies: ['ラーメンを ふたり ください', 'ラーメンに ふたつ ください', 'ラーメンを ふたつ ください', 'ラーメンが ふたつ ください'],
    right: 2,
    why: 'Thing, を, number, ください. Futatsu counts things; futari counts people.',
  },
  {
    ask: 'The host asks how many are in your party, and there are three. What do you say?',
    replies: ['みっつ です', 'さんにん です', 'さんまい です', 'さんひき です'],
    right: 1,
    why: 'People are counted with にん: sannin. Mittsu is for things.',
  },
  {
    ask: 'You are ready to leave a restaurant and want the bill. What do you say?',
    replies: ['メニューを おねがいします', 'おすすめは なんですか', 'ここで たべます', 'おかいけいを おねがいします'],
    right: 3,
    why: 'Okaikei is the check, so okaikei o onegaishimasu. Menyū is the menu and osusume the recommendation.',
  },
  {
    ask: 'A sign reads 五百円. What does it say?',
    replies: ['500 yen', '50 yen', '5,000 yen', '5 yen'],
    right: 0,
    why: '五 is five and 百 is hundred: gohyaku-en, 500 yen.',
  },
  {
    ask: 'A shop is closed on 水曜日. Which day is that?',
    replies: ['Thursday', 'Tuesday', 'Wednesday', 'Friday'],
    right: 2,
    why: '水 is water, sui: suiyōbi, Wednesday. Thursday is 木曜日, Tuesday 火曜日.',
  },
  {
    ask: 'A price tag reads ¥32,500. How do you say it?',
    replies: ['にまん さんぜん ごひゃく えん', 'さんぜん にまん ごひゃく えん', 'さんまん にせん ごひゃく えん', 'さんじゅうにせん ごひゃく えん'],
    right: 2,
    why: 'Three man is 30,000, then nisen is 2,000 and gohyaku is 500. Japanese counts in fours: man first, then the rest.',
  },
  {
    ask: 'You pay ¥2,000 for a bill of ¥1,730. What change should you get?',
    replies: ['¥270', '¥370', '¥330', '¥230'],
    right: 0,
    why: '2,000 minus 1,730 is 270. A quick check: from 1,730 up to 1,800 is 70, and from 1,800 to 2,000 is 200.',
  },
  {
    ask: 'A shirt hangs on the far wall, far from you and the clerk. Which phrase points it out?',
    replies: ['この シャツ', 'その シャツ', 'あの シャツ', 'どの シャツ'],
    right: 2,
    why: 'Far from both of you is あの. この is near you, その is near the listener, and どの asks “which”.',
  },
  {
    ask: 'A clerk answers your request for a discount with “ちょっと…” and a small bow. What does she most likely mean?',
    replies: ['A small discount is coming', 'Please wait a minute', 'Please pay in cash', 'No, probably not'],
    right: 3,
    why: 'A trailing ちょっと… is a soft Japanese no. Hearing it saves you from taking a polite refusal for a yes.',
  },
  {
    ask: 'You need four train tickets, which are flat. Which counter do you use?',
    replies: ['よんにん', 'よっつ', 'よんまい', 'よんばん'],
    right: 2,
    why: 'Flat things take まい: yonmai. にん is for people, and よんばん is “number four”.',
  },
  {
    ask: 'The konbini clerk asks “ふくろは いりますか.” You have your own bag. What do you say?',
    replies: ['いいえ、だいじょうぶです', 'はい、おねがいします', 'これで おねがいします', 'ふくろを ください'],
    right: 0,
    why: 'いいえ、だいじょうぶです is a polite no thanks. The others would get you a bag or answer a different question.',
  },
  {
    ask: 'A ticket machine button reads 九百円 and the big-portion button reads +百円. What do you pay for a big portion?',
    replies: ['¥1,900', '¥1,000', '¥9,100', '¥1,100'],
    right: 1,
    why: '九百 is 900 and 百 is 100, so ¥1,000. Change each kanji price into digits first, then add.',
  },
  {
    ask: 'A takeout bento is ¥500 before tax, and takeout food is taxed at 8 percent. What do you pay?',
    replies: ['¥508', '¥550', '¥504', '¥540'],
    right: 3,
    why: '8 percent of 500 is 40, so ¥540. In a spreadsheet that is =500*1.08. Ten percent would give ¥550.',
  },
  {
    ask: 'You are planning a pocket Order Card for one restaurant visit. What belongs on it?',
    replies: ['Every Japanese word you have studied so far', 'Only the English translations', 'About a dozen phrases you will really say, your planned order with prices and the numbers you expect', 'A full chart of every particle'],
    right: 2,
    why: 'A card is for use at a glance. Keep the phrases you will actually say, your order and prices, and the numbers you expect to read.',
  },
  {
    ask: 'Checking your recording, you hear yourself say ろくひゃく for 600. What do you fix?',
    replies: ['Nothing; ろくひゃく is correct', 'Say ろっぴゃく, with a held beat and a p', 'Say さんびゃく instead', 'Say ろくせん instead'],
    right: 1,
    why: 'Six plus hyaku becomes roppyaku. It is one of the sound-changers, along with 300 and 800. Fix numbers first, because they cost money.',
  },
];
