// CHIN 302 — Chinese Conversation & Culture. Professor Jianhong Shangguan, the
// Teahouse Room in the Moon Gate Pavilion. The last of the upper Mandarin
// classes: how to be polite, warm and tactful. Lesson 1 is address and thanks
// (您, titles, 请, 麻烦你, 不好意思); lesson 2 is softening (吧, 呢, 啊, a kind
// "no"); lesson 3 is the table (hosting, toasts, 我请客); lesson 4 is face,
// modest answers to a compliment, gifts, lucky and unlucky numbers. Customs
// differ by region, age and family: the lessons say so where it matters.
// Simplified characters. A `say` line gives the pinyin after the characters,
// then a plain-letter respelling. Stations: 0 the demonstration table, 1 the
// teahouse table (Mrs. Qiu), 2 the newspaper board (Old Zhang). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin302-1',
    title: 'Polite Chinese: 您, titles, 请, 麻烦你, 不好意思',
    minutes: 14,
    goals: [
      'Choose between 你 and 您 and address people by surname plus title',
      'Ask a name politely and answer in kind',
      'Make a request or an apology with 请, 麻烦你 and 不好意思',
    ],
    steps: [
      {
        say: 'Welcome to CHIN 302. Grammar gets you understood. Manners make people glad to talk to you. This class is about manners, and I start with address.',
        board: {
          title: 'CHIN 302 · Conversation & Culture',
          lines: [
            '您 · titles · 请',
            '麻烦你 · 不好意思',
            '吧 · 呢 · 啊 · a kind “no”',
            'at the table · face · gifts · numbers',
          ],
        },
      },
      {
        say: 'First, 您, nín. It is the polite “you” for one person. Use it with elders, teachers, customers and anyone clearly senior to you.',
        board: {
          title: '你 → 您',
          lines: [
            '你 nǐ — you (friends, peers, children)',
            '您 nín — you (polite, ONE person)',
            '您好 · 谢谢您 · 您请坐',
            'Several people: 你们, or politely 各位 gèwèi',
          ],
        },
      },
      { say: 'With friends and classmates, 您 sounds distant, even teasing. Places differ: Beijing uses 您 more freely. If unsure, start with 您, then follow them.' },
      {
        say: 'Next, titles. In Chinese the surname comes first, then the title. Teacher Wang is 王老师. Doctor Li is 李医生. Manager Zhang is 张经理.',
        board: {
          title: 'Surname + title',
          lines: [
            '王老师 Wáng lǎoshī — Teacher Wang',
            '李医生 Lǐ yīshēng — Dr. Li',
            '张经理 Zhāng jīnglǐ — Manager Zhang',
            '刘总 Liú zǒng — Boss Liu (总经理)',
          ],
        },
      },
      { say: '老师, lǎoshī, is for teachers and also for respected professionals. 师傅, shīfu, is for drivers, cooks and skilled workers. It honors the craft.' },
      {
        say: 'Strangers about your parents’ age are often 阿姨, āyí, auntie, or 叔叔, shūshu, uncle. It is warm, not rude. 先生 is Mr. and 女士 is Ms., both formal.',
        board: {
          title: 'Other ways to address',
          lines: [
            '师傅 shīfu — driver, cook, tradesperson',
            '阿姨 āyí — a woman about your parents’ age',
            '叔叔 shūshu — a man about your parents’ age',
            '先生 Mr. · 女士 Ms. (formal)',
          ],
        },
      },
      {
        check: {
          ask: 'Your teacher is Professor Li. Which address is right?',
          replies: ['你，李', '小李', '李老师', '李朋友'],
          right: 2,
          why: 'Surname first, then 老师: 李老师. 小李 is for someone younger than you or a junior.',
        },
      },
      {
        say: 'To ask a name politely, say 请问您贵姓？ Literally: your honored surname? The answer is 我姓王. A modest answer is 免贵姓王: no “honored” needed, I’m Wang.',
        board: {
          title: 'Asking a name politely',
          lines: [
            '请问您贵姓？ Qǐngwèn nín guìxìng?',
            '我姓王。 Wǒ xìng Wáng.',
            '免贵姓王。 Miǎn guì xìng Wáng.',
            '请问怎么称呼？ — how should I address you?',
          ],
        },
      },
      { say: 'Among friends you may be 小王 or 老王. 小 is for someone younger or junior, 老 for someone older or senior. Between friends 老 is warm, not an insult.' },
      { say: 'Now 请, qǐng, please. It opens an invitation: 请坐, please sit; 请进, please come in; 请喝茶, please have tea.' },
      { say: 'To ask a favor, add 麻烦你, máfan nǐ: sorry to trouble you. 不好意思 is a small “excuse me” or “sorry”. 对不起 is for a real apology.' },
      {
        say: 'Answers matter too. For thanks: 不客气. For a small apology: 没关系, it does not matter. 没事 is a lighter version.',
        board: {
          title: 'Asking and answering',
          lines: [
            '不好意思 — excuse me / sorry (small)',
            '对不起 — I apologize (serious)',
            '没关系 · 没事 — it’s OK',
            '不客气 — you’re welcome',
          ],
        },
      },
      {
        check: {
          ask: 'You need a stranger to take your photo. Which opening is best?',
          replies: [
            '不好意思，麻烦你帮我拍张照。',
            '你！拍照！',
            '对不起，我拍你。',
            '没关系，请拍照。',
          ],
          right: 0,
          why: '不好意思 gets attention softly, and 麻烦你 asks for a favor. 对不起 is a serious apology. 没关系 answers one.',
        },
      },
      {
        say: 'Mrs. Qiu hosts the teahouse. She is older than you, and you have just met. Greet her, ask her name and ask her for a favor. Mind what we have said.',
      },
      {
        lab: {
          title: 'Meeting the teahouse host',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu is pouring. She says: “欢迎，请坐，请喝茶。” Welcome, please sit, please have tea.',
          steps: [
            {
              do: 'Greet her',
              ask: 'Which greeting is best for an older host you have just met?',
              replies: ['喂，你是谁？', '您好，请问您贵姓？', '你好，你叫什么？'],
              right: 1,
              why: '您好 and 请问您贵姓 are polite and fit an older person. The others are blunt.',
            },
            { do: 'Listen to her answer', see: 'She smiles. “我姓邱。” Wǒ xìng Qiū. My surname is Qiu. (Several surnames sound like Qiū; hers is written 邱.) “请坐，请坐。” Please sit.' },
            {
              do: 'Choose how to address her',
              ask: 'Which address is polite and safe for her?',
              replies: ['小邱', '老邱', '邱女士'],
              right: 2,
              why: '邱女士 is formal and safe. 小邱 is for a younger person and 老邱 is for a friend. 邱阿姨 would also be warm.',
            },
            {
              do: 'Ask for more tea',
              ask: 'Which asks politely for another cup of tea?',
              replies: ['不好意思，麻烦您再倒一杯茶，谢谢。', '再给我茶！', '我要茶，快点！'],
              right: 0,
              why: '不好意思 and 麻烦您 are polite, 倒 means to pour, and 谢谢 thanks her. The other two are commands.',
            },
          ],
          record: 'Write how you would address three people in your life in Chinese: 您 or 你, and which title.',
          after: 'Address, a name, a favor, thanks. A host who hears that will pour you another cup before you finish the first.',
        },
      },
      { phrase: { text: '您好，请问您贵姓？', say: 'Nín hǎo, qǐngwèn nín guìxìng? · neen how, ching-wen neen gway-shing', means: 'Hello, may I ask your surname?' } },
      { phrase: { text: '我姓王，叫我小王就行。', say: 'Wǒ xìng Wáng, jiào wǒ Xiǎo Wáng jiù xíng. · woh shing wahng, jyow woh shyow wahng jyoh shing', means: 'My surname is Wang. Just call me Xiao Wang.' } },
      { phrase: { text: '王老师，请坐。', say: 'Wáng lǎoshī, qǐng zuò. · wahng low-shrr, ching dzwoh', means: 'Teacher Wang, please sit.' } },
      { phrase: { text: '不好意思，麻烦你帮我拍张照。', say: 'Bù hǎo yìsi, máfan nǐ bāng wǒ pāi zhāng zhào. · boo how ee-suh, mah-fahn nee bahng woh pie jahng jow', means: 'Excuse me, could you take a photo for me?' } },
      { phrase: { text: '谢谢您！不客气。', say: 'Xièxie nín! Bú kèqi. · shyeh-shyeh neen! boo kuh-chee', means: 'Thank you! You’re welcome.' } },
      { speak: { text: '您好，请问您贵姓？', say: 'Nín hǎo, qǐngwèn nín guìxìng? · neen how, ching-wen neen gway-shing', means: 'Hello, may I ask your surname?' } },
      { speak: { text: '王老师，请坐。', say: 'Wáng lǎoshī, qǐng zuò. · wahng low-shrr, ching dzwoh', means: 'Teacher Wang, please sit.' } },
      { speak: { text: '不好意思，麻烦你帮我拍张照。', say: 'Bù hǎo yìsi, máfan nǐ bāng wǒ pāi zhāng zhào. · boo how ee-suh, mah-fahn nee bahng woh pie jahng jow', means: 'Excuse me, could you take a photo for me?' } },
      { translate: { ask: 'Type in pinyin: Teacher Wang, please sit.', accept: ['wáng lǎoshī qǐng zuò', 'wáng lǎoshī, qǐng zuò', 'qǐng zuò wáng lǎoshī', '王老师请坐', '王老师，请坐', '请坐王老师'], hint: 'The surname, then the title, then “please” + “sit”' } },
      { translate: { ask: 'Type in pinyin: May I ask your surname? (very polite)', accept: ['qǐngwèn nín guìxìng', 'nín hǎo qǐngwèn nín guìxìng', 'qǐng wèn nín guì xìng', '请问您贵姓', '您好请问您贵姓'], hint: '“May I ask”, the polite “you”, then “honored surname”' } },
      { listen: { text: '不好意思，打扰一下。', ask: 'What is the speaker doing?', replies: ['Getting your attention politely', 'Saying goodbye', 'Ordering food'], right: 0, why: 'Bù hǎo yìsi, dǎrǎo yíxià. 打扰 means to disturb. This is the polite way to start when you need someone’s attention.' } },
      { listen: { text: '我姓李，您叫我小李就行。', ask: 'What does she ask you to call her?', replies: ['Little Li', 'Teacher Li', 'Old Li'], right: 0, why: 'Wǒ xìng Lǐ, nín jiào wǒ Xiǎo Lǐ jiù xíng. 小李 is friendly and informal. She invites you to drop the titles.' } },
      { note: { prompt: 'List three people you know and write, in pinyin, how you would greet each one in Chinese.', example: 'My teacher: Lǐ lǎoshī, nín hǎo. My friend: Xiǎo Wáng, nǐ hǎo.' } },
      { pause: PAUSE },
    ],
    recap: [
      '您 is the polite “you” for one person, for elders, teachers, customers. With friends use 你. For several people, 你们 or 各位.',
      'Surname first, then the title: 王老师, 李医生, 张经理. 师傅 honors a skilled worker and 阿姨 and 叔叔 are warm for older adults.',
      'Ask a name with 请问您贵姓？ and answer 我姓…, or humbly 免贵姓…. Friends may become 小王 or 老王.',
      '请 invites, 麻烦你 asks a favor, 不好意思 excuses a small thing, 对不起 apologizes, and 没关系 and 不客气 answer.',
    ],
    words: [
      { term: '您 (nín)', means: 'you (polite, one person)', say: 'neen' },
      { term: '请 (qǐng)', means: 'please (an invitation)', say: 'ching' },
      { term: '请问 (qǐngwèn)', means: 'may I ask…', say: 'ching-wen' },
      { term: '老师 (lǎoshī)', means: 'teacher, respected professional', say: 'low-shrr' },
      { term: '师傅 (shīfu)', means: 'master of a trade, driver, cook', say: 'shrr-foo' },
      { term: '阿姨 (āyí)', means: 'auntie, a woman your parents’ age', say: 'ah-ee' },
      { term: '先生 (xiānsheng)', means: 'Mr., sir', say: 'shyen-shung' },
      { term: '女士 (nǚshì)', means: 'Ms., madam', say: 'nyew-shrr' },
      { term: '贵姓 (guìxìng)', means: 'your honored surname', say: 'gway-shing' },
      { term: '麻烦 (máfan)', means: 'trouble, to trouble someone', say: 'mah-fahn' },
      { term: '不好意思 (bù hǎo yìsi)', means: 'excuse me, sorry, embarrassed', say: 'boo how ee-suh' },
      { term: '对不起 (duìbuqǐ)', means: 'I’m sorry (a real apology)', say: 'dway-boo-chee' },
      { term: '没关系 (méi guānxi)', means: 'it doesn’t matter', say: 'may gwahn-shee' },
    ],
    homework: {
      deed: 'Write five polite requests in Chinese',
      how: 'Think of five real favors you might ask: a photo, a seat, a repeat, a bit of help, a refill. Write each in pinyin with 不好意思 or 麻烦你, and the right 您 or 你. Then say them aloud, and if you can, text one to a Chinese-speaking friend or tutor.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin302-2',
    title: 'Softening what you say: 吧, 呢, 啊 and a kind “no”',
    minutes: 14,
    goals: [
      'Soften suggestions and guesses with 吧',
      'Ask a follow-up question with 呢 and warm a reply with 啊',
      'Decline an invitation kindly without a bare “no”',
    ],
    steps: [
      {
        say: 'In Chinese a bare order or a bare “no” can feel hard. Small words at the end of a sentence soften it. Today you learn three, and a kind way to refuse.',
        board: {
          title: 'Softening',
          lines: [
            '吧 ba — a suggestion, a guess',
            '呢 ne — “and you?”, “where is…?”',
            '啊 a — warmth',
            'a kind “no”',
          ],
        },
      },
      {
        say: 'First, 吧, ba. It turns a flat sentence into a suggestion. 我们走吧: let’s go. 你坐吧: go ahead, sit. 吃吧: go on, eat.',
        board: {
          title: '吧 : suggestion',
          lines: [
            '我们走吧。 Wǒmen zǒu ba. — Let’s go.',
            '你坐吧。 Nǐ zuò ba. — Go ahead, sit.',
            '吃吧！ Chī ba! — Go on, eat!',
          ],
        },
      },
      {
        say: '吧 also softens a guess. 他是老师吧？ means: he is a teacher, I take it? You are checking, not claiming. 今天很冷吧？ It’s cold today, isn’t it?',
      },
      { say: 'Watch 好吧, hǎo ba. It means “OK, fine,” but it can sound like giving in. 好啊, hǎo a, sounds glad. One small particle makes the difference.' },
      {
        say: 'Now 呢, ne. It carries a question forward without repeating it. 我很好，你呢？ I am fine, and you? 我的手机呢？ Where is my phone?',
        board: {
          title: '呢 : and you? where is…?',
          lines: [
            '我很好，你呢？ Wǒ hěn hǎo, nǐ ne?',
            '   I’m fine, and you?',
            '我的手机呢？ Wǒ de shǒujī ne?',
            '   Where is my phone?',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend asks 你吃了吗？ and you say you ate. How do you ask the same of her?',
          replies: ['你吧？', '你吗？', '你呢？', '你啊吗？'],
          right: 2,
          why: '你呢？ repeats the question by pointing at her: and you? 吧 and 吗 do not do this job.',
        },
      },
      {
        say: 'And 啊, a. It warms a sentence. 好啊！ Sure! 是啊。 Yes, that’s so. 快来啊！ Come on over! After some sounds it is written 呀, but 啊 is always fine.',
        board: {
          title: '啊 : warmth',
          lines: [
            '好啊！ Hǎo a! — Sure!',
            '是啊。 Shì a. — Yes, that’s so.',
            '快来啊！ Kuài lái a! — Come on over!',
          ],
        },
      },
      {
        say: 'Now the kind “no”. Chinese speakers rarely say a bare 不. They thank, soften, give a small reason and offer another time. Here is the recipe.',
        board: {
          title: 'A kind “no” in four moves',
          lines: [
            '1  thank:  谢谢你，不过…',
            '2  soften: 恐怕不太方便',
            '3  a small reason: 我那天有点儿事',
            '4  another time: 下次吧 · 改天吧',
          ],
        },
      },
      { say: '恐怕, kǒngpà, is “I’m afraid”. 不太方便 is “not very convenient”. 有点儿事 is “a bit of business”: a reason with no detail. Polite people won’t ask for more.' },
      { say: 'A warning. “I’ll think about it,” 我考虑一下, is often a polite no. But not always. Look at the tone, and whether they offer another time.' },
      {
        check: {
          ask: 'A colleague invites you to dinner, and you cannot go. Which reply is kindest?',
          replies: [
            '不去。',
            '谢谢你，不过那天我有点儿事，下次吧。',
            '我不想去，没意思。',
            '你吃吧，我不吃。',
          ],
          right: 1,
          why: 'It thanks, softens (不过), gives a vague reason and offers another time. The others are bare, blunt, or mean something different.',
        },
      },
      {
        say: 'Declining food works the same way. Offers come twice or three times. Say 不用了，谢谢 or 我吃饱了, I am full, and 够了 for enough. Say it with a smile.',
        board: {
          title: 'Declining food and favors',
          lines: [
            '不用了，谢谢。 — No need, thank you.',
            '我吃饱了。 — I’m full.',
            '够了，够了。 — That’s enough.',
          ],
        },
      },
      { say: 'Requests soften too. Put 一下, yíxià, after a verb to make it light. 请等一下: wait just a moment. 问一下: let me ask a little question.' },
      { say: 'Mrs. Qiu has an idea for the weekend. She wants a yes. You have plans. Use what you learned.' },
      {
        lab: {
          title: 'An invitation you must refuse',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu leans toward you and her eyes are bright. She has a plan.',
          steps: [
            { do: 'Listen to the invitation', see: '“这个周末天气很好，我们去爬山吧？” Zhège zhōumò tiānqì hěn hǎo, wǒmen qù páshān ba? The weather is lovely this weekend. Shall we go hiking?' },
            {
              do: 'First, say you would like to',
              ask: 'Which reply sounds warm and interested?',
              replies: ['好啊！什么时候？', '好吧……', '不去。'],
              right: 0,
              why: '好啊 is glad, and 什么时候 asks when. 好吧 sounds like giving in, and 不去 is a bare no.',
            },
            { do: 'Hear the problem', see: 'She says: “星期六怎么样？” Xīngqīliù zěnmeyàng? How about Saturday? You are busy that day. Her smile does not change.' },
            {
              do: 'Decline kindly',
              ask: 'Which refusal is kindest?',
              replies: ['不行。', '我不想去。', '谢谢你，不过那天我有点儿事，下次吧。'],
              right: 2,
              why: 'Thanks, 不过, a small reason, and 下次吧. The first two are bare no replies.',
            },
            { do: 'Hear her answer', see: 'She nods: “没关系，下次吧！” Méi guānxi, xià cì ba! It’s fine, next time! She pours you more tea. A kind no keeps the friendship warm.' },
          ],
          record: 'Write a kind refusal in Chinese for an invitation you really would turn down.',
          after: 'Warm first, thanks, a small reason, another time. That is a kind no in any language.',
        },
      },
      { phrase: { text: '我们走吧。', say: 'Wǒmen zǒu ba. · woh-men dzoh bah', means: 'Let’s go.' } },
      { phrase: { text: '我很好，你呢？', say: 'Wǒ hěn hǎo, nǐ ne? · woh hun how, nee nuh', means: 'I’m fine, and you?' } },
      { phrase: { text: '好啊，什么时候？', say: 'Hǎo a, shénme shíhou? · how ah, shun-muh shrr-hoh', means: 'Sure, when?' } },
      { phrase: { text: '谢谢，不过那天有事，下次吧。', say: 'Xièxie, búguò nà tiān yǒu shì, xià cì ba. · shyeh-shyeh, boo-gwoh nah tyen yoh shrr, shyah tsuh bah', means: 'Thanks, but I have something that day. Next time.' } },
      { phrase: { text: '不好意思，恐怕不太方便。', say: 'Bù hǎo yìsi, kǒngpà bú tài fāngbiàn. · boo how ee-suh, kohng-pah boo tigh fahng-byen', means: 'Sorry, I’m afraid it’s not very convenient.' } },
      { speak: { text: '我很好，你呢？', say: 'Wǒ hěn hǎo, nǐ ne? · woh hun how, nee nuh', means: 'I’m fine, and you?' } },
      { speak: { text: '好啊，什么时候？', say: 'Hǎo a, shénme shíhou? · how ah, shun-muh shrr-hoh', means: 'Sure, when?' } },
      { speak: { text: '谢谢，不过那天有事，下次吧。', say: 'Xièxie, búguò nà tiān yǒu shì, xià cì ba. · shyeh-shyeh, boo-gwoh nah tyen yoh shrr, shyah tsuh bah', means: 'Thanks, but I have something that day. Next time.' } },
      { translate: { ask: 'Type in pinyin: Let’s go.', accept: ['wǒmen zǒu ba', 'zánmen zǒu ba', 'zǒu ba', '我们走吧', '咱们走吧', '走吧'], hint: '“We” + “go”, then the particle for a suggestion' } },
      { translate: { ask: 'Type in pinyin: I’m fine, and you?', accept: ['wǒ hěn hǎo nǐ ne', 'wǒ hǎo nǐ ne', '我很好你呢', '我很好，你呢'], hint: '“I am (very) well”, then “you” + the follow-up particle' } },
      { listen: { text: '好啊，我们什么时候去？', ask: 'What does she think of the plan?', replies: ['She likes it and asks when', 'She refuses it', 'She asks where it is'], right: 0, why: 'Hǎo a, wǒmen shénme shíhou qù? 好啊 is glad, and 什么时候 asks when.' } },
      { listen: { text: '恐怕不太方便，下次吧。', ask: 'What is she doing?', replies: ['Accepting happily', 'Politely declining', 'Asking the price'], right: 1, why: 'Kǒngpà bú tài fāngbiàn, xià cì ba. 恐怕 and 不太方便 soften a refusal, and 下次吧 offers another time.' } },
      { explain: { ask: 'Explain how to say no kindly in Chinese, in your own words.', look: ['thank', 'soften', 'reason', 'next time'], model: 'Thank them, soften with 不过 or 恐怕, give a small reason without detail, and offer another time with 下次吧.' } },
      { pause: PAUSE },
    ],
    recap: [
      '吧 makes a suggestion (我们走吧) or a soft guess (他是老师吧？). 好吧 can sound like giving in; 好啊 sounds glad.',
      '呢 carries a question forward: 我很好，你呢？ 我的手机呢？ 啊 warms a reply: 好啊！ 是啊。',
      'A kind no has four moves: thank (谢谢你，不过…), soften (恐怕不太方便), a small reason (有点儿事), another time (下次吧).',
      'Decline food with 不用了，谢谢 or 我吃饱了. A verb plus 一下 lightens a request: 请等一下.',
    ],
    words: [
      { term: '吧 (ba)', means: 'softening particle: let’s, I suppose', say: 'bah' },
      { term: '呢 (ne)', means: 'follow-up particle: and…?, where is…?', say: 'nuh' },
      { term: '啊 (a)', means: 'warm, friendly sentence particle', say: 'ah' },
      { term: '好吧 (hǎo ba)', means: 'OK, fine (a little reluctant)', say: 'how bah' },
      { term: '恐怕 (kǒngpà)', means: 'I’m afraid that…', say: 'kohng-pah' },
      { term: '不过 (búguò)', means: 'however, but', say: 'boo-gwoh' },
      { term: '方便 (fāngbiàn)', means: 'convenient', say: 'fahng-byen' },
      { term: '下次 (xià cì)', means: 'next time', say: 'shyah tsuh' },
      { term: '改天 (gǎitiān)', means: 'another day', say: 'guy-tyen' },
      { term: '一下 (yíxià)', means: 'a little, for a moment', say: 'ee-shyah' },
      { term: '考虑 (kǎolǜ)', means: 'to consider', say: 'kow-lyew' },
      { term: '不用了 (búyòng le)', means: 'no need, thanks', say: 'boo-yohng luh' },
      { term: '爬山 (páshān)', means: 'to hike, to climb a mountain', say: 'pah-shahn' },
    ],
    homework: {
      deed: 'Write three invitations and three kind refusals',
      how: 'Imagine three invitations from a friend: a meal, a hike, a movie. Write each in Chinese with 吧. Then write a kind refusal for each using the four moves: thank, soften, a small reason, another time. Say them aloud. If you have a language partner, try one of them for real.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin302-3',
    title: 'At the table: hosting, toasting and 我请客 (my treat)',
    minutes: 14,
    goals: [
      'Know how a shared Chinese meal works and what a guest does',
      'Toast and decline a drink politely',
      'Offer to host or to pay with 我请客 and 买单',
    ],
    steps: [
      {
        say: 'Friendships and business are built at meals in China. A few phrases and habits decide whether you look careless or kind. Let us take a seat.',
        board: {
          title: 'At the table',
          lines: [
            'how a meal works',
            'seating · serving · chopsticks',
            'toasts · saying no to a drink',
            'who pays: 我请客',
          ],
        },
      },
      {
        say: 'Meals are shared. The dishes go in the middle, and each person has a bowl. On a round table a turning tray, a 转盘, carries dishes. Elders begin first.',
        board: {
          title: 'How a meal works',
          lines: [
            '菜放中间 — dishes in the middle',
            '转盘 zhuànpán — the turning tray',
            '公筷 gōngkuài — serving chopsticks',
            'Wait for the host or elders to begin.',
          ],
        },
      },
      { say: 'Seating has a pattern, and it varies by region. The seat of honor is often the one facing the door. Let the host show you where to sit.' },
      { say: 'You may hear 请上座, qǐng shàngzuò: please take the seat of honor. A polite guest declines once. The host insists, the guest sits, and everyone is happy.' },
      {
        say: 'Chopsticks have rules. Never stand them upright in rice: it looks like incense for the dead. Do not tap the bowl or point. Use serving chopsticks.',
        board: {
          title: 'Chopstick manners',
          lines: [
            'Never stick them upright in rice',
            'Do not point or tap the bowl',
            'Use 公筷 to take from shared dishes',
            'Resting: flat on the rest or beside the bowl',
          ],
        },
      },
      {
        check: {
          ask: 'Your host pours tea for you. What is a graceful way to say thanks?',
          replies: ['Tap two bent fingers on the table', 'Turn the cup upside down', 'Look away', 'Pour your own at once'],
          right: 0,
          why: 'Two bent fingers tapped on the table say thank you without stopping the talk. It is a custom in many places, strongest in the south.',
        },
      },
      {
        say: 'Hosts look after guests, 招待, zhāodài. 来，多吃点儿 means come on, eat more. 尝尝这个 means try this. A host may put food in your bowl. Say 谢谢 and accept.',
        board: {
          title: 'Hosting phrases',
          lines: [
            '来，多吃点儿！ — Come on, eat more!',
            '尝尝这个。 — Try this one.',
            '别客气。 — Don’t stand on ceremony.',
            '吃好了吗？ — Have you eaten well?',
          ],
        },
      },
      {
        say: 'Toasts come with phrases. 干杯, gānbēi, is bottoms up, literally dry cup. 随意, suíyì, means drink as you like. 我敬您一杯: I raise a cup to you.',
        board: {
          title: 'Toasts',
          lines: [
            '干杯 gānbēi — bottoms up',
            '随意 suíyì — as you like',
            '我敬您一杯。 — I toast you (respectfully).',
            '祝您身体健康。 — To your health.',
          ],
        },
      },
      { say: 'When you clink, hold your glass a little lower than an elder’s or a superior’s. It is a quiet sign of respect, and most people notice.' },
      {
        say: 'You do not have to drink alcohol. Say 我不会喝酒, I do not drink. Or 我开车，以茶代酒: I am driving, so tea in place of wine. People usually respect it.',
      },
      {
        check: {
          ask: 'You are driving. A host offers you a toast with wine. What do you say?',
          replies: [
            '我开车，以茶代酒，谢谢您。',
            '干杯！快喝！',
            '我不要，你喝吧。',
            '随意，随意，我先走了。',
          ],
          right: 0,
          why: '以茶代酒 is tea in place of wine, with a reason (I am driving) and thanks. You still join the toast, and you stay safe to drive.',
        },
      },
      {
        say: 'Now the bill. 买单, mǎidān, is to pay the check. Calling the waiter is 服务员. People often compete to pay. Offer once or twice and see.',
        board: {
          title: 'Paying',
          lines: [
            '服务员，买单！ — Waiter, the check!',
            '我请客。 / 这顿我来。 — My treat.',
            'AA制 — splitting the bill',
            '下次我请。 — Next time is on me.',
          ],
        },
      },
      { say: 'The person who invited usually pays, and the guest invites next time. It is a cycle, not a debt. Tipping is not customary in mainland restaurants.' },
      {
        check: {
          ask: 'A friend says 这顿我来！ and reaches for the bill. What does she mean?',
          replies: ['Let’s split it', 'This meal is on me', 'I am leaving now', 'You pay next time'],
          right: 1,
          why: '这顿我来 means I’ll take care of this meal: it is a treat. 我请客 says the same thing. AA制 is the one for splitting.',
        },
      },
      { say: 'Mrs. Qiu has laid out tea and a plate of dumplings. She wants to see you host and be a guest in the same meal. No pressure.' },
      {
        lab: {
          title: 'A small meal with Mrs. Qiu',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu has set out tea and a plate of dumplings. She says “请坐，请喝茶。”',
          steps: [
            { do: 'Sit and take your tea', see: 'She fills your cup. You tap two bent fingers on the table. She smiles: “您懂得真多。” Nín dǒngde zhēn duō. You know so much.' },
            {
              do: 'Accept a dumpling',
              ask: 'She puts a dumpling in your bowl and says 多吃点儿！ What is best?',
              replies: ['谢谢，很好吃！', '不要！', '你为什么放我碗里？'],
              right: 0,
              why: 'Thank her and compliment the food. 很好吃 means very tasty.',
            },
            {
              do: 'Raise your cup to her',
              ask: 'Which toast suits an older host?',
              replies: ['干杯！快喝！', '你喝，我不喝。', '我敬您一杯，祝您身体健康。'],
              right: 2,
              why: '我敬您一杯 is a respectful toast and 祝您身体健康 is a wish for her health. Hold your cup a little lower than hers.',
            },
            {
              do: 'Settle the bill',
              ask: 'She says 这顿我请客. Which reply thanks her and promises next time?',
              replies: ['好，那你付吧。', '谢谢您！下次我请您。', '不行，我付，你别说了。'],
              right: 1,
              why: '谢谢您 thanks her, and 下次我请您 keeps the cycle going. Insisting hard can be rude if she has set her mind.',
            },
          ],
          record: 'Write down three phrases you would use if you were hosting a Chinese guest for dinner.',
          after: 'You were a guest, a toaster and a thanker. Now you can sit at a Chinese table without worry.',
        },
      },
      { phrase: { text: '请上座，请喝茶。', say: 'Qǐng shàngzuò, qǐng hē chá. · ching shahng-dzwoh, ching huh chah', means: 'Please take the seat of honor, please have tea.' } },
      { phrase: { text: '来，多吃点儿，别客气。', say: 'Lái, duō chī diǎnr, bié kèqi. · lye, dwoh chrr dyar, byeh kuh-chee', means: 'Come on, eat more, don’t stand on ceremony.' } },
      { phrase: { text: '我敬您一杯，祝您身体健康。', say: 'Wǒ jìng nín yì bēi, zhù nín shēntǐ jiànkāng. · woh jing neen ee bay, joo neen shun-tee jyen-kahng', means: 'I toast you, and wish you good health.' } },
      { phrase: { text: '服务员，买单！', say: 'Fúwùyuán, mǎidān! · foo-woo-ywen, my-dahn', means: 'Waiter, the check, please!' } },
      { phrase: { text: '这顿我请客，下次你请。', say: 'Zhè dùn wǒ qǐngkè, xià cì nǐ qǐng. · juh dwun woh ching-kuh, shyah tsuh nee ching', means: 'This meal is my treat. You pay next time.' } },
      { speak: { text: '来，多吃点儿，别客气。', say: 'Lái, duō chī diǎnr, bié kèqi. · lye, dwoh chrr dyar, byeh kuh-chee', means: 'Come on, eat more, don’t stand on ceremony.' } },
      { speak: { text: '我敬您一杯，祝您身体健康。', say: 'Wǒ jìng nín yì bēi, zhù nín shēntǐ jiànkāng. · woh jing neen ee bay, joo neen shun-tee jyen-kahng', means: 'I toast you, and wish you good health.' } },
      { speak: { text: '这顿我请客，下次你请。', say: 'Zhè dùn wǒ qǐngkè, xià cì nǐ qǐng. · juh dwun woh ching-kuh, shyah tsuh nee ching', means: 'This meal is my treat. You pay next time.' } },
      { translate: { ask: 'Type in pinyin: Please have some tea.', accept: ['qǐng hē chá', '请喝茶'], hint: '“Please”, then “drink”, then “tea”' } },
      { translate: { ask: 'Type in pinyin: This meal is my treat.', accept: ['zhè dùn wǒ qǐngkè', 'zhè dùn fàn wǒ qǐngkè', 'wǒ qǐngkè', 'zhè dùn wǒ lái', 'zhè dùn fàn wǒ qǐng', '这顿我请客', '这顿饭我请客', '我请客', '这顿我来', '这顿饭我请'], hint: '“This meal” (with the measure word 顿), then “I”, then “treat”' } },
      { listen: { text: '这顿我来，你别客气。', ask: 'Who will pay?', replies: ['The speaker', 'The listener', 'They will split it'], right: 0, why: 'Zhè dùn wǒ lái, nǐ bié kèqi. 这顿我来 is it’s on me, and 别客气 is don’t stand on ceremony.' } },
      { listen: { text: '我开车，以茶代酒。', ask: 'Why is she drinking tea?', replies: ['She does not like wine', 'She is driving', 'The wine is gone'], right: 1, why: 'Wǒ kāichē, yǐ chá dài jiǔ. 开车 is to drive, and 以茶代酒 is tea in place of wine.' } },
      { note: { prompt: 'Write the four habits of a good guest at a Chinese table that you will remember.', example: 'wait for elders, never stand chopsticks in rice, toast with 敬, thank the host' } },
      { pause: PAUSE },
    ],
    recap: [
      'Meals are shared, dishes in the middle, elders first. Take food with serving chopsticks (公筷) and never stand chopsticks upright in rice.',
      'A host says 多吃点儿 and 别客气. A guest thanks and accepts. Tap two fingers on the table to thank a pourer of tea.',
      'Toast with 干杯 (bottoms up) or 随意 (as you like) and 我敬您一杯. You may decline alcohol: 我开车，以茶代酒.',
      'To pay: 服务员，买单. 我请客 or 这顿我来 is my treat; 下次我请 keeps the cycle. Mainland restaurants do not expect tips.',
    ],
    words: [
      { term: '干杯 (gānbēi)', means: 'bottoms up, cheers', say: 'gahn-bay' },
      { term: '随意 (suíyì)', means: 'as you like', say: 'sway-ee' },
      { term: '敬 (jìng)', means: 'to offer respectfully, to toast', say: 'jing' },
      { term: '请客 (qǐngkè)', means: 'to treat, to host a meal', say: 'ching-kuh' },
      { term: '买单 (mǎidān)', means: 'to pay the check', say: 'my-dahn' },
      { term: '服务员 (fúwùyuán)', means: 'waiter, attendant', say: 'foo-woo-ywen' },
      { term: '公筷 (gōngkuài)', means: 'serving chopsticks', say: 'gohng-kwigh' },
      { term: '转盘 (zhuànpán)', means: 'turning tray, lazy Susan', say: 'jwahn-pahn' },
      { term: '上座 (shàngzuò)', means: 'seat of honor', say: 'shahng-dzwoh' },
      { term: '客气 (kèqi)', means: 'polite, standing on ceremony', say: 'kuh-chee' },
      { term: '身体健康 (shēntǐ jiànkāng)', means: 'good health', say: 'shun-tee jyen-kahng' },
      { term: '以茶代酒 (yǐ chá dài jiǔ)', means: 'tea in place of wine', say: 'ee chah dye jyoh' },
      { term: '招待 (zhāodài)', means: 'hospitality, to entertain a guest', say: 'jow-dye' },
    ],
    homework: {
      deed: 'Practice a Chinese-style meal with three phrases',
      how: 'Order or cook Chinese food with friends or family and share the dishes in the middle. Use serving utensils, say 多吃点儿 or 谢谢 at least three times in Chinese, and offer a toast with 我敬你一杯. Afterward, write which custom felt natural and which felt awkward.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin302-4',
    title: 'Face, gifts and lucky numbers: what goes unsaid',
    minutes: 14,
    goals: [
      'Explain 面子 (face) and answer a compliment modestly',
      'Choose and give a gift well, and know what to avoid',
      'Recognize lucky and unlucky numbers and their word-play',
    ],
    steps: [
      {
        say: 'The last lesson is about what people do not say. Nobody expects a foreigner to know all of it. Trying shows respect, and people notice.',
        board: {
          title: 'What goes unsaid',
          lines: [
            '面子 — face',
            'compliments · modesty',
            'gifts · red envelopes',
            'lucky and unlucky numbers',
          ],
        },
      },
      {
        say: 'Start with 面子, miànzi, face. It is a person’s dignity and standing in other people’s eyes. You can give face, 给面子, or lose it, 丢脸.',
        board: {
          title: '面子 : face',
          lines: [
            '面子 miànzi — face, standing in others’ eyes',
            '给面子 gěi miànzi — to honor someone',
            '丢脸 diūliǎn — to lose face, be embarrassed',
          ],
        },
      },
      { say: 'The rule: do not embarrass anyone in front of others. Praise in public. Correct in private. Show respect for age and position.' },
      { say: 'So disagreement is gentle. Instead of 你错了, you are wrong, say 我的想法有点儿不一样: my thinking is a little different. Or 可能我没说清楚: maybe I was not clear.' },
      {
        say: 'Compliments. Mrs. Qiu said 您的中文说得真好！ Traditionally you answer modestly: 哪里哪里, oh, not at all. Or 过奖了, you flatter me.',
        board: {
          title: 'Answering a compliment',
          lines: [
            '哪里哪里。 Nǎli nǎli. — Oh, not at all.',
            '过奖了。 Guòjiǎng le. — You flatter me.',
            '还差得远呢。 — I have a long way to go.',
            '谢谢！ — also fine today',
          ],
        },
      },
      { say: 'Today many younger and city people simply say 谢谢 and that is fine. A modest reply plus thanks is a safe choice anywhere.' },
      {
        check: {
          ask: 'A colleague says 你的中文真好！ Which reply is the best fit?',
          replies: [
            '对，我是最好的。',
            '哪里哪里，我还差得远呢，谢谢！',
            '不，我说得很差，你错了。',
            '没关系。',
          ],
          right: 1,
          why: 'It is modest, warm and thanks them. The first is boastful, the third contradicts them flatly, and 没关系 answers an apology.',
        },
      },
      {
        say: 'Gifts. Give and receive with two hands, 双手. The receiver may refuse once or twice, 推辞, first. Traditionally a gift is not opened at once.',
        board: {
          title: 'Giving a gift',
          lines: [
            '双手 shuāngshǒu — both hands',
            '推辞 tuīcí — decline politely first',
            'Good: fruit, tea, sweets, a gift from home',
            'Red or gold wrap is festive',
          ],
        },
      },
      {
        say: 'Some gifts are unlucky because of how they sound. To give a clock, 送钟, sounds like 送终, tending someone as they die. A pear, 梨, sounds like 离, to part.',
        board: {
          title: 'Gifts to avoid',
          lines: [
            '送钟 give a clock ≈ 送终 (tend the dying)',
            '梨 pear → 离 lí (to part)',
            '伞 umbrella → 散 sàn (to scatter)',
            '白 white wrapping, white flowers → funerals',
            '绿帽子 green hat → a man whose wife cheats',
          ],
        },
      },
      { say: 'These are customs, not laws. Many people laugh them off, especially the young. But a taboo is called 忌讳, jìhuì, and it costs nothing to avoid one.' },
      { say: 'Money gifts go in a red envelope, 红包, hóngbāo, at weddings and New Year. Even amounts are favored, and 4 is avoided. Funerals use a white envelope.' },
      {
        say: 'Now numbers. 8, bā, sounds like 发, fā, get rich. 6, liù, suggests smooth. 9, jiǔ, sounds like 久, lasting. 4, sì, sounds like 死, death.',
        board: {
          title: 'Lucky and unlucky numbers',
          lines: [
            '8 八 ≈ 发 fā (get rich) — lucky',
            '6 六 — smooth, easy',
            '9 九 ≈ 久 jiǔ (lasting) — lucky',
            '4 四 ≈ 死 sǐ (death) — avoided',
            '520 ≈ 我爱你 wǒ ài nǐ',
          ],
        },
      },
      { say: 'A lucky (吉利, jílì) number can cost money: plates and phone numbers full of 8s sell for more. The 2008 Beijing Olympics opened at 8 p.m. on 8/8/08.' },
      {
        check: {
          ask: 'You choose a gift for a wedding. Which is the safest, luckiest choice?',
          replies: ['A wall clock', 'A set of pears', 'A red envelope with an even amount', 'An umbrella'],
          right: 2,
          why: 'A red envelope with an even amount is a traditional wedding gift. A clock, pears and an umbrella all have unlucky sound-alikes.',
        },
      },
      { say: 'Last, personal questions. People may ask your age, pay or marriage. It is usually care, not prying. Smile, answer lightly, or say 保密, it’s a secret.' },
      { say: 'At the demonstration table are the things we have talked about: a clock, a pear, an umbrella, a box of tea and a red envelope. Let us choose well.' },
      {
        lab: {
          title: 'Choosing and giving a gift',
          at: 0,
          intro: 'Come to the demonstration table. A clock, a pear, an umbrella, a box of tea and a red envelope lie there. “请选一件礼物。” Please choose a gift.',
          steps: [
            {
              do: 'Pick a wedding gift',
              ask: 'Which is the best gift for a couple’s wedding?',
              replies: ['The clock', 'A red envelope with an even amount', 'The pear', 'The umbrella'],
              right: 1,
              why: 'A red envelope is traditional, and an even amount is favored. The clock, pear and umbrella have bad sound-alikes.',
            },
            {
              do: 'Hand over the gift',
              ask: 'How do you hand over a gift?',
              replies: ['With both hands, with a smile', 'Tossed lightly', 'With one hand, looking at a phone'],
              right: 0,
              why: 'Two hands show respect. It applies to giving and receiving gifts, business cards and cups of tea.',
            },
            {
              do: 'Fill the envelope',
              ask: 'Which amount would many people avoid for a wedding envelope?',
              replies: ['¥600', '¥800', '¥400', '¥1000'],
              right: 2,
              why: '4 sounds like 死, death, so amounts with a 4 are avoided at a wedding. 6 and 8 are lucky, and 1000 is a fine round sum.',
            },
            { do: 'Receive a gift', see: 'The professor holds out a small book: “一点儿小意思，请收下。” Yìdiǎnr xiǎo yìsi, qǐng shōuxià. A small token, please accept it.' },
            {
              do: 'Respond politely',
              ask: 'What do you do first?',
              replies: ['Say “不用不用，您太客气了”, then accept with both hands', 'Grab it right away', 'Say you do not want it and walk away'],
              right: 0,
              why: 'A polite first refusal, 推辞, then acceptance with both hands is the traditional pattern. Do not snatch the gift.',
            },
          ],
          record: 'Write a thank-you gift you would give a Chinese host and say what you would avoid and why.',
          after: 'Gift, hands, envelope, number. Now you know more than most visitors do.',
        },
      },
      { phrase: { text: '哪里哪里，我还差得远呢。', say: 'Nǎli nǎli, wǒ hái chà de yuǎn ne. · nah-lee nah-lee, woh high chah duh ywen nuh', means: 'Oh, not at all, I have a long way to go.' } },
      { phrase: { text: '一点儿小意思，请收下。', say: 'Yìdiǎnr xiǎo yìsi, qǐng shōuxià. · ee-dyar shyow ee-suh, ching show-shyah', means: 'A small token, please accept it.' } },
      { phrase: { text: '不用不用，您太客气了。', say: 'Búyòng búyòng, nín tài kèqi le. · boo-yohng boo-yohng, neen tigh kuh-chee luh', means: 'No, no, you are too kind.' } },
      { phrase: { text: '我的想法有点儿不一样。', say: 'Wǒ de xiǎngfǎ yǒudiǎnr bù yíyàng. · woh duh shyahng-fah yoh-dyar boo ee-yahng', means: 'My thinking is a little different.' } },
      { phrase: { text: '祝您新年快乐，万事如意。', say: 'Zhù nín xīnnián kuàilè, wànshì rúyì. · joo neen sheen-nyen kwigh-luh, wahn-shrr roo-ee', means: 'Happy New Year, may all go as you wish.' } },
      { speak: { text: '哪里哪里，我还差得远呢。', say: 'Nǎli nǎli, wǒ hái chà de yuǎn ne. · nah-lee nah-lee, woh high chah duh ywen nuh', means: 'Oh, not at all, I have a long way to go.' } },
      { speak: { text: '不用不用，您太客气了。', say: 'Búyòng búyòng, nín tài kèqi le. · boo-yohng boo-yohng, neen tigh kuh-chee luh', means: 'No, no, you are too kind.' } },
      { speak: { text: '祝您新年快乐，万事如意。', say: 'Zhù nín xīnnián kuàilè, wànshì rúyì. · joo neen sheen-nyen kwigh-luh, wahn-shrr roo-ee', means: 'Happy New Year, may all go as you wish.' } },
      { translate: { ask: 'Type in pinyin: You flatter me.', accept: ['guòjiǎng le', 'guòjiǎng', 'nín guòjiǎng le', 'nǐ guòjiǎng le', '过奖了', '过奖', '您过奖了', '你过奖了'], hint: '“Too much” + “praise”, then le' } },
      { translate: { ask: 'Type in pinyin: A small token, please accept it.', accept: ['yìdiǎnr xiǎo yìsi qǐng shōuxià', 'yìdiǎn xiǎo yìsi qǐng shōuxià', 'yīdiǎnr xiǎo yìsi qǐng shōuxià', 'yīdiǎn xiǎo yìsi qǐng shōuxià', 'xiǎo yìsi qǐng shōuxià', '一点儿小意思请收下', '一点小意思请收下', '小意思请收下'], hint: 'a small token (xiǎo yìsi) + please receive' } },
      { listen: { text: '您的中文说得真好！', ask: 'What did he do?', replies: ['Complimented your Chinese', 'Asked the price', 'Said goodbye'], right: 0, why: 'Nín de Zhōngwén shuō de zhēn hǎo! 说得真好 means speak really well. The modest reply is 哪里哪里.' } },
      { listen: { text: '四不是好数字，因为它听起来像死。', ask: 'Why is four not a good number?', replies: ['It sounds like “death”', 'It is too large', 'It sounds like “money”'], right: 0, why: 'Sì bú shì hǎo shùzì, yīnwèi tā tīng qǐlái xiàng sǐ. 四 sì sounds like 死 sǐ, death.' } },
      { note: { prompt: 'Write one gift and one number you would choose for a Chinese friend’s celebration and one you would avoid.', example: 'Gift: tea. Avoid: a clock. Number: 888. Avoid: 4.' } },
      { pause: PAUSE },
    ],
    recap: [
      '面子 is face: dignity in others’ eyes. Do not embarrass anyone publicly. Disagree gently: 我的想法有点儿不一样.',
      'Answer a compliment modestly: 哪里哪里, 过奖了, 还差得远呢. A modest answer plus 谢谢 is safe anywhere.',
      'Give and receive with two hands. The receiver may decline once or twice (推辞). Avoid a clock, pears, an umbrella, white wrapping and a green hat.',
      'Lucky: 8 (发), 6, 9 (久). Unlucky: 4 (死). A 红包 is for celebrations, with an even amount and no 4. 520 sounds like 我爱你.',
    ],
    words: [
      { term: '面子 (miànzi)', means: 'face, dignity', say: 'myen-dzuh' },
      { term: '丢脸 (diūliǎn)', means: 'to lose face', say: 'dyoh-lyen' },
      { term: '给面子 (gěi miànzi)', means: 'to honor someone, give face', say: 'gay myen-dzuh' },
      { term: '过奖 (guòjiǎng)', means: 'you flatter me', say: 'gwoh-jyahng' },
      { term: '哪里哪里 (nǎli nǎli)', means: 'oh, not at all', say: 'nah-lee nah-lee' },
      { term: '礼物 (lǐwù)', means: 'gift', say: 'lee-woo' },
      { term: '红包 (hóngbāo)', means: 'red envelope', say: 'hohng-bow' },
      { term: '双手 (shuāngshǒu)', means: 'both hands', say: 'shwahng-show' },
      { term: '推辞 (tuīcí)', means: 'to decline politely', say: 'tway-tsuh' },
      { term: '吉利 (jílì)', means: 'lucky, auspicious', say: 'jee-lee' },
      { term: '忌讳 (jìhuì)', means: 'taboo', say: 'jee-hway' },
      { term: '万事如意 (wànshì rúyì)', means: 'may all go as you wish', say: 'wahn-shrr roo-ee' },
    ],
    homework: {
      deed: 'Plan a thank-you gift for a host, with the customs in mind',
      how: 'Imagine you are invited to a Chinese friend’s home for New Year. Write what you would bring, why it is a good choice, what you would avoid and why, and the three phrases you would say when handing it over and when answering a compliment on it. Check one custom against a source or a Chinese-speaking friend.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are introduced to an elderly woman who owns a shop, and you want to greet her. Which “you” is best?',
    replies: ['你', '他', '您', '你们'],
    right: 2,
    why: '您 is the polite “you” for one person: an elder, a teacher, a customer. 你们 is for several people.',
  },
  {
    ask: 'Your professor is named Li. How do you address her?',
    replies: ['李老师', '小李', '老李朋友', '李你'],
    right: 0,
    why: 'Surname first, then the title: 李老师. 小李 is for someone younger or junior, and 老李 for a friend.',
  },
  {
    ask: 'Which sentence is a suggestion, “Let’s go”?',
    replies: ['我们走吗？', '我们走呢？', '我们走了吗？', '我们走吧。'],
    right: 3,
    why: '吧 turns a flat sentence into a suggestion. 吗 asks a yes-or-no question, and 呢 follows a question up.',
  },
  {
    ask: 'You say 我很好 and want to ask the other person the same. Which is natural?',
    replies: ['你吧？', '你呢？', '你吗？', '你的？'],
    right: 1,
    why: '你呢？ carries the question forward: and you? 吧 and 吗 do not do this job.',
  },
  {
    ask: 'A friend invites you to a movie, but you are busy. Which reply is the kindest?',
    replies: [
      '不看。',
      '我不喜欢电影。',
      '谢谢你，不过我那天有点儿事，下次吧。',
      '你自己去吧。',
    ],
    right: 2,
    why: 'It thanks, softens (不过), gives a small reason and offers another time. The other replies are bare or cold.',
  },
  {
    ask: 'At a shared dinner, which behavior is a serious mistake?',
    replies: [
      'Standing chopsticks upright in your rice',
      'Using serving chopsticks for shared dishes',
      'Waiting for the elders to start',
      'Resting chopsticks flat on the rest',
    ],
    right: 0,
    why: 'Upright chopsticks in rice look like incense burned for the dead. The other three are good manners.',
  },
  {
    ask: 'You are driving, and a host proposes a toast with wine. What is the polite answer?',
    replies: [
      '我不要。',
      '我不会，你喝吧。',
      '不行，我走了。',
      '我开车，以茶代酒，谢谢您。',
    ],
    right: 3,
    why: '以茶代酒 is tea in place of wine. You give a reason (I am driving), keep the toast and thank the host.',
  },
  {
    ask: 'The check arrives and your friend says 这顿我请客. What should you say?',
    replies: [
      '好，那你付吧。',
      '谢谢你！下次我请你。',
      '我也不付了。',
      'AA制，你付一半。',
    ],
    right: 1,
    why: 'Thank her and promise to treat next time. That keeps the cycle going. AA制 means splitting the bill, which she did not suggest.',
  },
  {
    ask: 'Which gift would you avoid giving a married couple at their wedding?',
    replies: ['A red envelope with 800', 'A box of tea', 'A pair of pears to share', 'Fruit in a red basket'],
    right: 2,
    why: '梨 lí sounds like 离 lí, to part, and sharing a pear sounds like separating. The other gifts are traditional.',
  },
  {
    ask: 'Which number do many Chinese speakers avoid, because it sounds like a bad word?',
    replies: ['4', '6', '8', '9'],
    right: 0,
    why: '四 sì sounds like 死 sǐ, death. 8 sounds like 发, get rich, 6 means smooth and 9 sounds like 久, lasting.',
  },
];
