// JPN 102 — Everyday Life & Katakana. Professor Ayumi Mizushima, the Kana
// Room in the Sakura Pavilion. The second Japanese class: all of katakana
// (the 46 letters, the marks, the long-vowel dash ー, small ッ and ャュョ, the
// look-alikes, and your own name), then the polite present of the verbs of an
// ordinary day (-masu, -masen, and the particles を o, に ni, で de), clock
// times and the days of the week (nanji, ni, kara … made), and describing
// things and saying what you like (i- and na-adjectives, the negative, suki
// desu with が). Kanji wait for JPN 103; the numbers 1–12 are taught here only
// as far as the clock needs them (JPN 103 builds them up to 10,000 and yen).
// A phrase's `say` gives the Hepburn romanization, then a plain-letter
// respelling with no capitals (Japanese has pitch, not stress). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn102-1',
    title: 'Katakana: the letters for borrowed words and names',
    minutes: 14,
    goals: [
      'Read the 46 basic katakana and their marks, the long dash and the small letters',
      'Read common borrowed words like コーヒー and テニス',
      'Write your own name in katakana, in Japanese beats',
    ],
    steps: [
      {
        say: 'Welcome back. Today you learn Japanese’s second alphabet. It is the one on every menu, shop sign and product box in the country.',
        board: {
          title: 'JPN 102 · Katakana',
          lines: [
            'Same 46 sounds as hiragana — new shapes',
            'For borrowed words, foreign names, and emphasis',
            'コーヒー  kōhī — coffee',
          ],
        },
      },
      { say: 'Good news: there are no new sounds. Every katakana is a twin of a hiragana letter. If you know か is ka, you will learn カ is ka too.' },
      { say: 'So what is it for? Words from other languages, like テニス tenisu and タクシー takushī, foreign names like サム Samu, and words that need to stand out.' },
      { say: 'Hiragana for Japanese words and grammar. Katakana for the outside world. Mix them in one line and you can see at a glance which is which.' },
      {
        say: 'Here are the first five rows. Read across. These are the same sounds you know from the hiragana chart, with one new shape each.',
        board: {
          title: 'Katakana, part 1',
          lines: [
            'ア a   イ i   ウ u   エ e   オ o',
            'カ ka  キ ki  ク ku  ケ ke  コ ko',
            'サ sa  シ shi ス su  セ se  ソ so',
            'タ ta  チ chi ツ tsu テ te  ト to',
            'ナ na  ニ ni  ヌ nu  ネ ne  ノ no',
          ],
        },
      },
      {
        say: 'And the rest. Notice ヲ is said o, just like を, and ン is the single n that is a beat of its own.',
        board: {
          title: 'Katakana, part 2',
          lines: [
            'ハ ha  ヒ hi  フ fu  ヘ he  ホ ho',
            'マ ma  ミ mi  ム mu  メ me  モ mo',
            'ヤ ya  ユ yu  ヨ yo',
            'ラ ra  リ ri  ル ru  レ re  ロ ro',
            'ワ wa  ヲ o   ン n',
          ],
        },
      },
      { phrase: { text: 'ホテル', say: 'hoteru · hoh-teh-roo', means: 'hotel (ho-te-ru, three beats)' } },
      { say: 'Ho, te, ru. Three beats, said evenly. Katakana words are just Japanese beats, so English words come out slightly different: “hotel” becomes hoteru.' },
      { speak: { text: 'ホテル', say: 'hoteru · hoh-teh-roo', means: 'hotel' } },
      {
        say: 'The two little marks work as they did in hiragana. Two dots voice a sound: カ becomes ガ. A small circle turns ハ into パ.',
        board: {
          title: 'Marks, the long dash and small letters',
          lines: [
            'カ → ガ ga   サ → ザ za   タ → ダ da   ハ → バ ba / パ pa',
            'ー long dash: コーヒー kōhī, ケーキ kēki',
            'ッ small tsu holds a beat: ベッド beddo, コップ koppu',
            'ャ ュ ョ blend: シャワー shawā, ジュース jūsu',
          ],
        },
      },
      { say: 'Here is the big difference from hiragana. A long vowel is not written with an extra vowel letter. It is a dash: ー. Koo-hii becomes コーヒー.' },
      { phrase: { text: 'コーヒー', say: 'kōhī · koh-hee', means: 'coffee (four beats: ko-o-hi-i)' } },
      {
        check: {
          ask: 'How many beats are in コーヒー, kōhī? Each ー adds one beat.',
          replies: ['Two', 'Three', 'Four'],
          right: 2,
          why: 'コ (ko), ー (o), ヒ (hi), ー (i): four beats. A dash is a full beat of the vowel before it, not a quick tail.',
        },
      },
      { speak: { text: 'コーヒー', say: 'kōhī · koh-hee', means: 'coffee' } },
      { say: 'Small ッ is the same as in hiragana: a held silent beat before the next sound. Bed becomes ベッド, beddo: be, hold, do. Cup is コップ, koppu.' },
      {
        check: {
          ask: 'How do you read ベッド, “bed”?',
          replies: ['bedo', 'bēdo', 'beddo', 'betsudo'],
          right: 2,
          why: 'ベ be, small ッ holds the d for a silent beat, ド do: beddo. Romaji shows the held beat by doubling the consonant.',
        },
      },
      {
        say: 'Now the look-alikes. Four letters trip up every student: シ and ツ, and ソ and ン. Learn one trick and they stop being a problem.',
        board: {
          title: 'The look-alikes',
          lines: [
            'シ shi and ン n — strokes lie flat; long stroke sweeps UP',
            'ツ tsu and ソ so — strokes stand up; long stroke sweeps DOWN',
            'ツナ  tsuna — tuna  (ツ, then ナ)',
            'Trace each one slowly, ten times',
          ],
        },
      },
      { say: 'Say it this way: shi and n lie down; tsu and so stand up. If it is ever unclear, the word around it tells you. Context never lies.' },
      // lab one: the calligraphy desk
      {
        lab: {
          title: 'Katakana at the calligraphy desk',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has brushes and practice grids ready. We will write the look-alikes, then your name.',
          steps: [
            { do: 'Take a brush and kneel at the desk', see: 'Haruka lays out a grid of squares. “ゆっくり、ゆっくり。” — slowly, slowly. She dips her brush and paints a perfect シ.' },
            {
              do: 'She paints two letters and asks which is ツ',
              ask: 'Which description fits ツ, “tsu”?',
              replies: ['Strokes lie flat; the long stroke sweeps up', 'Strokes stand up; the long stroke sweeps down', 'One short stroke and a long vertical'],
              right: 1,
              why: 'ツ stands up: two steep dashes, and the long stroke sweeps down. The flat ones with an upward sweep are シ and ン.',
            },
            { do: 'Write ツナ, tsuna, on your grid', see: 'Two squares, two letters. Haruka nods: the ツ stands tall, and the ナ is two crossing strokes. She tells you to lift the brush quickly at the end of each stroke.' },
            { do: 'Ask her to write サム, Samu', see: 'She writes サ, then ム, and says: “さむ — Samu.” The name Sam has to become two clean Japanese beats.' },
            {
              do: 'Now read her sign: ケーキ',
              ask: 'She holds up a card that reads ケーキ. What is it?',
              replies: ['kēki — cake', 'koki — a hobby', 'keiki — a plan'],
              right: 0,
              why: 'ケ ke, ー (long e), キ ki: kēki, cake. The dash stretches the e for a second beat.',
            },
          ],
          record: 'Write three borrowed words you now know how to read, in katakana, then in romaji.',
          after: 'Katakana is the fastest script to learn. Once the shapes click, half the signs on a Japanese street are suddenly readable.',
        },
      },
      {
        say: 'Now your name. Japanese needs a vowel after almost every consonant, so foreign names grow slightly: Sam is サム, samu. Tom is トム.',
        board: {
          title: 'Names in katakana',
          lines: [
            'サム  Samu — Sam        トム  Tomu — Tom',
            'ベン  Ben — Ben         マイク  Maiku — Mike',
            'ケイト  Keito — Kate     リサ  Risa — Lisa',
            'アンナ  Anna — Anna     ジョン  Jon — John',
            'アレックス  Arekkusu — Alex',
          ],
        },
      },
      { say: 'There is no “l” in Japanese. Both “l” and “r” use the ra row, so Lisa is リサ, risa. Match the sound, not the spelling.' },
      { phrase: { text: 'ケーキ', say: 'kēki · keh-kee', means: 'cake' } },
      { phrase: { text: 'わたしは サム です', say: 'watashi wa Samu desu · wah-tah-shee wah sah-moo dess', means: 'I am Sam' } },
      { speak: { text: 'わたしは サム です', say: 'watashi wa Samu desu · wah-tah-shee wah sah-moo dess', means: 'I am Sam' } },
      { translate: { ask: 'Write in katakana (romaji is fine): coffee', accept: ['コーヒー', 'kōhī', 'kohi', 'kohii', 'koohii'], hint: 'ko, a dash, hi, a dash' } },
      { translate: { ask: 'Write in katakana (romaji is fine): hotel', accept: ['ホテル', 'hoteru'], hint: 'ho + te + ru' } },
      { translate: { ask: 'Write in katakana (romaji is fine): Tom', accept: ['トム', 'tomu'], hint: 'to + mu' } },
      {
        listen: {
          text: 'テニス',
          ask: 'Which sport did you hear?',
          replies: ['Soccer', 'Tennis', 'Baseball'],
          right: 1,
          why: 'テ te, ニ ni, ス su: tenisu, tennis. The final u is nearly silent, so it sounds like “tenis”.',
        },
      },
      {
        check: {
          ask: 'You see スーパー on a sign. Which word is it?',
          replies: ['A bank', 'A supermarket', 'A school'],
          right: 1,
          why: 'ス su, ー long u, パ pa, ー long a: sūpā — “super”, short for supermarket. Read the dashes as long vowels and the English shows through.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own first name in katakana, as Japanese beats. Then write two borrowed words from your day.',
          example: 'サム (Samu) · コーヒー (kōhī) · スマホ (sumaho, smartphone)',
        },
      },
      { say: 'That is the hard part done: you now have both scripts. Over the next weeks, read every katakana word you see. It is the best practice there is.' },
    ],
    recap: [
      'Katakana writes the same 46 sounds as hiragana. It is for borrowed words, foreign names and emphasis.',
      'The two dots and the small circle work as before. A dash ー holds a vowel for one extra beat, and small ッ holds a consonant.',
      'シ and ン lie flat and sweep up; ツ and ソ stand up and sweep down. Context helps.',
      'A name becomes Japanese beats: Sam is サム, Lisa is リサ. L and r share the ra row.',
    ],
    words: [
      { term: 'コーヒー (kōhī)', means: 'coffee', say: 'koh-hee' },
      { term: 'ホテル (hoteru)', means: 'hotel', say: 'hoh-teh-roo' },
      { term: 'テニス (tenisu)', means: 'tennis', say: 'teh-nee-soo' },
      { term: 'タクシー (takushī)', means: 'taxi', say: 'tah-koo-shee' },
      { term: 'ケーキ (kēki)', means: 'cake', say: 'keh-kee' },
      { term: 'ラーメン (rāmen)', means: 'ramen noodles', say: 'rah-men' },
      { term: 'ベッド (beddo)', means: 'bed', say: 'bed-doh' },
      { term: 'スーパー (sūpā)', means: 'supermarket', say: 'soo-pah' },
      { term: 'サム (Samu)', means: 'Sam (a name)', say: 'sah-moo' },
      { term: 'スマホ (sumaho)', means: 'smartphone', say: 'soo-mah-hoh' },
    ],
    homework: {
      deed: 'Find and read ten katakana words in real life',
      how: 'Look at a menu, a snack wrapper, a store website or your phone’s apps. Find ten katakana words (the Japanese pages of any big brand have plenty), read each aloud, and write it in romaji. Then write your own name in katakana and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn102-2',
    title: 'Your day in verbs: -masu, -masen and the particle “o”',
    minutes: 14,
    goals: [
      'Say what you do with a -masu verb, and say what you don’t with -masen',
      'Mark the thing acted on with を (o) and a destination with に (ni)',
      'Say where you do something with で (de), and ask the question with か',
    ],
    steps: [
      {
        say: 'Time to talk about your day. In Japanese the verb comes last, always. “I coffee drink.” Hold on to that and the rest is easy.',
        board: {
          title: 'The verb goes last',
          lines: [
            'English:  I  drink  coffee.',
            'Japanese: わたしは  コーヒーを  のみます。',
            '          watashi wa  kōhī o  nomimasu.',
            'The verb ends the sentence',
          ],
        },
      },
      { say: 'The ending ます, masu, makes a verb polite. It is also present and future: nomimasu is “I drink” or “I will drink.” Context tells you which.' },
      {
        say: 'First group of verbs, for the table. These are the ones you will hear all day in a kitchen, a café or a noodle shop.',
        board: {
          title: 'Everyday verbs, part 1',
          lines: [
            'たべます  tabemasu — eat',
            'のみます  nomimasu — drink',
            'みます  mimasu — look at; watch',
            'ききます  kikimasu — listen to; hear',
            'よみます  yomimasu — read',
          ],
        },
      },
      { phrase: { text: 'コーヒーを のみます', say: 'kōhī o nomimasu · koh-hee oh noh-mee-mahss', means: 'I drink coffee' } },
      {
        say: 'Meet the particle を. It is written wo but said “o”, and it marks what the verb acts on: coffee is what you drink. It comes right after that word.',
        board: {
          title: 'を o — the thing acted on',
          lines: [
            'コーヒー を のみます — drink coffee',
            'パン を たべます — eat bread',
            'テレビ を みます — watch TV',
            'おんがく を ききます — listen to music',
          ],
        },
      },
      { speak: { text: 'コーヒーを のみます', say: 'kōhī o nomimasu · koh-hee oh noh-mee-mahss', means: 'I drink coffee' } },
      { phrase: { text: 'パンを たべます', say: 'pan o tabemasu · pahn oh tah-beh-mahss', means: 'I eat bread' } },
      {
        check: {
          ask: 'Which one means “I watch TV”?',
          replies: ['テレビを ききます', 'テレビを みます', 'テレビを よみます', 'テレビを たべます'],
          right: 1,
          why: 'Mimasu is look at, watch. Kikimasu is for listening, yomimasu for reading. You watch TV, so terebi o mimasu.',
        },
      },
      {
        say: 'Now to say what you do not do, change ます to ません, masen. Tabemasu becomes tabemasen: “I do not eat,” or “I will not eat.”',
        board: {
          title: '-masu and -masen',
          lines: [
            'のみます  nomimasu — I drink',
            'のみません  nomimasen — I don’t drink',
            'コーヒーを のみません — I don’t drink coffee',
            'のみますか。 — Do you drink?',
            'はい、のみます。 / いいえ、のみません。',
          ],
        },
      },
      { speak: { text: 'コーヒーを のみません', say: 'kōhī o nomimasen · koh-hee oh noh-mee-mah-sen', means: 'I don’t drink coffee' } },
      {
        say: 'For a question, add か at the end, as you did in the first class. Your voice rises a little. Answer はい for yes or いいえ for no, then repeat the verb.',
      },
      { say: 'Second group, movement and routine: いきます ikimasu, go. きます kimasu, come. かえります kaerimasu, go home. ねます nemasu, sleep. おきます okimasu, get up.' },
      { say: 'Kaerimasu means to go back to where you belong, so it is home, never just any place. And ikimasu goes away from you, kimasu comes toward you.' },
      {
        say: 'Destinations take に, ni. You are going to a place, and ni points at it: がっこうに いきます, “I go to school.” Many people also write へ, said e. Both are fine.',
        board: {
          title: 'に ni — where you go',
          lines: [
            'がっこう に いきます — I go to school',
            'うち に かえります — I go home',
            'カフェ に いきます — I go to a café',
            'ここに きます — I come here',
          ],
        },
      },
      { phrase: { text: 'がっこうに いきます', say: 'gakkō ni ikimasu · gahk-koh nee ee-kee-mahss', means: 'I go to school' } },
      { phrase: { text: 'うちで テレビを みます', say: 'uchi de terebi o mimasu · oo-chee deh teh-reh-bee oh mee-mahss', means: 'I watch TV at home' } },
      { speak: { text: 'うちに かえります', say: 'uchi ni kaerimasu · oo-chee nee kah-eh-ree-mahss', means: 'I go home' } },
      {
        say: 'Third little particle: で, de. It marks the place where an action happens. Not where you are going — where you do the thing.',
        board: {
          title: 'で de — where you do it',
          lines: [
            'カフェ で コーヒーを のみます — drink coffee at a café',
            'うち で テレビを みます — watch TV at home',
            'としょかん で よみます — read at the library',
            'ni = destination · de = where it happens',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence means “I eat at the restaurant”?',
          replies: ['レストランに たべます', 'レストランで たべます', 'レストランを たべます'],
          right: 1,
          why: 'The restaurant is where the eating happens, so で: resutoran de tabemasu. に would mean going to it, and を would mean eating the restaurant!',
        },
      },
      { say: 'Add color with frequency words, before the verb: いつも itsumo, always. よく yoku, often. ときどき tokidoki, sometimes. まいあさ maiasa, every morning.' },
      { say: 'And あまり amari, “not very often”, always goes with a negative: あまり のみません, I don’t drink much. It is a gentle way to say almost never.' },
      // lab two: the noodle counter
      {
        lab: {
          title: 'Ordering your day at the noodle counter',
          at: 2,
          intro: 'Go to the noodle counter. Daigo is making lunch, and he is curious about your day. Answer in Japanese, verb last.',
          steps: [
            { do: 'Sit at the counter and nod to Daigo', see: 'Daigo slides a glass of water over. “まいにち ラーメンを たべますか。” — Do you eat ramen every day?' },
            {
              do: 'You don’t. Answer him politely',
              ask: 'How do you say you do not eat it every day?',
              replies: ['はい、たべます。', 'いいえ、たべません。', 'いいえ、ききます。'],
              right: 1,
              why: 'Iie, tabemasen: no, I don’t. The verb ends in masen for no, and you repeat the verb he asked about.',
            },
            { do: 'He asks the next question', see: 'Daigo laughs: “なにを のみますか。” Nani o nomimasu ka? — What do you drink? It is the same pattern with なに, “what,” in the place of the thing.' },
            {
              do: 'You love green tea. Answer him',
              ask: 'Which sentence says “I drink tea”?',
              replies: ['おちゃで のみます', 'おちゃを のみます', 'おちゃに のみます'],
              right: 1,
              why: 'Tea is what you drink, the thing the verb acts on: ocha o nomimasu. で and に do not mark the thing itself.',
            },
            {
              do: 'He asks where you usually have it',
              ask: 'Say “I drink it at home.” Which is right?',
              replies: ['うちに のみます', 'うちで のみます', 'うちを のみます'],
              right: 1,
              why: 'Home is where you drink it, so で: uchi de nomimasu. With a verb like drink, で marks the place.',
            },
            { do: 'Take your noodles and say いただきます', see: 'Daigo bows. “どうぞ。” Dōzo — please. A good day of verbs, and you spoke every one of them.' },
          ],
          record: 'Write three sentences about what you eat, drink or watch in a day: thing + を + verb.',
          after: 'Every Japanese sentence about daily life is built from these few pieces. Practice them with every verb you meet.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I eat bread', accept: ['パンを たべます', 'パンをたべます', 'pan o tabemasu', 'pan wo tabemasu'], hint: 'pan … tabemasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I go to school', accept: ['がっこうに いきます', 'がっこうへ いきます', 'gakkō ni ikimasu', 'gakkou ni ikimasu', 'gakkō e ikimasu', 'gakkou e ikimasu'], hint: 'gakkō … ikimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I don’t drink coffee', accept: ['コーヒーを のみません', 'コーヒーをのみません', 'kōhī o nomimasen', 'kohi o nomimasen', 'kohii o nomimasen', 'koohii o nomimasen', 'kōhī wo nomimasen'], hint: 'kōhī o … -masen' } },
      {
        listen: {
          text: 'おんがくを ききます',
          ask: 'What does she do?',
          replies: ['She reads a book', 'She listens to music', 'She watches TV'],
          right: 1,
          why: 'Ongaku is music, o marks it as the thing, and kikimasu is listen: she listens to music.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four sentences about your own day with -masu or -masen. Use を at least twice and で once.',
          example: 'まいあさ コーヒーを のみます。 うちで テレビを みます。 がっこうに いきます。 あまり パンを たべません。',
        },
      },
      { say: 'A day in verbs. Now you can say what you do, what you don’t, and where. In the next lesson you add the time.' },
    ],
    recap: [
      'The verb comes last, and ます makes it polite. It covers “I do,” “I will do” and “I do regularly.”',
      'ません is the negative: tabemasu, tabemasen. Add か to ask a question.',
      'を marks what the verb acts on. に marks where you go. で marks where you do it.',
      'Frequency words go before the verb: いつも, よく, ときどき, あまり (with a negative).',
    ],
    words: [
      { term: 'たべます (tabemasu)', means: 'eat', say: 'tah-beh-mahss' },
      { term: 'のみます (nomimasu)', means: 'drink', say: 'noh-mee-mahss' },
      { term: 'みます (mimasu)', means: 'look at; watch', say: 'mee-mahss' },
      { term: 'ききます (kikimasu)', means: 'listen to; hear', say: 'kee-kee-mahss' },
      { term: 'よみます (yomimasu)', means: 'read', say: 'yoh-mee-mahss' },
      { term: 'いきます (ikimasu)', means: 'go', say: 'ee-kee-mahss' },
      { term: 'かえります (kaerimasu)', means: 'go home; return', say: 'kah-eh-ree-mahss' },
      { term: 'ねます (nemasu)', means: 'sleep; go to bed', say: 'neh-mahss' },
      { term: 'おきます (okimasu)', means: 'get up; wake up', say: 'oh-kee-mahss' },
      { term: 'がっこう (gakkō)', means: 'school', say: 'gahk-koh' },
      { term: 'うち (uchi)', means: 'home; house', say: 'oo-chee' },
      { term: 'なにを (nani o)', means: 'what (as the thing acted on)', say: 'nah-nee oh' },
    ],
    homework: {
      deed: 'Describe your day in five Japanese -masu sentences',
      how: 'Write five true sentences about a normal day: two with を (a food or a show), one with に (a place you go), one with で (where you do something), one negative with ません. Read them aloud. Then ask a friend or yourself, “なにを のみますか。” and answer aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn102-3',
    title: 'Clock times and days: “nanji”, “ni”, “kara … made”',
    minutes: 14,
    goals: [
      'Tell the time on the hour and the half hour, and ask “Nanji desu ka?”',
      'Say when you do something with the particle に, and a span with から … まで',
      'Name the seven days of the week and ask “Nan-yōbi desu ka?”',
    ],
    steps: [
      {
        say: 'Last time you learned what you do. Today you learn when. Time is simple in Japanese: a number plus じ, ji. Seven o’clock is “seven ji.”',
        board: {
          title: 'Hours: number + じ (ji)',
          lines: [
            '1 いち  2 に  3 さん  4 よん  5 ご  6 ろく',
            '7 なな  8 はち  9 きゅう  10 じゅう',
            '11 じゅういち   12 じゅうに',
            'Three hours are special: 4 よじ · 7 しちじ · 9 くじ',
          ],
        },
      },
      { say: 'Counting past twelve and up to ten thousand comes in the next class. For now, you need one to twelve for the clock.' },
      { say: 'Say them aloud as you read down the board, once with the plain numbers and once adding じ. The sound of the hour is what you will hear in real life.' },
      { say: 'Three hours are irregular. Four o’clock is よじ, yoji, not “yon ji.” Seven is しちじ, shichiji, and nine is くじ, kuji.' },
      { phrase: { text: 'いま さんじ です', say: 'ima sanji desu · ee-mah sahn-jee dess', means: 'It is three o’clock now' } },
      {
        check: {
          ask: 'How do you say “4:00”?',
          replies: ['よんじ', 'しじ', 'よじ', 'ししじ'],
          right: 2,
          why: 'Four o’clock is yoji: the number yon drops its n before ji. It is never yonji or shiji. Seven and nine are irregular too. The other hours use the plain number: sanji, goji.',
        },
      },
      {
        say: 'For the half hour add はん, han. 3:30 is さんじはん. For other minutes, say the number and ふん or ぷん: ごふん is five minutes.',
        board: {
          title: 'Half hours and minutes',
          lines: [
            'さんじ はん  sanji han — 3:30',
            'ごふん  gofun — 5 minutes',
            'じゅっぷん  juppun — 10 minutes',
            'じゅうごふん  jūgofun — 15 minutes',
            'しちじ じゅうごふん  — 7:15',
          ],
        },
      },
      { say: 'Minutes end in ふん or ぷん, and it changes with the number. ごふん is “gofun”, じゅっぷん is “juppun”. Learn each as one sound, and it comes quickly.' },
      { speak: { text: 'いま くじ はん です', say: 'ima kuji han desu · ee-mah koo-jee hahn dess', means: 'It is 9:30 now' } },
      {
        say: 'Add ごぜん, gozen, for a.m. and ごご, gogo, for p.m. They come before the hour. Ask the time with なんじ, nanji: “What time?”',
        board: {
          title: 'a.m., p.m. and asking',
          lines: [
            'ごぜん  gozen — a.m.',
            'ごご  gogo — p.m.',
            'ごご にじ  — 2 p.m.',
            'いま なんじ ですか。  — What time is it now?',
            'いま ごぜん はちじ です。',
          ],
        },
      },
      { phrase: { text: 'いま なんじ ですか', say: 'ima nanji desu ka · ee-mah nahn-jee dess kah', means: 'What time is it now?' } },
      // lab: the demonstration table, a clock
      {
        lab: {
          title: 'Reading the clock at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have a brass clock here with moving hands. Read the hour aloud, in Japanese.',
          steps: [
            { do: 'Look at the clock and set it to 9:00', see: 'The hour hand points at nine. Ima ... kuji desu: remember, nine is くじ.' },
            {
              do: 'Set the clock to 4:00',
              ask: 'How do you read it?',
              replies: ['よじ', 'よんじ', 'しじ'],
              right: 0,
              why: 'Four o’clock is yoji. It is one of the three irregular hours, with seven and nine.',
            },
            {
              do: 'Set the clock to 7:30',
              ask: 'How do you say it?',
              replies: ['しじ はん', 'しちじ はん', 'しちじ ふん'],
              right: 1,
              why: 'Seven o’clock is shichiji, and 30 minutes is han: shichiji han. (You will also hear nanaji, but learn shichiji first.) Shiji is not a word for seven, and ふん counts minutes, not a half hour.',
            },
            { do: 'Set it to 2:15 and add ごご', see: 'ごご にじ じゅうごふん. “Gogo niji jūgofun.” Two fifteen in the afternoon. Say it twice, keeping the beats even.' },
            {
              do: 'Set it to 6:05 in the morning',
              ask: 'Which is right?',
              replies: ['ごぜん ろくじ ごふん', 'ごご ろくじ ごふん', 'ごぜん ろくじ はん'],
              right: 0,
              why: 'Six, a.m.: gozen rokuji, then five minutes: gofun. Gogo is for p.m., and han would be half past.',
            },
          ],
          record: 'Write your usual wake-up time and bedtime in Japanese, with gozen or gogo.',
          after: 'Do this with a real clock for a week and the hours become automatic. Telling time is the most used Japanese in daily life.',
        },
      },
      {
        say: 'To say when you do something, put に, ni, right after the time. Rokuji ni okimasu: “I get up at six.” Ni is the “at” of time.',
        board: {
          title: 'に ni — at what time',
          lines: [
            'ろくじ に おきます — I get up at 6',
            'しちじはん に あさごはんを たべます',
            'ごご ごじ に うちに かえります',
            'なんじ に おきますか。 — What time do you get up?',
          ],
        },
      },
      { phrase: { text: 'ろくじに おきます', say: 'rokuji ni okimasu · roh-koo-jee nee oh-kee-mahss', means: 'I get up at six' } },
      { speak: { text: 'ろくじはんに おきます', say: 'rokuji han ni okimasu · roh-koo-jee hahn nee oh-kee-mahss', means: 'I get up at six thirty' } },
      {
        check: {
          ask: 'How do you say “I go to school at 8:00”?',
          replies: ['はちじを がっこうに いきます', 'はちじに がっこうに いきます', 'はちじで がっこうに いきます'],
          right: 1,
          why: 'A time point takes に: hachiji ni gakkō ni ikimasu. The second に is the destination, the first one is the time.',
        },
      },
      {
        say: 'Now the seven days. Each is named for something in nature: sun, moon, fire, water, wood, metal and earth. You will see why in the kanji lesson.',
        board: {
          title: 'The days of the week',
          lines: [
            'にちようび Sun · げつようび Mon · かようび Tue',
            'すいようび Wed · もくようび Thu',
            'きんようび Fri · どようび Sat',
            'なんようび ですか。 — What day is it?',
            'きょうは もくようび です。 — Today is Thursday.',
          ],
        },
      },
      { phrase: { text: 'きょうは げつようび です', say: 'kyō wa getsuyōbi desu · kyoh wah geh-tsoo-yoh-bee dess', means: 'Today is Monday' } },
      { speak: { text: 'きんようび', say: 'kinyōbi · keen-yoh-bee', means: 'Friday' } },
      {
        say: 'And to show a span, use から and まで. から is “from”, まで is “until”. Both come after the time or day, in the same order as in English.',
        board: {
          title: 'から kara · まで made',
          lines: [
            'くじ から ごじ まで — from 9 to 5',
            'げつようび から きんようび まで',
            'がっこうは くじから ごじまで です。',
            'Not the same as に: this is a stretch, not a moment',
          ],
        },
      },
      { say: 'Use ni for a point in time. Use kara … made for a stretch of it. “School is from nine to five” has no に at all.' },
      {
        check: {
          ask: 'The shop is open Monday to Friday. Which one says it?',
          replies: ['げつようびに きんようびまで', 'げつようびから きんようびまで', 'げつようびを きんようびで'],
          right: 1,
          why: 'From … until is kara … made: getsuyōbi kara kinyōbi made. Ni marks a single moment, not the start of a stretch.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I get up at seven', accept: ['しちじに おきます', 'ななじに おきます', 'shichiji ni okimasu', 'nanaji ni okimasu'], hint: 'shichiji … okimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): It is 3:30', accept: ['さんじ はん です', 'いま さんじ はん です', 'sanji han desu', 'ima sanji han desu'], hint: 'sanji … desu' } },
      {
        listen: {
          text: 'きょうは すいようび です',
          ask: 'Which day did you hear?',
          replies: ['Monday', 'Wednesday', 'Friday'],
          right: 1,
          why: 'Sui is water: suiyōbi, “water day,” Wednesday. Getsu (moon) is Monday and kin (metal) is Friday.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own schedule in Japanese: when you get up, when you eat lunch, and the days you work or study.',
          example: 'ろくじに おきます。 じゅうにじに ひるごはんを たべます。 げつようびから きんようびまで がっこうに いきます。',
        },
      },
      { say: 'Clock, calendar, ni and kara made. You can now plan a day, a week and a meeting. That’s a big step toward using Japanese for real.' },
    ],
    recap: [
      'Hours are number + じ. Four, seven and nine are irregular: よじ, しちじ, くじ. Half past is はん.',
      'ごぜん is a.m. and ごご is p.m., before the hour. Ask the time with なんじ.',
      'に marks a moment (rokuji ni okimasu). から … まで marks a stretch (kuji kara goji made).',
      'The days: にち, げつ, か, すい, もく, きん, ど — each followed by ようび.',
    ],
    words: [
      { term: 'じ (ji)', means: 'o’clock; hour', say: 'jee' },
      { term: 'はん (han)', means: 'half past', say: 'hahn' },
      { term: 'ふん／ぷん (fun, pun)', means: 'minute', say: 'foon, poon' },
      { term: 'ごぜん (gozen)', means: 'a.m.', say: 'goh-zen' },
      { term: 'ごご (gogo)', means: 'p.m.', say: 'goh-goh' },
      { term: 'なんじ (nanji)', means: 'what time', say: 'nahn-jee' },
      { term: 'いま (ima)', means: 'now', say: 'ee-mah' },
      { term: 'に (ni)', means: 'at (a time); to (a place)', say: 'nee' },
      { term: 'から (kara)', means: 'from', say: 'kah-rah' },
      { term: 'まで (made)', means: 'until; to', say: 'mah-deh' },
      { term: 'きょう (kyō)', means: 'today', say: 'kyoh' },
      { term: 'ようび (yōbi)', means: 'day of the week', say: 'yoh-bee' },
      { term: 'あさごはん (asagohan)', means: 'breakfast', say: 'ah-sah-goh-hahn' },
      { term: 'ひるごはん (hirugohan)', means: 'lunch', say: 'hee-roo-goh-hahn' },
    ],
    homework: {
      deed: 'Write your weekly schedule in Japanese and say it aloud',
      how: 'On paper, write your real schedule for one week: the time you get up, a meal, and what you do on each weekday, using ni and kara made. Say it aloud. Then check the clock on your phone every hour for a day and say the time in Japanese each time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn102-4',
    title: 'Describing and liking: “oishii”, “kirei”, “suki desu”',
    minutes: 14,
    goals: [
      'Describe things with an い adjective (oishii) and a な adjective (kirei)',
      'Say a thing is not so, with くない and じゃ ないです',
      'Say what you like with が すき です, and ask “なにが すきですか”',
    ],
    steps: [
      {
        say: 'Today you learn to describe things and to say what you like. Two kinds of describing word. Both are easy once you spot the difference.',
        board: {
          title: 'Two kinds of adjectives',
          lines: [
            'い adjectives end in い: おいしい oishii',
            'な adjectives don’t: きれい kirei',
            'Both work with です: おいしい です',
          ],
        },
      },
      { say: 'Start with the い kind. Their dictionary form ends in い, and they stand alone before です: ラーメンは おいしい です, “Ramen is delicious.”' },
      {
        say: 'A handful of the most useful ones. Say them as you read them, and the pattern settles in.',
        board: {
          title: 'い adjectives',
          lines: [
            'おいしい oishii — delicious',
            'あつい atsui — hot    つめたい tsumetai — cold',
            'おおきい ōkii — big    ちいさい chiisai — small',
            'たかい takai — expensive (also tall)    やすい yasui — cheap',
            'あたらしい atarashii — new    ふるい furui — old',
          ],
        },
      },
      { phrase: { text: 'ラーメンは おいしい です', say: 'rāmen wa oishii desu · rah-men wah oy-shee dess', means: 'The ramen is delicious' } },
      { speak: { text: 'ラーメンは おいしい です', say: 'rāmen wa oishii desu · rah-men wah oy-shee dess', means: 'The ramen is delicious' } },
      { say: 'To put an い adjective in front of a noun, just put it there. Nothing changes. おいしい ラーメン is “delicious ramen”.' },
      { say: 'Notice the order: what you are talking about first, then the description, then です. Name the thing, then say what it is like.' },
      {
        say: 'Now the な kind. Kirei is “pretty” or “clean”. A な adjective also stands alone before です. The な only appears when it comes before a noun.',
        board: {
          title: 'な adjectives',
          lines: [
            'きれい kirei — pretty; clean',
            'しずか shizuka — quiet',
            'にぎやか nigiyaka — lively',
            'ゆうめい yūmei — famous',
            'きれい です / きれいな まち — a pretty town',
          ],
        },
      },
      { phrase: { text: 'きれいな まち です', say: 'kirei na machi desu · kee-reh-ee nah mah-chee dess', means: 'It is a pretty town' } },
      {
        check: {
          ask: 'Which means “a quiet park”?',
          replies: ['しずかい こうえん', 'しずか こうえん', 'しずかな こうえん'],
          right: 2,
          why: 'Shizuka is a な adjective, so it needs な before the noun: shizuka na kōen. い adjectives like ōkii never use な.',
        },
      },
      {
        say: 'To say something is not so: drop the い and add くない for an い adjective. Oishii becomes oishikunai desu: “It is not delicious.”',
        board: {
          title: 'Saying “it isn’t”',
          lines: [
            'おいしい → おいしくない です — not delicious',
            'たかい → たかくない です — not expensive',
            'きれい → きれいじゃ ないです — not pretty',
            'しずか → しずかじゃ ありません — not quiet',
            'Both polite endings are fine',
          ],
        },
      },
      { say: 'For a な adjective add じゃ ないです, or the slightly more formal じゃ ありません. Either way is polite and either way is correct.' },
      { phrase: { text: 'あまり たかくない です', say: 'amari takakunai desu · ah-mah-ree tah-kah-koo-nye dess', means: 'It is not very expensive' } },
      { speak: { text: 'あまり たかくない です', say: 'amari takakunai desu · ah-mah-ree tah-kah-koo-nye dess', means: 'It is not very expensive' } },
      {
        say: 'Now the thing you will say most: what you like. すき, suki, means “liked”. And here is the surprise. The thing liked takes が, ga, not を.',
        board: {
          title: 'が すき です',
          lines: [
            'コーヒー が すき です — I like coffee',
            'テニス が すき です — I like tennis',
            'なに が すき ですか。 — What do you like?',
            'とても すき です — I like it very much',
          ],
        },
      },
      { say: 'Suki is not a verb. It is a な adjective: “coffee is liked, by me.” That is why the thing gets が and why it takes じゃ ないです for the negative.' },
      { phrase: { text: 'コーヒーが すき です', say: 'kōhī ga suki desu · koh-hee gah skee dess', means: 'I like coffee' } },
      { speak: { text: 'テニスが すき です', say: 'tenisu ga suki desu · teh-nee-soo gah skee dess', means: 'I like tennis' } },
      { say: 'Hear how the u in suki nearly vanishes: “ski”. And for “not much,” あまり すき じゃ ないです is the polite way to say you dislike something.' },
      {
        check: {
          ask: 'You like soccer. Which sentence is right?',
          replies: ['サッカーを すき です', 'サッカーが すき です', 'サッカーに すき です', 'サッカーで すき です'],
          right: 1,
          why: 'The thing liked takes が: sakkā ga suki desu. Suki is an adjective, not an action verb, so を is wrong here.',
        },
      },
      // lab: the noodle counter
      {
        lab: {
          title: 'Tasting at the noodle counter',
          at: 2,
          intro: 'Back to the noodle counter. Daigo has a new bowl for you to taste, and he wants your honest opinion. Answer in Japanese.',
          steps: [
            { do: 'Pick up the bowl, and take a taste', see: 'It is very hot. Daigo grins: “あついですよ！ だいじょうぶ ですか。” — It is hot! Are you all right?' },
            {
              do: 'It is far too hot. Say so',
              ask: 'Which word says “hot” for a bowl of soup?',
              replies: ['つめたい', 'あつい', 'ちいさい'],
              right: 1,
              why: 'Atsui is hot. Tsumetai is cold, chiisai is small. The soup is hot, so atsui desu.',
            },
            { do: 'Wait a little, then taste it again', see: 'The broth is rich and salty. “どうですか。” Daigo asks: How is it? Dō desu ka? Time to give him your verdict.' },
            {
              do: 'You love it. Tell him',
              ask: 'Which sentence says it is delicious?',
              replies: ['おいしい です', 'おいしくない です', 'おいしいな です'],
              right: 0,
              why: 'Oishii desu. An い adjective needs nothing added before です. Oishikunai is the negative, and な never joins an い adjective.',
            },
            {
              do: 'He asks about a second bowl',
              ask: 'Daigo asks, “ラーメンが すきですか。” You like it a lot. Answer?',
              replies: ['はい、とても すき です。', 'いいえ、すきじゃ ないです。', 'はい、ラーメンを すき です。'],
              right: 0,
              why: 'Hai, totemo suki desu: yes, I like it very much. Totemo means “very”, and you do not need to repeat the noun.',
            },
          ],
          record: 'Write three sentences about foods you like or dislike, with おいしい, すき and a negative.',
          after: 'Liking and describing: you now have the words people use all day to share opinions. Notice how few words it takes.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I like tennis', accept: ['テニスが すき です', 'テニスがすきです', 'tenisu ga suki desu'], hint: 'tenisu … suki desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The coffee is delicious', accept: ['コーヒーは おいしい です', 'コーヒーはおいしいです', 'kōhī wa oishii desu', 'kohi wa oishii desu', 'kohii wa oishii desu', 'koohii wa oishii desu'], hint: 'kōhī wa … desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): It is not expensive', accept: ['たかくない です', 'たかくないです', 'takakunai desu', 'たかくありません', 'takakuarimasen', 'takaku arimasen'], hint: 'takaku… desu' } },
      {
        listen: {
          text: 'この まちは きれい です',
          ask: 'What did you hear?',
          replies: ['This town is pretty', 'This town is expensive', 'This town is quiet'],
          right: 0,
          why: 'Kono machi wa kirei desu: “this town is pretty”. Kirei can also mean clean. Context tells you which.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write five things you like and one you do not, in Japanese, using が すき and an adjective with it.',
          example: 'テニスが すきです。 コーヒーが とても すきです。 ラーメンは おいしい です。 あつい コーヒーは すき じゃ ないです。',
        },
      },
      { say: 'You now read two alphabets, talk through a day, tell time and give your opinion. Next class you shop, order and meet your first kanji.' },
    ],
    recap: [
      'い adjectives end in い and need nothing added: おいしい です. Their negative is くない: おいしくない です.',
      'な adjectives need な before a noun (きれいな まち) and じゃ ないです for the negative.',
      'Say what you like with が すき です. The thing liked takes が, not を.',
      'とても is “very” and あまり (with a negative) is “not very”: a polite way to say you don’t care for it.',
    ],
    words: [
      { term: 'おいしい (oishii)', means: 'delicious', say: 'oy-shee' },
      { term: 'あつい (atsui)', means: 'hot', say: 'ah-tsoo-ee' },
      { term: 'つめたい (tsumetai)', means: 'cold (to the touch)', say: 'tsoo-meh-tye' },
      { term: 'おおきい (ōkii)', means: 'big', say: 'oh-kee' },
      { term: 'ちいさい (chiisai)', means: 'small', say: 'chee-sigh' },
      { term: 'たかい (takai)', means: 'expensive; tall', say: 'tah-kye' },
      { term: 'やすい (yasui)', means: 'cheap', say: 'yah-soo-ee' },
      { term: 'きれい (kirei)', means: 'pretty; clean', say: 'kee-reh-ee' },
      { term: 'しずか (shizuka)', means: 'quiet', say: 'shee-zoo-kah' },
      { term: 'すき (suki)', means: 'liked; to like', say: 'skee' },
      { term: 'とても (totemo)', means: 'very', say: 'toh-teh-moh' },
      { term: 'あまり (amari)', means: 'not very (with a negative)', say: 'ah-mah-ree' },
    ],
    homework: {
      deed: 'Say ten opinions in Japanese about things in your day',
      how: 'Look around you and give ten opinions aloud in Japanese, such as おいしい, あつい, たかい, きれい, すき, or the negative forms. Then write a short description of your favorite meal, with its price in words and what you like about it, in at least four sentences.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You see ホテル on a sign. How do you read it?',
    replies: ['hoteru', 'hotsuru', 'kotelu', 'hōteru'],
    right: 0,
    why: 'ホ ho, テ te, ル ru: hoteru, the hotel. There is no l in Japanese, so the ル stands for the sound.',
  },
  {
    ask: 'Which katakana word means “coffee”?',
    replies: ['コーヒー', 'ケーキ', 'ミルク', 'ビール'],
    right: 0,
    why: 'Kōhī is コーヒー. Kēki is cake, miruku is milk and bīru is beer.',
  },
  {
    ask: 'How does ベッド (bed) show its small ッ in romaji?',
    replies: ['bedo', 'bēdo', 'betsudo', 'beddo'],
    right: 3,
    why: 'Small ッ holds the next consonant for a silent beat, so romaji doubles it: beddo.',
  },
  {
    ask: 'Why is Lisa written リサ (risa) and not with an l?',
    replies: ['Names are always shortened', 'Japanese has no l sound; the ra row stands in for both l and r', 'リ is read li', 'Katakana has no vowels'],
    right: 1,
    why: 'Japanese has one sound for English l and r, and it is written with the ra row, so Lisa is risa.',
  },
  {
    ask: 'In タクシー, takushī, what does the dash ー do?',
    replies: ['Holds the vowel before it for an extra beat', 'Makes the letter before it silent', 'Doubles the next consonant', 'Marks a question'],
    right: 0,
    why: 'The long-vowel dash stretches the vowel before it by one beat: ta-ku-shi-i, four beats.',
  },
  {
    ask: 'Which sentence means “I watch TV at home”?',
    replies: ['うちに テレビを みます', 'うちを テレビで みます', 'うちが テレビを みます', 'うちで テレビを みます'],
    right: 3,
    why: 'Where the action happens takes で, and what you watch takes を: uchi de terebi o mimasu.',
  },
  {
    ask: 'Which says “I do not drink coffee”?',
    replies: ['コーヒーを のみます', 'コーヒーを のみません', 'コーヒーが のみません', 'コーヒーに のみません'],
    right: 1,
    why: 'ません makes the verb negative, and the thing drunk takes を: kōhī o nomimasen.',
  },
  {
    ask: 'It is 4:30 in the afternoon. How do you say the time?',
    replies: ['ごぜん よんじ はん', 'ごご よんじ ごふん', 'ごご よじ はん', 'ごご しじ はん'],
    right: 2,
    why: 'Afternoon is gogo, four o’clock is the irregular yoji, and half past is han: gogo yoji han.',
  },
  {
    ask: 'How do you say “I get up at 6:00”?',
    replies: ['ろくじを おきます', 'ろくじに おきます', 'ろくじで おきます', 'ろくじが おきます'],
    right: 1,
    why: 'A point in time takes に: rokuji ni okimasu.',
  },
  {
    ask: 'Which is correct for “I like tennis”?',
    replies: ['テニスを すき です', 'テニスに すき です', 'テニスで すき です', 'テニスが すき です'],
    right: 3,
    why: 'Suki is an adjective, and the thing liked takes が: tenisu ga suki desu.',
  },
];
