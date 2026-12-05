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
  {
    id: "jpn102-5",
    title: "Katakana practice: new sounds, beats and look-alikes",
    minutes: 14,
    goals: [
      "Read katakana words that use small vowels for foreign sounds, like ファ and ティ",
      "Count a word’s beats correctly, including ッ, ン, ー and the small letters",
      "Tell the look-alike letters apart inside real words, not alone"
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you the letters. This unit makes you quick and sure. Today: speed reading, and the sounds that foreign words need.",
        board: {
          title: "Katakana practice",
          lines: [
            "Goal: read a whole word in one glance",
            "Tools: beats, small letters, context",
            "Warm-up: コンピューター konpyūtā — computer"
          ]
        }
      },
      {
        say: "Some foreign sounds, like fa and ti, are not in older Japanese words. Katakana writes them with a big letter and a small vowel beside it."
      },
      {
        say: "Read the pair as one beat. The small vowel is never a beat of its own, just like the small ャ you already know from シャワー.",
        board: {
          title: "Small vowels for foreign sounds",
          lines: [
            "ファ fa   フィ fi   フェ fe   フォ fo",
            "ティ ti   ディ di   チェ che",
            "シェ she   ジェ je   ウィ wi",
            "ファミレス famiresu — family restaurant"
          ]
        }
      },
      {
        phrase: {
          text: "ファミレス",
          say: "famiresu · fah-mee-reh-soo",
          means: "family restaurant (four beats: fa-mi-re-su)"
        }
      },
      {
        say: "Here is a worked case. The word is チェック. Break it into beats before you say it: チェ, ッ, ク. Chekku: three beats, with the ッ held."
      },
      {
        phrase: {
          text: "チェック",
          say: "chekku · cheh-kkoo",
          means: "check, as in “check the bill” (three beats)"
        }
      },
      {
        check: {
          ask: "How many beats are in チェック, chekku?",
          replies: [
            "Two",
            "Three",
            "Four"
          ],
          right: 1,
          why: "チェ is one beat, small ッ is one, and ク is one: three. The small ェ blends into チ and adds nothing."
        }
      },
      {
        say: "Now you try. Say the beats aloud first, then the whole word. If you hesitate, slow down. Speed comes after accuracy, never before.",
        board: {
          title: "Your turn: read these",
          lines: [
            "メニュー  menyū",
            "フォーク  fōku",
            "コンビニ  konbini",
            "ハンバーガー  hanbāgā",
            "サンドイッチ  sandoitchi"
          ]
        }
      },
      {
        solve: {
          title: "Count the beats",
          prompt: "How many beats are in サンドイッチ (sandoitchi), a sandwich? Each kana is a beat. ッ, ン and ー count. A small ャ ュ ョ ァ ィ ゥ ェ ォ joins the letter before it.",
          answer: 6,
          unit: "beats",
          hints: [
            "Split it into letters: サ, ン, ド, イ, ッ, チ.",
            "None of these is a small vowel or small ャ ュ ョ. Every one is its own beat."
          ],
          solution: "サ (1) ン (2) ド (3) イ (4) ッ (5) チ (6). The small ッ holds a silent beat, so it counts. Six beats.",
          after: "Six. English hears two or three syllables, but Japanese counts every kana."
        }
      },
      {
        speak: {
          text: "サンドイッチ",
          say: "sandoitchi · sahn-doh-ee-chee",
          means: "sandwich"
        }
      },
      {
        say: "The most common mistake is counting a small letter as a beat. メニュー is メ, ニュ, ー: three beats. The small ュ blends into ニ, so it is nyū, not ni-yu."
      },
      {
        speak: {
          text: "メニュー",
          say: "menyū · meh-nyoo",
          means: "menu"
        }
      },
      {
        say: "The second mistake is the look-alikes. Read the whole word, not the single letter. If what you read is nonsense, you have misread a letter.",
        board: {
          title: "Look-alikes in real words",
          lines: [
            "コンビニ konbini — ン n",
            "シャツ shatsu — シ then ツ",
            "ソース sōsu — sauce",
            "ン and シ lie flat · ソ and ツ stand up",
            "A nonsense word means a misread letter"
          ]
        }
      },
      {
        say: "Not every borrowed word is English. パン, bread, is from Portuguese, and アルバイト, a part-time job, is from German. You can read them without knowing that."
      },
      {
        say: "Use the dash as a clue. English hides its long vowels, but katakana shows them. Hold the vowel for the dash, and the word is usually easy to guess."
      },
      {
        say: "Another habit: say the English word in your head. Most katakana words you meet are English words wearing a Japanese accent."
      },
      {
        phrase: {
          text: "シャツ",
          say: "shatsu · shah-tsoo",
          means: "shirt (two beats: sha-tsu)"
        }
      },
      {
        speak: {
          text: "ファミレス",
          say: "famiresu · fah-mee-reh-soo",
          means: "family restaurant"
        }
      },
      {
        say: "A method for checking your own reading: cover the romaji, read aloud, then uncover. Every miss goes on a list. You test the list again tomorrow."
      },
      {
        lab: {
          title: "Small letters and beats at the calligraphy desk",
          at: 1,
          intro: "Back to the calligraphy desk. Haruka has a grid for words with small letters. Write each one, and count the beats as you go.",
          steps: [
            {
              do: "Copy ファミレス onto your grid",
              see: "Haruka shows you ファ: the big フ, then a small ァ about half its size, tucked close beside it. Two shapes, one beat."
            },
            {
              do: "She writes フォーク and asks for the beats",
              ask: "How many beats are in フォーク, fōku, a fork?",
              replies: [
                "Two",
                "Three",
                "Four"
              ],
              right: 1,
              why: "フォ is one beat, ー is one, ク is one: fo-o-ku, three. The small ォ never counts."
            },
            {
              do: "She writes シャツ and holds it up",
              ask: "Read it. What word is it?",
              replies: [
                "shatsu, a shirt",
                "satsu, a bill",
                "shasu, a shop"
              ],
              right: 0,
              why: "シャ is sha, with the small ャ blended into シ, then ツ is tsu: shatsu, shirt."
            },
            {
              do: "Look at the sign over the shop door: コンビニ",
              ask: "Which letter is the second one in コンビニ?",
              replies: [
                "ン, n",
                "ソ, so",
                "シ, shi"
              ],
              right: 0,
              why: "It is ン: konbini, convenience store. ソ would read kosobini, which is nonsense. Context settles it."
            },
            {
              do: "Finally write パーティー, pātī",
              ask: "How many beats are in パーティー?",
              replies: [
                "Three",
                "Four",
                "Five"
              ],
              right: 1,
              why: "パ (1) ー (2) ティ (3) ー (4). ティ is one beat, and each dash adds one."
            }
          ],
          record: "Write three words from today with the beats counted under each one.",
          after: "You counted beats like a Japanese reader does. That one skill fixes most katakana mistakes."
        }
      },
      {
        solve: {
          title: "Count one more",
          prompt: "How many beats are in アイスクリーム (aisukurīmu), ice cream? Count ー, and treat nothing as small here.",
          answer: 7,
          unit: "beats",
          hints: [
            "Split it: ア, イ, ス, ク, リ, ー, ム.",
            "The dash is a beat of its own, so count it."
          ],
          solution: "ア (1) イ (2) ス (3) ク (4) リ (5) ー (6) ム (7). Seven beats."
        }
      },
      {
        phrase: {
          text: "ハンバーガー",
          say: "hanbāgā · hahn-bah-gah",
          means: "hamburger (six beats)"
        }
      },
      {
        check: {
          ask: "You see ディスク on a sign. Which sound does ディ make?",
          replies: [
            "ji",
            "di",
            "de",
            "chi"
          ],
          right: 1,
          why: "ディ is di, the d sound plus a small イ: disuku, “disk”. It is one beat."
        }
      },
      {
        translate: {
          ask: "Write in katakana (romaji is fine): party",
          accept: [
            "パーティー",
            "pātī",
            "patii",
            "paatii"
          ],
          hint: "pa, a dash, ti, a dash"
        }
      },
      {
        translate: {
          ask: "Write in katakana (romaji is fine): family restaurant",
          accept: [
            "ファミレス",
            "famiresu"
          ],
          hint: "fa + mi + re + su"
        }
      },
      {
        listen: {
          text: "ハンバーガー",
          ask: "What did you hear?",
          replies: [
            "Hot dog",
            "Sandwich",
            "Hamburger"
          ],
          right: 2,
          why: "Han-bā-gā: hamburger, with two long vowels from the dashes. Hanbāgā is six beats."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write three katakana words you often see or say in English, and count the beats of each.",
          example: "コンピューター — ko-n-pyu-u-ta-a: 6 beats"
        }
      },
      {
        say: "Now you can count beats, read small vowels and spot a misread letter. That is what “sure” means in katakana: nothing surprises you in a word."
      }
    ],
    recap: [
      "A big letter plus a small vowel makes a foreign sound: ファ fa, ティ ti, チェ che. The small vowel is never a beat.",
      "Count beats by kana. ッ, ン and ー each count; small ャ ュ ョ and small vowels do not.",
      "The look-alikes ン シ ソ ツ are settled by context: if the word is nonsense, reread the letter.",
      "To check yourself, cover the romaji, read aloud, then uncover, and list every miss."
    ],
    words: [
      {
        term: "ファミレス (famiresu)",
        means: "family restaurant",
        say: "fah-mee-reh-soo"
      },
      {
        term: "パーティー (pātī)",
        means: "party",
        say: "pah-tee"
      },
      {
        term: "チェック (chekku)",
        means: "a check; to check",
        say: "cheh-kkoo"
      },
      {
        term: "コンピューター (konpyūtā)",
        means: "computer",
        say: "kohn-pyoo-tah"
      },
      {
        term: "メニュー (menyū)",
        means: "menu",
        say: "meh-nyoo"
      },
      {
        term: "サンドイッチ (sandoitchi)",
        means: "sandwich",
        say: "sahn-doh-ee-chee"
      },
      {
        term: "アイスクリーム (aisukurīmu)",
        means: "ice cream",
        say: "ah-ee-soo-koo-ree-moo"
      },
      {
        term: "ハンバーガー (hanbāgā)",
        means: "hamburger",
        say: "hahn-bah-gah"
      },
      {
        term: "フォーク (fōku)",
        means: "fork",
        say: "foh-koo"
      },
      {
        term: "コンビニ (konbini)",
        means: "convenience store",
        say: "kohn-bee-nee"
      },
      {
        term: "シャツ (shatsu)",
        means: "shirt",
        say: "shah-tsoo"
      }
    ],
    homework: {
      deed: "Make and time a 20-card katakana set from real life",
      how: "1. Find 20 different katakana words in real places: a Japanese company’s website, a menu photo, a song or video title. 2. Write each on an index card or a notes-app line, with the romaji on the back. 3. Cover the romaji and read all 20 aloud while you time yourself. 4. Put every miss on a “tomorrow” list. Keep the cards.",
      link: "https://jisho.org"
    }
  },
  {
    id: "jpn102-6",
    title: "Verb practice: building sentences that hold together",
    minutes: 14,
    goals: [
      "Build a sentence in the safe order: when, where, what, verb",
      "Choose を, に, で and と correctly, including for かいます and あいます",
      "Catch your own particle mistakes with a four-point check"
    ],
    steps: [
      {
        say: "Today is about building sentences that hold together. Japanese gives every piece its own slot, so one frame can build almost any sentence you need.",
        board: {
          title: "The sentence frame",
          lines: [
            "いつ  when  →  ごご さんじに",
            "どこ  where  →  カフェで",
            "なに  what  →  ケーキを",
            "verb last  →  たべます"
          ]
        }
      },
      {
        say: "The pieces before the verb can shift a little, but the order when, where, what is the safe one. The verb is always last, and you never break that."
      },
      {
        phrase: {
          text: "カフェで ケーキを たべます",
          say: "kafe de kēki o tabemasu · kah-feh deh keh-kee oh tah-beh-mahss",
          means: "I eat cake at the café"
        }
      },
      {
        say: "Five new verbs now, so your frame can say more. Four of them you will use at work in the next unit.",
        board: {
          title: "New verbs",
          lines: [
            "かいます  kaimasu — buy",
            "あいます  aimasu — meet",
            "します  shimasu — do; play",
            "はたらきます  hatarakimasu — work",
            "べんきょうします  benkyō shimasu — study"
          ]
        }
      },
      {
        say: "Shimasu is the most useful verb you will learn. テニスを します is “I play tennis.” With a noun like べんきょう, it means “do that”: I study."
      },
      {
        say: "Meeting is the odd one. You meet a person, and the person takes に, not を: ともだちに あいます. A friend is “met to”, in Japanese thinking."
      },
      {
        say: "To say “with someone” use と, to. ともだちと テニスを します is “I play tennis with a friend.” Note that this と comes right after the person.",
        board: {
          title: "Four particles, four jobs",
          lines: [
            "を o — what the verb acts on",
            "に ni — a time, a goal, the person you meet",
            "で de — where the action happens",
            "と to — together with someone"
          ]
        }
      },
      {
        check: {
          ask: "Which sentence means “I meet a friend at the café”?",
          replies: [
            "カフェに ともだちを あいます",
            "カフェで ともだちに あいます",
            "カフェで ともだちで あいます"
          ],
          right: 1,
          why: "The café is where it happens, so で. The friend is who you meet, so に. Aimasu never takes を."
        }
      },
      {
        phrase: {
          text: "ともだちに あいます",
          say: "tomodachi ni aimasu · toh-moh-dah-chee nee ah-ee-mahss",
          means: "I meet a friend"
        }
      },
      {
        speak: {
          text: "ともだちと テニスを します",
          say: "tomodachi to tenisu o shimasu · toh-moh-dah-chee toh teh-nee-soo oh shee-mahss",
          means: "I play tennis with a friend"
        }
      },
      {
        say: "Now the check you run on every sentence you write. It takes ten seconds, and it catches nearly every beginner mistake before anyone sees it.",
        board: {
          title: "The four-point check",
          lines: [
            "1  Is the verb last?",
            "2  Does each action have its を?",
            "3  Where it happens: で · where you go: に",
            "4  ます or ません? A question ends in か"
          ]
        }
      },
      {
        say: "Try it on がっこうを いきます. Point 3 fails. You do not act on the school, you go to it. The fix is がっこうに いきます."
      },
      {
        check: {
          ask: "Find the mistake in としょかんに ほんを よみます, “I read a book at the library”.",
          replies: [
            "に should be で: the library is where you read",
            "ほんを needs が",
            "The verb must come first",
            "There is no mistake"
          ],
          right: 0,
          why: "Reading happens at the library, so としょかんで ほんを よみます. に would mean you are going to it."
        }
      },
      {
        say: "Questions keep the same order. Add か: ともだちと テニスを しますか。 Yes is はい、します. No is いいえ、しません."
      },
      {
        say: "A time word like あした, tomorrow, needs no change in the verb. ます already covers the future: あした ともだちに あいます."
      },
      {
        say: "Another habit: when you write, pick the verb first in your head, then add its pieces. A verb and the right particles make a sentence."
      },
      {
        phrase: {
          text: "うちで べんきょうします",
          say: "uchi de benkyō shimasu · oo-chee deh ben-kyoh shee-mahss",
          means: "I study at home"
        }
      },
      {
        speak: {
          text: "ほんを かいます",
          say: "hon o kaimasu · hohn oh kah-ee-mahss",
          means: "I buy a book"
        }
      },
      {
        speak: {
          text: "カフェで はたらきます",
          say: "kafe de hatarakimasu · kah-feh deh hah-tah-rah-kee-mahss",
          means: "I work at a café"
        }
      },
      {
        lab: {
          title: "Sentence cards at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table. I have laid out word cards. Put each sentence together in the right order, and check it with the four points.",
          steps: [
            {
              do: "Look at the cards: ごご ごじに · うちで · ばんごはんを · たべます",
              see: "Four cards, jumbled. The verb card ends in ます, so it can only go last. The others are time, place and object."
            },
            {
              do: "Lay them in the safe order",
              ask: "Which card goes right before たべます?",
              replies: [
                "ごご ごじに",
                "うちで",
                "ばんごはんを"
              ],
              right: 2,
              why: "The thing eaten, ばんごはんを, stays next to its verb. The safe order is: time, place, object, verb."
            },
            {
              do: "Read your sentence aloud",
              see: "ごご ごじに うちで ばんごはんを たべます. “I eat dinner at home at five p.m.” It passes all four points."
            },
            {
              do: "Pick up the card ともだち. Which particle joins him to あいます?",
              ask: "Which is right: ともだち __ あいます?",
              replies: [
                "を",
                "に",
                "で"
              ],
              right: 1,
              why: "Aimasu takes に for the person you meet: ともだちに あいます."
            },
            {
              do: "Pick up the card がっこう, with いきます in your hand",
              ask: "Which is right: がっこう __ いきます?",
              replies: [
                "に",
                "で",
                "を"
              ],
              right: 0,
              why: "Going to a place takes に (or へ): がっこうに いきます. で is for where an action happens."
            }
          ],
          record: "Write two of your own sentences with all four slots, then run the four-point check on each.",
          after: "You built them in order and checked them. That is what a careful writer does, in any language."
        }
      },
      {
        explain: {
          ask: "In your own words: when do you use に and when do you use で? Give one example of each.",
          look: [
            "place",
            "go",
            "happens",
            "destination"
          ],
          model: "に points at where you are going, or a time or a person: がっこうに いきます. で marks the place where an action happens: カフェで のみます."
        }
      },
      {
        phrase: {
          text: "ばんごはんを たべます",
          say: "bangohan o tabemasu · bahn-goh-hahn oh tah-beh-mahss",
          means: "I eat dinner"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I study at the library",
          accept: [
            "としょかんで べんきょうします",
            "としょかんで べんきょう します",
            "toshokan de benkyō shimasu",
            "toshokan de benkyou shimasu"
          ],
          hint: "toshokan … benkyō shimasu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I buy bread",
          accept: [
            "パンを かいます",
            "pan o kaimasu",
            "pan wo kaimasu"
          ],
          hint: "pan … kaimasu"
        }
      },
      {
        listen: {
          text: "ともだちに あいます",
          ask: "What does she say she does?",
          replies: [
            "Meets a friend",
            "Buys a friend",
            "Eats with a friend"
          ],
          right: 0,
          why: "Tomodachi ni aimasu: “I meet a friend.” The に tells you the friend is the one met."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        say: "So the frame, the verbs and the four-point check are all yours. Next time, you will use them on the clock."
      }
    ],
    recap: [
      "The safe order is when, where, what, verb, and the verb always comes last.",
      "を is the thing acted on, に is a time, a goal or the person you meet, で is where it happens, と is “with”.",
      "New verbs: かいます, あいます, します, はたらきます, べんきょうします.",
      "Run the four-point check on every sentence: verb last, each を, で or に, ます or ません."
    ],
    words: [
      {
        term: "かいます (kaimasu)",
        means: "buy",
        say: "kah-ee-mahss"
      },
      {
        term: "あいます (aimasu)",
        means: "meet (takes に)",
        say: "ah-ee-mahss"
      },
      {
        term: "します (shimasu)",
        means: "do; play",
        say: "shee-mahss"
      },
      {
        term: "はたらきます (hatarakimasu)",
        means: "work",
        say: "hah-tah-rah-kee-mahss"
      },
      {
        term: "べんきょう (benkyō)",
        means: "study",
        say: "ben-kyoh"
      },
      {
        term: "ともだち (tomodachi)",
        means: "friend",
        say: "toh-moh-dah-chee"
      },
      {
        term: "と (to)",
        means: "with (a person)",
        say: "toh"
      },
      {
        term: "ほん (hon)",
        means: "book",
        say: "hohn"
      },
      {
        term: "あした (ashita)",
        means: "tomorrow",
        say: "ah-shee-tah"
      },
      {
        term: "ばんごはん (bangohan)",
        means: "dinner",
        say: "bahn-goh-hahn"
      }
    ],
    homework: {
      deed: "Write and check 8 sentences about your real week",
      how: "1. Write eight true sentences about your week, each with when, where, what and a verb (use at least one かいます, あいます, します and べんきょうします). 2. Under each, run the four-point check and tick it. 3. Fix any that fail and mark what you fixed. 4. Read them aloud once. Keep the page."
    }
  },
  {
    id: "jpn102-7",
    title: "Time practice: minutes, waiting and tomorrow’s plan",
    minutes: 13,
    goals: [
      "Say the minutes from 1 to 10 with the right ふん or ぷん",
      "Work out how long until something starts, and say “around” with ごろ",
      "Write a plan for tomorrow with a time, a place and an action"
    ],
    steps: [
      {
        say: "Unit one gave you hours and a few minutes. Today you make minutes automatic, because real plans say “nine oh six”, not just “nine o’clock”.",
        board: {
          title: "Minutes, 1 to 10",
          lines: [
            "いっぷん  にふん  さんぷん  よんぷん  ごふん",
            "ろっぷん  ななふん  はっぷん  きゅうふん",
            "じゅっぷん",
            "ぷん after 1 3 4 6 8 10 · ふん after 2 5 7 9"
          ]
        }
      },
      {
        say: "Do not memorize each one. Notice the pattern: ぷん follows 1, 3, 4, 6, 8 and 10, and 1, 6, 8 and 10 shorten to a small っ: いっぷん, ろっぷん, はっぷん, じゅっぷん."
      },
      {
        phrase: {
          text: "はちじ じゅっぷん",
          say: "hachiji juppun · hah-chee-jee joop-poon",
          means: "8:10"
        }
      },
      {
        phrase: {
          text: "あと ごふん です",
          say: "ato gofun desu · ah-toh goh-foon dess",
          means: "Five more minutes (left)"
        }
      },
      {
        phrase: {
          text: "くじ ろっぷん",
          say: "kuji roppun · koo-jee rop-poon",
          means: "9:06"
        }
      },
      {
        speak: {
          text: "にじ にふん です",
          say: "niji nifun desu · nee-jee nee-foon dess",
          means: "It is 2:02"
        }
      },
      {
        speak: {
          text: "しちじ ごふん",
          say: "shichiji gofun · shee-chee-jee goh-foon",
          means: "7:05"
        }
      },
      {
        check: {
          ask: "How do you say “9:06”?",
          replies: [
            "くじ ろくふん",
            "くじ ろっぷん",
            "きゅうじ ろっぷん",
            "くじ ろくぷん"
          ],
          right: 1,
          why: "Nine o’clock is the irregular くじ. Six minutes is ろっぷん, with the small っ. Rokufun and rokupun are not words."
        }
      },
      {
        say: "To say how many minutes, ask なんぷん, nanpun. あと is “more” or “left”: あと ごふん です means “five more minutes.” You will use that one daily."
      },
      {
        say: "Now a worked case. It is 8:20 and the train leaves at 8:45. Subtract: 45 minus 20 is 25. In Japanese you would say about twenty-five minutes.",
        board: {
          title: "Minutes until it starts",
          lines: [
            "Now 8:20 · train 8:45",
            "45 − 20 = 25 minutes",
            "Check: 8:20 + 25 = 8:45",
            "あと  “left; more”"
          ]
        }
      },
      {
        solve: {
          title: "How long to wait?",
          prompt: "It is 8:20 and a class starts at 9:05. How many minutes are left?",
          answer: 45,
          unit: "minutes",
          hints: [
            "From 8:20 to 9:00 is 40 minutes.",
            "Then add the 5 more minutes from 9:00 to 9:05."
          ],
          solution: "8:20 to 9:00 is 40 minutes. 9:00 to 9:05 is 5 more. Total: 45 minutes.",
          after: "Right. Always check by adding back: 8:20 plus 45 is 9:05."
        }
      },
      {
        say: "Mistake to watch: crossing the hour. People subtract the minute numbers alone and forget the borrowed hour. Add back to check, as we just did."
      },
      {
        say: "Another mistake: saying the hour word with ふん. Hours never take ふん or ぷん: three o’clock is さんじ, and three minutes is さんぷん. Keep them apart."
      },
      {
        say: "Now put it together. A full time is the hour, then the minutes: くじ ごふん is 9:05. For the half hour, はん is all you need: くじ はん.",
        board: {
          title: "Putting a time together",
          lines: [
            "くじ ごふん  9:05",
            "くじ じゅっぷん  9:10",
            "くじ じゅうごふん  9:15",
            "くじ はん  9:30",
            "ごぜん / ごご goes first: ごご くじ はん"
          ]
        }
      },
      {
        say: "Notice there is no word for “and”. The hour and the minutes just follow each other, as in English “nine oh five”. Read the board aloud once."
      },
      {
        say: "Also notice the second kind of mistake: reading the time as plain numbers, “nine five”. The じ and the ふん or ぷん word are what make it a time."
      },
      {
        say: "Say “around” with ごろ after a time: しちじごろ is “around seven.” Use it for a time on the clock. It is not for lengths of time.",
        board: {
          title: "Around, tomorrow and daily",
          lines: [
            "しちじごろ  around 7:00",
            "あした ごご さんじ  tomorrow, 3 p.m.",
            "まいにち  every day",
            "しゅうまつ  the weekend"
          ]
        }
      },
      {
        phrase: {
          text: "しちじごろに おきます",
          say: "shichiji goro ni okimasu · shee-chee-jee goh-roh nee oh-kee-mahss",
          means: "I get up around seven"
        }
      },
      {
        speak: {
          text: "あした ごご さんじに あいます",
          say: "ashita gogo sanji ni aimasu · ah-shee-tah goh-goh sahn-jee nee ah-ee-mahss",
          means: "I meet (someone) at 3 p.m. tomorrow"
        }
      },
      {
        check: {
          ask: "Which says “around seven in the morning”?",
          replies: [
            "ごぜん しちじごろ",
            "ごご しちじごろ",
            "ごぜん しちじまで",
            "ごぜん しちふん"
          ],
          right: 0,
          why: "Morning is ごぜん, seven o’clock is しちじ, and ごろ is “around”. まで means “until”, and ふん counts minutes."
        }
      },
      {
        lab: {
          title: "Setting the brass clock to the minute",
          at: 0,
          intro: "Come to the demonstration table. The brass clock is on it again. This time, set it by the minute and say each time aloud in Japanese.",
          steps: [
            {
              do: "Set the clock to 8:05",
              see: "The minute hand sits on the 1. Each number on the dial is five minutes, so the hand shows five minutes: ごふん. Say はちじ ごふん."
            },
            {
              do: "Set it to 6:10",
              ask: "How do you say it?",
              replies: [
                "ろくじ じゅうふん",
                "ろくじ じゅっぷん",
                "ろくじ とおぷん"
              ],
              right: 1,
              why: "Ten minutes is じゅっぷん, with the small っ and ぷん. Rokuji juppun."
            },
            {
              do: "Set it to 4:03",
              ask: "Which is right?",
              replies: [
                "よじ さんふん",
                "よんじ さんぷん",
                "よじ さんぷん"
              ],
              right: 2,
              why: "Four o’clock is the irregular よじ, and three minutes is さんぷん: yoji sanpun."
            },
            {
              do: "Set it to 2:08 and count how long until 2:15",
              ask: "How many minutes until 2:15?",
              replies: [
                "Five",
                "Seven",
                "Eight"
              ],
              right: 1,
              why: "15 − 8 = 7 minutes, ななふん. Check by adding: 2:08 plus 7 is 2:15."
            }
          ],
          record: "Write the time now, the time of your next class or meeting, and the minutes between them.",
          after: "You said real times to the minute and did the arithmetic. That is the whole skill of planning with a clock."
        }
      },
      {
        solve: {
          title: "A class’s length",
          prompt: "A class runs from 9:40 to 10:30. How many minutes long is it?",
          answer: 50,
          unit: "minutes",
          hints: [
            "From 9:40 to 10:00 is 20 minutes.",
            "Add the 30 minutes from 10:00 to 10:30."
          ],
          solution: "9:40 to 10:00 is 20 minutes. 10:00 to 10:30 is 30 more. Total: 50 minutes."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I meet a friend tomorrow",
          accept: [
            "あした ともだちに あいます",
            "ともだちに あした あいます",
            "ashita tomodachi ni aimasu",
            "tomodachi ni ashita aimasu"
          ],
          hint: "ashita … aimasu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I get up around six",
          accept: [
            "ろくじごろに おきます",
            "ろくじごろ おきます",
            "rokuji goro ni okimasu",
            "rokuji goro okimasu"
          ],
          hint: "rokuji … okimasu"
        }
      },
      {
        listen: {
          text: "いま くじ はっぷん です",
          ask: "What time did you hear?",
          replies: [
            "9:08",
            "8:09",
            "9:18"
          ],
          right: 0,
          why: "Kuji happun: nine o’clock, eight minutes. The word for eight minutes is はっぷん."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write tomorrow’s plan in Japanese: two things you will do, each with a time and a place.",
          example: "あした くじに がっこうで べんきょうします。 ごご ごじに うちに かえります。"
        }
      },
      {
        say: "A habit from real life: when you look at your phone clock, say the time in Japanese. Five quick tries a day beat an hour of study on Sunday."
      },
      {
        say: "Check tomorrow morning: did the plan happen? Plans in Japanese are the same as plans in English. A time, a place and a verb make them real."
      }
    ],
    recap: [
      "The minutes 1–10: いっぷん にふん さんぷん よんぷん ごふん ろっぷん ななふん はっぷん きゅうふん じゅっぷん.",
      "To find the time left, subtract and then add back to check. あと means “left”.",
      "ごろ after a time on the clock means “around”: しちじごろ, around seven.",
      "A plan has a time, a place, a thing and a verb, and the verb comes last."
    ],
    words: [
      {
        term: "ふん／ぷん (fun, pun)",
        means: "minute",
        say: "foon, poon"
      },
      {
        term: "なんぷん (nanpun)",
        means: "how many minutes",
        say: "nahn-poon"
      },
      {
        term: "あと (ato)",
        means: "more; left",
        say: "ah-toh"
      },
      {
        term: "ごろ (goro)",
        means: "around (a time)",
        say: "goh-roh"
      },
      {
        term: "まいにち (mainichi)",
        means: "every day",
        say: "mah-ee-nee-chee"
      },
      {
        term: "しゅうまつ (shūmatsu)",
        means: "the weekend",
        say: "shoo-mah-tsoo"
      },
      {
        term: "あさ (asa)",
        means: "morning",
        say: "ah-sah"
      },
      {
        term: "ばん (ban)",
        means: "evening; night",
        say: "bahn"
      },
      {
        term: "いっぷん (ippun)",
        means: "one minute",
        say: "ip-poon"
      },
      {
        term: "ろっぷん (roppun)",
        means: "six minutes",
        say: "rop-poon"
      }
    ],
    homework: {
      deed: "Plan tomorrow in Japanese, then check it against your day",
      how: "1. Write tomorrow’s plan: five lines, each with a time (use ごろ for one), a place and a verb. Use at least one time with minutes. 2. Under each line, write how many minutes away it is from the previous line. 3. Tomorrow, mark each line done or not done. Keep the page with your marks."
    }
  },
  {
    id: "jpn102-8",
    title: "Opinion practice: adjectives, negatives and likes",
    minutes: 14,
    goals: [
      "Sort adjectives into い and な and use the right form before a noun",
      "Make the negative correctly, including the odd one, いい",
      "Give a polite opinion, and a soft “not really” with あまり and ちょっと"
    ],
    steps: [
      {
        say: "Last unit you learned two kinds of adjectives. Today you practice until you do not have to think. First, a sorting test you can run on any new word.",
        board: {
          title: "Sorting い and な",
          lines: [
            "Ends in い (not きれい, ゆうめい)? い adjective",
            "Everything else is a な adjective",
            "Before a noun: い as is, な adds な",
            "おもしろい ほん · べんりな アプリ"
          ]
        }
      },
      {
        say: "Careful: きれい, pretty, and ゆうめい, famous, end in い but are な adjectives. Learn them as exceptions, because they are very common words."
      },
      {
        say: "A fresh batch of words to practice with. All of them are useful on any day, with a person or a screen.",
        board: {
          title: "New adjectives",
          lines: [
            "おもしろい omoshiroi — interesting",
            "たのしい tanoshii — fun",
            "むずかしい muzukashii — difficult",
            "じょうず jōzu — skilled · へた heta — poor at",
            "べんり benri — convenient"
          ]
        }
      },
      {
        phrase: {
          text: "おもしろい ほん です",
          say: "omoshiroi hon desu · oh-moh-shee-roy hohn dess",
          means: "It is an interesting book"
        }
      },
      {
        phrase: {
          text: "べんりな アプリ です",
          say: "benri na apuri desu · ben-ree nah ah-poo-ree dess",
          means: "It is a convenient app"
        }
      },
      {
        check: {
          ask: "Which means “a convenient app”?",
          replies: [
            "べんりい アプリ",
            "べんりな アプリ",
            "べんり アプリ が"
          ],
          right: 1,
          why: "Benri is a な adjective, so it takes な before a noun: べんりな アプリ. い adjectives never take な."
        }
      },
      {
        say: "Now the odd one. いい, good, is an い adjective, but its negative is よくない, not いくない. Say it and the old form shows through: yoi became ii.",
        board: {
          title: "The negatives",
          lines: [
            "おもしろい → おもしろくない です",
            "べんり → べんりじゃ ないです",
            "いい → よくない です (not いくない)",
            "じょうず → じょうずじゃ ないです",
            "ちょっと むずかしい です — “a bit hard”"
          ]
        }
      },
      {
        speak: {
          text: "たのしい です",
          say: "tanoshii desu · tah-noh-shee dess",
          means: "It is fun"
        }
      },
      {
        speak: {
          text: "よくない です",
          say: "yokunai desu · yoh-koo-nye dess",
          means: "It is not good"
        }
      },
      {
        say: "Another sorting tip. A な adjective is often a noun-like word, such as べんり (convenience) or げんき (energy). That is why な links it to the noun."
      },
      {
        say: "Skill is a な adjective that works like suki: テニスが じょうずです means “I am good at tennis,” and the thing takes が. Likewise へた, poor at."
      },
      {
        check: {
          ask: "Which is the gentlest way to say a class is not easy?",
          replies: [
            "むずかしくない です",
            "ちょっと むずかしい です",
            "やさしい です",
            "ぜんぜん です"
          ],
          right: 1,
          why: "Chotto muzukashii desu, “a bit difficult,” is the polite, soft way to say it is hard. むずかしくない would mean it is not hard at all."
        }
      },
      {
        say: "Notice the soft style. In Japanese, ちょっと, “a little”, often means “no”. When someone says ちょっと むずかしい, take it as a polite refusal."
      },
      {
        say: "Soft words matter in Japanese. Direct opinions can sound blunt, so people add ちょっと or あまり, or just stop at 「ちょっと…」 and let you hear the rest."
      },
      {
        say: "A ladder for liking. だいすき is love, すき is like, あまり すきじゃ ないです is not really, and きらい is dislike, with きらい also a な adjective.",
        board: {
          title: "The liking ladder",
          lines: [
            "だいすき  love it",
            "すき  like it",
            "あまり すきじゃ ない  not really",
            "きらい  dislike (a な adjective)",
            "テニスが きらい です — I dislike tennis"
          ]
        }
      },
      {
        phrase: {
          text: "ちょっと むずかしい です",
          say: "chotto muzukashii desu · chot-toh moo-zoo-kah-shee dess",
          means: "It is a bit hard"
        }
      },
      {
        phrase: {
          text: "テニスが じょうず です",
          say: "tenisu ga jōzu desu · teh-nee-soo gah joh-zoo dess",
          means: "I am good at tennis"
        }
      },
      {
        speak: {
          text: "あまり すき じゃ ないです",
          say: "amari suki ja nai desu · ah-mah-ree skee jah nye dess",
          means: "I don’t really like it"
        }
      },
      {
        lab: {
          title: "Sorting at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table. I have laid out a book, a cup of coffee and a cake. Describe each thing, and watch your adjective forms.",
          steps: [
            {
              do: "Pick up the book and open it",
              see: "It is a story about a sea voyage. “どうですか。” — How is it? You can say おもしろい ほん です."
            },
            {
              do: "Say the book is not interesting",
              ask: "Which is right?",
              replies: [
                "おもしろくない です",
                "おもしろじゃ ないです",
                "おもしろいくない です"
              ],
              right: 0,
              why: "Omoshiroi is an い adjective: drop い, add くない. The じゃ ないです ending is for な adjectives only."
            },
            {
              do: "Taste the coffee",
              see: "It is cold and bitter. You can say つめたい です, “it is cold.” Is it good? Not really: よくない です."
            },
            {
              do: "Taste the cake and say it is not good",
              ask: "Which is right for “It is not good”?",
              replies: [
                "いくない です",
                "よくない です",
                "いじゃ ないです"
              ],
              right: 1,
              why: "いい changes to よくない. This is the only common い adjective with the odd stem."
            },
            {
              do: "Describe the quiet room",
              ask: "Which says “It is not quiet”?",
              replies: [
                "しずかくない です",
                "しずかじゃ ないです",
                "しずかな ないです"
              ],
              right: 1,
              why: "Shizuka is a な adjective, so its negative is じゃ ないです. くない is for い adjectives."
            }
          ],
          record: "Write three opinions about things near you, one with an い adjective, one with a な adjective, one negative.",
          after: "You gave opinions and changed them to negatives without thinking. That is the end of the sorting test for good."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): The book is not interesting",
          accept: [
            "ほんは おもしろくない です",
            "ほんは おもしろくないです",
            "hon wa omoshirokunai desu"
          ],
          hint: "hon wa … desu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I am good at tennis",
          accept: [
            "テニスが じょうず です",
            "テニスが じょうずです",
            "tenisu ga jōzu desu",
            "tenisu ga jouzu desu"
          ],
          hint: "tenisu ga … desu"
        }
      },
      {
        listen: {
          text: "ちょっと むずかしい です",
          ask: "What does she mean?",
          replies: [
            "It is easy",
            "It is a bit hard",
            "It is fun"
          ],
          right: 1,
          why: "Chotto muzukashii desu: “a bit difficult”, and often a gentle way to say no."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        explain: {
          ask: "Explain how to make “not” for an い adjective and for a な adjective. What is the odd one?",
          look: [
            "くない",
            "じゃ",
            "よくない"
          ],
          model: "For an い adjective, drop い and add くない: oishikunai. For a な adjective, add じゃ ないです: shizuka ja nai desu. いい is odd: its negative is よくない."
        }
      },
      {
        say: "Spoken opinions often end with ね, “don’t you think?”. おもしろい ですね is the friendly way to agree that something is interesting."
      },
      {
        say: "Practice on real things. A food, an app, a class: any real conversation asks for opinions about them, and now you can answer."
      },
      {
        say: "Ten opinions, sorted and negated correctly: that is the mark of a student who is sure. Your homework takes the same skill into the real world."
      }
    ],
    recap: [
      "Test a new word: ends in い (not きれい or ゆうめい) means い adjective; otherwise it is a な adjective.",
      "い: drop い and add くない. な: add じゃ ないです. The odd one is いい, whose negative is よくない.",
      "Before a noun, an い adjective stays as it is and a な adjective adds な.",
      "ちょっと むずかしい is a soft “no”. The liking ladder runs だいすき, すき, あまり すきじゃ ない, きらい."
    ],
    words: [
      {
        term: "おもしろい (omoshiroi)",
        means: "interesting; funny",
        say: "oh-moh-shee-roy"
      },
      {
        term: "たのしい (tanoshii)",
        means: "fun; enjoyable",
        say: "tah-noh-shee"
      },
      {
        term: "むずかしい (muzukashii)",
        means: "difficult",
        say: "moo-zoo-kah-shee"
      },
      {
        term: "いい (ii)",
        means: "good",
        say: "ee"
      },
      {
        term: "じょうず (jōzu)",
        means: "skilled; good at",
        say: "joh-zoo"
      },
      {
        term: "へた (heta)",
        means: "poor at",
        say: "heh-tah"
      },
      {
        term: "べんり (benri)",
        means: "convenient",
        say: "ben-ree"
      },
      {
        term: "きらい (kirai)",
        means: "disliked; dislike",
        say: "kee-rye"
      },
      {
        term: "だいすき (daisuki)",
        means: "loved; love",
        say: "dye-skee"
      },
      {
        term: "ちょっと (chotto)",
        means: "a little; a bit",
        say: "chot-toh"
      },
      {
        term: "アプリ (apuri)",
        means: "app",
        say: "ah-poo-ree"
      }
    ],
    homework: {
      deed: "Review ten real things in Japanese opinions",
      how: "1. Pick ten real things from your life: a food, an app, a class, a song, a place. 2. For each, write one polite opinion in Japanese. Use at least three い adjectives, three な adjectives and two negatives, and one よくない or ちょっと. 3. Label each adjective い or な. 4. Read all ten aloud. Keep the page."
    }
  },
  {
    id: "jpn102-9",
    title: "At the café: taking an order and writing the slip",
    minutes: 14,
    goals: [
      "Greet a guest and take an order with the set phrases of a café",
      "Read a katakana menu and write an order slip the kitchen can follow",
      "Answer an allergy question safely: ask, and never guess"
    ],
    steps: [
      {
        say: "Unit three is the work world. Your case: you work Saturdays at a café in a tourist town. A Japanese family of three sits at table 4.",
        board: {
          title: "The job: table 4",
          lines: [
            "Three guests, one menu",
            "You: greet, take the order, write the slip",
            "The kitchen reads only your slip",
            "Set phrases do most of the work"
          ]
        }
      },
      {
        say: "Service Japanese is built from set phrases. You do not invent them. You learn a few well, and you say them the same way every time."
      },
      {
        say: "Here are the five you need. Say them aloud as you read down the board. Together they carry a whole table from welcome to thanks.",
        board: {
          title: "Service phrases",
          lines: [
            "いらっしゃいませ  welcome",
            "ごちゅうもんは おきまりですか  decided?",
            "かしこまりました  certainly",
            "しょうしょう おまちください  one moment",
            "おまたせしました  thanks for waiting"
          ]
        }
      },
      {
        phrase: {
          text: "いらっしゃいませ",
          say: "irasshaimase · ee-rahs-shy-mah-seh",
          means: "Welcome (said to a guest who comes in)"
        }
      },
      {
        phrase: {
          text: "ごちゅうもんは おきまりですか",
          say: "gochūmon wa okimari desu ka · goh-choo-mohn wah oh-kee-mah-ree dess kah",
          means: "Have you decided on your order?"
        }
      },
      {
        speak: {
          text: "かしこまりました",
          say: "kashikomarimashita · kah-shee-koh-mah-ree-mah-shtah",
          means: "Certainly; understood"
        }
      },
      {
        say: "A small bow and a clear voice matter as much as the words. The family will hear your tone before they understand a single word."
      },
      {
        say: "The guests read a menu in katakana, and so will you. Hot and iced are borrowed words too, and they come before the drink.",
        board: {
          title: "The menu in katakana",
          lines: [
            "コーヒー  カフェラテ  ココア  ジュース",
            "サンドイッチ  サラダ  スープ  ケーキ",
            "ホット hotto — hot   アイス aisu — iced",
            "オレンジジュース orenji jūsu",
            "ポテト poteto — fries"
          ]
        }
      },
      {
        say: "A guest orders with the item and を ください, “please give me”. カフェラテを ください. You will study ください properly in JPN 103. For now, hear it."
      },
      {
        phrase: {
          text: "ホット コーヒーを ください",
          say: "hotto kōhī o kudasai · hot-toh koh-hee oh koo-dah-sai",
          means: "A hot coffee, please"
        }
      },
      {
        say: "You write what you hear on a slip, in katakana as the menu has it, with the table and a digit for each count. The kitchen reads only the slip.",
        board: {
          title: "An order slip",
          lines: [
            "T4 · 3 guests",
            "ホット コーヒー × 2",
            "アイス ココア × 1",
            "サンドイッチ × 1",
            "Number, then item. No guessing."
          ]
        }
      },
      {
        say: "One rule decides if you are good at this job. A guest says アレルギー, arerugī, allergy. You never guess from memory. You ask the kitchen or your manager.",
        board: {
          title: "The allergy rule",
          lines: [
            "アレルギー  arerugī — allergy",
            "Never guess. Never say “probably fine”",
            "Say: しょうしょう おまちください",
            "Ask the kitchen or your manager, then answer",
            "Write it on the slip so the cook sees it"
          ]
        }
      },
      {
        check: {
          ask: "A guest asks if the cake has nuts, and you are not sure. What do you do?",
          replies: [
            "Say it is fine, to avoid worry",
            "Say “one moment”, and ask the kitchen or your manager",
            "Tell her to read the cake’s label herself",
            "Skip the question"
          ],
          right: 1,
          why: "An allergy can be dangerous, so a wrong guess is worse than a short wait. しょうしょう おまちください buys you time to ask someone who knows."
        }
      },
      {
        speak: {
          text: "ホット コーヒーを ください",
          say: "hotto kōhī o kudasai · hot-toh koh-hee oh koo-dah-sai",
          means: "A hot coffee, please"
        }
      },
      {
        say: "Guests may not speak much Japanese or English. Point at the menu, speak slowly, and smile. A short, clear phrase works better than a long, clever one."
      },
      {
        check: {
          ask: "Which phrase tells a guest you need a moment to check something?",
          replies: [
            "おまたせしました",
            "いらっしゃいませ",
            "しょうしょう おまちください",
            "かしこまりました"
          ],
          right: 2,
          why: "Shōshō omachi kudasai is “one moment, please”. おまたせしました is for after the wait."
        }
      },
      {
        say: "Read the order back before you leave the table. In Japanese, “Is that everything?” is いじょうで よろしいですか. Then it goes to the kitchen on the slip."
      },
      {
        phrase: {
          text: "いじょうで よろしいですか",
          say: "ijō de yoroshii desu ka · ee-joh deh yoh-roh-shee dess kah",
          means: "Is that everything?"
        }
      },
      {
        lab: {
          title: "Taking an order at the noodle counter",
          at: 2,
          intro: "Come to the noodle counter. Daigo will play a guest, and you will take his order the way a café would, in Japanese.",
          steps: [
            {
              do: "Daigo steps up. Greet him",
              ask: "Which phrase welcomes a guest?",
              replies: [
                "いらっしゃいませ",
                "おまたせしました",
                "かしこまりました"
              ],
              right: 0,
              why: "Irasshaimase is the welcome. おまたせしました is for after a wait, and かしこまりました is “certainly”."
            },
            {
              do: "He says: アイス ココアを ください",
              ask: "What did he order?",
              replies: [
                "A hot coffee",
                "An iced cocoa",
                "A slice of cake"
              ],
              right: 1,
              why: "アイス is iced, ココア is cocoa, and を ください asks for it: an iced cocoa."
            },
            {
              do: "Write his order on the slip",
              see: "You write: T1 · 1 guest · アイス ココア × 1. Daigo reads it upside down and nods. A slip that anyone can read is a slip that works."
            },
            {
              do: "He mentions that he has an allergy",
              ask: "What do you do first?",
              replies: [
                "Guess from the recipe",
                "Say “one moment” and ask the kitchen",
                "Tell him it is fine"
              ],
              right: 1,
              why: "しょうしょう おまちください, then ask someone who knows the recipe. You never answer an allergy question from a guess."
            },
            {
              do: "Read the order back: いじょうで よろしいですか",
              see: "Daigo says はい, おねがいします. You tuck the slip into the kitchen window and say かしこまりました. The order is done."
            }
          ],
          record: "Write an order slip for a table of three, in katakana, with one allergy note.",
          after: "You greeted, listened, wrote, asked and read back. That is the real shape of every service job."
        }
      },
      {
        speak: {
          text: "いじょうで よろしいですか",
          say: "ijō de yoroshii desu ka · ee-joh deh yoh-roh-shee dess kah",
          means: "Is that everything?"
        }
      },
      {
        say: "At the end of a shift you leave a short note for the next person. What happened, what is left, what to watch for. Short, exact and kind."
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): Welcome!",
          accept: [
            "いらっしゃいませ",
            "irasshaimase"
          ],
          hint: "irasshai…"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): An iced coffee, please",
          accept: [
            "アイス コーヒーを ください",
            "アイスコーヒーを ください",
            "aisu kōhī o kudasai",
            "aisu kohi o kudasai",
            "aisu kohii o kudasai"
          ],
          hint: "aisu … o kudasai"
        }
      },
      {
        listen: {
          text: "しょうしょう おまちください",
          ask: "What does she say?",
          replies: [
            "Welcome",
            "One moment, please",
            "Thank you very much"
          ],
          right: 1,
          why: "Shōshō omachi kudasai: “one moment, please”. You will hear it from any clerk who goes to check something."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write an order slip for a table of two in katakana, then one line in English: what you would tell the kitchen about an allergy.",
          example: "T2 · ホット コーヒー × 1, ケーキ × 1 — guest has a nut allergy, check the cake"
        }
      },
      {
        say: "Your homework brings a real menu to your own table. You will practice reading it, writing the slip and saying the phrases."
      }
    ],
    recap: [
      "Service Japanese runs on set phrases: いらっしゃいませ, ごちゅうもんは おきまりですか, かしこまりました, しょうしょう おまちください, おまたせしました.",
      "A guest orders with the item and を ください. You write it on a slip in katakana, with a digit for each count.",
      "Allergy rule: never guess. Say しょうしょう おまちください, and ask the kitchen or your manager.",
      "Read the order back with いじょうで よろしいですか, and leave a short handoff note at the end of your shift."
    ],
    words: [
      {
        term: "いらっしゃいませ (irasshaimase)",
        means: "welcome",
        say: "ee-rahs-shy-mah-seh"
      },
      {
        term: "かしこまりました (kashikomarimashita)",
        means: "certainly; understood",
        say: "kah-shee-koh-mah-ree-mah-shtah"
      },
      {
        term: "しょうしょう おまちください",
        means: "one moment, please",
        say: "shoh-shoh oh-mah-chee koo-dah-sigh"
      },
      {
        term: "おまたせしました (omatase shimashita)",
        means: "sorry to keep you waiting",
        say: "oh-mah-tah-seh shee-mah-shtah"
      },
      {
        term: "ください (kudasai)",
        means: "please give me",
        say: "koo-dah-sigh"
      },
      {
        term: "ホット (hotto)",
        means: "hot (a drink)",
        say: "hot-toh"
      },
      {
        term: "アイス (aisu)",
        means: "iced",
        say: "ah-ee-soo"
      },
      {
        term: "カフェラテ (kafe rate)",
        means: "café latte",
        say: "kah-feh rah-teh"
      },
      {
        term: "ココア (kokoa)",
        means: "cocoa",
        say: "koh-koh-ah"
      },
      {
        term: "サラダ (sarada)",
        means: "salad",
        say: "sah-rah-dah"
      },
      {
        term: "アレルギー (arerugī)",
        means: "allergy",
        say: "ah-reh-roo-gee"
      },
      {
        term: "いじょうで よろしいですか",
        means: "is that everything?",
        say: "ee-joh deh yoh-roh-shee dess kah"
      }
    ],
    homework: {
      deed: "Order from a real café menu in Japanese and write the slip",
      how: "1. Find a Japanese café’s menu online (search for a Japanese chain’s drink and food menu, or use a photo of one). 2. Pick five items, read each in katakana aloud, and write a slip for a table of two in the form T2 · item × number. 3. Say ごちゅうもんは おきまりですか, then answer yourself with を ください for each item, aloud. 4. Add one made-up allergy line in English that goes to the kitchen. Keep the slip."
    }
  },
  {
    id: "jpn102-10",
    title: "Forms and contacts: your name, email and phone in Japanese",
    minutes: 14,
    goals: [
      "Fill in the name fields of a Japanese form: reading in katakana, and romaji",
      "Read an email address and a phone number aloud in Japanese",
      "Practice with fake details and keep your real ones private"
    ],
    steps: [
      {
        say: "Your case: you check in at a hotel in Tokyo, and the clerk hands you a registration card. Half of it is in Japanese, and some boxes want katakana.",
        board: {
          title: "The hotel card",
          lines: [
            "Name, address, phone, email",
            "Many forms ask your name twice",
            "Once in your letters, once in katakana",
            "Let us read it box by box"
          ]
        }
      },
      {
        say: "Japanese forms often have a small box above the name called フリガナ, furigana. It asks how you say your name, in katakana, as you learned in Lesson 1.",
        board: {
          title: "The name boxes",
          lines: [
            "フリガナ  furigana — the reading",
            "ローマじ  rōmaji — your name in letters",
            "サム スミス  Samu Sumisu",
            "Check the labels: family name may come first",
            "The name is yours, written as it sounds"
          ]
        }
      },
      {
        phrase: {
          text: "フリガナ",
          say: "furigana · foo-ree-gah-nah",
          means: "the box for the reading of a name"
        }
      },
      {
        say: "To write a name in katakana, say it in beats, as you did in Lesson 1. Smith is スミス, sumisu. Do not copy the English spelling. Copy the sound."
      },
      {
        speak: {
          text: "わたしは サム スミス です",
          say: "watashi wa Samu Sumisu desu · wah-tah-shee wah sah-moo soo-mee-soo dess",
          means: "I am Sam Smith"
        }
      },
      {
        check: {
          ask: "Which is the best katakana for the name “Lisa Brown”?",
          replies: [
            "ライサ ブロン",
            "リサ ブロウナ",
            "リサ ブラウン",
            "リザ ブローン"
          ],
          right: 2,
          why: "Lisa is リサ, risa, because l uses the ra row. Brown is ブラウン, buraun: bu, ra, u, n."
        }
      },
      {
        say: "Now email. The @ sign is アットマーク, “at mark”, and the dot is ドット. A dot-com address is read letter word by letter word, with katakana for each.",
        board: {
          title: "Reading an email aloud",
          lines: [
            "sam@mail.com",
            "サム アットマーク メール ドットコム",
            "@  アットマーク",
            ".  ドット  ·  .com  ドットコム",
            "-  ハイフン"
          ]
        }
      },
      {
        speak: {
          text: "アットマーク",
          say: "attomāku · aht-toh-mah-koo",
          means: "the @ sign"
        }
      },
      {
        say: "If someone asks you to spell, say each letter by its English name, written in katakana. S-A-M is エス, エー, エム. You will hear this at every front desk.",
        board: {
          title: "Spelling aloud",
          lines: [
            "A エー   B ビー   C シー   D ディー",
            "E イー   M エム   N エヌ   O オー",
            "S エス   T ティー   Y ワイ   Z ゼット",
            "S-A-M  エス エー エム",
            "Learn the ones in your own name first"
          ]
        }
      },
      {
        say: "Phone numbers are said digit by digit, with の between the groups. A few digits have two readings, and phone numbers use only one of each.",
        board: {
          title: "Phone numbers",
          lines: [
            "0 ゼロ   1 いち   2 に   3 さん",
            "4 よん   5 ご   6 ろく",
            "7 なな   8 はち   9 きゅう",
            "Phones use よん, なな, きゅう",
            "090 の 1234 の 5678: groups join with の"
          ]
        }
      },
      {
        solve: {
          title: "Which digits change?",
          prompt: "A phone number is 080-4724-9047. How many of its digits are 4, 7 or 9, the ones people read as よん, なな and きゅう?",
          answer: 6,
          unit: "digits",
          hints: [
            "Write the digits out: 0 8 0 4 7 2 4 9 0 4 7.",
            "Circle each 4, each 7 and each 9, and count the circles."
          ],
          solution: "The digits are 0 8 0 4 7 2 4 9 0 4 7. The 4s are three, the 7s two and the 9 one: 3 + 2 + 1 = 6.",
          after: "Six. Those are the digits to practice, because the plain numbers are the ones you already say well."
        }
      },
      {
        phrase: {
          text: "ゼロ きゅう ゼロ の いち に さん よん",
          say: "zero kyū zero no ichi ni san yon · zeh-roh kyoo zeh-roh noh ee-chee nee sahn yohn",
          means: "090 - 1234 (the start of a phone number)"
        }
      },
      {
        say: "A word about privacy. A real hotel needs real details, including a passport number, at the real front desk. Everywhere else, they are yours alone."
      },
      {
        say: "So you practice with fake ones. Use a made-up phone number and an address like sam@mail.com. Never post a real passport, card or home address online."
      },
      {
        say: "The last step is the one people remember. You hand over the card and say who you are: はじめまして. サムです. よろしく おねがいします. Short, polite, finished."
      },
      {
        phrase: {
          text: "はじめまして",
          say: "hajimemashite · hah-jee-meh-mah-shteh",
          means: "Nice to meet you (first meeting)"
        }
      },
      {
        speak: {
          text: "よろしく おねがいします",
          say: "yoroshiku onegai shimasu · yoh-roh-shee-koo oh-neh-guy shee-mahss",
          means: "Please treat me kindly (said at the end of an introduction)"
        }
      },
      {
        lab: {
          title: "Filling in a form at the calligraphy desk",
          at: 1,
          intro: "Come to the calligraphy desk. Haruka has a practice card with the same boxes as a hotel’s. Fill it in with fake details, box by box.",
          steps: [
            {
              do: "Find the フリガナ box and take the pen",
              see: "Haruka points to a narrow row above the name, with a light grid. “ここに カタカナで。” — Here, in katakana."
            },
            {
              do: "Write the reading of “Sam Smith”",
              ask: "Which is right?",
              replies: [
                "サン スミス",
                "サム スミス",
                "サム スミツ"
              ],
              right: 1,
              why: "Sam is サム, with ム (mu), not ン. Smith is スミス, with ス at the end, not ツ."
            },
            {
              do: "Read the practice email: haruka@mail.com",
              ask: "How do you say the @ sign?",
              replies: [
                "ドット",
                "アットマーク",
                "ハイフン"
              ],
              right: 1,
              why: "@ is アットマーク. ドット is the dot, and ハイフン is the hyphen."
            },
            {
              do: "Give the fake phone number, 070-4477-4094",
              ask: "How do you say the digit 4 in a phone number?",
              replies: [
                "し",
                "よ",
                "よん"
              ],
              right: 2,
              why: "On the phone people say よん for 4, because し sounds like “death” in some words and is easy to mishear."
            },
            {
              do: "Hand the card to Haruka and introduce yourself",
              see: "You say はじめまして. サムです. よろしく おねがいします. Haruka bows and says ありがとうございます. The form is done."
            }
          ],
          record: "Write your name in the furigana style, and a fake phone number in Japanese digits.",
          after: "You filled a Japanese form with a safe stand-in. At a real desk, only the details change."
        }
      },
      {
        translate: {
          ask: "Write in katakana (romaji is fine): Sam Smith",
          accept: [
            "サム スミス",
            "サムスミス",
            "samu sumisu"
          ],
          hint: "sa … su"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): Nice to meet you",
          accept: [
            "はじめまして",
            "hajimemashite"
          ],
          hint: "haji…"
        }
      },
      {
        listen: {
          text: "ゼロ きゅう ゼロ",
          ask: "Which digits did you hear?",
          replies: [
            "0 9 0",
            "0 4 0",
            "0 7 0"
          ],
          right: 0,
          why: "Zero kyū zero is 0-9-0, the start of many Japanese mobile numbers."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write your name in katakana, and a made-up phone number written out in Japanese digits.",
          example: "サム スミス · ゼロ ななゼロ の よんよんなな の ごろく"
        }
      },
      {
        say: "When a clerk reads your details back, listen for the digits and the email. Say はい if right, and いいえ, ちがいます, “no, that is wrong”, if not."
      },
      {
        say: "Names are easy to garble. If the clerk writes your name wrong, show your passport or phone and say it slowly once more. Politeness fixes most errors."
      },
      {
        check: {
          ask: "How do you say the dot in an email address aloud?",
          replies: [
            "ハイフン",
            "アットマーク",
            "ドット",
            "ゼロ"
          ],
          right: 2,
          why: "The dot is ドット (dotto). ハイフン is the hyphen and アットマーク is the @ sign."
        }
      },
      {
        phrase: {
          text: "メール アドレス",
          say: "mēru adoresu · meh-roo ah-doh-reh-soo",
          means: "email address"
        }
      },
      {
        say: "Reading forms is a skill you will use at every counter in Japan, and your name is the first thing on all of them. Now yours is ready."
      }
    ],
    recap: [
      "Many forms have a フリガナ box: your name’s reading in katakana. Copy the sound of your name, not its English spelling.",
      "@ is アットマーク and the dot is ドット. Spell letters aloud with their English names in katakana: エス エー エム.",
      "Phone numbers are said digit by digit, joined by の, with よん, なな and きゅう for 4, 7 and 9, and ゼロ for 0.",
      "Practice with made-up details. Give your real ones only to the real desk."
    ],
    words: [
      {
        term: "フリガナ (furigana)",
        means: "the reading of a name (form box)",
        say: "foo-ree-gah-nah"
      },
      {
        term: "ローマじ (rōmaji)",
        means: "letters; romaji",
        say: "roh-mah-jee"
      },
      {
        term: "アットマーク (attomāku)",
        means: "the @ sign",
        say: "aht-toh-mah-koo"
      },
      {
        term: "ドット (dotto)",
        means: "dot",
        say: "dot-toh"
      },
      {
        term: "ハイフン (haifun)",
        means: "hyphen",
        say: "hah-ee-foon"
      },
      {
        term: "ゼロ (zero)",
        means: "zero",
        say: "zeh-roh"
      },
      {
        term: "メール (mēru)",
        means: "email; mail",
        say: "meh-roo"
      },
      {
        term: "なまえ (namae)",
        means: "name",
        say: "nah-mah-eh"
      },
      {
        term: "でんわ (denwa)",
        means: "telephone",
        say: "den-wah"
      },
      {
        term: "はじめまして (hajimemashite)",
        means: "nice to meet you",
        say: "hah-jee-meh-mah-shteh"
      },
      {
        term: "よろしく おねがいします",
        means: "please treat me kindly",
        say: "yoh-roh-shee-koo oh-neh-guy shee-mahss"
      }
    ],
    homework: {
      deed: "Fill a practice form in Japanese with safe made-up details",
      how: "1. On paper or in a document, draw a form with these boxes: フリガナ, ローマじ, メール, でんわ. 2. Fill them with your own name and fake contact details (a made-up phone number and sam@mail.com style email). 3. Say the email and the phone number aloud in Japanese. 4. Say はじめまして, your name and よろしく おねがいします to your phone’s voice recorder, and keep the file with your form."
    }
  },
  {
    id: "jpn102-11",
    title: "Shifts and messages: scheduling work with a colleague",
    minutes: 14,
    goals: [
      "Write a short, polite work message about the days and hours you can work",
      "Say no gently and clearly when a time does not work",
      "Read a weekly shift table and add up the hours"
    ],
    steps: [
      {
        say: "Your case: you have a part-time job at a café, and your manager, who is Japanese, sends you a message on LINE about next week’s shifts.",
        board: {
          title: "The message",
          lines: [
            "おつかれさまです。",
            "らいしゅうの シフトは どうですか。",
            "Next week’s shifts — what works?",
            "You reply today, in Japanese",
            "The tools: LINE, a calendar, a shift table"
          ]
        }
      },
      {
        say: "LINE is the messaging app most people in Japan use, at work and with friends. Whatever the app, a work message has the same four-part shape."
      },
      {
        say: "First, the greeting. おつかれさまです, literally “thank you for your hard work”, opens almost every message between coworkers. Then who you are.",
        board: {
          title: "A work message, in four parts",
          lines: [
            "おつかれさまです。サムです。",
            "らいしゅうの シフトです。",
            "げつようびと すいようびは くじから ごじまで はたらきます。",
            "よろしく おねがいします。"
          ]
        }
      },
      {
        say: "Say it at the start of a shift and in messages, even to a manager you see daily. In a Japanese workplace it is a basic courtesy, like “good morning”."
      },
      {
        phrase: {
          text: "おつかれさまです",
          say: "otsukaresama desu · oh-tsoo-kah-reh-sah-mah dess",
          means: "Hello, and thanks for your work (a coworker greeting)"
        }
      },
      {
        speak: {
          text: "らいしゅうの シフトです",
          say: "raishū no shifuto desu · rah-ee-shoo noh shee-foo-toh dess",
          means: "This is my shift for next week"
        }
      },
      {
        say: "Use the です・ます style with a manager and with customers, never the friendly short forms. You have learned that style, and it is the one work wants."
      },
      {
        say: "The workplace words are katakana again: シフト, shift, スケジュール, schedule, ミーティング, meeting, and アルバイト, a part-time job. Now the tools.",
        board: {
          title: "Workplace words",
          lines: [
            "シフト shifuto — shift",
            "スケジュール sukejūru — schedule",
            "ミーティング mītingu — meeting",
            "アルバイト arubaito — part-time job",
            "メール mēru — email · やすみ — day off"
          ]
        }
      },
      {
        phrase: {
          text: "げつようびは くじから はたらきます",
          say: "getsuyōbi wa kuji kara hatarakimasu · geh-tsoo-yoh-bee wah koo-jee kah-rah hah-tah-rah-kee-mahss",
          means: "On Monday I work from nine on"
        }
      },
      {
        check: {
          ask: "Which says “I work on Monday from nine to five”?",
          replies: [
            "げつようびに くじを ごじで はたらきます",
            "げつようびは くじから ごじまで はたらきます",
            "げつようびを くじまで ごじから はたらきます"
          ],
          right: 1,
          why: "Day with は as the topic, then から … まで for the stretch, then the verb last. Marks like に and を do not fit a span."
        }
      },
      {
        say: "Saying no is a skill. A flat “no” sounds cold in Japanese. A clear, polite way is すみません, then the plain fact: ちょっと むずかしい です.",
        board: {
          title: "Saying no politely",
          lines: [
            "すみません。",
            "もくようびは ちょっと むずかしい です。",
            "かようびは やすみ です。",
            "Be clear. Do not promise and cancel.",
            "わかりました — understood"
          ]
        }
      },
      {
        speak: {
          text: "もくようびは ちょっと むずかしい です",
          say: "mokuyōbi wa chotto muzukashii desu · moh-koo-yoh-bee wah chot-toh moo-zoo-kah-shee dess",
          means: "Thursday is a bit difficult"
        }
      },
      {
        check: {
          ask: "Your manager asks about Thursday and you cannot work. Which reply is polite and clear?",
          replies: [
            "はたらきません。",
            "もくようびは すみません、ちょっと むずかしい です。",
            "いいえ、ぜんぜん。"
          ],
          right: 1,
          why: "It says sorry, names the day and says it is difficult, so there is no confusion. The other two replies are too blunt for a manager."
        }
      },
      {
        phrase: {
          text: "わかりました",
          say: "wakarimashita · wah-kah-ree-mah-shtah",
          means: "Understood"
        }
      },
      {
        say: "Reply fast. A short わかりました tells your manager the message arrived and was understood. Silence makes people wonder if you saw it."
      },
      {
        say: "Be honest about your availability. It is better to say no today than to promise and miss a shift. A reliable no is worth more than a shaky yes."
      },
      {
        phrase: {
          text: "よろしく おねがいします",
          say: "yoroshiku onegai shimasu · yoh-roh-shee-koo oh-neh-guy shee-mahss",
          means: "Please treat me kindly (closing a message)"
        }
      },
      {
        speak: {
          text: "かようびは やすみ です",
          say: "kayōbi wa yasumi desu · kah-yoh-bee wah yah-soo-mee dess",
          means: "Tuesday is a day off"
        }
      },
      {
        say: "When you say “I cannot”, also say what you can do. “Thursday is hard, but Friday is fine” solves your manager’s problem."
      },
      {
        say: "Last, read the shift table your manager sends back. Each row is a day with a start and an end, and やすみ, yasumi, means a day off.",
        board: {
          title: "A shift table",
          lines: [
            "げつ  くじ 〜 ごじ",
            "か  やすみ",
            "すい  くじ 〜 ごじ",
            "もく  ごご ろくじ 〜 じゅうじ",
            "やすみ — day off"
          ]
        }
      },
      {
        solve: {
          title: "Hours in a week",
          prompt: "Your week is Monday 9:00 to 5:00, Wednesday 9:00 to 5:00 and Thursday 6:00 p.m. to 10:00 p.m. How many hours do you work in total?",
          answer: 20,
          unit: "hours",
          hints: [
            "Monday: 9 to 5 is 8 hours. Wednesday is the same.",
            "6 p.m. to 10 p.m. is 4 hours."
          ],
          solution: "Monday 9 to 5 is 8 hours. Wednesday: 8 hours. Thursday 6 to 10 p.m.: 4 hours. 8 + 8 + 4 = 20.",
          after: "Twenty. Adding your hours is how you check your pay, and your own limits too."
        }
      },
      {
        lab: {
          title: "Building a shift table at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table. I have a wall board and a brass clock. Fill in a week’s shifts, the way a manager would.",
          steps: [
            {
              do: "Hang the week board and write the days",
              see: "Seven columns, げつ to にち. Under か, you write やすみ, because the café is closed on Tuesdays in this exercise."
            },
            {
              do: "Fill Monday: 9 to 5",
              ask: "How do you write it in Japanese?",
              replies: [
                "くじ から ごじ まで",
                "くじ に ごじ を",
                "くじ で ごじ に"
              ],
              right: 0,
              why: "から … まで is the stretch “from … to”. に marks a single moment, and で marks a place."
            },
            {
              do: "Thursday is a late shift. Set the clock to 6 p.m.",
              ask: "How do you say it?",
              replies: [
                "ごぜん ろくじ",
                "ごご ろくじ",
                "ごご よんじ"
              ],
              right: 1,
              why: "Evening is ごご, and six o’clock is ろくじ: gogo rokuji."
            },
            {
              do: "Confirm by message",
              see: "You write: わかりました。 げつようびと すいようびは くじから ごじまで、 もくようびは ごご ろくじから です。 The table and the message match."
            }
          ],
          record: "Write the days you can work next week in Japanese, with hours, and one day off.",
          after: "You built a table and a matching message. Checking one against the other is how real teams avoid mistakes."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I work Wednesday from nine to five",
          accept: [
            "すいようびは くじから ごじまで はたらきます",
            "suiyōbi wa kuji kara goji made hatarakimasu",
            "suiyobi wa kuji kara goji made hatarakimasu"
          ],
          hint: "suiyōbi … hatarakimasu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): Understood",
          accept: [
            "わかりました",
            "wakarimashita"
          ],
          hint: "waka…"
        }
      },
      {
        listen: {
          text: "かようびは やすみ です",
          ask: "What does she say?",
          replies: [
            "Tuesday is a day off",
            "Tuesday I work",
            "Friday is a day off"
          ],
          right: 0,
          why: "Kayōbi wa yasumi desu: Tuesday (fire day) is a day off. Yasumi means a break or a day off."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write a short message to a manager: two days and times you can work next week, and one day you cannot, politely.",
          example: "おつかれさまです。 げつようびと すいようびは くじから ごじまで はたらきます。 もくようびは すみません、ちょっと むずかしい です。 よろしく おねがいします。"
        }
      },
      {
        say: "In many Japanese workplaces, arriving a few minutes early is normal, so check yours. Put each confirmed shift in your calendar with a reminder."
      }
    ],
    recap: [
      "A work message has four parts: おつかれさまです and your name, the topic, the details, and よろしく おねがいします.",
      "Use the です・ます style with managers and customers, and から … まで for a stretch of hours.",
      "To say no, say すみません, then the plain fact: ちょっと むずかしい です. Be honest about your time.",
      "Read a shift table row by row, add up the hours, and put confirmed shifts in your calendar."
    ],
    words: [
      {
        term: "おつかれさまです (otsukaresama desu)",
        means: "hello; thanks for your work",
        say: "oh-tsoo-kah-reh-sah-mah dess"
      },
      {
        term: "シフト (shifuto)",
        means: "shift",
        say: "shee-foo-toh"
      },
      {
        term: "スケジュール (sukejūru)",
        means: "schedule",
        say: "soo-keh-joo-roo"
      },
      {
        term: "ミーティング (mītingu)",
        means: "meeting",
        say: "mee-teen-goo"
      },
      {
        term: "アルバイト (arubaito)",
        means: "part-time job",
        say: "ah-roo-bye-toh"
      },
      {
        term: "やすみ (yasumi)",
        means: "day off; break",
        say: "yah-soo-mee"
      },
      {
        term: "らいしゅう (raishū)",
        means: "next week",
        say: "rah-ee-shoo"
      },
      {
        term: "わかりました (wakarimashita)",
        means: "understood",
        say: "wah-kah-ree-mah-shtah"
      },
      {
        term: "すみません (sumimasen)",
        means: "excuse me; sorry",
        say: "soo-mee-mah-sen"
      },
      {
        term: "むずかしい (muzukashii)",
        means: "difficult",
        say: "moo-zoo-kah-shee"
      }
    ],
    homework: {
      deed: "Write a work-availability message in Japanese and calendar it",
      how: "1. Imagine a job and list the two days and hours you could really work next week, and one day you could not. 2. Write the message in four parts: greeting and name, the topic, your days and hours with から … まで, and よろしく おねがいします. 3. Add up the hours. 4. Put the shifts in a calendar app (Google Calendar or your phone’s) with a reminder, and take a screenshot. Keep the message and the screenshot.",
      link: "https://calendar.google.com"
    }
  },
  {
    id: "jpn102-12",
    title: "Helping a customer choose: recommendations and a shop sign",
    minutes: 14,
    goals: [
      "Describe a product and recommend one with これ, あまい, からい and おすすめ",
      "Read an ingredient list in katakana and handle an allergy question safely",
      "Write a short, honest shop sign (a POP) for a product"
    ],
    steps: [
      {
        say: "Your case: you help at a snack shop near a station, and many guests are from Japan. A woman holds two snacks and asks which is good.",
        board: {
          title: "The guest",
          lines: [
            "She holds a cookie and a chocolate",
            "どれが おすすめ ですか。",
            "Which do you recommend?",
            "You describe, recommend, and stay honest",
            "Then you make a sign for the next guest"
          ]
        }
      },
      {
        say: "Two new words. どれ means “which one” out of several, and おすすめ means “recommended”. So どれが おすすめ ですか is the question you will hear most."
      },
      {
        say: "Describe first, recommend second. These are the words you need, and you already own the grammar.",
        board: {
          title: "Describe and recommend",
          lines: [
            "これは あまい です — this is sweet",
            "これは からい です — this is spicy",
            "あまり あまくない です — not very sweet",
            "これが おすすめ です — I recommend this",
            "なにが すきですか — what do you like?"
          ]
        }
      },
      {
        phrase: {
          text: "これは あまい です",
          say: "kore wa amai desu · koh-reh wah ah-my dess",
          means: "This is sweet"
        }
      },
      {
        phrase: {
          text: "これが おすすめ です",
          say: "kore ga osusume desu · koh-reh gah oh-soo-soo-meh dess",
          means: "I recommend this one"
        }
      },
      {
        speak: {
          text: "あまり あまくない です",
          say: "amari amakunai desu · ah-mah-ree ah-mah-koo-nye dess",
          means: "It is not very sweet"
        }
      },
      {
        speak: {
          text: "なにが すきですか",
          say: "nani ga suki desu ka · nah-nee gah skee dess kah",
          means: "What do you like?"
        }
      },
      {
        check: {
          ask: "How do you say “I recommend this one”?",
          replies: [
            "これで おすすめ です",
            "これに おすすめ です",
            "これが おすすめ です",
            "これを おすすめ です"
          ],
          right: 2,
          why: "が marks the one picked out from the choices: これが おすすめ です. The other particles do not fit with おすすめ です."
        }
      },
      {
        say: "Tone matters in a recommendation. Say what you think in a calm voice and let the guest decide. A guest who feels pushed will not come back."
      },
      {
        phrase: {
          text: "どれが おすすめ ですか",
          say: "dore ga osusume desu ka · doh-reh gah oh-soo-soo-meh dess kah",
          means: "Which do you recommend?"
        }
      },
      {
        phrase: {
          text: "からい です",
          say: "karai desu · kah-rye dess",
          means: "It is spicy"
        }
      },
      {
        say: "Recommend what is true. If you have not tried it, say so. まだ です means “not yet”, and it is a better answer than a made-up opinion."
      },
      {
        say: "Now labels. Ingredient lists use many katakana words, and packaged food usually lists its ingredients and allergens. Learn the common ones.",
        board: {
          title: "Reading a label",
          lines: [
            "ミルク  milk",
            "チーズ  cheese",
            "ナッツ nattsu · ピーナッツ pīnattsu",
            "クッキー  cookie · チョコレート  chocolate",
            "アレルギー  allergy"
          ]
        }
      },
      {
        say: "A guest says アレルギー and points at a cookie. If you can read the label and are sure, tell her. If not, ask a coworker or your manager. Never guess."
      },
      {
        explain: {
          ask: "In your own words: what do you do when a guest tells you about an allergy and you are not sure what is in a product?",
          look: [
            "ask",
            "manager",
            "guess"
          ],
          model: "I do not guess. I say one moment, read the label if I can, and ask a coworker or my manager before I answer."
        }
      },
      {
        speak: {
          text: "まだ です",
          say: "mada desu · mah-dah dess",
          means: "Not yet (I have not tried it)"
        }
      },
      {
        say: "Prices and numbers on a sign come in JPN 103. Until then, write the price in digits with the dollar sign, as a shop in your own town would."
      },
      {
        say: "Last, the sign. A POP is the small hand-drawn sign beside a product in a Japanese shop. It is short: a name, a few words that sell it, and a price.",
        board: {
          title: "A POP sign",
          lines: [
            "ココア クッキー",
            "おすすめ！",
            "あまり あまくない です",
            "とても おいしい です",
            "$3.00 (prices come in JPN 103)"
          ]
        }
      },
      {
        say: "Keep it honest and short, with only true things. Check each word, then ask your manager before it goes on the shelf. Katakana makes it stand out."
      },
      {
        check: {
          ask: "Which sign line is honest and polite?",
          replies: [
            "せかいで いちばん おいしい！",
            "あまり あまくない です。",
            "ぜんぶ アレルギー なし！"
          ],
          right: 1,
          why: "It says a true, small thing. A bold claim about taste you cannot prove, or “no allergens”, may be false and can hurt someone."
        }
      },
      {
        say: "At the end of the day, report to your manager in two or three lines: what you did, what a guest asked, what to change. Short, specific and calm."
      },
      {
        lab: {
          title: "A guest at the noodle counter",
          at: 2,
          intro: "Come to the noodle counter. Daigo is playing a guest with two snacks, and he has questions. Answer him as a shop helper.",
          steps: [
            {
              do: "Daigo asks: どれが おすすめ ですか",
              ask: "What is he asking?",
              replies: [
                "Which do you recommend?",
                "How much is it?",
                "Where is it?"
              ],
              right: 0,
              why: "どれ is “which one” and おすすめ is “recommended”. He wants your pick."
            },
            {
              do: "You taste the cookie. It is very sweet",
              ask: "Which sentence says it is sweet?",
              replies: [
                "これは からい です",
                "これは あまい です",
                "これは つめたい です"
              ],
              right: 1,
              why: "あまい is sweet. からい is spicy and つめたい is cold."
            },
            {
              do: "He says he likes spicy things",
              see: "He answers: からい ものが すき です. “I like spicy things.” You pick the chili cracker and say これが おすすめ です."
            },
            {
              do: "He points at a bag and says アレルギー",
              ask: "What is your first move?",
              replies: [
                "Say it is fine",
                "Read the label, and ask your manager if unsure",
                "Look away"
              ],
              right: 1,
              why: "Read what you can and ask when unsure. The label and your manager know more than your memory."
            },
            {
              do: "Write a sign for the chili cracker",
              see: "You write: チリ クラッカー · おすすめ！ · からい です. Daigo reads it and nods: short, true and easy to see."
            }
          ],
          record: "Write a three-line POP for one thing you really like, using only true words.",
          after: "You recommended, checked and wrote. That is a full customer’s visit, from one question to one sign."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): This is sweet",
          accept: [
            "これは あまい です",
            "これはあまいです",
            "kore wa amai desu"
          ],
          hint: "kore wa … desu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I recommend this one",
          accept: [
            "これが おすすめ です",
            "これがおすすめです",
            "kore ga osusume desu"
          ],
          hint: "kore ga … desu"
        }
      },
      {
        listen: {
          text: "どれが おすすめ ですか",
          ask: "What did the guest ask?",
          replies: [
            "Which do you recommend?",
            "Is it sweet?",
            "Where is it?"
          ],
          right: 0,
          why: "Dore ga osusume desu ka: “Which one do you recommend?”. You will hear it in any shop or restaurant."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        say: "Your homework is a real sign. You will write one, check it and show it to a person."
      }
    ],
    recap: [
      "どれ is “which one”, おすすめ is “recommended”, これ is “this”. これが おすすめ です picks one from the choices.",
      "Describe with あまい, からい and the negatives you know. If you have not tried it, say まだ です.",
      "Ingredients are often katakana: ミルク, チーズ, ナッツ. Never guess about an allergy: read the label, and ask your manager.",
      "A POP sign is short and true: a name, a few good words, and a price."
    ],
    words: [
      {
        term: "これ (kore)",
        means: "this (thing)",
        say: "koh-reh"
      },
      {
        term: "どれ (dore)",
        means: "which one",
        say: "doh-reh"
      },
      {
        term: "おすすめ (osusume)",
        means: "recommended; a recommendation",
        say: "oh-soo-soo-meh"
      },
      {
        term: "あまい (amai)",
        means: "sweet",
        say: "ah-my"
      },
      {
        term: "からい (karai)",
        means: "spicy",
        say: "kah-rye"
      },
      {
        term: "まだ です (mada desu)",
        means: "not yet",
        say: "mah-dah dess"
      },
      {
        term: "ミルク (miruku)",
        means: "milk",
        say: "mee-roo-koo"
      },
      {
        term: "チーズ (chīzu)",
        means: "cheese",
        say: "chee-zoo"
      },
      {
        term: "ナッツ (nattsu)",
        means: "nuts",
        say: "naht-tsoo"
      },
      {
        term: "クッキー (kukkī)",
        means: "cookie",
        say: "kook-kee"
      },
      {
        term: "チョコレート (chokorēto)",
        means: "chocolate",
        say: "choh-koh-reh-toh"
      }
    ],
    homework: {
      deed: "Write and check a three-line shop sign (a POP) in Japanese",
      how: "1. Pick a real snack or drink you know well. 2. Write a POP in Japanese: its name in katakana, one honest description, and one recommendation line. 3. Check every word against a dictionary and check that every claim is true. 4. Show it to a friend and ask them which word they noticed first. Keep the sign.",
      link: "https://jisho.org"
    }
  },
  {
    id: "jpn102-13",
    title: "Plan it: choose your reader and outline your sheet",
    minutes: 13,
    goals: [
      "Choose who your sheet is for and what it must say",
      "Outline five parts, each with a sentence pattern you already know",
      "Look up the words you need and pick the right dictionary entry"
    ],
    steps: [
      {
        say: "Welcome to your project. You will make a one-page self-introduction in Japanese, and a 60-second recording of you reading it. It is yours to keep.",
        board: {
          title: "Your project",
          lines: [
            "A one-page self-introduction (じこしょうかい)",
            "Plus a 60-second recording of you",
            "For a real reader: a tutor, a friend, a partner",
            "Four steps: plan, do, check, show",
            "Everything you need, you already know"
          ]
        }
      },
      {
        say: "A project begins with the reader. Who will read it? A real person decides how polite you are and what you leave in. Pick one now."
      },
      {
        say: "Safety first. Use your first name only. Leave out your address, phone, school and anything that could find you. Then you can share the sheet freely."
      },
      {
        say: "Now the parts. A good introduction is short, and every part uses a pattern you own. Five parts will fit on one page and read in a minute.",
        board: {
          title: "The five parts",
          lines: [
            "1  はじめまして · your name in katakana",
            "2  Your day: three times",
            "3  Your week: days of school or work",
            "4  What you like: three or four opinions",
            "5  Closing: よろしく おねがいします"
          ]
        }
      },
      {
        phrase: {
          text: "はじめまして。アンナです",
          say: "hajimemashite. Anna desu · hah-jee-meh-mah-shteh. ahn-nah dess",
          means: "Nice to meet you. I am Anna"
        }
      },
      {
        say: "Each part has a pattern. Name: わたしは … です. Day: time に … ます. Week: day から day まで. Likes: … が すき です. You have used all four.",
        board: {
          title: "Patterns you own",
          lines: [
            "わたしは アンナ です",
            "ろくじに おきます / ごごに かえります",
            "げつようびから きんようびまで べんきょうします",
            "ギターが すき です · ラーメンが だいすき です"
          ]
        }
      },
      {
        phrase: {
          text: "ごご ごじに うちに かえります",
          say: "gogo goji ni uchi ni kaerimasu · goh-goh goh-jee nee oo-chee nee kah-eh-ree-mahss",
          means: "I go home at 5 p.m."
        }
      },
      {
        phrase: {
          text: "ギターが すき です",
          say: "gitā ga suki desu · gee-tah gah skee dess",
          means: "I like the guitar"
        }
      },
      {
        say: "For words you do not have, use a dictionary. A free one is jisho.org: type English, and it shows kana, meanings and tags such as “common word”."
      },
      {
        say: "Choose with care. A dictionary lists many meanings. Take the one tagged common that fits your sentence, and copy its kana, not only the kanji."
      },
      {
        check: {
          ask: "You look up “guitar” and get several entries. Which do you choose?",
          replies: [
            "An entry written only in kanji",
            "The common word in katakana: ギター",
            "The shortest entry",
            "The one with the most meanings"
          ],
          right: 1,
          why: "Borrowed words like guitar are written in katakana, and the common entry is the one people really use. You can read ギター already."
        }
      },
      {
        solve: {
          title: "A minute, shared out",
          prompt: "Your recording must be 60 seconds, and your sheet has 5 parts. If each part gets the same time, how many seconds is that for each?",
          answer: 12,
          unit: "seconds",
          hints: [
            "Divide the total by the number of parts.",
            "60 divided by 5."
          ],
          solution: "60 ÷ 5 = 12 seconds a part. That is about one or two short sentences, so each part must be short.",
          after: "Twelve seconds a part. That is a good reason to keep the sentences short."
        }
      },
      {
        speak: {
          text: "わたしは アンナ です",
          say: "watashi wa Anna desu · wah-tah-shee wah ahn-nah dess",
          means: "I am Anna"
        }
      },
      {
        speak: {
          text: "まいあさ しちじに おきます",
          say: "maiasa shichiji ni okimasu · mah-ee-ah-sah shee-chee-jee nee oh-kee-mahss",
          means: "I get up at seven every morning"
        }
      },
      {
        speak: {
          text: "スポーツが だいすき です",
          say: "supōtsu ga daisuki desu · soo-poh-tsoo gah dye-skee dess",
          means: "I love sports"
        }
      },
      {
        explain: {
          ask: "In your own words: who is your reader, and what are the five parts of your sheet? Why keep it short?",
          look: [
            "reader",
            "five",
            "short"
          ],
          model: "My reader is a friend. The sheet has my name, my day, my week, what I like and a closing. It is short so I can read it in a minute and so it is easy to check."
        }
      },
      {
        say: "Write each part as a plain English sentence first. If you cannot say it simply in English, you will not be able to say it in Japanese.",
        board: {
          title: "From English to Japanese",
          lines: [
            "English: I like the guitar.",
            "Pattern: thing + が + すき です",
            "Japanese: ギターが すき です。",
            "One idea per sentence",
            "Check it against a pattern you own"
          ]
        }
      },
      {
        say: "Order matters too. Put the parts the reader needs first: who you are, then what you do, then what you like, then the closing. Read it as they would."
      },
      {
        check: {
          ask: "Which part of your sheet needs the particle が?",
          replies: [
            "The name line",
            "The day line",
            "The likes line",
            "The closing"
          ],
          right: 2,
          why: "The likes line: ギターが すき です. Suki takes が for the thing liked. The other parts use は, に or neither."
        }
      },
      {
        phrase: {
          text: "まいにち にほんごを べんきょうします",
          say: "mainichi nihongo o benkyō shimasu · mah-ee-nee-chee nee-hohn-goh oh ben-kyoh shee-mahss",
          means: "I study Japanese every day"
        }
      },
      {
        lab: {
          title: "Laying out the plan at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table. I have laid out five cards on the board, one for each part of the sheet. Put the plan in order.",
          steps: [
            {
              do: "Read the five cards",
              see: "Name, day, week, likes, closing. The first and last are the same for everyone. The three in between are yours."
            },
            {
              do: "Pick the card for “I like the guitar”",
              ask: "Which particle belongs on the thing you like?",
              replies: [
                "を",
                "が",
                "で"
              ],
              right: 1,
              why: "Suki is an adjective, so the thing you like takes が: ギターが すき です."
            },
            {
              do: "Look up “movie” in the dictionary on the table",
              ask: "Which entry would you use?",
              replies: [
                "The one tagged “common word”, えいが",
                "The longest entry",
                "Any entry in kanji"
              ],
              right: 0,
              why: "Choose the common word with a fitting meaning. えいが (eiga) is the everyday word for movie."
            },
            {
              do: "Read the list of what to leave out",
              ask: "Which belongs on the sheet?",
              replies: [
                "Your phone number",
                "Your home address",
                "Your first name"
              ],
              right: 2,
              why: "Your first name is safe. Phone, address and anything that finds you stay off a page you will share."
            }
          ],
          record: "Write your reader’s name and the five parts, in order, with one line of each.",
          after: "You have a reader, five parts, safe details and a clock for them. The hard part of any project is a clear plan."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I like the guitar",
          accept: [
            "ギターが すき です",
            "ギターが すきです",
            "gitā ga suki desu",
            "gita ga suki desu"
          ],
          hint: "gitā ga … desu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I get up at seven every morning",
          accept: [
            "まいあさ しちじに おきます",
            "まいあさ しちじに おきます",
            "maiasa shichiji ni okimasu"
          ],
          hint: "maiasa … okimasu"
        }
      },
      {
        listen: {
          text: "わたしは アンナ です",
          ask: "What did she say?",
          replies: [
            "I like Anna",
            "I am Anna",
            "Anna is here"
          ],
          right: 1,
          why: "Watashi wa Anna desu: “I am Anna.” This is the pattern for the first line of your sheet."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        say: "A good plan has a first step small enough to start today. Yours is one line: the name sentence. You can write it before you finish this lesson."
      },
      {
        say: "Plans also change. If a part will not fit, cut it. A short sheet you finish is better than a long one you never show."
      },
      {
        say: "A plan this small can be finished in one sitting. Next lesson, you write it."
      }
    ],
    recap: [
      "Start with the reader. Use your first name only, and leave out your address, phone and school.",
      "Five parts: your name, your day, your week, what you like, and a closing. Each uses a pattern you already own.",
      "Use a dictionary for new words. Choose the entry tagged common whose meaning fits, and copy the kana.",
      "A 60-second recording means about 12 seconds a part, so keep every sentence short."
    ],
    words: [
      {
        term: "じこしょうかい (jikoshōkai)",
        means: "self-introduction",
        say: "jee-koh-shoh-kai"
      },
      {
        term: "しゅみ (shumi)",
        means: "hobby",
        say: "shoo-mee"
      },
      {
        term: "じしょ (jisho)",
        means: "dictionary",
        say: "jee-shoh"
      },
      {
        term: "ギター (gitā)",
        means: "guitar",
        say: "gee-tah"
      },
      {
        term: "スポーツ (supōtsu)",
        means: "sports",
        say: "soo-poh-tsoo"
      },
      {
        term: "えいが (eiga)",
        means: "movie",
        say: "eh-ee-gah"
      },
      {
        term: "ゲーム (gēmu)",
        means: "game",
        say: "geh-moo"
      },
      {
        term: "まいあさ (maiasa)",
        means: "every morning",
        say: "mah-ee-ah-sah"
      },
      {
        term: "まいばん (maiban)",
        means: "every evening",
        say: "mah-ee-bahn"
      },
      {
        term: "はじめまして",
        means: "nice to meet you",
        say: "hah-jee-meh-mah-shteh"
      }
    ],
    homework: {
      deed: "Plan your Japanese self-introduction sheet",
      how: "1. Choose your reader (a friend, a tutor, a language partner, or a person you will meet) and write their first name. 2. Write the five parts as an outline: for each, one English sentence and the Japanese pattern it will use. 3. Look up eight words you want (a hobby, a food, a place) on jisho.org, and write each with its kana and whether it is tagged “common”. 4. Write a list of what you will leave out (address, phone, school). Keep the page.",
      link: "https://jisho.org"
    }
  },
  {
    id: "jpn102-14",
    title: "Do it: write your sheet in Japanese and record it",
    minutes: 14,
    goals: [
      "Turn your outline into complete Japanese sentences, one at a time",
      "Lay the sheet out so a reader sees its five parts at a glance",
      "Record a first reading and mark where you stumble"
    ],
    steps: [
      {
        say: "Last time you planned. Today you do it. The aim is a finished first draft, not a perfect one. Perfect pages come from many drafts.",
        board: {
          title: "Drafting rules",
          lines: [
            "Write the English first",
            "Then one Japanese sentence a line",
            "Use only patterns you own",
            "Short beats clever",
            "Draft first, polish later"
          ]
        }
      },
      {
        say: "Write in kana only: hiragana and katakana. Kanji start in JPN 103. Leave a space between words, as in your textbooks, so every word is easy to see."
      },
      {
        say: "Take your outline one part at a time. Write the English first in the simplest words, then build the Japanese from a pattern you know."
      },
      {
        phrase: {
          text: "げつようびから きんようびまで べんきょうします",
          say: "getsuyōbi kara kinyōbi made benkyō shimasu",
          means: "I study Monday to Friday"
        }
      },
      {
        say: "Here is a sample sheet. Yours will be about you, but the shape is the same. Read it aloud once, and notice how short every line is.",
        board: {
          title: "A sample sheet",
          lines: [
            "はじめまして。アンナです。",
            "まいあさ しちじに おきます。",
            "げつようびから きんようびまで べんきょうします。",
            "ギターが すき です。ラーメンが だいすき です。",
            "よろしく おねがいします。"
          ]
        }
      },
      {
        speak: {
          text: "はじめまして。アンナです",
          say: "hajimemashite. Anna desu · hah-jee-meh-mah-shteh. ahn-nah dess",
          means: "Nice to meet you. I am Anna"
        }
      },
      {
        say: "Fix the weakest lines last. Draft all five parts first, even if two are rough. Five rough parts are easier to improve than one perfect part.",
        board: {
          title: "Order of work",
          lines: [
            "1  Name line (easy: you have it)",
            "2  Day: three times with に",
            "3  Week: から … まで",
            "4  Likes: が すき です",
            "5  Closing, then the recording"
          ]
        }
      },
      {
        phrase: {
          text: "まいにち あさごはんを たべます",
          say: "mainichi asagohan o tabemasu · mah-ee-nee-chee ah-sah-goh-hahn oh tah-beh-mahss",
          means: "I eat breakfast every day"
        }
      },
      {
        speak: {
          text: "ラーメンが だいすき です",
          say: "rāmen ga daisuki desu · rah-men gah dye-skee dess",
          means: "I love ramen"
        }
      },
      {
        say: "Layout is part of the work. Put a title on top, one part on each row, and leave room around the words. A page that is easy to see is easy to read."
      },
      {
        say: "Keep the day line concrete. Three real times beat a vague description: wake-up, a meal and bedtime say more than “I am busy” ever could.",
        board: {
          title: "A day line, three times",
          lines: [
            "しちじに おきます。",
            "じゅうにじに ひるごはんを たべます。",
            "じゅうじに ねます。",
            "Real times, real verbs",
            "Check each hour: よじ しちじ くじ"
          ]
        }
      },
      {
        phrase: {
          text: "じゅうじに ねます",
          say: "jūji ni nemasu · joo-jee nee neh-mahss",
          means: "I go to bed at ten"
        }
      },
      {
        say: "Now the recording. Use your phone’s voice memo. Read slowly, one beat at a time, and do not stop to fix mistakes in the first take."
      },
      {
        check: {
          ask: "Which sentence is correct for “I study Monday to Friday”?",
          replies: [
            "げつようびに きんようびを べんきょうします",
            "げつようびから きんようびまで べんきょうします",
            "げつようびで きんようびに べんきょうします"
          ],
          right: 1,
          why: "A span of days is から … まで, and the verb comes last. に and を mark a moment or an object, not a stretch."
        }
      },
      {
        solve: {
          title: "Will it fit in a minute?",
          prompt: "You read 5 lines in 48 seconds at a steady pace. If you add 2 more lines of the same length, how many seconds will it take?",
          answer: 67.2,
          tolerance: 1,
          unit: "seconds",
          hints: [
            "One line takes 48 ÷ 5 seconds.",
            "Seven lines in all, so multiply by 7."
          ],
          solution: "48 ÷ 5 = 9.6 seconds a line. 7 × 9.6 = 67.2 seconds, which is over 60. Cut one line or two.",
          after: "Over a minute. Cutting a line is how real writers meet a limit."
        }
      },
      {
        speak: {
          text: "げつようびから きんようびまで はたらきます",
          say: "getsuyōbi kara kinyōbi made hatarakimasu",
          means: "I work Monday to Friday"
        }
      },
      {
        say: "Number the lines on your draft, read it aloud with a timer, and put a small star where you stumble. You will fix those stars next time."
      },
      {
        check: {
          ask: "Your sheet runs 70 seconds when read. What is the best fix?",
          replies: [
            "Read faster",
            "Cut a line or shorten one",
            "Leave out よろしく おねがいします",
            "Add more lines"
          ],
          right: 1,
          why: "A limit is met by cutting. Reading faster hides mistakes, and the closing line is polite and short."
        }
      },
      {
        phrase: {
          text: "よろしく おねがいします",
          say: "yoroshiku onegai shimasu · yoh-roh-shee-koo oh-neh-guy shee-mahss",
          means: "Please treat me kindly (the closing line)"
        }
      },
      {
        say: "Keep every line small enough to say in one breath. If you run out of air, the sentence is too long for a beginner, and a short one will do."
      },
      {
        say: "Read each line aloud as soon as you write it. Your ear will catch a wrong sound before your eye catches a wrong letter."
      },
      {
        lab: {
          title: "Writing the sheet at the calligraphy desk",
          at: 1,
          intro: "Come to the calligraphy desk. Haruka has a big sheet and a brush. We will write the sample’s lines together, and you will check each one.",
          steps: [
            {
              do: "Write the title じこしょうかい at the top",
              see: "Haruka writes it in hiragana across the top, large and even, with room on both sides. “Large and even” is the whole trick of layout."
            },
            {
              do: "Write the name line for “Sam”",
              ask: "Which is right?",
              replies: [
                "わたしは サン です",
                "わたしは サム です",
                "わたしは ソム です"
              ],
              right: 1,
              why: "Sam is サム, with ム (mu). ン is a different sound and ソ is a look-alike of ン."
            },
            {
              do: "Write your wake-up line, for seven o’clock",
              ask: "Which is right?",
              replies: [
                "しちじを おきます",
                "しちじに おきます",
                "しちじで おきます"
              ],
              right: 1,
              why: "A moment in time takes に: しちじに おきます. を and で do not mark times."
            },
            {
              do: "Write your likes line",
              ask: "Which particle goes with すき です?",
              replies: [
                "が",
                "を",
                "に"
              ],
              right: 0,
              why: "The thing liked takes が. You have drilled this since Unit 1."
            }
          ],
          record: "Write your first draft line in each of the five parts, with a star on any line you are unsure of.",
          after: "Four lines written and checked. The rest of the draft is the same work, repeated."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): Nice to meet you. I am Sam",
          accept: [
            "はじめまして。サムです",
            "はじめまして サムです",
            "hajimemashite Samu desu",
            "hajimemashite samu desu"
          ],
          hint: "hajimemashite …"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I study Monday to Friday",
          accept: [
            "げつようびから きんようびまで べんきょうします",
            "getsuyōbi kara kinyōbi made benkyō shimasu",
            "getsuyobi kara kinyobi made benkyoushimasu"
          ],
          hint: "getsuyōbi kara … made"
        }
      },
      {
        listen: {
          text: "ギターが すき です",
          ask: "What does she like?",
          replies: [
            "The guitar",
            "Sports",
            "Ramen"
          ],
          right: 0,
          why: "Gitā ga suki desu: “I like the guitar.” ギター is a borrowed word, written in katakana."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write your first draft of the name line and the likes line, in kana only. Put a star next to any word you are unsure of.",
          example: "はじめまして。アンナです。 ギターが すき です。★"
        }
      },
      {
        say: "Draft done, recording made, stumbles starred. Next lesson you hunt for mistakes, and you ask a real person to look."
      }
    ],
    recap: [
      "Write in kana only, with spaces between words, one Japanese sentence a line, using patterns you know.",
      "Lay the page out clearly: a title on top, one part on each row, and room around the words.",
      "Record a first reading without stopping, time it, and star every place you stumble.",
      "A limit is met by cutting: if a reading runs long, shorten or remove a line."
    ],
    words: [
      {
        term: "じこしょうかい (jikoshōkai)",
        means: "self-introduction",
        say: "jee-koh-shoh-kai"
      },
      {
        term: "かきます (kakimasu)",
        means: "write",
        say: "kah-kee-mahss"
      },
      {
        term: "よみます (yomimasu)",
        means: "read",
        say: "yoh-mee-mahss"
      },
      {
        term: "おなじ (onaji)",
        means: "the same",
        say: "oh-nah-jee"
      },
      {
        term: "ラーメン (rāmen)",
        means: "ramen",
        say: "rah-men"
      },
      {
        term: "スポーツ (supōtsu)",
        means: "sports",
        say: "soo-poh-tsoo"
      },
      {
        term: "ゆっくり (yukkuri)",
        means: "slowly",
        say: "yook-koo-ree"
      },
      {
        term: "よろしく おねがいします",
        means: "please treat me kindly",
        say: "yoh-roh-shee-koo oh-neh-guy shee-mahss"
      },
      {
        term: "まいあさ (maiasa)",
        means: "every morning",
        say: "mah-ee-ah-sah"
      },
      {
        term: "はじめまして",
        means: "nice to meet you",
        say: "hah-jee-meh-mah-shteh"
      }
    ],
    homework: {
      deed: "Write your first draft in Japanese and record yourself reading it",
      how: "1. Write all five parts of your sheet in kana, one sentence a line, with spaces between words. Put the title on top and give each part its own row. 2. Number the lines. 3. Record yourself reading it slowly on your phone’s voice memo, and note the length. 4. Put a star by every word you stumbled on or are unsure of. Keep the page and the recording."
    }
  },
  {
    id: "jpn102-15",
    title: "Check and improve: an error hunt and a second pair of eyes",
    minutes: 14,
    goals: [
      "Run a checklist that finds the usual mistakes in your own Japanese",
      "Ask a real person for corrections and use them well",
      "Keep a before-and-after log of what you changed"
    ],
    steps: [
      {
        say: "A first draft is never finished. Today you improve yours in two ways: first you hunt for mistakes yourself, then you ask a real person to look.",
        board: {
          title: "The error hunt",
          lines: [
            "1  Verb last? One verb a sentence",
            "2  Particles: を に で が は",
            "3  Beats: ー ッ ン and small ャ ュ ョ",
            "4  Look-alikes: シ ツ ソ ン",
            "5  Hours: よじ しちじ くじ · ふん / ぷん"
          ]
        }
      },
      {
        say: "Go down the list in order, one check at a time. A tired reader sees what is meant. A careful one sees what is on the page."
      },
      {
        say: "Style comes next. Keep です and ます everywhere, with no short plain forms. Sort every adjective into い or な, and check its negative.",
        board: {
          title: "Style check",
          lines: [
            "です・ます in every line",
            "い: くない · な: じゃ ないです",
            "いい → よくない",
            "Names by sound, in katakana",
            "Look up any word you are unsure of"
          ]
        }
      },
      {
        say: "Let me show you a worked hunt. This line says ごご ごじを うちに かえります. Check 2 fails: a time takes に, not を. The fix is ごご ごじに."
      },
      {
        phrase: {
          text: "ごご ごじに うちに かえります",
          say: "gogo goji ni uchi ni kaerimasu · goh-goh goh-jee nee oo-chee nee kah-eh-ree-mahss",
          means: "I go home at 5 p.m. (corrected)"
        }
      },
      {
        solve: {
          title: "Hunt the mistakes",
          prompt: "Five lines: 1 ごご ごじに うちに かえります · 2 ギターを すき です · 3 よんじに おきます · 4 カフェに コーヒーを のみます · 5 げつようびから きんようびまで はたらきます. How many lines have a mistake?",
          answer: 3,
          unit: "lines",
          hints: [
            "Line 2: what does suki take? Line 3: how is 4 o’clock said?",
            "Line 4: is the café where you go, or where you drink?"
          ],
          solution: "Line 2 needs が: ギターが すき です. Line 3 needs よじ: よじに おきます. Line 4 needs で: カフェで コーヒーを のみます. Lines 1 and 5 are right, so 3 lines have mistakes.",
          after: "Three. Notice the mistakes are the same ones from Units 1 and 2. They come back until you check for them."
        }
      },
      {
        speak: {
          text: "よじに おきます",
          say: "yoji ni okimasu · yoh-jee nee oh-kee-mahss",
          means: "I get up at four (corrected)"
        }
      },
      {
        say: "Now the second pair of eyes. A tutor, a teacher, a language partner or a friend who knows Japanese sees what you cannot. Choose one, and ask politely."
      },
      {
        say: "Safety: share only your sheet, with your first name. Never share your address, phone or school. If you do not know the person, ask a teacher first."
      },
      {
        say: "A request that is easy to answer works best. Say what the page is, what you want, and how little time it needs. Close with a thank-you.",
        board: {
          title: "Asking for corrections",
          lines: [
            "“Hi, I made a one-page introduction in Japanese.",
            "Could you look for mistakes? Five minutes is fine.",
            "I will not argue, I just want to learn.”",
            "Close: ありがとうございます",
            "Then keep a before-and-after log"
          ]
        }
      },
      {
        check: {
          ask: "A friend corrects a line you thought was right. What do you do?",
          replies: [
            "Argue until she agrees",
            "Ask why, log it, and fix the line",
            "Ignore it",
            "Delete the line"
          ],
          right: 1,
          why: "Asking why turns a correction into a lesson, and a log makes sure you remember it. Arguing or ignoring wastes the help."
        }
      },
      {
        say: "One more habit: read the draft backward, one sentence at a time, from the last line to the first. It stops you from reading what you meant."
      },
      {
        say: "Another: check by passes. Do all the particles in one pass, then all the beats, then all the hours. One kind of mistake at a time is easier to see.",
        board: {
          title: "Check by passes",
          lines: [
            "Pass 1: verbs at the end",
            "Pass 2: every を に で が は",
            "Pass 3: beats and look-alikes",
            "Pass 4: hours and minutes",
            "Pass 5: read aloud, slowly"
          ]
        }
      },
      {
        check: {
          ask: "A good way to find your own mistakes is to…",
          replies: [
            "Reread the whole thing once, quickly",
            "Check one kind of mistake per pass, and read it aloud",
            "Trust that it is fine",
            "Translate it into English only"
          ],
          right: 1,
          why: "One kind of mistake per pass is easier to spot, and reading aloud catches what the eye skips. A single quick look finds little."
        }
      },
      {
        phrase: {
          text: "ちがいます",
          say: "chigaimasu · chee-guy-mahss",
          means: "That is wrong; no, that is not right"
        }
      },
      {
        phrase: {
          text: "もういちど おねがいします",
          say: "mō ichido onegai shimasu · moh ee-chee-doh oh-neh-guy shee-mahss",
          means: "Once more, please"
        }
      },
      {
        say: "Take your time. A real check of a one-page sheet takes about twenty minutes, and every mistake you catch now is one nobody else sees."
      },
      {
        say: "Your log has three columns: before, after and why. One line a change. After a week, the “why” column is a list of your own most common mistakes."
      },
      {
        speak: {
          text: "ありがとうございます",
          say: "arigatō gozaimasu · ah-ree-gah-toh goh-zah-ee-mahss",
          means: "Thank you very much"
        }
      },
      {
        phrase: {
          text: "まちがい",
          say: "machigai · mah-chee-guy",
          means: "a mistake"
        }
      },
      {
        lab: {
          title: "The error hunt at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table. I have pinned a draft to the board with four mistakes in it. Find each one, and say how you would fix it.",
          steps: [
            {
              do: "Read the draft once, aloud",
              see: "Four lines of kana. Read it slowly. Some of it sounds strange. Mark any line that does."
            },
            {
              do: "Line one says: ギターを すき です",
              ask: "What is the fix?",
              replies: [
                "ギターが すき です",
                "ギターに すき です",
                "ギターで すき です"
              ],
              right: 0,
              why: "Suki is an adjective, so the thing liked takes が, not を."
            },
            {
              do: "Line two says: げつようびに きんようびまで",
              ask: "What is the fix?",
              replies: [
                "げつようびを きんようびまで",
                "げつようびから きんようびまで",
                "げつようびで きんようびまで"
              ],
              right: 1,
              why: "A span is から … まで. に marks a single moment."
            },
            {
              do: "Line three says: しちじ ろくぷん",
              ask: "What is the fix?",
              replies: [
                "しちじ ろくふん",
                "ななじ ろくぷん",
                "しちじ ろっぷん"
              ],
              right: 2,
              why: "Six minutes is ろっぷん. Rokupun is not a word, so the small っ is missing. Rokufun is wrong too."
            },
            {
              do: "Write all three fixes in the log",
              see: "Before, after, why, three rows. The table on the board has a fourth row waiting for your own next mistake."
            }
          ],
          record: "Write three changes from your own draft in the before, after and why form.",
          after: "Finding your own mistakes is the skill. Teachers cannot always be there, but you always can."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I like tennis (the right particle)",
          accept: [
            "テニスが すき です",
            "テニスが すきです",
            "tenisu ga suki desu"
          ],
          hint: "tenisu ga … desu"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): Thank you very much",
          accept: [
            "ありがとうございます",
            "arigatō gozaimasu",
            "arigatou gozaimasu",
            "arigato gozaimasu"
          ],
          hint: "arigatō …"
        }
      },
      {
        listen: {
          text: "よじに おきます",
          ask: "What time did you hear?",
          replies: [
            "At 4 o’clock",
            "At 7 o’clock",
            "At 9 o’clock"
          ],
          right: 0,
          why: "Yoji is 4 o’clock, the irregular reading. Seven is しちじ and nine is くじ."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        note: {
          prompt: "Write the three mistakes you most often make in Japanese so far, and one check for each.",
          example: "を for が → check what takes が · よんじ → よじ · 3 beats"
        }
      },
      {
        speak: {
          text: "まちがい",
          say: "machigai · mah-chee-guy",
          means: "a mistake"
        }
      },
      {
        say: "When your log has five changes and a second pair of eyes has seen it, version two is ready. Next, you finish it and show it."
      }
    ],
    recap: [
      "Hunt in order: verb last, particles, beats, look-alikes, then hours and minutes. Keep です・ます throughout.",
      "The usual mistakes: を for が, に for で, よんじ for よじ, and a missing small っ.",
      "Ask a real person with a short, polite request, and share only your sheet and first name.",
      "Keep a log of before, after and why. It becomes a list of your own mistakes to watch."
    ],
    words: [
      {
        term: "まちがい (machigai)",
        means: "a mistake",
        say: "mah-chee-guy"
      },
      {
        term: "ありがとうございます",
        means: "thank you very much",
        say: "ah-ree-gah-toh goh-zah-ee-mahss"
      },
      {
        term: "おしえます (oshiemasu)",
        means: "teach; tell",
        say: "oh-shee-eh-mahss"
      },
      {
        term: "ただしい (tadashii)",
        means: "correct; right",
        say: "tah-dah-shee"
      },
      {
        term: "せんせい (sensei)",
        means: "teacher",
        say: "sen-say"
      },
      {
        term: "チェック (chekku)",
        means: "check",
        say: "cheh-kkoo"
      },
      {
        term: "よじ (yoji)",
        means: "4 o’clock",
        say: "yoh-jee"
      },
      {
        term: "ろっぷん (roppun)",
        means: "six minutes",
        say: "rop-poon"
      },
      {
        term: "じゃ ないです (ja nai desu)",
        means: "is not (for な words)",
        say: "jah nye dess"
      },
      {
        term: "わかりません (wakarimasen)",
        means: "I don’t understand",
        say: "wah-kah-ree-mah-sen"
      }
    ],
    homework: {
      deed: "Hunt your mistakes, get a second opinion and make version 2",
      how: "1. Go through your draft with the five-point error hunt and mark every mistake. 2. Fix them and write each change in a log with three columns: before, after, why (at least five changes). 3. Ask a real person (a tutor, teacher or friend who knows Japanese) to look for mistakes, sharing only your sheet and first name. 4. Re-record your reading as version 2 and compare the length with version 1. Keep the log, the new page and the new recording."
    }
  },
  {
    id: "jpn102-16",
    title: "Finish and show: sheet, résumé line and your next step",
    minutes: 14,
    goals: [
      "Finish a clean final copy and a better recording as a portfolio piece",
      "Describe your Japanese honestly on a résumé and in an interview",
      "Choose what to learn next"
    ],
    steps: [
      {
        say: "This is the last lesson of the project. You finish the sheet, you learn to show it, and you choose where to go next. Finishing is a skill of its own.",
        board: {
          title: "Finish",
          lines: [
            "A clean final copy, titled and dated",
            "A recording you are proud of",
            "A short log of what you changed",
            "Saved in two places",
            "Then shown to a real person"
          ]
        }
      },
      {
        say: "Make the final copy neat. Write or type it large, with the title on top, your first name and the date, and the five parts in order, one to a row."
      },
      {
        say: "Save your work in two places, such as your computer and a cloud drive, or an email to yourself. A project in one place is one accident from lost."
      },
      {
        say: "Put the three pieces in one folder: the sheet, the recording and the log. Put the date in each file name, so you can tell version three from two."
      },
      {
        phrase: {
          text: "じこしょうかい",
          say: "jikoshōkai · jee-koh-shoh-kai",
          means: "a self-introduction"
        }
      },
      {
        phrase: {
          text: "はじめまして。サムです",
          say: "hajimemashite. Samu desu · hah-jee-meh-mah-shteh. sah-moo dess",
          means: "Nice to meet you. I am Sam"
        }
      },
      {
        say: "Now show it. Send it to the person you chose in lesson 13, and say thank you for reading it. A project is not done until a person has seen it."
      },
      {
        say: "Now the résumé. Employers value honesty above big claims, so write what is true. This is how a beginner lists Japanese in a real résumé.",
        board: {
          title: "On a résumé",
          lines: [
            "Languages: Japanese — beginner, studying",
            "Can introduce myself, tell time, read kana",
            "Project: one-page introduction + recording",
            "Do not claim a level you have not tested",
            "JLPT N5 is the first official test"
          ]
        }
      },
      {
        say: "The JLPT, the Japanese-Language Proficiency Test, runs from N5, the easiest, to N1. It is given in many countries, so check its site for dates."
      },
      {
        check: {
          ask: "Which résumé line is honest for you after this class?",
          replies: [
            "Japanese: fluent",
            "Japanese: beginner; can introduce myself, tell time, read kana",
            "Japanese: JLPT N3",
            "Japanese: native-level"
          ],
          right: 1,
          why: "It states your level plainly and names what you can really do. Claiming a level you have not tested is easy for an interviewer to check, and costs you trust."
        }
      },
      {
        say: "In an interview, say it in English first, then add one line of Japanese. Short, calm and true beats long and nervous.",
        board: {
          title: "In an interview",
          lines: [
            "“I am studying Japanese.",
            "I made a one-page introduction and a recording.”",
            "Then: はじめまして。サムです。",
            "にほんごを べんきょうします。",
            "Stop. Smile. Let them ask."
          ]
        }
      },
      {
        speak: {
          text: "にほんごを べんきょうします",
          say: "nihongo o benkyō shimasu · nee-hohn-goh oh ben-kyoh shee-mahss",
          means: "I study Japanese"
        }
      },
      {
        phrase: {
          text: "にほんご",
          say: "nihongo · nee-hohn-goh",
          means: "the Japanese language"
        }
      },
      {
        say: "Your project also belongs in a folder you can open in a year. Next to the file, write one line in English about what you learned."
      },
      {
        say: "A project is also a story. Tell it in one sentence: what you made, what was hard, what you changed. That sentence is what you say in an interview."
      },
      {
        phrase: {
          text: "おわり",
          say: "owari · oh-wah-ree",
          means: "the end; finished"
        }
      },
      {
        speak: {
          text: "がんばります",
          say: "ganbarimasu · gahn-bah-ree-mahss",
          means: "I will do my best"
        }
      },
      {
        say: "Next steps. JPN 103 teaches numbers and yen, “How much is it?”, and your first kanji. JPN 104 teaches asking the way and riding trains.",
        board: {
          title: "What next",
          lines: [
            "JPN 103: numbers, yen, first kanji",
            "JPN 104: getting around",
            "JLPT N5: see the official site",
            "Daily: ten minutes of kana and one message",
            "Keep making: write a new sheet each month"
          ]
        }
      },
      {
        check: {
          ask: "What is the best habit to keep your Japanese growing?",
          replies: [
            "A long study session once a month",
            "Ten minutes every day, and one real message a week",
            "Waiting until you know kanji",
            "Reading only English books"
          ],
          right: 1,
          why: "Short daily practice and real use beat rare long sessions. A message to a real person is the best practice there is."
        }
      },
      {
        speak: {
          text: "よろしく おねがいします",
          say: "yoroshiku onegai shimasu · yoh-roh-shee-koo oh-neh-guy shee-mahss",
          means: "Please treat me kindly"
        }
      },
      {
        lab: {
          title: "An interview at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table. I will play an interviewer who asks about your Japanese. Answer honestly, and finish with a line in Japanese.",
          steps: [
            {
              do: "Sit down and take a breath",
              see: "I ask: “I see Japanese on your résumé. Tell me about it.” A calm, short answer is the goal."
            },
            {
              do: "Choose your first sentence",
              ask: "Which is the best opening?",
              replies: [
                "“I am fluent, honestly.”",
                "“I am a beginner. I made a one-page introduction.”",
                "“I do not really know Japanese.”"
              ],
              right: 1,
              why: "It is true, specific and shows you can finish a project. Overclaiming and underclaiming both lose the interviewer’s trust."
            },
            {
              do: "I ask you to say something in Japanese",
              ask: "Which line would you say?",
              replies: [
                "はじめまして。サムです。にほんごを べんきょうします。",
                "ごご ごじを うちに かえります。",
                "ギターを すき です。"
              ],
              right: 0,
              why: "The first one is correct, and it is what you really know. The others each have a particle mistake from the error hunt."
            },
            {
              do: "Close with thanks",
              see: "You say ありがとうございます. I nod. Interviews are mostly about being clear, honest and kind."
            }
          ],
          record: "Write your résumé line and one interview sentence, in English and Japanese.",
          after: "You answered honestly and well. That works in any language, and for any job."
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): I study Japanese",
          accept: [
            "にほんごを べんきょうします",
            "にほんごを べんきょう します",
            "nihongo o benkyō shimasu",
            "nihongo o benkyou shimasu"
          ],
          hint: "nihongo … benkyō"
        }
      },
      {
        translate: {
          ask: "Write in Japanese (romaji is fine): Thank you very much",
          accept: [
            "ありがとうございます",
            "arigatō gozaimasu",
            "arigatou gozaimasu",
            "arigato gozaimasu"
          ],
          hint: "arigatō …"
        }
      },
      {
        listen: {
          text: "にほんごを べんきょうします",
          ask: "What did she say?",
          replies: [
            "I speak Japanese",
            "I study Japanese",
            "I teach Japanese"
          ],
          right: 1,
          why: "Nihongo o benkyō shimasu: “I study Japanese.” The verb べんきょうします is “study”."
        }
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        explain: {
          ask: "In your own words: how would you describe your Japanese on a résumé, and why keep it honest?",
          look: [
            "beginner",
            "honest",
            "project"
          ],
          model: "I would write “Japanese: beginner; can introduce myself, tell time, read kana” and mention the project. Honest claims build trust, and an interviewer can check them."
        }
      },
      {
        say: "That is the project, finished and shown. You made something real in a new language, and you can make the next one faster. Well done."
      }
    ],
    recap: [
      "Finish a clean copy, a better recording and a log, name the files with dates, and save them in two places.",
      "Show it to a real person. A project is not finished until someone has seen it.",
      "Write your level honestly: “beginner; can introduce myself, tell time, read kana”. JLPT N5 is the first official test.",
      "Keep going: JPN 103, JPN 104, ten minutes a day and one real message a week."
    ],
    words: [
      {
        term: "にほんご (nihongo)",
        means: "the Japanese language",
        say: "nee-hohn-goh"
      },
      {
        term: "じこしょうかい (jikoshōkai)",
        means: "self-introduction",
        say: "jee-koh-shoh-kai"
      },
      {
        term: "べんきょうします (benkyō shimasu)",
        means: "I study",
        say: "ben-kyoh shee-mahss"
      },
      {
        term: "ありがとうございます",
        means: "thank you very much",
        say: "ah-ree-gah-toh goh-zah-ee-mahss"
      },
      {
        term: "がんばります (ganbarimasu)",
        means: "I will do my best",
        say: "gahn-bah-ree-mahss"
      },
      {
        term: "つぎ (tsugi)",
        means: "next",
        say: "tsoo-gee"
      },
      {
        term: "おわり (owari)",
        means: "the end; finished",
        say: "oh-wah-ree"
      },
      {
        term: "はじめまして",
        means: "nice to meet you",
        say: "hah-jee-meh-mah-shteh"
      },
      {
        term: "レベル (reberu)",
        means: "level",
        say: "reh-beh-roo"
      },
      {
        term: "ポートフォリオ (pōtoforio)",
        means: "portfolio",
        say: "poh-toh-foh-ree-oh"
      }
    ],
    homework: {
      deed: "Finish your sheet, send it to your reader, and write your résumé line",
      how: "1. Make the final clean copy of your sheet (title, first name, date, five parts) and a final recording. 2. Save the sheet, the recording and your log together in a dated folder, with a copy in a second place. 3. Send the sheet and recording to the reader you chose in lesson 13, and say thank you. 4. Write your honest résumé line for Japanese, and one sentence you would say in an interview. 5. Write down your next step: a class, a test or a daily habit. Keep it all.",
      link: "https://www.jlpt.jp/e/"
    }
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
  {
    ask: "How many beats are in チョコレート (chokorēto), chocolate?",
    replies: [
      "Four",
      "Five",
      "Six",
      "Seven"
    ],
    right: 1,
    why: "チョ is one beat with its small ョ, then コ, レ, ー and ト: five. The dash is a beat; the small letter is not."
  },
  {
    ask: "Which sentence means “I study with a friend at the library”?",
    replies: [
      "としょかんを ともだちに べんきょうします",
      "としょかんに ともだちを べんきょうします",
      "としょかんで ともだちと べんきょうします",
      "としょかんで ともだちが べんきょうします"
    ],
    right: 2,
    why: "で marks where it happens and と means “with”, and the verb comes last."
  },
  {
    ask: "How do you say “6:10”?",
    replies: [
      "ろくじ じゅっぷん",
      "ろくじ じゅうふん",
      "ろくじ とおぷん",
      "ろくふん じゅうじ"
    ],
    right: 0,
    why: "Six o’clock is ろくじ, and ten minutes is じゅっぷん, with a small っ and ぷん."
  },
  {
    ask: "Which means “The app is not convenient”?",
    replies: [
      "アプリは べんりくない です",
      "アプリは べんりな ないです",
      "アプリは べんりが ないです",
      "アプリは べんりじゃ ないです"
    ],
    right: 3,
    why: "べんり is a な adjective, so its negative is じゃ ないです. くない is only for い adjectives."
  },
  {
    ask: "A guest asks whether the soup has peanuts, and you do not know. What do you do?",
    replies: [
      "Say it is probably fine",
      "Say “one moment” and ask the kitchen or your manager",
      "Ask her to guess",
      "Skip the question and serve it"
    ],
    right: 1,
    why: "An allergy answer must come from someone who knows. しょうしょう おまちください buys you the time to ask."
  },
  {
    ask: "On a Japanese form, what does the フリガナ box ask for?",
    replies: [
      "Your address",
      "Your phone number in digits",
      "The reading of your name, in katakana",
      "Your age"
    ],
    right: 2,
    why: "フリガナ is the reading of the name written next to it, in katakana: for you, your name by sound."
  },
  {
    ask: "How are the digits 4 and 7 usually read in a phone number?",
    replies: [
      "し and しち",
      "よ and しち",
      "し and なな",
      "よん and なな"
    ],
    right: 3,
    why: "Phones use よん and なな, because し and しち are easy to mishear."
  },
  {
    ask: "Your manager asks if you can work Thursday and you cannot. Which reply is polite and clear?",
    replies: [
      "もくようびは すみません、ちょっと むずかしい です",
      "もくようびは はたらきません",
      "いいえ、ぜんぜん",
      "わかりません"
    ],
    right: 0,
    why: "It apologizes and names the day and the difficulty, so there is no confusion. The others are blunt or unclear."
  },
  {
    ask: "Your draft says テニスを すき です. What is the fix?",
    replies: [
      "テニスに すき です",
      "テニスで すき です",
      "テニスが すき です",
      "テニスは すき ます"
    ],
    right: 2,
    why: "すき is an adjective, so the thing liked takes が."
  },
  {
    ask: "Which is the honest way to list your Japanese on a résumé after this class?",
    replies: [
      "Japanese: fluent",
      "Japanese: beginner; can introduce myself, tell time, read kana",
      "Japanese: JLPT N3",
      "Japanese: business level"
    ],
    right: 1,
    why: "A plain, checkable statement of what you can do builds trust. Claims you cannot back up cost it."
  },
];
