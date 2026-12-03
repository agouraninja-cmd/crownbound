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
];
