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
];
