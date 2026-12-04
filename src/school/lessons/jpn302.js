// JPN 302 — Japanese Conversation & Culture. Professor Noboru Tsukamoto, the
// Moon Window Room in the Sakura Pavilion. The last Japanese class of the
// series: the three levels of speech (casual plain form, polite です/ます, and
// keigo) and how to choose one; the keigo you will HEAR in shops, on the phone
// and at work (sonkeigo raises the other person, kenjōgo lowers yourself,
// ございます, お〜ください / お〜する, uchi and soto on the phone); giving and
// receiving (あげる, くれる, もらう, their keigo forms さしあげる, くださる,
// いただく, and て-form favors); and the habits that keep talk smooth (aizuchi,
// soft refusals, ね / よ / よね, modest replies). Kanji appear where JPN 103,
// 104 and 301 taught them, and in the set keigo phrases a learner will see
// printed, always with the romanization beside them. A `say` line gives the
// Hepburn romanization and, where it fits, an English-friendly respelling with
// no capitals. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn302-1',
    title: 'Three levels of politeness: casual, polite and keigo',
    minutes: 14,
    goals: [
      'Tell casual, polite and keigo speech apart when you hear them',
      'Say one request at three levels: matte, matte kudasai, omachi kudasai',
      'Choose a level by who you are talking to, and move up when you must',
    ],
    steps: [
      {
        say: 'Welcome. I wish I had had this lesson before my first big meeting as an interpreter. Japanese has levels, and the level is part of the message.',
        board: {
          title: 'JPN 302 · Three levels of speech',
          lines: [
            'Casual: friends, family, people younger than you',
            'Polite (です・ます): strangers, class, shops',
            'Keigo (敬語): customers, bosses, formal places',
            'The words change, not only the tone',
          ],
        },
      },
      { say: 'Think of a ladder. The bottom rung is casual speech. The middle is the です-ます style you know. The top rung is keigo, the language of respect.' },
      {
        say: 'Here is one request on all three rungs. “Please wait.” Same meaning, three distances.',
        board: {
          title: 'Please wait: three rungs',
          lines: [
            '待って。 Matte. — casual',
            '待ってください。 Matte kudasai. — polite',
            'お待ちください。 Omachi kudasai. — keigo',
            'Same request. Only the distance changes.',
          ],
        },
      },
      { phrase: { text: '待って。', say: 'matte · mah-teh', means: 'Wait. (casual: to a friend)' } },
      { phrase: { text: '待ってください。', say: 'matte kudasai · mah-teh koo-dah-sigh', means: 'Please wait. (polite)' } },
      { phrase: { text: 'お待ちください。', say: 'omachi kudasai · oh-mah-chee koo-dah-sigh', means: 'Please wait. (keigo)' } },
      {
        say: 'Casual speech is the plain form. Friends drop か and let the voice rise, and they drop small particles like を. Quick and warm, for the right people.',
        board: {
          title: 'Casual speech',
          lines: [
            '食べる？ Taberu? — Want some? (か dropped, voice rises)',
            '行かない？ Ikanai? — Want to go?',
            'もう食べた。 Mō tabeta. — I already ate.',
            'これ、食べる？ — particles like を are often dropped',
          ],
        },
      },
      { say: 'Polite speech is the safe middle. With a stranger, a teacher, a shop clerk or anyone you do not know well, です and ます will not offend anyone.' },
      { say: 'Keigo goes higher, and it does two things. It lifts the other person up, and it lowers you. Even the verbs change. Look at the word “eat”.' },
      {
        say: 'Watch how 食べる changes. And listen for who is eating: the guest, or you.',
        board: {
          title: 'Eat: three rungs',
          lines: [
            '食べる taberu — casual · 食べます tabemasu — polite',
            '召し上がる meshiagaru — THEIR eating (keigo)',
            '  どうぞ、召し上がってください。 Please, help yourself.',
            'いただく itadaku — MY eating (keigo)',
            '  いただきます。 Itadakimasu. (said before a meal)',
          ],
        },
      },
      { phrase: { text: 'どうぞ、召し上がってください。', say: 'dōzo, meshiagatte kudasai', means: 'Please, help yourself (to a guest)' } },
      { say: 'Names climb too. Casual 田中だ. Polite 田中です. Keigo 田中と申します. 申す is the humble “say”: I am called Tanaka. You say it as you hand over a card.' },
      { speak: { text: 'はじめまして。田中と申します。', say: 'hajimemashite. Tanaka to mōshimasu', means: 'Nice to meet you. I am Tanaka.' } },
      { speak: { text: 'お待ちください。', say: 'omachi kudasai · oh-mah-chee koo-dah-sigh', means: 'Please wait. (keigo)' } },
      { speak: { text: 'ちょっと待ってください。', say: 'chotto matte kudasai · choht-toh mah-teh koo-dah-sigh', means: 'Please wait a moment. (polite)' } },
      {
        say: 'So how do you choose? Ask: who is listening? Then match them.',
        board: {
          title: 'Which rung?',
          lines: [
            'A friend your age, family → casual',
            'A classmate you just met → polite',
            'A teacher, a boss, a customer → polite, with keigo words',
            'Casual to an older stranger sounds rude',
            'Not sure? Go polite. It is the safe choice.',
          ],
        },
      },
      { say: 'Respect often runs one way. A boss may talk casual to you while you answer in polite. And friends may switch to polite for a serious topic.' },
      { say: 'The wrong rung is felt. Casual to a stranger sounds rude. Keigo to a close friend sounds cold, or like a joke. These are social errors, not grammar.' },
      // the first lab: the tea table, with Mrs. Shirakawa
      {
        lab: {
          title: 'Three levels at the tea table',
          at: 1,
          intro: 'Come to the tea table. Mrs. Shirakawa is the host and Ren has dropped by. Listen to how each of them speaks to you.',
          steps: [
            { do: 'Sit and listen to your host', see: 'Mrs. Shirakawa bows: “いらっしゃいませ。どうぞ、おかけください。” Okake kudasai, “please be seated”: keigo, with the host raising her guest.' },
            {
              do: 'She sets down the cup',
              ask: 'She says お茶をお持ちしました. Whose action is she lowering to honor you?',
              replies: ['Hers: she brought the tea', 'Yours: you drank the tea', 'Nobody’s: it is casual'],
              right: 0,
              why: 'お持ちしました is humble: she lowers her own action (bringing) to raise you. おかけください raised yours (sitting).',
            },
            {
              do: 'Thank your host',
              ask: 'Which thanks fits a host you have just met?',
              replies: ['ありがとう。', 'ありがとうございます。', 'ありがと。'],
              right: 1,
              why: 'ありがとうございます is the polite thanks. ありがとう is for friends and family.',
            },
            {
              do: 'Ren joins you with a sweet',
              ask: 'Ren, your age, says “これ、食べる？” How does that sound?',
              replies: ['Casual: a friend offering you a sweet', 'Keigo: a clerk serving you', 'Polite: a stranger on a train'],
              right: 0,
              why: 'The plain form 食べる, no か and a rising voice: casual. It is how friends offer things.',
            },
            {
              do: 'Ask your host to wait a moment',
              ask: 'You want to find a photo to show her. What do you say to Mrs. Shirakawa?',
              replies: ['ちょっと待て。', 'ちょっと待って。', 'ちょっと待ってください。'],
              right: 2,
              why: 'ちょっと待ってください is polite, right for a host. 待って is for friends, and 待て is a rough command.',
            },
          ],
          record: 'List three people you talk to in a normal week, and write the level you use with each: casual, polite or keigo.',
          after: 'You just moved up and down the ladder without falling off. Keep your feet on the rung that fits.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please wait (keigo)', accept: ['お待ちください', 'おまちください', 'omachi kudasai'], hint: 'o… chi kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am Tanaka (the humble way)', accept: ['田中と申します', 'たなかともうします', 'tanaka to mōshimasu', 'tanaka to moushimasu', 'tanaka to mooshimasu'], hint: 'Tanaka to …shimasu' } },
      {
        listen: {
          text: 'お待ちください。',
          ask: 'Which level is this?',
          replies: ['Casual', 'Polite (です・ます)', 'Keigo'],
          right: 2,
          why: 'お + the stem of 待つ + ください is the keigo request. 待って is casual and 待ってください is polite.',
        },
      },
      {
        check: {
          ask: 'You meet a friend’s father for the first time, and he asks if you like tea. What do you say?',
          replies: ['うん、好き。', 'はい、好きです。', '好きだよ。'],
          right: 1,
          why: 'Polite is right for a friend’s parent: はい、好きです. うん and だよ are casual, for friends your age.',
        },
      },
      {
        check: {
          ask: 'You are the host, passing a plate of cakes to a guest. What do you say?',
          replies: ['食べて。', 'いただきます。', 'どうぞ、召し上がってください。'],
          right: 2,
          why: 'Meshiagaru raises the guest’s eating. いただきます is for your own eating, and 食べて is casual.',
        },
      },
      {
        check: {
          ask: 'You hand a business card to a new contact. Which introduction is wrong for the moment?',
          replies: ['はじめまして。田中と申します。', 'はじめまして。田中です。', 'はじめまして。田中だ。'],
          right: 2,
          why: '田中だ is casual and rude to a new contact. 田中です is fine and 田中と申します is the business choice.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one sentence you might say to a friend, one to a stranger and one to a boss, each at the level that fits.',
          example: '友だち: 行く？ · 店の人: すみません、これください · 先生: お願いします',
        },
      },
      { say: 'Good. Next time we climb the top rung and listen closely: the keigo you will hear in shops, on the phone and at work.' },
    ],
    recap: [
      'Japanese has three levels: casual (plain form), polite (です・ます) and keigo; the level is part of what you say.',
      'The same request climbs the ladder: 待って, 待ってください, お待ちください.',
      'Keigo raises the other person and lowers you: 召し上がる is their eating, いただく is yours, 申す is “I say”.',
      'Choose by who is listening. When unsure, go polite: casual to a stranger sounds rude, keigo to a friend sounds cold.',
    ],
    words: [
      { term: '敬語 (keigo)', means: 'respectful speech; the honorific level', say: 'keh-goh' },
      { term: '丁寧語 (teineigo)', means: 'polite speech (です and ます)', say: 'teh-neh-goh' },
      { term: '待つ (matsu)', means: 'to wait', say: 'mah-tsoo' },
      { term: 'お待ちください (omachi kudasai)', means: 'please wait (keigo)', say: 'oh-mah-chee koo-dah-sigh' },
      { term: 'おかけください (okake kudasai)', means: 'please be seated (keigo)', say: 'oh-kah-keh koo-dah-sigh' },
      { term: '申します (mōshimasu)', means: 'I say; I am called (humble)', say: 'moh-shee-mahss' },
      { term: '召し上がる (meshiagaru)', means: 'to eat or drink (raising the other person)', say: 'meh-shee-ah-gah-roo' },
      { term: 'いただく (itadaku)', means: 'to eat, drink or receive (humble)', say: 'ee-tah-dah-koo' },
      { term: 'お持ちしました (omochi shimashita)', means: 'I have brought it (humble)', say: 'oh-moh-chee shee-mahsh-tah' },
      { term: 'ちょっと (chotto)', means: 'a little; a bit', say: 'choht-toh' },
    ],
    homework: {
      deed: 'Say one request three ways to three real people',
      how: 'Pick one request: “Please wait”, “Please come in”, or “Please sit down”. Write it at all three levels. Then say the right one aloud as you would to a friend, a stranger and a boss. Check your words at jisho.org.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn302-2',
    title: 'Keigo you will hear in shops, on the phone and at work',
    minutes: 14,
    goals: [
      'Tell whether keigo raises the other person or lowers the speaker',
      'Understand the set phrases of shops, the phone and the office',
      'Explain why a worker drops all titles for her own boss on the phone',
    ],
    steps: [
      {
        say: 'Today is the keigo you meet in the wild. Nobody expects you to speak all of it. You need to understand it, and to say a few phrases well.',
        board: {
          title: 'JPN 302 · Keigo in the wild',
          lines: [
            '尊敬語 sonkeigo: raises THEM (their actions)',
            '謙譲語 kenjōgo: lowers ME (my actions)',
            '丁寧語 teineigo: です・ます, and でございます',
            'Shops, phones and offices use all three',
          ],
        },
      },
      { say: 'Both kinds honor the listener. One lifts their action up. The other bows your own action down. The verb tells you which one you are hearing.' },
      {
        say: 'Here are five common verbs. Each has a raised form for them and a lowered form for you.',
        board: {
          title: 'Raised and lowered verbs',
          lines: [
            'する: なさる (them) · いたす itasu (me)',
            '行く・来る: いらっしゃる (them) · 参る mairu / 伺う ukagau (me)',
            '食べる: 召し上がる (them) · いただく (me)',
            '言う: おっしゃる (them) · 申す mōsu (me)',
            '見る: ご覧になる (them) · 拝見する haiken suru (me)',
          ],
        },
      },
      { say: 'So 先生がおっしゃいました: the teacher spoke. 私が申しました: I spoke. Same verb, two directions. Listen for the verb, and you know whose action it is.' },
      {
        say: 'Other verbs use patterns. お + the stem + ください is a polite request. お + the stem + する lowers your action. お + the stem + です raises theirs.',
        board: {
          title: 'The お patterns',
          lines: [
            'お待ちください — please wait · お書きください — please write',
            'お持ちします — I will carry it for you (me)',
            'お持ちですか — do you have it? (them)',
            'お待ちしております — we are waiting for you (me)',
          ],
        },
      },
      {
        say: 'Now the shop. Staff use keigo with every customer, so you hear it all day. Start at the door and the till.',
        board: {
          title: 'In a shop',
          lines: [
            'いらっしゃいませ — welcome',
            'かしこまりました — certainly; understood',
            'お待たせいたしました — sorry to keep you waiting',
            '以上でよろしいでしょうか — is that everything?',
            '〜円でございます — that comes to … yen',
          ],
        },
      },
      { say: 'ございます is the keigo for あります and です. It makes a price or a fact sound formal. And you do not answer in keigo. A customer says はい or 大丈夫です.' },
      { phrase: { text: 'いらっしゃいませ。', say: 'irasshaimase · ee-rahs-shy-mah-seh', means: 'Welcome. (said by shop staff)' } },
      { phrase: { text: 'かしこまりました。', say: 'kashikomarimashita · kah-shee-koh-mah-ree-mahsh-tah', means: 'Certainly; understood. (to a customer)' } },
      { phrase: { text: 'お待たせいたしました。', say: 'omatase itashimashita · oh-mah-tah-seh ee-tah-shee-mahsh-tah', means: 'Sorry to keep you waiting.' } },
      { phrase: { text: '千二百円でございます。', say: 'sen nihyaku en de gozaimasu', means: 'That comes to 1,200 yen.' } },
      // the second lab: the bookstall's till, with Ren
      {
        lab: {
          title: 'Buying a comic from Ren',
          at: 2,
          intro: 'Come to the bookstall and buy a comic from Ren. He will use the keigo of the till. You answer in polite speech.',
          steps: [
            { do: 'Put the comic on the counter', see: 'Ren straightens up and bows a little: “いらっしゃいませ。” He is not in a casual mood now. He is working, and the shop’s keigo has taken over.' },
            {
              do: 'He asks about a cover',
              ask: 'Ren says “ブックカバーはおかけしますか。” What is he asking?',
              replies: ['Whether you want a paper cover on the book', 'Whether you have read the book', 'Whether you want it delivered'],
              right: 0,
              why: 'お + the stem + する lowers him: “Shall I put a cover on for you?” Bookshops in Japan often wrap books in a paper cover.',
            },
            {
              do: 'He asks about a card',
              ask: '“ポイントカードはお持ちですか。” What does お持ちですか raise?',
              replies: ['His own carrying', 'Your holding a point card', 'The price'],
              right: 1,
              why: 'お + the stem + です raises the listener: “Do you have a point card?” It is about what you hold, so it honors you.',
            },
            {
              do: 'Hear the total',
              ask: 'He says “千二百円でございます。” How much is it?',
              replies: ['120 yen', '12,000 yen', '1,200 yen'],
              right: 2,
              why: '千二百 is sen nihyaku: 1,000 + 200 = 1,200. ございます is keigo for です.',
            },
            { do: 'Pay and take the bag', see: 'He hands over the change and bag with both hands: “ありがとうございました。またお越しください。” Please come again. Your reply stays polite: “ありがとうございます。”' },
          ],
          record: 'Write the whole exchange you just had with Ren, and underline every keigo word.',
          after: 'The clerk talks up and you answer in polite speech. That is how it works at every till in the country.',
        },
      },
      {
        say: 'The phone holds the biggest surprise. A caller asks for Mr. Tanaka, who is out. The clerk says: 田中は、ただいま席を外しております. No san, no keigo about Tanaka.',
        board: {
          title: 'The phone: inside and outside',
          lines: [
            'はい、つきみ商事でございます。 — company + でございます',
            '田中は、ただいま席を外しております。',
            'Tanaka is away from his desk just now.',
            'To an outsider: no さん for your own side (内 uchi)',
            '少々お待ちください · 失礼いたします (closing)',
          ],
        },
      },
      { say: 'Why no さん? To a caller, your whole company is “us” and the caller is “outside”. You lower your side to raise theirs. Your boss is on your side too.' },
      { phrase: { text: '田中は席を外しております。', say: 'Tanaka wa seki o hazushite orimasu', means: 'Tanaka is away from his desk.' } },
      {
        check: {
          ask: 'A caller asks for your colleague Ms. Kato, who is out. What does the clerk say?',
          replies: ['加藤さんはいらっしゃいません。', '加藤は席を外しております。', '加藤様は席にいません。'],
          right: 1,
          why: 'To an outsider you drop titles and lower your own side: 加藤は席を外しております. さん and いらっしゃる would raise your own colleague.',
        },
      },
      {
        say: 'At work, a few phrases do most of the job. お疲れ様です is hello and thanks between colleagues. When leaving, say お先に失礼します, and they answer お疲れ様でした.',
        board: {
          title: 'At the office',
          lines: [
            'お疲れ様です — hello / thanks for your work (colleagues)',
            '承知しました — understood (to a boss or client)',
            'お先に失礼します — I will leave before you',
            'お世話になっております — thank you for your support (opener)',
            'よろしくお願いいたします — thank you in advance',
          ],
        },
      },
      { say: 'One trap. ご苦労様です is for people below you, so you do not say it to a boss. お疲れ様 means roughly “you have worked hard”, and it is safe with everyone.' },
      { speak: { text: '少々お待ちください。', say: 'shōshō omachi kudasai · shoh-shoh oh-mah-chee koo-dah-sigh', means: 'Please wait a moment.' } },
      { speak: { text: '承知しました。', say: 'shōchi shimashita · shoh-chee shee-mahsh-tah', means: 'Understood.' } },
      { speak: { text: 'お疲れ様です。', say: 'otsukaresama desu · oh-tsoo-kah-reh-sah-mah dess', means: 'Thank you for your work.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Understood (to a boss)', accept: ['承知しました', 'しょうちしました', 'shōchi shimashita', 'shouchi shimashita', 'shoochi shimashita'], hint: 'shōchi …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please wait a moment (keigo)', accept: ['少々お待ちください', 'しょうしょうおまちください', 'shōshō omachi kudasai', 'shoushou omachi kudasai'], hint: 'shōshō omachi …' } },
      {
        listen: {
          text: 'お待たせいたしました。',
          ask: 'What is the clerk telling you?',
          replies: ['Please wait a moment', 'Sorry to keep you waiting', 'We are closing'],
          right: 1,
          why: 'Omatase itashimashita: “I have made you wait”, said when a wait is over. It is the opposite of 少々お待ちください.',
        },
      },
      {
        check: {
          ask: 'The clerk asks 以上でよろしいでしょうか。 You are done. What do you say?',
          replies: ['はい、大丈夫です。', 'はい、以上でございます。', 'いいえ、結構でございます。'],
          right: 0,
          why: 'A customer answers in plain polite speech. ございます is for the clerk’s side, and 結構です can mean either “yes” or “no thanks”.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why does the clerk say 田中は… with no さん when a customer calls?',
          look: ['inside', 'outside', 'uchi', 'soto', 'own', 'boss', 'lower', 'customer'],
          model: 'To a caller, the clerk’s company is the inside group and the caller is outside. She lowers her own side to raise the caller, so she drops titles and honorifics for her own colleague.',
        },
      },
      { say: 'You now know how to hear the top rung. Next, the small giving and receiving verbs that sit under every thank-you.' },
    ],
    recap: [
      'Keigo has two directions: sonkeigo raises them (おっしゃる), kenjōgo lowers me (申す, いたす, 伺う, 参る).',
      'Patterns: お〜ください is a request, お〜します lowers you, お〜ですか raises them. ございます is the keigo for です and あります.',
      'Shops: いらっしゃいませ, かしこまりました, お待たせいたしました, 〜円でございます. Customers answer in polite speech.',
      'To outsiders on the phone you drop titles for your own side (田中は…); at work, お疲れ様です fits everyone.',
    ],
    words: [
      { term: '尊敬語 (sonkeigo)', means: 'keigo that raises the other person', say: 'sohn-keh-goh' },
      { term: '謙譲語 (kenjōgo)', means: 'keigo that lowers the speaker', say: 'ken-joh-goh' },
      { term: 'ございます (gozaimasu)', means: 'is; there is (keigo for です and あります)', say: 'goh-zah-ee-mahss' },
      { term: 'かしこまりました (kashikomarimashita)', means: 'certainly; understood', say: 'kah-shee-koh-mah-ree-mahsh-tah' },
      { term: 'お待たせいたしました (omatase itashimashita)', means: 'sorry to keep you waiting', say: 'oh-mah-tah-seh ee-tah-shee-mahsh-tah' },
      { term: '伺う (ukagau)', means: 'to visit; to ask (humble)', say: 'oo-kah-gah-oo' },
      { term: '申す (mōsu)', means: 'to say (humble)', say: 'moh-soo' },
      { term: '少々 (shōshō)', means: 'a little; a moment', say: 'shoh-shoh' },
      { term: '承知しました (shōchi shimashita)', means: 'understood (to a boss or client)', say: 'shoh-chee shee-mahsh-tah' },
      { term: '失礼します (shitsurei shimasu)', means: 'excuse me; goodbye (formal)', say: 'shee-tsoo-reh shee-mahss' },
      { term: 'お疲れ様です (otsukaresama desu)', means: 'thank you for your work (colleagues)', say: 'oh-tsoo-kah-reh-sah-mah dess' },
      { term: 'お世話になっております (osewa ni natte orimasu)', means: 'thank you for your continued support', say: 'oh-seh-wah nee naht-teh oh-ree-mahss' },
    ],
    homework: {
      deed: 'Find and decode five real keigo phrases',
      how: 'Open a Japanese company site or a shop’s notice page (try a department store’s “お客様へのお知らせ”). Copy five keigo phrases. For each, mark whether it raises them or lowers the speaker, and write the English. Check unfamiliar words at jisho.org.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn302-3',
    title: 'Giving and receiving: “ageru”, “kureru”, “morau”',
    minutes: 14,
    goals: [
      'Choose あげる, くれる or もらう by the direction a gift moves',
      'Talk about favors with the て-form: 〜てあげる, 〜てくれる, 〜てもらう',
      'Say the polite forms to a teacher or boss: さしあげる, くださる, いただく',
    ],
    steps: [
      {
        say: 'English has one verb for giving. Japanese has three, and the choice tells which way the gift is moving. Japanese keeps that part of thanks in grammar.',
        board: {
          title: 'JPN 302 · Giving and receiving',
          lines: [
            'あげる ageru — I give OUT, to someone else',
            'くれる kureru — someone gives IN, to me',
            'もらう morau — I receive FROM someone',
            'One gift: くれる or もらう, by whose view you take',
          ],
        },
      },
      { say: 'Japan is a gift culture. People bring coworkers souvenirs, called omiyage, after a trip. These verbs keep track of who owes whom a little thanks.' },
      {
        say: 'Start with あげる, a gift going out from me. Giver, receiver に, thing を, あげる.',
        board: {
          title: 'Me → them: あげる',
          lines: [
            '私は友だちに本をあげました。',
            'Watashi wa tomodachi ni hon o agemashita.',
            'I gave my friend a book.',
            'giver は · receiver に · thing を · あげる',
          ],
        },
      },
      { phrase: { text: '私は友だちに本をあげました。', say: 'watashi wa tomodachi ni hon o agemashita', means: 'I gave my friend a book.' } },
      {
        say: 'Now くれる, a gift coming to me. The receiver is me, or my family. That is the whole rule.',
        board: {
          title: 'Them → me: くれる',
          lines: [
            '友だちは私に本をくれました。',
            'Tomodachi wa watashi ni hon o kuremashita.',
            'My friend gave me a book.',
            'The receiver is me or my family (私に · 母に)',
          ],
        },
      },
      { say: 'Never say 友だちは私に本をあげました. A gift coming to you is always くれる. With あげる it sounds as if you were not part of the story.' },
      {
        say: 'The third view is もらう, “receive”. The subject is the receiver, and the giver takes に or から. It is the same gift as くれる, seen from my side.',
        board: {
          title: 'I receive: もらう',
          lines: [
            '私は友だちに本をもらいました。',
            'Watashi wa tomodachi ni hon o moraimashita.',
            'I received a book from my friend.',
            'receiver は · giver に (or から) · thing を · もらう',
          ],
        },
      },
      { speak: { text: '友だちは私に本をくれました。', say: 'tomodachi wa watashi ni hon o kuremashita', means: 'My friend gave me a book.' } },
      { speak: { text: '私は友だちに本をもらいました。', say: 'watashi wa tomodachi ni hon o moraimashita', means: 'I received a book from my friend.' } },
      {
        check: {
          ask: 'Which says “My older sister gave me this pen”?',
          replies: ['姉は私にペンをあげました。', '姉は私にペンをくれました。', '私は姉にペンをくれました。'],
          right: 1,
          why: 'A gift coming to me is くれる, with the giver as the subject. あげる is for a gift going out.',
        },
      },
      {
        say: 'Between two other people, with neither of them me, あげる is the verb. 母は弟に本をあげました: my mother gave my brother a book.',
      },
      {
        say: 'Now someone above you. The three verbs have raised forms, and you have already met one of them.',
        board: {
          title: 'Toward someone above you',
          lines: [
            'あげる → さしあげる: I give (up to you)',
            'くれる → くださる: 先生が本をくださいました。',
            'もらう → いただく: 先生に本をいただきました。',
            'いただきます — I receive (before a meal)',
            'やる — rough; for plants and animals: 花に水をやる',
          ],
        },
      },
      { say: 'So itadakimasu, from your very first week, is keigo: “I humbly receive this.” You thank the cook, the food and everyone who made it.' },
      { phrase: { text: '先生が本をくださいました。', say: 'sensei ga hon o kudasaimashita', means: 'The teacher gave me a book. (keigo)' } },
      { phrase: { text: '先生に本をいただきました。', say: 'sensei ni hon o itadakimashita', means: 'I received a book from the teacher. (keigo)' } },
      { phrase: { text: '手伝ってくれて、ありがとう。', say: 'tetsudatte kurete, arigatō', means: 'Thank you for helping me. (to a friend)' } },
      { speak: { text: '手伝ってくれて、ありがとう。', say: 'tetsudatte kurete, arigatō · teh-tsoo-daht-teh koo-reh-teh, ah-ree-gah-toh', means: 'Thank you for helping me.' } },
      {
        say: 'The same three verbs work after a て-form, and then they are about favors. Doing something for me, for you, or having it done.',
        board: {
          title: 'Favors with て-form',
          lines: [
            '手伝ってあげる — I help (for someone)',
            '手伝ってくれる — someone helps me',
            '手伝ってもらう — I get someone’s help',
            '友だちが宿題を手伝ってくれました。',
            '先生に日本語を教えていただきました。',
          ],
        },
      },
      { say: 'The first of those sentences: Tomodachi ga shukudai o tetsudatte kuremashita. My friend helped me with my homework, and the くれる says: thank you.' },
      { say: 'This is also how you thank people: 手伝ってくれて、ありがとう. To someone above you: 教えてくださって、ありがとうございます.' },
      { say: 'A caution. 〜てあげる can sound as if you do a favor from a higher place. To a boss, offer with お持ちしましょうか: shall I carry it for you?' },
      { say: 'When you hand over a gift, humility is polite: つまらないものですが… “It is nothing much, but…”. A ritual, not an insult. Receive gifts with both hands.' },
      // the third lab: the arrows, at the demonstration table
      {
        lab: {
          title: 'Which way does the gift go?',
          at: 0,
          intro: 'Come to the demonstration table. I have drawn two circles on the board: “me and my family”, and “other”. Put the right verb on each arrow.',
          steps: [
            { do: 'Look at the board', see: 'An arrow from “me” to “other” is labeled あげる. An arrow from “other” to “me” is labeled くれる. The professor taps the second one: “This one catches people out.”' },
            {
              do: 'A friend hands you a pen',
              ask: 'The arrow goes into “me” and the friend is the subject. Which verb?',
              replies: ['あげる', 'くれる', 'もらう'],
              right: 1,
              why: 'A gift coming to me with the giver as the subject is くれる: 友だちがペンをくれた.',
            },
            {
              do: 'You hand your friend a pen',
              ask: 'The arrow goes out from “me”. Which verb?',
              replies: ['くれる', 'もらう', 'あげる'],
              right: 2,
              why: 'A gift going out is あげる: 私が友だちにペンをあげた.',
            },
            {
              do: 'The same gift, you are the subject',
              ask: '私は友だちにペンを____。 Which ending says “I received it”?',
              replies: ['あげました', 'もらいました', 'くれました'],
              right: 1,
              why: 'With me as the subject, I receive: もらいました, with 友だちに for the giver.',
            },
            {
              do: 'Your teacher gives you a pen',
              ask: 'Which is the most respectful verb for the teacher’s act?',
              replies: ['くださる', 'くれる', 'さしあげる'],
              right: 0,
              why: 'くださる is the raised form of くれる. さしあげる is for your own giving up to someone.',
            },
            {
              do: 'Two other people',
              ask: 'Ayaka, not you, gives Yuki a book. Which verb for Ayaka’s act?',
              replies: ['あげる', 'くれる', 'もらう'],
              right: 0,
              why: 'Neither is me or my family, so it is あげる: アヤカさんはユキさんに本をあげました。',
            },
          ],
          record: 'Write three sentences about a gift or a favor in your own week: one あげる, one くれる, one もらう.',
          after: 'Once you feel the arrows, the verbs stop being a puzzle. You are always asking: where is the thing going, and who is it going to?',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): My friend gave me a book.', accept: ['友だちは私に本をくれました', '友だちが私に本をくれました', 'ともだちはわたしにほんをくれました', 'tomodachi wa watashi ni hon o kuremashita', 'tomodachi ga watashi ni hon o kuremashita', 'tomodachi wa watashi ni hon wo kuremashita'], hint: 'tomodachi wa watashi ni … kuremashita' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you for helping (to a friend)', accept: ['手伝ってくれてありがとう', 'てつだってくれてありがとう', 'tetsudatte kurete arigatō', 'tetsudatte kurete arigatou', 'tetsudatte kurete arigatoo'], hint: 'tetsudatte … arigatō' } },
      {
        listen: {
          text: '先生にいただきました。',
          ask: 'What happened?',
          replies: ['The teacher gave the speaker something', 'The speaker gave the teacher something', 'The teacher thanked the speaker'],
          right: 0,
          why: 'Sensei ni itadakimashita: the speaker received it from the teacher. いただく is the humble もらう.',
        },
      },
      {
        check: {
          ask: 'You received a book from your boss. Which is the most polite way to say it?',
          replies: ['部長に本をもらいました。', '部長が本をあげました。', '部長に本をいただきました。'],
          right: 2,
          why: 'いただく is the humble verb for receiving from someone above you. もらう is fine with friends, and あげる goes the wrong way.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three verbs, and next to each one draw a small arrow showing which way the gift goes.',
          example: 'あげる: 私 → 友だち · くれる: 友だち → 私 · もらう: 私 ← 友だち',
        },
      },
      { say: 'Good. Last time, the small habits that make a conversation smooth: the sounds of listening, and the art of a gentle no.' },
    ],
    recap: [
      'あげる is a gift going out, くれる a gift coming to me or my family, もらう is receiving; the particle に marks the other person.',
      'Never あげる for a gift to you: 友だちは私に本をくれました. もらう makes me the subject: 私は友だちに本をもらいました.',
      'To someone above you: さしあげる (give), くださる (they give me), いただく (I receive).',
      'After a て-form they become favors: 手伝ってくれる, 教えてもらう, 教えていただく. Thank people with 〜てくれて、ありがとう.',
    ],
    words: [
      { term: 'あげる (ageru)', means: 'to give (out, away from me)', say: 'ah-geh-roo' },
      { term: 'くれる (kureru)', means: 'to give (to me or my family)', say: 'koo-reh-roo' },
      { term: 'もらう (morau)', means: 'to receive', say: 'moh-rah-oo' },
      { term: 'さしあげる (sashiageru)', means: 'to give (humble, up to someone)', say: 'sah-shee-ah-geh-roo' },
      { term: 'くださる (kudasaru)', means: 'to give me (raising the giver)', say: 'koo-dah-sah-roo' },
      { term: 'いただく (itadaku)', means: 'to receive (humble)', say: 'ee-tah-dah-koo' },
      { term: '手伝う (tetsudau)', means: 'to help', say: 'teh-tsoo-dah-oo' },
      { term: '教える (oshieru)', means: 'to teach; to tell', say: 'oh-shee-eh-roo' },
      { term: '宿題 (shukudai)', means: 'homework', say: 'shoo-koo-dah-ee' },
      { term: 'お土産 (omiyage)', means: 'a souvenir gift brought back from a trip', say: 'oh-mee-yah-geh' },
      { term: 'つまらないものですが (tsumaranai mono desu ga)', means: 'it is nothing much, but… (offering a gift)', say: 'tsoo-mah-rah-nah-ee moh-noh dess gah' },
    ],
    homework: {
      deed: 'Thank three real people with 〜てくれて or 〜ていただいて',
      how: 'Think of three people who helped you this week. Write a short Japanese thank-you line for each, using 〜てくれて、ありがとう for a friend or 〜てくださって、ありがとうございます for someone above you. Send one to a real person or say it aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn302-4',
    title: 'Keeping it smooth: aizuchi, soft refusals and “ne”',
    minutes: 14,
    goals: [
      'Keep a conversation going with aizuchi, the sounds of listening',
      'Decline an invitation softly, without a flat no',
      'Use ね, よ and よね the way Japanese speakers do',
    ],
    steps: [
      {
        say: 'This last lesson is about the part of Japanese that no grammar chart shows: the small sounds that keep a conversation warm.',
        board: {
          title: 'JPN 302 · Keeping it smooth',
          lines: [
            'Aizuchi (相づち): little sounds that say “I am listening”',
            'Soft refusals: a no without saying いいえ',
            'ね, よ and よね: share, tell and check',
            'Goal: be someone good to talk to',
          ],
        },
      },
      { say: 'Listen to two people talk in Japanese and you hear small sounds from the listener: はい, ええ, そうですか. They are not interruptions. They mean: go on.' },
      {
        say: 'These are the aizuchi you will use most. Pick them by how formal you want to be.',
        board: {
          title: 'Aizuchi',
          lines: [
            'はい / ええ — yes, I am following (polite)',
            'うん — uh-huh (casual: friends)',
            'そうですか / そうなんですか — oh, I see; really?',
            'そうですね — that’s right; true',
            'へえ / 本当ですか — wow; really?',
          ],
        },
      },
      { say: 'そうですね and そうですか are not the same. そうですね: “you are right”, I share it. そうですか: “oh, is that so?”, new to me. Mix them up and you say the wrong thing.' },
      { say: 'Careful: はい as aizuchi means “I hear you”, not “I agree”. A listener may say はい, はい all through a request and still say no at the end.' },
      { say: 'On the phone aizuchi matter even more, since no one can see you nod. A silent line feels like a dropped call. Say はい aloud, and say it often.' },
      { say: 'Fillers help too. ええと is “let me see”. あのう is a gentle “um”, and also “excuse me”. They buy you time and signal that you are about to speak.' },
      { phrase: { text: 'そうですか。', say: 'sō desu ka · soh dess kah', means: 'Oh, is that so? (news to you)' } },
      { phrase: { text: 'そうですね。', say: 'sō desu ne · soh dess neh', means: 'That’s right. (I agree)' } },
      { speak: { text: 'へえ、本当ですか。', say: 'hē, hontō desu ka · heh, hohn-toh dess kah', means: 'Wow, really?' } },
      { phrase: { text: 'いえいえ、まだまだです。', say: 'ieie, mada mada desu · ee-eh ee-eh, mah-dah mah-dah dess', means: 'No, no, I still have far to go.' } },
      { speak: { text: 'いい天気ですね。', say: 'ii tenki desu ne · ee tehn-kee dess neh', means: 'Nice weather, isn’t it?' } },
      {
        say: 'Now the gentle no. A direct いいえ or だめです can sound harsh to many Japanese ears. The no lives in the softness.',
        board: {
          title: 'Ways to say no softly',
          lines: [
            'ちょっと… — it’s a bit… (trailing off says it)',
            '難しいですね — that’s difficult, isn’t it',
            '考えておきます — I’ll think about it (often a no)',
            'せっかくですが… — it’s kind of you, but…',
            '遠慮しておきます — I’ll pass, thank you',
          ],
        },
      },
      { say: '考えておきます may be a real maybe, or a polite no. Tone and what comes after tell you. With a friend, a gentle follow-up question clears it up.' },
      {
        say: 'Here is a recipe for refusing an invitation. Four short parts. You used the same idea in JPN 202, when you declined with a reason.',
        board: {
          title: 'A soft refusal in four parts',
          lines: [
            '1  Thanks: ありがとうございます。',
            '2  Sorry: すみません、',
            '3  Reason, trailing off: その日はちょっと…。',
            '4  Another time: また今度、誘ってください。',
          ],
        },
      },
      { phrase: { text: 'すみません、その日はちょっと…。', say: 'sumimasen, sono hi wa chotto', means: 'Sorry, that day is a bit… (declining softly)' } },
      { speak: { text: 'また今度、誘ってください。', say: 'mata kondo, sasotte kudasai · mah-tah kohn-doh, sah-soht-teh koo-dah-sigh', means: 'Invite me again next time.' } },
      { say: 'And a modest answer to a compliment. When someone says 日本語がお上手ですね, a classic reply is いえいえ、まだまだです: no, no, I have a long way to go.' },
      {
        say: 'Last, ね and よ at the end of a sentence. They say more than any word before them.',
        board: {
          title: 'ね, よ and よね',
          lines: [
            'ね — shares: いい天気ですね。 Nice weather, isn’t it?',
            'よ — tells: 電車は遅れますよ。 The train will be late, you know.',
            'よね — checks: 明日は休みですよね。 Tomorrow is off, right?',
            'Answer a ね with ね: そうですね。',
            'Use よ gently with someone above you',
          ],
        },
      },
      { say: 'Small talk starts with the season. You saw the season words on the wall: だんだん寒くなりましたね. “It has gotten colder, hasn’t it?” The answer is そうですね.' },
      { say: 'ね says “we feel this together”. Without it Japanese can sound cold. On every sentence it sounds childish. Save it for where you want to share.' },
      { say: 'One more tool, from last time. When you miss something, do not just say えっ. Say もう一度言っていただけませんか: could you say that once more? いただく is at work again.' },
      // the fourth lab: a talk with Mrs. Shirakawa
      {
        lab: {
          title: 'A conversation at the tea table',
          at: 1,
          intro: 'Sit with Mrs. Shirakawa a last time. She will chat, invite you somewhere, and you answer the way a smooth speaker does.',
          steps: [
            {
              do: 'She looks at the moon window',
              ask: 'Mrs. Shirakawa says “だんだん寒くなりましたね。” What is a natural reply?',
              replies: ['そうですね。', 'いいえ。', '知りません。'],
              right: 0,
              why: 'She spoke of the season, with ね, to share the feeling. そうですね agrees, and the chat can start.',
            },
            {
              do: 'She invites you',
              ask: '“来週の土曜日に、ここでお茶会があるんですよ。” You are busy. What is the softest way to refuse?',
              replies: ['行きません。', 'だめです。', 'すみません、その日はちょっと…。'],
              right: 2,
              why: 'Sorry, a reason left unfinished and a trailing off: the refusal is in the softness. 行きません is a flat no.',
            },
            { do: 'Add the last part', see: 'You add: “また今度、誘ってください。” Mrs. Shirakawa smiles: “そうですか。ええ、また今度ぜひ。” Your refusal worked, and no one lost face. Nothing was ever said as plainly as no.' },
            {
              do: 'She praises your Japanese',
              ask: '“日本語がお上手ですね。” Which reply is the modest one?',
              replies: ['はい、上手です。', 'いえいえ、まだまだです。', 'それは当然です。'],
              right: 1,
              why: 'いえいえ、まだまだです: no, no, not yet. Japanese speakers play their skill down, and a plain はい sounds proud.',
            },
            {
              do: 'She speaks fast about the sweets',
              ask: 'You missed it. Which request is polite?',
              replies: ['もう一度言って。', 'もう一度言え。', 'もう一度言っていただけませんか。'],
              right: 2,
              why: 'いただけませんか is the polite “could you…?”. 言って is casual and 言え is a rough command.',
            },
          ],
          record: 'Write a three-line chat: a remark on the season, a reply with ね, and a soft refusal of an invitation.',
          after: 'You did not say no once, and she still understood you. That is the art. It is also the best listening trick I know.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Nice weather, isn’t it?', accept: ['いい天気ですね', 'いいお天気ですね', 'よい天気ですね', 'いいてんきですね', 'いいおてんきですね', 'ii tenki desu ne', 'ii otenki desu ne', 'yoi tenki desu ne'], hint: 'ii … desu ne' } },
      { translate: { ask: 'Type the aizuchi for “Oh, is that so?” (romaji is fine)', accept: ['そうですか', 'sō desu ka', 'sou desu ka', 'soo desu ka'], hint: 'sō … ka' } },
      {
        listen: {
          text: 'すみません、その日はちょっと…。',
          ask: 'What is the speaker doing?',
          replies: ['Declining politely', 'Accepting happily', 'Asking for the date'],
          right: 0,
          why: 'Sumimasen, sono hi wa chotto…: sorry, that day is a bit… The unfinished ちょっと… is the no.',
        },
      },
      {
        check: {
          ask: 'A coworker tells you a long story and you say nothing at all. What might they think?',
          replies: ['That you agree completely', 'That you are being very polite', 'That you are not listening'],
          right: 2,
          why: 'In Japanese a listener is expected to give aizuchi. Silence can feel like you have switched off.',
        },
      },
      {
        check: {
          ask: 'You want to share a feeling about the day. Which says “Nice weather, isn’t it?”',
          replies: ['いい天気です。', 'いい天気ですよ。', 'いい天気ですね。'],
          right: 2,
          why: 'ね invites the listener to share the feeling. よ would tell them a fact they might not know.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how a polite Japanese speaker says no to an invitation without saying いいえ.',
          look: ['thanks', 'sorry', 'reason', 'chotto', 'trail', 'another time'],
          model: 'Thank the person, say sorry, give a short reason and trail off with ちょっと…, then suggest another time. The refusal is in the softness, not in the word いいえ.',
        },
      },
      { say: 'That is the class. You can speak at three levels, hear shop keigo, follow gifts and favors, and keep a talk warm. Go and use it. People will be glad.' },
    ],
    recap: [
      'Aizuchi (はい, ええ, そうですか, そうですね, へえ) say “I am listening”; はい does not mean “I agree”.',
      'そうですね agrees, そうですか takes in news; ええと and あのう are gentle fillers.',
      'A soft refusal: thanks, sorry, a short reason trailing off (ちょっと…), then another time. 考えておきます is often a polite no.',
      'ね shares a feeling, よ tells, よね checks; answer a ね with ね. The modest reply to praise is いえいえ、まだまだです.',
    ],
    words: [
      { term: '相づち (aizuchi)', means: 'the little sounds of listening', say: 'ah-ee-zoo-chee' },
      { term: 'そうですね (sō desu ne)', means: 'that’s right; I agree', say: 'soh dess neh' },
      { term: 'そうですか (sō desu ka)', means: 'oh, is that so?', say: 'soh dess kah' },
      { term: 'ええと (eeto)', means: 'let me see; um', say: 'eh-toh' },
      { term: 'ちょっと (chotto)', means: 'a bit… (a soft refusal)', say: 'choht-toh' },
      { term: 'せっかくですが (sekkaku desu ga)', means: 'it is kind of you, but…', say: 'seh-kah-koo dess gah' },
      { term: '遠慮します (enryo shimasu)', means: 'I’ll pass; I’d rather not impose', say: 'en-ryoh shee-mahss' },
      { term: '考えておきます (kangaete okimasu)', means: 'I’ll think about it', say: 'kahn-gah-eh-teh oh-kee-mahss' },
      { term: '今度 (kondo)', means: 'next time; this time', say: 'kohn-doh' },
      { term: '誘う (sasou)', means: 'to invite', say: 'sah-soh-oo' },
      { term: 'いえいえ (ieie)', means: 'no, no (waving off a compliment)', say: 'ee-eh ee-eh' },
      { term: 'まだまだです (mada mada desu)', means: 'I still have far to go', say: 'mah-dah mah-dah dess' },
      { term: 'ね (ne)', means: 'sentence ending: isn’t it? (sharing)', say: 'neh' },
      { term: 'よ (yo)', means: 'sentence ending: you know (telling)', say: 'yoh' },
    ],
    homework: {
      deed: 'Tally aizuchi in ten minutes of real Japanese conversation',
      how: 'Watch ten minutes of a Japanese interview, vlog or drama with Japanese subtitles. Keep a tally of every aizuchi you hear (はい, ええ, そうですね, そうですか, へえ…). Write down two soft refusals or ね sentences you catch, then say them aloud.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A clerk says お待ちください. Which level of speech is that?',
    replies: ['Casual', 'Slang', 'Keigo', 'Polite (です and ます)'],
    right: 2,
    why: 'お + the stem of 待つ + ください is the keigo request. 待って is casual and 待ってください is polite.',
  },
  {
    ask: 'At a business meeting, which is the humble way to give your name?',
    replies: ['田中と申します。', '田中だ。', '田中でいらっしゃいます。', '田中ですか。'],
    right: 0,
    why: '申す is the humble “say”: 田中と申します, I am called Tanaka. だ is casual, いらっしゃる would raise yourself, and か asks a question.',
  },
  {
    ask: 'You offer a guest a cake. Which verb raises the guest’s eating?',
    replies: ['いただく', '召し上がる', '申す', '参る'],
    right: 1,
    why: '召し上がる raises the other person’s eating: どうぞ、召し上がってください. いただく lowers your own.',
  },
  {
    ask: 'A caller asks for your colleague Mr. Tanaka, who is away. What do you say?',
    replies: ['田中は席を外しております。', '田中さんはいらっしゃいません。', '田中様は席を外されました。', '田中は席にいない。'],
    right: 0,
    why: 'To an outsider you lower your own side and drop titles: 田中は席を外しております. さん and いらっしゃる would raise a colleague.',
  },
  {
    ask: 'Which sentence says “My friend gave me this pen”?',
    replies: ['友だちは私にペンをあげました。', '友だちは私にペンをくれました。', '友だちは私にペンをもらいました。', '私は友だちにペンをくれました。'],
    right: 1,
    why: 'A gift coming to me is くれる, with the giver as subject. あげる goes the wrong way, and もらう makes the friend the receiver.',
  },
  {
    ask: 'You received a book from your teacher. Which is the most polite way to say so?',
    replies: ['先生に本をもらいました。', '先生が本をくれました。', '先生に本をいただきました。', '先生に本をあげました。'],
    right: 2,
    why: 'いただく is the humble “receive”, right for someone above you. もらう is for friends, and あげる is a gift going the other way.',
  },
  {
    ask: 'What does a speaker thank you for with 手伝ってくれて、ありがとう?',
    replies: ['For giving a gift', 'For being late', 'For leaving early', 'For helping'],
    right: 3,
    why: '手伝って is the て-form of “help”, and くれて says it was for me: thank you for helping me.',
  },
  {
    ask: 'A friend invites you out and you cannot go. Which refusal is the softest?',
    replies: ['行きません。', 'だめです。', '行かない。', 'すみません、その日はちょっと…。'],
    right: 3,
    why: 'Sorry, a reason left unfinished, and a trailing off: the no lives in the softness. The others are flat refusals.',
  },
  {
    ask: 'While you ask for a favor, your listener keeps saying はい, はい. What does it most likely mean?',
    replies: ['I am following you, not necessarily agreeing', 'Yes, I will do it', 'Please stop talking', 'I am angry'],
    right: 0,
    why: 'Aizuchi はい means “I hear you”. Whether the answer is yes shows later, in what is said at the end.',
  },
  {
    ask: 'At the end of いい天気ですね, what does ね do?',
    replies: ['It turns the sentence into an order', 'It asks the listener to share the feeling', 'It puts the sentence in the past', 'It makes it a polite request'],
    right: 1,
    why: 'ね seeks shared feeling: nice weather, isn’t it? よ would tell something new, and よね would check what you believe.',
  },
];
