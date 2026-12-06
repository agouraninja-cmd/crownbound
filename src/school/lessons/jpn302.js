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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jpn302-5',
    title: 'Right level, wrong level: fixing mixed-up speech',
    minutes: 14,
    goals: [
      'Spot the four most common level mistakes in a sentence',
      'Fix a sentence that raises yourself or lowers the other person',
      'Run a quick check on your own sentence before you say it',
    ],
    steps: [
      {
        say: 'Welcome to practice. Unit one gave you the ladder. Now you will do the work interpreters do all day: hear a mistake, name it and fix it.',
        board: {
          title: 'JPN 302 · Fixing level mistakes',
          lines: [
            'Mistake 1: mixing levels without meaning to',
            'Mistake 2: raising yourself (keigo on MY action)',
            'Mistake 3: lowering them (humble on THEIR action)',
            'Mistake 4: a casual phrase for a boss or client',
          ],
        },
      },
      { say: 'Mistake one is mixing. A sentence that starts in です-ます and ends in plain form, like 明日は行きます、でも雨だと行かない, sounds jumpy.' },
      {
        say: 'But careful: plain form inside a sentence is normal. 雨が降ると思います is correct. Only the END of the sentence sets the level.',
        board: {
          title: 'Mixed, or fine?',
          lines: [
            '雨が降ると思います。 — fine (plain inside, polite end)',
            '明日は行きます。でも雨だと行かない。 — mixed ✗',
            '明日は行きます。でも雨なら行きません。 — fixed ✓',
            'Pick one level for the sentence ends. Keep it.',
          ],
        },
      },
      { say: 'Why does level matter this much? Level is read as attitude. A slip into plain speech with a client can sound like you stopped taking them seriously.' },
      { say: 'Mistake two is the most famous. Keigo on your own action. 私がいらっしゃいます says “I, the honored one, will come”. Use 参ります.' },
      {
        say: 'Mistake three is the reverse, and shops hear it all the time. お客様が参りました lowers the customer. Say お客様がいらっしゃいました.',
        board: {
          title: 'Whose action? Then pick',
          lines: [
            'Their action → raise it: いらっしゃる, おっしゃる, 召し上がる',
            'My action → lower it: 参る, 申す, いただく, 伺う',
            '私が参ります ✓ · 私がいらっしゃいます ✗',
            'お客様がいらっしゃいました ✓ · お客様が参りました ✗',
          ],
        },
      },
      { say: 'Learners who have just found keigo often use it on everything, including themselves. Remember: keigo raises others, and for yourself you only lower.' },
      { say: 'Mistake four is the wrong phrase. 了解しました is common, but many guides say it sounds too casual for a boss. 承知しました or かしこまりました is safer.' },
      {
        say: 'Same with thanks for work. ご苦労様です goes down, from a boss to a worker. Up or sideways, use お疲れ様です.',
        board: {
          title: 'Swap these for a boss',
          lines: [
            '了解です → 承知しました / かしこまりました',
            'ご苦労様です → お疲れ様です',
            'わかった → わかりました (or 承知しました)',
            'どうも → ありがとうございます',
          ],
        },
      },
      { say: 'Good. The tea-room lab is next, where you will mark a few cards. Say each answer aloud before you click it, because speaking trains your ear.' },
      { say: 'Here is a three-question check to run before you speak. Who is acting? Who is listening? Is my verb pointing the right way?' },
      { phrase: { text: '私が参ります。', say: 'watashi ga mairimasu', means: 'I will come / go. (humble)' } },
      { phrase: { text: 'お客様がいらっしゃいました。', say: 'okyakusama ga irasshaimashita', means: 'The customer has arrived.' } },
      { phrase: { text: '承知しました。', say: 'shōchi shimashita', means: 'Understood. (to a boss)' } },
      { phrase: { text: '先生がおっしゃいました。', say: 'sensei ga osshaimashita', means: 'The teacher said so. (raising the teacher)' } },
      {
        lab: {
          title: 'Marking Ren’s practice cards',
          at: 1,
          intro: 'Ren is practicing his tea-room lines, and Mrs. Shirakawa has asked you to mark the cards. Ask yourself: whose action, and which way?',
          steps: [
            { do: 'Take the first card from Ren', see: 'Ren reads it aloud. Mrs. Shirakawa leans on her cushion and says gently, “Our guests hear every word, you know.”' },
            {
              do: 'Mark: “お客様が参りました。”',
              ask: 'Ren tells Mrs. Shirakawa a guest has arrived. What is wrong?',
              replies: ['Nothing, it is correct', 'It lowers the guest: use いらっしゃいました', 'It raises Ren: use 参ります'],
              right: 1,
              why: '参る is humble, but the guest is the one coming. Raise the guest: お客様がいらっしゃいました.',
            },
            {
              do: 'Mark: “私が先に召し上がります。”',
              ask: 'Ren tells a guest he will eat first. What is wrong?',
              replies: ['It is too casual', 'It uses the wrong particle', 'It raises Ren’s own eating: use いただきます'],
              right: 2,
              why: '召し上がる raises the eater. For your own meal say いただきます. Raising yourself is mistake two.',
            },
            {
              do: 'Mark: “了解です。” (to Mrs. Shirakawa)',
              ask: 'Ren answers his boss with 了解です. What is the safer reply?',
              replies: ['承知しました', 'ご苦労様です', 'わかった'],
              right: 0,
              why: '承知しました is the safe, polite “understood” for a boss. ご苦労様です goes downward, and わかった is plain speech.',
            },
            { do: 'Hand the corrected cards back', see: 'Ren reads them again, and this time every verb points the right way. Mrs. Shirakawa nods: “Good. Now say them as if you mean it.”' },
          ],
          record: 'Write one mistaken sentence you made in Japanese this month, and fix it with the three-question check.',
          after: 'You just did what a good interpreter does in half a second. Who acts, who listens, which way. Keep asking.',
        },
      },
      { speak: { text: '私が参ります。', say: 'watashi ga mairimasu', means: 'I will come. (humble)' } },
      { speak: { text: 'お客様がいらっしゃいました。', say: 'okyakusama ga irasshaimashita', means: 'The customer has arrived.' } },
      { speak: { text: 'かしこまりました。', say: 'kashikomarimashita', means: 'Certainly; understood.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The customer has arrived (raise the customer)', accept: ['お客様がいらっしゃいました', 'おきゃくさまがいらっしゃいました', 'okyakusama ga irasshaimashita'], hint: 'okyakusama ga irassha…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I will go (humble)', accept: ['私が参ります', 'わたしがまいります', 'watashi ga mairimasu', '参ります', 'mairimasu'], hint: 'mairi…' } },
      {
        listen: {
          text: '先生が参りました。',
          ask: 'What is wrong with this sentence?',
          replies: ['Nothing is wrong', 'It lowers the teacher: use いらっしゃいました', 'It is far too polite'],
          right: 1,
          why: '参る lowers the one who comes. For a teacher, say 先生がいらっしゃいました.',
        },
      },
      {
        check: {
          ask: 'Which sentence is correct to say about YOURSELF at a client meeting?',
          replies: ['私が資料をご覧になります。', '私が資料を拝見します。', '私が資料をご覧になりました。'],
          right: 1,
          why: '拝見する is the humble “look at”: it lowers your own action. ご覧になる raises the looker, so it is for them.',
        },
      },
      {
        check: {
          ask: 'A friend writes: 「部長が申しました。」 What is the mistake?',
          replies: ['部長 should not be used', 'The ending should be plain', '申す lowers 部長: use おっしゃいました'],
          right: 2,
          why: '申す is humble, for your own “say”. A department head’s words are raised: 部長がおっしゃいました.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three-question check in your own words, and one sentence from your own life you could test with it.',
          example: 'Who acts? Who listens? Which way does my verb point? · 私が参ります。',
        },
      },
      { say: 'Next, we make those verbs automatic with a drill, and meet the patterns that cover verbs without a special form.' },
    ],
    recap: [
      'Four common mistakes: mixed endings, keigo on yourself, humble on them, and a casual phrase for a boss.',
      'Only the sentence end sets the level; plain form inside a clause is normal (雨が降ると思います).',
      'Their action rises (いらっしゃる, おっしゃる); your action lowers (参る, 申す, 拝見する).',
      'Run three questions before you speak: who acts, who is listening, which way does the verb point.',
    ],
    words: [
      { term: '参る (mairu)', means: 'to go or come (humble)', say: 'mah-ee-roo' },
      { term: 'いらっしゃる (irassharu)', means: 'to be, go or come (raising them)', say: 'ee-rahs-shah-roo' },
      { term: 'おっしゃる (ossharu)', means: 'to say (raising them)', say: 'ohs-shah-roo' },
      { term: '拝見する (haiken suru)', means: 'to look at (humble)', say: 'high-ken soo-roo' },
      { term: 'ご覧になる (goran ni naru)', means: 'to look at (raising them)', say: 'goh-rahn nee nah-roo' },
      { term: 'お客様 (okyakusama)', means: 'customer; guest (respectful)', say: 'oh-kyah-koo-sah-mah' },
      { term: '部長 (buchō)', means: 'department head', say: 'boo-choh' },
      { term: 'かしこまりました (kashikomarimashita)', means: 'certainly; understood', say: 'kah-shee-koh-mah-ree-mahsh-tah' },
      { term: '了解 (ryōkai)', means: 'got it (casual for a boss)', say: 'ryoh-kigh' },
      { term: '間違い (machigai)', means: 'a mistake', say: 'mah-chee-guy' },
    ],
    homework: {
      deed: 'Find and fix ten level mistakes in your own Japanese',
      how: '1) Write ten Japanese sentences you might say to a boss, a client or a teacher. 2) Run the three-question check on each. 3) Mark each one right or wrong, and rewrite the wrong ones. 4) Look up any verb you doubt on jisho.org. Keep the page.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jpn302-6',
    title: 'Keigo verbs under pressure: raising and lowering',
    minutes: 14,
    goals: [
      'Switch a plain verb to its raised or lowered form quickly',
      'Build お〜になる and お〜する for verbs with no special form',
      'Avoid double honorifics such as おっしゃられる',
    ],
    steps: [
      {
        say: 'Today is a drill. Keigo is like a multiplication table: slow at first, then automatic. Say each answer aloud before the board shows it.',
        board: {
          title: 'JPN 302 · Keigo drill',
          lines: [
            'Special verbs: learn them as pairs',
            'Everything else: お〜になる (them) · お〜する (me)',
            'Noun + する: ご〜になる · ご〜する',
            'Never stack two honorifics on one verb',
          ],
        },
      },
      { say: 'Start with the special verbs, which no rule builds. You met five last time. Here are five more pairs; two raised forms follow the next pattern.' },
      {
        say: 'Here they are on the board. Remember each as raised for them, lowered for me.',
        board: {
          title: 'More verb pairs',
          lines: [
            'いる: いらっしゃる (them) · おる (me)',
            '知っている: ご存じ (them) · 存じております (me)',
            '聞く: お聞きになる (them) · 伺う (me)',
            '会う: お会いになる (them) · お目にかかる (me)',
            '見せる: お見せになる (them) · お見せする (me)',
          ],
        },
      },
      { say: 'The “me” form of いる is おる. That is why you hear 席を外しております. It is also the ます-form of おる, ております, the polite “I am doing”.' },
      {
        say: 'For a verb with no special form, use the pattern. お plus the stem raises the other person: お書きになる. Take the ます off and add になる.',
        board: {
          title: 'The pattern for them',
          lines: [
            '書く → お書きになる  (they write)',
            '帰る → お帰りになる  (they go home)',
            '読む → お読みになる  (they read)',
            '利用する → ご利用になる  (they use it)',
          ],
        },
      },
      { say: 'You already know this stem. It is the one before ます: 書きます gives 書き. So the pattern costs you nothing new to learn, only a new ending.' },
      {
        say: 'The same stem works for lowering yourself. お plus the stem plus する, and it becomes humble. Nouns from Chinese take ご.',
        board: {
          title: 'The pattern for me',
          lines: [
            '送る → お送りします  (I will send it)',
            '持つ → お持ちします  (I will carry it)',
            '案内する → ご案内します  (I will guide you)',
            '連絡する → ご連絡します  (I will contact you)',
          ],
        },
      },
      { say: 'Both patterns use one stem and flip the ending. になる says they act, and する says I act. If you can tell who acts, you can pick the ending.' },
      { say: 'One reading rule. Chinese-origin words like 連絡 take ご. Native words like 送る and 持つ take お. A few exceptions exist, so check a dictionary.' },
      {
        say: 'Now a warning, because you will hear it every day. Double honorifics, such as おっしゃられる, pile two raisers on one verb.',
        board: {
          title: 'Do not stack',
          lines: [
            'おっしゃられる ✗ → おっしゃる ✓',
            'お読みになられる ✗ → お読みになる ✓',
            'Two raisers on one verb is “too much”',
            'Many people say it anyway. You need not.',
          ],
        },
      },
      { say: 'Why do people stack? They want to be extra polite. Most style guides call it wrong, so you hear it and you do not copy it. One clean raiser is enough.' },
      { phrase: { text: 'ご案内します。', say: 'goannai shimasu', means: 'I will show you the way. (humble)' } },
      { phrase: { text: 'お送りします。', say: 'ookuri shimasu', means: 'I will send it to you. (humble)' } },
      { phrase: { text: '何時にお帰りになりますか。', say: 'nanji ni okaeri ni narimasu ka', means: 'What time will you go home?' } },
      { phrase: { text: '明日、伺います。', say: 'ashita, ukagaimasu', means: 'I will visit tomorrow. (humble)' } },
      { speak: { text: 'ご連絡します。', say: 'gorenraku shimasu', means: 'I will contact you.' } },
      { speak: { text: 'お持ちします。', say: 'omochi shimasu', means: 'I will carry it for you.' } },
      { speak: { text: 'お書きになりましたか。', say: 'okaki ni narimashita ka', means: 'Did you write it? (raising them)' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I will send it (humble pattern)', accept: ['お送りします', 'おおくりします', 'ookuri shimasu', 'okuri shimasu'], hint: 'o…ri shimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Did you read it? (raising them)', accept: ['お読みになりましたか', 'およみになりましたか', 'oyomi ni narimashita ka'], hint: 'oyomi ni …' } },
      {
        listen: {
          text: 'ご案内いたします。',
          ask: 'Who will do the guiding?',
          replies: ['The listener will guide the speaker', 'The speaker will guide the listener', 'Someone not in the room'],
          right: 1,
          why: 'ご + noun + いたします lowers the speaker’s own action: “I will show you.” It is the shop and hotel pattern.',
        },
      },
      {
        check: {
          ask: 'The guest is leaving. Which sentence raises the GUEST’S going home?',
          replies: ['お帰りします', 'お帰りになります', 'お帰りいたします'],
          right: 1,
          why: 'お + stem + になる raises them: お帰りになります. お帰りします and お帰りいたします would lower the guest’s own action.',
        },
      },
      {
        check: {
          ask: 'You offer to send a file to a client. Which is correct?',
          replies: ['お送りになります', 'お送りします', 'お送りになられます'],
          right: 1,
          why: 'お + stem + します lowers you: “I will send it.” お送りになる raises the other person, and ‑になられる stacks honorifics.',
        },
      },
      {
        check: {
          ask: 'A colleague says 社長がおっしゃられました. What should you think?',
          replies: ['It is perfect keigo', 'It stacks two raisers; おっしゃいました is enough', 'It lowers the president'],
          right: 1,
          why: 'おっしゃる already raises. Adding られる stacks a second raiser. Most guides prefer おっしゃいました.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, what is the difference between お書きになる and お書きする?',
          look: ['them', 'me', 'raise', 'lower', 'other person', 'humble', 'own'],
          model: 'お書きになる raises the other person’s action: they write. お書きする lowers my own action: I will write it for you. The same stem points two different ways.',
        },
      },
      { say: 'You can now make keigo on the fly. Next we practice the other half of respect: favors, requests and thanks.' },
    ],
    recap: [
      'Learn special verbs as pairs: いらっしゃる/おる, ご存じ/存じております, お聞きになる/伺う, お会いになる/お目にかかる.',
      'For other verbs, お〜になる raises them and お〜する (ご〜する for Chinese-origin nouns) lowers you.',
      'おる becomes ております: 席を外しております means “is away from the desk”.',
      'One clean raiser is enough: おっしゃる, not おっしゃられる.',
    ],
    words: [
      { term: 'おる (oru)', means: 'to be; to exist (humble)', say: 'oh-roo' },
      { term: 'ご存じ (gozonji)', means: 'knowing (raising them)', say: 'goh-zohn-jee' },
      { term: '存じております (zonjite orimasu)', means: 'I know (humble)', say: 'zohn-jee-teh oh-ree-mahss' },
      { term: 'お目にかかる (ome ni kakaru)', means: 'to meet (humble)', say: 'oh-meh nee kah-kah-roo' },
      { term: 'お〜になる (o〜 ni naru)', means: 'raising pattern: they do it', say: 'oh nee nah-roo' },
      { term: 'お〜する (o〜 suru)', means: 'lowering pattern: I do it for you', say: 'oh soo-roo' },
      { term: 'ご案内 (goannai)', means: 'guiding; showing the way', say: 'goh-ahn-nigh' },
      { term: 'お送りする (ookuri suru)', means: 'to send it to you (humble)', say: 'oh-oh-koo-ree soo-roo' },
      { term: '二重敬語 (nijū keigo)', means: 'double honorific; stacked keigo', say: 'nee-joo keh-goh' },
      { term: 'ご連絡 (gorenraku)', means: 'contact; getting in touch', say: 'goh-ren-rah-koo' },
    ],
    homework: {
      deed: 'Make a keigo verb card deck of twenty verbs',
      how: '1) On twenty index cards or in a notes app, write a plain verb on one side. 2) On the back write the raised and lowered forms. 3) Use jisho.org or a textbook for special verbs; build the rest with お〜になる and お〜する. 4) Quiz yourself aloud until you answer ten in a row without looking.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jpn302-7',
    title: 'Favors in real sentences: asking, offering and thanking',
    minutes: 14,
    goals: [
      'Pick the right request for a friend, a stranger and a boss',
      'Offer help without sounding like you are doing a favor',
      'Thank people in a way that names the favor',
    ],
    steps: [
      {
        say: 'Unit one gave you あげる, くれる and もらう. Now we use them where it counts: asking for help, offering it and saying thanks in the right register.',
        board: {
          title: 'JPN 302 · Asking and offering',
          lines: [
            'Asking: a ladder from 〜て to 〜ていただけませんか',
            'Offering: お〜しましょうか, not 〜てあげましょうか',
            'Thanking: name the favor with 〜てくれて / 〜ていただいて',
            'Gifts: どうぞ and つまらないものですが',
          ],
        },
      },
      { say: 'Politeness is not only grammar. Ask early, not at the last minute, and keep the ask short. A clear small ask is easier to accept than a long apology.' },
      {
        say: 'Start with requests. The more you ask of someone, or the higher they are, the longer the sentence. Here is the ladder from bottom to top.',
        board: {
          title: 'The request ladder',
          lines: [
            '手伝って。 — friend, family',
            '手伝ってくれる？ · 手伝ってもらえる？ — friend, softer',
            '手伝ってください。 — polite, direct',
            '手伝っていただけませんか。 — teacher, boss, customer',
            '手伝っていただけませんでしょうか。 — very polite',
          ],
        },
      },
      { say: 'Notice the negative question. ませんか asks “could you possibly?” instead of “will you?”. It leaves the other person room to say no. That room is respect.' },
      { say: 'Add small softeners and you sound natural at work. すみません、 at the start and お忙しいところ恐縮ですが, “sorry to trouble you when you are busy”, in front.' },
      {
        say: 'Offering help has its own trap. 持ってあげましょうか sounds like you are doing the person a favor. To someone above you, lower yourself instead.',
        board: {
          title: 'Offering help',
          lines: [
            '友だちに: 持ってあげようか？ (fine)',
            '先生に: お持ちしましょうか。 ✓',
            '先生に: 持ってあげましょうか。 ✗ (sounds superior)',
            'Pattern: お + stem + しましょうか',
          ],
        },
      },
      {
        say: 'Thanks should name the favor. Say what they did, then thank them. くれる is for a favor to you from an equal, いただく from someone above.',
        board: {
          title: 'Naming the favor',
          lines: [
            '手伝ってくれて、ありがとう。 — to a friend',
            '手伝ってもらって、ありがとうございます。 — to a colleague',
            '手伝っていただいて、ありがとうございました。 — to a boss',
            'Said after the favor: ございました (past)',
          ],
        },
      },
      { say: 'If they decline your offer, accept it lightly. 大丈夫です from them means “no thanks”. Say そうですか and step back. Do not insist.' },
      { say: 'For a big favor, thank twice. Once when it is done, and again the next time you see them: 先日はありがとうございました, “thank you for the other day”.' },
      { say: 'A gift in person has a classic modest line: つまらないものですが, “it is nothing special, but…”, then どうぞ. Some now say 心ばかりですが instead.' },
      { say: 'Say each of the next four aloud. A request you have never said out loud will not come out when you need it.' },
      { phrase: { text: '手伝っていただけませんか。', say: 'tetsudatte itadakemasen ka', means: 'Could you help me? (very polite)' } },
      { phrase: { text: 'お持ちしましょうか。', say: 'omochi shimashō ka', means: 'Shall I carry it for you? (humble)' } },
      { phrase: { text: '教えていただいて、ありがとうございました。', say: 'oshiete itadaite, arigatō gozaimashita', means: 'Thank you for teaching me.' } },
      { phrase: { text: 'つまらないものですが、どうぞ。', say: 'tsumaranai mono desu ga, dōzo', means: 'It is only a small thing, but please take it.' } },
      {
        lab: {
          title: 'Three requests to Ren and the host',
          at: 2,
          intro: 'Come to the bookstall. Ren is stacking comics, and Mrs. Shirakawa is passing by. You need help three times. Choose the right ask each time.',
          steps: [
            { do: 'Look for a comic on the high shelf', see: 'The one you want is above your reach. Ren is your age and friendly. Mrs. Shirakawa is the elder here, a stranger a little above you.' },
            {
              do: 'Ask Ren to get it',
              ask: 'Ren is your age, and you have chatted. Which request fits?',
              replies: ['取っていただけませんか。', '取ってもらえる？', '取ってください。'],
              right: 1,
              why: 'Ren is a friendly equal, so a soft casual request is natural. 取っていただけませんか would sound stiff between you.',
            },
            {
              do: 'Ask Mrs. Shirakawa to show you the way to the toilet',
              ask: 'She is a respected elder you have just met. Which request?',
              replies: ['教えてもらえる？', '教えて。', '教えていただけませんか。'],
              right: 2,
              why: 'A stranger and elder gets the long, polite form: 教えていただけませんか. Casual 教えて would sound rude.',
            },
            {
              do: 'Offer to carry her tray',
              ask: 'She is carrying a heavy tray. What do you offer?',
              replies: ['お持ちしましょうか。', '持ってあげようか。', '持ってあげましょうか。'],
              right: 0,
              why: 'To a person above you, お持ちしましょうか lowers you. 持ってあげる adds a “favor” flavor that does not suit an elder.',
            },
            { do: 'Thank her when she helps', see: 'You say, “教えていただいて、ありがとうございました。” She smiles and says, “いえいえ。” A clear thanks that names the favor lands well.' },
          ],
          record: 'Write a request, an offer and a thanks you could use this week, each with the person it is for.',
          after: 'Request, offer, thanks: three small sentences, each picked for the person in front of you. That is most of politeness.',
        },
      },
      { speak: { text: '手伝っていただけませんか。', say: 'tetsudatte itadakemasen ka', means: 'Could you help me?' } },
      { speak: { text: 'お持ちしましょうか。', say: 'omochi shimashō ka', means: 'Shall I carry it?' } },
      { speak: { text: '手伝ってくれて、ありがとう。', say: 'tetsudatte kurete, arigatō', means: 'Thanks for helping me. (to a friend)' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Could you teach me? (very polite)', accept: ['教えていただけませんか', 'おしえていただけませんか', 'oshiete itadakemasen ka'], hint: 'oshiete itadake…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Shall I carry it? (to a teacher)', accept: ['お持ちしましょうか', 'おもちしましょうか', 'omochi shimashō ka', 'omochi shimasho ka', 'omochi shimashou ka'], hint: 'omochi …' } },
      {
        listen: {
          text: '手伝っていただいて、ありがとうございました。',
          ask: 'Who was probably helped, and by whom?',
          replies: ['The speaker, by someone above or respected', 'The listener, by the speaker', 'Two friends, by each other'],
          right: 0,
          why: 'いただく is the humble “receive”: the speaker received help from someone they respect. The long ございました closes it politely.',
        },
      },
      {
        check: {
          ask: 'You ask your manager to check your slides. Which is best?',
          replies: ['確認してください。', '確認していただけませんか。', '確認してくれる？'],
          right: 1,
          why: 'A request to a manager takes the long form: 確認していただけませんか. ください is direct, and くれる？ is for friends.',
        },
      },
      {
        check: {
          ask: 'Why is 持ってあげましょうか odd to a boss?',
          replies: ['It is too polite', 'It sounds like doing them a favor', 'It uses the wrong verb for “carry”'],
          right: 1,
          why: '〜てあげる frames the act as a kind favor from above. To a boss, lower yourself: お持ちしましょうか.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one request, one offer and one thanks you could use with a teacher or boss, using the three patterns from today.',
          example: '〜ていただけませんか · お〜しましょうか · 〜ていただいて、ありがとうございます',
        },
      },
      { say: 'Good. Next we practice the listening side: replies that sound like yes but may mean no, and how to respond to them.' },
    ],
    recap: [
      'Requests climb: 〜て, 〜てもらえる?, 〜てください, 〜ていただけませんか, 〜ていただけませんでしょうか.',
      'Offer help to someone above you with お〜しましょうか, not 〜てあげましょうか.',
      'Thank by naming the favor: 〜てくれて to a friend, 〜ていただいて to someone above.',
      'ませんか asks “could you possibly?” and leaves the other person room to say no.',
    ],
    words: [
      { term: '〜ていただけませんか (〜te itadakemasen ka)', means: 'could you please…? (very polite)', say: 'teh ee-tah-dah-keh-mah-sen kah' },
      { term: '〜てもらえる？ (〜te moraeru?)', means: 'could you…? (casual)', say: 'teh moh-rah-eh-roo' },
      { term: 'お〜しましょうか (o〜 shimashō ka)', means: 'shall I…? (humble offer)', say: 'oh shee-mah-shoh kah' },
      { term: 'お忙しいところ恐縮ですが (oisogashii tokoro kyōshuku desu ga)', means: 'sorry to trouble you when busy', say: 'oh-ee-soh-gah-shee toh-koh-roh kyoh-shoo-koo dess gah' },
      { term: 'つまらないものですが (tsumaranai mono desu ga)', means: 'it is only a small thing, but…', say: 'tsoo-mah-rah-nigh moh-noh dess gah' },
      { term: '手伝う (tetsudau)', means: 'to help', say: 'teh-tsoo-dah-oo' },
      { term: '教える (oshieru)', means: 'to teach; to tell', say: 'oh-shee-eh-roo' },
      { term: '確認 (kakunin)', means: 'checking; confirmation', say: 'kah-koo-neen' },
      { term: '恐縮 (kyōshuku)', means: 'feeling obliged; humbled', say: 'kyoh-shoo-koo' },
      { term: '取る (toru)', means: 'to take; to get', say: 'toh-roo' },
    ],
    homework: {
      deed: 'Send one real request and one real thanks in Japanese',
      how: '1) Pick a real person who reads Japanese: a teacher, a language partner or a classmate. 2) Write a short request using 〜ていただけませんか (or a softer form for a friend), and send it. 3) When they help, send a thanks that names the favor. 4) Save both messages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jpn302-8',
    title: 'Reading replies and answering softly in real talk',
    minutes: 14,
    goals: [
      'Tell a real yes from a polite no in common replies',
      'Disagree or decline without a flat いいえ',
      'Check your own talk by recording it and counting aizuchi',
    ],
    steps: [
      {
        say: 'Practice time for the skill that takes longest. Reading what a reply really means, and answering in a way that keeps the relationship warm.',
        board: {
          title: 'JPN 302 · Reading replies',
          lines: [
            'Some replies sound like yes and mean “not really”',
            'Tone, pause and follow-up tell you which',
            'Answer with a soft no, not a wall',
            'Check yourself: record, listen, count',
          ],
        },
      },
      {
        say: 'Here are four replies you will hear. Each has an easy reading and a likely one. The likely one depends on tone.',
        board: {
          title: 'What it may mean',
          lines: [
            '検討します — I will look into it (may be a no)',
            'ちょっと難しいですね — probably no',
            '考えておきます — maybe; or a polite no',
            '大丈夫です — fine (yes) or no thanks, by tone',
          ],
        },
      },
      { say: 'None of these is a trick. It is a shared habit: do not force the other person to say a hard no. You learn to hear the no, and to give it the same way.' },
      { say: '大丈夫です is the tricky one. To the question “Shall I add a bag?”, it means “no, I am fine”. To “Is Friday OK?”, it means “yes”. The question decides.' },
      { say: 'Tone gives clues too. A pause before the answer, a long ええと, or a sentence left unfinished often comes before a no.' },
      { say: 'How do you find out which? Ask a concrete follow-up: when could you decide? What would make it easier? That is polite, and it clears the air.' },
      {
        say: 'Now answering with a soft no. You have the four-part refusal from unit one. Here is the same recipe aimed at work, on a request from a colleague.',
        board: {
          title: 'A soft no at work',
          lines: [
            '申し訳ありません、 — sorry',
            '今週はちょっと難しいのですが、 — this week it is hard',
            '来週なら大丈夫です。 — next week is fine',
            'Offer an alternative: it keeps the door open',
          ],
        },
      },
      {
        say: 'To disagree, do not start with いいえ. Agree to a part first. そうですね, and then ただ, “however”. It sounds like you listened before you spoke.',
        board: {
          title: 'Gentle disagreement',
          lines: [
            'そうですね。ただ、〜と思います。',
            '確かに。でも、〜かもしれません。',
            'おっしゃることはわかります。ただ…',
            'Say one reason, then stop',
          ],
        },
      },
      {
        say: 'ね, よ and よね at work. よね checks something you believe: 明日は休みですよね? It is a polite way to confirm before you act on an assumption.',
        board: {
          title: 'Checking with よね',
          lines: [
            '会議は三時ですよね？ — The meeting is at three, right?',
            '明日は休みですよね？ — Tomorrow is off, right?',
            'ね: share a feeling · よ: tell news · よね: check',
            'Answer: はい、そうです。 or いえ、〜です。',
          ],
        },
      },
      { say: 'With a superior, よね can sound too friendly. Soften it: 会議は三時でしょうか, “is the meeting at three?”. It asks for facts, not agreement.' },
      { say: 'Say the next four aloud. A real conversation moves fast, so these replies need to come out without thinking.' },
      { phrase: { text: '今週はちょっと難しいのですが…。', say: 'konshū wa chotto muzukashii no desu ga', means: 'This week is a bit difficult, but…' } },
      { phrase: { text: 'そうですね。ただ、少し心配です。', say: 'sō desu ne. tada, sukoshi shinpai desu', means: 'I see. However, I am a little worried.' } },
      { phrase: { text: '会議は三時ですよね。', say: 'kaigi wa sanji desu yo ne', means: 'The meeting is at three, right?' } },
      { phrase: { text: '来週なら大丈夫です。', say: 'raishū nara daijōbu desu', means: 'Next week is fine.' } },
      { speak: { text: '考えておきます。', say: 'kangaete okimasu', means: 'I will think about it.' } },
      { speak: { text: 'おっしゃることはわかります。', say: 'ossharu koto wa wakarimasu', means: 'I understand what you are saying.' } },
      { speak: { text: '明日は休みですよね。', say: 'ashita wa yasumi desu yo ne', means: 'Tomorrow is off, right?' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Next week is fine.', accept: ['来週なら大丈夫です', 'らいしゅうならだいじょうぶです', 'raishū nara daijōbu desu', 'raishuu nara daijoubu desu'], hint: 'raishū … daijōbu desu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The meeting is at three, right?', accept: ['会議は三時ですよね', 'かいぎはさんじですよね', 'kaigi wa sanji desu yo ne', '会議は3時ですよね'], hint: 'kaigi wa sanji desu …' } },
      {
        listen: {
          text: '検討します。',
          ask: 'A client says this about your offer. What is the safest reading?',
          replies: ['Yes, we will buy', 'It could be yes or no; ask what happens next', 'We are angry'],
          right: 1,
          why: '検討します means “we will look into it”. It can be a real maybe or a polite no, so ask a concrete follow-up.',
        },
      },
      {
        check: {
          ask: 'You are asked “Shall I add a bag?” and reply 大丈夫です. What do you mean?',
          replies: ['Yes, please add one', 'No, I am fine', 'I do not understand'],
          right: 1,
          why: 'After an offer, 大丈夫です usually declines it: “I am fine”. After a question like “Is Friday OK?”, it means yes.',
        },
      },
      {
        check: {
          ask: 'A coworker asks for a favor you cannot do this week. Which reply is best?',
          replies: ['無理です。', '今週はちょっと難しいのですが、来週なら大丈夫です。', 'いいえ、できません。'],
          right: 1,
          why: 'It says sorry, gives a short reason, and offers another time. The others close the door.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would find out whether a client’s 検討します is a real maybe or a no.',
          look: ['follow-up', 'ask', 'when', 'next step', 'tone', 'concrete', 'decision'],
          model: 'I would ask a concrete follow-up, like when a decision could be made or what would help. Their tone and how specific they get tell me whether it is a real maybe.',
        },
      },
      { say: 'Good. Record yourself for two minutes this week and count your aizuchi. Most learners find they use too few, or answer too soon.' },
    ],
    recap: [
      '検討します, 考えておきます and ちょっと難しい may be soft refusals; ask a concrete follow-up to learn which.',
      '大丈夫です means yes or no by the question: it declines an offer and accepts a plan.',
      'Decline with sorry, a short reason and another time; disagree with そうですね。ただ…, not いいえ.',
      'よね checks an assumption; check your own talk by recording it and counting aizuchi.',
    ],
    words: [
      { term: '検討 (kentō)', means: 'consideration; looking into it', say: 'ken-toh' },
      { term: '難しい (muzukashii)', means: 'difficult', say: 'moo-zoo-kah-shee' },
      { term: '大丈夫 (daijōbu)', means: 'fine; all right; no thanks', say: 'dye-joh-boo' },
      { term: '申し訳ありません (mōshiwake arimasen)', means: 'I am very sorry', say: 'moh-shee-wah-keh ah-ree-mah-sen' },
      { term: '来週 (raishū)', means: 'next week', say: 'rye-shoo' },
      { term: '今週 (konshū)', means: 'this week', say: 'kohn-shoo' },
      { term: 'ただ (tada)', means: 'however; but', say: 'tah-dah' },
      { term: '確かに (tashika ni)', means: 'certainly; true', say: 'tah-shee-kah nee' },
      { term: '心配 (shinpai)', means: 'worry', say: 'sheen-pigh' },
      { term: '会議 (kaigi)', means: 'meeting', say: 'kigh-gee' },
      { term: '無理 (muri)', means: 'impossible; too much', say: 'moo-ree' },
    ],
    homework: {
      deed: 'Record two minutes of yourself in Japanese and count aizuchi',
      how: '1) Use a language partner, a tutor or a Japanese video you reply to aloud. 2) Record two minutes of a real or practice conversation on your phone. 3) Play it back and tally your aizuchi and any soft refusals. 4) Write two things you will change next time. Keep the recording and the tally.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jpn302-9',
    title: 'On the job: a shift at the till',
    minutes: 14,
    goals: [
      'Run a customer through the till in order, in shop keigo',
      'Handle a problem politely: out of stock, a wrong order, a request repeated',
      'Write a short handoff note for the next shift',
    ],
    steps: [
      {
        say: 'Today you work a shift, as many part-timers do. A visitor needs permission to work first, and a tourist may not work at all.',
        board: {
          title: 'JPN 302 · A shift at the till',
          lines: [
            'The case: a lunchtime rush at a small shop',
            'The tools: the till (レジ), receipt, point card, bag',
            'The standard: polite, short, in the same order every time',
            'The result: a handoff note for the next shift',
          ],
        },
      },
      { say: 'Shops run on a script, a manual, so every customer gets the same service. Learn the order and you can serve anyone. The order is the skill.' },
      {
        say: 'Here is the whole sequence for one customer. Greet, ask about a bag, say the total, take the money, give change and the receipt, and say goodbye.',
        board: {
          title: 'One customer, in order',
          lines: [
            'いらっしゃいませ。 — greeting',
            '袋はご利用ですか。 — Would you like a bag?',
            '合計、千二百円でございます。 — total',
            '二千円、お預かりします。 — taking the money',
            '八百円のお返しです。 — your change',
          ],
        },
      },
      { say: 'Money is often passed on a small tray or with both hands, and counted aloud so you both can see. 二千円お預かりします means “I am holding 2,000 yen.”' },
      {
        say: 'Change goes back with the receipt, then the thanks. The closing line invites them back. It is meant warmly, even if said a hundred times a day.',
        board: {
          title: 'Closing the sale',
          lines: [
            '八百円のお返しです。 — your change',
            'レシートでございます。 — your receipt',
            'ありがとうございました。 — thank you',
            'またお越しくださいませ。 — please come again',
          ],
        },
      },
      { say: 'You will also hear こちらになります and 〜円からお預かりします in shops. Some people dislike them, so you need not copy them. Plain 〜でございます and お預かりします are always safe.' },
      {
        say: 'Now a problem. An item is out of stock. Do not say ない. Say you are sorry, say the fact, and offer another way.',
        board: {
          title: 'When there is a problem',
          lines: [
            '申し訳ございません。 — I am very sorry',
            'あいにく、品切れでございます。 — out of stock',
            '入荷は明日になります。 — arrives tomorrow',
            'もう一度お願いできますか。 — could you say that again?',
          ],
        },
      },
      { say: 'あいにく means “unfortunately”, and it fits any bad news. 品切れ means sold out, and restaurants and ticket counters use it too.' },
      { say: 'Speak up and keep your voice bright. In a busy shop, a clear, even voice is part of the service, and it helps you be heard over the noise.' },
      { say: 'Say the next four aloud, at the speed of a real till. Speed comes from saying each one aloud ten times, not from reading it silently.' },
      { phrase: { text: '袋はご利用ですか。', say: 'fukuro wa goriyō desu ka', means: 'Would you like a bag?' } },
      { phrase: { text: '二千円、お預かりします。', say: 'nisen en, oazukari shimasu', means: 'I will hold two thousand yen.' } },
      { phrase: { text: '八百円のお返しです。', say: 'happyaku en no okaeshi desu', means: 'Here is your change, 800 yen.' } },
      { phrase: { text: 'あいにく、品切れでございます。', say: 'ainiku, shinagire de gozaimasu', means: 'Unfortunately, we are sold out.' } },
      {
        lab: {
          title: 'A lunch rush at the bookstall',
          at: 2,
          intro: 'Take over the till at Ren’s bookstall for a few minutes. Ren stands beside you and quietly corrects you. Serve three customers in order.',
          steps: [
            { do: 'Greet the first customer', see: 'A man holds out three comics. You bow slightly and say “いらっしゃいませ。” Ren whispers, “Good. Keep the order.”' },
            {
              do: 'Ask about a bag',
              ask: 'The comics are bulky. What do you ask?',
              replies: ['袋はご利用ですか。', '袋がありますか。', '袋いる？'],
              right: 0,
              why: '袋はご利用ですか is the standard polite shop question. 袋いる？ is casual, and 袋がありますか asks whether the shop has bags.',
            },
            {
              do: 'Take 2,000 yen for a 1,200 yen total',
              ask: 'How much change do you give back, and how do you say it?',
              replies: ['千二百円のお返しです。', '八百円のお返しです。', '二千円のお返しです。'],
              right: 1,
              why: '2,000 minus 1,200 is 800: 八百円のお返しです. Say the total first (千二百円でございます), then the money taken, then the change.',
            },
            {
              do: 'A customer asks for a sold-out comic',
              ask: 'The comic is sold out until tomorrow. What do you say?',
              replies: ['ありません。', 'ないです。', '申し訳ございません。あいにく、品切れでございます。'],
              right: 2,
              why: 'Sorry, then the fact, then the shop’s keigo. A bare ありません is true but cold.',
            },
            { do: 'Write the handoff note', see: 'At the end of the shift Ren shows you the note he leaves on the till: “品切れ:漫画A。入荷は明日。袋は残り十枚。” The next worker will be ready.' },
          ],
          record: 'Write a three-line handoff note for a shop or cafe you know: what is out of stock, what is low, what a customer asked for.',
          after: 'That is a real shift in miniature. The script keeps things smooth, and the note keeps the next person ready.',
        },
      },
      { say: 'One more habit. Keep your eyes on the customer and your hands visible. A calm bow and a steady voice say more than any phrase.' },
      { speak: { text: '合計、千二百円でございます。', say: 'gōkei, sen nihyaku en de gozaimasu', means: 'The total is 1,200 yen.' } },
      { speak: { text: 'ありがとうございました。', say: 'arigatō gozaimashita', means: 'Thank you very much.' } },
      { speak: { text: 'またお越しくださいませ。', say: 'mata okoshi kudasaimase', means: 'Please come again.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Would you like a bag?', accept: ['袋はご利用ですか', 'ふくろはごりようですか', 'fukuro wa goriyō desu ka', 'fukuro wa goriyou desu ka'], hint: 'fukuro wa go… desu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Unfortunately, we are sold out.', accept: ['あいにく、品切れでございます', 'あいにくしなぎれでございます', 'ainiku, shinagire de gozaimasu', 'ainiku shinagire de gozaimasu'], hint: 'ainiku, shina… de gozaimasu' } },
      {
        listen: {
          text: '二千円、お預かりします。',
          ask: 'What is the clerk doing?',
          replies: ['Giving change', 'Taking 2,000 yen from you', 'Asking for your phone number'],
          right: 1,
          why: 'お預かりします literally means “I am holding this for you”. It is what a clerk says on taking your money.',
        },
      },
      {
        check: {
          ask: 'A customer pays 5,000 yen for a 3,800 yen total. What is the change?',
          replies: ['千二百円のお返しです。', '二千二百円のお返しです。', '千円のお返しです。'],
          right: 0,
          why: '5,000 minus 3,800 is 1,200: 千二百円のお返しです. Check the subtraction before you say it.',
        },
      },
      {
        check: {
          ask: 'You cannot hear a customer in a noisy shop. What is the polite thing to say?',
          replies: ['えっ？', 'もう一度お願いできますか。', '聞こえません。'],
          right: 1,
          why: 'もう一度お願いできますか asks politely for a repeat. えっ？ is blunt, and 聞こえません sounds like a complaint.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the six lines of a customer’s visit in order, in Japanese or in English words with the Japanese opening.',
          example: 'いらっしゃいませ → 袋は → 合計 → お預かり → お返し → ありがとうございました',
        },
      },
      { say: 'Good work. Keep this order in your head. Next we move from the counter to the telephone, where nobody can see your face.' },
    ],
    recap: [
      'A till runs in a fixed order: greet, ask about a bag, say the total, take the money, give change and receipt, thank.',
      'Say the money aloud: 〜円お預かりします, then 〜円のお返しです.',
      'For a problem say sorry, state the fact with あいにく, then offer another way; ask politely for a repeat.',
      'End the shift with a short handoff note so the next person is ready.',
    ],
    words: [
      { term: 'レジ (reji)', means: 'the till; the register', say: 'reh-jee' },
      { term: '合計 (gōkei)', means: 'total', say: 'goh-keh' },
      { term: 'お預かりします (oazukari shimasu)', means: 'I am holding your money', say: 'oh-ah-zoo-kah-ree shee-mahss' },
      { term: 'お返し (okaeshi)', means: 'change given back', say: 'oh-kigh-shee' },
      { term: 'レシート (reshīto)', means: 'receipt', say: 'reh-shee-toh' },
      { term: '袋 (fukuro)', means: 'bag', say: 'foo-koo-roh' },
      { term: '品切れ (shinagire)', means: 'sold out', say: 'shee-nah-gee-reh' },
      { term: 'あいにく (ainiku)', means: 'unfortunately', say: 'eye-nee-koo' },
      { term: '入荷 (nyūka)', means: 'new stock arriving', say: 'nyoo-kah' },
      { term: '引き継ぎ (hikitsugi)', means: 'handoff to the next person', say: 'hee-kee-tsoo-gee' },
    ],
    homework: {
      deed: 'Write and record a till script for a shop you know',
      how: '1) Pick a shop or cafe you visit. 2) Write the full customer sequence in Japanese, six lines, with a made-up total and change. 3) Add one problem line (sold out). 4) Read it aloud and record it on your phone. 5) Write a three-line handoff note. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jpn302-10',
    title: 'On the job: answering the phone and taking a message',
    minutes: 14,
    goals: [
      'Answer a business call and ask who is calling, politely',
      'Take a message with the five facts a colleague needs',
      'Read back a name and a phone number correctly',
    ],
    steps: [
      {
        say: 'The business phone is where keigo gets hard, because there is no face to read. Companies teach it first day. We will take a call together.',
        board: {
          title: 'JPN 302 · The business call',
          lines: [
            'The case: a call for a colleague who is out',
            'The tool: a message memo (電話メモ)',
            'The standard: repeat the name, the number and the message',
            'The result: a note your colleague can act on',
          ],
        },
      },
      {
        say: 'Answer with your company name and でございます. Many offices add お電話ありがとうございます, “thank you for calling”, before it.',
        board: {
          title: 'Answering',
          lines: [
            'はい、つきみ商事でございます。',
            '(or) お電話ありがとうございます。つきみ商事でございます。',
            'Then listen: the caller gives a name and a company',
            'Say はい, はい as you listen (aizuchi!)',
          ],
        },
      },
      { say: 'If the caller does not give a name, ask. 恐れ入りますが、お名前をお伺いできますか. 恐れ入りますが is a soft opener, like “excuse me for asking”.' },
      {
        say: 'Next, check the name and the company, and repeat them. The repeat lets the caller correct you, and it keeps names from being lost.',
        board: {
          title: 'Check and connect',
          lines: [
            '〇〇社の山田様でいらっしゃいますね。',
            'いつもお世話になっております。',
            '田中でございますね。少々お待ちください。',
            'Raise the caller (様), lower your side (田中, no さん)',
          ],
        },
      },
      { say: 'Then the person is in or out. If out, say so plainly and offer two things: a call back, or a message. 席を外しております and 外出しております are the common phrases.' },
      {
        say: 'Here are the lines when your colleague cannot come to the phone. The offer to take a message comes last.',
        board: {
          title: 'When they are out',
          lines: [
            'あいにく、田中は外出しております。',
            '戻りましたら、折り返しお電話いたします。',
            '伝言をお預かりしましょうか。',
            'お電話番号をお願いできますか。',
          ],
        },
      },
      { say: '外出 is “out of the office”. 折り返し is “calling back”. 伝言 is a message. You will see all three on a memo, so learn them now.' },
      {
        say: 'Now the memo. Five facts: when, who it is for, who called, what about, and whether to call back. A message with those five is a good message.',
        board: {
          title: 'The message memo',
          lines: [
            '日時: 10月3日 午後2時15分',
            '宛先: 田中さん',
            '相手: 〇〇社 山田様',
            '用件: 明日の会議の時間について',
            '折り返し: 要 · 03-1234-5678',
          ],
        },
      },
      { say: 'Always read back the phone number. In Japanese, say each digit: 0 is ゼロ or れい, 4 is よん, 7 is なな, and the hyphen is の. So 03-1234 is ゼロさんのいちにさんよん.' },
      { say: 'A privacy rule in most offices: never give a colleague’s mobile number or home details to a caller. Take their number and let the colleague decide.' },
      { say: 'Smile as you speak on the phone. It sounds odd, but the smile reaches the voice, and a warm voice is half of good phone work.' },
      { phrase: { text: 'お電話ありがとうございます。', say: 'odenwa arigatō gozaimasu', means: 'Thank you for calling.' } },
      { phrase: { text: '恐れ入りますが、お名前をお伺いできますか。', say: 'osoreirimasu ga, onamae o oukagai dekimasu ka', means: 'Excuse me, may I ask your name?' } },
      { phrase: { text: '折り返しお電話いたします。', say: 'orikaeshi odenwa itashimasu', means: 'I will call you back.' } },
      { phrase: { text: '伝言をお預かりしましょうか。', say: 'dengon o oazukari shimashō ka', means: 'Shall I take a message?' } },
      {
        lab: {
          title: 'Taking a message at the demonstration table',
          at: 0,
          intro: 'Mrs. Shirakawa plays the caller, and you are the office. Your colleague Tanaka is out. Take the call and write the memo.',
          steps: [
            { do: 'Pick up the call', see: 'You say, “はい、つきみ商事でございます。” A voice answers: “お世話になっております。山田商事の山田と申しますが、田中様はいらっしゃいますか。”' },
            {
              do: 'Say Tanaka is out',
              ask: 'Tanaka is out. What do you say about your own colleague?',
              replies: ['田中さんは外出されています。', 'あいにく、田中は外出しております。', '田中様は外にいらっしゃいます。'],
              right: 1,
              why: 'To an outsider you drop titles and lower your own side: 田中は外出しております. さん, 様 and いらっしゃる would raise a colleague.',
            },
            {
              do: 'Offer to take a message',
              ask: 'Which offer is best?',
              replies: ['伝言をお預かりしましょうか。', '何か言いますか。', '後でかけてください。'],
              right: 0,
              why: 'お預かりしましょうか lowers you and offers service. 何か言いますか is blunt, and the last tells the caller to do the work.',
            },
            {
              do: 'Read back her number: 03-5550-1234',
              ask: 'How do you read the hyphens aloud?',
              replies: ['As の', 'As ハイフン only', 'You skip them'],
              right: 0,
              why: 'Phone numbers are read digit by digit with の for each hyphen, so people hear the groups. ハイフン is what you say when spelling out an email address.',
            },
            { do: 'Fill in the memo', see: 'You write: 日時, 宛先 田中さん, 相手 山田商事 山田様, 用件, 折り返し 要. Mrs. Shirakawa checks it: “That is a memo I could act on.”' },
          ],
          record: 'Write a message memo for an imaginary call to a family member or flatmate: five facts and the number read aloud.',
          after: 'You took a call without a script. Five facts and a read-back are the habit of every good receptionist.',
        },
      },
      { speak: { text: 'はい、つきみ商事でございます。', say: 'hai, tsukimi shōji de gozaimasu', means: 'Hello, this is Tsukimi Trading.' } },
      { speak: { text: 'あいにく、田中は外出しております。', say: 'ainiku, Tanaka wa gaishutsu shite orimasu', means: 'Unfortunately Tanaka is out.' } },
      { speak: { text: '念のため、お電話番号をお願いします。', say: 'nen no tame, odenwa bangō o onegai shimasu', means: 'Just to be sure, your phone number please.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Shall I take a message?', accept: ['伝言をお預かりしましょうか', 'でんごんをおあずかりしましょうか', 'dengon o oazukari shimashō ka', 'dengon o oazukari shimasho ka', 'dengon o oazukari shimashou ka'], hint: 'dengon o oazukari …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I will call you back.', accept: ['折り返しお電話いたします', 'おりかえしおでんわいたします', 'orikaeshi odenwa itashimasu', 'お電話いたします'], hint: 'orikaeshi odenwa …' } },
      {
        listen: {
          text: '田中は、ただいま外出しております。',
          ask: 'What do you learn from this?',
          replies: ['Tanaka is out of the office right now', 'Tanaka is on another call', 'Tanaka has left the company'],
          right: 0,
          why: '外出しております is “is out”. ただいま means “right now”. It does not say why or when he will return.',
        },
      },
      {
        check: {
          ask: 'The caller is Mr. Yamada of Yamada Trading. How do you refer to him?',
          replies: ['山田様', '山田', '山田くん'],
          right: 0,
          why: 'The caller is outside your group, so you raise him with 様. You drop titles only for your own side.',
        },
      },
      {
        check: {
          ask: 'Which fact is NOT one of the five a message needs?',
          replies: ['Who it is for', 'The caller’s favorite food', 'Whether to call back'],
          right: 1,
          why: 'A message needs when, who it is for, who called, what about, and whether to call back. A favorite food helps no one.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why do you read a caller’s name and number back to them?',
          look: ['repeat', 'check', 'correct', 'mistake', 'name', 'number', 'lost'],
          model: 'Reading them back lets the caller correct any mistake before the call ends, so the name and number are not lost.',
        },
      },
      { say: 'Next, the written side of the same skill: the business card and the email.' },
    ],
    recap: [
      'Answer with your company name and でございます; ask the caller’s name with 恐れ入りますが; repeat name and company.',
      'To a caller, raise them (様) and lower your side: 田中は外出しております, with no さん.',
      'A message memo holds five facts: when, for whom, from whom, about what, and call back or not.',
      'Read phone numbers digit by digit with の for each hyphen, and never give out a colleague’s private number.',
    ],
    words: [
      { term: '電話メモ (denwa memo)', means: 'phone message memo', say: 'den-wah meh-moh' },
      { term: '外出 (gaishutsu)', means: 'being out of the office', say: 'guy-shoo-tsoo' },
      { term: '折り返し (orikaeshi)', means: 'calling back', say: 'oh-ree-kigh-shee' },
      { term: '伝言 (dengon)', means: 'a message', say: 'den-gone' },
      { term: '恐れ入りますが (osoreirimasu ga)', means: 'excuse me, but… (soft opener)', say: 'oh-soh-reh-ee-ree-mahss gah' },
      { term: 'お名前 (onamae)', means: 'your name (respectful)', say: 'oh-nah-mah-eh' },
      { term: '用件 (yōken)', means: 'the business; the point of the call', say: 'yoh-ken' },
      { term: 'ただいま (tadaima)', means: 'right now (formal)', say: 'tah-dye-mah' },
      { term: '念のため (nen no tame)', means: 'just to be sure', say: 'nen noh tah-meh' },
      { term: '電話番号 (denwa bangō)', means: 'phone number', say: 'den-wah bahn-goh' },
    ],
    homework: {
      deed: 'Write and read aloud a practice phone call and memo',
      how: '1) Write a short call between a caller and an office worker, eight lines, with your colleague out. 2) Include the name, company and number. 3) Fill in the five-fact memo. 4) Read the call aloud with a friend or alone. 5) Keep the script and the memo. Do not use a real person’s number; invent one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jpn302-11',
    title: 'On the job: business cards and first emails',
    minutes: 14,
    goals: [
      'Exchange business cards with the right words and manners',
      'Build a business email in order, from subject to signature',
      'Ask for a meeting time politely in writing',
    ],
    steps: [
      {
        say: 'First contact in Japanese business goes through two things: the business card in person, and the email in writing. Both have a fixed shape.',
        board: {
          title: 'JPN 302 · Cards and emails',
          lines: [
            'The case: meeting a new client and following up',
            'The tools: 名刺 (business card) and email',
            'The standard: formal opening, clear ask, polite close',
            'The result: a meeting set by email',
          ],
        },
      },
      { say: 'The card first. It stands for the person, as the exhibit says. Offer it with both hands, turned so they can read it, and say your name.' },
      {
        say: 'Receiving is the other half. Take their card with both hands, read it, and say 頂戴いたします, “I humbly receive it”. Keep it on the table.',
        board: {
          title: 'Exchanging cards',
          lines: [
            '田中と申します。よろしくお願いいたします。 — giving',
            '頂戴いたします。 — receiving',
            'Read the name; say it back: 山田様ですね。',
            'Keep it on the table; never write on it or pocket it',
          ],
        },
      },
      { say: 'If you do not know how to read a name on a card, ask. お名前の読み方を教えていただけますか. Asking is polite. A wrong guess is not.' },
      {
        say: 'Now email. A business email has six parts in a fixed order. You can follow it like a recipe.',
        board: {
          title: 'The six parts of a business email',
          lines: [
            '件名 — subject: say the topic in a few words',
            '宛名 — to: company, department, name + 様',
            '挨拶 — お世話になっております。〇〇の田中です。',
            '本文 — the point, short, one ask',
            '結び — よろしくお願いいたします。 · 署名 — signature',
          ],
        },
      },
      { say: 'Subject lines should say the topic and the ask. 【ご相談】打ち合わせのお願い is better than ご連絡. The reader should know what it is before opening.' },
      { say: 'Use 様 after a name, never さん, in the To line. If you do not know a name, write the department plus 御中. 御中 is for an organization, never a person.' },
      {
        say: 'Here is a body that asks for a meeting. It says who you are, what you want, how long and gives them room to choose.',
        board: {
          title: 'Asking for a meeting',
          lines: [
            'お忙しいところ恐縮ですが、30分ほどお時間を',
            'いただけませんでしょうか。',
            'ご都合のよい日時を、いくつか教えていただけますと',
            '幸いです。',
          ],
        },
      },
      { say: '幸いです is “I would be glad”. It is gentler than ください. You can end with ご確認のほど、よろしくお願いいたします to ask them to read and reply.' },
      { say: 'A signature has company, department, name, phone and email. For privacy, use BCC when you email many people, so their addresses stay hidden.' },
      { say: 'Reply within a day if you can, even to say you need more time. A fast short reply shows respect for the sender more than a perfect slow one.' },
      { phrase: { text: '頂戴いたします。', say: 'chōdai itashimasu', means: 'I humbly receive it. (taking a card)' } },
      { phrase: { text: 'お世話になっております。', say: 'osewa ni natte orimasu', means: 'Thank you for your continued support. (opener)' } },
      { phrase: { text: 'ご都合のよい日時を教えてください。', say: 'gotsugō no yoi nichiji o oshiete kudasai', means: 'Please tell me a convenient date and time.' } },
      { phrase: { text: 'ご確認のほど、よろしくお願いいたします。', say: 'gokakunin no hodo, yoroshiku onegai itashimasu', means: 'Please check it. Thank you in advance.' } },
      {
        lab: {
          title: 'Exchanging cards with Mrs. Shirakawa',
          at: 1,
          intro: 'Mrs. Shirakawa has set out her card and a pot of tea. Practice the exchange, then write the follow-up email, step by step.',
          steps: [
            { do: 'Hold out your card with both hands', see: 'You stand, hold your card with both hands at chest height, turned to face her, and say 田中と申します。よろしくお願いいたします。 She bows.' },
            {
              do: 'Receive her card',
              ask: 'She offers her card. What do you say, and do?',
              replies: ['Take it with one hand and say ありがとう', 'Take it with both hands and say 頂戴いたします', 'Put it in your back pocket at once'],
              right: 1,
              why: 'Both hands and 頂戴いたします. Read the card, then keep it on the table. Never put it in a back pocket.',
            },
            {
              do: 'Write a subject line for a follow-up email',
              ask: 'Which subject line is best for asking to meet?',
              replies: ['ご連絡', '【ご相談】打ち合わせのお願い', 'こんにちは'],
              right: 1,
              why: 'It names the topic and the ask in a few words. ご連絡 and こんにちは tell the reader nothing.',
            },
            {
              do: 'Address the email to her',
              ask: 'Her name is 白川. How do you address her?',
              replies: ['白川さん', '白川様', '白川御中'],
              right: 1,
              why: 'Use 様 after a person’s name. さん is too casual in a business email, and 御中 is for an organization.',
            },
            { do: 'Close the email', see: 'You end with よろしくお願いいたします and your signature. Mrs. Shirakawa reads it: “Short, clear and one ask. I would reply to this.”' },
          ],
          record: 'Write a six-part email to a real or imagined teacher or club, asking for a 30-minute talk. Keep it in Japanese if you can.',
          after: 'Card and email follow the same shape: formal opening, one clear ask, polite close. That is the whole trick.',
        },
      },
      { speak: { text: '田中と申します。よろしくお願いいたします。', say: 'Tanaka to mōshimasu. yoroshiku onegai itashimasu', means: 'I am Tanaka. Pleased to meet you.' } },
      { speak: { text: 'お忙しいところ恐縮ですが、', say: 'oisogashii tokoro kyōshuku desu ga', means: 'Sorry to trouble you when you are busy, but…' } },
      { speak: { text: '30分ほどお時間をいただけませんでしょうか。', say: 'sanjuppun hodo ojikan o itadakemasen deshō ka', means: 'Could I have about thirty minutes of your time?' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I humbly receive it. (taking a card)', accept: ['頂戴いたします', 'ちょうだいいたします', 'chōdai itashimasu', 'choudai itashimasu', 'choodai itashimasu'], hint: 'chōdai …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you for your continued support.', accept: ['お世話になっております', 'おせわになっております', 'osewa ni natte orimasu'], hint: 'osewa ni natte …' } },
      {
        listen: {
          text: 'ご都合のよい日時を教えていただけますと幸いです。',
          ask: 'What does the writer want?',
          replies: ['To cancel the meeting', 'The reader’s convenient dates and times', 'The reader’s phone number'],
          right: 1,
          why: 'ご都合のよい日時 means “a date and time that suit you”. 幸いです is a gentle way to ask.',
        },
      },
      {
        check: {
          ask: 'You write to the sales department at a company, and you do not know a name. What goes in the To line?',
          replies: ['営業部 御中', '営業部 様', '営業部 さん'],
          right: 0,
          why: '御中 is for an organization or department. 様 is for a named person, and さん is too casual.',
        },
      },
      {
        check: {
          ask: 'You email twenty people about a club event. How do you protect their addresses?',
          replies: ['Put them all in the To line', 'Put them in BCC', 'Put them in the subject'],
          right: 1,
          why: 'BCC hides each address from the others. Listing everyone in To shows all the addresses to everyone.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a subject line and the first two lines of an email asking a real teacher or club for a short meeting.',
          example: '【ご相談】打ち合わせのお願い · お世話になっております。田中です。',
        },
      },
      { say: 'Good. In our last case of this unit, you arrive for your first day and have to introduce yourself, ask for help, and apologize well.' },
    ],
    recap: [
      'Give and receive a card with both hands; say 田中と申します and 頂戴いたします; keep it on the table.',
      'A business email has six parts: subject, address, greeting, body, close and signature.',
      'Use 様 after a name and 御中 for a company or department; ask for a meeting with お時間をいただけませんでしょうか.',
      'Use BCC for many recipients so their addresses stay private.',
    ],
    words: [
      { term: '名刺 (meishi)', means: 'business card', say: 'may-shee' },
      { term: '頂戴いたします (chōdai itashimasu)', means: 'I humbly receive it', say: 'choh-dye ee-tah-shee-mahss' },
      { term: '件名 (kenmei)', means: 'email subject line', say: 'ken-may' },
      { term: '宛名 (atena)', means: 'the addressee', say: 'ah-teh-nah' },
      { term: '御中 (onchū)', means: 'To the company or department', say: 'ohn-choo' },
      { term: '署名 (shomei)', means: 'signature block', say: 'shoh-may' },
      { term: '打ち合わせ (uchiawase)', means: 'a meeting to plan or discuss', say: 'oo-chee-ah-wah-seh' },
      { term: 'ご都合 (gotsugō)', means: 'your convenience', say: 'goh-tsoo-goh' },
      { term: '幸いです (saiwai desu)', means: 'I would be glad', say: 'sigh-wigh dess' },
      { term: '日時 (nichiji)', means: 'date and time', say: 'nee-chee-jee' },
    ],
    homework: {
      deed: 'Write one real email in Japanese asking for a short meeting',
      how: '1) Choose a real person who reads Japanese: a teacher, a club leader or a language partner. 2) Write the six parts in order, with a clear subject. 3) Ask for 30 minutes and offer to fit their schedule. 4) Have a teacher or partner check it, then send it. Keep a copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jpn302-12',
    title: 'On the job: your first day, asking help and apologizing',
    minutes: 14,
    goals: [
      'Give a short self-introduction to a new team',
      'Ask for help and report a problem the way coworkers expect',
      'Apologize at the right strength and write a short daily report',
    ],
    steps: [
      {
        say: 'A first day at a Japanese workplace often begins with a speech. You stand before the team and introduce yourself. It is short, polite and fixed.',
        board: {
          title: 'JPN 302 · The first day',
          lines: [
            'The case: your first morning at a new workplace',
            'The tools: a 30-second introduction, a notebook',
            'The standard: polite, humble, and ask for guidance',
            'The result: a short daily report at day’s end',
          ],
        },
      },
      {
        say: 'Here is the shape of the speech. Name, background, a promise to work hard, and a request for guidance. It takes about thirty seconds.',
        board: {
          title: 'The self-introduction',
          lines: [
            '本日からお世話になります、田中と申します。',
            '大学で日本語を勉強しています。',
            '一日も早く仕事を覚えられるよう、頑張ります。',
            'ご指導のほど、よろしくお願いいたします。',
          ],
        },
      },
      { say: 'Notice the humility. You do not praise yourself. You say you are studying, promise effort and ask for guidance. That is what a team wants to hear.' },
      { say: 'Now asking for help. In your first weeks you will ask a lot. Say what you tried, then ask. 教えていただけますか is polite, and お忙しいところ恐縮ですが makes it kinder.' },
      {
        say: 'Japanese workplaces also have a habit called ほうれんそう, a pun on spinach. It stands for 報告, 連絡 and 相談.',
        board: {
          title: 'ほうれんそう: report, tell, consult',
          lines: [
            '報告 hōkoku — report what you did or found',
            '連絡 renraku — tell people what they need to know',
            '相談 sōdan — consult before you are stuck',
            'Do all three early, short and often',
          ],
        },
      },
      { say: 'Why does it matter? It lets a manager spot problems while small. Say 一つ、ご相談があるのですが, “I have one thing to consult you about”, when you doubt.' },
      {
        say: 'Mistakes happen. The apology has strengths, and the strength should match the harm. A small slip gets a light word. A real problem gets a full one.',
        board: {
          title: 'Apologizing',
          lines: [
            'すみません。 — light: bumped, small slip',
            '失礼いたしました。 — I was rude / my mistake',
            '申し訳ございません。 — serious; to customers and bosses',
            'ご迷惑をおかけして、申し訳ございません。',
          ],
        },
      },
      { say: 'After the apology, say what you will do. 以後、気をつけます, “I will be careful from now on”. A short apology with a fix is better than a long one without.' },
      {
        say: 'At day’s end, write a short daily report, a 日報. It lists what you did, what you learned and what is next. Many offices use a form or a chat message.',
        board: {
          title: 'A daily report (日報)',
          lines: [
            '本日の業務: 電話対応、資料の整理',
            '学んだこと: 折り返しのメモの書き方',
            '課題: 敬語がまだ不安です',
            '明日: 資料作成のお手伝い',
          ],
        },
      },
      { say: 'Take notes in a small notebook from the first hour. Writing down what you are told shows respect, and nobody has to explain it twice.' },
      { phrase: { text: '本日からお世話になります。', say: 'honjitsu kara osewa ni narimasu', means: 'I will be in your care from today.' } },
      { phrase: { text: 'ご指導のほど、よろしくお願いいたします。', say: 'goshidō no hodo, yoroshiku onegai itashimasu', means: 'I ask for your guidance.' } },
      { phrase: { text: '一つ、ご相談があるのですが。', say: 'hitotsu, gosōdan ga aru no desu ga', means: 'I have one thing to consult you about.' } },
      { phrase: { text: '申し訳ございません。以後、気をつけます。', say: 'mōshiwake gozaimasen. igo, ki o tsukemasu', means: 'I am very sorry. I will be careful.' } },
      { say: 'Bow slightly as you say your name, and look at the team, not at your notes. The first impression is mostly voice and posture.' },
      { speak: { text: '田中と申します。', say: 'Tanaka to mōshimasu', means: 'I am Tanaka.' } },
      { speak: { text: '教えていただけますか。', say: 'oshiete itadakemasu ka', means: 'Could you teach me?' } },
      { speak: { text: '失礼いたしました。', say: 'shitsurei itashimashita', means: 'I apologize; that was my mistake.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I have one thing to consult you about.', accept: ['一つ、ご相談があるのですが', 'ひとつ、ごそうだんがあるのですが', 'hitotsu, gosōdan ga aru no desu ga', 'hitotsu gosoudan ga aru no desu ga'], hint: 'hitotsu, go… ga aru no desu ga' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am very sorry. (serious)', accept: ['申し訳ございません', 'もうしわけございません', 'mōshiwake gozaimasen', 'moushiwake gozaimasen', 'mooshiwake gozaimasen'], hint: 'mōshiwake …' } },
      {
        listen: {
          text: 'ご指導のほど、よろしくお願いいたします。',
          ask: 'When would a new worker say this?',
          replies: ['When leaving for the day', 'When introducing themselves to a team', 'When paying a bill'],
          right: 1,
          why: 'ご指導のほど asks the team to guide you. It is the standard close of a first-day introduction.',
        },
      },
      {
        lab: {
          title: 'Your first day at the tea house',
          at: 0,
          intro: 'Mrs. Shirakawa is your new manager. Today is your first morning, and the team is waiting. Walk through the day.',
          steps: [
            { do: 'Stand and give your introduction', see: 'You say your name, say you are studying Japanese, promise effort and ask for guidance. The team nods and claps lightly. Mrs. Shirakawa smiles: “よろしくね。”' },
            {
              do: 'You spill tea on the floor',
              ask: 'It is a small spill, and no one is hurt. What do you say?',
              replies: ['申し訳ございません、お客様。', 'すみません、すぐ拭きます。', '別に大丈夫でしょう。'],
              right: 1,
              why: 'A light mistake gets a light apology and a fix: すみません、すぐ拭きます. The strong apology is for serious harm.',
            },
            {
              do: 'You are not sure how to log a delivery',
              ask: 'You tried the form and it will not save. What is the best move?',
              replies: ['Say nothing and hope it works', 'Ask early: 一つ、ご相談があるのですが', 'Ask a customer to log it'],
              right: 1,
              why: 'Consult early, as ほうれんそう teaches. A small problem told in the morning is easier than a big one found at night.',
            },
            { do: 'End the day with your report', see: 'You write four lines in the daily report: what you did, what you learned, a problem, and tomorrow. Mrs. Shirakawa reads it: “Good. See you tomorrow.”' },
          ],
          record: 'Write your own 30-second self-introduction for a real or imagined first day, in Japanese with a plain-English line under it.',
          after: 'A good first day is mostly humility, early questions and a short report. That works in any country.',
        },
      },
      {
        check: {
          ask: 'Which is the humble way to ask for guidance in a self-introduction?',
          replies: ['よろしくね。', 'ご指導のほど、よろしくお願いいたします。', '教えて。'],
          right: 1,
          why: 'ご指導のほど asks respectfully for teaching. よろしくね is for friends, and 教えて is a casual command.',
        },
      },
      {
        check: {
          ask: 'You are unsure whether you did a task right. What does ほうれんそう say?',
          replies: ['Wait until it is finished', 'Consult early, in a few words', 'Ask the customer'],
          right: 1,
          why: '相談 means consulting early, before you are stuck. Early and short is the habit.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four lines of your own daily report for today: what you did, what you learned, a problem, tomorrow.',
          example: '本日の業務: … · 学んだこと: … · 課題: … · 明日: …',
        },
      },
      { say: 'You now have the four jobs of a first week: introduce, ask, apologize and report. Next unit, you build something of your own with all of it.' },
    ],
    recap: [
      'A first-day introduction: name, background, a promise to work hard, and ご指導のほど、よろしくお願いいたします.',
      'ほうれんそう is 報告, 連絡 and 相談: report, tell and consult early, short and often.',
      'Match the apology to the harm: すみません, 失礼いたしました, 申し訳ございません; then say what you will do.',
      'A daily report (日報) lists today’s work, what you learned, a problem and tomorrow.',
    ],
    words: [
      { term: 'ご指導 (goshidō)', means: 'guidance; teaching', say: 'goh-shee-doh' },
      { term: '頑張ります (ganbarimasu)', means: 'I will do my best', say: 'gahn-bah-ree-mahss' },
      { term: '報告 (hōkoku)', means: 'report', say: 'hoh-koh-koo' },
      { term: '連絡 (renraku)', means: 'contact; letting people know', say: 'ren-rah-koo' },
      { term: '相談 (sōdan)', means: 'consultation; talking it over', say: 'soh-dahn' },
      { term: 'ほうれんそう (hōrensō)', means: 'report, tell, consult (spinach pun)', say: 'hoh-ren-soh' },
      { term: '失礼いたしました (shitsurei itashimashita)', means: 'my apologies', say: 'shee-tsoo-reh ee-tah-shee-mahsh-tah' },
      { term: '以後 (igo)', means: 'from now on', say: 'ee-goh' },
      { term: '日報 (nippō)', means: 'daily report', say: 'neep-poh' },
      { term: '迷惑 (meiwaku)', means: 'trouble; a bother', say: 'may-wah-koo' },
    ],
    homework: {
      deed: 'Write and record your own thirty-second self-introduction',
      how: '1) Write four short lines: your name, one fact about you, a promise of effort, and a request for guidance. 2) Check the words on jisho.org or with a teacher. 3) Record yourself saying it three times on your phone and keep the best. 4) Keep the text and the recording.',
      link: 'https://jisho.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jpn302-13',
    title: 'Your project: plan your conversation pack',
    minutes: 14,
    goals: [
      'Choose one real situation and write down who speaks to whom, and at what level',
      'List the phrases from this course your conversation will need',
      'Set a four-sitting plan and a checklist that says when you are done',
    ],
    steps: [
      {
        say: 'This is the last unit. Instead of new grammar, you will build one thing that is yours to keep: a conversation pack, made for real, in four sittings.',
        board: {
          title: 'JPN 302 · Your project',
          lines: [
            'The project: a conversation pack for one real situation',
            'Part 1: a written script of about twelve turns',
            'Part 2: a two to three minute recording',
            'Part 3: a one-page phrase sheet · Part 4: real feedback',
          ],
        },
      },
      { say: 'Why a conversation pack? A recording shows what you can really say. And a page of phrases you picked and tested is worth more than a list from a book.' },
      {
        say: 'Step one is choosing a situation. Pick one you could really face, not an imaginary one. Here are four good ones.',
        board: {
          title: 'Choose one situation',
          lines: [
            'A welcome dinner with a host family',
            'A first meeting with a company contact',
            'Ordering and chatting at a Japanese restaurant',
            'A first conversation with a language partner',
          ],
        },
      },
      { say: 'Choose by asking: will I meet this in my life in the next year? A project you can use is a project you will finish.' },
      {
        say: 'Step two is who is who. Write each speaker, and the level between you. This one table decides almost every word you will choose.',
        board: {
          title: 'Who speaks to whom',
          lines: [
            'Me → host mother (older, new): polite, a little keigo',
            'Host mother → me: polite or plain, warm',
            'Me → host brother (my age): polite, then casual',
            'Write one row per speaker, with a level',
          ],
        },
      },
      { say: 'Step three is phrases. Look back through this course and choose ten you would truly use, with a greeting, a request, a thanks and a soft refusal.' },
      {
        say: 'Aim for variety. A good conversation has these six moves, and your script should have each at least once.',
        board: {
          title: 'The six moves',
          lines: [
            '1  Greet and introduce yourself',
            '2  Listen and show it: aizuchi, ね',
            '3  Ask for something: 〜ていただけませんか',
            '4  Thank, naming the favor',
            '5  Decline softly once · 6  Close warmly',
          ],
        },
      },
      { say: 'Step four is the plan. Four sittings. One: plan. Two: write the script and record. Three: check and ask for feedback. Four: fix, finish and show it.' },
      {
        say: 'A checklist says when you are done. Write it today, so you do not keep polishing forever. Here is a simple one.',
        board: {
          title: 'Done means',
          lines: [
            'A script of about twelve turns',
            'A recording of two to three minutes',
            'A one-page phrase sheet of ten phrases',
            'At least one round of feedback from a real person',
          ],
        },
      },
      { say: 'A word on safety. Keep real addresses, phone numbers and school names out of anything you will share. Invent them, and keep the real you private.' },
      { say: 'Keep it small. Twelve turns and about two minutes is plenty. A short pack you finish beats a long one you abandon.' },
      { phrase: { text: 'ホームステイでお世話になります。', say: 'hōmusutei de osewa ni narimasu', means: 'I will be in your care during my homestay.' } },
      { phrase: { text: 'まだ上手ではありませんが、頑張ります。', say: 'mada jōzu dewa arimasen ga, ganbarimasu', means: 'I am not good yet, but I will try.' } },
      { phrase: { text: 'ゆっくり話していただけませんか。', say: 'yukkuri hanashite itadakemasen ka', means: 'Could you speak slowly, please?' } },
      { phrase: { text: 'もう一度、お願いします。', say: 'mō ichido, onegai shimasu', means: 'One more time, please.' } },
      { speak: { text: '初めて日本に来ました。', say: 'hajimete Nihon ni kimashita', means: 'I came to Japan for the first time.' } },
      { speak: { text: '日本語を勉強しています。', say: 'Nihongo o benkyō shite imasu', means: 'I am studying Japanese.' } },
      { speak: { text: 'ゆっくり話していただけませんか。', say: 'yukkuri hanashite itadakemasen ka', means: 'Could you speak slowly, please?' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am studying Japanese.', accept: ['日本語を勉強しています', 'にほんごをべんきょうしています', 'Nihongo o benkyō shite imasu', 'nihongo o benkyou shite imasu', 'Nihongo o benkyoo shite imasu'], hint: 'Nihongo o benkyō …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Could you speak slowly, please?', accept: ['ゆっくり話していただけませんか', 'ゆっくりはなしていただけませんか', 'yukkuri hanashite itadakemasen ka'], hint: 'yukkuri hanashite …' } },
      {
        listen: {
          text: 'まだ上手ではありませんが、頑張ります。',
          ask: 'What is the speaker doing?',
          replies: ['Refusing an invitation', 'Humbly saying they are still learning and will try', 'Thanking someone for a gift'],
          right: 1,
          why: 'まだ上手ではありませんが is a modest opener, and 頑張ります promises effort. It is a good line for a learner.',
        },
      },
      {
        check: {
          ask: 'Which situation is the best choice for your project?',
          replies: ['A scene you will probably never face', 'A conversation you could really have in the next year', 'A scene from an anime you like'],
          right: 1,
          why: 'A project is easiest to finish, and most useful, when it matches something you may truly face.',
        },
      },
      {
        check: {
          ask: 'You are writing a script for dinner with a host mother. Which level fits her?',
          replies: ['Casual', 'Slang', 'Polite, with a few keigo words'],
          right: 2,
          why: 'An older host you have just met gets polite speech, with a little keigo for thanks and requests. Casual is for friends.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your chosen situation, who speaks, the level for each speaker, and your ten phrases.',
          example: 'Welcome dinner · me → host mother: polite · 10 phrases: はじめまして …',
        },
      },
      { say: 'Good. You have a plan. Next time you write the script and record your first take.' },
    ],
    recap: [
      'The project is a conversation pack: a script, a recording, a phrase sheet and real feedback.',
      'Choose a situation you could truly face and write who speaks to whom and at what level.',
      'A good script has six moves: greet, listen, ask, thank, decline softly, close.',
      'Write a checklist for “done” today, and keep real personal details out of anything you share.',
    ],
    words: [
      { term: 'ホームステイ (hōmusutei)', means: 'homestay', say: 'hoh-moo-sueh-tee' },
      { term: '初めて (hajimete)', means: 'for the first time', say: 'hah-jee-meh-teh' },
      { term: '勉強 (benkyō)', means: 'study', say: 'ben-kyoh' },
      { term: '上手 (jōzu)', means: 'skilled; good at', say: 'joh-zoo' },
      { term: 'ゆっくり (yukkuri)', means: 'slowly; at ease', say: 'yook-koo-ree' },
      { term: 'もう一度 (mō ichido)', means: 'one more time', say: 'moh ee-chee-doh' },
      { term: '場面 (bamen)', means: 'a scene; a situation', say: 'bah-men' },
      { term: '練習 (renshū)', means: 'practice', say: 'ren-shoo' },
      { term: '計画 (keikaku)', means: 'a plan', say: 'keh-kah-koo' },
      { term: '目標 (mokuhyō)', means: 'a goal', say: 'moh-koo-hyoh' },
    ],
    homework: {
      deed: 'Plan your conversation pack: situation, speakers, ten phrases',
      how: '1) Choose one real situation you could face. 2) Write each speaker and the level you will use with them. 3) Pick ten phrases from this course for it, covering the six moves. 4) Write the four-sitting plan and your done checklist. Keep the page; it is your project plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jpn302-14',
    title: 'Your project: write the script and record take one',
    minutes: 14,
    goals: [
      'Write a twelve-turn script that uses the six moves at the right levels',
      'Record a first take that you can play back and judge',
      'Fix what you can hear without help before asking anyone else',
    ],
    steps: [
      {
        say: 'Today you do the work. You write the script, and you record the first take. It will not be perfect. Take one is only for finding out what is true.',
        board: {
          title: 'JPN 302 · Write and record',
          lines: [
            'Write about twelve turns, short lines',
            'Use your six moves and your ten phrases',
            'Record on your phone, in a quiet room',
            'Do not wait for perfect: take one is for learning',
          ],
        },
      },
      {
        say: 'Here is the shape of a script for a welcome dinner. Each turn is short, and the speaker and level are marked. Copy the shape, not the words.',
        board: {
          title: 'A sample script: welcome dinner',
          lines: [
            'Host: ようこそ。長旅、お疲れ様でした。',
            'Me: はじめまして。田中と申します。お世話になります。',
            'Host: どうぞ、召し上がってください。',
            'Me: いただきます。…おいしいです。ありがとうございます。',
          ],
        },
      },
      { say: 'Notice how the host and the guest differ. The host uses the kind of keigo a host uses, 召し上がる. You, the guest, use いただきます and ございます.' },
      {
        say: 'Give each speaker a level and keep it. Many learners slip: they start polite and end casual. Your table from last time tells you what to write.',
        board: {
          title: 'Keep the level steady',
          lines: [
            'Host mother: polite, warm, a few keigo verbs',
            'Me to her: polite; humble for my own actions',
            'Host brother: polite first, casual after you warm up',
            'Mark the speaker and level at the start of each line',
          ],
        },
      },
      { say: 'Put a favor and a thanks into the middle. Ask one question with ていただけませんか, then thank them, naming the favor, with ていただいて、ありがとうございます.' },
      { say: 'Add one soft refusal. A host offers a third helping, and you say もう十分いただきました, ありがとうございます, with a smile. It is real life and it uses unit one.' },
      { say: 'Write in Japanese, with romaji under it if you need it, but practice reading the Japanese. Reading romaji aloud tends to sound flat and slow.' },
      {
        say: 'Now the recording. Quiet room, phone near, no music. Read the whole script as a conversation, both parts, and then say it again without looking.',
        board: {
          title: 'How to record',
          lines: [
            'Quiet room, phone about a hand from your mouth',
            'Say both parts, changing your voice a little',
            'Leave short pauses for the other speaker',
            'Do three takes; keep the best; do not delete the first',
          ],
        },
      },
      { say: 'On playback, listen for two things only: where you stumbled, and where the level slipped. Mark both on the script. That is what you fix next.' },
      { say: 'Say your lines at a calm speed. Nervous learners rush. A calm voice with short pauses sounds more fluent than a fast, tangled one.' },
      { phrase: { text: 'ようこそ。長旅、お疲れ様でした。', say: 'yōkoso. nagatabi, otsukaresama deshita', means: 'Welcome. You must be tired after the long trip.' } },
      { phrase: { text: 'いただきます。おいしいです。', say: 'itadakimasu. oishii desu', means: 'Thank you for the food. It is delicious.' } },
      { phrase: { text: 'もう十分いただきました。ありがとうございます。', say: 'mō jūbun itadakimashita. arigatō gozaimasu', means: 'I have had enough, thank you.' } },
      { phrase: { text: 'ごちそうさまでした。', say: 'gochisōsama deshita', means: 'Thank you for the meal.' } },
      {
        lab: {
          title: 'Recording take one at the tea table',
          at: 1,
          intro: 'Mrs. Shirakawa will be your host-mother voice. Read the script with her, and listen to how you sound. Then fix what you hear.',
          steps: [
            { do: 'Read your first turn', see: 'You say “はじめまして。田中と申します。お世話になります。” Mrs. Shirakawa smiles and answers in her warm host voice.' },
            {
              do: 'She offers a third helping',
              ask: 'You are full. Which reply is a good soft refusal?',
              replies: ['もう十分いただきました。ありがとうございます。', 'いらない。', 'だめです。'],
              right: 0,
              why: 'It thanks her and declines gently with a reason. いらない is casual and blunt, and だめです is harsh.',
            },
            {
              do: 'Thank her at the end of the meal',
              ask: 'Which phrase closes a meal?',
              replies: ['いただきます。', 'ごちそうさまでした。', 'いらっしゃいませ。'],
              right: 1,
              why: 'いただきます opens a meal. ごちそうさまでした closes it. いらっしゃいませ is what shops say.',
            },
            { do: 'Play back your take', see: 'You hear one slip: you said 食べる to the host instead of 食べます. Mrs. Shirakawa laughs kindly: “That is why we record. Mark it and fix it.”' },
          ],
          record: 'Mark on your own script two places where you stumbled and one where your level slipped.',
          after: 'Hearing yourself is the best teacher. Mark the slip, fix it, and say the line again.',
        },
      },
      { say: 'One more tip: say the three speak lines with a real smile and a small bow. Body and voice learn together, and it makes the words feel natural.' },
      { speak: { text: 'いただきます。', say: 'itadakimasu', means: 'Thank you for the food. (before eating)' } },
      { speak: { text: 'ごちそうさまでした。', say: 'gochisōsama deshita', means: 'Thank you for the meal.' } },
      { speak: { text: 'もう十分いただきました。ありがとうございます。', say: 'mō jūbun itadakimashita. arigatō gozaimasu', means: 'I have had enough, thank you.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you for the meal.', accept: ['ごちそうさまでした', 'gochisōsama deshita', 'gochisousama deshita', 'gochisoosama deshita'], hint: 'gochisō…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I have had enough, thank you.', accept: ['もう十分いただきました、ありがとうございます', 'もうじゅうぶんいただきましたありがとうございます', 'mō jūbun itadakimashita, arigatō gozaimasu', 'mou juubun itadakimashita arigatou gozaimasu'], hint: 'mō jūbun …' } },
      {
        listen: {
          text: 'ごちそうさまでした。',
          ask: 'When do you say this?',
          replies: ['Before eating', 'After a meal, to thank the host or cook', 'When entering a house'],
          right: 1,
          why: 'ごちそうさまでした thanks the host or cook after the meal. いただきます is said before.',
        },
      },
      {
        check: {
          ask: 'After take one, you hear that you slipped into casual speech in the middle. What do you do?',
          replies: ['Delete the recording', 'Mark the slip, fix the line and record again', 'Ignore it'],
          right: 1,
          why: 'Slips are what take one is for. Mark them, fix the line and try again. Keep the first take to see your progress.',
        },
      },
      {
        check: {
          ask: 'Why should the script mark the speaker and level at the start of each line?',
          replies: ['So the recording is longer', 'So you keep each speaker’s level steady', 'Because Japanese needs it'],
          right: 1,
          why: 'A marked level keeps you from drifting between polite and casual. It is a cheap check that catches the most common slip.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why do you listen to your first take before showing it to anyone?',
          look: ['slip', 'stumble', 'fix', 'level', 'hear', 'yourself', 'learn'],
          model: 'Listening first lets me catch my own slips and stumbles, and fix the easy ones myself, so I can ask for help with the harder things.',
        },
      },
      { say: 'Good. Next time you check the script against a list, ask a real speaker for feedback, and improve it.' },
    ],
    recap: [
      'Write about twelve short turns, with the speaker and level marked at the start of each line.',
      'Include the six moves: greeting, listening, a request, a thanks, a soft refusal and a warm close.',
      'Record in a quiet room, say both parts, and keep every take.',
      'Play it back and mark stumbles and level slips; take one is for finding them.',
    ],
    words: [
      { term: '長旅 (nagatabi)', means: 'a long trip', say: 'nah-gah-tah-bee' },
      { term: 'ようこそ (yōkoso)', means: 'welcome', say: 'yoh-koh-soh' },
      { term: 'いただきます (itadakimasu)', means: 'thanks for the food (before a meal)', say: 'ee-tah-dah-kee-mahss' },
      { term: 'ごちそうさま (gochisōsama)', means: 'thanks for the meal (after)', say: 'goh-chee-soh-sah-mah' },
      { term: '十分 (jūbun)', means: 'enough', say: 'joo-boon' },
      { term: 'おいしい (oishii)', means: 'delicious', say: 'oh-ee-shee' },
      { term: '台本 (daihon)', means: 'a script', say: 'die-hohn' },
      { term: '録音 (rokuon)', means: 'recording', say: 'roh-koo-ohn' },
      { term: '間違える (machigaeru)', means: 'to make a mistake', say: 'mah-chee-guy-eh-roo' },
      { term: '直す (naosu)', means: 'to fix; to correct', say: 'nah-oh-soo' },
    ],
    homework: {
      deed: 'Write your twelve-turn script and record three takes',
      how: '1) Write about twelve short turns for your situation, marking the speaker and level on each. 2) Include a request, a thanks, a soft refusal and a closing. 3) Record three takes on your phone in a quiet room, playing both parts. 4) Listen, and mark stumbles and level slips on the script. Keep the script and all three recordings.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jpn302-15',
    title: 'Your project: check it and get real feedback',
    minutes: 14,
    goals: [
      'Check your script against a seven-point list before anyone else sees it',
      'Ask a real speaker for useful, specific feedback',
      'Make three fixes and keep a short record of what changed',
    ],
    steps: [
      {
        say: 'Today you improve your pack. You check it yourself, then ask a real speaker, then make three fixes and no more, so the work stays finishable.',
        board: {
          title: 'JPN 302 · Check and improve',
          lines: [
            'Step 1: check it yourself against a list',
            'Step 2: ask a real speaker three specific questions',
            'Step 3: make three fixes, not thirty',
            'Step 4: record the changes',
          ],
        },
      },
      {
        say: 'Here is the seven-point self-check. Run it on your script, then on your recording. Be kind but honest.',
        board: {
          title: 'The seven-point check',
          lines: [
            '1  Does each speaker keep one level?',
            '2  Do my verbs point the right way (raise them, lower me)?',
            '3  Do I answer with aizuchi, at least six times?',
            '4  Is there one request, one named thanks, one soft refusal?',
            '5  Numbers and names right?  6  Natural speed?  7  Clear?',
          ],
        },
      },
      { say: 'Be strict with point two. Your ear is least likely to catch it. Read each sentence and ask: who acts here, and which way does the verb point?' },
      { say: 'Then speed. Many learners read too fast and run the words together. Speak like a calm person, with the small pauses a real talk has.' },
      {
        say: 'Now a real speaker. Choose a teacher, a tutor, a classmate or a language partner. Make the ask small and specific, so they can say yes in two minutes.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Who: a teacher, a tutor, a language partner',
            'Send: your script and a 2–3 minute recording',
            'Ask three things: Is my level right? What sounds odd?',
            'What should I fix first? Thank them in writing.',
          ],
        },
      },
      { say: 'Here is a message you can adapt. 〇〇さん、お忙しいところすみません。日本語の練習で会話を録音しました。二分ほどです。聞いて、気になる点を三つ教えていただけませんか。' },
      { say: 'A safety note. Use a teacher, a tutor or a well-known exchange site. Keep your address, phone and school private, and meet only online or in public.' },
      { say: 'When feedback comes, say thank you first. 参考になります, “that is helpful”, is a good reply. Do not argue. Sort the comments into must-fix and nice-to-fix.' },
      {
        say: 'Pick three fixes and make them. Write each in a change log: what was wrong, what you changed and the new line. It shows you how you improve.',
        board: {
          title: 'The change log',
          lines: [
            'Problem: I said 食べる to the host',
            'Fix: 食べます (polite, steady)',
            'New line: おいしいので、たくさん食べます。',
            'Three rows. That is enough for one round.',
          ],
        },
      },
      { say: 'Offer something back. Help your partner with your own language for ten minutes. A fair exchange keeps a partner willing to help again.' },
      { phrase: { text: '気になる点を教えていただけませんか。', say: 'ki ni naru ten o oshiete itadakemasen ka', means: 'Could you tell me anything that bothers you?' } },
      { phrase: { text: '参考になります。ありがとうございます。', say: 'sankō ni narimasu. arigatō gozaimasu', means: 'That is helpful. Thank you.' } },
      { phrase: { text: '聞いていただけますか。', say: 'kiite itadakemasu ka', means: 'Could you listen to it?' } },
      { phrase: { text: '直してみます。', say: 'naoshite mimasu', means: 'I will try to fix it.' } },
      {
        lab: {
          title: 'Comparing takes at the demonstration table',
          at: 0,
          intro: 'Mrs. Shirakawa has your first take and your fixed take on the table. Listen to both, then run the seven-point check together.',
          steps: [
            { do: 'Play take one', see: 'You hear the stumbles you marked, a slip to casual speech and a very fast ending. Mrs. Shirakawa nods slowly. “Honest listening.”' },
            {
              do: 'Check point two on your lines',
              ask: 'You said “先生がお書きします”. What is wrong?',
              replies: ['Nothing', 'お書きします lowers the teacher; use お書きになります', 'It should be plain'],
              right: 1,
              why: 'お〜します lowers the speaker’s own action. The teacher acts, so raise it with お書きになります.',
            },
            {
              do: 'Decide how to reply to feedback',
              ask: 'A tutor says your ending is too casual. Best reply?',
              replies: ['It is fine as it is', '参考になります。直してみます。', 'You are wrong'],
              right: 1,
              why: 'Thank them and try the fix. Debating a tutor’s ear wastes the one thing they gave you.',
            },
            { do: 'Play take two', see: 'This time the level holds, the verbs point the right way and the speed is calm. Mrs. Shirakawa smiles: “Better. That is progress you can hear.”' },
          ],
          record: 'Write three rows of your own change log: what was wrong, what you changed, the new line.',
          after: 'Three honest fixes beat thirty vague ones. Check, ask, change, and log. That is how every craft improves.',
        },
      },
      { say: 'Say the next three aloud until the thanks comes out at once. Taking feedback gracefully is a skill, and the words are the easy part.' },
      { speak: { text: '参考になります。', say: 'sankō ni narimasu', means: 'That is helpful.' } },
      { speak: { text: '直してみます。', say: 'naoshite mimasu', means: 'I will try to fix it.' } },
      { speak: { text: '聞いていただけますか。', say: 'kiite itadakemasu ka', means: 'Could you listen to it?' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): That is helpful. Thank you.', accept: ['参考になります。ありがとうございます', 'さんこうになります、ありがとうございます', 'sankō ni narimasu, arigatō gozaimasu', 'sankou ni narimasu arigatou gozaimasu'], hint: 'sankō ni …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I will try to fix it.', accept: ['直してみます', 'なおしてみます', 'naoshite mimasu'], hint: 'naoshite …' } },
      {
        listen: {
          text: '気になる点を教えていただけませんか。',
          ask: 'What is the speaker asking for?',
          replies: ['A loan', 'Feedback on anything that sounds wrong', 'A new date'],
          right: 1,
          why: '気になる点 means “points that bother you”. It is a polite way to invite honest feedback.',
        },
      },
      {
        check: {
          ask: 'You ask a language partner to “check everything”. Why is that a weak ask?',
          replies: ['It is too short', 'It is too big and too vague to answer in two minutes', 'It is too polite'],
          right: 1,
          why: 'A small, specific ask gets a useful answer. Three questions beat “check everything”.',
        },
      },
      {
        check: {
          ask: 'A tutor lists twelve problems in your recording. What do you do?',
          replies: ['Fix all twelve at once', 'Choose the three that matter most and log them', 'Give up'],
          right: 1,
          why: 'Three fixes a round keep the work finishable. Save the rest for the next round.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your three feedback questions, and the message you will send with your recording.',
          example: 'Is my level right? What sounds odd? What should I fix first?',
        },
      },
      { say: 'Good. Next time is the last lesson: you finish the pack, show it, and learn how to name it on a résumé and in an interview.' },
    ],
    recap: [
      'Run the seven-point check first: level, direction of verbs, aizuchi, request, named thanks and soft refusal, accuracy, and speed.',
      'Ask a real speaker for three specific things, give them your script and recording, and keep your own details private.',
      'Reply to feedback with 参考になります, then sort comments into must-fix and nice-to-fix.',
      'Make three fixes a round and write each in a change log.',
    ],
    words: [
      { term: '気になる点 (ki ni naru ten)', means: 'points that bother you', say: 'kee nee nah-roo ten' },
      { term: '参考になります (sankō ni narimasu)', means: 'that is helpful', say: 'sahn-koh nee nah-ree-mahss' },
      { term: '直してみます (naoshite mimasu)', means: 'I will try to fix it', say: 'nah-oh-shee-teh mee-mahss' },
      { term: '聞く (kiku)', means: 'to listen; to ask', say: 'kee-koo' },
      { term: '点 (ten)', means: 'a point; an item', say: 'ten' },
      { term: '確認 (kakunin)', means: 'checking', say: 'kah-koo-neen' },
      { term: '修正 (shūsei)', means: 'a correction; a fix', say: 'shoo-seh' },
      { term: '速度 (sokudo)', means: 'speed', say: 'soh-koo-doh' },
      { term: '変更 (henkō)', means: 'a change', say: 'hen-koh' },
      { term: '記録 (kiroku)', means: 'a record; a log', say: 'kee-roh-koo' },
    ],
    homework: {
      deed: 'Get real feedback on your recording and make three fixes',
      how: '1) Run the seven-point check on your script and best take. 2) Send both to a teacher, tutor or language partner with three specific questions. 3) Thank them, then choose three fixes and make them in the script. 4) Record take four and write a three-row change log. Keep everything.',
      link: 'https://guidetojapanese.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jpn302-16',
    title: 'Your project: finish it, show it and go further',
    minutes: 14,
    goals: [
      'Finish the pack and put its four parts together to show',
      'Describe your Japanese honestly on a résumé and in an interview',
      'Choose your next three steps for learning',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. You will finish your pack, learn how to show it, and choose what you learn next.',
        board: {
          title: 'JPN 302 · Finish and show',
          lines: [
            'Finish: the final recording and the phrase sheet',
            'Show: the pack, in a folder you can share',
            'Say it: on a résumé and in an interview',
            'Go further: your next three steps',
          ],
        },
      },
      { say: 'Finish means finish. Go back to your done list from lesson thirteen. If a point is not met, meet it. If it is met, stop polishing and call it done.' },
      {
        say: 'The phrase sheet is one page: ten phrases you chose and tested, with how they are said and what they mean. You will use it again in real life.',
        board: {
          title: 'The one-page phrase sheet',
          lines: [
            'Ten phrases: Japanese, romaji, meaning',
            'Group them by the six moves',
            'Mark who it is for: friend, host, boss',
            'Keep it short enough to read in a minute',
          ],
        },
      },
      {
        say: 'Then show it. Put the four parts in one folder: script, final recording, phrase sheet, and your change log with a note on what you learned.',
        board: {
          title: 'Your pack, in a folder',
          lines: [
            '1  Script (with speaker and level marked)',
            '2  Final recording, two to three minutes',
            '3  One-page phrase sheet',
            '4  Change log and a three-line reflection',
          ],
        },
      },
      { say: 'Before you share anything, check privacy again: no real addresses, phone numbers or school names. If a friend’s voice is on it, ask them first.' },
      {
        say: 'On a résumé, be honest and specific. Say what you can do and what you made. State a test level only if you have passed that test.',
        board: {
          title: 'On a résumé',
          lines: [
            'Japanese: studying; can hold short everyday conversations',
            'Made a 3-minute recorded role-play with a feedback round',
            'Used polite and business keigo in phone and email drills',
            'Add a test level only if you passed it (N5–N1)',
          ],
        },
      },
      { say: 'The JLPT is the standard Japanese test, with levels from N5, the easiest, to N1. Offered once or twice a year; check jlpt.jp for your city.' },
      {
        say: 'In an interview, be short and modest, and then show something. You can say it in Japanese or English. Here is a line for each.',
        board: {
          title: 'In an interview',
          lines: [
            '日本語は勉強中ですが、簡単な会話ならできます。',
            'I am still studying, but I can handle simple conversations.',
            '最近、自分で会話を録音して、直しました。',
            'I made and fixed a recorded conversation myself.',
          ],
        },
      },
      { say: 'Modesty matters in Japanese. 勉強中です, “I am still studying”, is not weakness. It is the normal way to describe your level, and it earns goodwill.' },
      { say: 'What next? Choose three: a class or tutor for regular speaking, a reading habit like one short news story a day, and a test or trip with a date.' },
      { say: 'For daily reading, NHK’s NEWS WEB EASY is written in simple Japanese for learners. One short story a day, with a dictionary, builds speed.' },
      { phrase: { text: '日本語は勉強中です。', say: 'Nihongo wa benkyō-chū desu', means: 'I am still studying Japanese.' } },
      { phrase: { text: '簡単な会話ならできます。', say: 'kantan na kaiwa nara dekimasu', means: 'I can handle simple conversations.' } },
      { phrase: { text: '自分で会話を録音して、直しました。', say: 'jibun de kaiwa o rokuon shite, naoshimashita', means: 'I recorded a conversation myself and fixed it.' } },
      { phrase: { text: 'これからも勉強を続けます。', say: 'korekara mo benkyō o tsuzukemasu', means: 'I will keep studying from now on.' } },
      {
        lab: {
          title: 'Showing your pack at the tea table',
          at: 1,
          intro: 'Mrs. Shirakawa plays an interviewer who has seen your résumé. Show your pack, and answer honestly.',
          steps: [
            { do: 'Open your folder', see: 'You set out the script, the phrase sheet and the change log. Mrs. Shirakawa picks up the sheet and nods. “This is useful. Tell me about it.”' },
            {
              do: 'She asks about your level',
              ask: 'Which answer is honest and still strong?',
              replies: ['日本語は完璧です。', '日本語は勉強中ですが、簡単な会話ならできます。', 'ぜんぜんできません。'],
              right: 1,
              why: 'It is modest and true, and it says what you can do. 完璧です claims too much, and ぜんぜんできません claims too little.',
            },
            {
              do: 'She asks what you learned',
              ask: 'Which answer shows real learning?',
              replies: ['I made one recording and never changed it', 'I found my level slipped, got feedback and fixed three things', 'Everything was perfect'],
              right: 1,
              why: 'Finding a problem, asking for help and fixing it shows a learner who improves. That is what an employer wants.',
            },
            { do: 'Thank her and close', see: 'You say “本日はありがとうございました。” and bow. Mrs. Shirakawa smiles: “You may be done with this class, but not with Japanese.”' },
          ],
          record: 'Write three lines you could say in an interview about your Japanese and your pack.',
          after: 'You have a pack to show, an honest way to say it, and a plan. That is real progress in a language.',
        },
      },
      { speak: { text: '日本語は勉強中です。', say: 'Nihongo wa benkyō-chū desu', means: 'I am still studying Japanese.' } },
      { speak: { text: 'これからも勉強を続けます。', say: 'korekara mo benkyō o tsuzukemasu', means: 'I will keep studying.' } },
      { speak: { text: '本日はありがとうございました。', say: 'honjitsu wa arigatō gozaimashita', means: 'Thank you for today.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am still studying Japanese.', accept: ['日本語は勉強中です', 'にほんごはべんきょうちゅうです', 'Nihongo wa benkyō-chū desu', 'nihongo wa benkyouchuu desu', 'Nihongo wa benkyochu desu'], hint: 'Nihongo wa benkyō-…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I will keep studying from now on.', accept: ['これからも勉強を続けます', 'これからもべんきょうをつづけます', 'korekara mo benkyō o tsuzukemasu', 'korekara mo benkyou o tsuzukemasu'], hint: 'korekara mo benkyō o …' } },
      {
        listen: {
          text: '簡単な会話ならできます。',
          ask: 'What does the speaker claim?',
          replies: ['Fluent in everything', 'They can manage simple conversations', 'They cannot speak at all'],
          right: 1,
          why: '簡単な会話 means “simple conversation”, and ならできます says “I can, if it is that”. A modest, honest claim.',
        },
      },
      {
        check: {
          ask: 'You have not taken a JLPT test. What do you put on your résumé?',
          replies: ['JLPT N2', 'What you can do and what you made, with no test level', 'JLPT N5 to be safe'],
          right: 1,
          why: 'List a test level only if you passed it. Honest, specific claims are stronger and safe to back up.',
        },
      },
      {
        check: {
          ask: 'Why is 勉強中です a good thing to say about your level?',
          replies: ['It hides your level', 'It is the normal, modest way to describe it', 'It means you are fluent'],
          right: 1,
          why: 'In Japanese, modest statements about yourself are the polite norm. Add what you can do to make it strong.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, how would you describe your conversation pack to an interviewer in two sentences?',
          look: ['script', 'recording', 'feedback', 'fixed', 'phrase', 'levels', 'learned'],
          model: 'I wrote and recorded a short conversation at the right levels of politeness, got feedback from a real speaker, and fixed three problems. I also made a phrase sheet I keep using.',
        },
      },
      { say: 'That is the end of JPN 302, and of the Japanese series. Keep your pack. Keep speaking. A language is kept alive by using it. You are ready.' },
    ],
    recap: [
      'Finish means meeting the done list, then stopping; the pack is a script, a final recording, a one-page phrase sheet and a change log.',
      'On a résumé, say what you can do and made; list a test level (N5–N1) only if you passed it.',
      'In an interview, be modest and show something: 日本語は勉強中ですが、簡単な会話ならできます.',
      'Choose three next steps: a class or tutor, a daily reading habit, and a test or a trip with a date.',
    ],
    words: [
      { term: '勉強中 (benkyō-chū)', means: 'currently studying', say: 'ben-kyoh-choo' },
      { term: '簡単 (kantan)', means: 'simple; easy', say: 'kahn-tahn' },
      { term: '会話 (kaiwa)', means: 'conversation', say: 'kigh-wah' },
      { term: '録音する (rokuon suru)', means: 'to record (sound)', say: 'roh-koo-ohn soo-roo' },
      { term: '続ける (tsuzukeru)', means: 'to continue', say: 'tsoo-zoo-keh-roo' },
      { term: '履歴書 (rirekisho)', means: 'résumé', say: 'ree-reh-kee-shoh' },
      { term: '面接 (mensetsu)', means: 'an interview', say: 'men-seh-tsoo' },
      { term: '自分で (jibun de)', means: 'by myself', say: 'jee-boon deh' },
      { term: '日本語能力試験 (Nihongo nōryoku shiken)', means: 'JLPT, the Japanese test', say: 'nee-hohn-goh noh-ryoh-koo shee-ken' },
      { term: 'これから (korekara)', means: 'from now on', say: 'koh-reh-kah-rah' },
    ],
    homework: {
      deed: 'Finish your pack, put it in one folder and write your résumé line',
      how: '1) Record your final take of the script, two to three minutes. 2) Make a one-page phrase sheet of ten phrases. 3) Put the script, recording, phrase sheet and change log in one folder with a three-line reflection. 4) Write one honest résumé line and one interview sentence about your Japanese. 5) Choose three next steps and a date for each.',
      link: 'https://www.jlpt.jp/e/',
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
  {
    ask: 'Your manager asks whether you have read the client’s contract. You did. Which answer lowers YOUR own action correctly?',
    replies: ['はい、ご覧になりました。', 'はい、見ました。', 'はい、拝見しました。', 'はい、お見えになりました。'],
    right: 2,
    why: '拝見する is the humble “look at”, for your own action. ご覧になる raises the looker, and 見ました is plain polite with no keigo.',
  },
  {
    ask: 'Which verb form stacks two honorifics, so many guides call it wrong?',
    replies: ['お読みになられる', 'お読みになる', 'お読みする', 'ご覧になる'],
    right: 0,
    why: 'お読みになる already raises the reader, and adding られる stacks a second raiser. One clean raiser is enough.',
  },
  {
    ask: 'You ask your manager to look over your report and want the politest request. Which one?',
    replies: ['見てください。', '見てくれる？', '見てもらえる？', '見ていただけませんでしょうか。'],
    right: 3,
    why: 'ていただけませんでしょうか is the longest, most polite request. The others are direct or for friends.',
  },
  {
    ask: 'A teacher is carrying a heavy box. You want to offer help. Which is best?',
    replies: ['持ってあげましょうか。', 'お持ちしましょうか。', '持つ？', '持ってくれますか。'],
    right: 1,
    why: 'お持ちしましょうか lowers you and offers service. 持ってあげましょうか sounds like doing the teacher a favor, and 持つ？ is casual.',
  },
  {
    ask: 'A customer pays 3,000 yen for a 2,100 yen total. What do you say?',
    replies: ['千百円のお返しです。', '九百円のお返しです。', '二千百円のお返しです。', '三千円のお返しです。'],
    right: 1,
    why: '3,000 minus 2,100 is 900: 九百円のお返しです. Say the total first, then the money taken, then the change.',
  },
  {
    ask: 'You take a phone message. The memo needs when, who it is for, who called, what about, and one more fact. What is it?',
    replies: ['The caller’s age', 'The caller’s hometown', 'The weather that day', 'Whether to call back'],
    right: 3,
    why: 'A message needs when, for whom, from whom, about what, and whether to call back. Without that last one the colleague cannot act.',
  },
  {
    ask: 'You email a company’s sales department and do not know anyone’s name. What goes in the To line?',
    replies: ['営業部御中', '営業部様', '営業部さん', '営業部くん'],
    right: 0,
    why: '御中 is for an organization or department. 様 is for a named person, and さん and くん are too casual.',
  },
  {
    ask: 'On your first day you are unsure how to finish a task. What does ほうれんそう advise?',
    replies: ['Wait until you are certain', 'Ask a customer', 'Consult early, in a few words', 'Ask nobody and guess'],
    right: 2,
    why: '相談 means consulting early. A small problem told early is easy to fix, and a late one is not.',
  },
  {
    ask: 'You have never taken the JLPT. How should you describe your Japanese on a résumé?',
    replies: ['JLPT N2 to look strong', 'Fluent', 'JLPT N5 to be safe', 'What you can do and have made, with a test level only if passed'],
    right: 3,
    why: 'Honest, specific claims are stronger and can be backed up. List a test level only after you have passed it.',
  },
  {
    ask: 'You want useful feedback on your recorded conversation. What is the best way to ask?',
    replies: ['Send three specific questions with the recording, then thank them and fix a few things', 'Ask a stranger to check everything', 'Post it and wait', 'Say it is perfect and ask nothing'],
    right: 0,
    why: 'A small, specific ask is easy to answer in two minutes. Then you thank them and make a few fixes, not all at once.',
  },
];
