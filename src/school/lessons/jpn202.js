// JPN 202 — Opinions & Plans in Japanese. Professor Noboru Tsukamoto, the
// Moon Window Room in the Sakura Pavilion. The second Japanese class of the
// second year: wishes and invitations (the ます-stem + たいです, ませんか,
// ましょう and ましょうか), what you think (plain form + と おもいます, だ
// kept after a noun or na-adjective, agreeing and disagreeing, a reason with
// から), comparing (より, no hō ga, dochira, ichiban, no naka de) and plans
// and ifs (plain present + つもりです, よてい, and the たら form built on the
// plain past). Recycles JPN 201's past tenses and plain forms throughout.
// Everything is in kana; kanji appear only where JPN 103 and 104 taught them.
// A `say` line gives the Hepburn romanization, then a plain-letter respelling
// with no capitals. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn202-1',
    title: 'Wishes and invitations: “-tai desu”, “-masen ka”, “-mashō”',
    minutes: 14,
    goals: [
      'Say what you want to do with ～たいです, and what you do not want with ～たくないです',
      'Invite someone with ～ませんか and suggest with ～ましょう',
      'Accept an invitation warmly, or decline it politely with a reason',
    ],
    steps: [
      {
        say: 'Last class you told stories. Today you want things, and you ask other people along. This is where talking turns into friendship.',
        board: {
          title: 'JPN 202 · Wishes and invitations',
          lines: [
            'ます-stem + たいです — I want to …',
            'V ませんか — Would you like to …?',
            'V ましょう — Let’s …',
            'いっしょに いきませんか。 — Shall we go together?',
          ],
        },
      },
      {
        say: 'To say what you want to do, take the polite verb, drop ます, and add たいです. The verb part stays; only the ending changes.',
        board: {
          title: 'ます → たいです',
          lines: [
            'たべます → たべたいです — I want to eat',
            'のみます → のみたいです — I want to drink',
            'いきます → いきたいです — I want to go',
            'みます → みたいです — I want to see',
            'します → したいです — I want to do',
          ],
        },
      },
      { say: 'The thing you want can take を or が. ラーメンを たべたいです and ラーメンが たべたいです are both right. Both are common.' },
      { phrase: { text: 'ラーメンが たべたいです', say: 'rāmen ga tabetai desu · rah-men gah tah-beh-tye dess', means: 'I want to eat ramen' } },
      { speak: { text: 'にほんに いきたいです', say: 'Nihon ni ikitai desu · nee-hohn nee ee-kee-tye dess', means: 'I want to go to Japan' } },
      {
        say: 'たい behaves like an い-adjective, so you already know its forms from last class: たかった, たくない, たくなかった.',
        board: {
          title: 'たい works like an い-adjective',
          lines: [
            'たべたい — want to eat',
            'たべたかった — wanted to eat',
            'たべたくない — do not want to eat',
            'たべたくなかった — did not want to eat',
          ],
        },
      },
      {
        check: {
          ask: 'How do you say “I do not want to go”?',
          replies: ['いきないたいです', 'いきたくないです', 'いきたいません'],
          right: 1,
          why: 'たい is an い-adjective, so its negative is たくない: いきたくないです. Never put ない on the verb stem.',
        },
      },
      { say: 'Use たい for your own wishes, and in questions to a person: なにを たべたいですか. For what a third person wants, Japanese uses another form, later.' },
      { phrase: { text: 'なにを たべたいですか', say: 'nani o tabetai desu ka · nah-nee oh tah-beh-tye dess kah', means: 'What do you want to eat?' } },
      { speak: { text: 'コーヒーが のみたいです', say: 'kōhī ga nomitai desu · koh-hee gah noh-mee-tye dess', means: 'I want to drink coffee' } },
      { say: 'The difference matters. たべたいです is your wish. たべませんか is a question to someone else. Wishes are about you; invitations are about them.' },
      {
        say: 'Now inviting. Add ませんか to the verb: “won’t you …?” It is a negative question, which makes the offer soft and easy to turn down.',
        board: {
          title: 'Inviting and answering',
          lines: [
            'いっしょに えいがを みませんか。',
            'ええ、いいですね。 — Yes, sounds good.',
            'ええ、ぜひ。 — Yes, I would love to.',
            'すみません、あしたは いそがしいです。 — Sorry, busy.',
          ],
        },
      },
      { say: 'いっしょに means “together”. To accept, say ええ、いいですね or ぜひ. To decline politely, say すみません and then a reason. A reason is more polite than a flat no.' },
      { say: 'A decline needs a reason, and you know the word for it: から. あしたは いそがしいですから, “because I am busy tomorrow”. Short and kind.' },
      { phrase: { text: 'いっしょに ひるごはんを たべませんか', say: 'issho ni hirugohan o tabemasen ka · eesh-shoh nee hee-roo-goh-hahn oh tah-beh-mah-sen kah', means: 'Would you like to eat lunch together?' } },
      {
        check: {
          ask: 'A classmate says いっしょに ひるごはんを たべませんか. What is she doing?',
          replies: ['Inviting you', 'Saying she skipped lunch', 'Asking what you ate'],
          right: 0,
          why: 'V ませんか is an invitation: “would you like to eat lunch together?” It does not mean she did not eat.',
        },
      },
      {
        say: 'ましょう is “let’s”. You use it to propose something to do together. Add か to ask “shall we?”, and use it to settle the details.',
        board: {
          title: 'ましょう and ましょうか',
          lines: [
            'いきましょう — Let’s go.',
            'たべましょうか — Shall we eat?',
            'いつ いきましょうか — When shall we go?',
            'どこで あいましょうか — Where shall we meet?',
          ],
        },
      },
      { say: 'あう is “to meet”, polite あいます. The person you meet takes に, and the place of meeting takes で. Invite first, then settle the details.' },
      { phrase: { text: 'いつ いきましょうか', say: 'itsu ikimashō ka · ee-tsoo ee-kee-mah-shoh kah', means: 'When shall we go?' } },
      { speak: { text: 'えきで あいましょう', say: 'eki de aimashō · eh-kee deh ah-ee-mah-shoh', means: 'Let’s meet at the station' } },
      {
        lab: {
          title: 'An invitation at the tea table',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa has a plan for the evening. Listen for the invitation, and answer well.',
          steps: [
            {
              do: 'Take your seat',
              ask: 'She says “おちゃを のみませんか。” What is she doing?',
              replies: ['Offering you tea', 'Saying she drank tea', 'Saying she wants tea'],
              right: 0,
              why: 'Cha o nomimasen ka: “would you like to drink tea?” It is an invitation, not a report.',
            },
            {
              do: 'Accept warmly',
              ask: 'Which accepts the invitation?',
              replies: ['ええ、ぜひ。', 'いいえ、のみたくないです。', 'すみません、のみました。'],
              right: 0,
              why: 'Ee, zehi means “yes, I would love to.” The others turn the invitation down.',
            },
            { do: 'She asks what else you want', see: 'She says “ケーキも たべたいですか。” Do you want cake too? She is asking about your wish with たい.' },
            {
              do: 'Propose a plan together',
              ask: 'Which says “Let’s watch a movie together”?',
              replies: ['いっしょに えいがを みましょう', 'いっしょに えいがを みたいですか', 'いっしょに えいがを みました'],
              right: 0,
              why: 'ましょう is “let’s”. みたいですか asks what you want, and みました is the past.',
            },
            {
              do: 'She turns you down kindly',
              ask: 'She says “すみません、あしたは いそがしいです。” What does she mean?',
              replies: ['She will go tomorrow', 'Sorry, she is busy tomorrow, so no', 'She was busy yesterday'],
              right: 1,
              why: 'すみません plus a reason is the polite way to say no. いそがしいです is the present: busy tomorrow.',
            },
          ],
          record: 'Write two invitations in Japanese: one for a meal, and one for something else. Add the answer you would hope for.',
          after: 'That is the whole rhythm: invite, answer, settle. Notice she never said a flat no. A reason does the work.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I want to go to Japan', accept: ['にほんに いきたいです', 'にほんへ いきたいです', 'Nihon ni ikitai desu', 'nihon e ikitai desu'], hint: 'nihon ni …tai desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Let’s eat together', accept: ['いっしょに たべましょう', 'issho ni tabemashō', 'issho ni tabemashou'], hint: 'issho ni …mashō' } },
      {
        listen: {
          text: 'すみません、あしたは いそがしいです',
          ask: 'What is the speaker doing?',
          replies: ['Accepting an invitation', 'Politely declining', 'Making an invitation'],
          right: 1,
          why: 'すみません and a reason: this is how you say no politely. いそがしいです is the reason: busy tomorrow.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three things you want to do, and one invitation you could really give someone this week.',
          example: 'にほんに いきたいです。 ラーメンが たべたいです。 いっしょに えいがを みませんか。',
        },
      },
      { say: 'You can now say what you want, ask someone along and agree on a plan. Next time: what you think.' },
    ],
    recap: [
      'ます-stem + たいです is “I want to”: いきたいです. It works like an い-adjective: たくないです, たかったです.',
      'V ませんか invites: いっしょに いきませんか。 Say ええ、ぜひ to accept.',
      'V ましょう is “let’s”, and ましょうか is “shall we?”: いつ いきましょうか。',
      'To decline politely, say すみません and give a reason.',
    ],
    words: [
      { term: 'たい (tai)', means: 'want to (after a ます-stem)', say: 'tye' },
      { term: 'ませんか (masen ka)', means: 'would you like to …?', say: 'mah-sen kah' },
      { term: 'ましょう (mashō)', means: 'let’s …', say: 'mah-shoh' },
      { term: 'いっしょに (issho ni)', means: 'together', say: 'eesh-shoh nee' },
      { term: 'ええ (ee)', means: 'yes (softer than はい)', say: 'eh-eh' },
      { term: 'いいですね (ii desu ne)', means: 'sounds good', say: 'ee dess neh' },
      { term: 'ぜひ (zehi)', means: 'by all means; I would love to', say: 'zeh-hee' },
      { term: 'あした (ashita)', means: 'tomorrow', say: 'ah-shee-tah' },
      { term: 'いつ (itsu)', means: 'when', say: 'ee-tsoo' },
      { term: 'あう (au)', means: 'to meet (the person takes に)', say: 'ah-oo' },
      { term: 'ケーキ (kēki)', means: 'cake', say: 'keh-kee' },
    ],
    homework: {
      deed: 'Write five invitations in Japanese, and their answers',
      how: 'Write five invitations with ませんか or ましょう, each for something different (a meal, a movie, a walk). For each, write one answer that accepts and one that declines with a reason. Then say three aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn202-2',
    title: 'What you think: plain form + “to omoimasu”',
    minutes: 14,
    goals: [
      'Say what you think with the plain form + と おもいます',
      'Use だ before と after a noun or a na-adjective, and put a negative or a past inside',
      'Ask “どう おもいますか”, agree or disagree, and give a reason with から',
    ],
    steps: [
      {
        say: 'Now you will say what you think. In Japanese, an opinion is gentle by design. It ends with と おもいます, “I think that”.',
        board: {
          title: 'JPN 202 · What you think',
          lines: [
            'plain form + と おもいます — I think that …',
            'おいしいと おもいます — I think it is delicious.',
            'あした あめが ふると おもいます — I think it will rain.',
            'どう おもいますか。 — What do you think?',
          ],
        },
      },
      { say: 'This is also where your plain forms from last class start to pay off. Whatever comes before と is the plain form, the same one friends use.' },
      {
        say: 'Put the plain form in front of と, then おもいます. A verb or an い-adjective goes in as it is. A noun or a na-adjective needs だ.',
        board: {
          title: 'The plain form before と',
          lines: [
            'おいしい → おいしいと おもいます',
            'あめが ふる → あめが ふると おもいます',
            'あめ → あめだと おもいます',
            'しずか → しずかだと おもいます',
            'たのしかった → たのしかったと おもいます',
          ],
        },
      },
      { phrase: { text: 'おいしいと おもいます', say: 'oishii to omoimasu · oy-shee toh oh-moy-mahss', means: 'I think it is delicious' } },
      { speak: { text: 'あした あめが ふると おもいます', say: 'ashita ame ga furu to omoimasu · ah-shee-tah ah-meh gah foo-roo toh oh-moy-mahss', means: 'I think it will rain tomorrow' } },
      { say: 'Why と? It works like a quote mark. What comes before it is the thought, and おもいます says who is thinking it: you.' },
      { say: 'Watch the だ. After a noun or a na-adjective, keep it: にちようびだと おもいます. It is the safe form. Before ので it becomes な, as you saw.' },
      {
        check: {
          ask: 'Which says “I think tomorrow is Sunday”?',
          replies: ['あしたは にちようびに おもいます', 'あしたは にちようびだと おもいます', 'あしたは にちようびですと おもいます'],
          right: 1,
          why: 'A noun takes the plain だ before と: にちようびだと おもいます. In everyday speech, です does not go inside a と clause.',
        },
      },
      {
        say: 'Past and negative go inside, in plain form. “I think it was fun” is たのしかったと おもいます. “I think it is not expensive” is たかくないと おもいます.',
        board: {
          title: 'Past and negative inside',
          lines: [
            'たのしかったと おもいます — I think it was fun.',
            'たかくないと おもいます — I think it is not expensive.',
            'ふらないと おもいます — I think it will not rain.',
            'たぶん あめだと おもいます — Probably rain, I think.',
          ],
        },
      },
      { say: 'たぶん is “probably”. It makes your guess softer still. In Japanese, hedging is polite, not weak. People expect it.' },
      { phrase: { text: 'あしたは にちようびだと おもいます', say: 'ashita wa nichiyōbi da to omoimasu · ah-shee-tah wah nee-chee-yoh-bee dah toh oh-moy-mahss', means: 'I think tomorrow is Sunday' } },
      { phrase: { text: 'たのしかったと おもいます', say: 'tanoshikatta to omoimasu · tah-noh-shee-kaht-tah toh oh-moy-mahss', means: 'I think it was fun' } },
      {
        check: {
          ask: 'Which says “I think the movie was interesting”?',
          replies: ['えいがは おもしろかったと おもいます', 'えいがは おもしろいでしたと おもいます', 'えいがは おもしろかったですと おもいます'],
          right: 0,
          why: 'The plain past おもしろかった goes before と. In everyday speech, the polite endings でした and です do not go there.',
        },
      },
      {
        say: 'To ask someone’s opinion, say どう おもいますか. To agree: わたしも そう おもいます, “I think so, too”. To disagree: わたしは ちがうと おもいます.',
        board: {
          title: 'Asking, agreeing, disagreeing',
          lines: [
            'どう おもいますか。 — What do you think?',
            'そうですね。 — That’s right.',
            'わたしも そう おもいます。 — I think so too.',
            'わたしは ちがうと おもいます。 — I think differently.',
          ],
        },
      },
      { say: 'Facts take です; views take と おもいます. “This is a bus” is a fact. “This bus is slow” is a view, and a soft ending suits it.' },
      { say: 'You can also answer an opinion with just そうですね, “that’s right”. It does not promise you agree on everything. It says you heard.' },
      { speak: { text: 'わたしも そう おもいます', say: 'watashi mo sō omoimasu · wah-tah-shee moh soh oh-moy-mahss', means: 'I think so, too' } },
      { phrase: { text: 'わたしは ちがうと おもいます', say: 'watashi wa chigau to omoimasu · wah-tah-shee wah chee-gah-oo toh oh-moy-mahss', means: 'I think differently' } },
      { speak: { text: 'ラーメンが いいと おもいます。やすいですから', say: 'rāmen ga ii to omoimasu. yasui desu kara · rah-men gah ee toh oh-moy-mahss. yah-soo-ee dess kah-rah', means: 'I think ramen is good. It is cheap' } },
      {
        say: 'An opinion is stronger with a reason. Say the opinion, then the reason with から, which you learned last class.',
        board: {
          title: 'Opinion + reason',
          lines: [
            'ラーメンが いいと おもいます。',
            'やすいですから。',
            'Opinion first, then the reason with から.',
          ],
        },
      },
      {
        lab: {
          title: 'A forecast on the board',
          at: 0,
          intro: 'Come to the demonstration table. I have drawn tomorrow’s weather on the board. Let us practice giving, and checking, an opinion.',
          steps: [
            { do: 'Look at the chart', see: 'The board shows clouds and rain in the afternoon. Professor Tsukamoto says “あした あめが ふると おもいます。”' },
            {
              do: 'Check what he thinks',
              ask: 'What does he think?',
              replies: ['It will rain tomorrow', 'It rained yesterday', 'It will be sunny'],
              right: 0,
              why: 'ふる is “falls” and と おもいます is “I think”, so he thinks it will rain tomorrow.',
            },
            {
              do: 'Say you think it will be cold',
              ask: 'Which sentence says that, in the right form?',
              replies: ['さむだと おもいます', 'さむいですと おもいます', 'さむいと おもいます'],
              right: 2,
              why: 'さむい is an い-adjective, so it goes before と as it is: さむいと おもいます. No だ and no です.',
            },
            {
              do: 'Disagree politely: you think it will be sunny (はれ)',
              ask: 'How do you say “I think differently. I think it will be sunny”?',
              replies: ['わたしは ちがうと おもいます。はれだと おもいます。', 'わたしも そう おもいます。はれと おもいます。', 'どう おもいますか。はれです。'],
              right: 0,
              why: 'わたしは ちがうと おもいます disagrees, and the noun はれ needs だ before と.',
            },
            { do: 'Hear his answer', see: 'He smiles. “そうですか。じゃあ、あした みましょう。” Is that so? Then let’s check tomorrow.' },
          ],
          record: 'Write one opinion in Japanese about the weather, a meal or a comic, and add a reason with から.',
          after: 'A gentle opinion, a polite disagreement and a plan to check tomorrow. That is how adults argue in Japanese.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I think it will rain tomorrow', accept: ['あした あめが ふると おもいます', 'あしたは あめが ふると おもいます', 'ashita ame ga furu to omoimasu', 'ashita wa ame ga furu to omoimasu'], hint: 'ashita ame ga … to omoimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I think this comic is interesting', accept: ['この まんがは おもしろいと おもいます', 'kono manga wa omoshiroi to omoimasu'], hint: 'kono manga wa … to omoimasu' } },
      {
        listen: {
          text: 'あしたは さむいと おもいます',
          ask: 'What does the speaker think?',
          replies: ['It will be cold tomorrow', 'It was cold yesterday', 'It will be hot tomorrow'],
          right: 0,
          why: 'さむい is “cold”, あした is tomorrow and と おもいます is “I think”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three opinions with と おもいます, and one reason with から. One should have だ in it.',
          example: 'この まんがは おもしろいと おもいます。 あしたは にちようびだと おもいます。',
        },
      },
      { say: 'You can now give an opinion, the gentle Japanese way. Next time you will compare things, which is where opinions get interesting.' },
    ],
    recap: [
      'Plain form + と おもいます: おいしいと おもいます, あめが ふると おもいます.',
      'A noun or a na-adjective keeps だ before と: あめだと おもいます.',
      'Past and negative go inside in plain form: たのしかったと, たかくないと. Not です or でした.',
      'どう おもいますか asks. わたしも そう おもいます agrees, and わたしは ちがうと おもいます disagrees.',
    ],
    words: [
      { term: 'おもいます (omoimasu)', means: 'to think', say: 'oh-moy-mahss' },
      { term: 'と (to)', means: 'that (after a quoted thought)', say: 'toh' },
      { term: 'どう おもいますか (dō omoimasu ka)', means: 'what do you think?', say: 'doh oh-moy-mahss kah' },
      { term: 'たぶん (tabun)', means: 'probably', say: 'tah-boon' },
      { term: 'そう (sō)', means: 'so; that way', say: 'soh' },
      { term: 'ちがう (chigau)', means: 'to be different; wrong', say: 'chee-gah-oo' },
      { term: 'ふる (furu)', means: 'to fall (rain, snow)', say: 'foo-roo' },
      { term: 'はれ (hare)', means: 'sunny weather', say: 'hah-reh' },
      { term: 'あめ (ame)', means: 'rain', say: 'ah-meh' },
      { term: 'わたしも (watashi mo)', means: 'me too', say: 'wah-tah-shee moh' },
      { term: 'ですから (desu kara)', means: 'so; that is why', say: 'dess kah-rah' },
    ],
    homework: {
      deed: 'Write and say six opinions in Japanese',
      how: 'Choose three topics (a food, a movie, the weather). For each, write one opinion with と おもいます and a reason with から. Use だ at least once and a negative once. Then say them aloud, and ask a friend どう おもいますか.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn202-3',
    title: 'Comparing: “yori”, “no hō ga” and “ichiban”',
    minutes: 14,
    goals: [
      'Compare two things with AはBより … です',
      'Ask “どちらが … ですか” and answer with “A の ほうが … です”',
      'Name the best of three or more with いちばん',
    ],
    steps: [
      {
        say: 'Opinions get interesting when you compare. Which is better, which is cheaper, which do you like best? Japanese has three small tools for that.',
        board: {
          title: 'JPN 202 · Comparing',
          lines: [
            'A は B より … です — A is more … than B',
            'A と B と どちらが … ですか — Which is more …?',
            'A の ほうが … です — A is more …',
            '… の なかで なにが いちばん … ですか — Which is most …?',
          ],
        },
      },
      {
        say: 'より means “than”. The pattern is: A は B より adjective です. The thing you describe comes first, and the thing you compare it to comes second.',
        board: {
          title: 'A は B より …',
          lines: [
            'なつは ふゆより あついです。',
            'Summer is hotter than winter.',
            'でんしゃは バスより はやいです。',
            'この まんがは あの まんがより おもしろいです。',
          ],
        },
      },
      { phrase: { text: 'なつは ふゆより あついです', say: 'natsu wa fuyu yori atsui desu · nah-tsoo wah foo-yoo yoh-ree ah-tsoo-ee dess', means: 'Summer is hotter than winter' } },
      { speak: { text: 'でんしゃは バスより はやいです', say: 'densha wa basu yori hayai desu · den-shah wah bah-soo yoh-ree hah-yah-ee dess', means: 'Trains are faster than buses' } },
      {
        check: {
          ask: 'Which means “Summer is hotter than winter”?',
          replies: ['ふゆは なつより あついです', 'なつは ふゆより あついです', 'なつの ほうが ふゆです'],
          right: 1,
          why: 'The thing described comes first: なつは, then ふゆより, then あついです. The first option says winter is hotter.',
        },
      },
      {
        say: 'To ask which of two things is more something, use どちら. “A と B と どちらが adjective ですか”. Answer with “A の ほうが adjective です”.',
        board: {
          title: 'Which of two?',
          lines: [
            'なつと ふゆと どちらが すきですか。',
            'なつの ほうが すきです。',
            'ふゆより なつの ほうが すきです。',
            'ほう hō — side; the one',
          ],
        },
      },
      { say: 'You can name both things in one sentence: ふゆより なつの ほうが すきです. Careful: より goes right after the thing you reject, and の ほうが after the thing you pick.' },
      { say: 'ほう means “side”, so なつの ほうが is “the summer side”: the one on summer’s side. That is the one you pick.' },
      { phrase: { text: 'なつと ふゆと どちらが すきですか', say: 'natsu to fuyu to dochira ga suki desu ka · nah-tsoo toh foo-yoo toh doh-chee-rah gah skee dess kah', means: 'Which do you like better, summer or winter?' } },
      { speak: { text: 'ふゆより なつの ほうが すきです', say: 'fuyu yori natsu no hō ga suki desu · foo-yoo yoh-ree nah-tsoo noh hoh gah skee dess', means: 'I like summer better than winter' } },
      {
        check: {
          ask: 'Someone asks ラーメンと すしと どちらが すきですか. You prefer sushi. What do you say?',
          replies: ['ラーメンの ほうが すきです', 'すしの ほうが すきです', 'すしが より すきです'],
          right: 1,
          why: 'The one you choose goes before の ほうが: すしの ほうが すきです. The first option picks ramen.',
        },
      },
      {
        say: 'For three or more, use いちばん, “number one” or “most”. The question is: group の なかで なにが いちばん adjective ですか.',
        board: {
          title: 'Best of three or more',
          lines: [
            'くだものの なかで なにが いちばん すきですか。',
            'りんごが いちばん すきです。',
            'なかで naka de — among',
            'なに / どれ / だれ / どこ + が いちばん …',
          ],
        },
      },
      { say: 'Pick the question word to fit: なに for things, どれ for one of a set you can see, だれ for people, どこ for places. いちばん comes before the adjective.' },
      { phrase: { text: 'りんごが いちばん すきです', say: 'ringo ga ichiban suki desu · reen-goh gah ee-chee-bahn skee dess', means: 'I like apples the best' } },
      { speak: { text: 'どれが いちばん やすいですか', say: 'dore ga ichiban yasui desu ka · doh-reh gah ee-chee-bahn yah-soo-ee dess kah', means: 'Which one is the cheapest?' } },
      { say: 'Friends often say どっち for どちら: ラーメンと すしと どっち？ And こっち is “this one”: こっちの ほうが やすいです.' },
      { phrase: { text: 'ふゆの ほうが さむいです', say: 'fuyu no hō ga samui desu · foo-yoo noh hoh gah sah-moo-ee dess', means: 'Winter is colder' } },
      { say: 'And you can add last lesson’s と おもいます to make it gentle: ラーメンの ほうが おいしいと おもいます. A comparison, a feeling, and a soft ending.' },
      {
        check: {
          ask: 'Which asks “Of the fruits, which do you like best?”',
          replies: ['くだものの なかで なにが いちばん すきですか', 'くだものの より なにが すきですか', 'くだものの ほうで なにを いちばんですか'],
          right: 0,
          why: 'Group + の なかで, a question word with が, then いちばん and the adjective. The others mix up より and ほう.',
        },
      },
      { say: 'Three comics at the bookstall means three prices to compare, and a question to ask: どれが いちばん やすいですか. Listen for より and いちばん.' },
      { say: 'The numbers are the ones from JPN 103: ごひゃく is 500, ろっぴゃく is 600, and はっぴゃく is 800. Do them aloud once before you go.' },
      {
        lab: {
          title: 'Three comics at the bookstall',
          at: 2,
          intro: 'Over at the bookstall Ren has three comics. A costs 500 yen, B costs 600 and C costs 800. Compare them with him.',
          steps: [
            { do: 'Look at the three prices', see: 'Ren reads them off: A, ごひゃくえん. B, ろっぴゃくえん. C, はっぴゃくえん. That is 500, 600 and 800 yen.' },
            {
              do: 'Compare A and B',
              ask: 'Which sentence is true?',
              replies: ['A は B より やすいです', 'B は A より やすいです', 'A は B より たかいです'],
              right: 0,
              why: 'A is 500 and B is 600, so A is cheaper than B: A は B より やすいです. The second reverses it.',
            },
            {
              do: 'Ask which of all three is the cheapest',
              ask: 'How do you ask?',
              replies: ['この なかで どれが いちばん やすいですか', 'この なかで どれが より やすいですか', 'この ほうが どれが やすいですか'],
              right: 0,
              why: 'Group + なかで, どれ が, then いちばん and the adjective: “among these, which is the cheapest?”',
            },
            {
              do: 'Listen to Ren’s favorite',
              ask: 'He says “わたしは、これが いちばん おもしろいと おもいます。” What does he think?',
              replies: ['This is the most interesting', 'This is the cheapest', 'This is more interesting than that'],
              right: 0,
              why: 'いちばん おもしろい is “the most interesting”, and と おもいます makes it his opinion.',
            },
            {
              do: 'Tell him you prefer B to A',
              ask: 'Which sentence says you like B better than A?',
              replies: ['A の ほうが B より すきです', 'B の ほうが A より すきです', 'B より A の ほうが すきです'],
              right: 1,
              why: 'The one you choose goes before の ほうが, and the one you reject goes before より: B の ほうが A より すきです. The other two choose A.',
            },
          ],
          record: 'Write three comparisons of real things in Japanese, and name your favorite of a group with いちばん.',
          after: 'Two things, three things, and your own view. That is every comparison you need for ordinary talk.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Summer is hotter than winter', accept: ['なつは ふゆより あついです', 'natsu wa fuyu yori atsui desu'], hint: 'natsu wa … yori …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I like summer better', accept: ['なつの ほうが すきです', 'ふゆより なつの ほうが すきです', 'natsu no hō ga suki desu', 'natsu no hou ga suki desu', 'fuyu yori natsu no hō ga suki desu', 'fuyu yori natsu no hou ga suki desu'], hint: 'natsu no … ga suki desu' } },
      {
        listen: {
          text: 'りんごが いちばん すきです',
          ask: 'What does the speaker say?',
          replies: ['Apples are better than oranges', 'Apples are expensive', 'The speaker likes apples best'],
          right: 2,
          why: 'いちばん すき is “like the most”. Nothing here compares two things with より, and nothing talks about price.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two comparisons with より, a question with どちら, and one favorite with いちばん.',
          example: 'なつは ふゆより あついです。 くだものの なかで りんごが いちばん すきです。',
        },
      },
      { say: 'Now you can choose, rank and compare. In the last lesson you plan what comes next.' },
    ],
    recap: [
      'A は B より adjective です: A is more … than B. The thing described comes first.',
      'A と B と どちらが … ですか asks which of two. The answer is A の ほうが … です.',
      'For three or more: group の なかで なにが いちばん … ですか. Answer: りんごが いちばん すきです.',
      'Add と おもいます to make a comparison gentle: ラーメンの ほうが おいしいと おもいます.',
    ],
    words: [
      { term: 'より (yori)', means: 'than', say: 'yoh-ree' },
      { term: 'ほう (hō)', means: 'side; the one (in comparisons)', say: 'hoh' },
      { term: 'どちら (dochira)', means: 'which (of two)', say: 'doh-chee-rah' },
      { term: 'いちばん (ichiban)', means: 'most; number one', say: 'ee-chee-bahn' },
      { term: 'なかで (naka de)', means: 'among; of', say: 'nah-kah deh' },
      { term: 'くだもの (kudamono)', means: 'fruit', say: 'koo-dah-moh-noh' },
      { term: 'りんご (ringo)', means: 'apple', say: 'reen-goh' },
      { term: 'なつ (natsu)', means: 'summer', say: 'nah-tsoo' },
      { term: 'ふゆ (fuyu)', means: 'winter', say: 'foo-yoo' },
      { term: 'はやい (hayai)', means: 'fast; early', say: 'hah-yah-ee' },
      { term: 'どれ (dore)', means: 'which (of three or more)', say: 'doh-reh' },
      { term: 'だれ (dare)', means: 'who', say: 'dah-reh' },
    ],
    homework: {
      deed: 'Write eight comparisons in Japanese about real things',
      how: 'Choose real things from your life (foods, seasons, places, comics). Write three with より, three questions with どちら and the answers with の ほうが, and two with いちばん. Say them aloud, and ask a friend one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn202-4',
    title: 'Plans and ifs: “tsumori desu”, “yotei” and “-tara”',
    minutes: 14,
    goals: [
      'Say what you intend with つもりです, and what is scheduled with よていです',
      'Ask “よていが ありますか”',
      'Say “if” or “when” with the たら form, using the plain past',
    ],
    steps: [
      {
        say: 'The last piece of the class. You can say what you want and what you think. Now you can say what you will do, and what depends on what.',
        board: {
          title: 'JPN 202 · Plans and ifs',
          lines: [
            'plain present + つもりです — I intend to …',
            'plain present + よていです — I am scheduled to …',
            'plain past + ら — if / when …',
            'あめが ふったら、いきません。',
          ],
        },
      },
      { say: 'First, three time words for plans: らいしゅう is next week, らいげつ is next month, and こんど is next time. They go at the start of the sentence.' },
      {
        say: 'To say what you intend, put the plain present before つもりです. For “I intend not to”, put the plain negative ない before it.',
        board: {
          title: 'つもりです',
          lines: [
            'あした べんきょうする つもりです。',
            'らいしゅう にほんに いく つもりです。',
            'たべない つもりです。 — I intend not to eat.',
            'plain present + つもりです',
          ],
        },
      },
      { phrase: { text: 'らいしゅう にほんに いく つもりです', say: 'raishū Nihon ni iku tsumori desu · rye-shoo nee-hohn nee ee-koo tsoh-moh-ree dess', means: 'I intend to go to Japan next week' } },
      { speak: { text: 'あした べんきょうする つもりです', say: 'ashita benkyō suru tsumori desu · ah-shee-tah ben-kyoh soo-roo tsoh-moh-ree dess', means: 'I intend to study tomorrow' } },
      {
        check: {
          ask: 'How do you say “I do not intend to go”?',
          replies: ['いきない つもりです', 'いかない つもりです', 'いかなかった つもりです'],
          right: 1,
          why: 'The plain negative of いく is いかない, so いかない つもりです. The last option is past, which changes the meaning.',
        },
      },
      {
        say: 'よてい means “plan” or “schedule”. Ask よていが ありますか, “do you have plans?” And a schedule can end with よていです.',
        board: {
          title: 'よてい',
          lines: [
            'あした よていが ありますか。',
            'はい、ともだちに あう よていです。',
            'いいえ、よていは ありません。',
            'つもり — your own mind  ·  よてい — a schedule',
          ],
        },
      },
      { say: 'つもり is what you have decided in your own mind. よてい is what is already arranged: a meeting, a ticket, a booking. Both come after the plain present.' },
      { phrase: { text: 'あした よていが ありますか', say: 'ashita yotei ga arimasu ka · ah-shee-tah yoh-teh gah ah-ree-mahss kah', means: 'Do you have plans tomorrow?' } },
      { speak: { text: 'ともだちに あう よていです', say: 'tomodachi ni au yotei desu · toh-moh-dah-chee nee ah-oo yoh-teh dess', means: 'I am scheduled to meet a friend' } },
      {
        say: 'Now ifs. The たら form is the plain past plus ら. It means “if”, or “when” for things you expect. It is past in shape, not in meaning.',
        board: {
          title: 'The たら form',
          lines: [
            'ふる → ふったら — if it rains',
            'いく → いったら — if / when I go',
            'あめだ → あめだったら — if it is rain',
            'ひま → ひまだったら — if you are free',
            'おいしい → おいしかったら — if it is delicious',
          ],
        },
      },
      { say: 'The first part is the condition, the second the result. It works with plans, invitations and requests, so it is useful every day.' },
      { phrase: { text: 'あめが ふったら、いきません', say: 'ame ga futtara, ikimasen · ah-meh gah foot-tah-rah, ee-kee-mah-sen', means: 'If it rains, I will not go' } },
      { speak: { text: 'ひまだったら、えいがを みませんか', say: 'hima dattara, eiga o mimasen ka · hee-mah daht-tah-rah, eh-ee-gah oh mee-mah-sen kah', means: 'If you are free, shall we see a movie?' } },
      {
        check: {
          ask: 'Which means “If it is cold, I will stay home”?',
          replies: ['さむくだったら、うちに います', 'さむいたら、うちに います', 'さむかったら、うちに います'],
          right: 2,
          why: 'An い-adjective plus ら uses its plain past: さむかったら. The others are not forms of Japanese.',
        },
      },
      { say: 'For a negative if, use the plain negative past: ふらなかったら, “if it does not rain”. It is the ない → なかった rule from last class, plus ら.' },
      { phrase: { text: 'あめが ふらなかったら、いきます', say: 'ame ga furanakattara, ikimasu · ah-meh gah foo-rah-nah-kaht-tah-rah, ee-kee-mahss', means: 'If it does not rain, I will go' } },
      { say: 'For events you are sure will happen, たら means “when”. うちに かえったら、でんわします, “When I get home, I will call”. Same form, same shape.' },
      { say: 'Plans and ifs fit together: あめが ふったら、うちに いる つもりです, “If it rains, I intend to stay home”. A plan, with an if.' },
      {
        lab: {
          title: 'Weekend plans at the tea table',
          at: 1,
          intro: 'Come back to the tea table. Mrs. Shirakawa is planning her weekend, and she wants to hear yours. Listen for plans and ifs.',
          steps: [
            {
              do: 'Hear her question',
              ask: 'She asks “どようびは よていが ありますか。” What is she asking?',
              replies: ['Do you have plans on Saturday?', 'What did you do on Saturday?', 'Where is Saturday?'],
              right: 0,
              why: 'よていが ありますか is “do you have plans?”, and どようび is Saturday.',
            },
            {
              do: 'Tell her you intend to study',
              ask: 'Which says “I intend to study”?',
              replies: ['べんきょうした つもりです', 'べんきょうする つもりです', 'べんきょうしたら つもりです'],
              right: 1,
              why: 'つもり follows the plain present: べんきょうする つもりです. The other two use the wrong forms.',
            },
            {
              do: 'Listen to her rain plan',
              ask: 'She says “あめが ふったら、うちで おちゃを のみます。” What will she do if it rains?',
              replies: ['Go to the festival', 'Drink tea at home', 'Study'],
              right: 1,
              why: 'あめが ふったら is “if it rains”, and うちで おちゃを のみます is “drink tea at home”.',
            },
            {
              do: 'Invite her, if she is free',
              ask: 'Which says “If you are free, shall we go together?”',
              replies: ['ひまだったら、いっしょに いきませんか', 'ひまだったから、いっしょに いきました', 'ひまでしたら つもりです'],
              right: 0,
              why: 'The noun-like ひま takes だったら, and ませんか invites: ひまだったら、いっしょに いきませんか.',
            },
            { do: 'Hear her answer', see: 'She smiles. “ええ、ぜひ。しごとが おわったら、でんわします。” Yes, gladly. When work is over, I will call you.' },
          ],
          record: 'Write two plans in Japanese: one with つもり and one with よてい. Add one sentence with たら.',
          after: 'A plan, an if, an invitation and a promise to call. You can now organize a weekend in Japanese.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I intend to study tomorrow', accept: ['あした べんきょうする つもりです', 'ashita benkyō suru tsumori desu', 'ashita benkyou suru tsumori desu'], hint: 'ashita … suru tsumori desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): If it rains, I will not go', accept: ['あめが ふったら、いきません', 'あめが ふったら いきません', 'ame ga futtara, ikimasen'], hint: 'ame ga futtara, …' } },
      {
        listen: {
          text: 'うちに かえったら、でんわします',
          ask: 'What will the speaker do?',
          replies: ['Call, once home', 'Call from the station', 'Not call'],
          right: 0,
          why: 'かえったら is “when I get home” and でんわします is “I will call”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three plans for this week: one with つもり, one with よてい and one with たら.',
          example: 'あした べんきょうする つもりです。 どようびに ともだちに あう よていです。 あめが ふったら、うちに います。',
        },
      },
      { say: 'One last look at the form. たら is the plain past plus ら. Learn the plain past well, and the most useful “if” in Japanese opens up.' },
      { say: 'That is the end of the class. You can tell stories, give opinions, compare and plan. That is the shape of an ordinary conversation.' },
    ],
    recap: [
      'Plain present + つもりです says what you intend. Add ない for “intend not to”: いかない つもりです.',
      'よていが ありますか asks about plans, and plain present + よていです says what is scheduled.',
      'The たら form is the plain past + ら: ふったら, いったら, あめだったら, ひまだったら.',
      'The result can be a plan, an invitation or a promise: ひまだったら、えいがを みませんか。',
    ],
    words: [
      { term: 'つもり (tsumori)', means: 'intention', say: 'tsoh-moh-ree' },
      { term: 'よてい (yotei)', means: 'plan; schedule', say: 'yoh-teh' },
      { term: 'たら (-tara)', means: 'if; when', say: 'tah-rah' },
      { term: 'ひま (hima)', means: 'free (time); not busy', say: 'hee-mah' },
      { term: 'でんわ (denwa)', means: 'telephone; a call', say: 'den-wah' },
      { term: 'おわる (owaru)', means: 'to end; to finish', say: 'oh-wah-roo' },
      { term: 'しごと (shigoto)', means: 'work; job', say: 'shee-goh-toh' },
      { term: 'らいしゅう (raishū)', means: 'next week', say: 'rye-shoo' },
      { term: 'らいげつ (raigetsu)', means: 'next month', say: 'rye-geh-tsoo' },
      { term: 'こんど (kondo)', means: 'next time; this time', say: 'kohn-doh' },
    ],
    homework: {
      deed: 'Write your week’s plans in Japanese, with three ifs',
      how: 'Write six sentences about the coming week: three with つもりです or よていです, and three with たら (for example what you will do if it rains, or if you are free). Then ask one friend よていが ありますか and answer in Japanese.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which says “I want to drink tea”?',
    replies: ['おちゃが のみたいです', 'おちゃが のみませんか', 'おちゃが のみました', 'おちゃが のむつもりです'],
    right: 0,
    why: 'Drop ます from のみます and add たいです: のみたいです. ませんか invites, and ました is the past.',
  },
  {
    ask: 'How do you say “I did not want to go”?',
    replies: ['いきたくないです', 'いきたいませんでした', 'いきたくなかったです', 'いきなかったです'],
    right: 2,
    why: 'たい works like an い-adjective, so the negative past is たくなかった: いきたくなかったです.',
  },
  {
    ask: 'A friend says いっしょに えいがを みませんか. What is the best polite reply to decline?',
    replies: ['ええ、ぜひ', 'すみません、あしたは いそがしいです', 'みませんでした', 'いいえ、みたいです'],
    right: 1,
    why: 'すみません plus a reason is the polite way to say no. ええ、ぜひ accepts.',
  },
  {
    ask: 'Which is right for “Let’s meet at the station”?',
    replies: ['えきで あいたいです', 'えきで あいませんでした', 'えきに あいませんか', 'えきで あいましょう'],
    right: 3,
    why: 'ましょう is “let’s”, and the place of meeting takes で: えきで あいましょう.',
  },
  {
    ask: 'Which says “I think it is not expensive”?',
    replies: ['たかかったと おもいます', 'たかくないと おもいます', 'たかくないですと おもいます', 'たかだと おもいます'],
    right: 1,
    why: 'The plain negative of たかい is たかくない, and it goes before と おもいます. です does not belong inside.',
  },
  {
    ask: 'Which means “I think tomorrow is Sunday”?',
    replies: ['あしたは にちようびに おもいます', 'あしたは にちようびですと おもいます', 'あしたは にちようびだと おもいます', 'あしたは にちようびの おもいます'],
    right: 2,
    why: 'A noun needs the plain だ before と: にちようびだと おもいます.',
  },
  {
    ask: 'Which means “Summer is hotter than winter”?',
    replies: ['ふゆは なつより あついです', 'なつは ふゆより あついです', 'なつは ふゆの ほうが あついです', 'なつと ふゆが あついです'],
    right: 1,
    why: 'A は B より adjective です, with the thing described first. The first option says winter is hotter.',
  },
  {
    ask: 'Someone asks ラーメンと すしと どちらが すきですか. You like ramen better. What do you say?',
    replies: ['ラーメンの ほうが すきです', 'すしの ほうが すきです', 'ラーメンは すしより すきじゃ ありません', 'ラーメンが どちらです'],
    right: 0,
    why: 'The one you prefer goes before の ほうが: ラーメンの ほうが すきです.',
  },
  {
    ask: 'Which asks “Of the fruits, which is the cheapest?”',
    replies: ['くだものの より どれが やすいですか', 'くだものを いちばん やすいですか', 'くだものの ほうが どれですか', 'くだものの なかで どれが いちばん やすいですか'],
    right: 3,
    why: 'Group + の なかで, a question word with が, then いちばん and the adjective.',
  },
  {
    ask: 'Which means “If you are free, shall we see a movie together?”',
    replies: ['ひまだったら、いっしょに えいがを みませんか', 'ひまだったから、えいがを みました', 'ひまでしたから、いっしょに えいがを みましょう', 'ひまだ よていです、えいがを みませんか'],
    right: 0,
    why: 'ひま plus だったら is “if you are free”, and ませんか is the invitation. つもり and よてい do not make an if.',
  },
];
