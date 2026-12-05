// JPN 201 — Telling Stories in Japanese (the past). Professor Noboru
// Tsukamoto, the Moon Window Room in the Sakura Pavilion. The first Japanese
// class of the second year: what you did (the polite past of verbs, -mashita
// and -masen deshita, and deshita for nouns and na-adjectives, with the time
// words kinō, kesa, senshū, shūmatsu), how it was (the past of i-adjectives,
// -katta and -kunakatta, the irregular yokatta, and "dō deshita ka?"), linking
// events (the te-form, recalled from JPN 104 and put to work in a chain;
// sorekara; reasons with kara and a first look at node), and the plain forms
// (plain present, past, negative and negative past), the casual speech built
// on them, "-ta koto ga arimasu" for what you have done in your life, and node
// with plain forms. Everything is in kana; kanji appear only where JPN 103 and
// 104 taught them. A `say` line gives the Hepburn romanization, then a
// plain-letter respelling with no capitals. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn201-1',
    title: 'What you did: “-mashita”, “-masen deshita”, “deshita”',
    minutes: 14,
    goals: [
      'Say what you did with ～ました, and what you did not do with ～ませんでした',
      'Say what something was with でした, and place a story with time words like きのう',
      'Ask “きのう なにを しましたか” and answer it',
    ],
    steps: [
      {
        say: 'Welcome to the second year. Until now you have talked about the present. Today you talk about yesterday, which is where every story starts.',
        board: {
          title: 'JPN 201 · What you did',
          lines: [
            'ます → ました — did (polite past)',
            'ません → ませんでした — did not',
            'です → でした — was',
            'きのう なにを しましたか。— What did you do yesterday?',
          ],
        },
      },
      { say: 'I was an interpreter for years. People talk far more about what happened than about what is happening. The past tense is the engine of talk.' },
      {
        say: 'The good news is that the polite past is one swap. Take any ます verb and change the ます to ました. That is all.',
        board: {
          title: 'ます → ました',
          lines: [
            'たべます → たべました — ate',
            'のみます → のみました — drank',
            'いきます → いきました — went',
            'します → しました — did',
            'きます → きました — came',
          ],
        },
      },
      { phrase: { text: 'きのう ラーメンを たべました', say: 'kinō rāmen o tabemashita · kee-noh rah-men oh tah-beh-mah-shtah', means: 'Yesterday I ate ramen' } },
      { say: 'One ending covers I, you, he, she and they. Japanese does not mark the person, and context tells us who. Past is the only thing ました says.' },
      {
        say: 'Time words set the scene. Words like きのう take no に. Clock times do, as you learned: けさ ろくじはんに おきました.',
        board: {
          title: 'When it happened',
          lines: [
            'きのう kinō — yesterday',
            'おととい ototoi — the day before yesterday',
            'けさ kesa — this morning',
            'せんしゅう senshū — last week',
            'しゅうまつ shūmatsu — the weekend',
          ],
        },
      },
      { speak: { text: 'けさ ろくじはんに おきました', say: 'kesa rokuji han ni okimashita · keh-sah roh-koo-jee-hahn nee oh-kee-mah-shtah', means: 'I got up at six thirty this morning' } },
      {
        check: {
          ask: 'Which sentence means “I watched TV last night”? (ゆうべ is “last night”.)',
          replies: ['ゆうべ テレビを みます', 'ゆうべ テレビを みました', 'ゆうべ テレビが みました'],
          right: 1,
          why: 'Yūbe terebi o mimashita. The thing watched takes を, and the past is みました. みます would be the present or future.',
        },
      },
      {
        say: 'To say you did not, ません becomes ませんでした. Notice that でした is hiding at the end: “was not”, and the verb negative before it.',
        board: {
          title: 'ません → ませんでした',
          lines: [
            'たべません → たべませんでした — did not eat',
            'いきません → いきませんでした — did not go',
            'しません → しませんでした — did not do',
            'はい、たべました。 いいえ、たべませんでした。',
          ],
        },
      },
      { phrase: { text: 'あさごはんは たべませんでした', say: 'asagohan wa tabemasen deshita · ah-sah-goh-hahn wah tah-beh-mah-sen desh-tah', means: 'I did not eat breakfast' } },
      { say: 'Notice the は in あさごはんは. It marks what you are contrasting: breakfast was skipped, though other meals may not have been.' },
      { speak: { text: 'きのうは がっこうに いきませんでした', say: 'kinō wa gakkō ni ikimasen deshita · kee-noh wah gahk-koh nee ee-kee-mah-sen desh-tah', means: 'I did not go to school yesterday' } },
      {
        check: {
          ask: 'A friend asks “あさごはんを たべましたか”. You skipped it. What do you say?',
          replies: ['いいえ、たべません', 'はい、たべませんでした', 'いいえ、たべませんでした'],
          right: 2,
          why: 'Iie, tabemasen deshita. The question is in the past, so the answer is in the past. たべません would be “I don’t eat it”, a habit.',
        },
      },
      {
        say: 'Now the question you will ask all your life. “What did you do yesterday?” Nani o shimashita ka, with the day in front.',
        board: {
          title: 'Asking about the past',
          lines: [
            'きのう なにを しましたか。',
            'ラーメンを たべましたか。',
            'はい、たべました。',
            'いいえ、たべませんでした。',
          ],
        },
      },
      { phrase: { text: 'きのう なにを しましたか', say: 'kinō nani o shimashita ka · kee-noh nah-nee oh shee-mah-shtah kah', means: 'What did you do yesterday?' } },
      { say: 'Three small words for your answers. べんきょうします is “to study”, and its past is べんきょうしました. ともだち is friend, えいが is movie, and と means “with”.' },
      { speak: { text: 'ともだちと えいがを みました', say: 'tomodachi to eiga o mimashita · toh-moh-dah-chee toh eh-ee-gah oh mee-mah-shtah', means: 'I watched a movie with a friend' } },
      {
        say: 'Nouns and na-adjectives have their own past. です becomes でした, and じゃ ありません becomes じゃ ありませんでした. One word for the weather: あめ, rain.',
        board: {
          title: 'です → でした',
          lines: [
            'きのうは あめでした。 — It rained yesterday.',
            'きのうは にちようびでした。 — Yesterday was Sunday.',
            'しずかでした。 — It was quiet.',
            'にちようびじゃ ありませんでした。 — It was not Sunday.',
          ],
        },
      },
      { phrase: { text: 'きのうは あめでした', say: 'kinō wa ame deshita · kee-noh wah ah-meh desh-tah', means: 'It rained yesterday (It was rain yesterday)' } },
      {
        check: {
          ask: 'What does きのうは かようびじゃ ありませんでした mean?',
          replies: ['Yesterday was Tuesday', 'Yesterday was not Tuesday', 'Yesterday is not Tuesday'],
          right: 1,
          why: 'かようび is Tuesday, and じゃ ありませんでした is the past of “is not”: it was not Tuesday.',
        },
      },
      { say: 'Stories are short sentences in a row: きのうは あめでした。うちで べんきょうしました。 Place に or で, thing を, verb last. Try one at the tea table.' },
      {
        lab: {
          title: 'Tea and a weekend story',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa has poured, and she wants to hear about your weekend. Answer in the past.',
          steps: [
            { do: 'Sit down and take the cup', see: 'Mrs. Shirakawa smiles. “しゅうまつは なにを しましたか。” What did you do over the weekend?' },
            {
              do: 'Tell her you studied',
              ask: 'How do you say “I studied”?',
              replies: ['べんきょうしました', 'べんきょうします', 'べんきょうでした'],
              right: 0,
              why: 'Benkyō shimashita. べんきょうします is “to study”, and ます becomes ました for the past.',
            },
            { do: 'Listen to her own weekend', see: 'She says “きのう ともだちと えいがを みました。それから、うちで おちゃを のみました。” She watched a movie, then drank tea at home.' },
            {
              do: 'She asks “テレビを みましたか” and you did not',
              ask: 'How do you answer politely?',
              replies: ['いいえ、みません', 'いいえ、みませんでした', 'はい、みませんでした'],
              right: 1,
              why: 'Iie, mimasen deshita: no, I did not watch it. A past question gets a past answer.',
            },
            {
              do: 'She says “きのうは あめでした”',
              ask: 'What was the weather like yesterday?',
              replies: ['It was sunny', 'It rained', 'It will rain'],
              right: 1,
              why: 'あめ is rain and でした is “was”: kinō wa ame deshita, it was rain, so it rained.',
            },
          ],
          record: 'Write two sentences about what you did last weekend, and one about what you did not do.',
          after: 'That was a real little conversation, and all in the past. Mrs. Shirakawa will remember it. She remembers everything.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I ate ramen yesterday', accept: ['きのう ラーメンを たべました', 'ラーメンを きのう たべました', 'kinō rāmen o tabemashita', 'kinou raamen o tabemashita', 'raamen o kinou tabemashita', 'kino raamen o tabemashita', 'kinou ramen o tabemashita'], hint: 'kinō … o tabemashita' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I did not go to school', accept: ['がっこうに いきませんでした', 'がっこうへ いきませんでした', 'gakkō ni ikimasen deshita', 'gakkou ni ikimasen deshita', 'gakkō e ikimasen deshita', 'gakkou e ikimasen deshita'], hint: 'gakkō ni …' } },
      {
        listen: {
          text: 'きのう ともだちと ラーメンを たべました',
          ask: 'What did the speaker do yesterday?',
          replies: ['Ate ramen with a friend', 'Will eat ramen with a friend', 'Did not eat ramen'],
          right: 0,
          why: 'たべました is the past: ate. ともだちと is “with a friend”, and きのう is yesterday. The ending ませんでした would have meant “did not”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three things you did yesterday and one thing you did not do, in Japanese.',
          example: 'べんきょうしました。 ラーメンを たべました。 テレビを みませんでした。',
        },
      },
      { say: 'You can now say what you did, what you did not do and what something was. Next time: how it was, with adjectives.' },
    ],
    recap: [
      'The polite past swaps ます for ました: たべます → たべました. No change for who did it.',
      'The negative past is ませんでした: いきませんでした. A past question gets a past answer.',
      'Nouns and na-adjectives use でした and じゃ ありませんでした: あめでした.',
      'Time words like きのう, けさ and せんしゅう take no に. Ask: きのう なにを しましたか。',
    ],
    words: [
      { term: 'ました (mashita)', means: 'did (the polite past ending)', say: 'mah-shtah' },
      { term: 'ませんでした (masen deshita)', means: 'did not', say: 'mah-sen desh-tah' },
      { term: 'でした (deshita)', means: 'was (past of です)', say: 'desh-tah' },
      { term: 'きのう (kinō)', means: 'yesterday', say: 'kee-noh' },
      { term: 'おととい (ototoi)', means: 'the day before yesterday', say: 'oh-toh-toh-ee' },
      { term: 'けさ (kesa)', means: 'this morning', say: 'keh-sah' },
      { term: 'せんしゅう (senshū)', means: 'last week', say: 'sen-shoo' },
      { term: 'しゅうまつ (shūmatsu)', means: 'weekend', say: 'shoo-mah-tsoo' },
      { term: 'ともだち (tomodachi)', means: 'friend', say: 'toh-moh-dah-chee' },
      { term: 'えいが (eiga)', means: 'movie', say: 'eh-ee-gah' },
      { term: 'と (to)', means: 'with', say: 'toh' },
      { term: 'あめ (ame)', means: 'rain', say: 'ah-meh' },
      { term: 'べんきょうします (benkyō shimasu)', means: 'to study', say: 'ben-kyoh shee-mahss' },
    ],
    homework: {
      deed: 'Write eight sentences about yesterday in Japanese',
      how: 'Write eight sentences about yesterday: five with ～ました, two with ～ませんでした, and one with でした (the weather or the day of the week). Then read them aloud and check that each one ends in the right past form.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn201-2',
    title: 'How it was: past adjectives (“tanoshikatta desu”)',
    minutes: 14,
    goals: [
      'Put an i-adjective in the past: たのしい → たのしかったです',
      'Say what was not so, with くなかったです, and use the odd one out, よかったです',
      'Ask “どうでしたか” and give your review',
    ],
    steps: [
      {
        say: 'Last time was what happened. Today is how it was. A story with no adjectives is a police report, and you want to tell the good kind.',
        board: {
          title: 'JPN 201 · How it was',
          lines: [
            'たのしい → たのしかったです — it was fun',
            'おいしい → おいしかったです — it was delicious',
            'いい → よかったです — it was good (irregular)',
            'どうでしたか。 — How was it?',
          ],
        },
      },
      { say: 'You already know the i-adjectives from JPN 102: おいしい, たかい, おおきい. They all end in い, which is the key to the past.' },
      {
        say: 'To put an i-adjective in the past, drop the final い and add かった. Add です to make it polite. A few new adjectives to use.',
        board: {
          title: 'い → かった',
          lines: [
            'たのしい → たのしかったです — fun',
            'おもしろい → おもしろかったです — interesting',
            'むずかしい → むずかしかったです — difficult',
            'さむい → さむかったです — cold (weather)',
            'いそがしい → いそがしかったです — busy',
          ],
        },
      },
      { phrase: { text: 'えいがは たのしかったです', say: 'eiga wa tanoshikatta desu · eh-ee-gah wah tah-noh-shee-kaht-tah dess', means: 'The movie was fun' } },
      { speak: { text: 'きのうは さむかったです', say: 'kinō wa samukatta desu · kee-noh wah sah-moo-kaht-tah dess', means: 'It was cold yesterday' } },
      { say: 'Weather is the easiest place to practice. きのうは あつかったです, きのうは さむかったです. Check the sky, then say it in the past tomorrow.' },
      {
        say: 'Learners often write たのしいでした. That is wrong. The い changes itself; you never add でした after an i-adjective.',
      },
      {
        check: {
          ask: 'What is the past of さむい, “cold”, in polite Japanese?',
          replies: ['さむいでした', 'さむかったです', 'さむくでした'],
          right: 1,
          why: 'Drop い, add かった, then です: さむかったです. さむいでした is a very common mistake.',
        },
      },
      {
        say: 'The negative: the ending ない becomes なかった. For an adjective that means ～くない becomes ～くなかった. Add です at the end to be polite.',
        board: {
          title: 'Four forms of おいしい',
          lines: [
            'おいしい — is delicious',
            'おいしかった — was delicious',
            'おいしくない — is not delicious',
            'おいしくなかった — was not delicious',
            'Polite: add です → おいしくなかったです',
          ],
        },
      },
      { phrase: { text: 'テストは むずかしくなかったです', say: 'tesuto wa muzukashikunakatta desu · teh-soo-toh wah moo-zoo-kah-shee-koo-nah-kaht-tah dess', means: 'The test was not difficult' } },
      { say: 'You may also hear ～くありませんでした, as in おいしくありませんでした. It means the same thing, and it is a little more formal.' },
      {
        say: 'Now the one that breaks the rule: いい, “good”. Its stem is よ. So the past is よかった, and the negative past is よくなかった. Never いかった.',
        board: {
          title: 'いい is よい in disguise',
          lines: [
            'いい → よかったです — was good',
            'いい → よくなかったです — was not good',
            'りょこうは よかったです。 — The trip was good.',
          ],
        },
      },
      { phrase: { text: 'りょこうは よかったです', say: 'ryokō wa yokatta desu · ryoh-koh wah yoh-kaht-tah dess', means: 'The trip was good' } },
      { speak: { text: 'ラーメンは おいしかったです', say: 'rāmen wa oishikatta desu · rah-men wah oy-shee-kaht-tah dess', means: 'The ramen was delicious' } },
      {
        check: {
          ask: 'The park was quiet. しずか is a na-adjective. Which is right?',
          replies: ['こうえんは しずかかったです', 'こうえんは しずかいでした', 'こうえんは しずかでした'],
          right: 2,
          why: 'Na-adjectives and nouns take でした: しずかでした. The かった rule is only for adjectives that end in い.',
        },
      },
      {
        say: 'Now the question everybody asks about everything: “How was it?” Dō deshita ka. Answer with any adjective, with とても or あまり if you like.',
        board: {
          title: 'どうでしたか',
          lines: [
            'A: えいがは どうでしたか。',
            'B: とても おもしろかったです。',
            'A: テストは どうでしたか。',
            'B: あまり むずかしくなかったです。',
          ],
        },
      },
      { say: 'Add ね at the end and you ask for agreement: おもしろかったですね, “it was interesting, wasn’t it?” It is how Japanese people share an opinion.' },
      { phrase: { text: 'りょこうは どうでしたか', say: 'ryokō wa dō deshita ka · ryoh-koh wah doh desh-tah kah', means: 'How was the trip?' } },
      { speak: { text: 'とても たのしかったです', say: 'totemo tanoshikatta desu · toh-teh-moh tah-noh-shee-kaht-tah dess', means: 'It was very fun' } },
      { say: 'Mixed feelings are real. Say one thing, then でも, “but”, then the other: おいしかったです。でも、すこし たかかったです. Delicious, but a little expensive.' },
      {
        lab: {
          title: 'The bookstall reviews',
          at: 2,
          intro: 'Go over to the bookstall. Ren has finished a comic and read the paper. Ask him how things were, and listen for the ending.',
          steps: [
            {
              do: 'Ask Ren how the comic was',
              ask: 'How do you ask “How was it?”',
              replies: ['どうですか。', 'なにでしたか。', 'どうでしたか。'],
              right: 2,
              why: 'Dō deshita ka. The past of です is でした. どうですか asks about now: how is it?',
            },
            {
              do: 'Listen to his answer',
              ask: 'He says “おもしろかったです。でも、すこし むずかしかったです。” What does he mean?',
              replies: ['Interesting but a little difficult', 'Boring but easy', 'Expensive but fun'],
              right: 0,
              why: 'おもしろかった is “was interesting”, でも is “but”, すこし むずかしかった is “a little difficult”.',
            },
            {
              do: 'He turns to the newspaper (しんぶん)',
              ask: 'He says “しんぶんは おもしろくなかったです”. What does he mean?',
              replies: ['The newspaper is not interesting', 'The newspaper was not interesting', 'The newspaper was interesting'],
              right: 1,
              why: 'おもしろくなかった is the negative past: was not interesting. おもしろくない without the かった would be the present.',
            },
            {
              do: 'Say the train timetable was hard to read',
              ask: 'Which is the right past of むずかしい?',
              replies: ['むずかしいでした', 'むずかしかったです', 'むずかしくでした'],
              right: 1,
              why: 'Drop い, add かった, then です: むずかしかったです. Never an い followed by でした.',
            },
            { do: 'Tell him about yesterday’s weather', see: 'You say “きのうは さむかったです”. Ren nods. “ほんとうに さむかったですね。” It really was cold, wasn’t it?' },
          ],
          record: 'Write a short review in Japanese of a movie, a meal or a day, using one past adjective and one negative.',
          after: 'You gave your first reviews in Japanese, and Ren agreed with the weather. That is a good conversation.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): It was fun', accept: ['たのしかったです', 'tanoshikatta desu'], hint: 'tanoshi… desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The test was not difficult', accept: ['テストは むずかしくなかったです', 'テストは むずかしくありませんでした', 'tesuto wa muzukashikunakatta desu', 'tesuto wa muzukashikuarimasen deshita'], hint: 'tesuto wa muzukashiku …' } },
      {
        listen: {
          text: 'きのうの ごはんは おいしくなかったです',
          ask: 'How was yesterday’s meal?',
          replies: ['It was delicious', 'It was not delicious', 'It was expensive'],
          right: 1,
          why: 'おいしくなかったです is the negative past of おいしい: it was not delicious. Without なかった, it would be “delicious”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four sentences about last week, each with a past adjective. At least one negative.',
          example: 'せんしゅうは いそがしかったです。 テストは むずかしかったです。 ラーメンは おいしかったです。',
        },
      },
      { say: 'Now you can say what happened and how it was. Next time we link events into a real story.' },
    ],
    recap: [
      'An i-adjective drops い and adds かった: たのしい → たのしかったです.',
      'The negative past is くなかった: おいしくなかったです. いい is irregular: よかったです, よくなかったです.',
      'Nouns and na-adjectives use でした: しずかでした. Never add でした to an i-adjective.',
      'Ask “どうでしたか” and use でも to say “but”.',
    ],
    words: [
      { term: 'たのしい (tanoshii)', means: 'fun; enjoyable', say: 'tah-noh-shee' },
      { term: 'おもしろい (omoshiroi)', means: 'interesting; funny', say: 'oh-moh-shee-roh-ee' },
      { term: 'むずかしい (muzukashii)', means: 'difficult', say: 'moo-zoo-kah-shee' },
      { term: 'いそがしい (isogashii)', means: 'busy', say: 'ee-soh-gah-shee' },
      { term: 'さむい (samui)', means: 'cold (weather)', say: 'sah-moo-ee' },
      { term: 'よかった (yokatta)', means: 'was good (past of いい)', say: 'yoh-kaht-tah' },
      { term: 'どうでしたか (dō deshita ka)', means: 'how was it?', say: 'doh desh-tah kah' },
      { term: 'でも (demo)', means: 'but (starting a sentence)', say: 'deh-moh' },
      { term: 'すこし (sukoshi)', means: 'a little', say: 'soo-koh-shee' },
      { term: 'りょこう (ryokō)', means: 'trip; travel', say: 'ryoh-koh' },
      { term: 'テスト (tesuto)', means: 'test', say: 'teh-soo-toh' },
      { term: 'まんが (manga)', means: 'comic; manga', say: 'mahn-gah' },
      { term: 'しんぶん (shinbun)', means: 'newspaper', say: 'sheen-boon' },
    ],
    homework: {
      deed: 'Review a movie, a meal and a day in Japanese: six sentences',
      how: 'Pick a movie, a meal and a day you had. For each, write two sentences: one past adjective, and either a negative or a でも sentence. Include よかったです at least once. Read them aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn201-3',
    title: 'Linking events: the te-form, “sorekara” and “kara”',
    minutes: 14,
    goals: [
      'Chain actions in order with the te-form, with the tense only on the last verb',
      'Start a new step with それから, “and then”',
      'Give a reason with から, and a softer one with ので',
    ],
    steps: [
      {
        say: 'A story is a chain: I got up, I ate, I went out. Today you learn to chain, and to say why.',
        board: {
          title: 'JPN 201 · Linking events',
          lines: [
            'おきて、たべて、いきました。 — I got up, ate and went.',
            'それから — and then',
            'から — because (reason first)',
            'ので — since (softer)',
          ],
        },
      },
      { say: 'To join verbs, Japanese uses the te-form. You met it in JPN 104 with ください. It is the glue between actions, like “and” in English.' },
      {
        say: 'A short reminder of the rules, then we use them. They depend on how the dictionary form ends.',
        board: {
          title: 'Making the te-form',
          lines: [
            'ru-verbs: drop る, add て — たべて, みて, ねて, おきて',
            'う つ る → って — かって, まって, かえって',
            'む ぶ ぬ → んで — のんで, あそんで',
            'く → いて — きいて · ぐ → いで — およいで · す → して',
            'いく → いって · する → して · くる → きて',
          ],
        },
      },
      { say: 'Beware of かえる, “go home”. It looks like a ru-verb but is a u-verb: かえって. Others like it are はいる, “enter”, and はしる, “run”.' },
      { phrase: { text: 'おきて、あさごはんを たべました', say: 'okite, asagohan o tabemashita · oh-kee-teh, ah-sah-goh-hahn oh tah-beh-mah-shtah', means: 'I got up and ate breakfast' } },
      { phrase: { text: 'おちゃを のんで、かえりました', say: 'ocha o nonde, kaerimashita · oh-chah oh nohn-deh, kah-eh-ree-mah-shtah', means: 'I drank tea and went home' } },
      { speak: { text: 'うちに かえって、ねました', say: 'uchi ni kaette, nemashita · oo-chee nee kah-eht-teh, neh-mah-shtah', means: 'I went home and went to bed' } },
      {
        say: 'Only the last verb carries the tense. Every verb before it is a te-form, whether the story is past or not.',
        board: {
          title: 'The tense is at the end',
          lines: [
            'ごはんを たべて、かえりました。 — I ate, then went home.',
            'ごはんを たべて、かえります。 — I will eat, then go home.',
            'ごはんを たべました、かえりました。 — wrong style',
          ],
        },
      },
      {
        check: {
          ask: 'Which tells it as a finished story: “I drank tea, then went home”?',
          replies: ['おちゃを のみました、かえって', 'おちゃを のんで、かえりました', 'おちゃを のみて、かえりました'],
          right: 1,
          why: 'のむ becomes のんで, and only the last verb takes ました. The other options put the tense in the wrong place or build a wrong te-form.',
        },
      },
      {
        say: 'When you want a clean break, or want to say “and then”, use それから at the start of the next sentence. Put a comma after it.',
        board: {
          title: 'それから',
          lines: [
            'おきました。それから、ごはんを たべました。',
            'I got up. Then I ate.',
            'ごはんを たべました。それから、うちに かえりました。',
          ],
        },
      },
      { phrase: { text: 'それから、うちに かえりました', say: 'sorekara, uchi ni kaerimashita · soh-reh-kah-rah, oo-chee nee kah-eh-ree-mah-shtah', means: 'Then I went home' } },
      {
        say: 'Now reasons. Put the reason first, then から, then what happened. English puts “because” first; Japanese puts it second.',
        board: {
          title: 'Reason + から + result',
          lines: [
            'つかれましたから、はやく ねました。',
            'Because I was tired, I went to bed early.',
            'どうして？ — Why?  あめでしたから。 — It was raining.',
          ],
        },
      },
      { say: 'New words: はやく is “early”, どうして is “why”, and あめが ふります is “it rains”. A から reason can stand alone as an answer: あめでしたから.' },
      { phrase: { text: 'あめでしたから、うちに いました', say: 'ame deshita kara, uchi ni imashita · ah-meh desh-tah kah-rah, oo-chee nee ee-mah-shtah', means: 'It rained, so I stayed home' } },
      { speak: { text: 'つかれましたから、はやく ねました', say: 'tsukaremashita kara, hayaku nemashita · tsoo-kah-reh-mah-shtah kah-rah, hah-yah-koo neh-mah-shtah', means: 'I was tired, so I went to bed early' } },
      {
        check: {
          ask: 'Which means “I went home because I was busy”?',
          replies: ['うちに かえりましたから、いそがしかったです', 'いそがしかったですから、うちに かえりました', 'いそがしかったですが、うちに かえりました'],
          right: 1,
          why: 'The reason comes first: いそがしかったですから. The first option reverses it, and が means “but”.',
        },
      },
      {
        say: 'ので also gives a reason, but softer. It attaches to plain forms, the topic of next time: an い-adjective as it is, a noun with な.',
        board: {
          title: 'ので: a softer reason',
          lines: [
            'あついので、みずを のみます。 — It is hot, so I drink water.',
            'あめなので、うちに います。 — It is rainy, so I am home.',
            'さむかったので、うちに いました。 — It was cold, so I stayed.',
            'から — direct, can sound like an excuse',
          ],
        },
      },
      { speak: { text: 'あついので、みずを のみます', say: 'atsui node, mizu o nomimasu · ah-tsoo-ee noh-deh, mee-zoo oh noh-mee-mahss', means: 'It is hot, so I drink water' } },
      { say: 'Use から with friends and when you are sure. Use ので when you apologize or explain. Next time, with plain past verbs, ので covers every sentence.' },
      { say: 'The demonstration table has a morning laid out in cards. Chain them and give the reason: your whole story in a few sentences.' },
      {
        lab: {
          title: 'A morning in cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out the cards for one morning. We will chain them with the te-form, and then add a reason.',
          steps: [
            { do: 'Read the four cards', see: 'The cards read: おきる · あさごはんを たべる · でんしゃに のる · がっこうに いく.' },
            {
              do: 'Turn おきる into the te-form',
              ask: 'What is the te-form of おきる?',
              replies: ['おきって', 'おきて', 'おきんで'],
              right: 1,
              why: 'おきる ends in -iru, so it is a ru-verb: drop る and add て. おきて.',
            },
            {
              do: 'Turn のる into the te-form',
              ask: 'What is the te-form of のる, “to ride”? It is a u-verb.',
              replies: ['のりて', 'のんで', 'のって'],
              right: 2,
              why: 'A u-verb ending in る changes it to って: のって. That is the same pattern as かえる → かえって.',
            },
            {
              do: 'Chain the whole morning as a finished story',
              ask: 'Which sentence tells the whole morning, in the past?',
              replies: [
                'おきました、あさごはんを たべて、でんしゃに のりました、がっこうに いく',
                'おきて、あさごはんを たべて、でんしゃに のって、がっこうに いって',
                'おきて、あさごはんを たべて、でんしゃに のって、がっこうに いきました',
              ],
              right: 2,
              why: 'Every verb but the last is a te-form, and the last takes ました. The second option never ends the sentence.',
            },
            {
              do: 'Add a reason for taking the train',
              ask: 'Which says “Because it rained, I took the train”?',
              replies: ['でんしゃに のりましたから、あめが ふりました', 'あめが ふりましたから、でんしゃに のりました', 'あめが ふりましたが、でんしゃに のりませんでした'],
              right: 1,
              why: 'The reason comes first, then から, then the result. The third option says it rained but you did not take the train.',
            },
          ],
          record: 'Write your own morning as one chained sentence in Japanese, using at least three te-forms.',
          after: 'That is a real story: a chain, an ending with the tense, and a reason. Keep that shape in your head.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I got up and ate breakfast', accept: ['おきて、あさごはんを たべました', 'おきて あさごはんを たべました', 'okite, asagohan o tabemashita', 'okite asagohan o tabemashita'], hint: 'okite, … tabemashita' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Because it was hot, I drank water', accept: ['あつかったですから、みずを のみました', 'あつかったので、みずを のみました', 'atsukatta desu kara, mizu o nomimashita', 'atsukatta node, mizu o nomimashita'], hint: 'atsukatta … mizu o …' } },
      {
        listen: {
          text: 'つかれましたから、はやく ねました',
          ask: 'Why did the speaker go to bed early?',
          replies: ['Because it rained', 'Because the speaker was busy', 'Because the speaker was tired'],
          right: 2,
          why: 'つかれました means “I got tired”, and から turns it into the reason. はやく ねました is “went to bed early”.',
        },
      },
      {
        check: {
          ask: 'Which means “because it is Sunday” in the ので style?',
          replies: ['にちようびので', 'にちようびだので', 'にちようびなので'],
          right: 2,
          why: 'A noun takes な before ので: にちようびなので. Just a noun and ので, or だので, is not Japanese.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your day yesterday as one chained sentence, then add one reason with から.',
          example: 'おきて、あさごはんを たべて、がっこうに いきました。いそがしかったですから、はやく ねました。',
        },
      },
      { say: 'You now chain, order and explain. Next, plain forms, which every friend uses, and the way to say “I have done that”.' },
    ],
    recap: [
      'The te-form links verbs. Only the last verb carries the tense: おきて、たべて、いきました。',
      'それから starts a new sentence: “and then”.',
      'Reason + から + result: つかれましたから、はやく ねました。 ので is softer, with plain forms and な after a noun.',
      'The te-form: ru-verbs drop る; う つ る → って; む ぶ ぬ → んで; く → いて; ぐ → いで; す → して.',
    ],
    words: [
      { term: 'それから (sorekara)', means: 'and then; after that', say: 'soh-reh-kah-rah' },
      { term: 'から (kara)', means: 'because (after the reason)', say: 'kah-rah' },
      { term: 'ので (node)', means: 'since; because (softer)', say: 'noh-deh' },
      { term: 'どうして (dōshite)', means: 'why', say: 'doh-shteh' },
      { term: 'はやく (hayaku)', means: 'early; quickly', say: 'hah-yah-koo' },
      { term: 'つかれました (tsukaremashita)', means: 'got tired', say: 'tsoo-kah-reh-mah-shtah' },
      { term: 'あめが ふります (ame ga furimasu)', means: 'it rains', say: 'ah-meh gah foo-ree-mahss' },
      { term: 'みず (mizu)', means: 'water', say: 'mee-zoo' },
      { term: 'かえって (kaette)', means: 'going home (te-form of かえる)', say: 'kah-eht-teh' },
      { term: 'のって (notte)', means: 'riding (te-form of のる)', say: 'noht-teh' },
      { term: 'おきて (okite)', means: 'getting up (te-form of おきる)', say: 'oh-kee-teh' },
      { term: 'のんで (nonde)', means: 'drinking (te-form of のむ)', say: 'nohn-deh' },
    ],
    homework: {
      deed: 'Write your day as three chained sentences, with a reason',
      how: 'Write what you did yesterday in three sentences. Each must have at least two te-forms and end in the past. End one with a reason using から, and one with ので. Read them aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn201-4',
    title: 'Plain forms, and “… ta koto ga arimasu” (I have done …)',
    minutes: 14,
    goals: [
      'Make the plain forms: present, past, negative and negative past',
      'Understand casual speech between friends, and use ので with plain forms',
      'Say what you have done in your life, and ask “… たことが ありますか”',
    ],
    steps: [
      {
        say: 'Everything so far was polite. Today you learn the plain forms, which friends use, and which all later grammar is built on.',
        board: {
          title: 'JPN 201 · Plain forms',
          lines: [
            'たべます → たべる · たべた · たべない · たべなかった',
            'plain = casual, and the base for later grammar',
            'Vた + ことが あります — I have done V',
          ],
        },
      },
      { say: 'In plain style, です and ます go. With friends, family and in the middle of longer sentences, you use plain. It is not rude. It is just close.' },
      {
        say: 'You know the plain present: it is the dictionary form, たべる. The plain past is the te-form with て changed to た, and で to だ.',
        board: {
          title: 'Plain past: て → た, で → だ',
          lines: [
            'たべて → たべた — ate',
            'のんで → のんだ — drank',
            'いって → いった — went',
            'して → した — did · きて → きた — came',
            'かえって → かえった — went home',
          ],
        },
      },
      { phrase: { text: 'きのう ラーメンを たべた', say: 'kinō rāmen o tabeta · kee-noh rah-men oh tah-beh-tah', means: 'I ate ramen yesterday (casual)' } },
      {
        say: 'The plain negative uses ない. A ru-verb drops る: たべない. A u-verb changes its last sound to the あ-sound, then ない. The う becomes わ.',
        board: {
          title: 'Plain negative: ない',
          lines: [
            'たべる → たべない · みる → みない · ねる → ねない',
            'のむ → のまない · いく → いかない · よむ → よまない',
            'かえる → かえらない · はなす → はなさない',
            'かう → かわない · する → しない · くる → こない',
            'ある → ない (not あらない)',
          ],
        },
      },
      {
        check: {
          ask: 'What is the plain negative of のむ, “to drink”?',
          replies: ['のみない', 'のまない', 'のんない'],
          right: 1,
          why: 'のむ is a u-verb: the last sound む becomes ま, then ない: のまない.',
        },
      },
      {
        say: 'For the negative past, the ない becomes なかった, just like an adjective. たべない becomes たべなかった. いかない becomes いかなかった.',
        board: {
          title: 'All four forms',
          lines: [
            'たべる · たべた · たべない · たべなかった',
            'のむ · のんだ · のまない · のまなかった',
            'いく · いった · いかない · いかなかった',
            'する · した · しない · しなかった',
            'くる · きた · こない · こなかった',
          ],
        },
      },
      { speak: { text: 'きのうは がっこうに いかなかった', say: 'kinō wa gakkō ni ikanakatta · kee-noh wah gahk-koh nee ee-kah-nah-kaht-tah', means: 'I did not go to school yesterday (casual)' } },
      { say: 'Adjectives and nouns have plain forms too, and you know the adjectives already: おいしかった, おいしくなかった. A noun becomes だった: あめだった, “it was rain”.' },
      {
        say: 'In casual talk, friends drop particles and use a rising voice for questions. No か. Listen to two friends.',
        board: {
          title: 'Friends talking',
          lines: [
            'A: きのう なに した？ — What did you do yesterday?',
            'B: ともだちと えいが みた。',
            'A: どうだった？ — How was it?',
            'B: おもしろかった！',
          ],
        },
      },
      { speak: { text: 'きのう えいがを みた', say: 'kinō eiga o mita · kee-noh eh-ee-gah oh mee-tah', means: 'I watched a movie yesterday (casual)' } },
      { phrase: { text: 'きのう なに した', say: 'kinō nani shita · kee-noh nah-nee shee-tah', means: 'What did you do yesterday? (casual)' } },
      {
        say: 'Now ので has what it needs: the plain form before it, even the past. つかれたので, “because I got tired”. あめだったので, “because it rained”.',
      },
      { phrase: { text: 'つかれたので、はやく ねました', say: 'tsukareta node, hayaku nemashita · tsoo-kah-reh-tah noh-deh, hah-yah-koo neh-mah-shtah', means: 'Because I got tired, I went to bed early' } },
      {
        say: 'One more tool. To say “I have done it” as an experience of your life, put the plain past before ことが あります: すしを たべたことが あります.',
        board: {
          title: 'Vた + ことが あります',
          lines: [
            'すしを たべたことが あります。 — I have eaten sushi.',
            'にほんに いったことが あります。 — I have been to Japan.',
            'たべたことが ありません。 — I have never eaten it.',
            'いったことが ありますか。 — Have you ever been?',
          ],
        },
      },
      { say: 'This is different from ました. きのう すしを たべました is one event on one day. すしを たべたことが あります says it is part of your life. No きのう with it.' },
      { phrase: { text: 'すしを たべたことが あります', say: 'sushi o tabeta koto ga arimasu · soo-shee oh tah-beh-tah koh-toh gah ah-ree-mahss', means: 'I have eaten sushi' } },
      { speak: { text: 'にほんに いったことが ありますか', say: 'Nihon ni itta koto ga arimasu ka · nee-hohn nee eet-tah koh-toh gah ah-ree-mahss kah', means: 'Have you ever been to Japan?' } },
      { say: 'To answer no: いいえ、ありません. To say never, add いちども, “not once”: いちども たべたことが ありません.' },
      {
        check: {
          ask: 'Which sentence says “I have never climbed Mount Fuji”? (のぼる is “to climb”.)',
          replies: ['ふじさんに のぼったことが ありました', 'ふじさんに のぼりませんでした', 'ふじさんに のぼったことが ありません'],
          right: 2,
          why: 'Vた + ことが ありません is “I have never done V”. のぼりませんでした says you did not climb it on one occasion.',
        },
      },
      {
        lab: {
          title: 'Have you ever read this?',
          at: 2,
          intro: 'Back to the bookstall. Ren has relaxed. He is a friend now, so he uses plain forms. Listen, and ask about experiences.',
          steps: [
            {
              do: 'Pick up the comic he is holding',
              ask: 'Ren asks “この まんがを よんだことが ありますか”. What is he asking?',
              replies: ['Did you read this comic yesterday?', 'Have you ever read this comic?', 'Will you read this comic?'],
              right: 1,
              why: 'よんだ is the plain past of よむ, and ことが ありますか asks about experience: have you ever read it?',
            },
            {
              do: 'You have not',
              ask: 'How do you say “No, never”?',
              replies: ['いいえ、よみませんでした', 'いいえ、いません', 'いいえ、ありません'],
              right: 2,
              why: 'Iie, arimasen. The question was “is there the experience?”, so the answer is “there is not”. よみませんでした would mean “I did not read it”.',
            },
            { do: 'Ren speaks to you casually', see: 'Ren says “きのう この まんが、よんだ。おもしろかった！” He read it yesterday, and it was great.' },
            {
              do: 'Say it back politely',
              ask: 'How would you say Ren’s sentence in polite Japanese?',
              replies: ['よみます。おもしろいです。', 'よみました。おもしろかったです。', 'よみませんでした。おもしろくなかったです。'],
              right: 1,
              why: 'よんだ → よみました and おもしろかった → おもしろかったです. Plain past becomes polite past.',
            },
            {
              do: 'Tell him about sushi',
              ask: 'How do you say “I have eaten sushi”?',
              replies: ['すしを たべたことが あります', 'すしを たべることが あります', 'すしを たべましたことが あります'],
              right: 0,
              why: 'Plain past + ことが あります: たべた. The polite ましたことが is not used.',
            },
          ],
          record: 'Write three things you have done in your life, and one thing you have never done, in Japanese.',
          after: 'That is the shape of a friendly chat: an experience, a plain-style answer and a polite one. You are speaking the way Japanese people speak.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I have eaten sushi', accept: ['すしを たべたことが あります', 'すしを たべたことがあります', 'sushi o tabeta koto ga arimasu'], hint: 'sushi o tabeta …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I did not eat (plain past negative)', accept: ['たべなかった', 'tabenakatta'], hint: 'tabe…katta' } },
      {
        listen: {
          text: 'にほんに いったことが ありません',
          ask: 'What does the speaker say?',
          replies: ['The speaker has been to Japan', 'The speaker has never been to Japan', 'The speaker did not go to Japan yesterday'],
          right: 1,
          why: 'いったことが ありません is “I have never gone”. ことが あります would be “I have”, and no きのう is mentioned.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three plain-form sentences about yesterday, and then say what you have and have not done.',
          example: 'きのう ラーメンを たべた。 えいがは おもしろかった。 にほんに いったことが ありません。',
        },
      },
      { say: 'Plain forms open every door in the next class. Practice them, because everything from here uses them.' },
    ],
    recap: [
      'The plain past is the te-form with て → た and で → だ: たべた, のんだ, いった. The plain negative is ない, and the past is なかった.',
      'Friends talk in plain forms, dropping です and ます, and questions rise instead of using か.',
      'ので takes plain forms: つかれたので、はやく ねました。',
      'Vた + ことが あります is “I have done V”. ありません is “never”, and いちども is “not once”.',
    ],
    words: [
      { term: 'ない (nai)', means: 'the plain negative ending', say: 'nye' },
      { term: 'た (ta)', means: 'the plain past ending', say: 'tah' },
      { term: 'たことが あります (ta koto ga arimasu)', means: 'I have done …', say: 'tah koh-toh gah ah-ree-mahss' },
      { term: 'いちども (ichido mo)', means: 'not once; never (with a negative)', say: 'ee-chee-doh-moh' },
      { term: 'ふじさん (Fujisan)', means: 'Mount Fuji', say: 'foo-jee-sahn' },
      { term: 'のぼる (noboru)', means: 'to climb', say: 'noh-boh-roo' },
      { term: 'にほん (Nihon)', means: 'Japan', say: 'nee-hohn' },
      { term: 'すし (sushi)', means: 'sushi', say: 'soo-shee' },
      { term: 'かわない (kawanai)', means: 'do not buy (かう → かわない)', say: 'kah-wah-nye' },
      { term: 'こない (konai)', means: 'does not come (くる → こない)', say: 'koh-nye' },
    ],
    homework: {
      deed: 'Ask someone, or write, ten “have you ever” questions in Japanese',
      how: 'Write ten “Vたことが ありますか” questions about things like food, places and activities. Answer each yourself with あります or ありません. Then rewrite three of your answers about yesterday in plain form.',
    },
  },
  // ───────────────────────────── Lesson 5 · Practice
  {
    id: 'jpn201-5',
    title: 'Past tense drills: pick the right ending',
    minutes: 12,
    goals: [
      'Name a word’s type first, then give it the right past ending',
      'Catch the four classic past-tense mistakes in your own writing',
      'Check a sentence with a four-step self-test',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned the past. Now we make it automatic, so you never stop to think.',
        board: {
          title: 'JPN 201 · Past tense drills',
          lines: [
            'Step one: what kind of word is it?',
            'Verb → ました / ませんでした',
            'い-adjective → かったです / くなかったです',
            'Noun, な-adjective → でした',
          ],
        },
      },
      { say: 'Here is the secret of every good past sentence: look at the last word, name its type, and the ending follows. Let us do one together.' },
      {
        say: 'Worked case. “Yesterday was Sunday. I studied. The test was difficult.” Three sentences, three types.',
        board: {
          title: 'Worked case: three types',
          lines: [
            'きのうは にちようびでした。 — noun → でした',
            'べんきょうしました。 — verb → ました',
            'テストは むずかしかったです。 — い-adj → かったです',
          ],
        },
      },
      { phrase: { text: 'きのうは にちようびでした', say: 'kinō wa nichiyōbi deshita · kee-noh wah nee-chee-yoh-bee desh-tah', means: 'Yesterday was Sunday' } },
      {
        say: 'Now the four mistakes I see most. Each one is a wrong ending put on the right type of word. Read the board slowly.',
        board: {
          title: 'The four classic traps',
          lines: [
            '× たのしいでした → ○ たのしかったです',
            '× しずかかったです → ○ しずかでした',
            '× いいでした → ○ よかったです',
            '× たべましたでした → ○ たべました',
          ],
        },
      },
      { phrase: { text: 'しゅうまつは しずかでした', say: 'shūmatsu wa shizuka deshita · shoo-mah-tsoo wah shee-zoo-kah desh-tah', means: 'The weekend was quiet' } },
      { speak: { text: 'きのうは ひまでした', say: 'kinō wa hima deshita · kee-noh wah hee-mah desh-tah', means: 'I was free yesterday' } },
      { say: 'The last trap is the sneaky one. ました already holds the past. Adding でした on top is like saying “did-ed”. One past marker per word.' },
      {
        check: {
          ask: 'Yesterday was cold. Which sentence is right? (さむい is an い-adjective.)',
          replies: ['きのうは さむいでした', 'きのうは さむかったです', 'きのうは さむでした'],
          right: 1,
          why: 'さむい ends in い, so drop い and add かった, then です: さむかったです. The other two are the classic mistakes.',
        },
      },
      {
        say: 'To catch your own mistakes, use a four-step test. It takes ten seconds a sentence and it works every time.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Find the last word of the sentence',
            '2. Name its type: verb, い-adj, other',
            '3. Match the ending to the type',
            '4. Does the time word agree? きのう = past',
          ],
        },
      },
      { say: 'Try it now. In きのう ラーメンを たべ__, the last word is a verb, so the ending is ました. Then check the time word: きのう means past. Done.' },
      { phrase: { text: 'ごはんは おいしくなかったです', say: 'gohan wa oishikunakatta desu · goh-hahn wah oy-shee-koo-nah-kaht-tah dess', means: 'The meal was not delicious' } },
      {
        say: 'The negatives follow the same sorting. Learn them as a set of four, one for each type.',
        board: {
          title: 'Negative past by type',
          lines: [
            'verb: たべませんでした',
            'い-adj: おいしくなかったです',
            'noun: あめじゃ ありませんでした',
            'な-adj: しずかじゃ ありませんでした',
          ],
        },
      },
      { say: 'Notice that every negative past ends in a past marker: ませんでした, なかった. If a negative ends in a present marker, it is a mistake. Say each one aloud.' },
      { speak: { text: 'おとといは いそがしくなかったです', say: 'ototoi wa isogashikunakatta desu · oh-toh-toh-ee wah ee-soh-gah-shee-koo-nah-kaht-tah dess', means: 'The day before yesterday I was not busy' } },
      {
        check: {
          ask: 'The park was not quiet. しずか is a な-adjective. Which is right?',
          replies: ['こうえんは しずかくなかったです', 'こうえんは しずかじゃ ありません', 'こうえんは しずかじゃ ありませんでした'],
          right: 2,
          why: 'な-adjectives work like nouns: しずかじゃ ありませんでした. The second option is present tense, and the first uses an い-adjective rule.',
        },
      },
      { phrase: { text: 'ゆうべは あまり ねませんでした', say: 'yūbe wa amari nemasen deshita · yoo-beh wah ah-mah-ree neh-mah-sen desh-tah', means: 'I did not sleep much last night' } },
      { say: 'One more detail. Before a noun, いい stays いい: いい てんきでした, “it was good weather”. Only the adjective at the end of a sentence turns into よかった.' },
      { speak: { text: 'きのうは いい てんきでした', say: 'kinō wa ii tenki deshita · kee-noh wah ee-ee ten-kee desh-tah', means: 'Yesterday was good weather' } },
      { say: 'Time to sort. The demonstration table has six word cards, and each one needs its type and its past ending. This is the drill.' },
      {
        lab: {
          title: 'Sorting the word cards',
          at: 0,
          intro: 'Come to the demonstration table. Six word cards lie face up. Sort each by type, then give its polite past.',
          steps: [
            { do: 'Read the six cards', see: 'The cards read: たべる · たのしい · しずか · あめ · いい · おきる. Three are easy, and the rest have a trick.' },
            {
              do: 'Put たべる in the past',
              ask: 'What is the polite past of たべる?',
              replies: ['たべました', 'たべかったです', 'たべでした'],
              right: 0,
              why: 'たべる is a verb, so ます becomes ました: たべました. The other endings belong to adjectives and nouns.',
            },
            {
              do: 'Put しずか in the past',
              ask: 'What is the polite past of しずか, “quiet”?',
              replies: ['しずかかったです', 'しずかでした', 'しずかいでした'],
              right: 1,
              why: 'しずか is a な-adjective, so it takes でした, like a noun: しずかでした.',
            },
            {
              do: 'Put いい in the past',
              ask: 'What is the polite past of いい?',
              replies: ['いかったです', 'いいでした', 'よかったです'],
              right: 2,
              why: 'いい is the irregular one. Its stem is よ, so the past is よかったです.',
            },
            {
              do: 'Put あめ in the negative past',
              ask: 'How do you say “It was not rain”?',
              replies: ['あめじゃ ありませんでした', 'あめくなかったです', 'あめませんでした'],
              right: 0,
              why: 'あめ is a noun, so the negative past is じゃ ありませんでした. くなかった is only for い-adjectives.',
            },
          ],
          record: 'Write one past sentence for each of the six cards, in Japanese.',
          after: 'Sorted: type first, ending second. That one habit prevents almost every past-tense mistake.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): The movie was not interesting', accept: ['えいがは おもしろくなかったです', 'eiga wa omoshirokunakatta desu', 'eiga wa omoshiroku nakatta desu'], hint: 'eiga wa omoshiroku…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): It was quiet last weekend', accept: ['せんしゅうの しゅうまつは しずかでした', 'しゅうまつは しずかでした', 'senshū no shūmatsu wa shizuka deshita', 'senshuu no shuumatsu wa shizuka deshita', 'shuumatsu wa shizuka deshita'], hint: 'senshū no shūmatsu wa …' } },
      {
        listen: {
          text: 'きのうの てんきは よくなかったです',
          ask: 'How was yesterday’s weather?',
          replies: ['It was good', 'It was not good', 'It will be bad'],
          right: 1,
          why: 'よくなかったです is the negative past of いい: it was not good. Without なかった it would be “it is not good”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four-step self-check in your own words, then use it on one sentence of your own.',
          example: 'Last word, its type, the matching ending, the time word. きのうは さむかったです — い-adjective, かったです, きのう fits.',
        },
      },
      { say: 'Today you built a habit, not a rule. Type, ending, time word. Next time we drill the te-form until it runs by itself.' },
    ],
    recap: [
      'Name the type of the last word first: verb, い-adjective, or noun and な-adjective. The ending follows.',
      'The four traps: たのしいでした, しずかかったです, いいでした, たべましたでした. Each is a wrong ending on the right type.',
      'Check with four steps: last word, its type, the matching ending, and a time word that agrees.',
      'Before a noun いい stays いい: いい てんき. At the end of a sentence it becomes よかったです.',
    ],
    words: [
      { term: 'てんき (tenki)', means: 'weather', say: 'ten-kee' },
      { term: 'ゆうべ (yūbe)', means: 'last night', say: 'yoo-beh' },
      { term: 'あまり (amari)', means: 'not very; not much (with a negative)', say: 'ah-mah-ree' },
      { term: 'しずか (shizuka)', means: 'quiet (な-adjective)', say: 'shee-zoo-kah' },
      { term: 'ひま (hima)', means: 'free; not busy (な-adjective)', say: 'hee-mah' },
      { term: 'こうえん (kōen)', means: 'park', say: 'koh-ehn' },
      { term: 'ねます (nemasu)', means: 'to sleep; to go to bed', say: 'neh-mahss' },
      { term: 'ひるごはん (hirugohan)', means: 'lunch', say: 'hee-roo-goh-hahn' },
      { term: 'じゃ ありませんでした (ja arimasen deshita)', means: 'was not (noun, な-adjective)', say: 'jah ah-ree-mah-sen desh-tah' },
    ],
    homework: {
      deed: 'Write six past sentences and run the four-step check',
      how: '1. Write six sentences about last week: two with verbs, two with い-adjectives, one with a noun and one with a な-adjective. Make two of them negative. 2. For each, underline the last word and write its type beside it (verb, い, noun, な). 3. Check the ending against the type and the time word. 4. Look up any word you are unsure of on jisho.org, which tags verbs and adjectives by type. 5. Keep the page with your corrections marked in a different color.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────── Lesson 6 · Practice
  {
    id: 'jpn201-6',
    title: 'Te-form drills: every verb group',
    minutes: 13,
    goals: [
      'Sort a verb into ru-verb, u-verb or irregular, and make its te-form',
      'Avoid the four te-form slips learners make most',
      'Chain four verbs into one finished story',
    ],
    steps: [
      {
        say: 'In unit one you learned to chain actions. A chain is only as strong as its weakest te-form. Today we strengthen all of them.',
        board: {
          title: 'JPN 201 · Te-form drills',
          lines: [
            'Three groups: ru-verb · u-verb · する/くる',
            'ru-verb: drop る, add て',
            'u-verb: the last sound decides',
            'Drill until the shape is automatic',
          ],
        },
      },
      {
        say: 'First, which group is it? ru-verbs end in いる or える. But a few verbs trick you, so learn those by name.',
        board: {
          title: 'Which group?',
          lines: [
            'ru: たべる · みる · ねる · おきる · いれる',
            'u: のむ · かく · はなす · まつ · あそぶ',
            'u, but they look like ru: かえる · はいる · はしる',
            'Irregular: する · くる',
          ],
        },
      },
      { say: 'Irregular verbs are just two: する becomes して, and くる becomes きて. Every する-verb follows, so べんきょうする becomes べんきょうして.' },
      { say: 'ru-verbs are the easy group. Drop る, add て. ねる becomes ねて, みる becomes みて, いれる becomes いれて. Nothing else changes.' },
      {
        say: 'The u-verbs depend on the last sound. Learn these as a rhyme, because that is how Japanese children learn them.',
        board: {
          title: 'u-verbs: the last sound decides',
          lines: [
            'う つ る → って: かう → かって · まつ → まって',
            'む ぶ ぬ → んで: よむ → よんで · あそぶ → あそんで',
            'く → いて: かく → かいて · ぐ → いで: およぐ → およいで',
            'す → して: はなす → はなして',
            'The one exception: いく → いって',
          ],
        },
      },
      { phrase: { text: 'ほんを よんで、ねました', say: 'hon o yonde, nemashita · hohn oh yohn-deh, neh-mah-shtah', means: 'I read a book and went to bed' } },
      { phrase: { text: 'てがみを かいて、だしました', say: 'tegami o kaite, dashimashita · teh-gah-mee oh kah-ee-teh, dah-shee-mah-shtah', means: 'I wrote a letter and mailed it' } },
      {
        say: 'Now the mistakes learners really make. I have heard every one of these, from students and from clients.',
        board: {
          title: 'Four te-form slips',
          lines: [
            '× かって for かく → かく is かいて (かう is かって)',
            '× いいて → いく is the exception: いって',
            '× かえて → かえる is a u-verb: かえって',
            '× のみて → む becomes んで: のんで',
          ],
        },
      },
      {
        check: {
          ask: 'What is the te-form of かく, “to write”?',
          replies: ['かって', 'かきて', 'かいて'],
          right: 2,
          why: 'く becomes いて: かいて. かって is the te-form of かう, “to buy”, which is a different verb.',
        },
      },
      { say: 'Another trick: the te-form and the plain past rhyme. かいて goes with かいた, のんで with のんだ. Learn them in pairs and you learn twice as fast.' },
      { say: 'A fast test: say the te-form with ください. のんで ください sounds right. のみて ください sounds wrong. Your ear knows more than you think.' },
      {
        say: 'Now chain. A good chain is three or four verbs, then one final verb that carries the tense. Here is a morning.',
        board: {
          title: 'A chain with four te-forms',
          lines: [
            'あさ おきて、',
            'シャワーを あびて、',
            'ごはんを たべて、',
            'がっこうに いきました。',
          ],
        },
      },
      { say: 'One reminder from unit one: the te-form carries no tense. The last verb decides if the whole chain is past, present or negative.' },
      { speak: { text: 'シャワーを あびて、ごはんを たべました', say: 'shawā o abite, gohan o tabemashita · shah-wah oh ah-bee-teh, goh-hahn oh tah-beh-mah-shtah', means: 'I showered and ate a meal' } },
      {
        check: {
          ask: 'What is the te-form of あそぶ, “to play”?',
          replies: ['あそんで', 'あそびて', 'あそいて'],
          right: 0,
          why: 'ぶ belongs to the family む ぶ ぬ, which all become んで: あそんで.',
        },
      },
      { phrase: { text: 'こうえんに いって、はしりました', say: 'kōen ni itte, hashirimashita · koh-ehn nee eet-teh, hah-shee-ree-mah-shtah', means: 'I went to the park and ran' } },
      { phrase: { text: 'ふろに はいって、ねました', say: 'furo ni haitte, nemashita · foo-roh nee hah-eet-teh, neh-mah-shtah', means: 'I took a bath and went to bed' } },
      { speak: { text: 'おちゃを のんで、ほんを よみました', say: 'ocha o nonde, hon o yomimashita · oh-chah oh nohn-deh, hohn oh yoh-mee-mah-shtah', means: 'I drank tea and read a book' } },
      {
        check: {
          ask: 'Which verb is a u-verb even though it ends in える or いる? Pick the one.',
          replies: ['たべる', 'おきる', 'かえる'],
          right: 2,
          why: 'かえる, “to go home”, is a u-verb: かえって. たべる and おきる are true ru-verbs.',
        },
      },
      { say: 'Mrs. Shirakawa is about to make tea, and tea has a lot of steps. Watch her, then give the te-forms. This is a real chain.' },
      {
        lab: {
          title: 'Making tea, in te-forms',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa will make tea, one step at a time. Give each step its te-form, then chain them.',
          steps: [
            { do: 'Watch her warm the cup', see: 'Mrs. Shirakawa says “おゆを いれて、まって、のみます。” She pours the hot water, waits and drinks.' },
            {
              do: 'Give the te-form of いれる',
              ask: 'いれる, “to pour”, is a ru-verb. What is its te-form?',
              replies: ['いれて', 'いって', 'いれって'],
              right: 0,
              why: 'ru-verb: drop る and add て. いれて.',
            },
            {
              do: 'Give the te-form of まつ',
              ask: 'まつ, “to wait”, is a u-verb. What is its te-form?',
              replies: ['まちて', 'まって', 'まんで'],
              right: 1,
              why: 'つ belongs to the family う つ る, which all become って: まって.',
            },
            {
              do: 'Tell her what she did, as a story',
              ask: 'Which sentence tells it in the past?',
              replies: ['おゆを いれて、まって、のんで', 'おゆを いれました、まって、のみて', 'おゆを いれて、まって、のみました'],
              right: 2,
              why: 'Every verb but the last is a te-form, and only the last verb takes ました. The other options never end properly.',
            },
            {
              do: 'Chain your own morning',
              ask: 'Which is a correct chain: got up, showered, ate?',
              replies: ['おきました、シャワーを あびて、ごはんを たべて', 'おきて、シャワーを あびて、ごはんを たべました', 'おきて、シャワーを あびりて、ごはんを たべました'],
              right: 1,
              why: 'ru-verbs おきる and あびる become おきて and あびて, and only the last verb carries ました.',
            },
          ],
          record: 'Write your own morning as one chained sentence of four verbs, in Japanese.',
          after: 'That was a real chain of four, with the tense at the end. Keep that shape and your stories will flow.',
        },
      },
      { speak: { text: 'しゅくだいを して、ねました', say: 'shukudai o shite, nemashita · shoo-koo-dah-ee oh shteh, neh-mah-shtah', means: 'I did my homework and went to bed' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I read a book and went to bed', accept: ['ほんを よんで、ねました', 'ほんを よんで ねました', 'hon o yonde, nemashita', 'hon o yonde nemashita'], hint: 'hon o yonde …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I went to the park and ran', accept: ['こうえんに いって、はしりました', 'こうえんに いって はしりました', 'kōen ni itte, hashirimashita', 'kouen ni itte hashirimashita'], hint: 'kōen ni itte …' } },
      {
        listen: {
          text: 'シャワーを あびて、ごはんを たべました',
          ask: 'What did the speaker do first?',
          replies: ['Ate a meal', 'Took a shower', 'Went to school'],
          right: 1,
          why: 'あびて comes first in the chain: showered, then ate. In a te-form chain the order of the verbs is the order of events.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick five verbs and write each one’s group and te-form, in Japanese.',
          example: 'のむ — u-verb, のんで. ねる — ru-verb, ねて. かえる — u-verb, かえって.',
        },
      },
      { say: 'Good. Drill ten verbs a day for a week and the te-form will be yours for good. Next, plain forms, at speed.' },
    ],
    recap: [
      'ru-verbs drop る and add て. The u-verbs depend on the last sound: って, んで, いて, いで or して. いく is the exception: いって.',
      'かえる, はいる and はしる look like ru-verbs but are u-verbs: かえって, はいって, はしって.',
      'The four slips: かって for かく, いいて, かえて and のみて. Say the form with ください to hear a wrong one.',
      'A chain is three or four te-forms and one final verb that carries the tense.',
    ],
    words: [
      { term: 'シャワー (shawā)', means: 'shower', say: 'shah-wah' },
      { term: 'あびます (abimasu)', means: 'to take (a shower); to pour over oneself', say: 'ah-bee-mahss' },
      { term: 'ふろ (furo)', means: 'bath', say: 'foo-roh' },
      { term: 'はいります (hairimasu)', means: 'to enter; to get into (a bath)', say: 'hah-ee-ree-mahss' },
      { term: 'はしります (hashirimasu)', means: 'to run', say: 'hah-shee-ree-mahss' },
      { term: 'だします (dashimasu)', means: 'to send; to mail; to take out', say: 'dah-shee-mahss' },
      { term: 'てがみ (tegami)', means: 'letter', say: 'teh-gah-mee' },
      { term: 'しゅくだい (shukudai)', means: 'homework', say: 'shoo-koo-dah-ee' },
      { term: 'おゆ (oyu)', means: 'hot water', say: 'oh-yoo' },
      { term: 'いれます (iremasu)', means: 'to pour; to put in', say: 'ee-reh-mahss' },
    ],
    homework: {
      deed: 'Make twenty te-form flash cards and test yourself',
      how: '1. Write twenty verbs you know on twenty index cards or paper slips, dictionary form on the front. 2. On the back write the group (ru, u or irregular) and the te-form. 3. Look up each verb on jisho.org: it tags every verb as Ichidan (ru-verb) or Godan (u-verb), so you can check your group. 4. Shuffle and say each te-form aloud, front first, then flip to check. 5. Put aside the cards you missed and drill those again after a day. Keep the cards.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────── Lesson 7 · Practice
  {
    id: 'jpn201-7',
    title: 'Plain forms, fast: casual talk and reasons',
    minutes: 13,
    goals: [
      'Turn polite verbs, adjectives and nouns into plain forms and back',
      'Use plain forms before ので, in the past as well as the present',
      'Choose polite or plain to suit the person in front of you',
    ],
    steps: [
      {
        say: 'You learned the plain forms in unit one. Native speakers switch between plain and polite without thinking. Today you get quick at it.',
        board: {
          title: 'JPN 201 · Plain forms, fast',
          lines: [
            'Polite ↔ plain, in both directions',
            'Four word types, four endings',
            'Plain: friends and family',
            'Polite: everyone else',
          ],
        },
      },
      { say: 'Why bother? Because every grammar point in JPN 202 attaches to a plain form. Fast, accurate plain forms are the foundation for what comes next.' },
      {
        say: 'Verbs first. The plain past is the te-form with て turned into た (で into だ), and the plain negative is ない. Practice the conversion both ways.',
        board: {
          title: 'Verbs: polite → plain',
          lines: [
            'たべました → たべた',
            'たべませんでした → たべなかった',
            'いきます → いく · いきません → いかない',
            'しました → した · きました → きた',
          ],
        },
      },
      { say: 'Try it in your head with のみました. Its te-form is のんで, so its plain past is のんだ. The te-form is your bridge, in both directions.' },
      { say: 'To go from plain back to polite, do the reverse. たべた becomes たべました. Do not forget this direction. You will need it every day at work.' },
      {
        say: 'Adjectives and nouns are quicker. Just drop です from the polite form, except for nouns and な-adjectives, where でした becomes だった.',
        board: {
          title: 'Adjectives and nouns',
          lines: [
            'おいしかったです → おいしかった',
            'おいしくなかったです → おいしくなかった',
            'あめでした → あめだった',
            'しずかでした → しずかだった',
            'あめじゃ ありませんでした → あめじゃ なかった',
          ],
        },
      },
      { phrase: { text: 'きのう なに たべた', say: 'kinō nani tabeta · kee-noh nah-nee tah-beh-tah', means: 'What did you eat yesterday? (casual)' } },
      { say: 'In casual talk the particles は, が and を often vanish. Keep に and で when the place or time matters. Friends also skip か and just raise the voice.' },
      {
        say: 'Listen to how a casual question and its two answers go. The voice rises on the question, and うん and ううん mean yes and no.',
        board: {
          title: 'Casual questions',
          lines: [
            'ごはん たべた？ — うん、たべた。',
            'ごはん たべた？ — ううん、たべなかった。',
            'あした ひま？ — うん、ひま。',
            'No か: the voice goes up',
          ],
        },
      },
      { speak: { text: 'ゆうべは ひまだった', say: 'yūbe wa hima datta · yoo-beh wah hee-mah daht-tah', means: 'I was free last night (casual)' } },
      { phrase: { text: 'ううん、たべなかった', say: 'uun, tabenakatta · oo-oon, tah-beh-nah-kaht-tah', means: 'No, I did not eat (casual)' } },
      {
        check: {
          ask: 'What is the plain form of たべませんでした, “did not eat”?',
          replies: ['たべなかった', 'たべない', 'たべなかったです'],
          right: 0,
          why: 'たべませんでした becomes たべなかった. たべない is present, and たべなかったです is half plain and half polite.',
        },
      },
      {
        say: 'Now reasons. ので needs the plain form before it. A noun or な-adjective takes な in the present and だった in the past.',
        board: {
          title: 'ので needs plain',
          lines: [
            'つかれた + ので — I was tired, so…',
            'さむかった + ので — it was cold, so…',
            'あめだった + ので — it was raining, so…',
            'あめな + ので — it is raining, so…',
          ],
        },
      },
      { phrase: { text: 'つかれたので、ねた', say: 'tsukareta node, neta · tsoo-kah-reh-tah noh-deh, neh-tah', means: 'I was tired, so I slept (casual)' } },
      { speak: { text: 'あめだったので、うちに いた', say: 'ame datta node, uchi ni ita · ah-meh daht-tah noh-deh, oo-chee nee ee-tah', means: 'It rained, so I stayed home (casual)' } },
      {
        check: {
          ask: 'How do you say “because it was rainy”, with ので? (あめ is a noun.)',
          replies: ['あめだので', 'あめだったので', 'あめなったので'],
          right: 1,
          why: 'A noun in the past takes だった before ので: あめだったので. The others are not Japanese.',
        },
      },
      { say: 'A professional secret: plain form before ので is not rude. The last verb sets the politeness, so つかれたので、ねました is polite.' },
      { phrase: { text: 'ひまだったので、えいがを みた', say: 'hima datta node, eiga o mita · hee-mah daht-tah noh-deh, eh-ee-gah oh mee-tah', means: 'I was free, so I watched a movie (casual)' } },
      { speak: { text: 'ともだちと ごはんを たべた', say: 'tomodachi to gohan o tabeta · toh-moh-dah-chee toh goh-hahn oh tah-beh-tah', means: 'I ate with a friend (casual)' } },
      { say: 'So the rule of thumb is easy. Plain with close friends, family and in your own diary. Polite with customers, bosses, teachers and anyone new.' },
      {
        check: {
          ask: 'Which person can you safely use plain forms with?',
          replies: ['A customer in a shop', 'Your new manager', 'A close friend your own age'],
          right: 2,
          why: 'Plain forms show closeness. With a customer or a manager, stay polite until they invite you to relax.',
        },
      },
      {
        code: {
          title: 'Make it casual',
          kind: 'write',
          prompt: 'Rewrite these polite sentences as a casual story in plain form. Keep the meaning, drop every です and ます.',
          starter: 'きのう ともだちと えいがを みました。\nえいがは おもしろかったです。\nそれから、ラーメンを たべました。\nでも、ラーメンは おいしくなかったです。',
          tests: [
            { name: 'about the same length (8–60 words)', words: [8, 60] },
            { name: 'no です, ます or ました left', lacks: 'ました|ません|です|ます' },
            { name: 'the plain past of みる: みた', uses: 'みた' },
            { name: 'the plain past of たべる: たべた', uses: 'たべた' },
            { name: 'おもしろかった, without です', uses: 'おもしろかった' },
            { name: 'おいしくなかった, without です', uses: 'おいしくなかった' },
          ],
          hints: [
            'ました becomes た: みました becomes みた. ですは just drops off an い-adjective.',
            'みました → みた, たべました → たべた, おもしろかったです → おもしろかった, おいしくなかったです → おいしくなかった.',
          ],
          solution: 'きのう ともだちと えいがを みた。\nえいがは おもしろかった。\nそれから、ラーメンを たべた。\nでも、ラーメンは おいしくなかった。',
          review: 'Look for: the plain past of each verb, adjectives without です, nothing polite left, the same meaning as the polite version.',
          after: 'That is how you write a diary, a text to a friend or a note to yourself. Plain forms are quick and friendly.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I was busy, so I did not go (plain)', accept: ['いそがしかったので、いかなかった', 'いそがしかったので いかなかった', 'isogashikatta node, ikanakatta', 'isogashikatta node ikanakatta'], hint: 'isogashikatta node …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I was free, so I watched a movie (plain)', accept: ['ひまだったので、えいがを みた', 'ひまだったので えいがを みた', 'hima datta node, eiga o mita', 'hima datta node eiga o mita'], hint: 'hima datta node …' } },
      {
        listen: {
          text: 'いそがしかったので、いかなかった',
          ask: 'Why did the speaker not go?',
          replies: ['It rained', 'The speaker was tired', 'The speaker was busy'],
          right: 2,
          why: 'いそがしかった is “was busy”, and ので gives the reason. いかなかった is the plain negative past: did not go.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: when do you use plain forms, and when polite? Give one example of each.',
          look: ['friend', 'polite', 'boss', 'plain'],
          model: 'Plain is for close friends, family and your own diary: たべた. Polite is for customers, bosses, teachers and new people: たべました. The last verb sets the politeness.',
        },
      },
      { say: 'You can now switch between plain and polite on demand. That switch is half of real Japanese. Next, the whole story.' },
    ],
    recap: [
      'Polite to plain: ました → た, ませんでした → なかった, かったです → かった, でした → だった.',
      'Plain forms drop particles and use a rising voice for a question: ごはん たべた？ うん、たべた。',
      'ので takes the plain form: つかれたので, あめだったので. The last verb sets how polite the sentence is.',
      'Plain is for close friends and your diary. Polite is for customers, bosses, teachers and new people.',
    ],
    words: [
      { term: 'だ (da)', means: 'is (plain form of です)', say: 'dah' },
      { term: 'だった (datta)', means: 'was (plain form of でした)', say: 'daht-tah' },
      { term: 'じゃ なかった (ja nakatta)', means: 'was not (plain)', say: 'jah nah-kaht-tah' },
      { term: 'うん (un)', means: 'yes (casual)', say: 'oon' },
      { term: 'ううん (uun)', means: 'no (casual)', say: 'oo-oon' },
      { term: 'あした (ashita)', means: 'tomorrow', say: 'ah-shee-tah' },
      { term: 'ふつうけい (futsūkei)', means: 'plain form', say: 'foo-tsoo-keh-ee' },
      { term: 'ていねいけい (teineikei)', means: 'polite form', say: 'teh-ee-neh-ee-keh-ee' },
    ],
    homework: {
      deed: 'Write and record a six-line casual chat in Japanese',
      how: '1. Write a chat of six lines between two friends talking about yesterday: questions with a rising voice and answers with うん or ううん. 2. Use at least two plain past verbs, one plain negative, one plain adjective and one ので. 3. Underline every plain form and check it against today’s boards. 4. Record yourself reading it aloud on a phone, playing both friends. 5. Keep the page and the recording.',
    },
  },

  // ───────────────────────────── Lesson 8 · Practice
  {
    id: 'jpn201-8',
    title: 'Telling a whole story: a weekend in six sentences',
    minutes: 14,
    goals: [
      'Build a six-sentence story with a chain, an adjective, a reason and an ending',
      'Tell a single event apart from a life experience',
      'Write a weekend story and check it against a list',
    ],
    steps: [
      {
        say: 'You have every piece now: the past, the chain, the reason, the plain forms. Today you put them together into a real story of six sentences.',
        board: {
          title: 'JPN 201 · A whole story',
          lines: [
            '1. When: きのうは にちようびでした。',
            '2. What: a te-form chain, ended with ました',
            '3. How it was: an adjective in the past',
            '4. Why or then: から / ので / それから',
          ],
        },
      },
      { say: 'Start small. Six sentences is plenty. Long stories fall apart, and short ones teach you more, because you can check every word.' },
      { say: 'Interpreters say a good story has a spine. Here the spine is when, what, how it was, and why. Hang everything else on those four.' },
      {
        say: 'Here is one worked story. Read it all the way through first. Notice how each sentence does one job.',
        board: {
          title: 'A model weekend story',
          lines: [
            'きのうは にちようびでした。',
            'あさ おきて、ともだちと えいがを みました。',
            'えいがは おもしろかったです。',
            'それから、ラーメンを たべました。',
            'つかれたので、はやく ねました。',
          ],
        },
      },
      { phrase: { text: 'どようびに かいものに いきました', say: 'doyōbi ni kaimono ni ikimashita · doh-yoh-bee nee kah-ee-moh-noh nee ee-kee-mah-shtah', means: 'On Saturday I went shopping' } },
      { say: 'Notice that the model never mixes styles. Every sentence is polite, and the ので clause has plain before it, exactly as it should.' },
      { say: 'The model uses all four jobs. A chain with two te-forms, an adjective in the past, それから for the next step and ので for the reason.' },
      { phrase: { text: 'ともだちに あいました', say: 'tomodachi ni aimashita · toh-moh-dah-chee nee ah-ee-mah-shtah', means: 'I met a friend' } },
      {
        say: 'There is one more tool, and it works differently. For something you have done at some point in your life, use たことが あります.',
        board: {
          title: 'One event vs your life',
          lines: [
            'One event: せんしゅう ケーキを つくりました。',
            'Your life: ケーキを つくったことが あります。',
            'Event: a day or time word, ました',
            'Life: no time word, Vた + ことが あります',
          ],
        },
      },
      { speak: { text: 'ケーキを つくったことが あります', say: 'keiki o tsukutta koto ga arimasu · keh-ee-kee oh tsoo-koot-tah koh-toh gah ah-ree-mahss', means: 'I have made a cake' } },
      {
        check: {
          ask: 'Which sentence says “I have been to Kyoto” as an experience?',
          replies: ['きょうとに いきました', 'きょうとに いったことが あります', 'きょうとに いきます'],
          right: 1,
          why: 'Vた + ことが あります is the experience of your life. いきました is one trip, and いきます is present or future.',
        },
      },
      { say: 'Use the experience form to open a story: “I have been to a hot spring. Last year I went with a friend.” First your life, then one event with its day.' },
      { speak: { text: 'おんせんに はいったことが ありません', say: 'onsen ni haitta koto ga arimasen · ohn-sen nee hah-eet-tah koh-toh gah ah-ree-mah-sen', means: 'I have never been to a hot spring' } },
      {
        check: {
          ask: 'Which sentence belongs in a story about last Saturday?',
          replies: ['せんしゅうの どようびに すしを たべました', 'すしを たべたことが あります', 'すしを たべる'],
          right: 0,
          why: 'A story about one day uses the day and ました. The experience form has no time word, and the plain present does not tell a past event.',
        },
      },
      {
        say: 'Before you write your own, here is the list. Run it on every story. You will get better at it quickly.',
        board: {
          title: 'The story checklist',
          lines: [
            'A when at the start (きのう, せんしゅう…)',
            'A chain with te-forms, the tense at the end',
            'At least one adjective in the past',
            'One reason (から / ので) or それから',
            'One style all the way through',
          ],
        },
      },
      { phrase: { text: 'きれいな はなを みました', say: 'kirei na hana o mimashita · kee-reh-ee nah hah-nah oh mee-mah-shtah', means: 'I saw beautiful flowers' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Last Saturday I went shopping and met a friend', accept: ['せんしゅうの どようびに かいものに いって、ともだちに あいました', 'せんしゅうの どようび かいものに いって ともだちに あいました', 'senshū no doyōbi ni kaimono ni itte, tomodachi ni aimashita', 'senshuu no doyoubi ni kaimono ni itte tomodachi ni aimashita'], hint: 'senshū no doyōbi ni kaimono ni itte …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Have you ever made a cake?', accept: ['ケーキを つくったことが ありますか', 'ケーキを つくったことがありますか', 'keiki o tsukutta koto ga arimasu ka', 'kēki o tsukutta koto ga arimasu ka'], hint: 'keiki o tsukutta …' } },
      {
        listen: {
          text: 'せんしゅうの どようびに ともだちに あいました',
          ask: 'When did the speaker meet a friend?',
          replies: ['Yesterday', 'Never', 'Last Saturday'],
          right: 2,
          why: 'せんしゅうの どようび is last Saturday, and あいました is the past: met. No ことが ありません is said.',
        },
      },
      { phrase: { text: 'ケーキを たべました', say: 'keiki o tabemashita · keh-ee-kee oh tah-beh-mah-shtah', means: 'I ate cake' } },
      { speak: { text: 'えいがを みて、ごはんを たべました', say: 'eiga o mite, gohan o tabemashita · eh-ee-gah oh mee-teh, goh-hahn oh tah-beh-mah-shtah', means: 'I watched a movie and ate a meal' } },
      { say: 'Interpreters rehearse a story aloud before telling it. Read yours twice when you are done, then once more with your eyes closed.' },
      { say: 'Now you write. Six sentences about a real weekend of yours. The desk will tick the checklist as you go. A flawed story waits in the box; fix it.' },
      {
        code: {
          title: 'Write your weekend story',
          kind: 'write',
          prompt: 'Write a short story about a weekend day in Japanese: a when, a te-form chain, an adjective in the past, それから and a reason with から or ので.',
          starter: 'きのうは たのしいでした。\nともだちと えいがを みます。',
          tests: [
            { name: 'a story of 12 to 150 words', words: [12, 150] },
            { name: 'something done, with ました', uses: 'ました' },
            { name: 'a past adjective with かったです', uses: 'かったです' },
            { name: 'a te-form chain: て、', uses: 'て、' },
            { name: 'それから for the next step', uses: 'それから' },
            { name: 'a reason with から or ので', uses: 'から|ので' },
            { name: 'no たのしいでした or いいでした', lacks: 'しいでした|いいでした' },
          ],
          hints: [
            'Start with きのうは にちようびでした。 Then chain: おきて、えいがを みました。 Then a feeling: おもしろかったです。',
            'Add それから、ラーメンを たべました。 and end with つかれたので、はやく ねました。',
          ],
          solution: 'きのうは にちようびでした。\nあさ おきて、ともだちと えいがを みました。\nえいがは おもしろかったです。\nそれから、ラーメンを たべました。\nでも、ラーメンは あまり おいしくなかったです。\nつかれたので、はやく ねました。',
          review: 'Look for: a when, a te-form chain with the tense only at the end, a past adjective written correctly, それから and a reason in the right order, one style all through.',
          after: 'That is a whole story, built on a spine. You can tell it, write it and check it. That is the skill of this unit.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one sentence about your life with たことが あります, and one event from last week with its day.',
          example: 'ケーキを つくったことが あります。 せんしゅうの にちようびに ケーキを つくりました。',
        },
      },
      { say: 'Next unit we take all this to work: real small talk, real messages, a real interview. Everything you drilled gets used.' },
    ],
    recap: [
      'A story has a spine: when, what (a te-form chain), how it was (a past adjective), and why or then (から, ので, それから).',
      'One event uses a day and ました. A life experience uses Vた + ことが あります, with no time word.',
      'Run the checklist on every story: a when, a chain with the tense at the end, an adjective, a reason, one style.',
    ],
    words: [
      { term: 'かいもの (kaimono)', means: 'shopping', say: 'kah-ee-moh-noh' },
      { term: 'ケーキ (kēki)', means: 'cake', say: 'keh-ee-kee' },
      { term: 'はな (hana)', means: 'flower', say: 'hah-nah' },
      { term: 'きれい (kirei)', means: 'pretty; clean (な-adjective)', say: 'kee-reh-ee' },
      { term: 'あいます (aimasu)', means: 'to meet (a person, with に)', say: 'ah-ee-mahss' },
      { term: 'つくります (tsukurimasu)', means: 'to make', say: 'tsoo-koo-ree-mahss' },
      { term: 'おんせん (onsen)', means: 'hot spring', say: 'ohn-sen' },
      { term: 'どようび (doyōbi)', means: 'Saturday', say: 'doh-yoh-bee' },
      { term: 'きょうと (Kyōto)', means: 'Kyoto', say: 'kyoh-toh' },
    ],
    homework: {
      deed: 'Write a six-sentence weekend story and run the checklist',
      how: '1. Choose a real weekend day. Write six sentences in Japanese: a when, a te-form chain, a past adjective, それから, a reason, and one experience with たことが あります. 2. Check it with the story checklist from today’s board and mark each item you hit. 3. Fix anything the checklist finds. 4. Read the story aloud twice, slowly. 5. Keep the page with the checklist ticks.',
    },
  },
  // ───────────────────────────── Lesson 9 · On the Job
  {
    id: 'jpn201-9',
    title: 'On the job: Monday small talk with a coworker',
    minutes: 12,
    goals: [
      'Greet coworkers with the set phrases of a Japanese workplace',
      'Answer “How was your weekend?” with an answer, a detail and a question back',
      'Write a short, polite message to a coworker about your weekend',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Here the grammar goes to work. Our case: you have a part-time job at a bookshop in Tokyo, and it is Monday morning.',
        board: {
          title: 'JPN 201 · On the job: Monday talk',
          lines: [
            'The case: a part-time job at a bookshop',
            'Coworkers use polite style',
            'Answer + a detail + ask back',
            'The result: a short message',
          ],
        },
      },
      { say: 'As an interpreter I learned that small talk is not small. It is how coworkers decide whether they like working with you.' },
      {
        say: 'First the set phrases. You will say them every day, so learn them as whole blocks, not as words.',
        board: {
          title: 'Set phrases at work',
          lines: [
            'おはようございます — Good morning',
            'おつかれさまです — (hello, between coworkers)',
            'おつかれさまでした — (on leaving, or when done)',
            'しゅうまつは どうでしたか。',
          ],
        },
      },
      { phrase: { text: 'おはようございます', say: 'ohayō gozaimasu · oh-hah-yoh goh-zah-ee-mahss', means: 'Good morning' } },
      { phrase: { text: 'おつかれさまです', say: 'otsukaresama desu · oh-tsoo-kah-reh-sah-mah dess', means: 'Hello (said between coworkers)' } },
      { say: 'おつかれさまです does not translate well. It means roughly “thank you for your hard work”, and coworkers say it as a greeting. Learn it as a block.' },
      { say: 'Weekend small talk is almost always in the past: what you did and how it was. That is exactly the grammar of this class.' },
      {
        say: 'A good answer has three parts. Never answer with one word, because a one-word answer ends the conversation.',
        board: {
          title: 'Answer + detail + ask back',
          lines: [
            'A: しゅうまつは どうでしたか。',
            'B: たのしかったです。ともだちと えいがを みました。',
            'B: たなかさんは どうでしたか。',
            'A: うちで ゆっくり しました。',
          ],
        },
      },
      { speak: { text: 'おつかれさまでした', say: 'otsukaresama deshita · oh-tsoo-kah-reh-sah-mah desh-tah', means: 'Good work today (on leaving)' } },
      {
        check: {
          ask: 'A coworker asks しゅうまつは どうでしたか. Which is the best answer?',
          replies: ['たのしかったです。', 'たのしかったです。ともだちと えいがを みました。たなかさんは どうでしたか。', 'えいがを みた。'],
          right: 1,
          why: 'It gives the feeling, a detail and a question back, all polite. The first stops the talk, and the third is plain and too short for a coworker.',
        },
      },
      { say: 'The polite style is the default at work. Many coworkers use ですます until someone senior relaxes first, so follow their lead.' },
      {
        say: 'Names matter, too. Add さん after a coworker’s name. But never add さん to your own name, because that is the same as calling yourself “Mr.”',
        board: {
          title: 'Names at work',
          lines: [
            'たなかさん — Mr./Ms. Tanaka',
            'わたしは スミスです。 — I am Smith.',
            '× わたしは スミスさんです。',
            'Use さん for others only',
          ],
        },
      },
      { phrase: { text: 'しゅうまつは ゆっくり しました', say: 'shūmatsu wa yukkuri shimashita · shoo-mah-tsoo wah yook-koo-ree shee-mah-shtah', means: 'I relaxed over the weekend' } },
      { speak: { text: 'ともだちと えいがを みました', say: 'tomodachi to eiga o mimashita · toh-moh-dah-chee toh eh-ee-gah oh mee-mah-shtah', means: 'I watched a movie with a friend' } },
      {
        check: {
          ask: 'You are introducing yourself to a coworker. Which is right?',
          replies: ['わたしは スミスです', 'わたしは スミスさんです', 'わたしは スミスくんです'],
          right: 0,
          why: 'さん is for other people. You never add it to your own name.',
        },
      },
      { say: 'Many Japanese workplaces chat through LINE, Slack or email. The same three parts work in writing: a greeting, your answer, a question back.' },
      {
        say: 'Here is a written Monday message. Notice how short it is. Four lines is plenty.',
        board: {
          title: 'A short message to a coworker',
          lines: [
            'たなかさん、おはようございます。',
            'しゅうまつは えいがを みました。',
            'たのしかったです。',
            'たなかさんは どうでしたか。',
          ],
        },
      },
      { phrase: { text: 'レンさんは どうでしたか', say: 'Ren-san wa dō deshita ka · ren-sahn wah doh desh-tah kah', means: 'How about you, Ren? (How was yours, Ren?)' } },
      { speak: { text: 'たなかさんは どうでしたか', say: 'Tanaka-san wa dō deshita ka · tah-nah-kah-sahn wah doh desh-tah kah', means: 'How was yours, Mr. Tanaka?' } },
      {
        check: {
          ask: 'What do you say to a coworker who is staying on as you leave at the end of your shift?',
          replies: ['おはようございます', 'いただきます', 'おつかれさまでした'],
          right: 2,
          why: 'おつかれさまでした is the standard thing to say at the end of work. おはようございます is a morning greeting, and いただきます is said before eating.',
        },
      },
      { say: 'One last tip. Keep private things private. “しゅうまつは ゆっくり しました” is a safe, polite answer to any weekend question.' },
      { say: 'Ren works at the bookstall, and he plays your coworker today. Say hello, answer his question and ask one back.' },
      {
        lab: {
          title: 'Monday at the bookshop',
          at: 2,
          intro: 'Go to the bookstall. Ren is your coworker, and it is Monday morning. Greet him, answer and ask back.',
          steps: [
            {
              do: 'Greet Ren at the counter',
              ask: 'It is morning. How do you greet him?',
              replies: ['おはようございます', 'おつかれさまでした', 'こんばんは'],
              right: 0,
              why: 'おはようございます is the morning greeting. おつかれさまでした is for the end of work, and こんばんは is for the evening.',
            },
            { do: 'Ren asks about your weekend', see: 'Ren says “しゅうまつは どうでしたか。” You remember: use the past, and add a detail.' },
            {
              do: 'Answer with a detail',
              ask: 'You went to a movie and it was fun. Which is the best answer?',
              replies: ['たのしい。', 'えいがを みました。たのしかったです。', 'えいがは たのしいでした。'],
              right: 1,
              why: 'It says what you did and how it was, in polite style. The first is plain and short, and the third has the classic たのしいでした mistake.',
            },
            {
              do: 'Ask him back',
              ask: 'How do you politely ask Ren the same question?',
              replies: ['しゅうまつは どうだった？', 'レンさんは どうでしたか。', 'しゅうまつは どうですか。'],
              right: 1,
              why: 'レンさんは どうでしたか is polite and in the past, with さん on his name. The first is casual, and the third asks about now.',
            },
            { do: 'Ren answers', see: 'He says “うちで ゆっくり しました。” He stayed home and relaxed. You nod and say “いいですね。”' },
          ],
          record: 'Write a three-line message to a coworker about your weekend, in Japanese.',
          after: 'You greeted, answered and asked back, and the whole thing was in the past. That is what a good coworker does.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Tanaka, how was your weekend?', accept: ['たなかさん、しゅうまつは どうでしたか', 'たなかさん しゅうまつは どうでしたか', 'Tanaka-san, shūmatsu wa dō deshita ka', 'Tanaka-san shuumatsu wa dou deshita ka'], hint: 'Tanaka-san, shūmatsu wa …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I relaxed at home. It was fun.', accept: ['うちで ゆっくり しました。たのしかったです', 'うちで ゆっくり しました たのしかったです', 'uchi de yukkuri shimashita. tanoshikatta desu', 'uchi de yukkuri shimashita tanoshikatta desu'], hint: 'uchi de yukkuri …' } },
      {
        listen: {
          text: 'しゅうまつは ともだちと りょこうに いきました',
          ask: 'What did the speaker do over the weekend?',
          replies: ['Stayed home alone', 'Worked at the shop', 'Went on a trip with a friend'],
          right: 2,
          why: 'ともだちと is “with a friend”, りょこう is a trip, and いきました is the past: went.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the three parts of a good small-talk answer at work?',
          look: ['answer', 'detail', 'ask back'],
          model: 'First give the feeling or the answer, then one detail about what you did, then ask the other person the same question back, all in polite style.',
        },
      },
      { say: 'Now you write the message. Greet him, say one thing you did, how it was, and ask back. Four lines. The desk checks the pieces.' },
      {
        code: {
          title: 'A Monday message',
          kind: 'write',
          prompt: 'Write a short message to your coworker Tanaka: greet him, say one thing you did, say how it was, and ask him back.',
          starter: 'たなかくん、しゅうまつは どうだった？',
          tests: [
            { name: 'a short message (8–100 words)', words: [8, 100] },
            { name: 'addresses たなかさん', uses: 'たなかさん' },
            { name: 'says what you did, with ました', uses: 'ました' },
            { name: 'says how it was: かったです (or ひまでした, しずかでした)', uses: 'かったです|(ひま|しずか|にぎやか)でした' },
            { name: 'asks back with どうでしたか', uses: 'どうでしたか' },
            { name: 'no くん or ちゃん for a coworker', lacks: 'くん|ちゃん' },
          ],
          hints: [
            'Begin with たなかさん、おはようございます。 Then say what you did with ました.',
            'Add a feeling with かったです, and end with たなかさんは どうでしたか。',
          ],
          solution: 'たなかさん、おはようございます。\nしゅうまつは ともだちと えいがを みました。\nえいがは たのしかったです。\nたなかさんは どうでしたか。',
          review: 'Look for: a polite greeting, さん after the name, a past verb, a past adjective written correctly, a question back, polite style all through.',
          after: 'That message is exactly what a coworker would be glad to read on a Monday morning.',
        },
      },
      { say: 'Good work. Next we handle a harder message: being late, or absent, and saying why.' },
    ],
    recap: [
      'Set phrases: おはようございます in the morning, おつかれさまです as a greeting, おつかれさまでした on leaving.',
      'A good small-talk answer has three parts: how it was, one detail, and a question back.',
      'Polite style is the default at work. Use さん for others, never for yourself.',
      'The same pattern works in a chat message or an email: a greeting, your answer, a question.',
    ],
    words: [
      { term: 'おはようございます (ohayō gozaimasu)', means: 'good morning (polite)', say: 'oh-hah-yoh goh-zah-ee-mahss' },
      { term: 'おつかれさまです (otsukaresama desu)', means: 'hello; thanks for your work (coworkers)', say: 'oh-tsoo-kah-reh-sah-mah dess' },
      { term: 'おつかれさまでした (otsukaresama deshita)', means: 'good work today (on leaving)', say: 'oh-tsoo-kah-reh-sah-mah desh-tah' },
      { term: 'ゆっくり しました (yukkuri shimashita)', means: 'I relaxed; I took it easy', say: 'yook-koo-ree shee-mah-shtah' },
      { term: 'ほんや (hon’ya)', means: 'bookshop', say: 'hohn-yah' },
      { term: 'みせ (mise)', means: 'shop; store', say: 'mee-seh' },
      { term: 'しごと (shigoto)', means: 'work; job', say: 'shee-goh-toh' },
      { term: 'しょくば (shokuba)', means: 'workplace', say: 'shoh-koo-bah' },
      { term: 'さん (san)', means: 'Mr.; Ms. (after a name)', say: 'sahn' },
    ],
    homework: {
      deed: 'Write a Monday message in Japanese and send it to a real person',
      how: '1. Write a four-line message in polite Japanese: a greeting, one thing you did last weekend, how it was, and a question back. 2. Check each past form against the lesson 5 four-step test. 3. Send it to a real person who can read Japanese (a tutor, classmate or language partner), or if you have none, read it aloud and record it on your phone. 4. Keep the message, or a screenshot of the sent message.',
    },
  },

  // ───────────────────────────── Lesson 10 · On the Job
  {
    id: 'jpn201-10',
    title: 'On the job: late, absent, and saying why',
    minutes: 13,
    goals: [
      'Write a short message to a manager that says you will be late or absent',
      'Give a reason with ので, using plain before it and polite at the end',
      'Use the right apology words for a manager',
    ],
    steps: [
      {
        say: 'Our second job case. It is 8:30, your shift starts at 9, and you will be late. What you say next shows your manager what kind of worker you are.',
        board: {
          title: 'JPN 201 · Late, absent and why',
          lines: [
            'The case: you are running late',
            'Tell your manager before the shift',
            'Apology + reason + what you will do',
            'Reason with ので, polite verb at the end',
          ],
        },
      },
      { say: 'Tell your manager before your shift, not after. Check your workplace’s rule: some want a phone call, not a message, for an absence.' },
      {
        say: 'First the words you need. Most are new, but each one you could guess the shape of from the grammar you know.',
        board: {
          title: 'Words for a late message',
          lines: [
            'でんしゃが おくれました — the train was late',
            'すこし おくれます — I will be a little late',
            'かぜを ひきました — I caught a cold',
            'ねつが ありました — I had a fever',
          ],
        },
      },
      { phrase: { text: 'でんしゃが おくれました', say: 'densha ga okuremashita · den-shah gah oh-koo-reh-mah-shtah', means: 'The train was late' } },
      { phrase: { text: 'かぜを ひきました', say: 'kaze o hikimashita · kah-zeh oh hee-kee-mah-shtah', means: 'I caught a cold' } },
      { say: 'Note that Japanese says you “pull” a cold: かぜを ひく. Learn it as a block. ひきました is the standard way to say you caught one.' },
      {
        say: 'A good message has a shape, always the same. Learn the order, and you will write it in thirty seconds, even when you are stressed.',
        board: {
          title: 'The shape of the message',
          lines: [
            '1. Name and a short greeting',
            '2. An apology',
            '3. The reason, with ので',
            '4. What you will do, and when',
            '5. よろしく おねがいします',
          ],
        },
      },
      { say: 'For the apology, すみません is fine with coworkers, but to a manager use もうしわけありません. It is more formal, and more sincere.' },
      {
        check: {
          ask: 'Which says “Because the train was late, I will be a little late”?',
          replies: ['すこし おくれますので、でんしゃが おくれた', 'でんしゃが おくれたので、すこし おくれます', 'でんしゃが おくれましたが、すこし おくれます'],
          right: 1,
          why: 'The reason comes first, with plain before ので, and the result follows in polite form. が would mean “but”.',
        },
      },
      { speak: { text: 'じゅうじに つきます', say: 'jūji ni tsukimasu · joo-oo-jee nee tsoo-kee-mahss', means: 'I will arrive at ten o’clock' } },
      {
        say: 'Here is a complete message for a late train. Look at how short it is. A manager is busy and wants the facts.',
        board: {
          title: 'A message: late',
          lines: [
            'てんちょう、おつかれさまです。スミスです。',
            'でんしゃが おくれたので、すこし おくれます。',
            'じゅうじに つきます。',
            'もうしわけありません。よろしく おねがいします。',
          ],
        },
      },
      { phrase: { text: 'すこし おくれます', say: 'sukoshi okuremasu · soo-koh-shee oh-koo-reh-mahss', means: 'I will be a little late' } },
      { say: 'You do not need to explain everything. A reason is enough. If you are really ill, rest, and let a doctor decide what to do. This class cannot.' },
      {
        check: {
          ask: 'What is the safest apology to send to a manager?',
          replies: ['ごめん', 'ごめんなさい', 'もうしわけありません'],
          right: 2,
          why: 'もうしわけありません is the formal apology for a manager. ごめん and ごめんなさい are for friends and family.',
        },
      },
      {
        say: 'Now the message for a day you cannot come in at all. The shape is the same, but the plan changes: you will rest, and you will report again.',
        board: {
          title: 'A message: absent',
          lines: [
            'てんちょう、おつかれさまです。スミスです。',
            'かぜを ひいたので、きょうは やすみます。',
            'もうしわけありません。',
            'あした また れんらくします。',
          ],
        },
      },
      { speak: { text: 'きょうは やすみます', say: 'kyō wa yasumimasu · kyoh-oh wah yah-soo-mee-mahss', means: 'I will take the day off today' } },
      { say: 'Look at the endings. The reason before ので is plain: ひいた, おくれた. The final verb is polite: やすみます. Past facts, future plans, in one message.' },
      {
        check: {
          ask: 'You have a cold. Which sentence is the natural way to say it?',
          replies: ['かぜを ひきました', 'かぜを しました', 'かぜを なりました'],
          right: 0,
          why: 'かぜを ひく is the standard phrase for catching a cold. The others are not used.',
        },
      },
      { phrase: { text: 'もうしわけありません', say: 'mōshiwake arimasen · moh-shee-wah-keh ah-ree-mah-sen', means: 'I am very sorry (formal)' } },
      { speak: { text: 'あした また れんらくします', say: 'ashita mata renraku shimasu · ah-shee-tah mah-tah ren-rah-koo shee-mahss', means: 'I will contact you again tomorrow' } },
      { say: 'Sending the message on time matters more than perfect Japanese. A short, clear message sent early beats a long perfect one sent late.' },
      { say: 'Now write your own message for a late train. The desk will check the pieces. Greet, apologize, give the reason with ので, and say when you will arrive.' },
      {
        code: {
          title: 'Message to a manager',
          kind: 'write',
          prompt: 'Write a message to your manager Yamada: a greeting, an apology, a reason with ので, and when you will arrive.',
          starter: 'やまだてんちょう、ごめん。おくれた。',
          tests: [
            { name: 'a short message (6–100 words)', words: [6, 100] },
            { name: 'addresses やまだ or てんちょう', uses: 'やまだ|てんちょう' },
            { name: 'an apology: すみません or もうしわけありません', uses: 'すみません|もうしわけありません' },
            { name: 'a reason with ので', uses: 'ので' },
            { name: 'a polite verb with ます', uses: 'ます' },
            { name: 'no casual ごめん', lacks: 'ごめん' },
          ],
          hints: [
            'Begin with やまだてんちょう、おつかれさまです。 Then give the reason: でんしゃが おくれたので、…',
            'End the reason with a polite verb, then add もうしわけありません and the time you will arrive.',
          ],
          solution: 'やまだてんちょう、おつかれさまです。\nでんしゃが おくれたので、すこし おくれます。\nじゅうじに つきます。\nもうしわけありません。',
          review: 'Look for: a polite greeting, a formal apology, plain before ので and a polite verb at the end, a time given, nothing casual.',
          after: 'A manager would be glad to receive that message. It is short, clear and respectful.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am sorry. I will be a little late.', accept: ['すみません。すこし おくれます', 'すみません すこし おくれます', 'sumimasen. sukoshi okuremasu', 'sumimasen sukoshi okuremasu'], hint: 'sumimasen. sukoshi …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I caught a cold, so I will rest today.', accept: ['かぜを ひいたので、きょうは やすみます', 'かぜを ひいたので きょうは やすみます', 'kaze o hiita node, kyō wa yasumimasu', 'kaze o hiita node kyou wa yasumimasu'], hint: 'kaze o hiita node …' } },
      {
        listen: {
          text: 'かぜを ひいたので、きょうは やすみます',
          ask: 'Why will the speaker be absent today?',
          replies: ['The train was late', 'The speaker has a cold', 'The speaker is on a trip'],
          right: 1,
          why: 'かぜを ひいた is “caught a cold”, and ので gives the reason. やすみます is “will take the day off”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own two-line template for a late message, in Japanese. You can reuse it next time.',
          example: 'でんしゃが おくれたので、すこし おくれます。もうしわけありません。',
        },
      },
      { say: 'Next time we go to an interview, and the grammar we use is “have you ever…”.' },
    ],
    recap: [
      'A late message has a shape: greeting, apology, reason with ので, what you will do and when, よろしく おねがいします.',
      'Plain before ので, polite at the end: でんしゃが おくれたので、すこし おくれます.',
      'To a manager use もうしわけありません. かぜを ひく is “to catch a cold”.',
      'Send the message before your shift. A short, clear message sent early is best.',
    ],
    words: [
      { term: 'てんちょう (tenchō)', means: 'store manager', say: 'ten-choh' },
      { term: 'おくれます (okuremasu)', means: 'to be late; to run behind', say: 'oh-koo-reh-mahss' },
      { term: 'かぜ (kaze)', means: 'a cold (illness)', say: 'kah-zeh' },
      { term: 'ひきます (hikimasu)', means: 'to catch (a cold); to pull', say: 'hee-kee-mahss' },
      { term: 'ねつ (netsu)', means: 'fever', say: 'neh-tsoo' },
      { term: 'つきます (tsukimasu)', means: 'to arrive', say: 'tsoo-kee-mahss' },
      { term: 'じゅうじ (jūji)', means: 'ten o’clock', say: 'joo-oo-jee' },
      { term: 'やすみます (yasumimasu)', means: 'to rest; to take a day off', say: 'yah-soo-mee-mahss' },
      { term: 'れんらく (renraku)', means: 'contact; getting in touch', say: 'ren-rah-koo' },
      { term: 'もうしわけありません (mōshiwake arimasen)', means: 'I am very sorry (formal)', say: 'moh-shee-wah-keh ah-ree-mah-sen' },
      { term: 'よろしく おねがいします (yoroshiku onegai shimasu)', means: 'thank you in advance; please', say: 'yoh-roh-shee-koo oh-neh-gah-ee shee-mahss' },
    ],
    homework: {
      deed: 'Write a late message and an absent message, and save them as templates',
      how: '1. Write two messages in polite Japanese: one for a late train, one for a day off with a cold. Use the five-part shape from the board. 2. Check that the reason before ので is plain and the last verb is polite. 3. Add a time to the late message, and a day you will report again to the absent one. 4. Save both on your phone as notes or text templates. 5. Read each aloud once.',
    },
  },

  // ───────────────────────────── Lesson 11 · On the Job
  {
    id: 'jpn201-11',
    title: 'On the job: the part-time job interview',
    minutes: 13,
    goals: [
      'Answer interview questions about your experience with たことが あります',
      'Tell one concrete story from your past work or study',
      'Give a four-sentence self-introduction for a part-time job',
    ],
    steps: [
      {
        say: 'Our third job case is an interview. In Japan a アルバイト, a part-time job, is a first job for many students, and it starts with a short interview.',
        board: {
          title: 'JPN 201 · The job interview',
          lines: [
            'The case: a café wants part-time staff',
            'Polite style, start to finish',
            'Experience: ～たことが あります',
            'The result: a self-introduction',
          ],
        },
      },
      { say: 'This is the best use of たことが あります in the whole class. “Have you ever worked in a café?” is what every interviewer asks.' },
      {
        say: 'First the questions you will hear. Read all four and notice how many use today’s grammar.',
        board: {
          title: 'Questions you will hear',
          lines: [
            'おなまえは なんですか。',
            'アルバイトを したことが ありますか。',
            'なにを しましたか。',
            'しごとは どうでしたか。',
          ],
        },
      },
      { phrase: { text: 'アルバイトを したことが ありますか', say: 'arubaito o shita koto ga arimasu ka · ah-roo-bah-ee-toh oh shee-tah koh-toh gah ah-ree-mahss kah', means: 'Have you ever had a part-time job?' } },
      { say: 'The interviewer will use polite style, and so must you from the first word to the last. No plain forms, no casual endings.' },
      {
        say: 'Now your answers. A yes is easy. A no should never end with a bare “no”: add a little willingness. That is how Japanese interviews work.',
        board: {
          title: 'Answering about experience',
          lines: [
            'はい、レストランで はたらいたことが あります。',
            'いいえ、ありません。でも、がんばります。',
            'いちども はたらいたことが ありません。',
            'Honest + willing = a good answer',
          ],
        },
      },
      { speak: { text: 'アルバイトを したことが ありません', say: 'arubaito o shita koto ga arimasen · ah-roo-bah-ee-toh oh shee-tah koh-toh gah ah-ree-mah-sen', means: 'I have never had a part-time job' } },
      {
        check: {
          ask: 'The interviewer asks アルバイトを したことが ありますか. You have never worked. Which is the best answer?',
          replies: ['いいえ、ありませんでした', 'いいえ、ありません。でも、がんばります。', 'はい、ありません'],
          right: 1,
          why: 'The question asks about experience, so the answer is ありません, and でも、がんばります shows willingness. The other two are not natural.',
        },
      },
      { say: 'Honesty matters. Never claim experience you do not have, because the next question will be “What did you do?” and you will have to tell the story.' },
      {
        say: 'And that is where ました comes back. First your life, with たことが あります. Then one concrete story, with the time and the past.',
        board: {
          title: 'Life first, then one story',
          lines: [
            'Life: レストランで はたらいたことが あります。',
            'Story: きょねん ほんやで はたらきました。',
            'Feeling: しごとは たのしかったです。',
            'Two tenses, each doing its job',
          ],
        },
      },
      { phrase: { text: 'きょねん ほんやで はたらきました', say: 'kyonen hon’ya de hatarakimashita · kyoh-nehn hohn-yah deh hah-tah-rah-kee-mah-shtah', means: 'Last year I worked at a bookshop' } },
      { phrase: { text: 'レストランで はたらいたことが あります', say: 'resutoran de hataraita koto ga arimasu · reh-stoh-rahn deh hah-tah-rah-ee-tah koh-toh gah ah-ree-mas', means: 'I have worked at a restaurant' } },
      { speak: { text: 'しごとは たのしかったです', say: 'shigoto wa tanoshikatta desu · shee-goh-toh wah tah-noh-shee-kaht-tah dess', means: 'The work was fun' } },
      {
        check: {
          ask: 'Which says “Last year I worked at a bookshop”?',
          replies: ['きょねん ほんやで はたらきます', 'きょねん ほんやに はたらきません', 'きょねん ほんやで はたらきました'],
          right: 2,
          why: 'きょねん is “last year”, and ました is the past: worked. The first is present, and the second is negative.',
        },
      },
      { say: 'A note on はたらく, “to work”: it is a u-verb, so its plain past is はたらいた. That is why the experience form is はたらいたことが あります.' },
      { speak: { text: 'ほんやで はたらきました', say: 'hon’ya de hatarakimashita · hohn-yah deh hah-tah-rah-kee-mah-shtah', means: 'I worked at a bookshop' } },
      { say: 'Many part-time employers also ask for a りれきしょ, a résumé on a standard form. Cafés and shops often use their own online form instead.' },
      {
        say: 'Here is a four-sentence self-introduction. This is what you say when the interviewer says “Please introduce yourself.”',
        board: {
          title: 'A self-introduction',
          lines: [
            'スミスです。',
            'ほんやで はたらいたことが あります。',
            'きょねん はたらきました。たのしかったです。',
            'どうぞ よろしく おねがいします。',
          ],
        },
      },
      { phrase: { text: 'どうぞ よろしく おねがいします', say: 'dōzo yoroshiku onegai shimasu · doh-zoh yoh-roh-shee-koo oh-neh-gah-ee shee-mahss', means: 'Pleased to meet you; I look forward to working with you' } },
      {
        check: {
          ask: 'Why should you not claim experience you do not have?',
          replies: ['Japanese has no word for it', 'It is rude to talk about work', 'The interviewer will ask what you did'],
          right: 2,
          why: 'The next question is always “What did you do?” You must be able to tell the story, so tell only what is true.',
        },
      },
      { say: 'Short is better. Four sentences is enough. The interviewer will ask for more if they want it.' },
      { say: 'Mrs. Shirakawa runs a café, and she plays the interviewer. Sit at the tea table, and answer in polite Japanese. Be honest.' },
      {
        lab: {
          title: 'A short interview',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa owns a café, and she is interviewing you. Answer politely and honestly.',
          steps: [
            { do: 'Sit before Mrs. Shirakawa', see: 'She bows. “アルバイトを したことが ありますか。” You worked in a shop once.' },
            {
              do: 'Answer honestly',
              ask: 'Which answer fits?',
              replies: ['はい、みせで はたらいたことが あります。', 'はい、みせで はたらきます。', 'いいえ、はたらきませんでした。'],
              right: 0,
              why: 'Plain past + ことが あります answers an experience question. はたらきます is present, and the third says no.',
            },
            { do: 'She asks what you did', see: 'She asks “なにを しましたか。” You decide to tell her you worked last year and enjoyed it.' },
            {
              do: 'Tell her about last year',
              ask: 'How do you say it?',
              replies: ['きょねん はたらきます。たのしいです。', 'きょねん はたらきました。たのしかったです。', 'きょねん はたらいたことが ありません。'],
              right: 1,
              why: 'It is one event last year, so ました, and the feeling is in the past: たのしかったです. The others are present or negative.',
            },
            {
              do: 'Close the interview',
              ask: 'What do you say at the end?',
              replies: ['いただきます。', 'おやすみなさい。', 'どうぞ よろしく おねがいします。'],
              right: 2,
              why: 'どうぞ よろしく おねがいします is the standard close. いただきます is for meals, and おやすみなさい is for bedtime.',
            },
          ],
          record: 'Write your own four-sentence self-introduction for a part-time job, in Japanese.',
          after: 'You answered honestly, told one story and closed politely. That is a real interview, and a good one.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I have worked at a café.', accept: ['カフェで はたらいたことが あります', 'カフェで はたらいたことがあります', 'kafe de hataraita koto ga arimasu', 'cafe de hataraita koto ga arimasu'], hint: 'kafe de hataraita …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I have never worked at a convenience store.', accept: ['コンビニで はたらいたことが ありません', 'コンビニで はたらいたことがありません', 'konbini de hataraita koto ga arimasen'], hint: 'konbini de hataraita …' } },
      {
        listen: {
          text: 'きょねん レストランで はたらきました',
          ask: 'When did the speaker work at a restaurant?',
          replies: ['This year', 'Last year', 'Never'],
          right: 1,
          why: 'きょねん is “last year”, and はたらきました is the past: worked. ことが ありません would have meant never.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two honest answers to アルバイトを したことが ありますか: one if you have, one if you have not.',
          example: 'はい、みせで はたらいたことが あります。 いいえ、ありません。でも、がんばります。',
        },
      },
      { say: 'Now write your own self-introduction. Be honest, short and polite. Four or five lines, ending with the standard close.' },
      {
        code: {
          title: 'Your self-introduction',
          kind: 'write',
          prompt: 'Write a polite self-introduction for a part-time job: your name, one experience with たことが あります, one story with ました, and the close.',
          starter: 'スミスです。',
          tests: [
            { name: 'a short introduction (8–100 words)', words: [8, 100] },
            { name: 'an experience with たことが', uses: 'たことが' },
            { name: 'a story in the past, with ました', uses: 'ました' },
            { name: 'a polite sentence with です', uses: 'です' },
            { name: 'the close: よろしく', uses: 'よろしく' },
          ],
          hints: [
            'Start with your name and です. Then: ほんやで はたらいたことが あります。',
            'Add one story with ました and a feeling, and end with どうぞ よろしく おねがいします。',
          ],
          solution: 'スミスです。\nほんやで はたらいたことが あります。\nきょねん はたらきました。\nたのしかったです。\nどうぞ よろしく おねがいします。',
          review: 'Look for: a polite name line, an experience with たことが あります, one concrete story with a past verb and its feeling, and the standard close. No plain forms.',
          after: 'That is a self-introduction any interviewer would accept. Short, honest, polite.',
        },
      },
      { say: 'Good work. Next time the job is different: checking a machine translation.' },
    ],
    recap: [
      'Experience: Vた + ことが あります. A no is ありません, and adding でも、がんばります shows willingness.',
      'Two tenses do two jobs: たことが あります for your life, then ました for one concrete story.',
      'Stay polite from first word to last in an interview, and only claim what is true.',
      'A four-sentence self-introduction is enough: name, experience, one story, and どうぞ よろしく おねがいします.',
    ],
    words: [
      { term: 'アルバイト (arubaito)', means: 'part-time job', say: 'ah-roo-bah-ee-toh' },
      { term: 'めんせつ (mensetsu)', means: 'interview', say: 'men-seh-tsoo' },
      { term: 'りれきしょ (rirekisho)', means: 'résumé (on a standard form)', say: 'ree-reh-kee-shoh' },
      { term: 'はたらきます (hatarakimasu)', means: 'to work', say: 'hah-tah-rah-kee-mahss' },
      { term: 'レストラン (resutoran)', means: 'restaurant', say: 'reh-soo-toh-rahn' },
      { term: 'コンビニ (konbini)', means: 'convenience store', say: 'kohn-bee-nee' },
      { term: 'じこしょうかい (jikoshōkai)', means: 'self-introduction', say: 'jee-koh-shoh-kah-ee' },
      { term: 'きょねん (kyonen)', means: 'last year', say: 'kyoh-nehn' },
      { term: 'けいけん (keiken)', means: 'experience', say: 'keh-ee-ken' },
      { term: 'がんばります (ganbarimasu)', means: 'I will do my best', say: 'gahn-bah-ree-mahss' },
    ],
    homework: {
      deed: 'Write your honest self-introduction and record it aloud',
      how: '1. Write a four- or five-line self-introduction in polite Japanese: your name, one experience with たことが あります (a job, volunteering, a club, or a class project, but only what is true), one story with ました, and the close. 2. Check that every verb is polite and every past form is right. 3. Practice it aloud three times, then record it on your phone in under 45 seconds. 4. Keep the page and the recording.',
    },
  },

  // ───────────────────────────── Lesson 12 · On the Job
  {
    id: 'jpn201-12',
    title: 'On the job: checking a machine translation',
    minutes: 13,
    goals: [
      'Proofread a short machine-translated Japanese text for past-tense mistakes',
      'Use a checklist and a dictionary to fix errors, and say what you could not fix',
      'Write a short note to a client about the corrections',
    ],
    steps: [
      {
        say: 'Our last job case is the one most language workers meet today: a machine gives a first draft, and a human checks it. You are the human.',
        board: {
          title: 'JPN 201 · Checking a machine draft',
          lines: [
            'The case: a client sends a diary draft',
            'A machine wrote the Japanese',
            'Your job: find and fix the mistakes',
            'Then tell the client what you did',
          ],
        },
      },
      { say: 'Machines are good, and they are fast. But they make mistakes a learner like you can already catch, and that is the job: a careful pair of eyes.' },
      {
        say: 'Know your tools. A machine translator such as Google Translate or DeepL gives the draft, and a dictionary such as jisho.org checks the words.',
        board: {
          title: 'The tools of the trade',
          lines: [
            'A machine translator: the first draft',
            'A dictionary: jisho.org, to check words',
            'Your checklist: to check the grammar',
            'Never paste private text into free tools',
          ],
        },
      },
      { say: 'A rule of the trade: never paste a client’s private text into a free online translator unless they allow it. The service may keep what you paste.' },
      { phrase: { text: 'ほんやくを かくにんしました', say: 'honyaku o kakunin shimashita · hon-yah-koo oh kah-koo-neen shee-mah-shtah', means: 'I checked the translation' } },
      {
        say: 'Here is the checklist. Five checks, in this order. Past tense is where machines slip most often, so we start with it.',
        board: {
          title: 'The proofreading checklist',
          lines: [
            '1. Time word and tense agree: きのう → past',
            '2. い-adjective: かったです, not いでした',
            '3. No double past: かったです only',
            '4. One style: です/ます or plain, not both',
            '5. Does it say what the English says?',
          ],
        },
      },
      { phrase: { text: 'ここを なおしました', say: 'koko o naoshimashita · koh-koh oh nah-oh-shee-mah-shtah', means: 'I corrected this part' } },
      { say: 'Machines also mix styles inside one text. A polite sentence followed by a plain one looks careless. Choose one style and keep it.' },
      {
        check: {
          ask: 'Which pair of sentences mixes styles?',
          replies: ['きのう ラーメンを たべました。おいしかった。', 'きのう ラーメンを たべました。おいしかったです。', 'きのう ラーメンを たべた。おいしかった。'],
          right: 0,
          why: 'The first is polite and the second is plain. The other pairs each keep one style.',
        },
      },
      {
        say: 'Now spot the errors. Here are four lines from a machine draft. Each has one problem on our checklist.',
        board: {
          title: 'Spot the errors',
          lines: [
            '× きのうは たのしいでした — い-adj + でした',
            '× きのう えいがを みます — wrong tense',
            '× おいしかったでした — double past',
            '× たべました。ねた。 — styles mixed',
          ],
        },
      },
      { speak: { text: 'まちがいが ありました', say: 'machigai ga arimashita · mah-chee-gah-ee gah ah-ree-mah-shtah', means: 'There were mistakes' } },
      { phrase: { text: 'じしょで しらべました', say: 'jisho de shirabemashita · jee-shoh deh shee-rah-beh-mah-shtah', means: 'I looked it up in a dictionary' } },
      { say: 'When you look up a word on jisho.org, check the tag. A verb is marked Ichidan or Godan, and that tells you its group and so its te-form.' },
      {
        check: {
          ask: 'Why should you not paste a client’s private document into a free online translator?',
          replies: ['It makes the Japanese worse', 'The service may store the text, or others may see it', 'Japanese does not allow it'],
          right: 1,
          why: 'Free tools may keep what you paste. A client’s private text should go only into tools the client or employer has approved.',
        },
      },
      {
        say: 'Last, the note to the client. Say what you corrected, and be honest about what you could not tell. Never guess in silence.',
        board: {
          title: 'The note to the client',
          lines: [
            'ここを なおしました。',
            'ここは いみが わかりませんでした。',
            'もういちど おねがいします。',
            'ありがとうございました。',
          ],
        },
      },
      { speak: { text: 'もういちど おねがいします', say: 'mō ichido onegai shimasu · moh ee-chee-doh oh-neh-gah-ee shee-mahss', means: 'Once more, please (could you say it again)' } },
      { phrase: { text: 'いみが わかりませんでした', say: 'imi ga wakarimasen deshita · ee-mee gah wah-kah-ree-mah-sen desh-tah', means: 'I did not understand the meaning' } },
      { say: 'Honesty is the rule here, too. If a line makes no sense to you, say so, and ask the client. A wrong guess sent as fact does more harm than a question.' },
      {
        check: {
          ask: 'A machine gives きのうは さむいでした. What is the best fix?',
          replies: ['きのうは さむいです', 'きのうは さむくでした', 'きのうは さむかったです'],
          right: 2,
          why: 'さむい is an い-adjective, so the past is さむかったです. The first is present, and the second is not Japanese.',
        },
      },
      { say: 'The demonstration table has a printout of a machine draft, and your pen. Find the errors before the client sees it.' },
      {
        lab: {
          title: 'The machine’s draft',
          at: 0,
          intro: 'Come to the demonstration table. A printout lies there: a machine’s Japanese for an English diary. Find the errors.',
          steps: [
            { do: 'Read the draft', see: 'The draft reads: きのうは たのしいでした。きのう えいがを みます。ラーメンは おいしかったでした。' },
            {
              do: 'Check line 1: きのうは たのしいでした',
              ask: 'What is wrong with line 1?',
              replies: ['い-adjective plus でした', 'Wrong particle', 'Nothing'],
              right: 0,
              why: 'たのしい is an い-adjective, so the past is たのしかったです. でした after い is the classic mistake.',
            },
            {
              do: 'Check line 2: きのう えいがを みます',
              ask: 'What is wrong with line 2?',
              replies: ['Too polite', 'Missing を', 'Present tense for something that happened yesterday'],
              right: 2,
              why: 'きのう points to the past, but みます is present. It should be みました.',
            },
            {
              do: 'Fix line 3: おいしかったでした',
              ask: 'Which is the right fix?',
              replies: ['おいしいでした', 'おいしかったです', 'おいしくでした'],
              right: 1,
              why: 'It is a double past. かった already holds the past, so add only です: おいしかったです.',
            },
            {
              do: 'Write the note to the client',
              ask: 'Which says “I corrected this part”?',
              replies: ['ここを なおしましたか。', 'ここは なおしません。', 'ここを なおしました。'],
              right: 2,
              why: 'ここを なおしました is a statement in the past: I corrected this. The first is a question and the second is negative.',
            },
          ],
          record: 'Write the corrected three lines, and a one-line note to the client, in Japanese.',
          after: 'You found three errors by the checklist, and you told the client. That is what a careful checker does.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): There were two mistakes.', accept: ['まちがいが ふたつ ありました', 'まちがいが ふたつありました', 'machigai ga futatsu arimashita'], hint: 'machigai ga futatsu …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I checked the translation yesterday.', accept: ['きのう ほんやくを かくにんしました', 'ほんやくを きのう かくにんしました', 'kinō honyaku o kakunin shimashita', 'kinou honyaku o kakunin shimashita'], hint: 'kinō honyaku o …' } },
      {
        listen: {
          text: 'ここは いみが わかりませんでした',
          ask: 'What does the proofreader say?',
          replies: ['I corrected this line', 'This line is perfect', 'I did not understand the meaning here'],
          right: 2,
          why: 'いみ is “meaning”, and わかりませんでした is “did not understand”. It is the honest note to a client.',
        },
      },
      { speak: { text: 'ありがとうございました', say: 'arigatō gozaimashita · ah-ree-gah-toh goh-zah-ee-mah-shtah', means: 'Thank you very much (for what was done)' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own five-point proofreading checklist for a Japanese past-tense text, in your own words.',
          example: 'Time word and tense. い-adjective endings. No double past. One style. Does it match the English?',
        },
      },
      { say: 'Now you proofread. The box holds a machine draft with three mistakes. Fix them, and the desk will tick each one.' },
      {
        code: {
          title: 'Fix the machine draft',
          kind: 'write',
          prompt: 'Correct this machine draft. It has a tense mistake, an い-adjective mistake and a double past. Keep the polite style.',
          starter: 'きのうは あめでした。\nともだちと えいがを みます。\nえいがは たのしいでした。\nラーメンは おいしかったでした。',
          tests: [
            { name: 'the same four lines (6–60 words)', words: [6, 60] },
            { name: 'the movie in the past: みました', uses: 'みました' },
            { name: 'たのしかったです, not たのしいでした', uses: 'たのしかったです' },
            { name: 'おいしかったです, not a double past', uses: 'おいしかったです' },
            { name: 'no みます, しいでした or かったでした left', lacks: 'みます|しいでした|かったでした' },
          ],
          hints: [
            'きのう points to the past: みます becomes みました. たのしい drops い and takes かったです.',
            'おいしかったでした has two pasts. Keep かった and use です: おいしかったです.',
          ],
          solution: 'きのうは あめでした。\nともだちと えいがを みました。\nえいがは たのしかったです。\nラーメンは おいしかったです。',
          review: 'Look for: みました in place of みます, たのしかったです for the い-adjective, おいしかったです without a double past, and the polite style kept throughout.',
          after: 'Four lines, all correct. A client would be glad of that check.',
        },
      },
      { say: 'Good work. Next is the last unit: your own project, a five-day diary in Japanese. You will use everything.' },
    ],
    recap: [
      'Machines give a good first draft, but they slip on tense, い-adjective endings, double pasts and mixed styles.',
      'Check in order: time word and tense, い-adjective endings, no double past, one style, and does it match the meaning.',
      'Use a dictionary such as jisho.org for words, and never paste a client’s private text into a free online tool.',
      'Tell the client what you corrected and what you did not understand. Never guess in silence.',
    ],
    words: [
      { term: 'ほんやく (honyaku)', means: 'translation', say: 'hon-yah-koo' },
      { term: 'まちがい (machigai)', means: 'mistake', say: 'mah-chee-gah-ee' },
      { term: 'なおします (naoshimasu)', means: 'to correct; to fix', say: 'nah-oh-shee-mahss' },
      { term: 'かくにんします (kakunin shimasu)', means: 'to check; to confirm', say: 'kah-koo-neen shee-mahss' },
      { term: 'じしょ (jisho)', means: 'dictionary', say: 'jee-shoh' },
      { term: 'しらべます (shirabemasu)', means: 'to look up; to investigate', say: 'shee-rah-beh-mahss' },
      { term: 'いみ (imi)', means: 'meaning', say: 'ee-mee' },
      { term: 'わかります (wakarimasu)', means: 'to understand', say: 'wah-kah-ree-mahss' },
      { term: 'もういちど (mō ichido)', means: 'once more; again', say: 'moh ee-chee-doh' },
      { term: 'きかい (kikai)', means: 'machine', say: 'kee-kah-ee' },
    ],
    homework: {
      deed: 'Proofread a machine translation of your own diary',
      how: '1. Write five English sentences about yesterday: your own life, nothing private you would not share. 2. Put them into a machine translator such as Google Translate or DeepL, since the text is your own and yours to share. 3. Go through the Japanese with the five-point checklist and mark every error you find (a good draft may have few; say so if it is clean). 4. Look up any word you are unsure of on jisho.org. 5. Write the corrected version and a one-line note on what you changed, in Japanese. Keep the page.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────── Lesson 13 · Your Project
  {
    id: 'jpn201-13',
    title: 'Your project: plan a five-day Japanese diary',
    minutes: 12,
    goals: [
      'Choose five real days and a plan for each entry',
      'Use the entry template: when, a chain, how it was, why',
      'Build a word bank of the twenty words you will need',
    ],
    steps: [
      {
        say: 'This is the last unit, and it is yours. You will write a five-day diary in Japanese, one you can really keep. Today we plan it.',
        board: {
          title: 'JPN 201 · Your project',
          lines: [
            'A five-day diary in Japanese',
            'Five entries of four to six sentences',
            'One read aloud, two checked by a person',
            'A finished page you can show',
          ],
        },
      },
      { say: 'Interpreters prepare before every job: word lists, who, what, where. A plan made in ten minutes saves an hour of writing.' },
      {
        say: 'Why a diary? Your own life is the best material. It is past tense by nature, and you already know the words for your own day.',
        board: {
          title: 'The entry template',
          lines: [
            '1. きのうは ＿＿でした。 (the day)',
            '2. ＿＿て、＿＿て、＿＿ました。 (a chain)',
            '3. ＿＿は ＿＿かったです。 (how it was)',
            '4. ＿＿ので、＿＿ました。 (a reason)',
            '5. ＿＿たことが あります。 (optional)',
          ],
        },
      },
      { phrase: { text: 'にっきを かきます', say: 'nikki o kakimasu · neek-kee oh kah-kee-mahss', means: 'I write a diary' } },
      { say: 'Every entry must have at least a chain, a past adjective, and a reason or an experience. That is your rule, and it makes the project a real test.' },
      {
        say: 'Now pick your five days. Choose real days from this week. Variety makes the diary more fun to write and more useful to check.',
        board: {
          title: 'Pick five days',
          lines: [
            'One ordinary day, one busy day',
            'One day with a person',
            'One day outdoors or on a trip',
            'One day that went wrong (it needs a reason!)',
          ],
        },
      },
      { phrase: { text: 'まいにち すこし かきます', say: 'mainichi sukoshi kakimasu · mah-ee-nee-chee soo-koh-shee kah-kee-mahss', means: 'I write a little every day' } },
      { say: 'One caution: a diary that you will show someone is not the place for secrets. Write only what you would be happy for a teacher or a stranger to read.' },
      {
        say: 'Next, the word bank. Before you write, list twenty words you will need: verbs, adjectives, places, people. This is the interpreter’s habit.',
        board: {
          title: 'The word bank',
          lines: [
            'Twenty words you will need',
            'Verbs: dictionary form, group, te-form',
            'Adjectives: い or な?',
            'Check each on jisho.org',
          ],
        },
      },
      { speak: { text: 'にっきを かいて、ねました', say: 'nikki o kaite, nemashita · neek-kee oh kah-ee-teh, neh-mah-shtah', means: 'I wrote my diary and went to bed' } },
      {
        check: {
          ask: 'What should be in every entry of the project?',
          replies: ['Only polite questions', 'A te-form chain, a past adjective, and a reason or experience', 'Fifty kanji'],
          right: 1,
          why: 'Each entry must use the unit’s main tools: a chain, a past adjective, and a reason or an experience. That is the rule you set yourself.',
        },
      },
      {
        say: 'Here is a plan for one entry, in English beats first, then Japanese. Plan the beats in your own language, then reach for the Japanese.',
        board: {
          title: 'A plan for entry one',
          lines: [
            'Day: Saturday (どようび)',
            'Chain: got up → went shopping → bought cake',
            'How it was: fun (たのしかった)',
            'Reason: it rained, so I took the bus',
          ],
        },
      },
      { phrase: { text: 'きのうは どようびでした', say: 'kinō wa doyōbi deshita · kee-noh wah doh-yoh-bee desh-tah', means: 'Yesterday was Saturday' } },
      { phrase: { text: 'あめだったので、バスに のりました', say: 'ame datta node, basu ni norimashita · ah-meh daht-tah noh-deh, bah-soo nee noh-ree-mah-shtah', means: 'It rained, so I took the bus' } },
      {
        check: {
          ask: 'Which is the better first step when you plan an entry?',
          replies: ['Write the beats in English first', 'Have a machine translate a whole paragraph', 'Skip the plan and start writing'],
          right: 0,
          why: 'Planning the beats first tells you which words and forms you need. A machine translation hides what you do not yet know.',
        },
      },
      { say: 'Think of the plan as a promise to yourself: five days, five entries, about ten minutes each. That is under an hour of writing in all.' },
      { speak: { text: 'ともだちと こうえんに いきました', say: 'tomodachi to kōen ni ikimashita · toh-moh-dah-chee toh koh-ehn nee ee-kee-mah-shtah', means: 'I went to the park with a friend' } },
      { say: 'Keep each entry short: four to six sentences. A short entry you can check word by word beats a long one full of guesses.' },
      { speak: { text: 'たのしかったです', say: 'tanoshikatta desu · tah-noh-shee-kaht-tah dess', means: 'It was fun' } },
      {
        check: {
          ask: 'What should you keep out of a diary you plan to show someone?',
          replies: ['The weather', 'Adjectives', 'Anything you would not want a stranger to read'],
          right: 2,
          why: 'You will show this diary to a tutor or partner. Write only things you are happy to share, and keep private things private.',
        },
      },
      { say: 'Now plan one entry in Japanese. Write the day, a chain, and a reason. The desk will tick each piece.' },
      {
        code: {
          title: 'Plan entry one',
          kind: 'write',
          prompt: 'Write the skeleton of entry one in Japanese: the day with でした, a te-form chain, and a reason with ので.',
          starter: 'きのうは',
          tests: [
            { name: 'a skeleton (8–80 words)', words: [8, 80] },
            { name: 'the day with でした', uses: 'でした' },
            { name: 'a te-form chain: て、', uses: 'て、' },
            { name: 'a reason with ので', uses: 'ので' },
            { name: 'something done, with ました', uses: 'ました' },
          ],
          hints: [
            'Start with きのうは どようびでした。 Then chain: おきて、かいものに いって、…',
            'Finish the chain with ました, then add a reason: あめだったので、バスに のりました。',
          ],
          solution: 'きのうは どようびでした。\nあさ おきて、かいものに いって、ケーキを かいました。\nあめだったので、バスに のりました。',
          review: 'Look for: a day sentence with でした, a te-form chain whose last verb carries ました, a reason before ので, and one style.',
          after: 'That is the skeleton of an entry. Five of these, with more flesh, are your project.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I write a little every day.', accept: ['まいにち すこし かきます', 'まいにち すこし かきます', 'mainichi sukoshi kakimasu'], hint: 'mainichi sukoshi …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Yesterday was Saturday.', accept: ['きのうは どようびでした', 'きのう どようびでした', 'kinō wa doyōbi deshita', 'kinou wa doyoubi deshita'], hint: 'kinō wa …' } },
      {
        listen: {
          text: 'まいにち にっきを かきます',
          ask: 'How often does the speaker write a diary?',
          replies: ['Once a week', 'Never', 'Every day'],
          right: 2,
          why: 'まいにち is “every day”, and かきます is “write”. にっき is the diary.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your five days, one line each, in English: what happened and which tool (chain, adjective, reason) it will show.',
          example: 'Mon: busy, chain of three, reason: late bus. Wed: friend, adjective: the film was fun.',
        },
      },
      { say: 'That is your plan. Next time you draft all five entries, fast and without fear.' },
    ],
    recap: [
      'The project is a five-day diary: five entries of four to six sentences, each with a chain, a past adjective and a reason or experience.',
      'Plan in English beats first, choose five different real days, and keep private things out.',
      'Build a word bank of twenty words, and check each one on jisho.org.',
    ],
    words: [
      { term: 'にっき (nikki)', means: 'diary', say: 'neek-kee' },
      { term: 'まいにち (mainichi)', means: 'every day', say: 'mah-ee-nee-chee' },
      { term: 'けいかく (keikaku)', means: 'plan', say: 'keh-ee-kah-koo' },
      { term: 'じゅんび (junbi)', means: 'preparation', say: 'joon-bee' },
      { term: 'かきます (kakimasu)', means: 'to write', say: 'kah-kee-mahss' },
      { term: 'たんご (tango)', means: 'vocabulary word', say: 'tahn-goh' },
      { term: 'ことば (kotoba)', means: 'word; language', say: 'koh-toh-bah' },
      { term: 'さいしょ (saisho)', means: 'the first; the beginning', say: 'sah-ee-shoh' },
      { term: 'おわり (owari)', means: 'the end', say: 'oh-wah-ree' },
    ],
    homework: {
      deed: 'Make your plan page for the five-day diary',
      how: '1. Choose five real days from this week, and write one English line for each: what happened and which tool it will show (chain, adjective, reason, experience). 2. Write a word bank of twenty Japanese words you will need, with the group (ru or u) for each verb. 3. Check each word on jisho.org. 4. Write the opening sentence of entry one in Japanese. 5. Save the plan as a file, a photo or a page, and keep it.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────── Lesson 14 · Your Project
  {
    id: 'jpn201-14',
    title: 'Your project: write the first drafts',
    minutes: 13,
    goals: [
      'Draft an entry with sentences you can really say',
      'Avoid the draft traps that learners fall into',
      'Check a verb’s group in a dictionary before you use its te-form',
    ],
    steps: [
      {
        say: 'Drafting is where learners freeze. The cure is to lower the bar. Draft fast, fix later, and use only what you can already say.',
        board: {
          title: 'JPN 201 · Drafting',
          lines: [
            'Draft fast, fix later',
            'Use sentences you can already say',
            'Mark gaps with ＿＿ and move on',
            'One style all through: です/ます',
          ],
        },
      },
      { say: 'A diary can be plain or polite. For this project use polite, because you will show it to a tutor, and polite is easier to check.' },
      {
        say: 'Here is one finished entry. It uses only things you have already done in this class. Read it twice.',
        board: {
          title: 'A model entry',
          lines: [
            'きのうは にちようびでした。',
            'あさ おきて、ともだちと こうえんに いきました。',
            'こうえんは しずかでした。',
            'たのしかったので、よく ねました。',
          ],
        },
      },
      { phrase: { text: 'こうえんに いって、ケーキを たべました', say: 'kōen ni itte, keiki o tabemashita · koh-ehn nee eet-teh, keh-ee-kee oh tah-beh-mah-shtah', means: 'I went to the park and ate cake' } },
      { say: 'Notice what is missing: no big words and no clever grammar. The goal of a draft is to say true things in correct Japanese, nothing more.' },
      { say: 'Look at the entry again. There is a day, a chain, a feeling and a reason. No fancy words. Four short sentences are a perfectly good entry.' },
      {
        say: 'When you want to say something complicated, say something simple instead. Do not translate your English thought word for word.',
        board: {
          title: 'Say it simply',
          lines: [
            '“I was exhausted” → つかれました',
            '“It was kind of nice” → よかったです',
            '“We hung out” → ともだちに あいました',
            'Short and right beats long and wrong',
          ],
        },
      },
      { speak: { text: 'かんたんな ぶんを かきました', say: 'kantan na bun o kakimashita · kahn-tahn nah boon oh kah-kee-mah-shtah', means: 'I wrote simple sentences' } },
      {
        check: {
          ask: 'Which is a complete, correct Japanese sentence?',
          replies: ['ともだちと えいがを みました', 'ともだちと みました えいがを', 'みました ともだちと えいがを'],
          right: 0,
          why: 'Japanese puts the verb last. The others put it in the middle or first, as English does.',
        },
      },
      {
        say: 'Now the traps. Every learner falls into the same ones when drafting. Read the board and see which you tend to fall into.',
        board: {
          title: 'Draft traps',
          lines: [
            '× たのしいでした → ○ たのしかったです',
            '× ました in the middle of a chain',
            '× Verb in the middle (English order)',
            '× Mixing です/ます with plain forms',
          ],
        },
      },
      { phrase: { text: 'ケーキは おいしかったです', say: 'keiki wa oishikatta desu · keh-ee-kee wah oy-shee-kaht-tah dess', means: 'The cake was delicious' } },
      {
        say: 'When you need a new verb, do not guess its te-form. Take twenty seconds and look it up. That is the habit that keeps your diary right.',
        board: {
          title: 'A twenty-second dictionary check',
          lines: [
            '1. Look the verb up on jisho.org',
            '2. Read its tag: Ichidan or Godan',
            '3. Ichidan = ru-verb. Godan = u-verb',
            '4. Apply the rule, not a guess',
          ],
        },
      },
      {
        check: {
          ask: 'You want to say “I played” with あそぶ. What do you do first?',
          replies: ['Write あそびて and hope', 'Ask a machine to write the entry', 'Check it is a u-verb ending in ぶ, so the te-form is あそんで'],
          right: 2,
          why: 'あそぶ is a u-verb, and the family む ぶ ぬ becomes んで: あそんで. Apply the rule instead of guessing.',
        },
      },
      { say: 'Do not let a machine write your entries. It hides what you do not know, so you cannot check it. Use it only later, as a second opinion.' },
      { speak: { text: 'ともだちと ケーキを たべました', say: 'tomodachi to keiki o tabemashita · toh-moh-dah-chee toh keh-ee-kee oh tah-beh-mah-shtah', means: 'I ate cake with a friend' } },
      { phrase: { text: 'たのしかったので、よく ねました', say: 'tanoshikatta node, yoku nemashita · tah-noh-shee-kaht-tah noh-deh, yoh-koo neh-mah-shtah', means: 'It was fun, so I slept well' } },
      {
        check: {
          ask: 'Which keeps one style all the way through?',
          replies: ['きのう ラーメンを たべた。おいしかったです。', 'きのう ラーメンを たべました。おいしかったです。', 'きのう ラーメンを たべました。おいしかった。'],
          right: 1,
          why: 'Both sentences are polite. The other pairs mix plain and polite forms, which looks careless in one text.',
        },
      },
      { phrase: { text: 'あさ おきて、ともだちに あいました', say: 'asa okite, tomodachi ni aimashita · ah-sah oh-kee-teh, toh-moh-dah-chee nee ah-ee-mah-shtah', means: 'I got up and met a friend in the morning' } },
      { speak: { text: 'こうえんは しずかでした', say: 'kōen wa shizuka deshita · koh-ehn wah shee-zoo-kah desh-tah', means: 'The park was quiet' } },
      { say: 'Time yourself. An entry of four sentences takes about eight minutes. If a sentence takes longer, simplify it. Draft in sittings, not marathons.' },
      { say: 'Now draft one real entry, the way you will draft all five. The desk will tick the pieces as you go.' },
      {
        code: {
          title: 'Draft an entry',
          kind: 'write',
          prompt: 'Write a full diary entry of four to six sentences: the day, a te-form chain, a past adjective, and a reason with から or ので. Keep one polite style.',
          starter: 'きょうは',
          tests: [
            { name: 'an entry of 12 to 120 words', words: [12, 120] },
            { name: 'something done, with ました', uses: 'ました' },
            { name: 'a past adjective: かったです or くなかったです', uses: 'かったです|くなかったです' },
            { name: 'a te-form chain: て、', uses: 'て、' },
            { name: 'a reason: から or ので', uses: 'から|ので' },
            { name: 'no たのしいでした, いいでした or かったでした', lacks: 'しいでした|いいでした|かったでした' },
          ],
          hints: [
            'Begin with the day: きのうは にちようびでした。 Then a chain with two te-forms and ました.',
            'Add a feeling with かったです, and finish with a reason: たのしかったので、よく ねました。',
          ],
          solution: 'きのうは にちようびでした。\nあさ ゆっくり おきて、ともだちと こうえんに いきました。\nこうえんは しずかでした。\nそれから、ケーキを たべました。\nケーキは おいしかったです。\nたのしかったので、よく ねました。',
          review: 'Look for: a day sentence, a te-form chain with the tense only at the end, a correctly written past adjective, a reason with ので or から, polite style all through.',
          after: 'That is a full entry. Do four more like it, and your draft is done.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I ate cake with a friend. It was delicious.', accept: ['ともだちと ケーキを たべました。おいしかったです', 'ともだちと ケーキを たべました おいしかったです', 'tomodachi to keiki o tabemashita. oishikatta desu', 'tomodachi to keiki o tabemashita oishikatta desu'], hint: 'tomodachi to keiki o …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I wrote my diary and went to bed.', accept: ['にっきを かいて、ねました', 'にっきを かいて ねました', 'nikki o kaite, nemashita', 'nikki o kaite nemashita'], hint: 'nikki o kaite …' } },
      {
        listen: {
          text: 'あめだったので、うちで にっきを かきました',
          ask: 'Why did the speaker write at home?',
          replies: ['The speaker was busy', 'It rained', 'The speaker was tired'],
          right: 1,
          why: 'あめだったので is “because it rained”, and うちで is “at home”. かきました is the past: wrote.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three habits that will keep your drafting going: how long, how simple, and what to do about a verb you are unsure of.',
          example: 'Eight minutes an entry. Simple words. Look up the verb group before I write the te-form.',
        },
      },
      { say: 'Good. Draft your five entries now, as homework. Next time we check and improve them.' },
    ],
    recap: [
      'Draft fast and simply, using only what you can say. Mark gaps with ＿＿ and move on.',
      'Verb last, one style all the way, and each verb checked in a dictionary: Ichidan is a ru-verb, Godan a u-verb.',
      'Do not let a machine write your entries. It hides what you do not know.',
    ],
    words: [
      { term: 'かんたん (kantan)', means: 'easy; simple (な-adjective)', say: 'kahn-tahn' },
      { term: 'ぶん (bun)', means: 'sentence', say: 'boon' },
      { term: 'よく (yoku)', means: 'well; often', say: 'yoh-koo' },
      { term: 'あさ (asa)', means: 'morning', say: 'ah-sah' },
      { term: 'ひる (hiru)', means: 'daytime; noon', say: 'hee-roo' },
      { term: 'よる (yoru)', means: 'night; evening', say: 'yoh-roo' },
      { term: 'さいしょに (saisho ni)', means: 'first; at first', say: 'sah-ee-shoh nee' },
      { term: 'つぎに (tsugi ni)', means: 'next; then', say: 'tsoo-gee nee' },
    ],
    homework: {
      deed: 'Draft all five diary entries in Japanese',
      how: '1. Using your plan page and word bank, write five entries of four to six polite sentences each. Aim for about eight minutes an entry. 2. Include in each a te-form chain, a past adjective, and a reason or experience. 3. When you need a verb, look it up on jisho.org and note whether it is Ichidan or Godan before you make its te-form. 4. Mark anything you are unsure of with ＿＿ or a question mark. 5. Save the five drafts together.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────── Lesson 15 · Your Project
  {
    id: 'jpn201-15',
    title: 'Your project: check and improve it',
    minutes: 13,
    goals: [
      'Check a draft sentence by sentence with a checklist',
      'Ask a real person politely to correct two entries',
      'Keep a fix log and correct the same mistake everywhere',
    ],
    steps: [
      {
        say: 'You have five drafts. Now you do what professional writers and translators do: you check them in passes before anyone else sees them.',
        board: {
          title: 'JPN 201 · Check and improve',
          lines: [
            'Step away, then reread',
            'The checklist, sentence by sentence',
            'Read aloud: the ear finds errors',
            'A real person reads two entries',
          ],
        },
      },
      { say: 'Work in three passes. Pass one checks the forms. Pass two checks the meaning against your plan. Pass three reads it aloud.' },
      {
        say: 'Pass one is the checklist. Run it on every sentence of every entry. It takes about a minute a sentence at first, and less as you learn.',
        board: {
          title: 'The sentence checklist',
          lines: [
            '1. Last word: right ending for its type?',
            '2. Time word and tense agree?',
            '3. Particles: を で に と',
            '4. Chain: tense only at the end?',
            '5. One style, ですます all through',
          ],
        },
      },
      { say: 'Most of your mistakes will fall into two or three categories. Finding which ones is the most valuable thing you can do. The fix log does this.' },
      {
        check: {
          ask: 'A draft says きのう えいがを みます. Which problem is this?',
          replies: ['A wrong particle', 'Present tense for something that happened yesterday', 'A missing じゃ'],
          right: 1,
          why: 'きのう points to the past, but みます is present. It should be みました.',
        },
      },
      {
        say: 'Keep a fix log: a small table of mistake, correction and rule. After one round of checking, you will see your top two repeat mistakes.',
        board: {
          title: 'The fix log',
          lines: [
            'Mistake · Correction · Rule',
            '× たのしいでした · ○ たのしかったです · い-adj',
            '× えいがを みます · ○ みました · past tense',
            'Look for your top two repeat mistakes',
          ],
        },
      },
      { phrase: { text: 'こえに だして よみました', say: 'koe ni dashite yomimashita · koh-eh nee dah-shee-teh yoh-mee-mah-shtah', means: 'I read it aloud' } },
      { say: 'Pass three is reading aloud. If you stumble, something is wrong, a word, a form or a missing particle. The mouth knows what the eye misses.' },
      { speak: { text: 'もういちど よみました', say: 'mō ichido yomimashita · moh ee-chee-doh yoh-mee-mah-shtah', means: 'I read it once more' } },
      { say: 'You can paste your own entry into a translator and read the English back. If it is not what you meant, something is off. A second opinion only.' },
      {
        say: 'Now a real person. A tutor, a teacher, a classmate or a language partner can see what you cannot. Here is how to ask politely.',
        board: {
          title: 'Asking for a correction',
          lines: [
            'せんせい、まちがいを なおして ください。',
            'すみません、ここを みて ください。',
            'ありがとうございました。',
            'Send two entries, not five',
          ],
        },
      },
      { phrase: { text: 'まちがいを なおして ください', say: 'machigai o naoshite kudasai · mah-chee-gah-ee oh nah-oh-shee-teh koo-dah-sah-ee', means: 'Please correct my mistakes' } },
      { phrase: { text: 'すみません、ここを みて ください', say: 'sumimasen, koko o mite kudasai · soo-mee-mah-sen, koh-koh oh mee-teh koo-dah-sah-ee', means: 'Excuse me, please look at this part' } },
      {
        check: {
          ask: 'Which is a polite, clear request for a correction?',
          replies: ['まちがいを なおして', 'まちがいを なおして ください', 'まちがいを なおしました'],
          right: 1,
          why: 'The te-form plus ください is the polite request. The first is too blunt, and the third says you did it.',
        },
      },
      { say: 'Stay safe when you look for a partner. Share only practice entries, never your address, school or phone number, and use sites and groups you trust.' },
      { say: 'When feedback comes, understand it, do not just copy it. Fix the same mistake everywhere it appears and add the new word to your bank.' },
      {
        check: {
          ask: 'A partner corrects たのしいでした to たのしかったです. What is the best next step?',
          replies: ['Ignore it; it is only one sentence', 'Ask for ten more corrections', 'Fix it everywhere and add it to the fix log'],
          right: 2,
          why: 'One correction usually reveals a pattern. Fix the same mistake in every entry and log it so you stop making it.',
        },
      },
      { speak: { text: 'ありがとうございました', say: 'arigatō gozaimashita · ah-ree-gah-toh goh-zah-ee-mah-shtah', means: 'Thank you very much' } },
      {
        say: 'Now the practice. Here is a draft with four mistakes, the kind you will find in your own. Fix them using the checklist.',
        board: {
          title: 'After the feedback',
          lines: [
            'Do not just copy: understand',
            'Fix the same mistake everywhere',
            'Add new words to your bank',
            'Say thanks, and show the result',
          ],
        },
      },
      {
        code: {
          title: 'Fix the entry',
          kind: 'write',
          prompt: 'This entry has four mistakes: a tense, a な-adjective, a double past, and a style that does not match. Correct them all.',
          starter: 'きのう ともだちと こうえんに いきます。\nこうえんは しずかかったです。\nそれから、ケーキを たべました。おいしかったでした。\nつかれたので、はやく ねる。',
          tests: [
            { name: 'the same four sentences (10–80 words)', words: [10, 80] },
            { name: 'a past verb: いきました', uses: 'いきました' },
            { name: 'しずかでした for the な-adjective', uses: 'しずかでした' },
            { name: 'おいしかったです without a double past', uses: 'おいしかったです' },
            { name: 'ねました, in the same polite style', uses: 'ねました' },
            { name: 'no いきます, しずかかった, かったでした or ねる left', lacks: 'いきます|しずかかった|かったでした|ねる' },
          ],
          hints: [
            'きのう means the past: いきます becomes いきました. しずか is a な-adjective, so it takes でした.',
            'おいしかったでした has two pasts: keep かった, add です. And the last verb should be polite: ねました.',
          ],
          solution: 'きのう ともだちと こうえんに いきました。\nこうえんは しずかでした。\nそれから、ケーキを たべました。おいしかったです。\nつかれたので、はやく ねました。',
          review: 'Look for: いきました for yesterday, しずかでした for the な-adjective, おいしかったです without a double past, and ねました so that the whole entry is polite.',
          after: 'Four mistakes, four fixes, each by the checklist. That is how you will improve all five entries.',
        },
      },
      { phrase: { text: 'まちがいを みつけました', say: 'machigai o mitsukemashita · mah-chee-gah-ee oh mee-tsoo-keh-mah-shtah', means: 'I found a mistake' } },
      { speak: { text: 'まちがいを なおしました', say: 'machigai o naoshimashita · mah-chee-gah-ee oh nah-oh-shee-mah-shtah', means: 'I corrected the mistake' } },
      { say: 'Mrs. Shirakawa will be your tutor now. Hand her an entry, ask her to look at it, and fix what she finds.' },
      {
        lab: {
          title: 'A correction at the tea table',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa will read your entry, as a tutor would. Ask politely, then fix what she finds.',
          steps: [
            { do: 'Hand her your entry', see: 'She reads “きのう ともだちと えいがを みます。おもしろかったです。” and taps the first sentence.' },
            {
              do: 'Ask her to correct it',
              ask: 'How do you politely ask her to correct your mistakes?',
              replies: ['まちがいを なおして', 'まちがいを なおして ください。', 'まちがいを なおしません'],
              right: 1,
              why: 'The te-form plus ください is the polite request. The first is too blunt, and the third says you will not.',
            },
            {
              do: 'She points at みます',
              ask: 'What is the problem with the first sentence?',
              replies: ['Missing さん', 'Wrong particle', 'Present tense for a past event'],
              right: 2,
              why: 'きのう points to the past, but みます is present. It should be みました.',
            },
            {
              do: 'Fix the sentence',
              ask: 'What is the corrected first sentence?',
              replies: ['きのう ともだちと えいがを みました', 'きのう ともだちと えいがを みる', 'きのう ともだちと えいがを みません'],
              right: 0,
              why: 'みました is the polite past of みる, and it agrees with きのう. みる is plain present, and みません is negative.',
            },
            {
              do: 'Thank her',
              ask: 'What do you say?',
              replies: ['いただきます', 'おやすみなさい', 'ありがとうございました'],
              right: 2,
              why: 'ありがとうございました thanks someone for what they have done. いただきます is for meals, and おやすみなさい is for bedtime.',
            },
          ],
          record: 'Write the corrected sentence, and a thank-you to your tutor, in Japanese.',
          after: 'You asked politely, understood the mistake and fixed it. That is how corrections work with a real tutor, too.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please check my diary.', accept: ['にっきを みて ください', 'にっきを みてください', 'nikki o mite kudasai'], hint: 'nikki o mite …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I read it aloud and corrected it.', accept: ['こえに だして よんで、なおしました', 'こえに だして よんで なおしました', 'koe ni dashite yonde, naoshimashita', 'koe ni dashite yonde naoshimashita'], hint: 'koe ni dashite yonde …' } },
      {
        listen: {
          text: 'こえに だして よみました',
          ask: 'How did the speaker read it?',
          replies: ['Aloud', 'Silently', 'Twice'],
          right: 0,
          why: 'こえに だして is “out loud” (putting it into a voice). よみました is the past: read.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the three passes you make over an entry, and what does each one catch?',
          look: ['forms', 'meaning', 'aloud'],
          model: 'Pass one checks the forms with the checklist, such as tense and endings. Pass two checks the meaning against my plan. Pass three reads it aloud, which catches what my eyes missed.',
        },
      },
      { say: 'Good. Run all three passes on your five entries, send two to a real person, and keep a fix log. Next time you finish and show your work.' },
    ],
    recap: [
      'Check in three passes: forms with the checklist, meaning against the plan, and then read it aloud.',
      'Keep a fix log of mistake, correction and rule, and look for your two most common mistakes.',
      'Ask a real person politely with まちがいを なおして ください, send two entries, and share only practice text.',
      'After feedback, fix the same mistake everywhere and add the new words to your bank.',
    ],
    words: [
      { term: 'こえ (koe)', means: 'voice', say: 'koh-eh' },
      { term: 'せんせい (sensei)', means: 'teacher', say: 'sen-seh-ee' },
      { term: 'れんしゅう (renshū)', means: 'practice', say: 'ren-shoo' },
      { term: 'ふくしゅう (fukushū)', means: 'review', say: 'foo-koo-shoo' },
      { term: 'みつけます (mitsukemasu)', means: 'to find', say: 'mee-tsoo-keh-mahss' },
      { term: 'よみます (yomimasu)', means: 'to read', say: 'yoh-mee-mahss' },
      { term: 'おしえます (oshiemasu)', means: 'to teach; to tell', say: 'oh-shee-eh-mahss' },
      { term: 'しつもん (shitsumon)', means: 'question', say: 'shee-tsoo-mohn' },
    ],
    homework: {
      deed: 'Check all five entries, keep a fix log, and get two corrected',
      how: '1. Run the sentence checklist on all five entries and fix what you find. 2. Start a fix log of at least five mistakes: the mistake, the correction and the rule. 3. Read each entry aloud once, and fix anything you stumble on. 4. Ask a real person who reads Japanese (a tutor, teacher, classmate or partner) to correct two entries, using まちがいを なおして ください. Send practice entries only, with no personal details. 5. Fix the same mistakes in your other entries, and keep the corrected pages and the log.',
    },
  },

  // ───────────────────────────── Lesson 16 · Your Project
  {
    id: 'jpn201-16',
    title: 'Your project: finish it, show it, and name it',
    minutes: 12,
    goals: [
      'Assemble the diary into one finished page with a recording',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Finishing is a skill, and most people never practice it. Today you finish, you show your work, and you learn to say honestly what you did.',
        board: {
          title: 'JPN 201 · Finish and show',
          lines: [
            'Assemble the five entries',
            'Record one entry aloud',
            'Show it to one real person',
            'Name it honestly',
          ],
        },
      },
      {
        say: 'First, assemble. A finished project is one page or one file, not five scraps. Here is what goes into it.',
        board: {
          title: 'The finished page',
          lines: [
            'A title and the dates of the five days',
            'Five entries, corrected',
            'A 60-second recording of one entry',
            'Your top three fix-log rules',
          ],
        },
      },
      { phrase: { text: 'にほんごで にっきを かきました', say: 'nihongo de nikki o kakimashita · nee-hohn-goh deh neek-kee oh kah-kee-mah-shtah', means: 'I wrote a diary in Japanese' } },
      { say: 'Put entry one beside entry five. The difference is the proof of your progress, and nothing shows it better.' },
      { say: 'Record one entry. Use your phone’s voice memo, and read slowly, about sixty seconds. Listen once to hear your own voice. It is the best teacher.' },
      { phrase: { text: 'こえを ろくおんしました', say: 'koe o rokuon shimashita · koh-eh oh roh-koo-ohn shee-mah-shtah', means: 'I recorded my voice' } },
      {
        check: {
          ask: 'Which is the best way to show your progress?',
          replies: ['Hide the corrections', 'Show only entry five', 'Show entry one beside entry five'],
          right: 2,
          why: 'Side by side, the two entries make your progress visible to anyone. Showing the corrections shows you can learn.',
        },
      },
      {
        say: 'Now name it. On a résumé, be honest and short. Say what you can do and what you made, not a test level you have not passed.',
        board: {
          title: 'On a résumé',
          lines: [
            'Japanese (beginner): tells past events,',
            'in speech and in writing.',
            'Wrote and corrected a five-day diary',
            'JLPT levels come from the exam only',
          ],
        },
      },
      { say: 'Be careful with levels. A level like N5 or N4 belongs to the official JLPT exam. If you have not taken it, say beginner and describe what you can do.' },
      {
        check: {
          ask: 'What is the most honest line for your résumé?',
          replies: ['Japanese: fluent', 'Japanese (beginner): can tell past events; wrote a five-day diary', 'Japanese: JLPT N3'],
          right: 1,
          why: 'It says your real level and what you made. Fluent and N3 claim more than a first-year class has taught.',
        },
      },
      {
        say: 'In an interview you might be asked about it, or even asked to say something in Japanese. Here is what a beginner can say, and mean.',
        board: {
          title: 'In an interview, in Japanese',
          lines: [
            'にほんごで にっきを かきました。',
            'まいにち すこし かきました。',
            'たのしかったです。',
            'どうぞ よろしく おねがいします。',
          ],
        },
      },
      { speak: { text: 'にほんごで にっきを かきました', say: 'nihongo de nikki o kakimashita · nee-hohn-goh deh neek-kee oh kah-kee-mah-shtah', means: 'I wrote a diary in Japanese' } },
      { phrase: { text: 'まいにち すこし かきました', say: 'mainichi sukoshi kakimashita · mah-ee-nee-chee soo-koh-shee kah-kee-mah-shtah', means: 'I wrote a little every day' } },
      { say: 'Share safely: show a teacher, a tutor or a trusted friend. If you post it online, leave out personal details.' },
      {
        say: 'And what next? You have the past, the te-form and the plain forms. The next classes build wishes, opinions, reading and polite speech.',
        board: {
          title: 'What to learn next',
          lines: [
            'JPN 202: wishes, opinions, plans',
            'JPN 301: reading real Japanese',
            'JPN 302: politeness and keigo',
            'A weekly diary, five sentences',
          ],
        },
      },
      { say: 'The official JLPT exam is a good goal: it is taken in person, from N5 for beginners to N1. Roughly, your grammar now covers N5 and the start of N4.' },
      { speak: { text: 'ありがとうございました', say: 'arigatō gozaimashita · ah-ree-gah-toh goh-zah-ee-mah-shtah', means: 'Thank you very much' } },
      { speak: { text: 'あした また かきます', say: 'ashita mata kakimasu · ah-shee-tah mah-tah kah-kee-mahss', means: 'I will write again tomorrow' } },
      { phrase: { text: 'また かきます', say: 'mata kakimasu · mah-tah kah-kee-mahss', means: 'I will write again' } },
      { say: 'A last good habit: keep writing, even five sentences a week. A short diary kept for a year will teach you more than any class.' },
      {
        check: {
          ask: 'Which proves that you have reached a given JLPT level?',
          replies: ['Passing the exam', 'Finishing a diary', 'Completing a class'],
          right: 0,
          why: 'JLPT levels are awarded only by passing the official exam. A diary and a class show what you can do, but they are not a certificate.',
        },
      },
      { say: 'Finally, thank the person who helped. A short, polite thank-you is part of finishing well, and it is the grammar you know. Write one now.' },
      {
        code: {
          title: 'A thank-you note',
          kind: 'write',
          prompt: 'Write a short polite thank-you note in Japanese to Yamada, who corrected your diary: thanks, one thing you fixed, how the diary was, and that you will write again.',
          starter: 'ありがとう。',
          tests: [
            { name: 'a short note (6–80 words)', words: [6, 80] },
            { name: 'thanks: ありがとうございました', uses: 'ありがとうございました' },
            { name: 'what you fixed: なおしました', uses: 'なおしました' },
            { name: 'how it was: かったです', uses: 'かったです' },
            { name: 'what next: かきます', uses: 'かきます' },
            { name: 'polite: no casual ありがとう alone', lacks: 'ありがとう[。\\s]' },
          ],
          hints: [
            'Begin with やまださん、ありがとうございました。 Then say what you fixed with ました.',
            'Add how the diary was with かったです, and end with また かきます。',
          ],
          solution: 'やまださん、ありがとうございました。\nまちがいを なおしました。\nにっきは たのしかったです。\nまた かきます。',
          review: 'Look for: a polite thank-you with ございました, a past verb for what was fixed, a past adjective written correctly, and a future plan, all in polite style.',
          after: 'A short polite note like that is a good way to finish. Send it to your real helper.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I wrote a diary in Japanese.', accept: ['にほんごで にっきを かきました', 'にほんごで にっきを かきました', 'nihongo de nikki o kakimashita'], hint: 'nihongo de nikki …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I recorded my voice, and it was fun.', accept: ['こえを ろくおんして、たのしかったです', 'こえを ろくおんして たのしかったです', 'koe o rokuon shite, tanoshikatta desu', 'koe o rokuon shite tanoshikatta desu'], hint: 'koe o rokuon shite …' } },
      {
        listen: {
          text: 'あした また にっきを かきます',
          ask: 'What will the speaker do tomorrow?',
          replies: ['Take a test', 'Write a diary again', 'Read a book'],
          right: 1,
          why: 'あした is “tomorrow”, また is “again”, and かきます is “write”. にっき is the diary.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line for this project, in English, honestly: your level, what you made, and what you can do.',
          example: 'Japanese (beginner): can tell past events in speech and writing. Wrote and corrected a five-day diary.',
        },
      },
      { say: 'Congratulations. You have a finished project and you can say honestly what it shows. Take the final test, and then on to JPN 202.' },
    ],
    recap: [
      'Finish with one page: a title, five corrected entries, a 60-second recording and your fix-log rules. Entry one beside entry five shows progress.',
      'Describe it honestly on a résumé: your real level and what you made. JLPT levels come only from passing the exam.',
      'In an interview, a beginner can say にほんごで にっきを かきました and mean it.',
      'Next: JPN 202 for wishes and opinions, JPN 301 for reading, and a short diary every week.',
    ],
    words: [
      { term: 'にほんご (nihongo)', means: 'the Japanese language', say: 'nee-hohn-goh' },
      { term: 'ろくおん (rokuon)', means: 'recording', say: 'roh-koo-ohn' },
      { term: 'また (mata)', means: 'again', say: 'mah-tah' },
      { term: 'もっと (motto)', means: 'more', say: 'moht-toh' },
      { term: 'じょうず (jōzu)', means: 'skilled; good at (な-adjective)', say: 'joh-zoo' },
      { term: 'つぎ (tsugi)', means: 'next', say: 'tsoo-gee' },
      { term: 'おわり (owari)', means: 'the end; finish', say: 'oh-wah-ree' },
      { term: 'ポートフォリオ (pōtoforio)', means: 'portfolio', say: 'poh-toh-foh-ree-oh' },
    ],
    homework: {
      deed: 'Finish the diary page, record it, and show it to one person',
      how: '1. Put your five corrected entries into one page or file with a title and the dates. 2. Add your top three fix-log rules at the foot. 3. Record yourself reading one entry in about sixty seconds. 4. Write a one-line résumé description of the project, honestly, in English. 5. Show the page and the recording to one real person (a tutor, teacher, classmate or friend) and send them the thank-you note from today. Keep everything in one folder. To learn about the official exam, look at the JLPT site.',
      link: 'https://www.jlpt.jp/e/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence says “I drank coffee this morning”?',
    replies: ['けさ コーヒーを のみます', 'けさ コーヒーを のみませんでした', 'けさ コーヒーを のみました', 'けさ コーヒーを のみでした'],
    right: 2,
    why: 'Past ます → ました: のみました. のみでした mixes up the past of です with a verb.',
  },
  {
    ask: 'What does ひるごはんは たべませんでした mean?',
    replies: ['I will not eat lunch', 'I did not eat lunch', 'I ate lunch', 'I never eat lunch'],
    right: 1,
    why: 'The negative past is ませんでした: did not. Lunch was skipped.',
  },
  {
    ask: 'Which says “Yesterday was not Monday”? (げつようび is Monday.)',
    replies: ['きのうは げつようびじゃ ありませんでした', 'きのうは げつようびじゃ ありません', 'きのうは げつようびでした', 'きのうは げつようびくなかったです'],
    right: 0,
    why: 'A noun uses じゃ ありませんでした for “was not”. くなかった belongs only to い-adjectives.',
  },
  {
    ask: 'What is the polite past of たのしい, “fun”?',
    replies: ['たのしいでした', 'たのしくでした', 'たのしでした', 'たのしかったです'],
    right: 3,
    why: 'Drop い, add かった, then です: たのしかったです. Adding でした to い is a classic mistake.',
  },
  {
    ask: 'The test was not hard. Which is right?',
    replies: ['テストは むずかしかったです', 'テストは むずかしくなかったです', 'テストは むずかしくないでした', 'テストは むずかしいじゃ ありませんでした'],
    right: 1,
    why: 'The negative past of an い-adjective is くなかった: むずかしくなかったです.',
  },
  {
    ask: 'Which says “The movie was good”?',
    replies: ['えいがは いいでした', 'えいがは いかったです', 'えいがは よかったです', 'えいがは よくでした'],
    right: 2,
    why: 'いい is irregular: its stem is よ, so the past is よかったです.',
  },
  {
    ask: 'Which sentence tells it as a finished story: “I got up, ate breakfast and went to school”?',
    replies: ['おきて、あさごはんを たべて、がっこうに いきました', 'おきました、あさごはんを たべて、がっこうに いく', 'おきて、あさごはんを たべて、がっこうに いって', 'おきりて、あさごはんを たべりて、がっこうに いきました'],
    right: 0,
    why: 'Every verb before the last takes the te-form, and only the last verb takes the tense: おきて、たべて、いきました.',
  },
  {
    ask: 'Which means “I went to bed early because I was tired”?',
    replies: ['はやく ねましたから、つかれました', 'つかれましたが、はやく ねました', 'はやく ねてから、つかれたので', 'つかれたので、はやく ねました'],
    right: 3,
    why: 'The reason comes first, then ので (or から), then the result. が would mean “but”.',
  },
  {
    ask: 'What is the plain negative past of たべる, “to eat”?',
    replies: ['たべなかった', 'たべなかったです', 'たべませんでした', 'たべない'],
    right: 0,
    why: 'ない becomes なかった: たべなかった. たべませんでした is the same in polite form.',
  },
  {
    ask: 'Which says “Have you ever been to Japan?”',
    replies: ['にほんに いきましたか', 'にほんに いったことが ありますか', 'にほんに いきますか', 'にほんに いかなかったですか'],
    right: 1,
    why: 'Vた + ことが ありますか asks about experience: いったことが ありますか.',
  },
  {
    ask: 'A draft says きのうは しずかかったです. What is the right fix?',
    replies: ['きのうは しずかでした', 'きのうは しずかいでした', 'きのうは しずかかったでした', 'きのうは しずかくなかったです'],
    right: 0,
    why: 'しずか is a な-adjective, so it takes でした like a noun. The かった ending belongs only to い-adjectives.',
  },
  {
    ask: 'What is the te-form of はなす, “to speak”?',
    replies: ['はなって', 'はなして', 'はなんで', 'はないて'],
    right: 1,
    why: 'す becomes して: はなして. The family う つ る gives って, む ぶ ぬ gives んで, and く gives いて.',
  },
  {
    ask: 'What is the plain negative past of いく, “to go”?',
    replies: ['いきませんでした', 'いかない', 'いかなかった', 'いかなかったです'],
    right: 2,
    why: 'いく becomes いかない, and ない becomes なかった: いかなかった. いきませんでした is the polite form.',
  },
  {
    ask: 'How do you say “because it was a holiday” with ので? (やすみ is a noun.)',
    replies: ['やすみので', 'やすみだので', 'やすみなので', 'やすみだったので'],
    right: 3,
    why: 'A noun in the past takes だった before ので: やすみだったので. なので would be “because it is a holiday”.',
  },
  {
    ask: 'At work, a coworker asks しゅうまつは どうでしたか. Which is the best small-talk answer?',
    replies: ['たのしい。', 'たのしかったです。ともだちと えいがを みました。たなかさんは どうでしたか。', 'えいがを みた。', 'ともだちと えいがを みます。'],
    right: 1,
    why: 'A good answer gives the feeling, one detail and a question back, in polite past forms. The others are too short, too casual or the wrong tense.',
  },
  {
    ask: 'The train was delayed and you will be late. Which message to your manager is best?',
    replies: ['でんしゃが おくれたので、すこし おくれます。もうしわけありません。', 'ごめん。でんしゃ。おくれた。', 'でんしゃが おくれますので、おくれました。', 'すこし おくれたので、でんしゃが おくれます。'],
    right: 0,
    why: 'The reason comes first with plain before ので, the polite result follows, and a formal apology ends it. The others are casual, reversed or in the wrong tense.',
  },
  {
    ask: 'In a part-time job interview, you have never worked. Which answer is honest and polite?',
    replies: ['はい、はたらいたことが あります。', 'いいえ、はたらきませんでした。', 'いいえ、ありません。でも、がんばります。', 'はい、ありません。'],
    right: 2,
    why: 'A question about experience is answered with ありません, and でも、がんばります shows willingness. The first claims experience you do not have.',
  },
  {
    ask: 'Why should you not paste a client’s private document into a free online translator?',
    replies: ['It makes the Japanese worse', 'The tool only translates single words', 'Japanese law forbids translation tools', 'The service may store the text, or others may see it'],
    right: 3,
    why: 'Free tools may keep what you paste. Private client text should go only into tools the client or employer has approved.',
  },
  {
    ask: 'A machine draft says ラーメンは おいしかったでした. What is wrong, and what is the fix?',
    replies: ['It has a double past; use おいしかったです', 'Wrong particle; use が', 'It needs ませんでした', 'Nothing is wrong'],
    right: 0,
    why: 'かった already holds the past, so でした is a second past. Use おいしかったです.',
  },
  {
    ask: 'In the five-day diary project, which is the best order of work?',
    replies: ['Write everything, then plan', 'Plan the days, draft, check and improve, then finish and show', 'Machine-translate everything, then submit it', 'Record first, write later'],
    right: 1,
    why: 'Planning shows which words and forms you need, drafting makes the entries, checking improves them, and finishing gathers and shows them.',
  },
];
