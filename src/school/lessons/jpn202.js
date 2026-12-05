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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jpn202-5',
    title: 'Practice: a whole invitation, from ask to goodbye',
    minutes: 13,
    goals: [
      'Run a full invitation: ask, answer, settle the time and place, and close',
      'Decline and offer another day, so the plan is not lost',
      'Catch the three slips people make in invitations, in your own sentences',
    ],
    steps: [
      {
        say: 'Unit one gave you the pieces. Now we practice until they come out on their own. Today is one whole invitation, from the first question to the goodbye.',
        board: {
          title: 'JPN 202 · Practice: invitations',
          lines: [
            'もくようびに ごはんを たべませんか。',
            'ええ、いいですね。 なんじが いいですか。',
            'じゅうにじは どうですか。',
            'じゃあ、えきの まえで あいましょう。',
          ],
        },
      },
      {
        say: 'A real invitation has four moves. Invite. Answer. Settle the time and place. Close. If you know the four, you never freeze in the middle.',
        board: {
          title: 'The four moves',
          lines: [
            '1 Invite — ～ませんか',
            '2 Answer — ええ、ぜひ / すみません、～から',
            '3 Settle — なんじ・どこ・ましょう',
            '4 Close — ありがとうございます。たのしみです。',
          ],
        },
      },
      { say: 'Move one: put the day first. Days of the week take に: もくようびに. Words like あした, きょう and らいしゅう need no に.' },
      { phrase: { text: 'もくようびに ごはんを たべませんか', say: 'mokuyōbi ni gohan o tabemasen ka · moh-koo-yoh-bee nee goh-hahn oh tah-beh-mah-sen kah', means: 'Would you like to eat on Thursday?' } },
      { speak: { text: 'どようびに えいがを みませんか', say: 'doyōbi ni eiga o mimasen ka · doh-yoh-bee nee eh-ee-gah oh mee-mah-sen kah', means: 'Would you like to see a movie on Saturday?' } },
      {
        say: 'Move two: answer. To say yes, use ええ or はい and then the verb. Keep いいえ for a real no, because it sounds like a refusal.',
        board: {
          title: 'Yes, and not now',
          lines: [
            'ええ、いきます。 — Yes, I will go.',
            'ええ、ぜひ。 — Yes, I would love to.',
            'すみません、あしたは しごとが ありますから。',
            'らいしゅうは どうですか。 — How about next week?',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker asks もくようびに ごはんを たべませんか. Which is a clear yes?',
          replies: ['ええ、いいですね。', 'すみません、いそがしいです。', 'いいえ、ぜひ。'],
          right: 0,
          why: 'ええ、いいですね means yes, sounds good. The second declines, and the third mixes no and yes, which confuses people.',
        },
      },
      { phrase: { text: 'ええ、いいですね', say: 'ee, ii desu ne · eh-eh, ee dess neh', means: 'Yes, sounds good' } },
      { speak: { text: 'ええ、ぜひ いきます', say: 'ee, zehi ikimasu · eh-eh, zeh-hee ee-kee-mahss', means: 'Yes, I would love to go' } },
      { say: 'Move three: settle it. Ask なんじが いいですか, “what time is good?” and suggest one: じゅうにじは どうですか. どう is “how about”.' },
      { phrase: { text: 'なんじが いいですか', say: 'nanji ga ii desu ka · nahn-jee gah ee dess kah', means: 'What time is good?' } },
      {
        say: 'Then name the place and close the deal with ましょう. The meeting place takes で, because meeting is something you do there.',
        board: {
          title: 'Settling',
          lines: [
            'なんじが いいですか。',
            'じゅうにじは どうですか。',
            'どこで あいましょうか。',
            'えきの まえで あいましょう。',
          ],
        },
      },
      { speak: { text: 'えきの まえで あいましょう', say: 'eki no mae de aimashō · eh-kee noh mah-eh deh ah-ee-mah-shoh', means: 'Let’s meet in front of the station' } },
      { phrase: { text: 'らいしゅうは どうですか', say: 'raishū wa dō desu ka · rye-shoo wah doh dess kah', means: 'How about next week?' } },
      { say: 'When you must decline, do not stop at the reason. Add a new offer: すみません、あしたは しごとが ありますから。らいしゅうは どうですか。' },
      { say: 'Move four: close. ありがとうございます is “thank you”, and たのしみです is “I am looking forward to it”. It leaves a warm last note.' },
      { speak: { text: 'たのしみです', say: 'tanoshimi desu · tah-noh-shee-mee dess', means: 'I am looking forward to it' } },
      { say: 'Notice what you did not do. You never gave a flat no, and you never left the other person guessing about the time. Clear and kind is the goal.' },
      {
        say: 'Now the three slips I see most. A plain ますか instead of ませんか. The wrong particle for the meeting place. And answering with いいえ、ぜひ.',
        board: {
          title: 'Three common slips',
          lines: [
            '× たべますか → ○ たべませんか (soft invite)',
            '× えきに あいましょう → ○ えきで あいましょう',
            '× いいえ、ぜひ → ○ ええ、ぜひ',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has a particle mistake?',
          replies: ['えきで あいましょう', 'もくようびに ごはんを たべませんか', 'えきに あいましょう'],
          right: 2,
          why: 'The meeting place takes で: えきで あいましょう. に marks a goal you go to, or the person you meet.',
        },
      },
      { say: 'To check your own work, read the sentence aloud and ask three things. Does it end in ませんか or ましょう? Is the particle right? Did I give a reason?' },
      {
        check: {
          ask: 'You want to invite a coworker politely to lunch on Saturday. Which fits best?',
          replies: ['どようびに ひるごはんを たべました', 'どようびに ひるごはんを たべませんか', 'どようびに ひるごはんを たべたいですか'],
          right: 1,
          why: 'たべませんか is the soft invitation. たべたいですか asks what they want and sounds direct, and たべました is the past.',
        },
      },
      {
        lab: {
          title: 'Ren’s book fair',
          at: 2,
          intro: 'Come to the bookstall. Ren is going to a manga fair on Saturday and wants company. Run all four moves with him.',
          steps: [
            {
              do: 'Hear his invitation',
              ask: 'Ren says “どようびに まんがの イベントに いきませんか。” What is he doing?',
              replies: ['Inviting you to an event', 'Telling you about last Saturday', 'Asking what you read'],
              right: 0,
              why: 'いきませんか is the soft invitation, and どようびに is “on Saturday”.',
            },
            {
              do: 'Say yes and ask the time',
              ask: 'Which says yes and asks the time?',
              replies: ['ええ、ぜひ。なんじが いいですか。', 'いいえ、ぜひ。なんじですか。', 'ええ、なんじに いきました。'],
              right: 0,
              why: 'ええ、ぜひ is a clear yes, and なんじが いいですか asks what time is good.',
            },
            { do: 'Hear his suggestion', see: 'Ren says “じゅうじは どうですか。” He suggests ten o’clock. You have study then.' },
            {
              do: 'Decline the hour, offer another',
              ask: 'Which declines ten o’clock and offers eleven?',
              replies: ['じゅういちじは べんきょうが ありました。', 'すみません、じゅうじは べんきょうが ありますから。じゅういちじは どうですか。', 'じゅうじに いきませんでした。'],
              right: 1,
              why: 'すみません plus a reason plus a new offer keeps the plan alive. The others are in the past or give no offer.',
            },
            {
              do: 'Close warmly',
              ask: 'Which closes warmly?',
              replies: ['ごめんなさい。いきたくないです。', 'ありがとうございます。たのしみです。', 'どうぞ。いきましょうか。'],
              right: 1,
              why: 'ありがとうございます and たのしみです thank him and show you want to go.',
            },
          ],
          record: 'Write one invitation to a real person, and three answers: a yes, a no with a reason, and a new offer.',
          after: 'Four moves, and you never dropped the plan. That is what makes you easy to make plans with.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Would you like to see a movie on Saturday?', accept: ['どようびに えいがを みませんか', 'どようび えいがを みませんか', 'doyōbi ni eiga o mimasen ka', 'doyoubi ni eiga o mimasen ka'], hint: 'doyōbi ni … o …masen ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Let’s meet in front of the station', accept: ['えきの まえで あいましょう', 'eki no mae de aimashō', 'eki no mae de aimashou'], hint: 'eki no mae de …' } },
      {
        listen: {
          text: 'いいですね。なんじが いいですか',
          ask: 'What does the speaker want to know?',
          replies: ['What time is good', 'Where to meet', 'What to eat'],
          right: 0,
          why: 'いいですね says sounds good, and なんじが いいですか asks what time is good.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own four-move invitation to a real person: invite, ask the time, settle the place, close.',
          example: 'どようびに えいがを みませんか。 なんじが いいですか。 えきの まえで あいましょう。 たのしみです。',
        },
      },
      { say: 'If you can run those four moves, you can arrange almost anything. Next time we practice saying what you think, and why.' },
    ],
    recap: [
      'A whole invitation has four moves: invite with ませんか, answer, settle time and place, close.',
      'Days of the week take に (もくようびに); あした and らいしゅう do not. The meeting place takes で.',
      'Decline with すみません, a reason with から and a new offer: らいしゅうは どうですか。',
      'Check your work aloud: ませんか or ましょう, the right particle, and a reason.',
    ],
    words: [
      { term: 'もくようび (mokuyōbi)', means: 'Thursday', say: 'moh-koo-yoh-bee' },
      { term: 'どようび (doyōbi)', means: 'Saturday', say: 'doh-yoh-bee' },
      { term: 'なんじ (nanji)', means: 'what time', say: 'nahn-jee' },
      { term: 'じゅうじ (jūji)', means: 'ten o’clock', say: 'joo-jee' },
      { term: 'まえ (mae)', means: 'front; before', say: 'mah-eh' },
      { term: 'どうですか (dō desu ka)', means: 'how about …?', say: 'doh dess kah' },
      { term: 'たのしみ (tanoshimi)', means: 'looking forward to', say: 'tah-noh-shee-mee' },
      { term: 'ありがとうございます (arigatō gozaimasu)', means: 'thank you (polite)', say: 'ah-ree-gah-toh goh-zye-mahss' },
      { term: 'べんきょう (benkyō)', means: 'study', say: 'ben-kyoh' },
      { term: 'まんが (manga)', means: 'comic book', say: 'mahn-gah' },
    ],
    homework: {
      deed: 'Write and record a four-move invitation dialogue in Japanese',
      how: '1. Write a dialogue of six to eight lines between you and a friend: invite, answer, settle time and place, close. 2. Include one decline with a reason and a new offer. 3. Read both parts aloud into your phone’s voice recorder. 4. Check each line against the three questions: ませんか or ましょう, the right particle, a reason. 5. Keep the page and the recording.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jpn202-6',
    title: 'Practice: opinions with reasons, and the right plain form',
    minutes: 13,
    goals: [
      'Pick the right plain form before と for any word, in any tense',
      'Back an opinion with a reason, and answer “why?”',
      'Agree or disagree gently, and catch your own slips',
    ],
    steps: [
      {
        say: 'Opinions are easy to say and easy to get slightly wrong. Today we drill the plain form until the right one comes out first.',
        board: {
          title: 'JPN 202 · Practice: opinions',
          lines: [
            'plain form + と おもいます',
            'しずかだと おもいます。',
            'どうしてですか。 — Why?',
            'ひとが すくないですから。',
          ],
        },
      },
      {
        say: 'Here is the quick sort. い-adjectives and verbs go in as they are. Nouns and な-adjectives need だ. Past and negative stay plain.',
        board: {
          title: 'Pick the plain form',
          lines: [
            'おもしろい → おもしろいと おもいます',
            'しずか → しずかだと おもいます',
            'あめ → あめだと おもいます',
            'くる → くると / こないと おもいます',
            'おいしかった → おいしかったと おもいます',
          ],
        },
      },
      { say: 'Worked case. A friend asks about a new café. It is quiet. You say: カフェは しずかだと おもいます. Quiet is a な-adjective, so だ stays.' },
      { phrase: { text: 'カフェは しずかだと おもいます', say: 'kafe wa shizuka da to omoimasu · kah-feh wah shee-zoo-kah dah toh oh-moh-ee-mahss', means: 'I think the café is quiet' } },
      { speak: { text: 'コーヒーは おいしいと おもいます', say: 'kōhī wa oishii to omoimasu · koh-hee wah oy-shee toh oh-moh-ee-mahss', means: 'I think the coffee is delicious' } },
      { say: 'Notice how soft it sounds. と おもいます softens the claim, so a friend can disagree with you without an argument.' },
      {
        check: {
          ask: 'The exam was hard. Which says “I think it was hard”?',
          replies: ['むずかしいだったと おもいます', 'むずかしかったと おもいます', 'むずかしかったですと おもいます'],
          right: 1,
          why: 'The plain past of むずかしい is むずかしかった, and it goes straight before と. The other two stack endings that do not belong.',
        },
      },
      { say: 'Verbs work the same way. くる, “to come”, stays くる before と, and its negative is こない: ともだちは くると おもいます.' },
      { phrase: { text: 'ともだちは くると おもいます', say: 'tomodachi wa kuru to omoimasu · toh-moh-dah-chee wah koo-roo toh oh-moh-ee-mahss', means: 'I think my friend will come' } },
      { say: 'A reason makes an opinion easy to trust. Your friend asks どうしてですか, “why?” You answer with から: ひとが すくないですから.' },
      { phrase: { text: 'どうしてですか', say: 'dōshite desu ka · doh-shee-teh dess kah', means: 'Why?' } },
      { speak: { text: 'ひとが すくないですから', say: 'hito ga sukunai desu kara · hee-toh gah soo-koo-nye dess kah-rah', means: 'Because there are few people' } },
      { say: 'Notice the reason ends in ですから, polite, even though the opinion before it is plain. That is normal. The reason is a separate sentence.' },
      {
        say: 'Three slips come up again and again. A です before と. A missing だ after a noun. And a future thought written in the past.',
        board: {
          title: 'Three common slips',
          lines: [
            '× しずかですと → ○ しずかだと',
            '× あめと おもいます → ○ あめだと おもいます',
            '× ふったと (it will rain) → ○ ふると',
            '× すきと おもいます → ○ すきだと おもいます',
          ],
        },
      },
      {
        check: {
          ask: 'Which means “I think it will rain tomorrow”?',
          replies: ['あしたは あめが ふったと おもいます', 'あしたは あめが ふると おもいます', 'あしたは あめが ふりますと おもいます'],
          right: 1,
          why: 'Rain tomorrow is a present-or-future verb: ふる, so ふると おもいます. ふった is the past, and ふります is the polite form.',
        },
      },
      {
        say: 'To agree, say わたしも そう おもいます. To disagree gently, say わたしは ちがうと おもいます, and then give your reason. The reason keeps it friendly.',
        board: {
          title: 'Agree and disagree',
          lines: [
            'わたしも そう おもいます。 — I think so too.',
            'わたしは ちがうと おもいます。',
            'たかいですから。 — Because it is expensive.',
            'The reason keeps a disagreement friendly.',
          ],
        },
      },
      { phrase: { text: 'わたしも そう おもいます', say: 'watashi mo sō omoimasu · wah-tah-shee moh soh oh-moh-ee-mahss', means: 'I think so too' } },
      { speak: { text: 'わたしは ちがうと おもいます', say: 'watashi wa chigau to omoimasu · wah-tah-shee wah chee-gah-oo toh oh-moh-ee-mahss', means: 'I think differently' } },
      { say: 'Say your own sentences aloud once before you move on. Your ear learns to dislike a slip before your eyes catch it.' },
      { say: 'To check your own work, find the word before と. Is it plain? If it is a noun or a な-adjective, is there a だ? Then check the reason: is it complete?' },
      {
        check: {
          ask: 'You think this restaurant is not cheap. Which is right?',
          replies: ['やすいと おもいます', 'やすくないですと おもいます', 'やすくないと おもいます'],
          right: 2,
          why: 'The plain negative of やすい is やすくない, and it goes before と. やすいと would mean you think it is cheap.',
        },
      },
      {
        lab: {
          title: 'Opinions over tea',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa wants your opinion about her tea and her sweets. Give each one a reason.',
          steps: [
            {
              do: 'Hear her question',
              ask: 'She asks “この おちゃは おいしいと おもいますか。” What is she asking?',
              replies: ['Do you think this tea is delicious?', 'Did you drink the tea?', 'Do you want tea?'],
              right: 0,
              why: 'おいしいと おもいますか asks for your opinion: do you think it is delicious?',
            },
            {
              do: 'Answer with a reason',
              ask: 'Which says “I think so. It is warm.”?',
              replies: ['おいしいですと おもいます。あたたかいから。', 'おいしいと おもいます。あたたかいですから。', 'おいしいだと おもいます。あたたかいです。'],
              right: 1,
              why: 'The plain おいしい goes before と, and the reason takes から. The others add です or だ in the wrong place.',
            },
            { do: 'Hear her opinion', see: 'She says “この おかしは あまいと おもいます。” She thinks the sweet is very sweet, and asks if you agree.' },
            {
              do: 'Disagree gently',
              ask: 'Which politely disagrees and says it is not sweet?',
              replies: ['わたしは あまくないと おもいます。', 'わたしは あまいでした。', 'あまいを おもいません。'],
              right: 0,
              why: 'あまくない is the plain negative of あまい. With と おもいます it is a soft way to disagree.',
            },
          ],
          record: 'Write two opinions about food or drink in Japanese, each with a reason.',
          after: 'You disagreed and kept the tea warm. That skill is worth more than any single word.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I think this café is quiet', accept: ['このカフェは しずかだと おもいます', 'この カフェは しずかだと おもいます', 'kono kafe wa shizuka da to omoimasu', 'カフェは しずかだと おもいます'], hint: 'kono kafe wa shizuka … to omoimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I think it was delicious', accept: ['おいしかったと おもいます', 'oishikatta to omoimasu'], hint: 'oishikatta …' } },
      {
        listen: {
          text: 'あしたは あめが ふると おもいます',
          ask: 'What does the speaker think?',
          replies: ['It will rain tomorrow', 'It rained yesterday', 'It will not rain tomorrow'],
          right: 0,
          why: 'ふる is plain present and ふると おもいます says I think it will rain.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three opinions about your day, a place or a food, each with a reason with から.',
          example: 'この カフェは しずかだと おもいます。ひとが すくないですから。',
        },
      },
      { say: 'Good. Opinions with reasons are the heart of any real conversation. Next time we practice comparing.' },
    ],
    recap: [
      'Before と: verbs and い-adjectives as they are; nouns and な-adjectives take だ; past and negative stay plain.',
      'Give a reason with から, and answer どうしてですか with it.',
      'Agree with わたしも そう おもいます; disagree with わたしは ちがうと おもいます plus a reason.',
      'Check your work: is the word before と plain, and is there a だ where needed?',
    ],
    words: [
      { term: 'しずか (shizuka)', means: 'quiet', say: 'shee-zoo-kah' },
      { term: 'むずかしい (muzukashii)', means: 'difficult', say: 'moo-zoo-kah-shee' },
      { term: 'すくない (sukunai)', means: 'few; little', say: 'soo-koo-nye' },
      { term: 'どうして (dōshite)', means: 'why', say: 'doh-shee-teh' },
      { term: 'ちがう (chigau)', means: 'to differ; to be wrong', say: 'chee-gah-oo' },
      { term: 'あたたかい (atatakai)', means: 'warm', say: 'ah-tah-tah-kye' },
      { term: 'あまい (amai)', means: 'sweet', say: 'ah-mye' },
      { term: 'おかし (okashi)', means: 'sweets; snacks', say: 'oh-kah-shee' },
      { term: 'カフェ (kafe)', means: 'café', say: 'kah-feh' },
    ],
    homework: {
      deed: 'Write and say six opinions with reasons about your own town',
      how: '1. Pick six things from your own life: a café, a park, a class, a movie, a store, a bus line. 2. For each, write one opinion with と おもいます and one reason with から. 3. Check the word before と is plain, and that nouns and な-adjectives have だ. 4. Say all six aloud and record them on your phone. 5. Keep the page and the recording.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jpn202-7',
    title: 'Practice: comparing two things, and picking the best',
    minutes: 13,
    goals: [
      'Compare two things with より and の ほうが, using real prices and times',
      'Ask and answer どちらが, and name the best of three or more with いちばん',
      'Spot the reversed comparison, the most common slip',
    ],
    steps: [
      {
        say: 'Comparing is how you make a choice, and choices fill ordinary life: two lunches, two trains, two phones. Today we practice with real numbers.',
        board: {
          title: 'JPN 202 · Practice: comparing',
          lines: [
            'A は B より ～です — A is more … than B',
            'A の ほうが ～です — A is more …',
            'どちらが ～ですか — Which is more …?',
            'みせの なかで どこが いちばん ～ですか',
          ],
        },
      },
      {
        say: 'Worked case. Shop A sells lunch for 600 yen. Shop B sells it for 900 yen. Say it two ways. A は B より やすいです. And Aの ほうが やすいです.',
        board: {
          title: 'Two shops, two ways',
          lines: [
            'A: ろっぴゃくえん  ·  B: きゅうひゃくえん',
            'A は B より やすいです。',
            'B は A より たかいです。',
            'A の ほうが やすいです。',
          ],
        },
      },
      { say: 'Say the thing you are describing first, then より, then the other thing, then the adjective. The thing before は is the winner.' },
      { phrase: { text: 'この みせは あの みせより やすいです', say: 'kono mise wa ano mise yori yasui desu · koh-noh mee-seh wah ah-noh mee-seh yoh-ree yah-soo-ee dess', means: 'This shop is cheaper than that shop' } },
      { speak: { text: 'この みせの ほうが やすいです', say: 'kono mise no hō ga yasui desu · koh-noh mee-seh noh hoh gah yah-soo-ee dess', means: 'This shop is cheaper' } },
      { say: 'Both patterns mean the same. より is easy when you name both things, and の ほうが is easy when the other thing is obvious.' },
      {
        check: {
          ask: 'Shop A is 600 yen, Shop B is 900 yen. Which is true?',
          replies: ['Aは Bより たかいです', 'Bは Aより たかいです', 'Aの ほうが たかいです'],
          right: 1,
          why: 'The thing before は is the one described, and 900 yen is more expensive: B は A より たかい. The others reverse it.',
        },
      },
      { say: 'You may drop the loser when it is obvious. Asked about today’s lunch, just say こちらの ほうが やすいです. Context fills in the rest.' },
      { say: 'To ask, use どちらが: ふたつの なかで どちらが やすいですか. To answer, give the winner with の ほうが. The question word どちら means “which of the two”.' },
      { phrase: { text: 'どちらが やすいですか', say: 'dochira ga yasui desu ka · doh-chee-rah gah yah-soo-ee dess kah', means: 'Which one is cheaper?' } },
      { speak: { text: 'どちらも おなじです', say: 'dochira mo onaji desu · doh-chee-rah moh oh-nah-jee dess', means: 'Both are the same' } },
      {
        say: 'For three or more, use なかで and いちばん. “Of the three shops, which is the cheapest?” is みっつの みせの なかで どこが いちばん やすいですか.',
        board: {
          title: 'The best of three',
          lines: [
            'みっつの なかで どれが いちばん やすいですか。',
            'この みせが いちばん やすいです。',
            'いちばん = the most',
            'なかで = among, out of',
          ],
        },
      },
      { say: 'Use どれ for things, どこ for places, だれ for people. The last piece is いちばん, which goes right before the adjective.' },
      { phrase: { text: 'どれが いちばん おいしいですか', say: 'dore ga ichiban oishii desu ka · doh-reh gah ee-chee-bahn oy-shee dess kah', means: 'Which is the tastiest?' } },
      { speak: { text: 'これが いちばん おいしいです', say: 'kore ga ichiban oishii desu · koh-reh gah ee-chee-bahn oy-shee dess', means: 'This is the tastiest' } },
      {
        say: 'Two small words help. ずっと means “much more”: ずっと やすいです. すこし means “a little”: すこし たかいです. They go before the adjective.',
        board: {
          title: 'How much more?',
          lines: [
            'ずっと やすいです — much cheaper',
            'すこし たかいです — a little pricier',
            'もっと やすいのが ほしいです — I want a cheaper one',
          ],
        },
      },
      { say: 'These small words make a sentence sound like a person. Prices and minutes are the best practice, because you can check the numbers.' },
      { phrase: { text: 'ずっと やすいです', say: 'zutto yasui desu · zoot-toh yah-soo-ee dess', means: 'It is much cheaper' } },
      {
        check: {
          ask: 'Of the three phones, the first is the cheapest. Which says so?',
          replies: ['みっつの なかで いちばん たかいです', 'みっつの なかで どちらが やすいです', 'みっつの なかで いちばん やすいです'],
          right: 2,
          why: 'いちばん やすい is “the cheapest”. たかい means expensive, and どちらが is the question word for two things.',
        },
      },
      { say: 'The usual slip is a reversed comparison. Before you speak, ask yourself: which one is the answer? Put that one before は, or before の ほうが.' },
      {
        lab: {
          title: 'Three books at the stall',
          at: 2,
          intro: 'Come to the bookstall. Ren has three comics, priced five hundred, eight hundred and twelve hundred yen. Compare them with him.',
          steps: [
            { do: 'Read the price tags', see: 'The first is ごひゃくえん, the second はっぴゃくえん, the third せんにひゃくえん. Five hundred, eight hundred, twelve hundred yen.' },
            {
              do: 'Compare the first two',
              ask: 'Which is true of the first and second?',
              replies: ['ふたつめは ひとつめより やすいです。', 'ひとつめは ふたつめより やすいです。', 'ひとつめの ほうが たかいです。'],
              right: 1,
              why: 'Five hundred is less than eight hundred, so the first is cheaper: ひとつめは ふたつめより やすい.',
            },
            {
              do: 'Ask about all three',
              ask: 'Which asks which of the three is the most expensive?',
              replies: ['みっつの なかで どれが いちばん たかいですか。', 'みっつの なかで どちらが やすいですか。', 'みっつは たかいですか。'],
              right: 0,
              why: 'なかで, a question word with が, then いちばん and the adjective.',
            },
            {
              do: 'Hear Ren’s answer',
              ask: 'Ren says “みっつめが いちばん たかいです。” Which one is it?',
              replies: ['The 500-yen one', 'The 800-yen one', 'The 1200-yen one'],
              right: 2,
              why: 'みっつめ is the third one, and the third costs twelve hundred yen.',
            },
          ],
          record: 'Write two comparison sentences of your own, with prices if you can, and one question with いちばん.',
          after: 'Numbers make comparing easy to check: if the prices say it, the sentence must say it too.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): This shop is cheaper than that shop', accept: ['この みせは あの みせより やすいです', 'kono mise wa ano mise yori yasui desu'], hint: 'kono mise wa … yori …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Which one is the tastiest?', accept: ['どれが いちばん おいしいですか', 'dore ga ichiban oishii desu ka'], hint: 'dore ga ichiban …' } },
      {
        listen: {
          text: 'この みせの ほうが ずっと やすいです',
          ask: 'What does the speaker say about the shop?',
          replies: ['It is much cheaper', 'It is a little more expensive', 'It is the same'],
          right: 0,
          why: 'ずっと means much more, and やすい is cheap: this shop is much cheaper.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Compare two real things you use, such as two phones, two cafés or two bus lines. Write two sentences and one question.',
          example: 'この カフェの ほうが しずかです。みっつの なかで どこが いちばん やすいですか。',
        },
      },
      { say: 'Now you can compare in the way people really do: two things, then the best of many. Next we practice plans and ifs.' },
    ],
    recap: [
      'A は B より adjective: the thing before は is the one described. A の ほうが says the same from the winner’s side.',
      'Ask どちらが for two things; for three or more, use なかで, どれ/どこ/だれ が, and いちばん.',
      'ずっと is “much more”; すこし is “a little”.',
      'Before you speak, ask which one is the answer, and put that one first.',
    ],
    words: [
      { term: 'ごひゃくえん (gohyaku en)', means: '500 yen', say: 'goh-hyah-koo en' },
      { term: 'ろっぴゃくえん (roppyaku en)', means: '600 yen', say: 'rohp-pyah-koo en' },
      { term: 'はっぴゃくえん (happyaku en)', means: '800 yen', say: 'hahp-pyah-koo en' },
      { term: 'きゅうひゃくえん (kyūhyaku en)', means: '900 yen', say: 'kyoo-hyah-koo en' },
      { term: 'せんにひゃくえん (sen nihyaku en)', means: '1,200 yen', say: 'sen nee-hyah-koo en' },
      { term: 'どちら (dochira)', means: 'which (of two)', say: 'doh-chee-rah' },
      { term: 'どれ (dore)', means: 'which (of three or more)', say: 'doh-reh' },
      { term: 'いちばん (ichiban)', means: 'the most; number one', say: 'ee-chee-bahn' },
      { term: 'ずっと (zutto)', means: 'much more', say: 'zoot-toh' },
      { term: 'すこし (sukoshi)', means: 'a little', say: 'soo-koh-shee' },
    ],
    homework: {
      deed: 'Compare three real things from your life, in Japanese',
      how: '1. Choose three real things, such as three lunch places, phones or bus routes, and note one number for each (a price, minutes, or a rating). 2. Write two comparisons with より and one with の ほうが. 3. Write one question with いちばん and its answer. 4. Check each sentence against your numbers: is the winner before は? 5. Say all four aloud and keep the page.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jpn202-8',
    title: 'Practice: plans, ifs and the slips that trip people up',
    minutes: 13,
    goals: [
      'Build the たら form quickly from the plain past, for verbs and adjectives',
      'Tell つもり (your intention) from よてい (a fixed schedule)',
      'Chain a plan and an if, and check your own work',
    ],
    steps: [
      {
        say: 'This is the last practice lesson. Plans and ifs have one real trick: the たら form. If you know the plain past, you know たら. Let us make it automatic.',
        board: {
          title: 'JPN 202 · Practice: plans and ifs',
          lines: [
            'plain past + ら = たら',
            'のむ → のんだ → のんだら',
            'たべる → たべた → たべたら',
            'あした いく つもりです。',
          ],
        },
      },
      {
        say: 'Here is a drill. First make the plain past, which you know from unit one of last class. Then add ら. Say each one aloud before you read the next.',
        board: {
          title: 'Verb → たら',
          lines: [
            'いく → いったら  ·  かう → かったら',
            'のむ → のんだら  ·  みる → みたら',
            'たべる → たべたら  ·  する → したら',
            'くる → きたら  ·  かえる → かえったら',
          ],
        },
      },
      { say: 'Two verbs to watch. くる becomes きたら, not くたら, and する becomes したら. These two are irregular, just as they were in the past tense.' },
      { phrase: { text: 'きたら、でんわして ください', say: 'kitara, denwa shite kudasai · kee-tah-rah, den-wah shee-teh koo-dah-sye', means: 'When you arrive, please call me' } },
      { say: 'い-adjectives change to the past and add ら: やすい, やすかった, やすかったら. Nouns and な-adjectives use だった: ひまだったら.' },
      { phrase: { text: 'やすかったら、かいます', say: 'yasukattara, kaimasu · yah-soo-kaht-tah-rah, kye-mahss', means: 'If it is cheap, I will buy it' } },
      { speak: { text: 'ひまだったら、あいましょう', say: 'hima dattara, aimashō · hee-mah daht-tah-rah, ah-ee-mah-shoh', means: 'If you are free, let’s meet' } },
      {
        check: {
          ask: 'What is the たら form of のむ, “to drink”?',
          replies: ['のんだら', 'のむたら', 'のみたら'],
          right: 0,
          why: 'のむ becomes のんだ in the plain past, and ら makes のんだら. The other two are not forms of Japanese.',
        },
      },
      { say: 'Now two tricky words. つもり is what you have decided in your own mind. よてい is what is already arranged: a ticket, a booking, a meeting.' },
      {
        say: 'Both follow the plain present. Compare: らいしゅう いく つもりです, “I intend to go next week”. らいしゅう いく よていです, “I am scheduled to go”.',
        board: {
          title: 'つもり or よてい?',
          lines: [
            'べんきょうする つもりです。 (my own plan)',
            'ともだちに あう よていです。 (arranged)',
            'いかない つもりです。 (intend not to)',
            'よていは ありません。 (no plans)',
          ],
        },
      },
      { say: 'With a negative, the two part ways. “I do not plan to go” is いかない つもりです, but “I have no plans” is よていは ありません.' },
      { phrase: { text: 'ともだちに あう よていです', say: 'tomodachi ni au yotei desu · toh-moh-dah-chee nee ah-oo yoh-teh dess', means: 'I am scheduled to meet a friend' } },
      { speak: { text: 'うちで べんきょうする つもりです', say: 'uchi de benkyō suru tsumori desu · oo-chee deh ben-kyoh soo-roo tsoh-moh-ree dess', means: 'I intend to study at home' } },
      {
        check: {
          ask: 'You bought a train ticket for Friday. Which fits best?',
          replies: ['きんようびに いく よていです', 'きんようびに いきました つもりです', 'きんようびに いったらです'],
          right: 0,
          why: 'A ticket means it is arranged, so よていです after the plain present. つもり and たら do not fit here.',
        },
      },
      {
        say: 'The slips I see most: ます before つもり, the wrong adjective ending before ら, and a noun or な-adjective with no だった before ら. Watch for these three.',
        board: {
          title: 'Three common slips',
          lines: [
            '× いきます つもりです → ○ いく つもりです',
            '× やすいたら → ○ やすかったら',
            '× ひまたら → ○ ひまだったら',
          ],
        },
      },
      { say: 'Most of these slips come from rushing. Go one small step at a time: say the plain past first, then add ら. It takes two seconds and saves the sentence.' },
      { say: 'Now chain them. A plan with an if: あめが ふったら、うちに いる つもりです. If it rains, I intend to stay home. Short, useful and natural.' },
      { phrase: { text: 'あめが ふったら、うちに います', say: 'ame ga futtara, uchi ni imasu · ah-meh gah foot-tah-rah, oo-chee nee ee-mahss', means: 'If it rains, I will stay home' } },
      { speak: { text: 'しごとが おわったら、でんわします', say: 'shigoto ga owattara, denwa shimasu · shee-goh-toh gah oh-waht-tah-rah, den-wah shee-mahss', means: 'When work is over, I will call' } },
      {
        check: {
          ask: 'Which means “If it is cheap, I intend to buy it”?',
          replies: ['やすいたら、かう つもりです', 'やすかったら、かう つもりです', 'やすいです、かいました つもりです'],
          right: 1,
          why: 'An い-adjective makes ら from its plain past: やすかったら. Then plain かう before つもりです.',
        },
      },
      { say: 'To check your work, circle the word before ら and check it is a plain past. Then check that the word before つもり or よてい is plain present.' },
      {
        lab: {
          title: 'A day trip with conditions',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa is planning a day trip for Saturday, with a plan for good weather and for bad. Listen for the ifs.',
          steps: [
            {
              do: 'Hear the plan',
              ask: 'She says “どようびは てんきが よかったら、こうえんに いく つもりです。” What is the plan?',
              replies: ['Go to the park if the weather is good', 'Stay home if it rains', 'Go to the park yesterday'],
              right: 0,
              why: 'よかったら is “if it is good” (the たら of いい), and いく つもりです is the plan.',
            },
            { do: 'Hear her rain plan', see: 'She says “あめが ふったら、うちで ほんを よむ つもりです。” If it rains, she intends to read at home.' },
            {
              do: 'Ask about her schedule',
              ask: 'Which asks “Do you have plans on Sunday?”',
              replies: ['にちようびに よていが ありますか。', 'にちようびに よていでしたか。', 'にちようびの つもりですか。'],
              right: 0,
              why: 'よていが ありますか is the question for plans.',
            },
            {
              do: 'Say your own plan',
              ask: 'Which says “If I am free, I intend to go”?',
              replies: ['ひまだったら、いく つもりです。', 'ひまたら、いきます つもりです。', 'ひまでしたら、いったです。'],
              right: 0,
              why: 'ひま is a な-adjective, so ひまだったら, and plain いく before つもりです.',
            },
          ],
          record: 'Write two plans with たら in Japanese, one for good weather and one for bad.',
          after: 'A plan for good weather and bad: that is what makes a plan something you can really keep.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): If it rains, I intend to stay home', accept: ['あめが ふったら、うちに いる つもりです', 'あめが ふったら うちに いる つもりです', 'ame ga futtara, uchi ni iru tsumori desu'], hint: 'ame ga futtara, … tsumori desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am scheduled to meet a friend', accept: ['ともだちに あう よていです', 'tomodachi ni au yotei desu'], hint: 'tomodachi ni … yotei desu' } },
      {
        listen: {
          text: 'ひまだったら、いっしょに いきませんか',
          ask: 'What is the speaker doing?',
          replies: ['Inviting you, if you are free', 'Refusing a plan', 'Saying he was busy'],
          right: 0,
          why: 'ひまだったら is “if you are free”, and いきませんか invites.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one plan with つもり, one with よてい and one plan with an if, all about this week.',
          example: 'しごとが おわったら、うちに かえる つもりです。 どようびに ともだちに あう よていです。',
        },
      },
      { say: 'That is the whole practice unit. You have invitations, opinions, comparisons and plans. Next, we use them at work.' },
    ],
    recap: [
      'たら is the plain past plus ら: のんだら, やすかったら, ひまだったら.',
      'つもり is your own intention; よてい is an arrangement. Both follow the plain present.',
      'Typical slips: ます before つもり, やすいたら, and ひまたら.',
      'A plan and an if chain naturally: あめが ふったら、うちに いる つもりです。',
    ],
    words: [
      { term: 'てんき (tenki)', means: 'weather', say: 'ten-kee' },
      { term: 'こうえん (kōen)', means: 'park', say: 'koh-en' },
      { term: 'ほん (hon)', means: 'book', say: 'hohn' },
      { term: 'よむ (yomu)', means: 'to read', say: 'yoh-moo' },
      { term: 'ねる (neru)', means: 'to sleep', say: 'neh-roo' },
      { term: 'いい (ii)', means: 'good (たら form: よかったら)', say: 'ee' },
      { term: 'よかったら (yokattara)', means: 'if you like; if it is good', say: 'yoh-kaht-tah-rah' },
      { term: 'うち (uchi)', means: 'home; house', say: 'oo-chee' },
    ],
    homework: {
      deed: 'Write a week of plans with ifs, and check each one',
      how: '1. Write seven plans for the coming week, one for each day. Use つもり for your own plans and よてい for fixed ones. 2. Give at least three of them an if with たら (rain, free time, work finished). 3. Under each, write the plain past you used for たら. 4. Say all seven aloud and record them. 5. Keep the page and the recording.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jpn202-9',
    title: 'At work: asking a colleague for a meeting',
    minutes: 13,
    goals: [
      'Write a short, polite meeting request in Japanese: greeting, ask, time and close',
      'Name the day, the time and the time zone so nothing is mixed up',
      'Follow the small standards of a work message that every reader notices',
    ],
    steps: [
      {
        say: 'Unit three is the work itself, one real case a lesson. Case one: you need thirty minutes with a colleague, and you write to ask.',
        board: {
          title: 'JPN 202 · At work: a meeting request',
          lines: [
            'たなかさん、おつかれさまです。',
            'らいしゅうの もくようびに かいぎを しませんか。',
            'ごぜん じゅうじは どうですか。',
            'よろしく おねがいします。',
          ],
        },
      },
      { say: 'Most meetings start as a message: email, Slack or Teams. Once the time is agreed, you send an invite from Google Calendar or Outlook.' },
      {
        say: 'A short work message has four parts. A subject line if it is email, a greeting, the ask, and a close. Each part is a line or two. Nothing more.',
        board: {
          title: 'Four parts of a work message',
          lines: [
            'けんめい — subject: かいぎの おねがい',
            'あいさつ — greeting: おつかれさまです。',
            'ほんぶん — the ask: day, time, topic',
            'むすび — close: よろしく おねがいします。',
          ],
        },
      },
      { phrase: { text: 'かいぎの おねがい', say: 'kaigi no onegai · kye-gee noh oh-neh-gye', means: 'Meeting request (a subject line)' } },
      { say: 'Start with the name and さん: たなかさん. Always add さん to a colleague’s name, and never to your own. A bare name sounds cold, or rude.' },
      { phrase: { text: 'たなかさん、おつかれさまです', say: 'Tanaka-san, otsukaresama desu · tah-nah-kah-sahn, oh-tsoo-kah-reh-sah-mah dess', means: 'Hello, Mr. Tanaka (at work)' } },
      { say: 'おつかれさまです is the everyday greeting between colleagues. It nods to the effort of work. You say it in messages and when you pass in the hall.' },
      { say: 'Then the ask. Put the day, the time and the reason in it, so the reader can say yes in one word. Use ませんか, the soft invitation from unit one.' },
      { phrase: { text: 'もくようびに かいぎを しませんか', say: 'mokuyōbi ni kaigi o shimasen ka · moh-koo-yoh-bee nee kye-gee oh shee-mah-sen kah', means: 'Shall we have a meeting on Thursday?' } },
      { speak: { text: 'ごぜん じゅうじは どうですか', say: 'gozen jūji wa dō desu ka · goh-zen joo-jee wah doh dess kah', means: 'How about 10 a.m.?' } },
      {
        check: {
          ask: 'Which is a complete, clear ask for a meeting?',
          replies: ['かいぎを しませんか。', 'らいしゅうの もくようびの ごぜん じゅうじに、かいぎを しませんか。', 'いつですか。'],
          right: 1,
          why: 'It has the day, the time and the topic, so the reader can answer at once. The first has no time, and the third asks nothing clear.',
        },
      },
      {
        say: 'Time words come before the hour. ごぜん is a.m., ごご is p.m. So ごご さんじ is three in the afternoon. Say the day too, so no one mixes up the week.',
        board: {
          title: 'Time words',
          lines: [
            'ごぜん じゅうじ — 10 a.m.',
            'ごご さんじ — 3 p.m.',
            'もくようびの ごご さんじ — Thursday, 3 p.m.',
          ],
        },
      },
      { say: 'Time zones matter when someone is far away. Japan keeps one zone all year, Japan Standard Time: nine hours ahead of UTC, with no daylight saving.' },
      { say: 'So say whose time you mean, such as “3 p.m. Japan time”. A calendar invite helps: it shows each person the time in their own zone.' },
      { speak: { text: 'ごご さんじは どうですか', say: 'gogo sanji wa dō desu ka · goh-goh sahn-jee wah doh dess kah', means: 'How about 3 p.m.?' } },
      { say: 'When Tanaka-san answers, you confirm. If he says きんようびは どうですか, you can reply ええ、きんようびに おねがいします, “Yes, Friday, please”.' },
      { speak: { text: 'ええ、きんようびに おねがいします', say: 'ee, kinyōbi ni onegai shimasu · eh-eh, keen-yoh-bee nee oh-neh-gye shee-mahss', means: 'Yes, Friday, please' } },
      { phrase: { text: 'よろしく おねがいします', say: 'yoroshiku onegai shimasu · yoh-roh-shee-koo oh-neh-gye shee-mahss', means: 'Thank you in advance; I look forward to working with you' } },
      {
        say: 'The standards are simple, and every reader notices them. Use さん. Give the day and time. Answer within a working day. Confirm in writing.',
        board: {
          title: 'Standards of a work message',
          lines: [
            'Name + さん, always',
            'Day, time and reason in the ask',
            'Reply within one working day',
            'Confirm the final time in writing',
          ],
        },
      },
      {
        check: {
          ask: 'A colleague writes きんようびは どうですか. Friday suits you. Which reply is best?',
          replies: ['ええ、きんようびに おねがいします。', 'いいえ、ぜひ。', 'きんようびに いきました。'],
          right: 0,
          why: 'ええ and おねがいします accept it clearly. いいえ、ぜひ mixes no and yes, and the last is in the past.',
        },
      },
      { say: 'Last, ethics. Respect their time: ask for a short meeting, say how long, and never move a time without saying so. Reliability builds trust.' },
      {
        lab: {
          title: 'Fix the blunt draft',
          at: 0,
          intro: 'Come to the demonstration table. A draft is lying there. It is blunt: no さん, no greeting, no time. Let us fix it together.',
          steps: [
            { do: 'Read the draft', see: 'It says “たなか、あした かいぎ しよう。” It names no time, and it reads like a note to a child or a close friend, not a colleague.' },
            {
              do: 'Fix the first line',
              ask: 'Which is the right greeting for a colleague?',
              replies: ['たなかさん、おつかれさまです。', 'たなか、おつかれ。', 'たなかさま、いきました。'],
              right: 0,
              why: 'Name plus さん plus おつかれさまです is the standard opening. The second is too casual for a work message.',
            },
            {
              do: 'Add the day and time',
              ask: 'Which asks for a meeting on Thursday at 10 a.m.?',
              replies: ['もくようびの ごご じゅうじに かいぎを しました。', 'もくようびの ごぜん じゅうじに かいぎを しませんか。', 'ごぜん もくようびに じゅうじ かいぎ。'],
              right: 1,
              why: 'ごぜん is a.m., and ませんか is the polite ask. The first is in the past and says p.m.',
            },
            {
              do: 'Close the message',
              ask: 'Which closes it properly?',
              replies: ['さようなら。', 'ごめん。', 'よろしく おねがいします。'],
              right: 2,
              why: 'よろしく おねがいします is the standard polite close for a request.',
            },
          ],
          record: 'Write a three-line meeting request to a real or imagined colleague, with the day and time.',
          after: 'That is a message an employer would recognize: short, polite and easy to answer.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Hello, Mr. Tanaka (at work)', accept: ['たなかさん、おつかれさまです', 'たなかさん おつかれさまです', 'tanaka-san, otsukaresama desu', 'tanakasan otsukaresama desu'], hint: 'tanaka-san, otsukare…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Shall we have a meeting next Thursday?', accept: ['らいしゅうの もくようびに かいぎを しませんか', 'raishū no mokuyōbi ni kaigi o shimasen ka', 'raishuu no mokuyoubi ni kaigi o shimasen ka'], hint: 'raishū no … ni kaigi o …masen ka' } },
      {
        listen: {
          text: 'ごご さんじは どうですか',
          ask: 'What does the speaker suggest?',
          replies: ['3 p.m.', '3 a.m.', 'Thursday'],
          right: 0,
          why: 'ごご is p.m., and さんじ is three o’clock: how about 3 p.m.?',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four parts of a meeting request to a real or imagined colleague: subject, greeting, ask and close.',
          example: 'かいぎの おねがい。 たなかさん、おつかれさまです。 らいしゅうの もくようびに かいぎを しませんか。 よろしく おねがいします。',
        },
      },
      { say: 'That is a real work message. Next time you will give an opinion in the meeting itself.' },
    ],
    recap: [
      'A work message has a subject, a greeting, the ask and a close; each is a line or two.',
      'Name plus さん, always; おつかれさまです greets; よろしく おねがいします closes.',
      'Give the day, the time (ごぜん or ごご) and the reason, and name the time zone when it matters.',
      'Reply within a working day, confirm in writing, and respect the other person’s time.',
    ],
    words: [
      { term: 'かいぎ (kaigi)', means: 'meeting', say: 'kye-gee' },
      { term: 'ごぜん (gozen)', means: 'a.m.; morning', say: 'goh-zen' },
      { term: 'ごご (gogo)', means: 'p.m.; afternoon', say: 'goh-goh' },
      { term: 'さんじ (sanji)', means: 'three o’clock', say: 'sahn-jee' },
      { term: 'さん (san)', means: 'Mr., Ms. (after a name)', say: 'sahn' },
      { term: 'おつかれさまです (otsukaresama desu)', means: 'hello; thanks for your work (colleagues)', say: 'oh-tsoo-kah-reh-sah-mah dess' },
      { term: 'おねがい (onegai)', means: 'request; favor', say: 'oh-neh-gye' },
      { term: 'けんめい (kenmei)', means: 'subject line', say: 'ken-may' },
      { term: 'メール (mēru)', means: 'email', say: 'meh-roo' },
    ],
    homework: {
      deed: 'Write a Japanese meeting request: subject, greeting, ask and close',
      how: '1. Choose a real or imagined colleague and a short topic. 2. Write the four parts in Japanese: subject, greeting with さん, an ask with the day and time, and a close. 3. Add one line in English with the time zone. 4. Check it against the four standards on the board. 5. Read it aloud, and keep the page. Send it only to a real person who has agreed to read it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jpn202-10',
    title: 'At work: giving an opinion in a meeting',
    minutes: 13,
    goals: [
      'Give an opinion in a meeting: opinion first, then the reason',
      'Agree, or disagree politely, with a colleague’s idea',
      'Write the meeting’s result as a short note in Japanese',
    ],
    steps: [
      {
        say: 'Case two. The team is choosing between two plans, and your manager, Sato-san, asks what you think. You have one minute. Here is how to use it.',
        board: {
          title: 'JPN 202 · At work: an opinion',
          lines: [
            'さとうさん、どう おもいますか。',
            'プランいちの ほうが いいと おもいます。',
            'コストが やすいですから。',
            'たなかさんの いけんに さんせいです。',
          ],
        },
      },
      { say: 'Real meetings run on a short agenda sent ahead. Afterwards someone writes the notes, ぎじろく, in a shared document, with one line a decision.' },
      {
        say: 'A good answer has three parts, in this order: your opinion, the reason, and, if you like, a question back. Short and in order is what people remember.',
        board: {
          title: 'Opinion · reason · question',
          lines: [
            'プランいちの ほうが いいと おもいます。',
            'コストが やすいですから。',
            'さとうさんは どう おもいますか。',
          ],
        },
      },
      { phrase: { text: 'プランいちの ほうが いいと おもいます', say: 'puran ichi no hō ga ii to omoimasu · poo-rahn ee-chee noh hoh gah ee toh oh-moh-ee-mahss', means: 'I think Plan 1 is better' } },
      { speak: { text: 'コストが やすいですから', say: 'kosuto ga yasui desu kara · koh-soo-toh gah yah-soo-ee dess kah-rah', means: 'Because the cost is low' } },
      { say: 'The reason can come first, but opinion first is easier to follow. The listener knows where you are going, and the reason then has something to hold.' },
      {
        say: 'This is the comparison from practice with と おもいます on top. The soft ending is not weakness. It says: this is my view, open to talk.',
        board: {
          title: 'Why the soft ending?',
          lines: [
            'いいです — a flat claim',
            'いいと おもいます — my view',
            'たぶん いいと おもいます — my guess',
          ],
        },
      },
      { phrase: { text: 'たぶん はやいと おもいます', say: 'tabun hayai to omoimasu · tah-boon hah-ye toh oh-moh-ee-mahss', means: 'I think it is probably fast' } },
      { say: 'Keep it short. About thirty seconds is plenty, and a short answer with one clear reason is usually the one people remember afterward.' },
      {
        check: {
          ask: 'The manager asks どう おもいますか. Which is the best answer?',
          replies: ['プランいちが いいです。', 'プランいちの ほうが いいと おもいます。コストが やすいですから。', 'しりません。'],
          right: 1,
          why: 'It gives an opinion and a reason, and keeps the soft と おもいます. The first has no reason, and the last gives nothing.',
        },
      },
      { say: 'The word たぶん, “probably”, softens a guess. Use it when you are not sure: たぶん プランいちの ほうが はやいと おもいます.' },
      { phrase: { text: 'どう おもいますか', say: 'dō omoimasu ka · doh oh-moh-ee-mahss kah', means: 'What do you think?' } },
      { speak: { text: 'さとうさんは どう おもいますか', say: 'Satō-san wa dō omoimasu ka · sah-toh-sahn wah doh oh-moh-ee-mahss kah', means: 'What do you think, Mr. Sato?' } },
      { say: 'Now agreeing. When a colleague has a good idea, say so by name. の joins the person to the thing, like “Tanaka’s opinion”: たなかさんの いけん.' },
      { phrase: { text: 'たなかさんの いけんに さんせいです', say: 'Tanaka-san no iken ni sansei desu · tah-nah-kah-sahn noh ee-ken nee sahn-seh dess', means: 'I agree with Mr. Tanaka’s opinion' } },
      {
        say: 'When you disagree, agree first, then add でも, “but”, so the other person keeps face. In a formal meeting, ですが is a more careful “but”.',
        board: {
          title: 'Disagree politely',
          lines: [
            'いいと おもいます。',
            'でも、コストが たかいと おもいます。',
            'わたしは ちがうと おもいます。 (plain, but fine)',
            'いけんが あります。 — I have a thought.',
          ],
        },
      },
      { speak: { text: 'でも、たかいと おもいます', say: 'demo, takai to omoimasu · deh-moh, tah-kye toh oh-moh-ee-mahss', means: 'But I think it is expensive' } },
      {
        check: {
          ask: 'Which is the more polite way to raise a concern?',
          replies: ['ちがいます。', 'いいと おもいます。でも、コストが たかいと おもいます。', 'だめです。'],
          right: 1,
          why: 'It agrees first, then gives the concern with でも and と おもいます. A flat ちがいます or だめです shuts the door.',
        },
      },
      { say: 'After the meeting, write the result as a short note: the decision, the reason and who said it. Two lines are enough, and they stop misremembering.' },
      { say: 'The standards: be brief, give a reason, credit others, never interrupt, and ask when you are unsure. Those five habits get a person trusted fast.' },
      {
        lab: {
          title: 'Choosing the festival tea',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa and her helpers are choosing a tea for the festival, and they ask your opinion. Use the three parts.',
          steps: [
            {
              do: 'Hear the question',
              ask: 'She says “おちゃは どれが いいと おもいますか。” What is she asking?',
              replies: ['Which tea do you think is best?', 'Which tea did you drink?', 'Where is the tea?'],
              right: 0,
              why: 'どれが いいと おもいますか asks which one you think is good.',
            },
            {
              do: 'Give opinion and reason',
              ask: 'Which says “I think the green tea (りょくちゃ) is better, because it is cheap”?',
              replies: ['りょくちゃの ほうが いいと おもいます。やすいですから。', 'りょくちゃの ほうが いいでしたと おもいます。', 'りょくちゃは やすいと いいです。'],
              right: 0,
              why: 'Opinion with ほうが いいと おもいます, then the reason with から.',
            },
            { do: 'Hear a colleague differ', see: 'A helper says “むぎちゃの ほうが いいと おもいます。みんな すきですから。” He prefers barley tea, because everyone likes it.' },
            {
              do: 'Respond politely',
              ask: 'Which agrees first, then raises a small concern?',
              replies: ['いいと おもいます。でも、むぎちゃは すこし たかいと おもいます。', 'ちがいます。', 'いいでした。でも たかい。'],
              right: 0,
              why: 'Agree, then でも and your concern in the soft form.',
            },
          ],
          record: 'Write the decision as a two-line note: what was chosen and why.',
          after: 'You gave an opinion, heard another and stayed kind. That is what a good colleague does.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I think Plan 1 is better', accept: ['プランいちの ほうが いいと おもいます', 'プラン いちの ほうが いいと おもいます', 'puran ichi no hō ga ii to omoimasu', 'puran ichi no hou ga ii to omoimasu'], hint: 'puran ichi no hō ga …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I agree with Mr. Tanaka’s opinion', accept: ['たなかさんの いけんに さんせいです', 'tanaka-san no iken ni sansei desu', 'tanakasan no iken ni sansei desu'], hint: 'tanaka-san no iken ni …' } },
      {
        listen: {
          text: 'いいと おもいます。でも、コストが たかいと おもいます',
          ask: 'What does the speaker do?',
          replies: ['Agrees, then raises a concern', 'Refuses to speak', 'Asks the price'],
          right: 0,
          why: 'いいと おもいます agrees, and でも introduces the concern: the cost is high.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your one-minute answer to “Which do you choose, and why?”: opinion, reason, and a question back.',
          example: 'プランいちの ほうが いいと おもいます。コストが やすいですから。さとうさんは どう おもいますか。',
        },
      },
      { say: 'Opinion, reason, credit. That is the whole craft of speaking in a meeting. Next you will weigh two options and write a recommendation.' },
    ],
    recap: [
      'Answer in three parts: your opinion with と おもいます, the reason with から, and, if you like, a question back.',
      'Credit others by name: たなかさんの いけんに さんせいです。',
      'Disagree by agreeing first, then でも and your concern, in the soft form.',
      'Afterward, write a two-line note: the decision, the reason, and who said it.',
    ],
    words: [
      { term: 'プラン (puran)', means: 'plan', say: 'poo-rahn' },
      { term: 'コスト (kosuto)', means: 'cost', say: 'koh-soo-toh' },
      { term: 'いけん (iken)', means: 'opinion; view', say: 'ee-ken' },
      { term: 'さんせい (sansei)', means: 'agreement', say: 'sahn-seh' },
      { term: 'でも (demo)', means: 'but', say: 'deh-moh' },
      { term: 'たぶん (tabun)', means: 'probably', say: 'tah-boon' },
      { term: 'ぎじろく (gijiroku)', means: 'meeting notes; minutes', say: 'gee-jee-roh-koo' },
      { term: 'おちゃ (ocha)', means: 'tea', say: 'oh-chah' },
      { term: 'むぎちゃ (mugicha)', means: 'barley tea', say: 'moo-gee-chah' },
      { term: 'りょくちゃ (ryokucha)', means: 'green tea', say: 'ryoh-koo-chah' },
    ],
    homework: {
      deed: 'Write a one-minute meeting opinion in Japanese, and say it aloud',
      how: '1. Choose a real choice from your life, such as two study plans, two projects or two places for a group meal. 2. Write your answer in three parts: opinion with と おもいます, reason with から, and a question back. 3. Add one polite concern with でも. 4. Write a two-line note of the decision. 5. Say it aloud, record it on your phone, and keep both.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jpn202-11',
    title: 'At work: comparing two options and recommending one',
    minutes: 13,
    goals: [
      'Compare two options on the same facts: time, price and effort',
      'Write a three-line recommendation: the facts, your choice and the reason',
      'Check the numbers and say where they came from',
    ],
    steps: [
      {
        say: 'Case three. A client visits next month, and you must choose how she travels: a fast train or a cheaper one. You compare, then you recommend.',
        board: {
          title: 'JPN 202 · At work: a recommendation',
          lines: [
            'しんかんせんの ほうが はやいです。',
            'ふつうの でんしゃの ほうが やすいです。',
            'わたしは しんかんせんが いいと おもいます。',
            'かいぎが ありますから。',
          ],
        },
      },
      { say: 'The tools are ordinary: a transit app like Google Maps for times, and a table in Excel or Google Sheets to set the options side by side.' },
      {
        say: 'A fair comparison uses the same facts for both options: time, price, changes. Give the price for one and not the other, and it is no comparison.',
        board: {
          title: 'A comparison table (example numbers)',
          lines: [
            'A しんかんせん: にじかん・いちまんよんせんえん',
            'B ふつう: さんじかん・きゅうせんえん',
            'はやい: A  ·  やすい: B',
          ],
        },
      },
      { say: 'じかん means time, and with a counter it means hours: にじかん is two hours. かかります means “it takes”: にじかん かかります.' },
      { phrase: { text: 'にじかん かかります', say: 'nijikan kakarimasu · nee-jee-kahn kah-kah-ree-mahss', means: 'It takes two hours' } },
      { speak: { text: 'いちまんよんせんえんです', say: 'ichiman yonsen en desu · ee-chee-mahn yohn-sen en dess', means: 'It is 14,000 yen' } },
      {
        check: {
          ask: 'A takes 2 hours and B takes 3 hours. Which is true?',
          replies: ['Bの ほうが はやいです', 'Aの ほうが はやいです', 'Aの ほうが おそいです'],
          right: 1,
          why: 'Two hours is shorter than three, so A is faster: Aの ほうが はやい. おそい means slow.',
        },
      },
      { say: 'State each fact as a short comparison: しんかんせんの ほうが はやいです. ふつうの でんしゃの ほうが やすいです. One comparison, one fact.' },
      { phrase: { text: 'しんかんせんの ほうが はやいです', say: 'shinkansen no hō ga hayai desu · sheen-kahn-sen noh hoh gah hah-ye dess', means: 'The bullet train is faster' } },
      { phrase: { text: 'どちらが はやいですか', say: 'dochira ga hayai desu ka · doh-chee-rah gah hah-ye dess kah', means: 'Which is faster?' } },
      { phrase: { text: 'ねだんは いくらですか', say: 'nedan wa ikura desu ka · neh-dahn wah ee-koo-rah dess kah', means: 'How much is the price?' } },
      { say: 'Notice that A and B are only labels here. In real life, name them: しんかんせん and ふつう. A table with names is easier for others to read.' },
      { say: 'Be fair to both sides. Say what the cheaper option does well before you choose the faster one. It shows the reader you looked at both.' },
      { speak: { text: 'しんかんせんが いいと おもいます', say: 'shinkansen ga ii to omoimasu · sheen-kahn-sen gah ee toh oh-moh-ee-mahss', means: 'I think the bullet train is best' } },
      { speak: { text: 'ふつうの でんしゃの ほうが やすいです', say: 'futsū no densha no hō ga yasui desu · foo-tsoo noh den-shah noh hoh gah yah-soo-ee dess', means: 'The local train is cheaper' } },
      { say: 'Then the decision. Your choice goes in the soft form: わたしは しんかんせんが いいと おもいます. And the reason follows: かいぎが ありますから.' },
      {
        say: 'A good recommendation is three lines: the facts, your choice, the reason. The reader can say yes or no in a moment, and the choice is still theirs.',
        board: {
          title: 'Three lines',
          lines: [
            '1 しんかんせんの ほうが はやいです。',
            '  ふつうの でんしゃの ほうが やすいです。',
            '2 わたしは しんかんせんが いいと おもいます。',
            '3 かいぎが ありますから。',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best last line of a recommendation?',
          replies: ['しんかんせんです。', 'わたしは しんかんせんが いいと おもいます。かいぎが ありますから。', 'ふつうの でんしゃでした。'],
          right: 1,
          why: 'It states your choice softly and gives the reason. The first gives no reason, and the third is in the past.',
        },
      },
      {
        say: 'Standards: say where the numbers came from and the date you looked, since fares change, and recheck them before you book.',
        board: {
          title: 'Standards for a recommendation',
          lines: [
            'Same facts for both options',
            'Note the source and the date of the numbers',
            'Recheck before you book',
            'Spend only the budget you were given',
          ],
        },
      },
      { say: 'That last line is ethics. When you choose with someone else’s money, stay within the approved budget. If a better option costs more, ask first.' },
      {
        lab: {
          title: 'Two trains at the bookstall',
          at: 2,
          intro: 'Come to the bookstall. Ren keeps train timetables for sale. We will compare two trains for a visitor, and write the recommendation.',
          steps: [
            { do: 'Read the two timetable cards', see: 'Train A: two hours, fourteen thousand yen. Train B: three hours, nine thousand yen. These are example numbers.' },
            {
              do: 'Compare the time',
              ask: 'Which says A is faster?',
              replies: ['Bの ほうが はやいです。', 'Aの ほうが はやいです。', 'Aは Bより おそいです。'],
              right: 1,
              why: 'Two hours beats three: Aの ほうが はやい. おそい means slow, so the third reverses it.',
            },
            {
              do: 'Compare the price',
              ask: 'Which says B is cheaper?',
              replies: ['Aの ほうが やすいです。', 'Bは Aより たかいです。', 'Bの ほうが やすいです。'],
              right: 2,
              why: 'Nine thousand is less than fourteen thousand, so Bの ほうが やすい.',
            },
            {
              do: 'Write your recommendation',
              ask: 'The meeting is at noon, so you cannot be late. Which is the best recommendation?',
              replies: ['わたしは Aが いいと おもいます。かいぎが ありますから。', 'わたしは Bが いいでした。', 'Aの ほうが やすいと おもいます。'],
              right: 0,
              why: 'A is the fast one, and the meeting is the reason. The third states a false fact, since A is the expensive one.',
            },
          ],
          record: 'Write a three-line recommendation of your own: the facts, your choice and the reason.',
          after: 'Facts, choice, reason: three lines that a busy person can act on.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): The bullet train is faster', accept: ['しんかんせんの ほうが はやいです', 'shinkansen no hō ga hayai desu', 'shinkansen no hou ga hayai desu'], hint: 'shinkansen no hō ga …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): It takes two hours', accept: ['にじかん かかります', 'nijikan kakarimasu'], hint: 'nijikan …' } },
      {
        listen: {
          text: 'ふつうの でんしゃの ほうが やすいです',
          ask: 'What does the speaker say?',
          replies: ['The local train is cheaper', 'The local train is faster', 'The local train is late'],
          right: 0,
          why: 'やすい means cheap, and の ほうが marks the winner: the local train.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the facts of two real options you are weighing, then your choice and the reason, in three lines.',
          example: 'A の ほうが はやいです。B の ほうが やすいです。わたしは B が いいと おもいます。じかんが ありますから。',
        },
      },
      { say: 'Weighing, choosing, explaining: that is a skill in any language. Next you will hand off a plan to a colleague.' },
    ],
    recap: [
      'Compare options on the same facts: time, price and effort.',
      'Say each fact as a short comparison: Aの ほうが はやいです。 Bの ほうが やすいです。',
      'A recommendation has three lines: the facts, your choice with と おもいます, and the reason with から.',
      'Note where the numbers came from and the date, recheck before booking, and stay inside the budget.',
    ],
    words: [
      { term: 'しんかんせん (shinkansen)', means: 'bullet train', say: 'sheen-kahn-sen' },
      { term: 'でんしゃ (densha)', means: 'train', say: 'den-shah' },
      { term: 'ふつう (futsū)', means: 'ordinary; local', say: 'foo-tsoo' },
      { term: 'はやい (hayai)', means: 'fast; early', say: 'hah-ye' },
      { term: 'おそい (osoi)', means: 'slow; late', say: 'oh-soy' },
      { term: 'じかん (jikan)', means: 'time; hours', say: 'jee-kahn' },
      { term: 'かかります (kakarimasu)', means: 'it takes (time or money)', say: 'kah-kah-ree-mahss' },
      { term: 'いちまん (ichiman)', means: 'ten thousand', say: 'ee-chee-mahn' },
      { term: 'ねだん (nedan)', means: 'price', say: 'neh-dahn' },
    ],
    homework: {
      deed: 'Compare two real options in a table and write a recommendation',
      how: '1. Pick a real choice: two ways to get somewhere, two phones or two study spots. 2. Make a small table in Google Sheets or on paper with the same three facts for each, and note the source and the date. 3. Write three lines in Japanese: the facts, your choice with と おもいます, and the reason with から. 4. Check that each fact in your sentences matches your table. 5. Keep the table and the page.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jpn202-12',
    title: 'At work: a handoff note with plans and ifs',
    minutes: 13,
    goals: [
      'Write a short handoff note: what is scheduled, what you intend and what to do if',
      'Use よてい, つもり and たら with ください to give clear instructions',
      'Write a two-line out-of-office reply in Japanese',
    ],
    steps: [
      {
        say: 'Case four. You will be away next week and a colleague will cover. You leave a handoff note so nothing falls through.',
        board: {
          title: 'JPN 202 · At work: a handoff',
          lines: [
            'らいしゅうは しゅっちょうする よていです。',
            'しごとが おわったら、メールします。',
            'もんだいが あったら、れんらくして ください。',
            'おきゃくさんが きたら、でんわして ください。',
          ],
        },
      },
      { say: 'The tools are plain: a handoff note in a shared document, an out-of-office reply in your email, a shared calendar and a task list.' },
      {
        say: 'A handoff note has three kinds of lines: what is fixed, what you intend, and what to do if something happens. Each has its own form.',
        board: {
          title: 'Three kinds of line',
          lines: [
            'Fixed — よていです: しゅっちょうする よていです。',
            'Intended — つもりです: メールする つもりです。',
            'If — たら: もんだいが あったら、～',
          ],
        },
      },
      { phrase: { text: 'らいしゅうは しゅっちょうする よていです', say: 'raishū wa shutchō suru yotei desu · rye-shoo wah shoot-choh soo-roo yoh-teh dess', means: 'Next week I am scheduled to be on a business trip' } },
      { say: 'しゅっちょう is a business trip. It is a noun plus する, so しゅっちょうする is “to go on a trip”. Because the trip is booked, よていです is the right ending.' },
      { speak: { text: 'しごとが おわったら、メールします', say: 'shigoto ga owattara, mēru shimasu · shee-goh-toh gah oh-waht-tah-rah, meh-roo shee-mahss', means: 'When work is done, I will email' } },
      {
        check: {
          ask: 'Your flight is booked for Monday. Which fits the handoff note?',
          replies: ['げつようびに しゅっちょうする つもりです', 'げつようびに しゅっちょうする よていです', 'げつようびに しゅっちょうしたらです'],
          right: 1,
          why: 'A booked trip is an arrangement, so よていです. つもり is for your own intention, and the third is not a form.',
        },
      },
      {
        say: 'The if lines are the most useful. They tell the colleague exactly what to do. Add ください after the te-form: れんらくして ください, “please contact me”.',
        board: {
          title: 'If … please …',
          lines: [
            'もんだいが あったら、れんらくして ください。',
            'おきゃくさんが きたら、でんわして ください。',
            'わからなかったら、きいて ください。',
            'もし ～たら — if (adds “suppose”)',
          ],
        },
      },
      { phrase: { text: 'もんだいが あったら、れんらくして ください', say: 'mondai ga attara, renraku shite kudasai · mohn-dye gah aht-tah-rah, ren-rah-koo sh-teh koo-dah-sye', means: 'If there is a problem, please contact me' } },
      { speak: { text: 'おきゃくさんが きたら、でんわして ください', say: 'okyakusan ga kitara denwa shite kudasai · oh-kyah-koo-sahn gah kee-tah-rah den-wah shteh koo-dah-sye', means: 'If a client comes, please call me' } },
      { say: 'Name one person and one way to reach them. もんだいが あったら、たなかさんに れんらくして ください. A note that names no one helps no one.' },
      { speak: { text: 'たなかさんに れんらくして ください', say: 'Tanaka-san ni renraku shite kudasai · tah-nah-kah-sahn nee ren-rah-koo sh-teh koo-dah-sye', means: 'Please contact Mr. Tanaka' } },
      { say: 'Keep each if line to one problem and one action. Long, tangled notes get skimmed, and the one line that mattered is missed.' },
      { say: 'When you come back, say so: かようびに もどる よていです. もどる is “to return”, and a handy word for the end of a trip.' },
      { phrase: { text: 'かようびに もどる よていです', say: 'kayōbi ni modoru yotei desu · kah-yoh-bee nee moh-doh-roo yoh-teh dess', means: 'I am scheduled to return on Tuesday' } },
      { phrase: { text: 'わからなかったら、きいて ください', say: 'wakaranakattara, kiite kudasai · wah-kah-rah-nah-kaht-tah-rah, kee-teh koo-dah-sye', means: 'If you do not understand, please ask' } },
      {
        check: {
          ask: 'Which means “If you do not understand, please ask”?',
          replies: ['わからなかったら、きいて ください', 'わからないたら、きいて ください', 'わかりましたから、きいて ください'],
          right: 0,
          why: 'The negative past わからなかった plus ら gives “if you do not understand”. わからないたら is not a form.',
        },
      },
      { say: 'The out-of-office reply is two lines: when you are away, and who to ask. らいしゅうは しゅっちょうする よていです. もんだいが あったら、たなかさんに れんらくして ください.' },
      {
        say: 'Standards of a good handoff: dates, a named person, a way to reach them, and no passwords in the note. Never put one in a shared document.',
        board: {
          title: 'Standards of a handoff',
          lines: [
            'Exact dates of when you are away',
            'One named person and one way to reach them',
            'An if line for each likely problem',
            'No passwords or private data in the note',
          ],
        },
      },
      { say: 'Confirm it with the colleague in person or by a short message: ありがとうございます. A note nobody has read is not yet a handoff.' },
      {
        lab: {
          title: 'Build the handoff',
          at: 0,
          intro: 'Come to the demonstration table. We will build a handoff note line by line, using the form that fits each line.',
          steps: [
            { do: 'Read the situation', see: 'You are away next Monday to Wednesday. Tanaka-san covers. A client may come. Your report is due when you return.' },
            {
              do: 'Say when you are away',
              ask: 'Which says “I am scheduled to be on a business trip”?',
              replies: ['しゅっちょうする よていです。', 'しゅっちょうしたら よていです。', 'しゅっちょうでした つもりです。'],
              right: 0,
              why: 'The trip is booked, so the plain present plus よていです.',
            },
            {
              do: 'Cover the client',
              ask: 'Which says “If a client comes, please contact Tanaka”?',
              replies: ['おきゃくさんが きたら、たなかさんに れんらくして ください。', 'おきゃくさんが きましたから、たなかさん。', 'おきゃくさんは たなかさんに あう つもりです。'],
              right: 0,
              why: 'きたら is “if comes”, and れんらくして ください gives the instruction. The others do not give one.',
            },
            {
              do: 'Plan the report',
              ask: 'Which says “When I return, I intend to hand in the report”?',
              replies: ['かえったら、レポートを だす つもりです。', 'かえったら、レポートを だしたです。', 'かえったから、レポートを だした つもりです。'],
              right: 0,
              why: 'かえったら is “when I return”, and a plain present だす before つもりです states the intention. The others are past or not forms.',
            },
          ],
          record: 'Write a three-line handoff note: when you are away, who covers, and one if line.',
          after: 'Fixed, intended, if: three kinds of line, each in its own form. That is a note a colleague can trust.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Next week I am scheduled to be on a business trip', accept: ['らいしゅうは しゅっちょうする よていです', 'らいしゅう しゅっちょうする よていです', 'raishū wa shutchō suru yotei desu', 'raishuu wa shucchou suru yotei desu', 'raishū wa shucchō suru yotei desu'], hint: 'raishū wa shutchō … yotei desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): If there is a problem, please contact me', accept: ['もんだいが あったら、れんらくして ください', 'もんだいが あったら れんらくして ください', 'mondai ga attara, renraku shite kudasai'], hint: 'mondai ga attara, …' } },
      {
        listen: {
          text: 'おきゃくさんが きたら、でんわして ください',
          ask: 'What is the speaker asking you to do?',
          replies: ['Call if a client comes', 'Meet a client at the station', 'Email the client'],
          right: 0,
          why: 'きたら is “if (one) comes”, and でんわして ください is “please call”.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the out-of-office reply for your next real trip or busy week: when you are away and who to ask.',
          example: 'らいしゅうは しゅっちょうする よていです。もんだいが あったら、たなかさんに れんらくして ください。',
        },
      },
      { say: 'You have now written, spoken, compared and handed off in Japanese. In unit four you will bring it together in one real project of your own.' },
    ],
    recap: [
      'A handoff note has fixed lines (よていです), intended lines (つもりです) and if lines (たら).',
      'Give instructions with the te-form and ください: れんらくして ください。',
      'Name one person and one way to reach them; add an if line for each likely problem.',
      'Never put passwords or private data in a shared note, and confirm that the colleague has read it.',
    ],
    words: [
      { term: 'しゅっちょう (shutchō)', means: 'business trip', say: 'shoot-choh' },
      { term: 'もんだい (mondai)', means: 'problem; question', say: 'mohn-dye' },
      { term: 'れんらく (renraku)', means: 'contact; getting in touch', say: 'ren-rah-koo' },
      { term: 'おきゃくさん (okyaku-san)', means: 'customer; client; guest', say: 'oh-kyah-koo-sahn' },
      { term: 'もし (moshi)', means: 'if; suppose', say: 'moh-shee' },
      { term: 'ください (kudasai)', means: 'please (after a te-form)', say: 'koo-dah-sye' },
      { term: 'わかる (wakaru)', means: 'to understand', say: 'wah-kah-roo' },
      { term: 'きく (kiku)', means: 'to ask; to listen', say: 'kee-koo' },
      { term: 'レポート (repōto)', means: 'report', say: 'reh-poh-toh' },
      { term: 'だす (dasu)', means: 'to hand in; to put out', say: 'dah-soo' },
      { term: 'もどる (modoru)', means: 'to return; to go back', say: 'moh-doh-roo' },
    ],
    homework: {
      deed: 'Write a handoff note and an out-of-office reply in Japanese',
      how: '1. Think of a real trip, busy week or day off coming up. 2. Write a three-line handoff note in Japanese: one line with よてい, one with つもり, one if line with たら and ください. 3. Write a two-line out-of-office reply. 4. Check that it names a person and a way to reach them, and has no passwords. 5. Read it aloud and keep the page. If you can, show it to a real colleague or classmate.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jpn202-13',
    title: 'Project: plan your two-minute Japanese message',
    minutes: 13,
    goals: [
      'Choose a real project that uses invitations, opinions, comparing and plans',
      'Plan the message in six parts, with the Japanese you already own',
      'Set a success checklist and four sittings before you start',
    ],
    steps: [
      {
        say: 'Unit four is one project, done in your own life over four lessons. By lesson sixteen you will have a recording and a page to keep and show.',
        board: {
          title: 'JPN 202 · Project: plan',
          lines: [
            'A two-minute spoken message to a friend',
            'Greeting · invite · opinion · compare',
            'Plan with an if · close',
            'Four sittings: plan, write, improve, show',
          ],
        },
      },
      { say: 'The project is a two-minute spoken message to a friend, real or imagined, about an outing. It uses everything in this class, and it is yours alone.' },
      {
        say: 'The message has six parts, and each one is a skill you practiced. You will build it one part at a time, so it never feels like too much.',
        board: {
          title: 'The message in six parts',
          lines: [
            '1 Greeting — ゆきさん、こんにちは。',
            '2 Invite — ませんか',
            '3 Opinion and reason — と おもいます、から',
            '4 Compare — より、ほうが',
            '5 Plan with an if (then 6 Close) — つもり、たら',
          ],
        },
      },
      { say: 'Start with the audience. A real friend is best, because you will really send it. If not, imagine one named Yuki and play it for a classmate.' },
      { phrase: { text: 'ゆきさん、こんにちは', say: 'Yuki-san, konnichiwa · yoo-kee-sahn, kohn-nee-chee-wah', means: 'Hello, Yuki' } },
      { say: 'Then the topic. Pick an outing you could really take: a movie, a meal or a walk. Choose something you know, so that every sentence you say is true.' },
      { say: 'Plan in English first, one line a part. Then ask what Japanese you already own for each line. Use only what you can say. Simple beats clever.' },
      {
        say: 'Here is a plan sheet for a movie. Yours will be about your own outing. The goal now is to see how each part turns into one idea.',
        board: {
          title: 'A plan sheet (example)',
          lines: [
            '1 Hello, Yuki',
            '2 A movie on Saturday?',
            '3 I think comedy is better. It is fun.',
            '4 This cinema is cheaper than that one.',
            '5 If it rains, stay home. 6 Close: looking forward.',
          ],
        },
      },
      { phrase: { text: 'いっしょに えいがを みませんか', say: 'issho ni eiga o mimasen ka · eesh-shoh nee eh-ee-gah oh mee-mah-sen kah', means: 'Would you like to see a movie together?' } },
      { speak: { text: 'コメディの ほうが いいと おもいます', say: 'komedi no hō ga ii to omoimasu · koh-meh-dee noh hoh gah ee toh oh-moh-ee-mahss', means: 'I think comedy is better' } },
      { phrase: { text: 'この えいがかんは やすいです', say: 'kono eigakan wa yasui desu · koh-noh eh-ee-gah-kahn wah yah-soo-ee dess', means: 'This cinema is cheap' } },
      { speak: { text: 'あめが ふったら、うちに います', say: 'ame ga futtara, uchi ni imasu · ah-meh gah foot-tah-rah, oo-chee nee ee-mahss', means: 'If it rains, I will stay home' } },
      {
        check: {
          ask: 'Which topic is best for this project?',
          replies: ['The history of Japan', 'An outing you could really take this month', 'Something you know nothing about'],
          right: 1,
          why: 'A real outing makes every sentence true and easy to remember. A topic you do not know forces you to use words you cannot say.',
        },
      },
      { say: 'Next, choose about ten words you will need, from this class and from the free dictionary at jisho.org. Write each with its reading beside it.' },
      { say: 'Do not copy long sentences from a translator. You could not say them. Short sentences of your own make a better recording.' },
      { phrase: { text: 'どようびは よていが ありますか', say: 'doyōbi wa yotei ga arimasu ka · doh-yoh-bee wah yoh-teh gah ah-ree-mahss kah', means: 'Do you have plans on Saturday?' } },
      { speak: { text: 'ひまだったら、れんらくして ください', say: 'hima dattara, renraku shite kudasai · hee-mah daht-tah-rah, ren-rah-koo sh-teh koo-dah-sye', means: 'If you are free, please contact me' } },
      {
        say: 'Set a success checklist before you write, so you know what finished looks like. A checklist keeps you honest, and it makes the last lesson easy.',
        board: {
          title: 'Success checklist',
          lines: [
            '☐ All six parts are in the message',
            '☐ ませんか, と おもいます, より, つもり, たら used',
            '☐ Under two minutes, recorded clearly',
            '☐ One friend or teacher has heard it',
          ],
        },
      },
      {
        check: {
          ask: 'Why make a checklist before you start writing?',
          replies: ['To avoid recording', 'So you know what finished looks like', 'Because it is the rule'],
          right: 1,
          why: 'A checklist defines done in advance. Without it, a project drifts, and you never know when to stop or what is missing.',
        },
      },
      { say: 'Plan your time too. Four sittings of fifteen to forty-five minutes: plan today, write next, improve, then finish. Put each in your calendar as a deed.' },
      {
        lab: {
          title: 'Planning with Mrs. Shirakawa',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa is sending a message to her friend Yuki about Saturday. Help her sort her sentences into the six parts.',
          steps: [
            { do: 'Read her plan', see: 'She wants: a greeting, an invitation, an opinion with a reason, a comparison, and a plan with an if. Five lines, one idea each. The close comes after them.' },
            {
              do: 'Find the invitation',
              ask: 'Which sentence is the invitation?',
              replies: ['どようびに えいがを みませんか。', 'えいがは おもしろいと おもいます。', 'あめが ふったら、うちに います。'],
              right: 0,
              why: 'ませんか makes the soft invitation. The second is an opinion, and the third is a plan with an if.',
            },
            {
              do: 'Find the plan with an if',
              ask: 'Which sentence is the plan with an if?',
              replies: ['ゆきさん、こんにちは。', 'あめが ふったら、うちで みる つもりです。', 'この えいがかんは あの えいがかんより やすいです。'],
              right: 1,
              why: 'ふったら is the if, and つもりです is the plan. The first is the greeting and the third is the comparison.',
            },
            {
              do: 'Find the opinion with a reason',
              ask: 'Which sentence is the opinion with a reason?',
              replies: ['この えいがかんは あの えいがかんより やすいです。', 'どようびは どうですか。', 'コメディは おもしろいと おもいます。たのしいですから。'],
              right: 2,
              why: 'と おもいます gives the opinion and たのしいですから gives the reason. The first compares, and the second asks about a day.',
            },
          ],
          record: 'List the six parts of your own message in English, one line each.',
          after: 'Five lines, five skills. If you can sort them, you can build them.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Hello, Yuki', accept: ['ゆきさん、こんにちは', 'ゆきさん こんにちは', 'yuki-san, konnichiwa', 'yukisan konnichiwa'], hint: 'yuki-san, …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Would you like to see a movie together?', accept: ['いっしょに えいがを みませんか', 'issho ni eiga o mimasen ka'], hint: 'issho ni … o …masen ka' } },
      {
        listen: {
          text: 'どようびは よていが ありますか',
          ask: 'What is the speaker asking?',
          replies: ['Whether you have plans on Saturday', 'What you did on Saturday', 'Where Saturday is'],
          right: 0,
          why: 'よていが ありますか is “do you have plans?”, and どようび is Saturday.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your plan sheet in English: who you are writing to, what outing, and one line for each of the six parts.',
          example: 'Yuki. A movie on Saturday. Invite her. Comedy is better, because fun. This cinema is cheaper. If it rains, watch at home.',
        },
      },
      { say: 'You now have a project, and a plan to finish it. Next time you will write the script and record your first take.' },
    ],
    recap: [
      'The project is a two-minute spoken message to a friend, about a real outing, in six parts.',
      'Plan in English first, then use only the Japanese you can already say.',
      'Choose about ten words with their readings; do not copy long sentences from a translator.',
      'Write a success checklist and four sittings before you begin.',
    ],
    words: [
      { term: 'メッセージ (messēji)', means: 'message', say: 'meh-seh-jee' },
      { term: 'けいかく (keikaku)', means: 'plan', say: 'keh-kah-koo' },
      { term: 'もくひょう (mokuhyō)', means: 'goal', say: 'moh-koo-hyoh' },
      { term: 'じゅんび (junbi)', means: 'preparation', say: 'joon-bee' },
      { term: 'かくにん (kakunin)', means: 'check; confirmation', say: 'kah-koo-neen' },
      { term: 'えいがかん (eigakan)', means: 'cinema', say: 'eh-ee-gah-kahn' },
      { term: 'コメディ (komedi)', means: 'comedy', say: 'koh-meh-dee' },
      { term: 'たのしい (tanoshii)', means: 'fun', say: 'tah-noh-shee' },
      { term: 'ともだち (tomodachi)', means: 'friend', say: 'toh-moh-dah-chee' },
    ],
    homework: {
      deed: 'Plan your two-minute Japanese message on one page',
      how: '1. Choose your friend (real or imagined) and a real outing. 2. Write one line in English for each of the six parts. 3. Next to each, write the Japanese you already know, or note the word you are missing. 4. Look up about ten words on jisho.org and write each with its reading. 5. Write your four-line success checklist, and put the four sittings in your calendar. Keep the page: it is the first piece of your project.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jpn202-14',
    title: 'Project: write the script and record your first take',
    minutes: 13,
    goals: [
      'Type a short script in kana with a Japanese keyboard',
      'Check each sentence ending before you record',
      'Record a clear first take on your phone, one sentence at a time',
    ],
    steps: [
      {
        say: 'Today you do it. You turn your plan into a script, and your script into a recording. The first take is not the final one. Its job is to exist.',
        board: {
          title: 'JPN 202 · Project: write and record',
          lines: [
            'Type your script in kana',
            'Check the ending of each line',
            'Record take one on your phone',
            'Aim for finished, not perfect',
          ],
        },
      },
      { say: 'To write Japanese you need a Japanese keyboard. Your computer and phone can add one in the language or keyboard settings. Choose romaji input.' },
      {
        say: 'On a computer, romaji input lets you type English letters and get kana. You never hunt for a kana key. It takes ten minutes to learn.',
        board: {
          title: 'Typing with romaji input',
          lines: [
            'eiga → えいが',
            'tsumori → つもり',
            'ikimashou → いきましょう',
            'Space offers kanji; Enter keeps your kana',
          ],
        },
      },
      { say: 'Write the script in kana from your plan sheet. We put spaces between words to help the eye. Real Japanese text has none, but spaces help study.' },
      { say: 'Write one sentence a line, seven to ten lines in all, each short. A short sentence you can say beats a long one you cannot.' },
      {
        say: 'Here is a start for a movie message. Yours will differ. Notice how each line is one idea and uses one skill from the class.',
        board: {
          title: 'A sample script (yours will differ)',
          lines: [
            'ゆきさん、こんにちは。',
            'どようびに えいがを みませんか。',
            'コメディの ほうが いいと おもいます。',
            'この えいがかんは あの えいがかんより やすいです。',
            'あめが ふったら、うちで みる つもりです。',
          ],
        },
      },
      { say: 'Two lines finish it: ひまだったら、れんらくして ください. And たのしみです. That makes seven lines, about a minute and a half at a slow pace.' },
      { phrase: { text: 'えいがを みる つもりです', say: 'eiga o miru tsumori desu · eh-ee-gah oh mee-roo tsoh-moh-ree dess', means: 'I intend to watch a movie' } },
      {
        check: {
          ask: 'Which line has a mistake?',
          replies: ['どようびに えいがを みませんか。', 'あめが ふるたら、うちで みる つもりです。', 'コメディの ほうが いいと おもいます。'],
          right: 1,
          why: 'The たら form needs the plain past: ふったら, not ふるたら. The other two lines are correct.',
        },
      },
      { say: 'Check the endings before you record. ませんか for the invitation. A plain form before と. より after the loser. A plain past plus ら for each if.' },
      { say: 'Now the recording. Use your phone’s voice recorder. Find a quiet room, hold the phone a hand’s length away, press record and say one sentence.' },
      {
        say: 'Record sentence by sentence, with a short pause between. If you stumble, say that sentence again. You can keep the best of each.',
        board: {
          title: 'Recording tips',
          lines: [
            'Quiet room, phone close',
            'One sentence, a pause, the next',
            'Slow and clear beats fast and mumbled',
            'Say it as Japanese sounds, not as romaji reads',
          ],
        },
      },
      { speak: { text: 'ゆっくり はなします', say: 'yukkuri hanashimasu · yook-koo-ree hah-nah-shee-mahss', means: 'I will speak slowly' } },
      { phrase: { text: 'もういちど おねがいします', say: 'mō ichido onegai shimasu · moh ee-chee-doh oh-neh-gye shee-mahss', means: 'Once more, please' } },
      { say: 'Listen to the first sentence straight away. Can you hear every word? If not, move closer or slow down. Fix it now and the whole take improves.' },
      {
        check: {
          ask: 'What should the first take aim for?',
          replies: ['To be perfect', 'To be as fast as possible', 'To exist, so you can improve it'],
          right: 2,
          why: 'A finished first take gives you something to check and improve. A perfect first take almost never happens, and waiting for one stops the project.',
        },
      },
      {
        lab: {
          title: 'Practice with Ren',
          at: 2,
          intro: 'Come to the bookstall. Ren is a good listener, and he will help you set up your first take.',
          steps: [
            { do: 'Try the keyboard', see: 'Ren types “eiga” and the keyboard gives えいが. He presses Enter to keep the kana, and the sentence builds line by line.' },
            {
              do: 'Choose the keyboard setting',
              ask: 'Which setting lets you type kana from English letters?',
              replies: ['A French keyboard', 'A Japanese keyboard in romaji mode', 'The caps lock key'],
              right: 1,
              why: 'A Japanese keyboard with romaji input turns English letters into kana. It is free and built into most phones and computers.',
            },
            {
              do: 'Set up the recording',
              ask: 'Which gives the clearest recording?',
              replies: ['A quiet room, the phone held close, one sentence at a time', 'A busy café, the phone in your pocket', 'The phone beside a speaker playing music'],
              right: 0,
              why: 'Noise and distance are what ruin a recording, so remove both.',
            },
            {
              do: 'Pick a pace',
              ask: 'How fast should the first take be?',
              replies: ['As fast as you can', 'Slowly and clearly, even if it feels too slow', 'In a whisper'],
              right: 1,
              why: 'Slow and clear is easier to check and to improve. You can speed up later.',
            },
          ],
          record: 'Note one thing that you expect to be hard in your recording, so you can watch for it.',
          after: 'Quiet room, close phone, slow pace. Nothing else matters for a first take.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I intend to watch it at home if it rains', accept: ['あめが ふったら、うちで みる つもりです', 'あめが ふったら うちで みる つもりです', 'ame ga futtara, uchi de miru tsumori desu'], hint: 'ame ga futtara, uchi de … tsumori desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Once more, please', accept: ['もういちど おねがいします', 'mō ichido onegai shimasu', 'mou ichido onegai shimasu'], hint: 'mō ichido …' } },
      {
        listen: {
          text: 'ゆっくり おねがいします',
          ask: 'What does the speaker want?',
          replies: ['Slower speech', 'A louder voice', 'To start over'],
          right: 0,
          why: 'ゆっくり means slowly, and おねがいします is “please”.',
        },
      },
      { speak: { text: 'もういちど おねがいします', say: 'mō ichido onegai shimasu · moh ee-chee-doh oh-neh-gye shee-mahss', means: 'Once more, please' } },
      { speak: { text: 'ひまだったら、れんらくして ください', say: 'hima dattara, renraku shite kudasai · hee-mah daht-tah-rah, ren-rah-koo sh-teh koo-dah-sye', means: 'If you are free, please contact me' } },
      { phrase: { text: 'ろくおん します', say: 'rokuon shimasu · roh-koo-ohn shee-mahss', means: 'I will record' } },
      { phrase: { text: 'はつおんを れんしゅうします', say: 'hatsuon o renshū shimasu · hah-tsoo-ohn oh ren-shoo shee-mahss', means: 'I will practice pronunciation' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first three lines of your own script in kana, and say them aloud once.',
          example: 'ゆきさん、こんにちは。 どようびに えいがを みませんか。 コメディの ほうが いいと おもいます。',
        },
      },
      { say: 'Script written, take one recorded. Next time you will check it, ask a real person to listen, and make it better.' },
    ],
    recap: [
      'Add a Japanese keyboard with romaji input; Enter keeps the kana you typed.',
      'Write one short sentence a line, seven to ten lines, and check each ending before you record.',
      'Record in a quiet room, phone close, sentence by sentence, slow and clear.',
      'The first take only has to exist; the next lesson makes it better.',
    ],
    words: [
      { term: 'ろくおん (rokuon)', means: 'recording', say: 'roh-koo-ohn' },
      { term: 'はつおん (hatsuon)', means: 'pronunciation', say: 'hah-tsoo-ohn' },
      { term: 'ゆっくり (yukkuri)', means: 'slowly', say: 'yook-koo-ree' },
      { term: 'もういちど (mō ichido)', means: 'once more', say: 'moh ee-chee-doh' },
      { term: 'こえ (koe)', means: 'voice', say: 'koh-eh' },
      { term: 'げんこう (genkō)', means: 'draft; manuscript', say: 'gen-koh' },
      { term: 'かく (kaku)', means: 'to write', say: 'kah-koo' },
      { term: 'はなす (hanasu)', means: 'to speak; to talk', say: 'hah-nah-soo' },
      { term: 'れんしゅう (renshū)', means: 'practice', say: 'ren-shoo' },
    ],
    homework: {
      deed: 'Write your script in kana and record take one',
      how: '1. Add a Japanese keyboard (romaji input) on your computer or phone. 2. Type your script from your plan sheet: seven to ten short lines in kana. 3. Check each ending: ませんか, plain form before と, より, plain past plus ら. 4. In a quiet room, record take one on your phone, sentence by sentence. 5. Listen to it once, and write down the one thing that sounded worst. Keep the script and the recording.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jpn202-15',
    title: 'Project: check it, hear from a real person, improve it',
    minutes: 13,
    goals: [
      'Check your own take against a checklist, and choose three fixes',
      'Ask one real person to listen, safely and clearly',
      'Record take two and compare it with take one',
    ],
    steps: [
      {
        say: 'Most beginners stop after the first take. People who improve do one more thing: they check, fix a few things and record again. Today is that day.',
        board: {
          title: 'JPN 202 · Project: improve it',
          lines: [
            'Listen. Check. Fix three things.',
            'Ask one real person to listen.',
            'Record take two.',
            'Compare take one and take two.',
          ],
        },
      },
      { say: 'Start with a check by yourself. Listen to take one with your script and a pencil. Mark each stumble, and each sentence that sounded wrong.' },
      {
        say: 'Use the same five questions every time. Over a few rounds they become habits, and your first takes start coming out better.',
        board: {
          title: 'The self-check',
          lines: [
            '1 Does each invitation end in ませんか?',
            '2 Is the word before と plain?',
            '3 Is the loser after より?',
            '4 Do the たら forms use the plain past?',
            '5 Can I hear every word?',
          ],
        },
      },
      {
        say: 'Do not fix everything at once. Choose the three fixes that most change how it sounds. A project improves in a few clear steps, not a flood.',
        board: {
          title: 'Three fixes',
          lines: [
            'Fix 1 — an ending I got wrong',
            'Fix 2 — a word I could not say clearly',
            'Fix 3 — the pace of the whole message',
          ],
        },
      },
      {
        check: {
          ask: 'You find twelve small slips. What is the best plan?',
          replies: ['Ignore all of them', 'Start over from nothing', 'Pick the three that matter most, and fix those first'],
          right: 2,
          why: 'Three clear fixes are doable in one sitting, and they make a real difference. Twelve at once overwhelms you and the take.',
        },
      },
      { say: 'Now a human. Ask one person to listen: a teacher, tutor, classmate or Japanese-speaking friend. Ask one clear question: is it easy to understand?' },
      { say: 'Stay safe. Share only the recording and your first name. Never give an address, school or phone number to someone you know only online.' },
      {
        say: 'You can ask in Japanese, and that is a small win by itself. Here are three lines you can use as they are.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'すみません、きいて ください。',
            'わかりやすいですか。',
            'まちがいを おしえて ください。',
            'ありがとうございます。',
          ],
        },
      },
      { phrase: { text: 'きいて ください', say: 'kiite kudasai · kee-teh koo-dah-sye', means: 'Please listen' } },
      { phrase: { text: 'わかりやすいですか', say: 'wakariyasui desu ka · wah-kah-ree-yah-soo-ee dess kah', means: 'Is it easy to understand?' } },
      { speak: { text: 'まちがいを おしえて ください', say: 'machigai o oshiete kudasai · mah-chee-gye oh oh-shee-eh-teh koo-dah-sye', means: 'Please tell me my mistakes' } },
      { say: 'When you get feedback, say thank you and fix what you can. Not every comment needs action. Note what you do not understand for your professor.' },
      { say: 'Then record take two with your three fixes. Keep take one. Listening to the two side by side is the clearest proof of progress, and it feels good.' },
      { say: 'If a comment is about something you have not learned yet, such as polite speech, just note it down. It is a good pointer to your next class.' },
      { phrase: { text: 'ここは なおしました', say: 'koko wa naoshimashita · koh-koh wah nah-oh-shee-mah-shtah', means: 'I fixed this part' } },
      {
        check: {
          ask: 'Why keep take one after you record take two?',
          replies: ['It shows your progress, side by side', 'The rules say to delete it', 'It is the only one that counts'],
          right: 0,
          why: 'Hearing the two takes together shows what changed. It is also the best motivation for the next project.',
        },
      },
      { say: 'A dictionary helps with the last fixes. Jisho.org shows example sentences. If a word looks odd in yours, search it and see how real sentences use it.' },
      {
        lab: {
          title: 'Find the slips in a draft',
          at: 0,
          intro: 'Come to the demonstration table. A student’s draft is lying here. It has three slips. Find and fix them, as you would in your own script.',
          steps: [
            { do: 'Read the draft', see: 'Line 2: どようびに えいがを みますか。 Line 3: えいがは おもしろいですと おもいます。 Line 4: あめが ふるたら、うちに います。' },
            {
              do: 'Fix line 2',
              ask: 'Line 2 should invite softly. Which fixes it?',
              replies: ['どようびに えいがを みませんか。', 'どようびに えいがを みました。', 'どようびに えいがを みたいますか。'],
              right: 0,
              why: 'ませんか is the soft invitation. みますか is only a plain question.',
            },
            {
              do: 'Fix line 3',
              ask: 'Which fixes the opinion?',
              replies: ['おもしろいだと おもいます。', 'おもしろいと おもいます。', 'おもしろいでしたと おもいます。'],
              right: 1,
              why: 'An い-adjective goes straight before と. です does not belong inside, and だ is for nouns and な-adjectives.',
            },
            {
              do: 'Fix line 4',
              ask: 'What is the たら form of ふる?',
              replies: ['ふるたら', 'ふりたら', 'ふったら'],
              right: 2,
              why: 'Make the plain past, ふった, then add ら: ふったら.',
            },
          ],
          record: 'Write your own three fixes for take one, one line each.',
          after: 'Three slips, three fixes. That is the same method for your own take.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Is it easy to understand?', accept: ['わかりやすいですか', 'wakariyasui desu ka'], hint: 'wakari… desu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please tell me my mistakes', accept: ['まちがいを おしえて ください', 'machigai o oshiete kudasai'], hint: 'machigai o … kudasai' } },
      {
        listen: {
          text: 'まちがいを おしえて ください',
          ask: 'What does the speaker want?',
          replies: ['To buy a book', 'To meet at the station', 'To be told her mistakes'],
          right: 2,
          why: 'まちがい is a mistake, and おしえて ください is “please tell me”.',
        },
      },
      { speak: { text: 'ありがとうございます', say: 'arigatō gozaimasu · ah-ree-gah-toh goh-zye-mahss', means: 'Thank you' } },
      { speak: { text: 'ここが むずかしいです', say: 'koko ga muzukashii desu · koh-koh gah moo-zoo-kah-shee dess', means: 'This part is difficult' } },
      { phrase: { text: 'もういちど ろくおんします', say: 'mō ichido rokuon shimasu · moh ee-chee-doh roh-koo-ohn shee-mahss', means: 'I will record once more' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your three fixes for take one, and the one question you will ask your listener.',
          example: 'Fix 1: ふったら. Fix 2: say より clearly. Fix 3: slow down. Question: わかりやすいですか。',
        },
      },
      { say: 'You have checked, asked and improved. Next time you finish the project and decide how to show it.' },
    ],
    recap: [
      'Check take one with five questions, and pick the three fixes that matter most.',
      'Ask one real person to listen; share only a recording and a first name.',
      'Record take two and keep take one, to hear your progress side by side.',
      'Use a dictionary’s example sentences to check a word you are unsure of.',
    ],
    words: [
      { term: 'まちがい (machigai)', means: 'mistake', say: 'mah-chee-gye' },
      { term: 'なおす (naosu)', means: 'to fix; to correct', say: 'nah-oh-soo' },
      { term: 'おしえる (oshieru)', means: 'to teach; to tell', say: 'oh-shee-eh-roo' },
      { term: 'きく (kiku)', means: 'to listen; to ask', say: 'kee-koo' },
      { term: 'かんそう (kansō)', means: 'feedback; impression', say: 'kahn-soh' },
      { term: 'わかりやすい (wakariyasui)', means: 'easy to understand', say: 'wah-kah-ree-yah-soo-ee' },
      { term: 'ここ (koko)', means: 'here; this part', say: 'koh-koh' },
      { term: 'ちゃんと (chanto)', means: 'properly; carefully', say: 'chahn-toh' },
      { term: 'くりかえす (kurikaesu)', means: 'to repeat', say: 'koo-ree-kye-soo' },
    ],
    homework: {
      deed: 'Check take one, get feedback from a real person, record take two',
      how: '1. Listen to take one with your script and mark every stumble. 2. Use the five-question self-check, and choose three fixes. 3. Ask one real person to listen (a teacher, tutor, classmate or friend) and ask them: わかりやすいですか。 Share only the recording and your first name. 4. Note one useful comment. 5. Record take two with your fixes. Keep both takes, your three fixes and the comment.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jpn202-16',
    title: 'Project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Finish the project: a final take and a one-page project card',
      'Describe it honestly on a résumé, in a portfolio and in an interview',
      'Plan your next four weeks of Japanese',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. You have a plan, a script, two takes and some feedback. Now you finish, and you decide how to show it.',
        board: {
          title: 'JPN 202 · Project: finish and show',
          lines: [
            'A final take: the one you share',
            'A project card: script, recording, date',
            'One honest line for a résumé or portfolio',
            'Next: JPN 301 and JPN 302',
          ],
        },
      },
      { say: 'Record a final take. Use your best take as a guide, not a rule. Keep the pace steady, and let the last line sound glad. Warmth is part of the message.' },
      { say: 'Then make a one-page project card. It holds your script in kana, the date, the length of the recording, the tools you used and three fixes.' },
      {
        say: 'A project card is small, and it turns a pile of files into one clear thing that someone can see in a minute. Make one for every project.',
        board: {
          title: 'A project card',
          lines: [
            'Two-minute message: plans and opinions',
            'Date · length · tools (phone, jisho.org)',
            'Used: ませんか, と おもいます, より, つもり, たら',
            'Three fixes I made after feedback',
          ],
        },
      },
      { say: 'Share it with one real person who agrees to listen: your teacher, a tutor or a friend. A project that only you have seen is half a project.' },
      {
        check: {
          ask: 'What belongs on a project card?',
          replies: ['Your passwords', 'The script, date, tools and three fixes', 'Only a score'],
          right: 1,
          why: 'It shows what you made, how, and what you learned. A score tells a reader nothing, and passwords must never go on a card.',
        },
      },
      { say: 'Résumés and portfolios need honest words. One line under Skills or Projects does the job, and it is stronger than a big claim that nobody can check.' },
      {
        say: 'Here is a line that is true for a student at this level. It names the level, what you made, and that you can show it.',
        board: {
          title: 'One honest résumé line',
          lines: [
            'Japanese: basic conversation (class study).',
            'Project: two-minute spoken message on plans',
            'and opinions; recording on request.',
            'Never write “fluent”, or a test level not passed.',
          ],
        },
      },
      { say: 'About tests: the JLPT, the Japanese-Language Proficiency Test, runs from N5, the easiest, to N1. List a level only if you have passed it.' },
      { say: 'In an interview, answer in three beats: what you did, what you learned, what is next. Example: “I recorded a message and learned to check endings.”' },
      {
        check: {
          ask: 'An interviewer asks how well you speak Japanese. Which answer is honest and useful?',
          replies: ['I am native-level', 'I am fluent', 'Basic conversation; I can share a recording'],
          right: 2,
          why: 'It states a true level and offers proof. Claiming fluency invites a test you would fail, and it costs you the interviewer’s trust.',
        },
      },
      { say: 'What next? JPN 301 teaches real reading: kanji, menus, signs and news. JPN 302 teaches polite speech, keigo, and how conversation really flows.' },
      { say: 'Keep a daily habit of ten minutes: listen to something short, say five sentences aloud, review five words. Little and often beats long and rare.' },
      {
        say: 'Here is a plan for the next four weeks. It is small enough to keep, and it gives you a second project to compare with this one.',
        board: {
          title: 'Your next four weeks',
          lines: [
            'Daily: ten minutes (listen, speak, review)',
            'Weekly: record one new short message',
            'This month: start JPN 301 or JPN 302',
            'Keep your first take to compare in a month',
          ],
        },
      },
      { phrase: { text: 'まいにち にほんごを べんきょうします', say: 'mainichi nihongo o benkyō shimasu · my-nee-chee nee-hohn-goh oh ben-kyoh shee-mahss', means: 'I study Japanese every day' } },
      { speak: { text: 'つぎの ほんを よむ つもりです', say: 'tsugi no hon o yomu tsumori desu · tsoo-gee noh hohn oh yoh-moo tsoh-moh-ree dess', means: 'I intend to read the next book' } },
      { speak: { text: 'らいげつ、あたらしい ろくおんを します', say: 'raigetsu, atarashii rokuon o shimasu · rye-geh-tsoo, ah-tah-rah-shee roh-koo-ohn oh shee-mahss', means: 'Next month I will make a new recording' } },
      { phrase: { text: 'らいしゅう、また ろくおんします', say: 'raishū, mata rokuon shimasu · rye-shoo, mah-tah roh-koo-ohn shee-mahss', means: 'Next week I will record again' } },
      { phrase: { text: 'もっと はなしたいです', say: 'motto hanashitai desu · moht-toh hah-nah-shee-tye dess', means: 'I want to speak more' } },
      { speak: { text: 'にほんごで はなしましょう', say: 'nihongo de hanashimashō · nee-hohn-goh deh hah-nah-shee-mah-shoh', means: 'Let’s speak in Japanese' } },
      { phrase: { text: 'ありがとうございました', say: 'arigatō gozaimashita · ah-ree-gah-toh goh-zye-mah-shtah', means: 'Thank you (for what you did)' } },
      {
        lab: {
          title: 'A mock interview',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa will play an interviewer who has seen Japanese on your résumé. Answer honestly, and use your project.',
          steps: [
            { do: 'Hear the question', see: 'She says, in English: “I see Japanese on your résumé. How well do you speak it, and what have you done with it?”' },
            {
              do: 'Choose an honest answer',
              ask: 'Which answer is honest and strong?',
              replies: ['Basic conversation; I can share a recording', 'I am fluent', 'I am a native speaker'],
              right: 0,
              why: 'It states a true level and offers evidence. The other two cannot survive one follow-up question.',
            },
            {
              do: 'Place the project',
              ask: 'Where does the project belong on a résumé?',
              replies: ['Under Education, as a degree', 'Under Skills or Projects, with one line on what you made', 'Nowhere; keep it hidden'],
              right: 1,
              why: 'A project line shows evidence of the skill. It is not a degree, and hiding it wastes it.',
            },
            {
              do: 'Name the test honestly',
              ask: 'Which JLPT claim is acceptable?',
              replies: ['A level you are close to', 'N1, since you plan to take it', 'Only a level you passed, with the result in hand'],
              right: 2,
              why: 'A test level is a claim a reader can check. List one only when you have passed it.',
            },
            {
              do: 'Say it in Japanese',
              ask: 'Which says “I study Japanese every day”?',
              replies: ['まいにち にほんごを べんきょうします。', 'まいにち にほんごを べんきょうでした。', 'まいにち にほんごが べんきょうたいです。'],
              right: 0,
              why: 'まいにち is every day, and べんきょうします is the polite present. The others use the wrong forms.',
            },
          ],
          record: 'Write your three-beat interview answer: what you did, what you learned, what is next.',
          after: 'True, specific and short. That answer works in any language and any interview.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I want to speak more', accept: ['もっと はなしたいです', 'motto hanashitai desu'], hint: 'motto …tai desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I study Japanese every day', accept: ['まいにち にほんごを べんきょうします', 'mainichi nihongo o benkyō shimasu', 'mainichi nihongo o benkyou shimasu'], hint: 'mainichi nihongo o …' } },
      {
        listen: {
          text: 'つぎの ほんを よむ つもりです',
          ask: 'What is the speaker’s plan?',
          replies: ['To read the next book', 'To buy the next book', 'To skip the book'],
          right: 0,
          why: 'よむ is “to read”, and つもりです says it is her intention.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your one-line résumé entry for your Japanese and the project, and your three-beat interview answer.',
          example: 'Japanese: basic conversation (class study). Project: two-minute message; recording on request. I recorded it, fixed three things, and I will read real texts next.',
        },
      },
      { say: 'Congratulations, you finished the project. In a month, play your first take beside your last. The difference you hear is the proof of your work.' },
    ],
    recap: [
      'Finish with a final take and a one-page project card: script, date, length, tools and three fixes.',
      'Write an honest résumé line: your real level, what you made, and that you can show it.',
      'List a JLPT level only if you passed it; never write “fluent” unless it is true.',
      'Keep a ten-minute daily habit, and move on to JPN 301 (reading) or JPN 302 (conversation).',
    ],
    words: [
      { term: 'りれきしょ (rirekisho)', means: 'résumé (Japanese-style form)', say: 'ree-reh-kee-shoh' },
      { term: 'ポートフォリオ (pōtoforio)', means: 'portfolio', say: 'poh-toh-foh-ree-oh' },
      { term: 'めんせつ (mensetsu)', means: 'interview', say: 'men-seh-tsoo' },
      { term: 'にほんご (nihongo)', means: 'the Japanese language', say: 'nee-hohn-goh' },
      { term: 'けいけん (keiken)', means: 'experience', say: 'keh-ken' },
      { term: 'つぎ (tsugi)', means: 'next', say: 'tsoo-gee' },
      { term: 'まいにち (mainichi)', means: 'every day', say: 'my-nee-chee' },
      { term: 'つづける (tsuzukeru)', means: 'to continue', say: 'tsoo-zoo-keh-roo' },
      { term: 'もっと (motto)', means: 'more', say: 'moht-toh' },
      { term: 'ありがとうございました (arigatō gozaimashita)', means: 'thank you (for what was done)', say: 'ah-ree-gah-toh goh-zye-mah-shtah' },
    ],
    homework: {
      deed: 'Finish the project card, share it, and write your résumé line',
      how: '1. Record your final take and pick the best one. 2. Make a one-page project card: your script in kana, the date, the length, the tools, and three fixes you made. 3. Share the recording with one real person who agrees to hear it. 4. Write one honest résumé line and a three-beat interview answer. 5. Plan your next four weeks: ten minutes a day, and which class comes next. Keep the card, the recording and the plan.',
      link: 'https://www.jlpt.jp/e/',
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
  {
    ask: 'A coworker asks もくようびに ごはんを たべませんか, but Thursday is full for you. Which declines politely and offers another day?',
    replies: ['いいえ、たべたくないです。', 'ええ、ぜひ。もくようびに たべました。', 'すみません、もくようびは しごとが ありますから。きんようびは どうですか。', 'たべましょう。きんようびは いそがしいです。'],
    right: 2,
    why: 'すみません plus a reason plus a new offer keeps the plan alive. The first is a flat no, and the others contradict themselves.',
  },
  {
    ask: 'Which is a clear yes to an invitation, followed by a question about the time?',
    replies: ['いいえ、ぜひ。なんじですか。', 'すみません、いそがしいです。', 'ええ、いきました。', 'ええ、いいですね。なんじが いいですか。'],
    right: 3,
    why: 'ええ、いいですね accepts, and なんじが いいですか asks what time is good. いいえ、ぜひ mixes no and yes.',
  },
  {
    ask: 'Which says “I think the movie was interesting”?',
    replies: ['えいがは おもしろかったと おもいます', 'えいがは おもしろいでしたと おもいます', 'えいがは おもしろいだったと おもいます', 'えいがは おもしろかっただと おもいます'],
    right: 0,
    why: 'The plain past おもしろかった goes straight before と. です and だ do not belong inside the clause for an い-adjective.',
  },
  {
    ask: 'You think the park is quiet. Which sentence is correct?',
    replies: ['この こうえんは しずかと おもいます', 'この こうえんは しずかだと おもいます', 'この こうえんは しずかいと おもいます', 'この こうえんは しずかですと おもいます'],
    right: 1,
    why: 'しずか is a な-adjective, so it needs だ before と: しずかだと おもいます.',
  },
  {
    ask: 'The ramen shop costs 600 yen, and the sushi shop costs 900 yen. Which is correct?',
    replies: ['ラーメンの みせは すしの みせより たかいです', 'すしの みせの ほうが やすいです', 'ラーメンの みせより すしの みせが やすいです', 'ラーメンの みせの ほうが すしの みせより やすいです'],
    right: 3,
    why: 'Six hundred is less than nine hundred, so ramen is cheaper. The winner goes first with の ほうが, and the loser follows より.',
  },
  {
    ask: 'You are writing to a colleague named Tanaka to ask for a meeting. Which line is the right opening for a polite work message?',
    replies: ['たなか、かいぎを しよう。', 'たなかくん、かいぎを しろ。', 'たなかさん、おつかれさまです。らいしゅうの もくようびに かいぎを しませんか。', 'たなかさん、かいぎを したいですか。'],
    right: 2,
    why: 'Name plus さん, a greeting and a soft ask with the day is the standard shape. The others are blunt, or ask about his wish.',
  },
  {
    ask: 'Which means “If you have a problem, please call me”?',
    replies: ['もんだいが あったから、でんわして ください', 'もんだいが あったら、でんわして ください', 'もんだいが ありますら、でんわして ください', 'もんだいが ある つもりで、でんわして ください'],
    right: 1,
    why: 'あったら is the たら form of ある, the plain past あった plus ら, and でんわして ください gives the instruction.',
  },
  {
    ask: 'Your calendar shows a meeting with a client on Friday. Which sentence fits best?',
    replies: ['きんようびに おきゃくさんに あう よていです', 'きんようびに おきゃくさんに あった つもりです', 'きんようびに おきゃくさんに あいたらです', 'きんようびに おきゃくさんに あいます ましょう'],
    right: 0,
    why: 'A meeting already arranged takes よていです after the plain present. つもり is your own intention, and the others are not forms.',
  },
  {
    ask: 'You recorded a first take of your Japanese message. What is the most useful next step?',
    replies: ['Delete it and never listen to it', 'Record the same take ten times without checking', 'Listen with a checklist, mark three fixes, and record again', 'Post it publicly with your address'],
    right: 2,
    why: 'Checking, choosing a few fixes and recording again is how a take improves. Posting personal details publicly is never safe.',
  },
  {
    ask: 'Which résumé line about your Japanese is honest and useful?',
    replies: ['Fluent in Japanese', 'JLPT N3 certified (not yet taken)', 'Native-level speaker', 'Japanese: basic conversation (class study); can share a two-minute recording'],
    right: 3,
    why: 'It states a true level and offers proof. Fluency and an untaken test are claims a reader can check and find false.',
  },
];
