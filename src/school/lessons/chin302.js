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
      { translate: { ask: 'Type in pinyin: Teacher Wang, please sit.', accept: ['Wáng lǎoshī, qǐng zuò.', 'Qǐng zuò, Wáng lǎoshī.', '王老师请坐', '王老师，请坐', '请坐王老师'], hint: 'The surname, then the title, then “please” + “sit”' } },
      { translate: { ask: 'Type in pinyin: May I ask your surname? (very polite)', accept: ['Qǐngwèn nín guìxìng?', 'Nín hǎo, qǐngwèn nín guìxìng?', 'qǐng wèn nín guì xìng', '请问您贵姓', '您好请问您贵姓'], hint: '“May I ask”, the polite “you”, then “honored surname”' } },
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
      { translate: { ask: 'Type in pinyin: Let’s go.', accept: ['Wǒmen zǒu ba.', 'zánmen zǒu ba', 'zǒu ba', '我们走吧', '咱们走吧', '走吧'], hint: '“We” + “go”, then the particle for a suggestion' } },
      { translate: { ask: 'Type in pinyin: I’m fine, and you?', accept: ['Wǒ hěn hǎo, nǐ ne?', 'wǒ hǎo nǐ ne', '我很好你呢', '我很好，你呢'], hint: '“I am (very) well”, then “you” + the follow-up particle' } },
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
      how: 'Imagine three invitations from a friend: a meal, a hike, a movie. Write each in Chinese with 吧. Then write a kind refusal for each using the four moves: thank, soften, a small reason, another time. Say them aloud. If you have a language partner, try one of them in real life.',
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
      { translate: { ask: 'Type in pinyin: Please have some tea.', accept: ['Qǐng hē chá.', '请喝茶'], hint: '“Please”, then “drink”, then “tea”' } },
      { translate: { ask: 'Type in pinyin: This meal is my treat.', accept: ['Zhè dùn wǒ qǐngkè.', 'zhè dùn fàn wǒ qǐngkè', 'wǒ qǐngkè', 'zhè dùn wǒ lái', 'zhè dùn fàn wǒ qǐng', '这顿我请客', '这顿饭我请客', '我请客', '这顿我来', '这顿饭我请'], hint: '“This meal” (with the measure word 顿), then “I”, then “treat”' } },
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
      { translate: { ask: 'Type in pinyin: You flatter me.', accept: ['Guòjiǎng le.', 'guòjiǎng', 'nín guòjiǎng le', 'nǐ guòjiǎng le', '过奖了', '过奖', '您过奖了', '你过奖了'], hint: '“Too much” + “praise”, then le' } },
      { translate: { ask: 'Type in pinyin: A small token, please accept it.', accept: ['Yìdiǎnr xiǎo yìsi, qǐng shōuxià.', 'yìdiǎn xiǎo yìsi qǐng shōuxià', 'yīdiǎnr xiǎo yìsi qǐng shōuxià', 'yīdiǎn xiǎo yìsi qǐng shōuxià', 'xiǎo yìsi qǐng shōuxià', '一点儿小意思请收下', '一点小意思请收下', '小意思请收下'], hint: 'a small token (xiǎo yìsi) + please receive' } },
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chin302-5',
    title: 'Address practice: bosses, strangers and groups',
    minutes: 13,
    goals: [
      'Pick the right address for a boss, a stranger, a worker and a group',
      'Avoid the usual slips: 您们, 小姐, and mixing 您 with 你',
      'Check your own choice with three quick questions',
    ],
    steps: [
      {
        say: 'Unit 1 gave you 您, titles and 请. Unit 2 is practice. We start with the moments when you must choose fast, and often with no one to ask.',
        board: {
          title: 'Practice: address',
          lines: [
            '1  a boss from a business card',
            '2  a stranger whose title you do not know',
            '3  a group of people',
            '4  three questions to check yourself',
          ],
        },
      },
      {
        say: 'Worked case one. A card says 刘建国, 总经理. You say 刘总. The 总 is short for 总经理, general manager. Surname plus 总 is warm and respectful.',
        board: {
          title: 'Reading a card',
          lines: [
            '刘建国 总经理 → 刘总',
            '陈美玲 市场部经理 → 陈经理',
            '王教授 → 王教授 or 王老师',
            'Surname + the title on the card',
          ],
        },
      },
      { say: 'Never use the full name as an address. 刘建国, 你好 is like saying “Liu Jianguo, hi” to your boss’s boss. And do not use the first name alone.' },
      { say: 'In a message, open with the title: 刘总，您好。 Keep 您 all the way through, and sign off with your own name: 小陈.' },
      { say: 'If a boss calls you 小陈, that is normal for a junior. Answer 好的，刘总。 Keep the title in your answer too.' },
      {
        say: 'Case two. You do not know the title. Use the safe words: 您好 and 请问. For a stranger you can add 老师 if they seem a professional. For a driver, 师傅.',
        board: {
          title: 'When you do not know',
          lines: [
            '您好，请问… — start with these',
            '服务员 — call a waiter',
            '师傅 — driver, cook, repairer',
            '先生 · 女士 — a safe formal pair',
          ],
        },
      },
      {
        say: 'Case three. A group. 您 is for one person. For several, say 你们, or more politely 各位, gèwèi, everyone. 大家, dàjiā, means everybody, friendly and common.',
        board: {
          title: 'A group',
          lines: [
            '各位 gèwèi — everyone (polite)',
            '大家 dàjiā — everybody (friendly)',
            '你们 nǐmen — you all',
            '您们 — not standard: avoid',
          ],
        },
      },
      {
        check: {
          ask: 'You greet six guests at the door of a meeting. Which opening fits best?',
          replies: ['各位好，请这边坐。', '您们好，请坐。', '你，请坐。', '刘建国，请坐。'],
          right: 0,
          why: '各位 is polite for a group. 您们 is not standard, 你 is for one person, and a full name is not an address.',
        },
      },
      { say: 'Slip one: 小姐, xiǎojiě, for a stranger. In some places it can carry other meanings. Use 女士, or the person’s title, and you are safe.' },
      { say: 'Slip two: street words like 美女 and 帅哥. Shop staff use them, but they are casual. In an office or with an elder, use a title, not a compliment.' },
      { say: 'Slip three: mixing. If you say 您好 and then switch to 你 two sentences later, it sounds careless. Pick 您 and keep it for the whole talk.' },
      {
        say: 'Now check yourself. Three questions take two seconds. They will catch most mistakes before you open your mouth.',
        board: {
          title: 'Three questions',
          lines: [
            '1  Who is more senior, you or them?',
            '2  One person or several?',
            '3  Do I know their title? If not: 您好, 请问',
          ],
        },
      },
      {
        check: {
          ask: 'You must call a taxi driver to stop. Which is the best address?',
          replies: ['小姐！', '师傅，麻烦您停一下。', '喂，停！', '先生，美女！'],
          right: 1,
          why: '师傅 honors the driver’s craft, and 麻烦您 is polite. 小姐 and 美女 are the wrong words, and 喂 is rude.',
        },
      },
      { say: 'Mrs. Qiu says some people will walk into the teahouse. Greet each one the way you would in real life. Think about your three questions.' },
      {
        lab: {
          title: 'Four people at the teahouse door',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu says: “有客人来了。” Guests are coming. Each one needs the right address.',
          steps: [
            {
              do: 'A card reads 周明, 医生',
              ask: 'A man hands you a card that says 周明, 医生. What do you call him?',
              replies: ['周医生', '小周', '周明'],
              right: 0,
              why: 'Surname plus the title on the card: 周医生. 小周 is for a junior, and the full name is not an address.',
            },
            {
              do: 'A young student arrives',
              ask: 'Mrs. Qiu’s nephew, about ten years younger than you, comes in. What is fine?',
              replies: ['您好，周老先生。', '你好，请坐。', '各位好。'],
              right: 1,
              why: 'With a younger person, 你 is natural. 您 would sound stiff, and 各位 is for a group.',
            },
            {
              do: 'Two friends arrive together',
              ask: 'Two guests walk in together. What is polite?',
              replies: ['您们好！', '你好！', '二位好，请坐。'],
              right: 2,
              why: '二位 is a polite way to say you two. 您们 is not standard, and 你好 is for one person.',
            },
            {
              do: 'An older woman you do not know',
              ask: 'A woman about your mother’s age asks for the restroom. How do you answer her?',
              replies: ['阿姨，在那边。', '小姐，在那边。', '喂，在那边。'],
              right: 0,
              why: '阿姨 is warm for a woman about your parents’ age. 小姐 risks the wrong meaning and 喂 is rude.',
            },
          ],
          record: 'Write the three questions in your own words, with one example for each.',
          after: 'Senior or junior, one or many, title known or not. Three questions, and you are rarely wrong.',
        },
      },
      { phrase: { text: '刘总，您好，我是小陈。', say: 'Liú zǒng, nín hǎo, wǒ shì Xiǎo Chén. · lyoh dzohng, neen how, woh shrr shyow chun', means: 'Hello, Manager Liu. I am Xiao Chen.' } },
      { phrase: { text: '请问，您是哪位？', say: 'Qǐngwèn, nín shì nǎ wèi? · ching-wen, neen shrr nah way', means: 'Excuse me, who am I speaking to?' } },
      { phrase: { text: '各位，请这边坐。', say: 'Gèwèi, qǐng zhèbiān zuò. · guh-way, ching juh-byen dzwoh', means: 'Everyone, please sit over here.' } },
      { phrase: { text: '师傅，麻烦您开慢一点儿。', say: 'Shīfu, máfan nín kāi màn yìdiǎnr. · shrr-foo, mah-fahn neen kigh mahn ee-dyar', means: 'Driver, could you drive a little slower?' } },
      { phrase: { text: '王女士，请进。', say: 'Wáng nǚshì, qǐng jìn. · wahng nyew-shrr, ching jin', means: 'Ms. Wang, please come in.' } },
      { speak: { text: '刘总，您好，我是小陈。', say: 'Liú zǒng, nín hǎo, wǒ shì Xiǎo Chén. · lyoh dzohng, neen how, woh shrr shyow chun', means: 'Hello, Manager Liu. I am Xiao Chen.' } },
      { speak: { text: '各位，请这边坐。', say: 'Gèwèi, qǐng zhèbiān zuò. · guh-way, ching juh-byen dzwoh', means: 'Everyone, please sit over here.' } },
      { speak: { text: '师傅，麻烦您开慢一点儿。', say: 'Shīfu, máfan nín kāi màn yìdiǎnr. · shrr-foo, mah-fahn neen kigh mahn ee-dyar', means: 'Driver, could you drive a little slower?' } },
      { translate: { ask: 'Type in pinyin: Everyone, please sit.', accept: ['Gèwèi, qǐng zuò.', 'Qǐng zuò, gèwèi.', '各位请坐', '各位，请坐', '请坐各位', 'Dàjiā qǐng zuò.', '大家请坐'], hint: '“Everyone” (polite), then “please” + “sit”' } },
      { translate: { ask: 'Type in pinyin: Driver, thank you.', accept: ['Shīfu, xièxie nín.', 'Shīfu, xièxie.', 'Xièxie nín, shīfu.', 'Xièxie shīfu.', '师傅谢谢您', '师傅，谢谢您', '师傅，谢谢', '谢谢师傅'], hint: 'The title for a driver, then “thank you”' } },
      { listen: { text: '请问，您是李经理吗？', ask: 'What does she want to know?', replies: ['Whether you are Manager Li', 'Where Manager Li is', 'Manager Li’s phone number'], right: 0, why: 'Qǐngwèn, nín shì Lǐ jīnglǐ ma? She checks who you are, using a title. 请问 and 您 keep it polite.' } },
      { listen: { text: '各位请坐，大家喝茶。', ask: 'Who is she speaking to?', replies: ['One elder', 'A group', 'A child'], right: 1, why: 'Gèwèi qǐng zuò, dàjiā hē chá. 各位 and 大家 both address several people.' } },
      { note: { prompt: 'Write your three questions for choosing an address, and use them on one person you know.', example: 'Senior? One or many? Title known? My teacher: senior, one, known → 李老师, 您好.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read a card and say the surname plus the title on it: 刘总, 陈经理, 周医生. Never address someone by full name.',
      'When you do not know a title, start with 您好 and 请问. 师傅 fits a driver or tradesperson, 先生 and 女士 are safe and formal.',
      '您 is for one person. For several say 各位, 大家 or 你们. 您们 is not standard.',
      'Avoid 小姐 and 美女 for strangers. Ask yourself: senior or junior, one or many, title known or not.',
    ],
    words: [
      { term: '总 (zǒng)', means: 'chief, boss (short for 总经理)', say: 'dzohng' },
      { term: '经理 (jīnglǐ)', means: 'manager', say: 'jing-lee' },
      { term: '各位 (gèwèi)', means: 'everyone (polite)', say: 'guh-way' },
      { term: '大家 (dàjiā)', means: 'everybody', say: 'dah-jyah' },
      { term: '哪位 (nǎ wèi)', means: 'who (polite)', say: 'nah way' },
      { term: '客人 (kèren)', means: 'guest, visitor', say: 'kuh-ren' },
      { term: '同事 (tóngshì)', means: 'colleague', say: 'tohng-shrr' },
      { term: '名字 (míngzi)', means: 'name', say: 'ming-dzuh' },
      { term: '称呼 (chēnghu)', means: 'a form of address; to call', say: 'chung-hoo' },
      { term: '二位 (èr wèi)', means: 'you two (polite)', say: 'are way' },
    ],
    homework: {
      deed: 'Write a one-page address cheat sheet for ten people',
      how: '1) List ten people you might meet or already know: a teacher, a boss, a doctor, a driver, a waiter, a neighbor, a group, and so on. 2) Beside each, write the address you would use in Chinese: 您 or 你, and the title or word. 3) Mark the three you were least sure of. 4) Read the whole sheet aloud once. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chin302-6',
    title: 'Softening drills: from blunt to gracious',
    minutes: 13,
    goals: [
      'Turn a blunt sentence into a gracious one in two or three moves',
      'Tell 有点儿 from 一点儿 and use each correctly',
      'Spot the usual softening mistakes in your own sentences',
    ],
    steps: [
      {
        say: 'You know 吧, 呢 and the kind no. Now we drill. Take a blunt sentence, soften it, and check it. You will do this one more time in your head each day.',
        board: {
          title: 'Practice: softening',
          lines: [
            '1  blunt → gracious, step by step',
            '2  有点儿 or 一点儿?',
            '3  ask with 能不能 · 您看…可以吗',
            '4  mistakes to catch',
          ],
        },
      },
      {
        say: 'Worked case. “Wait.” In Chinese: 等。 That is an order. Add 请: 请等。 Add 一下: 请等一下。 Add 稍, a little: 请您稍等一下。 Each move is kinder.',
        board: {
          title: 'Wait → please wait',
          lines: [
            '等。 — an order',
            '请等一下。 — please wait a moment',
            '请您稍等一下。 — please wait just a moment',
          ],
        },
      },
      {
        say: 'Second case. “Give me water.” 给我水。 Soften: 麻烦你给我一杯水，好吗？ A favor word, a measure word and a soft question tag, 好吗, at the end.',
        board: {
          title: 'Give me water',
          lines: [
            '给我水。 — blunt',
            '请给我一杯水。 — polite',
            '麻烦你给我一杯水，好吗？ — gracious',
          ],
        },
      },
      {
        say: 'Third case: pointing out a problem. 这个不对 says it is wrong. Better: 这个好像有点儿问题. 好像, hǎoxiàng, means it seems. You give the other person room.',
        board: {
          title: 'It’s wrong → it seems off',
          lines: [
            '这个不对。 — blunt',
            '这个好像不太对。 — it seems not quite right',
            '这个好像有点儿问题。 — it seems to have a small problem',
          ],
        },
      },
      {
        check: {
          ask: 'A colleague’s figure looks wrong to you. Which is most gracious?',
          replies: ['你错了。', '这个数字不对。', '这个数字好像有点儿问题，我们再看一下，好吗？', '怎么这么错？'],
          right: 2,
          why: '好像 and 有点儿 soften it, 我们 makes it shared work, and 好吗 asks. The others point a finger.',
        },
      },
      {
        say: 'Now a pair that trips people. 有点儿 goes BEFORE an adjective and often means “a bit too”: 有点儿贵, a little expensive. It hints at a complaint.',
        board: {
          title: '有点儿 vs 一点儿',
          lines: [
            '有点儿 + adjective: 有点儿贵 (a bit too…)',
            'adjective + 一点儿: 便宜一点儿 (a bit more…)',
            '有点儿 hints at a complaint',
            '一点儿 makes a request',
          ],
        },
      },
      { say: 'So 能不能快一点儿？ asks “could it be a little quicker?” And 有点儿慢 says “it is a bit slow.” One is a request, the other a mild complaint.' },
      {
        say: 'Two more soft questions. 能不能… asks if it is possible. 您看…可以吗？ asks “what do you think, would this be OK?” Both hand the choice to the other person.',
        board: {
          title: 'Asking softly',
          lines: [
            '能不能…？ — could you…?',
            '可以…吗？ — may I…?',
            '您看…可以吗？ — would this be OK?',
            '你说得有道理，不过… — you have a point, but…',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence asks politely for a quieter room?',
          replies: ['这里有点儿吵，你们小声！', '这里太吵了。', '不好意思，能不能小声一点儿？', '你们很吵，吧。'],
          right: 2,
          why: '不好意思 opens softly and 能不能 … 一点儿 makes a small request. The others complain or order.',
        },
      },
      { say: 'Mistake one: 吧 on a yes-or-no question with 吗. Do not say 你是老师吗吧. Use one or the other: 你是老师吧？ means you are sure, 你是老师吗？ is a real question.' },
      { say: 'Mistake two: too many 请 to a close friend. 请你吃饭 is fine, but “please, please sit” to your sister sounds stiff.' },
      { say: 'It can even sound sarcastic. Match your softness to the person: more for elders and clients, less for close friends.' },
      { say: 'Mistake three: a soft word with a hard face. 好吧 said flatly means “fine, if I must.” A warm 好啊 or 好的 says yes. Your tone is part of the sentence.' },
      { say: 'Mrs. Qiu will read you four cards of blunt sentences. Pick the gracious version for each. Take your time.' },
      {
        lab: {
          title: 'The blunt cards',
          at: 0,
          intro: 'Come to the demonstration table. Four cards lie there, each with a blunt sentence. “请选一个更客气的说法。” Choose the gracious way.',
          steps: [
            {
              do: 'Card 1: 给我菜单。',
              ask: 'Which is the gracious version of “Give me the menu”?',
              replies: ['菜单！', '不好意思，麻烦您给我一份菜单。', '你快给我菜单。'],
              right: 1,
              why: '不好意思 and 麻烦您 ask for the favor, and 一份 is the measure word. The others order.',
            },
            {
              do: 'Card 2: 我不同意。',
              ask: 'Which is the gracious version of “I disagree”?',
              replies: ['你说得有道理，不过我有点儿担心。', '我不同意，没有商量。', '你错了，不要说了。'],
              right: 0,
              why: 'It admits their point first, then softens with 不过 and 有点儿. The others close the door.',
            },
            {
              do: 'Card 3: 太贵了。',
              ask: 'You want a lower price. Which is the most polite request?',
              replies: ['太贵了，不买。', '能不能便宜一点儿？', '有点儿贵吧吗？'],
              right: 1,
              why: '能不能 … 一点儿 is a soft request. 有点儿贵吧吗 mixes two particles, and the first refuses outright.',
            },
            {
              do: 'Card 4: 你再说一遍。',
              ask: 'You did not catch it. Which is the gracious version of “Say it again”?',
              replies: ['再说！', '不好意思，能请您再说一遍吗？', '你说什么？'],
              right: 1,
              why: '不好意思 and 请您 are polite, and 吗 asks. 你说什么 can sound as if you were challenging them.',
            },
          ],
          record: 'Write three blunt sentences from your own day in English, then their gracious Chinese versions.',
          after: 'Favor word, small word, soft question. With these three moves you can soften almost any sentence.',
        },
      },
      { phrase: { text: '请您稍等一下。', say: 'Qǐng nín shāo děng yíxià. · ching neen show dung ee-shyah', means: 'Please wait just a moment.' } },
      { phrase: { text: '麻烦你给我一杯水，好吗？', say: 'Máfan nǐ gěi wǒ yì bēi shuǐ, hǎo ma? · mah-fahn nee gay woh ee bay shway, how mah', means: 'Could you give me a glass of water?' } },
      { phrase: { text: '这个好像有点儿问题。', say: 'Zhège hǎoxiàng yǒudiǎnr wèntí. · juh-guh how-shyahng yoh-dyar wun-tee', means: 'This seems to have a small problem.' } },
      { phrase: { text: '能不能快一点儿？', say: 'Néng bu néng kuài yìdiǎnr? · nung boo nung kwigh ee-dyar', means: 'Could it be a little quicker?' } },
      { phrase: { text: '你说得有道理，不过我担心。', say: 'Nǐ shuō de yǒu dàolǐ, búguò wǒ dānxīn. · nee shwoh duh yoh dow-lee, boo-gwoh woh dahn-shin', means: 'You have a point, but I am worried.' } },
      { speak: { text: '请您稍等一下。', say: 'Qǐng nín shāo děng yíxià. · ching neen show dung ee-shyah', means: 'Please wait just a moment.' } },
      { speak: { text: '能不能快一点儿？', say: 'Néng bu néng kuài yìdiǎnr? · nung boo nung kwigh ee-dyar', means: 'Could it be a little quicker?' } },
      { speak: { text: '这个好像有点儿问题。', say: 'Zhège hǎoxiàng yǒudiǎnr wèntí. · juh-guh how-shyahng yoh-dyar wun-tee', means: 'This seems to have a small problem.' } },
      { translate: { ask: 'Type in pinyin: Please wait a moment.', accept: ['Qǐng shāo děng.', 'Qǐng děng yíxià.', 'Qǐng nín shāo děng yíxià.', 'Qǐng shāo děng yíxià.', '请稍等', '请等一下', '请您稍等一下'], hint: '“Please”, “a little”, “wait”' } },
      { translate: { ask: 'Type in pinyin: Could it be a little quicker?', accept: ['Néng bu néng kuài yìdiǎnr?', 'Néng bù néng kuài yìdiǎnr?', 'Kěbukěyǐ kuài yìdiǎnr?', 'Kuài yìdiǎnr, kěyǐ ma?', '能不能快一点儿', '能不能快一点', '可以快一点儿吗'], hint: '“Is it possible or not”, then “fast” + “a bit”' } },
      { listen: { text: '请稍等，我马上来。', ask: 'What is the speaker telling you?', replies: ['She will be right back', 'She cannot come', 'She wants you to leave'], right: 0, why: 'Qǐng shāo děng, wǒ mǎshàng lái. 马上 means at once. She asks you to wait just a little.' } },
      { listen: { text: '这个有点儿贵。', ask: 'What does the speaker mean?', replies: ['It is a bit too expensive', 'It is very cheap', 'It is a gift'], right: 0, why: 'Zhège yǒudiǎnr guì. 有点儿 before an adjective means a bit too much, and it hints at a mild complaint.' } },
      { explain: { ask: 'Explain the difference between 有点儿 and 一点儿 in your own words.', look: ['before', 'after', 'complaint', 'request'], model: '有点儿 comes before an adjective and hints it is a bit too much (有点儿贵). 一点儿 comes after it and makes a request (便宜一点儿).' } },
      { pause: PAUSE },
    ],
    recap: [
      'Soften in steps: add 请, then 一下, then 稍. 请您稍等一下 is far kinder than 等. Add 麻烦你 and 好吗 to a request.',
      'To point out a problem, use 好像 and 有点儿: 这个好像有点儿问题. Offer to look together with 我们再看一下.',
      '有点儿 goes before an adjective and hints at a complaint. 一点儿 goes after it and makes a request: 能不能快一点儿？',
      'Do not put 吧 and 吗 together. Match softness to the person, and let your tone say yes when you say 好.',
    ],
    words: [
      { term: '稍 (shāo)', means: 'a little, slightly', say: 'show' },
      { term: '好像 (hǎoxiàng)', means: 'it seems, seems like', say: 'how-shyahng' },
      { term: '有点儿 (yǒudiǎnr)', means: 'a bit too (a mild complaint)', say: 'yoh-dyar' },
      { term: '一点儿 (yìdiǎnr)', means: 'a little more, a bit', say: 'ee-dyar' },
      { term: '能不能 (néng bu néng)', means: 'could you, is it possible', say: 'nung boo nung' },
      { term: '有道理 (yǒu dàolǐ)', means: 'makes sense, has a point', say: 'yoh dow-lee' },
      { term: '担心 (dānxīn)', means: 'to worry', say: 'dahn-shin' },
      { term: '马上 (mǎshàng)', means: 'right away', say: 'mah-shahng' },
      { term: '问题 (wèntí)', means: 'problem, question', say: 'wun-tee' },
      { term: '再说一遍 (zài shuō yí biàn)', means: 'say it once more', say: 'dzigh shwoh ee byen' },
    ],
    homework: {
      deed: 'Soften eight blunt sentences and record yourself saying them',
      how: '1) Write eight blunt sentences you might say in a day: asking for help, a price, a repeat, a correction. 2) Rewrite each in gracious Chinese with the moves from class. 3) Mark every 有点儿 or 一点儿 and check its place. 4) Record yourself reading all eight on your phone. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chin302-7',
    title: 'Table practice: ordering for a group and the toast order',
    minutes: 14,
    goals: [
      'Order for a group, asking about dislikes and spice first',
      'Follow the usual order of toasts and answer a toast properly',
      'Handle leftovers and the bill without awkwardness',
    ],
    steps: [
      {
        say: 'In unit 1 you learned how a meal works. Now you are the host. Someone must order, pour, toast and pay. We practice each job, one at a time.',
        board: {
          title: 'Practice: the host’s jobs',
          lines: [
            '1  ask, then order',
            '2  toasts, in order',
            '3  leftovers: 打包',
            '4  the bill, quietly',
          ],
        },
      },
      {
        say: 'Job one: ordering. The host orders, but asks first. 大家有什么忌口吗？ asks what foods anyone avoids. 能吃辣吗？ asks about spice. Do this before the menu.',
        board: {
          title: 'Ask before you order',
          lines: [
            '大家有什么忌口吗？ — foods to avoid?',
            '你们能吃辣吗？ — can you eat spicy food?',
            '我吃素。 — I am vegetarian',
            '对…过敏 — allergic to…',
          ],
        },
      },
      { say: 'An allergy matters more than a taste. 我对花生过敏: I am allergic to peanuts. Say it clearly and ask the staff to check.' },
      {
        say: 'A common rule of thumb: about one dish a person, plus a soup and rice or noodles. Mix meat, fish and vegetables, hot and mild.',
        board: {
          title: 'A balanced order',
          lines: [
            '菜：about one per person',
            '汤 · 主食 (rice, noodles)',
            '肉 · 鱼 · 蔬菜 — a mix',
            '不够再点 — order more if needed',
          ],
        },
      },
      {
        check: {
          ask: 'You are hosting five people, and one is vegetarian. What is the best move before ordering?',
          replies: ['Order only meat', 'Ask 大家有什么忌口吗？ and add vegetable dishes', 'Let everyone order alone', 'Order one dish only'],
          right: 1,
          why: 'Ask first, then add vegetable dishes so the vegetarian can really eat. Meat only leaves one guest hungry.',
        },
      },
      {
        say: 'Job two: toasts. The host usually opens with a short welcome. Guests then return it, the most senior first. Keep each toast short.',
        board: {
          title: 'The order of toasts',
          lines: [
            '1  the host welcomes: 欢迎大家',
            '2  the senior guest answers',
            '3  others toast the host, then each other',
            '我先干为敬 — I drink first, out of respect',
          ],
        },
      },
      { say: 'To toast someone senior, say 我敬您一杯, hold your glass lower and, if you drink, drain it or take a good sip. 我先干为敬 means I will drain mine first.' },
      { say: 'If you do not drink alcohol, stand, raise tea or juice, and say 谢谢，我以茶代酒. Raising the cup counts. You owe no excuse.' },
      {
        check: {
          ask: 'A manager toasts you, and you do not drink alcohol. Which reply is graceful?',
          replies: ['我不喝，别倒了。', '谢谢，我以茶代酒，祝您身体健康。', '不用，我坐着。', '你喝吧，我不喝。'],
          right: 1,
          why: 'It thanks, raises tea in place of wine and adds a wish. The others refuse flatly without joining the moment.',
        },
      },
      { say: 'Job three: leftovers. A host who orders a little extra is generous; an empty table can make a host worry it was not enough.' },
      { say: '打包, dǎbāo, takes leftovers home, and it is normal. Nobody thinks less of you for asking.' },
      { say: 'Job four: the bill. Many hosts quietly slip away, say they are going to the restroom, and pay first.' },
      { say: 'Then there is no tug-of-war at the table. Watch what your group does, and follow the host’s lead.' },
      {
        check: {
          ask: 'Dinner is over, and plenty of food is left. What is a good thing to say?',
          replies: ['吃不完，我们打包吧。', '这个菜不好吃。', '我吃饱了，你们走吧。', '这些都不要了。'],
          right: 0,
          why: '吃不完，我们打包吧 says we cannot finish it, so let us take it home. It wastes nothing and shames no one.',
        },
      },
      { say: 'Mrs. Qiu will play four guests at one table. You are the host. Ask, order, toast and settle. No one will mind a mistake.' },
      {
        lab: {
          title: 'Hosting four at the teahouse',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu says: “今天您请客，请点菜。” Today you are the host. Please order.',
          steps: [
            {
              do: 'Ask about the guests’ tastes',
              ask: 'Which sentence asks the table what to avoid?',
              replies: ['大家有什么忌口吗？', '你们吃什么？快点！', '我点什么你们都吃。'],
              right: 0,
              why: '忌口 means foods one avoids. Asking first shows care. The other two ignore the guests.',
            },
            { do: 'Hear the answers', see: 'One guest says “我吃素。” Another: “我能吃辣。” A third nods. The fourth says “什么都行，谢谢！” Anything is fine, thanks!' },
            {
              do: 'Open with a toast',
              ask: 'You are the host. How do you start the toasts?',
              replies: ['欢迎大家，我先干为敬！', '谁先喝？', '随便喝吧。'],
              right: 0,
              why: 'A short welcome and 我先干为敬 starts the meal warmly. The others leave the guests unsure what to do.',
            },
            {
              do: 'A guest toasts you',
              ask: 'The senior guest raises a cup to you. What do you do?',
              replies: ['Stay seated, look at your phone', 'Stand, raise your cup and say 谢谢，我也敬您', 'Pour more tea silently'],
              right: 1,
              why: 'Stand or lift your cup, thank and return the toast. That shows respect for the senior guest.',
            },
            {
              do: 'Settle the bill',
              ask: 'The meal is done. What does a thoughtful host often do?',
              replies: ['Argue loudly at the table', 'Slip away and pay quietly first', 'Ask each guest for cash'],
              right: 1,
              why: 'Paying quietly beforehand avoids a tug-of-war at the table. Splitting is called AA制, but a host who invited usually pays.',
            },
          ],
          record: 'Write the sentences you would use to ask guests about food, open a toast and offer to take leftovers.',
          after: 'Ask, order, toast, pack up, pay. You can now host a Chinese-style table without a script.',
        },
      },
      { phrase: { text: '大家有什么忌口吗？', say: 'Dàjiā yǒu shénme jìkǒu ma? · dah-jyah yoh shun-muh jee-koh mah', means: 'Does anyone have foods they avoid?' } },
      { phrase: { text: '你们能吃辣吗？', say: 'Nǐmen néng chī là ma? · nee-men nung chrr lah mah', means: 'Can you eat spicy food?' } },
      { phrase: { text: '欢迎大家，我先干为敬。', say: 'Huānyíng dàjiā, wǒ xiān gān wéi jìng. · hwahn-ying dah-jyah, woh shyen gahn way jing', means: 'Welcome all. I will drink first, out of respect.' } },
      { phrase: { text: '菜够吃吗？再点一个吧。', say: 'Cài gòu chī ma? Zài diǎn yí ge ba. · tsigh goh chrr mah? dzigh dyen ee guh bah', means: 'Is there enough? Let’s order one more.' } },
      { phrase: { text: '吃不完，我们打包吧。', say: 'Chī bu wán, wǒmen dǎbāo ba. · chrr boo wahn, woh-men dah-bow bah', means: 'We cannot finish it; let’s take it home.' } },
      { speak: { text: '大家有什么忌口吗？', say: 'Dàjiā yǒu shénme jìkǒu ma? · dah-jyah yoh shun-muh jee-koh mah', means: 'Does anyone have foods they avoid?' } },
      { speak: { text: '欢迎大家，我先干为敬。', say: 'Huānyíng dàjiā, wǒ xiān gān wéi jìng. · hwahn-ying dah-jyah, woh shyen gahn way jing', means: 'Welcome all. I will drink first, out of respect.' } },
      { speak: { text: '吃不完，我们打包吧。', say: 'Chī bu wán, wǒmen dǎbāo ba. · chrr boo wahn, woh-men dah-bow bah', means: 'We cannot finish it; let’s take it home.' } },
      { translate: { ask: 'Type in pinyin: Does anyone have foods they avoid?', accept: ['Dàjiā yǒu shénme jìkǒu ma?', 'Dàjiā yǒu jìkǒu ma?', 'Yǒu shénme jìkǒu ma?', '大家有什么忌口吗', '大家有忌口吗', '有什么忌口吗'], hint: '“Everybody”, “have”, “what”, “foods avoided”, then the question word' } },
      { translate: { ask: 'Type in pinyin: Let’s take it home.', accept: ['Wǒmen dǎbāo ba.', 'Dǎbāo ba.', 'Wǒmen dǎbāo huíqù ba.', '我们打包吧', '打包吧', '我们打包回去吧'], hint: '“We” + “take away leftovers” + the suggestion particle' } },
      { listen: { text: '我不吃肉，我吃素。', ask: 'What does she say about herself?', replies: ['She is vegetarian', 'She is allergic to nuts', 'She loves spicy food'], right: 0, why: 'Wǒ bù chī ròu, wǒ chī sù. 肉 is meat and 吃素 means to eat vegetarian.' } },
      { listen: { text: '我先干为敬，您随意。', ask: 'What is he doing?', replies: ['Asking for the bill', 'Drinking first and telling you to drink as you like', 'Refusing a toast'], right: 1, why: 'Wǒ xiān gān wéi jìng, nín suíyì. He drains his cup first, and you may drink as you wish.' } },
      { note: { prompt: 'Write your own host’s checklist: what you ask, how you order, who toasts first and how you pay.', example: 'Ask 忌口 → order one per person + soup → I toast first → pack up → pay quietly.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A host asks first: 大家有什么忌口吗？ and 能吃辣吗？ An allergy is a health matter: say 我对…过敏 clearly.',
      'A balanced order is about one dish a person, a soup and a staple, with meat, fish and vegetables, and more if needed.',
      'The host opens with a short welcome toast, the senior guest answers, then others toast. 我先干为敬. Without alcohol: 以茶代酒.',
      'Take leftovers with 打包. Many hosts pay quietly before the meal ends to avoid a fight over the bill.',
    ],
    words: [
      { term: '忌口 (jìkǒu)', means: 'foods one avoids', say: 'jee-koh' },
      { term: '点菜 (diǎn cài)', means: 'to order dishes', say: 'dyen tsigh' },
      { term: '辣 (là)', means: 'spicy', say: 'lah' },
      { term: '吃素 (chī sù)', means: 'to eat vegetarian', say: 'chrr soo' },
      { term: '过敏 (guòmǐn)', means: 'allergic; an allergy', say: 'gwoh-min' },
      { term: '够 (gòu)', means: 'enough', say: 'goh' },
      { term: '打包 (dǎbāo)', means: 'to pack up leftovers', say: 'dah-bow' },
      { term: '汤 (tāng)', means: 'soup', say: 'tahng' },
      { term: '主食 (zhǔshí)', means: 'staple (rice, noodles)', say: 'joo-shrr' },
      { term: '欢迎 (huānyíng)', means: 'welcome', say: 'hwahn-ying' },
    ],
    homework: {
      deed: 'Plan a dinner for four on paper, with the Chinese you would say',
      how: '1) Choose four imaginary guests with different tastes: one vegetarian, one who avoids spice, and so on. 2) Write a menu of about five dishes, a soup and a staple that all four can eat. 3) Write, in Chinese, your question about 忌口, your welcome toast and your offer to 打包. 4) Say them aloud once. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chin302-8',
    title: 'Tact practice: compliments, gifts and personal questions',
    minutes: 13,
    goals: [
      'Answer a compliment, a gift and a personal question with tact',
      'Choose a gift and a red-envelope amount with care',
      'Use a quick checklist to avoid the usual gift and number mistakes',
    ],
    steps: [
      {
        say: 'You have the ideas: face, modesty, gifts, numbers. Now we put them to work in small real scenes, where a quick, kind answer is what matters.',
        board: {
          title: 'Practice: tact',
          lines: [
            '1  a compliment arrives',
            '2  receiving and giving a gift',
            '3  a red envelope: which amount?',
            '4  a personal question',
          ],
        },
      },
      { say: 'Scene one. Your friend’s mother says 你的中文真好！ Reply 哪里哪里, 过奖了, and add something warm about her. Modesty plus kindness is the best answer.' },
      {
        say: 'Mistake: too much modesty. Saying 我说得很差 again and again can sound like refusing her kind words. One modest line, one thanks.',
        board: {
          title: 'One modest line, then thanks',
          lines: [
            '哪里哪里，您过奖了。',
            '谢谢您！您的菜做得真好吃。',
            'Modest, then turn the praise toward them',
          ],
        },
      },
      { say: 'Scene two. A host offers you a gift. 您太客气了，不用不用 is the polite first refusal. If she insists, accept with both hands.' },
      {
        say: 'When you give, call it small: 一点儿小心意，请收下, a little token. Praising your own gift is not done. Modesty eases the receiver.',
        board: {
          title: 'Giving and receiving',
          lines: [
            '一点儿小心意，请收下。 — giving',
            '您太客气了，不用不用。 — first refusal',
            '那就谢谢您了。 — then accept',
            'Both hands; open it later',
          ],
        },
      },
      {
        check: {
          ask: 'Your host hands you a gift. What is the best first reaction?',
          replies: ['Tear it open at once', '您太客气了，不用不用。 then, if she insists, thank her', 'Say 不要 and leave it', 'Ask how much it cost'],
          right: 1,
          why: 'A polite first refusal, then thanks with both hands if she insists. Opening it at once or asking the price is awkward.',
        },
      },
      {
        say: 'Scene three. A wedding red envelope. Lucky amounts have 6 or 8, but customs differ by region, so ask someone who knows the family.',
        board: {
          title: 'Red envelope amounts',
          lines: [
            'Often liked: 66 · 88 · 200 · 600 · 800',
            'Avoid any 4: 4, 44, 400',
            'Avoid 250 (二百五 means a fool)',
            '520 is for a couple in love',
            'Match the gift to your relationship',
          ],
        },
      },
      { say: 'A gift that is too lavish can embarrass the receiver, who then feels bound to repay it.' },
      { say: 'For a business gift, keep it modest, and check your company’s gift rules first. Some workplaces forbid gifts entirely.' },
      {
        check: {
          ask: 'Which amount would you avoid in a wedding envelope?',
          replies: ['88', '66', '600', '250'],
          right: 3,
          why: '二百五 (250) is slang for a fool. 88 and 66 are loved for their sound, and 600 is smooth and even.',
        },
      },
      {
        say: 'Scene four. A personal question. People may ask 你多大了？ or 你一个月挣多少钱？ It is often curiosity or care. You may answer lightly, or turn it into a smile.',
        board: {
          title: 'Personal questions',
          lines: [
            '你多大了？ — how old are you?',
            '你结婚了吗？ — married?',
            '你一个月挣多少钱？ — what do you earn?',
            '保密 · 您猜猜 · 我想保密',
          ],
        },
      },
      { say: 'You may say 我想保密, I would like to keep that private. Say it with a smile.' },
      { say: 'No one expects you to reveal your salary. You can also turn it around gently and ask them something back.' },
      { say: 'Here is a quick checklist for any gift. Does its name sound bad? Is the number four?' },
      { say: 'Is the wrapping white? Is it too lavish for this person? Four questions, one minute, and you are safe.' },
      { say: 'Mrs. Qiu has a gift table ready for you. Four little cases wait there, and each asks you to choose. Use your checklist.' },
      {
        lab: {
          title: 'Four small cases at the gift table',
          at: 0,
          intro: 'Come to the demonstration table. Mrs. Qiu has laid out items and cards. “请看看，您怎么做？” How would you handle each?',
          steps: [
            {
              do: 'A compliment on your Chinese',
              ask: 'A neighbor says 你说得真好！ Which reply fits best?',
              replies: ['哪里哪里，您过奖了，谢谢！', '对，我很棒。', '不，我说得非常差。'],
              right: 0,
              why: 'Modest, thankful, short. The second is boastful, and the third argues with her kind words.',
            },
            {
              do: 'A gift for a coworker’s new baby',
              ask: 'Which gift is the safest?',
              replies: ['A clock', 'A set of four toys', 'A red envelope with 88, and a small card'],
              right: 2,
              why: 'A red envelope with a lucky amount is traditional. A clock has a bad sound-alike, and four of anything is avoided.',
            },
            {
              do: 'Someone asks your pay',
              ask: 'A new acquaintance asks 你一个月挣多少钱？ What is a graceful answer?',
              replies: ['一个月挣一万。', '这个问题，我想保密，哈哈。', '你为什么问这个？太不礼貌了！'],
              right: 1,
              why: 'A smile and 我想保密 keep your privacy without offense. The third answer shames them in public.',
            },
            {
              do: 'Your host refuses your gift',
              ask: 'You hand over a small gift and she says 不用不用. What next?',
              replies: ['Put it back in your bag', 'Say 一点儿小心意，请收下, and offer again with both hands', 'Leave it on the floor'],
              right: 1,
              why: 'A first refusal is polite, so offer again gently with both hands. She will accept after a second or third try.',
            },
          ],
          record: 'Write your four-question gift checklist in your own words, and use it on one gift you have given.',
          after: 'Modest words, two hands, a lucky amount, and a smile for the questions you will not answer.',
        },
      },
      { phrase: { text: '哪里哪里，您过奖了。', say: 'Nǎli nǎli, nín guòjiǎng le. · nah-lee nah-lee, neen gwoh-jyahng luh', means: 'Oh no, you flatter me.' } },
      { phrase: { text: '一点儿小心意，请收下。', say: 'Yìdiǎnr xiǎo xīnyì, qǐng shōuxià. · ee-dyar shyow shin-ee, ching shoh-shyah', means: 'A small token; please accept it.' } },
      { phrase: { text: '您太客气了，不用不用。', say: 'Nín tài kèqi le, búyòng búyòng. · neen tie kuh-chee luh, boo-yohng boo-yohng', means: 'You are too kind, no need.' } },
      { phrase: { text: '祝你们新婚快乐，百年好合。', say: 'Zhù nǐmen xīnhūn kuàilè, bǎinián hǎohé. · joo nee-men shin-hwun kwigh-luh, buy-nyen how-huh', means: 'Happy wedding; may you be together always.' } },
      { phrase: { text: '这个问题，我想保密。', say: 'Zhège wèntí, wǒ xiǎng bǎomì. · juh-guh wun-tee, woh shyahng bow-mee', means: 'I would like to keep that private.' } },
      { speak: { text: '哪里哪里，您过奖了。', say: 'Nǎli nǎli, nín guòjiǎng le. · nah-lee nah-lee, neen gwoh-jyahng luh', means: 'Oh no, you flatter me.' } },
      { speak: { text: '一点儿小心意，请收下。', say: 'Yìdiǎnr xiǎo xīnyì, qǐng shōuxià. · ee-dyar shyow shin-ee, ching shoh-shyah', means: 'A small token; please accept it.' } },
      { speak: { text: '祝你们新婚快乐，百年好合。', say: 'Zhù nǐmen xīnhūn kuàilè, bǎinián hǎohé. · joo nee-men shin-hwun kwigh-luh, buy-nyen how-huh', means: 'Happy wedding; may you be together always.' } },
      { translate: { ask: 'Type in pinyin: A small token; please accept it.', accept: ['Yìdiǎnr xiǎo xīnyì, qǐng shōuxià.', 'Yìdiǎn xiǎo xīnyì, qǐng shōuxià.', 'Xiǎo xīnyì, qǐng shōuxià.', '一点儿小心意，请收下', '一点小心意，请收下', '小心意，请收下'], hint: '“A little”, “small”, “token”, then “please accept”' } },
      { translate: { ask: 'Type in pinyin: Happy wedding.', accept: ['Xīnhūn kuàilè.', 'Zhù nǐmen xīnhūn kuàilè.', '新婚快乐', '祝你们新婚快乐'], hint: '“New” + “marriage”, then “happy”' } },
      { listen: { text: '太贵重了，我不能收。', ask: 'What does she think of the gift?', replies: ['It is too valuable to accept', 'It is a fine joke', 'It is the wrong color'], right: 0, why: 'Tài guìzhòng le, wǒ bù néng shōu. 贵重 means valuable, and she politely declines a gift she thinks is too big.' } },
      { listen: { text: '哪里，我还差得远呢。', ask: 'What is she doing?', replies: ['Refusing a gift', 'Answering a compliment modestly', 'Asking the way'], right: 1, why: 'Nǎli, wǒ hái chà de yuǎn ne. This is a modest answer: I still have a long way to go.' } },
      { note: { prompt: 'Write your own checklist for choosing a gift or an amount, and one line you would say when you hand it over.', example: 'Sound? Four? White? Too lavish? Then: 一点儿小心意，请收下。' } },
      { pause: PAUSE },
    ],
    recap: [
      'Answer a compliment with one modest line, a thanks and a kind word back: 哪里哪里，您过奖了，谢谢！',
      'Giving: 一点儿小心意，请收下, two hands. Receiving: a polite first refusal, then thanks. Open the gift later.',
      'Red envelope amounts: 66, 88, 200, 600 and 800 are loved; avoid any 4 and 250. Match the gift to your closeness, and keep business gifts modest.',
      'A personal question is often care. Smile and answer lightly, or say 我想保密. Ask yourself the four gift questions: sound, four, white, too lavish.',
    ],
    words: [
      { term: '心意 (xīnyì)', means: 'kind thought, token of regard', say: 'shin-ee' },
      { term: '收下 (shōuxià)', means: 'to accept, to take', say: 'shoh-shyah' },
      { term: '贵重 (guìzhòng)', means: 'valuable, costly', say: 'gway-johng' },
      { term: '保密 (bǎomì)', means: 'to keep secret, private', say: 'bow-mee' },
      { term: '新婚快乐 (xīnhūn kuàilè)', means: 'happy wedding', say: 'shin-hwun kwigh-luh' },
      { term: '百年好合 (bǎinián hǎohé)', means: 'may you be together a hundred years', say: 'buy-nyen how-huh' },
      { term: '过奖 (guòjiǎng)', means: 'to praise too much', say: 'gwoh-jyahng' },
      { term: '礼物 (lǐwù)', means: 'gift, present', say: 'lee-woo' },
      { term: '祝 (zhù)', means: 'to wish', say: 'joo' },
      { term: '红包 (hóngbāo)', means: 'red envelope', say: 'hohng-bow' },
    ],
    homework: {
      deed: 'Make a gift and red-envelope guide for three occasions',
      how: '1) Choose three occasions: a wedding, a visit to a host’s home, a new baby. 2) For each, write a gift you could give, one thing you would avoid and why, and an envelope amount if it fits. 3) Write in Chinese the sentence you would say when handing it over. 4) Ask a Chinese-speaking friend, tutor or classmate, if you can, whether it sounds right. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chin302-9',
    title: 'Welcoming a visitor: introductions and business cards',
    minutes: 14,
    goals: [
      'Greet and introduce people in the right order at a business visit',
      'Give and receive a business card, 名片, the proper way',
      'Make small talk and follow up with a short message',
    ],
    steps: [
      {
        say: 'Unit 3 is the working world. Each lesson is one real case, with the tools and the manners of the job. Today, a visitor arrives at your office.',
        board: {
          title: 'On the job: a visitor',
          lines: [
            'the case: a client from China visits',
            'greet · introduce · cards',
            'small talk · tea',
            'a short follow-up message',
          ],
        },
      },
      { say: 'The case. You work at a small company. Ms. Zhao, a purchasing manager, and her assistant come at ten. Your boss, Mr. Wang, joins.' },
      {
        say: 'Greet them at the door. Smile, give a light handshake, and let the senior guest offer her hand first. Say 欢迎 and use her title.',
        board: {
          title: 'The first minute',
          lines: [
            '欢迎，欢迎！ — welcome!',
            '赵经理，您好，我是小陈。',
            'Light handshake; a nod',
            'Her title first, then the name of the rest',
          ],
        },
      },
      { say: 'Next, introduce people. Customs vary, but a safe rule is to present your own side to the guest, your boss first, with titles. 我来介绍一下，这位是我们的王总.' },
      {
        say: 'Now the card, 名片, míngpiàn. Hold it in both hands, writing toward the receiver. Take theirs in both hands too, and read it before you put it away.',
        board: {
          title: 'The business card',
          lines: [
            'Give and take with both hands',
            'Read it; say the name and title',
            'Set it on the table in front of you',
            'Never write on it or sit on it',
          ],
        },
      },
      { say: 'A card is a person. A back pocket, or a note written on it in front of the owner, can offend. Use a small holder or the table in front of you.' },
      {
        say: 'With the card come set phrases. 这是我的名片，请多关照: here is my card, I look forward to working with you. 幸会 and 久仰大名 greet someone you have long heard of.',
        board: {
          title: 'Words with a card',
          lines: [
            '这是我的名片，请多关照。',
            '幸会，幸会。 — pleased to meet you',
            '久仰大名。 — I have long heard of you',
            '请多指教。 — please advise me',
          ],
        },
      },
      {
        check: {
          ask: 'Ms. Zhao hands you her card with both hands. What is best?',
          replies: ['Put it in your back pocket', 'Take it with both hands, read it, and set it in front of you', 'Write her number on it', 'Hold it in one hand while you shake hands'],
          right: 1,
          why: 'Both hands and a moment to read show respect. A back pocket or writing on it is careless, and one hand is too casual.',
        },
      },
      { say: 'Small talk comes first. 路上还顺利吗？ asks if the trip was smooth. 第一次来吗？ asks if it is her first visit. Travel, food and weather are safe.' },
      { say: 'Leave politics, salaries and sensitive topics alone until you know the person. Let the guest steer. Offer tea or water: 您喝茶还是喝水？' },
      {
        say: 'A tool for after the visit: the follow-up message. It thanks, recalls one detail and names the next step. Send it the same day.',
        board: {
          title: 'A follow-up message',
          lines: [
            '赵经理，您好！',
            '很高兴今天见到您，谢谢您来访。',
            '会议资料已发到您的邮箱。',
            '期待下次见面。 小陈',
          ],
        },
      },
      { say: 'One ethics point. A card holds a person’s details: do not post or pass it on. Ask before you add someone: 方便加个微信吗？ No is fine.' },
      {
        check: {
          ask: 'You want to stay in touch with Ms. Zhao on WeChat. What do you say?',
          replies: ['给我你的微信！', '方便加个微信吗？', '我加你了，你通过吧。', '我看你的名片，就加了。'],
          right: 1,
          why: '方便…吗 asks if it is convenient and lets her say no. The others demand, or add her without asking.',
        },
      },
      { say: 'Mrs. Qiu will be your visiting manager today. Walk through the visit: greet, introduce, exchange cards, small talk and ask to stay in touch.' },
      {
        lab: {
          title: 'The visit from Ms. Zhao',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu plays Ms. Zhao and steps in smiling. “您好，我是赵静。” Hello, I am Zhao Jing.',
          steps: [
            {
              do: 'Greet her',
              ask: 'Which greeting is best at the door?',
              replies: ['赵经理，欢迎，欢迎！路上还顺利吗？', '你是赵静？进来吧。', '哈喽，你好！'],
              right: 0,
              why: 'Her title, a welcome and a question about the trip. The others are blunt or too casual.',
            },
            { do: 'She hands you her card', see: 'She holds it out in both hands, writing toward you. You take it with both hands, read “赵静 采购经理” and say her name and title.' },
            {
              do: 'Introduce your boss',
              ask: 'Mr. Wang is your boss. What do you say?',
              replies: ['王总，这是赵经理。', '赵经理，我来介绍一下，这位是我们的王总。', '这是我老板，你们认识吧。'],
              right: 1,
              why: 'Present your own side to the guest, your boss first, with titles. The others skip the polite frame and the titles.',
            },
            {
              do: 'Offer a drink',
              ask: 'Which offer is best?',
              replies: ['您喝茶还是喝水？', '喝茶。', '你要什么？快说。'],
              right: 0,
              why: 'It offers a real choice and uses 您. The others order or command.',
            },
            {
              do: 'Ask to stay in touch',
              ask: 'At the end, how do you ask to add her on WeChat?',
              replies: ['我加你，你通过吧。', '赵经理，方便加个微信吗？', '给我你的微信号码。'],
              right: 1,
              why: '方便加个微信吗？ is polite and lets her say no. The others add or demand without asking.',
            },
          ],
          record: 'Write the six steps of a visit in order, in your own words, with one Chinese phrase for each.',
          after: 'Greet, introduce, cards, small talk, tea, a polite ask. That is a visit a client remembers.',
        },
      },
      { phrase: { text: '欢迎，欢迎！路上还顺利吗？', say: 'Huānyíng, huānyíng! Lùshang hái shùnlì ma? · hwahn-ying hwahn-ying! loo-shahng high shwun-lee mah', means: 'Welcome! Was the trip smooth?' } },
      { phrase: { text: '这是我的名片，请多关照。', say: 'Zhè shì wǒ de míngpiàn, qǐng duō guānzhào. · juh shrr woh duh ming-pyen, ching dwoh gwahn-jow', means: 'Here is my card; I look forward to working with you.' } },
      { phrase: { text: '幸会幸会，久仰大名。', say: 'Xìnghuì xìnghuì, jiǔyǎng dàmíng. · shing-hway shing-hway, jyoh-yahng dah-ming', means: 'Pleased to meet you; I have long heard of you.' } },
      { phrase: { text: '我来介绍一下，这位是王总。', say: 'Wǒ lái jièshào yíxià, zhè wèi shì Wáng zǒng. · woh lye jyeh-show ee-shyah, juh way shrr wahng dzohng', means: 'Let me introduce Manager Wang.' } },
      { phrase: { text: '方便加个微信吗？', say: 'Fāngbiàn jiā ge Wēixìn ma? · fahng-byen jyah guh way-shin mah', means: 'Is it convenient to add you on WeChat?' } },
      { speak: { text: '这是我的名片，请多关照。', say: 'Zhè shì wǒ de míngpiàn, qǐng duō guānzhào. · juh shrr woh duh ming-pyen, ching dwoh gwahn-jow', means: 'Here is my card; I look forward to working with you.' } },
      { speak: { text: '我来介绍一下，这位是王总。', say: 'Wǒ lái jièshào yíxià, zhè wèi shì Wáng zǒng. · woh lye jyeh-show ee-shyah, juh way shrr wahng dzohng', means: 'Let me introduce Manager Wang.' } },
      { speak: { text: '方便加个微信吗？', say: 'Fāngbiàn jiā ge Wēixìn ma? · fahng-byen jyah guh way-shin mah', means: 'Is it convenient to add you on WeChat?' } },
      { translate: { ask: 'Type in pinyin: Let me introduce Manager Wang.', accept: ['Wǒ lái jièshào yíxià, zhè wèi shì Wáng zǒng.', 'Wǒ lái jièshào yíxià, zhè shì Wáng zǒng.', 'Zhè wèi shì Wáng zǒng.', '我来介绍一下，这位是王总', '我来介绍一下这位是王总', '这位是王总'], hint: '“I come to introduce a little”, then “this person is Manager Wang”' } },
      { translate: { ask: 'Type in pinyin: Pleased to meet you.', accept: ['Xìnghuì.', 'Xìnghuì xìnghuì.', 'Xìnghuì, xìnghuì.', '幸会', '幸会幸会', '幸会，幸会'], hint: 'A two-syllable greeting for a first meeting' } },
      { listen: { text: '欢迎光临，请这边走。', ask: 'What is she doing?', replies: ['Welcoming you and showing the way', 'Saying goodbye', 'Asking for a card'], right: 0, why: 'Huānyíng guānglín, qǐng zhèbiān zǒu. 欢迎 is welcome, and 请这边走 is please come this way.' } },
      { listen: { text: '久仰大名，今天终于见到您了。', ask: 'What does he mean?', replies: ['He is sorry to be late', 'He has long heard of you and is glad to meet', 'He wants to buy something'], right: 1, why: 'Jiǔyǎng dàmíng, jīntiān zhōngyú jiàndào nín le. 久仰 says he has long admired you, and 终于 means at last.' } },
      { note: { prompt: 'Write the order of a first meeting with a visitor, then a one-line follow-up in Chinese.', example: 'Greet → introduce → cards → small talk → tea. Follow-up: 赵经理，谢谢您来访。' } },
      { pause: PAUSE },
    ],
    recap: [
      'Greet at the door with 欢迎, a light handshake and the guest’s title. Present your own side to the guest, your boss first, with titles.',
      'Give and take a 名片 with both hands, read it, say the name and title, and set it on the table. Never write on it or pocket it at once.',
      'Open with small talk about the trip, food or the weather, and offer tea. Avoid politics and money. Ask before adding someone on WeChat.',
      'Send a short follow-up the same day: thanks, one detail and the next step. Treat a card’s details as private.',
    ],
    words: [
      { term: '名片 (míngpiàn)', means: 'business card', say: 'ming-pyen' },
      { term: '关照 (guānzhào)', means: 'care, to look after', say: 'gwahn-jow' },
      { term: '幸会 (xìnghuì)', means: 'pleased to meet you', say: 'shing-hway' },
      { term: '久仰 (jiǔyǎng)', means: 'I have long admired you', say: 'jyoh-yahng' },
      { term: '介绍 (jièshào)', means: 'to introduce', say: 'jyeh-show' },
      { term: '顺利 (shùnlì)', means: 'smooth, without trouble', say: 'shwun-lee' },
      { term: '微信 (Wēixìn)', means: 'WeChat', say: 'way-shin' },
      { term: '握手 (wòshǒu)', means: 'to shake hands', say: 'woh-shoh' },
      { term: '会议 (huìyì)', means: 'meeting', say: 'hway-ee' },
      { term: '欢迎光临 (huānyíng guānglín)', means: 'welcome (to a shop or place)', say: 'hwahn-ying gwahng-lin' },
    ],
    homework: {
      deed: 'Make your own card and a one-minute Chinese self-introduction',
      how: '1) Make a simple card on paper or in a free design or word-processing tool: your name, “student” or your real role, and an email you are happy to share. 2) Write a one-minute introduction in Chinese: greeting, name, what you do, 请多关照. 3) Practice handing the card over with both hands to a family member. 4) Record the introduction on your phone. Keep the card and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chin302-10',
    title: 'Hosting a business meal: invitation, booking and thanks',
    minutes: 14,
    goals: [
      'Invite, book and host a meal for a visiting client',
      'Seat and serve the guest of honor and run the toasts',
      'Thank your guest in writing and respect gift and meal rules',
    ],
    steps: [
      {
        say: 'Your visitor liked the meeting. Now your boss asks you to host a lunch for Ms. Zhao and two colleagues. You will invite, book, host and say thanks.',
        board: {
          title: 'On the job: a business lunch',
          lines: [
            '1  invite by message',
            '2  book the table or room',
            '3  seat · serve · toast',
            '4  thank-you the next day',
          ],
        },
      },
      {
        say: 'Step one, the invitation. Give the date, time, place and number of people, and leave her a way out. 不知您是否方便 means “I do not know if it suits you.”',
        board: {
          title: 'The invitation',
          lines: [
            '赵经理，您好！',
            '想邀请您和同事周五中午12点',
            '在“南园”共进午餐，',
            '不知您是否方便？ 小陈',
          ],
        },
      },
      { say: 'The way out matters. If she cannot come she can say so without losing face. Confirm the day before: 明天中午12点，期待见到您。 A short, warm reminder helps.' },
      {
        say: 'Step two, booking. Call or use the restaurant’s booking page. Give the day, time and number. Ask for a private room, 包间, bāojiān, for a quiet talk.',
        board: {
          title: 'Booking',
          lines: [
            '订位 dìngwèi — to book',
            '周五中午，六个人',
            '有包间吗？ — a private room?',
            'Ask about allergies and set menus',
          ],
        },
      },
      {
        say: 'Step three, seating. Offer the guest of honor, 主宾, zhǔbīn, the best seat: 请上座. Which seat varies, so ask the staff. Serve her first.',
      },
      {
        check: {
          ask: 'Which invitation gives the guest the most graceful way out?',
          replies: ['周五中午，你来。', '周五中午12点，您必须来。', '想邀请您周五中午吃个饭，不知您是否方便？', '你来不来？快回复。'],
          right: 2,
          why: '想邀请 and 不知您是否方便 are polite and let her decline. The others order her to come.',
        },
      },
      { say: 'As host, speak first. A welcome toast has three parts: thanks for coming, a warm word about your work together, and a wish. Keep it short.' },
      { say: 'Many hosts talk about family, travel and food first, and business after a few dishes. Let the guest’s pace guide you. Rushing the deal feels pushy.' },
      {
        say: 'Two rules of ethics. First, never pressure anyone to drink, and never count anyone’s cups. Tea is always fine. Make it easy to say no.',
      },
      {
        say: 'Second, meals and gifts have rules. Many companies limit them, and a guest from a government body may be barred from accepting. Ask compliance first.',
        board: {
          title: 'Meals and gifts: rules first',
          lines: [
            'Check your company’s gift and meal policy',
            'A guest may be barred from accepting',
            'Government officials: ask compliance first',
            'Keep it modest; keep the receipt',
          ],
        },
      },
      { say: 'If your company pays, follow its expense rules: keep the receipt, 发票, fāpiào, and note who came. Honest records build trust anywhere.' },
      {
        say: 'Step four, thanks the next day. Thank her for coming, 赏光, name one good moment and look ahead. A short message is enough.',
        board: {
          title: 'The thank-you message',
          lines: [
            '赵经理，您好！',
            '昨天谢谢您赏光，',
            '听您讲上海的故事很有意思。',
            '期待下次合作。 小陈',
          ],
        },
      },
      {
        check: {
          ask: 'A guest says her company forbids her from accepting gifts. What should you say?',
          replies: ['那你偷偷拿吧。', '没关系，我理解，谢谢您告诉我。', '你不收就是不给面子。', '那我寄到你家。'],
          right: 1,
          why: 'Understand and thank her: she trusted you with a real limit. Pressing her, or sending the gift to her home, ignores the rule.',
        },
      },
      { say: 'Mrs. Qiu will play Ms. Zhao and the waiter in turn. Book, host, handle the awkward moment and say thanks. Take your time with each step.' },
      {
        lab: {
          title: 'The lunch for Ms. Zhao',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu plays the restaurant host first. “您好，请问几位？” Hello, how many people?',
          steps: [
            {
              do: 'Book the table',
              ask: 'What do you say to book it?',
              replies: ['我想订周五中午六个人的位子，有包间吗？', '给我一张桌子。', '你们周五有人吗？'],
              right: 0,
              why: 'It gives the day, the time and the number, and asks for a room. The others do not say what you need.',
            },
            {
              do: 'Seat the guest of honor',
              ask: 'Ms. Zhao arrives. What do you say?',
              replies: ['你随便坐。', '赵经理，请上座，您是今天的主宾。', '我坐这儿，你坐那儿。'],
              right: 1,
              why: '请上座 and 主宾 honor her. A guest of honor should not have to choose, and orders are not hospitality.',
            },
            { do: 'The tea is poured', see: 'You pour for her first, then the others, and yours last. Ms. Zhao taps two bent fingers on the table to say thanks.' },
            {
              do: 'She turns down a drink',
              ask: 'She says 我不喝酒，喝茶就行. How do you reply?',
              replies: ['不行，你一定要喝。', '好的，那我们都喝茶，随意。', '那我一个人喝。'],
              right: 1,
              why: 'Accept it gracefully and join her in tea. Pressure turns hosting into pushing.',
            },
            {
              do: 'The next morning',
              ask: 'Which message best thanks her?',
              replies: ['昨天吃得怎么样？', '昨天谢谢您赏光，期待下次合作。', '你还欠我一顿饭。'],
              right: 1,
              why: 'It thanks her for coming and looks ahead. The others ask for a review or hint at a debt.',
            },
          ],
          record: 'Write a three-sentence invitation in Chinese, with a way out and the time, place and number of people.',
          after: 'Invite, book, seat, host, thank. You have run the whole meal like a professional.',
        },
      },
      { phrase: { text: '想请您周五中午吃个饭，方便吗？', say: 'Xiǎng qǐng nín zhōuwǔ zhōngwǔ chī ge fàn, fāngbiàn ma?', means: 'I would like to invite you to lunch Friday. Convenient?' } },
      { phrase: { text: '我想订周五中午六个人的位子。', say: 'Wǒ xiǎng dìng zhōuwǔ zhōngwǔ liù ge rén de wèizi.', means: 'I would like to book a table for six, Friday noon.' } },
      { phrase: { text: '请上座，您是今天的主宾。', say: 'Qǐng shàngzuò, nín shì jīntiān de zhǔbīn. · ching shahng-dzwoh, neen shrr jin-tyen duh joo-bin', means: 'Please take the seat of honor; you are our guest of honor.' } },
      { phrase: { text: '谢谢您赏光，吃得开心吗？', say: 'Xièxie nín shǎngguāng, chī de kāixīn ma? · shyeh-shyeh neen shahng-gwahng, chrr duh kigh-shin mah', means: 'Thank you for coming. Did you enjoy the meal?' } },
      { phrase: { text: '昨天谢谢您，期待下次合作。', say: 'Zuótiān xièxie nín, qīdài xià cì hézuò. · dzwoh-tyen shyeh-shyeh neen, chee-dye shyah tsuh huh-dzwoh', means: 'Thank you for yesterday; I look forward to working together again.' } },
      { speak: { text: '想请您周五中午吃个饭，方便吗？', say: 'Xiǎng qǐng nín zhōuwǔ zhōngwǔ chī ge fàn, fāngbiàn ma?', means: 'I would like to invite you to lunch Friday. Convenient?' } },
      { speak: { text: '请上座，您是今天的主宾。', say: 'Qǐng shàngzuò, nín shì jīntiān de zhǔbīn. · ching shahng-dzwoh, neen shrr jin-tyen duh joo-bin', means: 'Please take the seat of honor; you are our guest of honor.' } },
      { speak: { text: '昨天谢谢您，期待下次合作。', say: 'Zuótiān xièxie nín, qīdài xià cì hézuò. · dzwoh-tyen shyeh-shyeh neen, chee-dye shyah tsuh huh-dzwoh', means: 'Thank you for yesterday; I look forward to working together again.' } },
      { translate: { ask: 'Type in pinyin: I would like to book a table for six.', accept: ['Wǒ xiǎng dìng liù ge rén de wèizi.', 'Wǒ xiǎng dìng liù wèi.', 'Wǒ xiǎng dìng yì zhāng liù ge rén de zhuōzi.', '我想订六个人的位子', '我想订六位', '我想订一张六个人的桌子'], hint: '“I want to book”, then “six people’s seats”' } },
      { translate: { ask: 'Type in pinyin: Thank you for coming.', accept: ['Xièxie nín shǎngguāng.', 'Xièxie nín lái.', 'Xièxie nín de shǎngguāng.', '谢谢您赏光', '谢谢您来', '谢谢您的赏光'], hint: '“Thank you” + “honoring us with your presence”' } },
      { listen: { text: '周五中午六个人，请问有包间吗？', ask: 'What is the caller asking?', replies: ['Whether a private room is free for six on Friday noon', 'How much lunch costs', 'Where the restaurant is'], right: 0, why: 'Zhōuwǔ zhōngwǔ liù ge rén, qǐngwèn yǒu bāojiān ma? She gives the day and number and asks about a private room.' } },
      { listen: { text: '我们公司有规定，不能收礼物，实在不好意思。', ask: 'What is the guest saying?', replies: ['She loves gifts', 'Her company does not let her accept gifts', 'She forgot the gift'], right: 1, why: 'Wǒmen gōngsī yǒu guīdìng, bù néng shōu lǐwù. 规定 is a rule. She politely explains a real limit.' } },
      { explain: { ask: 'In your own words, why leave a guest “a way out” when you invite her?', look: ['decline', 'face', 'polite', 'pressure'], model: 'A way out, like 不知您是否方便, lets her say no without losing face. It makes the invitation a gift, not a demand.' } },
      { pause: PAUSE },
    ],
    recap: [
      'An invitation gives date, time, place and number of people, and leaves a way out: 不知您是否方便？ Confirm the day before.',
      'Book with the day, time and number, ask for a 包间 if you want quiet. Seat the 主宾 in the seat of honor and serve her first.',
      'Never pressure a guest to drink. Check meal and gift rules, since a guest may be barred from accepting, and ask compliance about officials.',
      'Keep the receipt and honest records. Send a short thank-you the next day: 谢谢您赏光，期待下次合作.',
    ],
    words: [
      { term: '邀请 (yāoqǐng)', means: 'to invite; an invitation', say: 'yow-ching' },
      { term: '订位 (dìngwèi)', means: 'to book a table', say: 'ding-way' },
      { term: '包间 (bāojiān)', means: 'private room (restaurant)', say: 'bow-jyen' },
      { term: '主宾 (zhǔbīn)', means: 'guest of honor', say: 'joo-bin' },
      { term: '赏光 (shǎngguāng)', means: 'to honor with your presence', say: 'shahng-gwahng' },
      { term: '期待 (qīdài)', means: 'to look forward to', say: 'chee-dye' },
      { term: '合作 (hézuò)', means: 'cooperation, to work together', say: 'huh-dzwoh' },
      { term: '规定 (guīdìng)', means: 'rule, regulation', say: 'gway-ding' },
      { term: '发票 (fāpiào)', means: 'receipt, invoice', say: 'fah-pyow' },
      { term: '报销 (bàoxiāo)', means: 'to claim back expenses', say: 'bow-shyow' },
    ],
    homework: {
      deed: 'Write a Chinese invitation and thank-you pair, and send one in real life',
      how: '1) Pick a real person you would like to thank or meet: a friend, a tutor, a classmate. 2) Write an invitation in Chinese with the day, time, place and a way out. 3) Write the thank-you message you would send afterward. 4) Send the invitation to a Chinese-speaking friend or tutor if you can; otherwise read both aloud. Keep the messages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chin302-11',
    title: 'Messages at work: WeChat, email and 辛苦了',
    minutes: 14,
    goals: [
      'Choose between WeChat and email and write each with the right tone',
      'Confirm times and tasks clearly, including the time zone',
      'Use 收到, 辛苦了 and a short status report correctly',
    ],
    steps: [
      {
        say: 'Today the visitor is gone and the work is in messages. Manager Sun in Shanghai writes, and you answer. Short, clear and kind is the skill.',
        board: {
          title: 'On the job: messages',
          lines: [
            'the case: Manager Sun asks for slides',
            'WeChat or email?',
            'confirming a time · the time zone',
            '收到 · 辛苦了 · a status line',
          ],
        },
      },
      { say: 'The case. Manager Sun asks for the slides by Thursday and a time for a call. Your tool and your tone tell him how seriously you take it.' },
      {
        say: 'WeChat is for quick things: yes, no, a question. Email is for formal items, files and records. A Chinese email has a greeting, a body, a closing.',
        board: {
          title: 'A work email',
          lines: [
            '孙经理，您好！',
            '附件是本周的会议资料，请查收。',
            '如有问题，请随时告诉我。',
            '谢谢！ 小陈',
          ],
        },
      },
      { say: 'For a very formal letter, open with 尊敬的孙经理, respected Manager Sun. Normally 孙经理，您好 is fine. Close with 谢谢, 祝好 or, formally, 此致敬礼.' },
      {
        say: 'Chat words keep things moving. 收到 means received. 好的 means OK. 没问题 means no problem. 请稍等 means one moment. 麻烦您 and 您看 are your polite helpers.',
        board: {
          title: 'Chat words',
          lines: [
            '收到 — received',
            '好的 · 没问题 — OK · no problem',
            '请稍等 — one moment',
            '麻烦您…… · 您看……可以吗？',
          ],
        },
      },
      { say: '辛苦了, xīnkǔ le, thanks someone for their effort. It is warm among colleagues and from a leader. To someone much senior, 谢谢您 or 麻烦您了 is safer.' },
      {
        say: 'Time zones. All of China officially keeps 北京时间, Beijing time, UTC+8, with no daylight saving. Always write the date and the zone so nobody guesses.',
        board: {
          title: 'Dates and times',
          lines: [
            '4月10日（周四）',
            '北京时间 下午3点',
            'month before day: 4月10日',
            'Always name the time zone',
          ],
        },
      },
      {
        check: {
          ask: 'You propose a call to Manager Sun. Which message is clearest?',
          replies: ['下周三下午有空吗？', '我们约周三下午3点，您看可以吗？', '周三，3点。', '看你方便。'],
          right: 1,
          why: 'It names the day and time and asks him to agree. Best of all, add 北京时间. The others leave something unclear.',
        },
      },
      { say: 'Good chat manners. One topic per message. Reply within a working day, even with 收到. Do not tag everyone for a small thing. Answer text with text.' },
      { say: 'Privacy matters. Do not forward a group chat or share a screenshot without asking. Follow your company’s rules on which apps may hold work files.' },
      {
        say: 'Last, the status report. After work, send three lines: what is done, what is next and what you need from him. A manager far away can then act at once.',
        board: {
          title: 'A three-line status',
          lines: [
            '已完成：幻灯片第一版',
            '下一步：周四前修改',
            '需要您确认：封面的标题',
          ],
        },
      },
      { say: 'A translation app can help you read, but check names, numbers and dates yourself. For contracts and legal text, hire a professional translator.' },
      {
        check: {
          ask: 'Manager Sun sends the file you needed. What is the best quick reply?',
          replies: ['辛苦了，孙经理。', '收到，谢谢您！', '你发错了。', '好吧。'],
          right: 1,
          why: '收到 confirms receipt, and thanks closes it politely. 辛苦了 to a manager is less safe, and 好吧 sounds reluctant.',
        },
      },
      { say: 'The newspaper board holds four messages for you to answer, as they would appear on a screen. Read each and choose the best reply.' },
      {
        lab: {
          title: 'Four messages on the board',
          at: 2,
          intro: 'Come to the newspaper board. Old Zhang has pinned up four messages. “请选一个合适的回复。” Please pick the right reply.',
          steps: [
            {
              do: 'Message 1: 请周四中午前发幻灯片。',
              ask: 'Manager Sun asks for the slides by Thursday noon. What do you reply?',
              replies: ['收到，我周四中午前发给您。', '好吧。', '为什么这么急？'],
              right: 0,
              why: '收到 and the deadline repeated show you understood. 好吧 sounds reluctant and the last one challenges him.',
            },
            {
              do: 'Message 2: 我们几点开会？',
              ask: 'A colleague in Beijing asks when the call is. What is clearest?',
              replies: ['下午3点。', '周四下午3点，北京时间。', '一会儿。'],
              right: 1,
              why: 'It names the day, the hour and the time zone. Without the zone, people in two countries may miss the call.',
            },
            {
              do: 'Message 3: 大家辛苦了！',
              ask: 'Your team lead thanks everyone. What fits you?',
              replies: ['谢谢，不辛苦！', '你更辛苦。', '哼。'],
              right: 0,
              why: '谢谢，不辛苦 receives the thanks warmly and modestly. The other two do not fit the moment.',
            },
            {
              do: 'Message 4: a group chat screenshot',
              ask: 'A colleague asks you to share the group chat screenshot with a client. What do you do?',
              replies: ['Send it at once', 'Ask the group’s members and check the company rule first', 'Post it publicly'],
              right: 1,
              why: 'A group chat belongs to everyone in it. Ask first and check the rules before you share it.',
            },
          ],
          record: 'Write three short messages in Chinese: one chat confirmation, one email opening and one status line.',
          after: 'Clear, short and kind, with the time zone named. Your manager in Shanghai can plan around you.',
        },
      },
      { phrase: { text: '收到，我周四中午前发给您。', say: 'Shōudào, wǒ zhōusì zhōngwǔ qián fā gěi nín. · shoh-dow, woh joh-sih johng-woo chyen fah gay neen', means: 'Received. I will send it before noon on Thursday.' } },
      { phrase: { text: '北京时间下午三点，您看可以吗？', say: 'Běijīng shíjiān xiàwǔ sān diǎn, nín kàn kěyǐ ma?', means: 'Three p.m. Beijing time. Is that OK?' } },
      { phrase: { text: '请您看一下，有问题告诉我。', say: 'Qǐng nín kàn yíxià, yǒu wèntí gàosu wǒ. · ching neen kahn ee-shyah, yoh wun-tee gow-soo woh', means: 'Please take a look; tell me if anything is wrong.' } },
      { phrase: { text: '大家辛苦了，谢谢！', say: 'Dàjiā xīnkǔ le, xièxie! · dah-jyah shin-koo luh, shyeh-shyeh', means: 'Thank you all for your hard work!' } },
      { phrase: { text: '已经完成了，请您确认。', say: 'Yǐjīng wánchéng le, qǐng nín quèrèn. · ee-jing wahn-chung luh, ching neen chweh-ren', means: 'It is done; please confirm.' } },
      { speak: { text: '收到，我周四中午前发给您。', say: 'Shōudào, wǒ zhōusì zhōngwǔ qián fā gěi nín. · shoh-dow, woh joh-sih johng-woo chyen fah gay neen', means: 'Received. I will send it before noon on Thursday.' } },
      { speak: { text: '北京时间下午三点，您看可以吗？', say: 'Běijīng shíjiān xiàwǔ sān diǎn, nín kàn kěyǐ ma?', means: 'Three p.m. Beijing time. Is that OK?' } },
      { speak: { text: '已经完成了，请您确认。', say: 'Yǐjīng wánchéng le, qǐng nín quèrèn. · ee-jing wahn-chung luh, ching neen chweh-ren', means: 'It is done; please confirm.' } },
      { translate: { ask: 'Type in pinyin: Received. Thank you.', accept: ['Shōudào, xièxie.', 'Shōudào, xièxie nín.', 'Shōudào. Xièxie.', 'Shōudào, xièxie!', '收到，谢谢', '收到谢谢', '收到，谢谢您'], hint: 'The word for “received”, then thanks' } },
      { translate: { ask: 'Type in pinyin: Thanks for your hard work, everyone.', accept: ['Dàjiā xīnkǔ le, xièxie.', 'Dàjiā xīnkǔ le.', 'Dàjiā xīnkǔ le, xièxie!', '大家辛苦了', '大家辛苦了，谢谢'], hint: '“Everybody” + “hard work” + the particle 了' } },
      { listen: { text: '请问下周三下午方便开会吗？', ask: 'What is she asking?', replies: ['Whether next Wednesday afternoon suits a meeting', 'Where the meeting room is', 'How long the meeting lasts'], right: 0, why: 'Qǐngwèn xià zhōusān xiàwǔ fāngbiàn kāihuì ma? 下周三 is next Wednesday, and 方便 asks if it is convenient.' } },
      { listen: { text: '文件我已经发到您的邮箱了。', ask: 'What did he do?', replies: ['Sent the file by email', 'Lost the file', 'Asked for the file'], right: 0, why: 'Wénjiàn wǒ yǐjīng fā dào nín de yóuxiāng le. 邮箱 is the mailbox, so he sent it by email.' } },
      { note: { prompt: 'Write a three-line status in Chinese for something you finished this week: done, next, need.', example: '已完成：作业第一部分。下一步：周五写第二部分。需要您确认：题目。' } },
      { pause: PAUSE },
    ],
    recap: [
      'WeChat is for quick replies, email for files and formal items. An email has a greeting, a short body and a closing: 谢谢, 祝好 or 此致敬礼.',
      'Chat words: 收到 (received), 好的, 没问题, 请稍等, 麻烦您…, 您看…可以吗？ To someone much senior, 谢谢您 is safer than 辛苦了.',
      'China keeps one time, 北京时间 (UTC+8, no daylight saving). Write month before day and name the time zone: 4月10日（周四）下午3点（北京时间）.',
      'Send a three-line status (done, next, need). Do not share a group chat without asking, and use a professional for contracts.',
    ],
    words: [
      { term: '收到 (shōudào)', means: 'received', say: 'shoh-dow' },
      { term: '辛苦 (xīnkǔ)', means: 'hard work; to have worked hard', say: 'shin-koo' },
      { term: '确认 (quèrèn)', means: 'to confirm', say: 'chweh-ren' },
      { term: '邮箱 (yóuxiāng)', means: 'email inbox', say: 'yoh-shyahng' },
      { term: '附件 (fùjiàn)', means: 'attachment', say: 'foo-jyen' },
      { term: '北京时间 (Běijīng shíjiān)', means: 'Beijing time', say: 'bay-jing shrr-jyen' },
      { term: '文件 (wénjiàn)', means: 'file, document', say: 'wun-jyen' },
      { term: '修改 (xiūgǎi)', means: 'to revise, to edit', say: 'shyoh-guy' },
      { term: '约 (yuē)', means: 'to arrange, to make an appointment', say: 'yweh' },
      { term: '已经 (yǐjīng)', means: 'already', say: 'ee-jing' },
    ],
    homework: {
      deed: 'Write three work messages in Chinese and save them',
      how: '1) Write a chat reply that confirms a task and a deadline. 2) Write a short email with a greeting, one sentence, an attachment line and a closing. 3) Write a three-line status: done, next, need. 4) Add one line proposing a time with the date and 北京时间. Send one to a Chinese-speaking friend or tutor if you can. Keep all four.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chin302-12',
    title: 'Bad news and complaints: keeping face at work',
    minutes: 14,
    goals: [
      'Tell a client about a delay in four calm moves',
      'Answer an upset person without arguing or blaming',
      'Complain politely as a customer and know when to hire a professional',
    ],
    steps: [
      {
        say: 'Every job has a day when something goes wrong. How you tell the news decides whether trust survives. Today we say hard things kindly.',
        board: {
          title: 'On the job: bad news',
          lines: [
            'the case: a delivery will be late',
            'four moves: sorry · facts · fix · ask',
            'when the other side is upset',
            'a polite complaint as a customer',
          ],
        },
      },
      { say: 'The case. You promised Ms. Zhao a delivery Monday; it will arrive Wednesday. Tell her early and privately, by phone or direct message, not in a group.' },
      {
        say: 'Four moves. Apologize. State the facts and the new date. Offer a fix. Ask whether it works for her. Each move protects her face.',
        board: {
          title: 'Four moves',
          lines: [
            '1  实在抱歉 — a real apology',
            '2  the facts: 货周三到 — new date',
            '3  a fix: 我们会…',
            '4  ask: 您看这样可以吗？',
          ],
        },
      },
      { say: 'Give the real reason in one line, and do not blame a person or supplier by name. Never invent an excuse. A true reason and a new date are enough.' },
      {
        say: 'Useful apologies. 实在抱歉 is truly sorry. 给您添麻烦了 is sorry for the trouble. 对不起 is for serious faults. Match the apology to the problem.',
        board: {
          title: 'Apologies',
          lines: [
            '实在抱歉 shízài bàoqiàn — truly sorry',
            '给您添麻烦了 — sorry for the trouble',
            '我们会尽快处理 — we will fix it fast',
            '耽误您的时间了 — sorry to take your time',
          ],
        },
      },
      { say: 'Only promise what you control. Use 一定 only when it is truly up to you. For a delivery, 我们会尽量, we will try our best, is safer.' },
      {
        check: {
          ask: 'Your shipment is late. Which opening to the client is best?',
          replies: ['这不是我们的错，是工厂的错。', '货要晚两天到，没办法。', '赵经理，实在抱歉，货要晚两天到，周三上午送到。', '你们等一下吧。'],
          right: 2,
          why: 'It apologizes, gives the fact and the new date. The others blame someone, offer nothing or just ask her to wait.',
        },
      },
      {
        say: 'When she is upset, listen first. Do not argue. Say 我明白, I understand, and 您说得对 if it is true. Then act: 我们马上处理.',
        board: {
          title: 'When she is upset',
          lines: [
            'Listen; do not interrupt',
            '我明白，您说得对。',
            '我们马上处理。',
            'Never raise your voice',
          ],
        },
      },
      { say: 'After a call, send a short written follow-up with the facts and the new date. It protects both sides and shows you did what you said.' },
      {
        say: 'Now complaints as a customer. Speak to the waiter, not the whole room. State the facts and ask for a fix. 这道菜点了二十分钟了，能帮我们催一下吗？',
        board: {
          title: 'A polite complaint',
          lines: [
            '不好意思，……',
            'the fact: 这道菜点了二十分钟了',
            'the ask: 能帮我们催一下吗？',
            '催 cuī — to hurry along',
          ],
        },
      },
      { say: 'The face rule still holds. Correct in private, praise in public. Do not shame a waiter or a colleague in front of others, even when you are right.' },
      { say: 'Know your limits. For contracts, refunds, legal claims and payments, do not rely on your own Chinese. Hire a professional translator or lawyer.' },
      {
        check: {
          ask: 'Your dish has not come after twenty minutes. What is the best thing to say?',
          replies: ['你们太慢了！', '喂，我的菜呢？', '不好意思，我们的菜点了很久了，能帮我们催一下吗？', '我再也不来了。'],
          right: 2,
          why: 'It opens softly, states the fact and asks for a fix. The others accuse, shout or threaten to leave.',
        },
      },
      { say: 'Mrs. Qiu will play Ms. Zhao, who first takes the news well, then less well. Practice the four moves, and stay calm.' },
      {
        lab: {
          title: 'The late delivery call',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu answers as Ms. Zhao. “您好，我是赵静。” Hello, this is Zhao Jing.',
          steps: [
            {
              do: 'Open the call',
              ask: 'Which opening is best?',
              replies: ['赵经理，实在抱歉，货要晚两天到。', '赵经理，你的货出问题了。', '赵经理，是工厂的错。'],
              right: 0,
              why: 'A real apology and the plain fact. The others blame or hint with no detail.',
            },
            { do: 'She asks why', see: 'Ms. Zhao says: “怎么会晚呢？” How come it is late? Her voice is calm, but she waits for a reason.' },
            {
              do: 'Give a short reason',
              ask: 'What is the best answer?',
              replies: ['因为运输那边出了点儿问题，现在安排在周三上午送到。', '都是运输公司的错，我们没办法。', '不知道，你问别人吧。'],
              right: 0,
              why: 'A short true reason and the new date, with no 一定 you cannot back up. The others blame or give no help.',
            },
            { do: 'She grows upset', see: '“这对我们的计划影响很大！” This hits our plans hard! Her voice is sharp now. She wants you to hear her.' },
            {
              do: 'Answer her',
              ask: 'How do you respond?',
              replies: ['我明白，给您添麻烦了，我们马上处理。', '你别生气，这不是我的错。', '那你想怎么样？'],
              right: 0,
              why: 'Listen, show you understand and act. Telling her not to be angry, or asking what she wants, adds heat.',
            },
          ],
          record: 'Write the four moves of an apology in your own words, with one Chinese sentence for each.',
          after: 'Sorry, facts, fix, ask. When you do all four, even bad news can leave trust intact.',
        },
      },
      { phrase: { text: '赵经理，实在抱歉，货要晚两天到。', say: 'Zhào jīnglǐ, shízài bàoqiàn, huò yào wǎn liǎng tiān dào.', means: 'Manager Zhao, I am truly sorry; the goods will be two days late.' } },
      { phrase: { text: '给您添麻烦了，我们会尽快处理。', say: 'Gěi nín tiān máfan le, wǒmen huì jǐnkuài chǔlǐ.', means: 'Sorry for the trouble; we will deal with it quickly.' } },
      { phrase: { text: '周三上午送到，您看这样可以吗？', say: 'Zhōusān shàngwǔ sòngdào, nín kàn zhèyàng kěyǐ ma?', means: 'It will arrive Wednesday morning. Is that OK with you?' } },
      { phrase: { text: '我明白，我们马上解决。', say: 'Wǒ míngbai, wǒmen mǎshàng jiějué. · woh ming-bye, woh-men mah-shahng jyeh-jweh', means: 'I understand; we will resolve it at once.' } },
      { phrase: { text: '不好意思，能帮我们催一下菜吗？', say: 'Bù hǎo yìsi, néng bāng wǒmen cuī yíxià cài ma?', means: 'Excuse me, could you hurry our dish along?' } },
      { speak: { text: '赵经理，实在抱歉，货要晚两天到。', say: 'Zhào jīnglǐ, shízài bàoqiàn, huò yào wǎn liǎng tiān dào.', means: 'Manager Zhao, I am truly sorry; the goods will be two days late.' } },
      { speak: { text: '周三上午送到，您看这样可以吗？', say: 'Zhōusān shàngwǔ sòngdào, nín kàn zhèyàng kěyǐ ma?', means: 'It will arrive Wednesday morning. Is that OK with you?' } },
      { speak: { text: '不好意思，能帮我们催一下菜吗？', say: 'Bù hǎo yìsi, néng bāng wǒmen cuī yíxià cài ma?', means: 'Excuse me, could you hurry our dish along?' } },
      { translate: { ask: 'Type in pinyin: Sorry for the trouble.', accept: ['Gěi nín tiān máfan le.', 'Gěi nǐ tiān máfan le.', 'Tiān máfan le.', '给您添麻烦了', '给你添麻烦了', '添麻烦了'], hint: '“Give you” + “add” + “trouble” + 了' } },
      { translate: { ask: 'Type in pinyin: Is that OK with you?', accept: ['Nín kàn zhèyàng kěyǐ ma?', 'Nín kàn zhèyàng xíng ma?', 'Nǐ kàn zhèyàng kěyǐ ma?', '您看这样可以吗', '您看这样行吗', '你看这样可以吗'], hint: '“You look at it”, “this way”, “OK” + the question word' } },
      { listen: { text: '货为什么还没到？', ask: 'What does the customer want to know?', replies: ['Why the goods have not arrived', 'How much the goods cost', 'Who ordered the goods'], right: 0, why: 'Huò wèishénme hái méi dào? 货 is the goods, and 还没到 means not yet arrived.' } },
      { listen: { text: '没关系，请你们尽快安排。', ask: 'What is she saying?', replies: ['It is fine; please arrange it soon', 'She cancels the order', 'She wants a refund'], right: 0, why: 'Méi guānxi, qǐng nǐmen jǐnkuài ānpái. She accepts the delay and asks you to act soon.' } },
      { note: { prompt: 'Write the four moves of bad news in Chinese for a delay you might have to explain.', example: '实在抱歉，我的作业会晚一天。原因：……。周五交。您看可以吗？' } },
      { pause: PAUSE },
    ],
    recap: [
      'Bad news in four moves: 实在抱歉 (a real apology), the facts and a new date, a fix (我们会…), and 您看这样可以吗？ Tell her early and in private.',
      'Give one true, brief reason. Never invent an excuse or blame a person by name. Promise only what you control: 我们会尽量 is safer than 一定.',
      'When someone is upset, listen, say 我明白, and act: 我们马上处理. Do not argue, and send a short written follow-up afterward.',
      'As a customer, speak to the waiter, state the fact and ask for a fix. For contracts, refunds and legal matters, hire a professional.',
    ],
    words: [
      { term: '实在 (shízài)', means: 'really, truly', say: 'shrr-dzigh' },
      { term: '抱歉 (bàoqiàn)', means: 'sorry, apologetic', say: 'bow-chyen' },
      { term: '添麻烦 (tiān máfan)', means: 'to cause trouble', say: 'tyen mah-fahn' },
      { term: '尽快 (jǐnkuài)', means: 'as soon as possible', say: 'jin-kwigh' },
      { term: '处理 (chǔlǐ)', means: 'to handle, to deal with', say: 'choo-lee' },
      { term: '解决 (jiějué)', means: 'to resolve, to solve', say: 'jyeh-jweh' },
      { term: '催 (cuī)', means: 'to hurry someone along', say: 'tsway' },
      { term: '理解 (lǐjiě)', means: 'to understand, to empathize', say: 'lee-jyeh' },
      { term: '送到 (sòngdào)', means: 'to deliver, to arrive', say: 'sohng-dow' },
      { term: '货 (huò)', means: 'goods, merchandise', say: 'hwoh' },
    ],
    homework: {
      deed: 'Write and record an apology call and a follow-up for a pretend delay',
      how: '1) Invent a small delay: a late assignment, a late order, a missed appointment. 2) Write a short call script in Chinese using the four moves: apologize, facts and new date, fix, ask. 3) Write a three-line follow-up message with the same facts. 4) Record yourself reading the call script on your phone. Keep the script, the message and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chin302-13',
    title: 'Project: plan a hosting kit and a real conversation',
    minutes: 13,
    goals: [
      'Choose one real situation and one real person for your project',
      'Write a one-sentence goal, three checks and a four-sitting schedule',
      'Ask a person to help you practice, politely and safely',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. In four lessons you will build one real thing and keep it: a hosting kit in Chinese, used in a real talk with a real person.',
        board: {
          title: 'Your project',
          lines: [
            'a one-page hosting kit in Chinese',
            'used in a real 20–30 minute talk',
            '13 plan · 14 build · 15 improve · 16 show',
            'homework each time: that step, in real life',
          ],
        },
      },
      { say: 'The idea is simple. You will host a tea for a Chinese speaker, in person or by video.' },
      { say: 'You will use the manners from this class: prepare, try it in real life, then learn from it.' },
      {
        say: 'Step one is choosing. Pick one situation and one person: a tutor, an exchange partner, or a Chinese-speaking classmate or neighbor.',
        board: {
          title: 'Choose the situation',
          lines: [
            'a tutor on a tutoring site',
            'a language-exchange partner',
            'a Chinese-speaking classmate or friend',
            'a teacher who agrees to play the guest',
          ],
        },
      },
      { say: 'Sites like iTalki and Preply, and apps like HelloTalk and Tandem, are real ways to find a partner. Tutors charge; exchanges are usually free.' },
      {
        say: 'Keep it safe. Meet by video or in a public place. Share only a first name and an email you do not mind sharing. Never give your address.',
        board: {
          title: 'Safe practice',
          lines: [
            'Video call or a public place',
            'First name only; no home address',
            'Pay only through a tutoring site',
            'You may end the talk at any time',
          ],
        },
      },
      {
        check: {
          ask: 'You found a language partner online. Which first meeting is safest?',
          replies: ['At your home, alone', 'A video call from your own room, keeping details private', 'A trip to their city', 'A late-night meeting with a stranger'],
          right: 1,
          why: 'A video call lets you practice without giving away your address. Meeting at home or traveling to a stranger is not safe.',
        },
      },
      {
        say: 'Step two, define success. A good project has three checks you can answer yes or no to. A vague goal, like “get better,” cannot be checked.',
        board: {
          title: 'Three checks (an example)',
          lines: [
            '1  I used 您 and a title correctly',
            '2  I gave one kind no and one thanks',
            '3  I held the talk for 20 minutes',
          ],
        },
      },
      { say: 'Write your goal in one sentence. Example: “By Friday I will host a twenty-minute Chinese tea for my tutor, using five class phrases.”' },
      {
        say: 'Step three, a schedule. Four sittings of 15 to 45 minutes: plan, build, improve, then the talk. Put the dates on a calendar now.',
        board: {
          title: 'Four sittings',
          lines: [
            '13  plan, and ask your partner',
            '14  build the kit; record a practice',
            '15  get feedback; fix; record again',
            '16  hold the talk; finish; show it',
          ],
        },
      },
      {
        check: {
          ask: 'Which project goal can you check at the end?',
          replies: ['Be better at manners', 'Learn Chinese culture', 'Host one 20-minute Chinese tea and use five phrases from class', 'Try hard'],
          right: 2,
          why: 'It has a number, a length and a clear action. The others cannot be marked yes or no.',
        },
      },
      { say: 'Ask the person politely and give them a way out, as you learned for invitations. Say it is practice, how long, and when. Thank them either way.' },
      { say: 'If you cannot find a partner this week, book a tutor. A trial lesson is a real person: say “today I would like to practice manners.”' },
      { say: 'Mrs. Qiu will play a person you hope will help. Plan and ask. Watch for the safe choices and for the way out.' },
      {
        lab: {
          title: 'Planning with Mrs. Qiu',
          at: 0,
          intro: 'Come to the demonstration table. Four cards lie there, each a choice for your project. Mrs. Qiu says: “请选一个好的计划。”',
          steps: [
            {
              do: 'Card 1: the goal',
              ask: 'Which goal is the best project goal?',
              replies: ['Practice more', 'Host a 20-minute tea and use five class phrases', 'Know all of Chinese culture'],
              right: 1,
              why: 'It names an action, a length and a count. The others are vague.',
            },
            {
              do: 'Card 2: the partner',
              ask: 'Where is the safest place to find a partner?',
              replies: ['A tutor or exchange app, meeting by video', 'A stranger who texts you', 'Anyone who offers to meet you at home'],
              right: 0,
              why: 'Tutors and exchange apps are built for this, and video keeps your details private.',
            },
            {
              do: 'Card 3: the ask',
              ask: 'Which message asks politely?',
              replies: ['你必须帮我练习。', '您好，我在学中文，想请您帮我练习，下周方便吗？', '帮我，快回复。'],
              right: 1,
              why: 'It gives the reason, asks politely and checks convenience. The others order.',
            },
            {
              do: 'Card 4: the schedule',
              ask: 'How should you schedule the four sittings?',
              replies: ['All in one night', 'On a calendar, one 15–45 minute sitting each', 'Whenever I feel like it'],
              right: 1,
              why: 'Short sittings on a calendar finish. A single night or “whenever” rarely does.',
            },
          ],
          record: 'Write your project goal in one sentence, your three checks and the four dates.',
          after: 'A goal, three checks and a calendar. Now your project is a promise you can keep.',
        },
      },
      { phrase: { text: '您好，我在学中文，想请您帮我练习。', say: 'Nín hǎo, wǒ zài xué Zhōngwén, xiǎng qǐng nín bāng wǒ liànxí.', means: 'Hello, I am learning Chinese and would like your help to practice.' } },
      { phrase: { text: '下周聊三十分钟，方便吗？', say: 'Xià zhōu liáo sānshí fēnzhōng, fāngbiàn ma?', means: 'Is it convenient to talk for thirty minutes next week?' } },
      { phrase: { text: '我们可以视频，也可以在咖啡店见面。', say: 'Wǒmen kěyǐ shìpín, yě kěyǐ zài kāfēidiàn jiànmiàn.', means: 'We can video call, or meet in a café.' } },
      { phrase: { text: '我想练习用您、请和不好意思。', say: 'Wǒ xiǎng liànxí yòng nín, qǐng hé bù hǎo yìsi.', means: 'I want to practice using 您, 请 and 不好意思.' } },
      { phrase: { text: '如果我说得不对，请直接告诉我。', say: 'Rúguǒ wǒ shuō de bú duì, qǐng zhíjiē gàosu wǒ.', means: 'If I say something wrong, please tell me directly.' } },
      { speak: { text: '您好，我在学中文，想请您帮我练习。', say: 'Nín hǎo, wǒ zài xué Zhōngwén, xiǎng qǐng nín bāng wǒ liànxí.', means: 'Hello, I am learning Chinese and would like your help to practice.' } },
      { speak: { text: '下周聊三十分钟，方便吗？', say: 'Xià zhōu liáo sānshí fēnzhōng, fāngbiàn ma?', means: 'Is it convenient to talk for thirty minutes next week?' } },
      { speak: { text: '如果我说得不对，请直接告诉我。', say: 'Rúguǒ wǒ shuō de bú duì, qǐng zhíjiē gàosu wǒ.', means: 'If I say something wrong, please tell me directly.' } },
      { translate: { ask: 'Type in pinyin: Could you help me practice?', accept: ['Qǐng nín bāng wǒ liànxí, hǎo ma?', 'Nín néng bāng wǒ liànxí ma?', 'Qǐng nín bāng wǒ liànxí.', 'Nín kěyǐ bāng wǒ liànxí ma?', '请您帮我练习，好吗', '您能帮我练习吗', '请您帮我练习', '您可以帮我练习吗'], hint: '“Please” or “can you”, then “help me practice”' } },
      { translate: { ask: 'Type in pinyin: Is next week convenient?', accept: ['Xià zhōu fāngbiàn ma?', 'Xià zhōu nín fāngbiàn ma?', 'Xià gè xīngqī fāngbiàn ma?', '下周方便吗', '下周您方便吗', '下个星期方便吗'], hint: '“Next week” + “convenient” + the question word' } },
      { listen: { text: '好啊，下周三晚上八点可以。', ask: 'What does she say?', replies: ['She agrees to next Wednesday at 8 p.m.', 'She refuses', 'She asks for the price'], right: 0, why: 'Hǎo a, xià zhōusān wǎnshang bā diǎn kěyǐ. 好啊 is glad, and she names the day and the hour.' } },
      { listen: { text: '我们视频吧，我在家。', ask: 'What does she suggest?', replies: ['A video call from her home', 'A meeting at a restaurant', 'A phone call at work'], right: 0, why: 'Wǒmen shìpín ba, wǒ zài jiā. 视频 is a video call, and 吧 makes it a suggestion.' } },
      { note: { prompt: 'Write your project goal in one sentence, and the three checks you will use to know it worked.', example: 'Goal: host a 20-minute Chinese tea for my tutor. Checks: used 您; one kind no; talked 20 minutes.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Choose one situation and one person: a tutor, an exchange partner or a Chinese-speaking friend. Meet by video or in public.',
      'Write a goal you can check: an action, a length and a count. Add three yes-or-no checks.',
      'Plan four sittings of 15–45 minutes on a calendar: plan, build, improve, then do the talk and show it.',
      'Ask politely with a reason, a time and a way out: 您好，我在学中文，想请您帮我练习，下周方便吗？',
    ],
    words: [
      { term: '练习 (liànxí)', means: 'to practice; practice', say: 'lyen-shee' },
      { term: '视频 (shìpín)', means: 'video; video call', say: 'shrr-pin' },
      { term: '咖啡店 (kāfēidiàn)', means: 'café', say: 'kah-fay-dyen' },
      { term: '计划 (jìhuà)', means: 'plan', say: 'jee-hwah' },
      { term: '目标 (mùbiāo)', means: 'goal, target', say: 'moo-byow' },
      { term: '直接 (zhíjiē)', means: 'direct, directly', say: 'jrr-jyeh' },
      { term: '帮 (bāng)', means: 'to help', say: 'bahng' },
      { term: '聊 (liáo)', means: 'to chat', say: 'lyow' },
      { term: '见面 (jiànmiàn)', means: 'to meet in person', say: 'jyen-myen' },
      { term: '如果 (rúguǒ)', means: 'if', say: 'roo-gwoh' },
    ],
    homework: {
      deed: 'Write your project plan and ask a real person to help',
      how: '1) Write your goal in one sentence, your three yes-or-no checks and four dates on a calendar. 2) Choose your partner: a tutor, an exchange partner or a Chinese-speaking friend. 3) Write your request in Chinese, with the reason, a time and a way out, and send it, or book a tutor trial. 4) Save the plan page and a screenshot or copy of your request.',
      link: 'https://www.mdbg.net/chinese/dictionary',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chin302-14',
    title: 'Project: build your kit and rehearse it',
    minutes: 14,
    goals: [
      'Write a one-page hosting kit with the phrases you will really use',
      'Rehearse aloud and record yourself',
      'Handle the live moments: tea, a compliment, a kind no and thanks',
    ],
    steps: [
      {
        say: 'Today you build the kit and rehearse it. The kit is one page you can glance at: not a script to read, but phrases you have said aloud.',
        board: {
          title: 'Build the kit',
          lines: [
            '1  write the page',
            '2  say each line aloud',
            '3  record a practice',
            '4  try the live moments',
          ],
        },
      },
      {
        say: 'The page has seven parts: address, welcome, tea and table, a softened request, a kind no, a compliment answer and thanks.',
        board: {
          title: 'The one-page kit',
          lines: [
            'Address: 您 + her title',
            'Welcome: 欢迎，请坐，请喝茶',
            'Table: 您慢用，别客气',
            'A kind no · a compliment answer · thanks',
          ],
        },
      },
      { say: 'Write each line in characters, with pinyin and tone marks beneath.' },
      { say: 'A line you cannot read at a glance is too long. Cut it to the shortest line that is still kind.' },
      {
        say: 'Choose phrases from this class, not new ones. A phrase you say well beats a fancy one you half remember. Check new words in a dictionary.',
      },
      {
        say: 'Say each line aloud twice. First read it; then look away and say it from memory.' },
      { say: 'Mark any line that trips you and say it five more times. Smooth lines come from repetition.',
      },
      {
        check: {
          ask: 'A line in your kit is too long to say smoothly. What is the best fix?',
          replies: ['Say it faster', 'Cut it to a shorter, kind version and practice it', 'Remove the tones', 'Skip it'],
          right: 1,
          why: 'A shorter kind line you can say well beats a long one you stumble over. Speed does not fix it, and dropping the tones makes it harder to understand.',
        },
      },
      {
        say: 'Now the recording. Use your phone. Say the kit in order, as if your guest were there. Do not stop for mistakes: keep going, like a real talk.',
        board: {
          title: 'Record a practice',
          lines: [
            'Phone voice memo, 2–3 minutes',
            'Say the whole kit in order',
            'Do not restart; keep going',
            'Listen back once, with a pencil',
          ],
        },
      },
      { say: 'When you listen back, mark three things: a word you were unsure of, a tone that sounded off, and a line too stiff or too casual.' },
      { say: 'Also prepare the tea. A teapot or mugs and a small snack are fine. Pour for your guest first, with two hands. Small details show care.' },
      {
        check: {
          ask: 'Your guest compliments your Chinese in the live talk. Which answer is best?',
          replies: ['对，我很棒。', '哪里哪里，您过奖了，谢谢！', '不，我说得很差。', '没关系。'],
          right: 1,
          why: 'It is modest and thankful. The first boasts, the third argues, and 没关系 answers an apology.',
        },
      },
      {
        say: 'Rehearse the live moments aloud. Three are likely: a compliment, an offer you cannot accept, and goodbye. Practice each answer.',
        board: {
          title: 'The live moments',
          lines: [
            'A compliment → 哪里哪里，谢谢！',
            'An offer you cannot take → 谢谢，不过……下次吧',
            'The end → 今天谢谢您，我很开心',
          ],
        },
      },
      { say: 'Mrs. Qiu will play your guest. This is your dress rehearsal. If you stumble, say 不好意思 and go on, as you would in real life.' },
      {
        lab: {
          title: 'Dress rehearsal at the teahouse',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu sits as your guest and nods. “您好，今天谢谢您请我喝茶。”',
          steps: [
            {
              do: 'Welcome her',
              ask: 'Which welcome is best?',
              replies: ['欢迎您来，请坐，请喝茶。', '你坐那儿。', '你来了。'],
              right: 0,
              why: '欢迎, 请坐 and 请喝茶 welcome her warmly and politely. The others are cold.',
            },
            {
              do: 'She compliments you',
              ask: 'She says 您的中文真好！ What do you answer?',
              replies: ['谢谢您的夸奖，我还在学习。', '当然，我天天练。', '不对，我很差。'],
              right: 0,
              why: 'Thanks and modesty with a warm turn. The others boast or argue.',
            },
            {
              do: 'She invites you somewhere',
              ask: 'She asks you to dinner Saturday, but you are busy. What do you say?',
              replies: ['不去。', '谢谢您，不过这周有点儿忙，下次吧。', '我没有时间，别问了。'],
              right: 1,
              why: 'Thanks, a soft but, a small reason and next time. The others are bare refusals.',
            },
            {
              do: 'She is leaving',
              ask: 'How do you close the talk?',
              replies: ['再见。', '今天谢谢您，我很开心，下次我再请您。', '好了，你可以走了。'],
              right: 1,
              why: 'It thanks her, says you were glad and promises next time. The others are cold or rude.',
            },
          ],
          record: 'Write the two lines of your kit that still feel hard, and say each five times.',
          after: 'You welcomed, answered, declined and closed, all in kind Chinese. Your kit works.',
        },
      },
      { phrase: { text: '欢迎您来，请坐，请喝茶。', say: 'Huānyíng nín lái, qǐng zuò, qǐng hē chá.', means: 'Welcome. Please sit. Please have some tea.' } },
      { phrase: { text: '您慢用，别客气。', say: 'Nín màn yòng, bié kèqi.', means: 'Please enjoy it; make yourself at home.' } },
      { phrase: { text: '谢谢您的夸奖，我还在学习。', say: 'Xièxie nín de kuājiǎng, wǒ hái zài xuéxí.', means: 'Thank you for the praise; I am still learning.' } },
      { phrase: { text: '谢谢您，不过这周有点儿忙，下次吧。', say: 'Xièxie nín, búguò zhè zhōu yǒudiǎnr máng, xià cì ba.', means: 'Thanks, but I am a bit busy this week. Next time.' } },
      { phrase: { text: '今天谢谢您，我很开心。', say: 'Jīntiān xièxie nín, wǒ hěn kāixīn.', means: 'Thank you for today; I was very happy.' } },
      { speak: { text: '欢迎您来，请坐，请喝茶。', say: 'Huānyíng nín lái, qǐng zuò, qǐng hē chá.', means: 'Welcome. Please sit. Please have some tea.' } },
      { speak: { text: '谢谢您，不过这周有点儿忙，下次吧。', say: 'Xièxie nín, búguò zhè zhōu yǒudiǎnr máng, xià cì ba.', means: 'Thanks, but I am a bit busy this week. Next time.' } },
      { speak: { text: '今天谢谢您，我很开心。', say: 'Jīntiān xièxie nín, wǒ hěn kāixīn.', means: 'Thank you for today; I was very happy.' } },
      { translate: { ask: 'Type in pinyin: Please enjoy it; make yourself at home.', accept: ['Nín màn yòng, bié kèqi.', 'Màn yòng, bié kèqi.', 'Nín màn yòng.', '您慢用，别客气', '慢用，别客气', '您慢用'], hint: '“You” + “slowly use” + “don’t stand on ceremony”' } },
      { translate: { ask: 'Type in pinyin: Thank you for today.', accept: ['Jīntiān xièxie nín.', 'Jīntiān xièxie.', 'Xièxie nín jīntiān.', '今天谢谢您', '今天谢谢', '谢谢您今天'], hint: '“Today” + “thank you”' } },
      { listen: { text: '您的中文说得不错！', ask: 'What is she doing?', replies: ['Complimenting your Chinese', 'Asking the way', 'Saying goodbye'], right: 0, why: 'Nín de Zhōngwén shuō de búcuò! 不错 means not bad, which is a real, friendly compliment.' } },
      { listen: { text: '这周我有点儿忙，下次吧。', ask: 'What is she doing?', replies: ['Declining kindly', 'Accepting at once', 'Asking for the bill'], right: 0, why: 'Zhè zhōu wǒ yǒudiǎnr máng, xià cì ba. A small reason and 下次吧 make a kind no.' } },
      { explain: { ask: 'In your own words, why rehearse aloud twice, once reading and once from memory?', look: ['read', 'memory', 'smooth', 'live'], model: 'Reading shows you the line; saying it from memory makes it yours. In a live talk you need the second kind, so the phrase comes out smoothly.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The kit is one page with seven parts: address, welcome, tea and table, a softened request, a kind no, a compliment answer and thanks.',
      'Use phrases you know, with pinyin and tones beneath. Cut a line that is too long to a shorter kind one.',
      'Say each line aloud twice, once reading and once from memory. Record a 2–3 minute run-through without restarting, then listen back with a pencil.',
      'Rehearse the live moments: a compliment, an offer you cannot take, and the goodbye. If you stumble, say 不好意思 and go on.',
    ],
    words: [
      { term: '慢用 (màn yòng)', means: 'please enjoy (food or drink)', say: 'mahn yohng' },
      { term: '夸奖 (kuājiǎng)', means: 'praise; to praise', say: 'kwah-jyahng' },
      { term: '学习 (xuéxí)', means: 'to study, to learn', say: 'shweh-shee' },
      { term: '忙 (máng)', means: 'busy', say: 'mahng' },
      { term: '开心 (kāixīn)', means: 'happy', say: 'kigh-shin' },
      { term: '准备 (zhǔnbèi)', means: 'to prepare', say: 'jwun-bay' },
      { term: '录音 (lùyīn)', means: 'to record sound; a recording', say: 'lyew-yin' },
      { term: '笔记 (bǐjì)', means: 'notes', say: 'bee-jee' },
      { term: '开始 (kāishǐ)', means: 'to begin', say: 'kigh-shrr' },
      { term: '不错 (búcuò)', means: 'not bad, quite good', say: 'boo-tswoh' },
    ],
    homework: {
      deed: 'Write your one-page hosting kit and record a practice',
      how: '1) Write the one-page kit: address, welcome, tea and table, a softened request, a kind no, a compliment answer and thanks, with pinyin and tone marks. 2) Say every line aloud twice, once reading and once from memory. 3) Record a 2–3 minute run-through on your phone, without restarting. 4) Listen back, and mark three things to fix. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chin302-15',
    title: 'Project: get feedback, fix it and try again',
    minutes: 13,
    goals: [
      'Ask a real speaker for specific feedback, and take it gracefully',
      'Sort the feedback into fixes and update your kit',
      'Compare a first and a second recording to see what improved',
    ],
    steps: [
      {
        say: 'Your first draft is done. Now comes the step that makes it good: someone else’s ears. Feedback is how you find what you cannot hear in yourself.',
        board: {
          title: 'Check and improve',
          lines: [
            '1  ask for specific feedback',
            '2  receive it gracefully',
            '3  sort: fix, ask again, or leave',
            '4  record a second version',
          ],
        },
      },
      {
        say: 'Ask specific questions. “Is it good?” only gets “yes, very good.” Ask: “Is my title right?” “Which line sounds stiff?”' },
      { say: '“Does that tone sound right?” Three specific questions are enough to learn a lot.',
        board: {
          title: 'Three good questions',
          lines: [
            '请问，这样说自然吗？',
            '哪个地方听起来不太对？',
            '您能帮我改一下吗？',
          ],
        },
      },
      { say: 'A partner may be too polite to correct you. Say so first: 如果我说得不对，请直接告诉我. Give them permission, and they will give you real help.' },
      { say: 'Receive feedback with thanks. Do not defend or explain. Write each correction down, say 谢谢您的建议，我记下来了, and decide later what to change.' },
      {
        check: {
          ask: 'Your partner says one of your lines sounds too stiff. What is the best reply?',
          replies: ['不对，书上就这么说。', '谢谢您的建议，您会怎么说？', '没关系。', '好吧。'],
          right: 1,
          why: 'Thanks and a question gets you the better wording. Defending the book, or a flat 好吧, closes the door.',
        },
      },
      {
        say: 'Now sort the feedback. Some is a fix: a wrong tone or word. Some is a taste, like a regional habit.' },
      { say: 'Fix the first kind now. Ask more about the second. If you cannot judge it yet, keep it and test it again.',
        board: {
          title: 'Sort the feedback',
          lines: [
            'A mistake → fix it now',
            '“We say it differently here” → note the region',
            'Two people disagree → ask a third',
            'Unsure → keep and test it again',
          ],
        },
      },
      { say: 'Customs differ by region, age and family. If a partner says “we do not say that here,” note where they are from. That is a real fact.' },
      { say: 'Use your checklists too. Address: senior or not, one or many, title known. Softening: favor word, small word, soft question.' },
      {
        say: 'Be careful with translation apps and AI helpers. They are a quick check, but miss tone and manners and make confident mistakes. Ask a person.',
      },
      {
        check: {
          ask: 'An app says a phrase is perfect, but your partner frowns. What do you do?',
          replies: ['Trust the app', 'Trust your partner, ask why and note it', 'Ignore both', 'Change the phrase to English'],
          right: 1,
          why: 'A native speaker hears tone and manners that apps miss. Asking why also teaches you the reason.',
        },
      },
      {
        say: 'Then record a second version, the same kit in the same order. Compare both recordings: fewer stumbles, better tones, a warmer line.',
        board: {
          title: 'Compare two recordings',
          lines: [
            'Same kit, same order, same length',
            'Count stumbles: first vs second',
            'Listen for tones and warmth',
            'Name one thing that clearly improved',
          ],
        },
      },
      { say: 'Old Zhang has pinned a draft kit on the newspaper board. It has real mistakes. Find the one a good partner would catch, and fix it.' },
      {
        lab: {
          title: 'A draft with mistakes',
          at: 2,
          intro: 'Come to the newspaper board. Old Zhang has pinned a draft kit. “请看看，哪里要改？” Where does it need fixing?',
          steps: [
            {
              do: 'Line 1: 你好，张老师！',
              ask: 'The guest is an older teacher. What is the best fix?',
              replies: ['Change 你 to 您', 'Delete 老师', 'Add 小'],
              right: 0,
              why: 'An older teacher is addressed with 您. 张老师 is already right.',
            },
            {
              do: 'Line 2: 给我茶。',
              ask: 'How do you fix this order for tea?',
              replies: ['Say it louder', '麻烦您给我一杯茶，好吗？', 'Remove 茶'],
              right: 1,
              why: 'A favor word and a soft question make it polite. Louder is worse.',
            },
            {
              do: 'Line 3: 这个不对。',
              ask: 'The guest made a small mistake. How do you soften it?',
              replies: ['这个好像有点儿问题，我们再看一下。', '你错了。', '不对不对。'],
              right: 0,
              why: '好像 and 有点儿 give room, and 我们 shares the work. The others point a finger.',
            },
            {
              do: 'Line 4: 送她一个钟。',
              ask: 'This line gives a clock as a gift. What is the best change?',
              replies: ['A lighter clock', 'Tea, apples or a small card', 'A pair of pears'],
              right: 1,
              why: 'Tea or apples are safe gifts. A clock and pears both have bad sound-alikes.',
            },
          ],
          record: 'Write the three fixes you will make in your own kit after your feedback.',
          after: 'You caught the address, the order, the correction and the gift. That is what feedback is for.',
        },
      },
      { phrase: { text: '请问，这样说自然吗？', say: 'Qǐngwèn, zhèyàng shuō zìrán ma?', means: 'Excuse me, is it natural to say it this way?' } },
      { phrase: { text: '哪个地方听起来不太对？', say: 'Nǎge dìfang tīng qǐlái bú tài duì?', means: 'Which part does not sound quite right?' } },
      { phrase: { text: '您能帮我改一下吗？', say: 'Nín néng bāng wǒ gǎi yíxià ma?', means: 'Could you help me correct it?' } },
      { phrase: { text: '谢谢您的建议，我记下来了。', say: 'Xièxie nín de jiànyì, wǒ jì xiàlái le.', means: 'Thank you for the advice; I wrote it down.' } },
      { phrase: { text: '这里的人也这样说吗？', say: 'Zhèlǐ de rén yě zhèyàng shuō ma?', means: 'Do people here say it this way too?' } },
      { speak: { text: '请问，这样说自然吗？', say: 'Qǐngwèn, zhèyàng shuō zìrán ma?', means: 'Excuse me, is it natural to say it this way?' } },
      { speak: { text: '您能帮我改一下吗？', say: 'Nín néng bāng wǒ gǎi yíxià ma?', means: 'Could you help me correct it?' } },
      { speak: { text: '谢谢您的建议，我记下来了。', say: 'Xièxie nín de jiànyì, wǒ jì xiàlái le.', means: 'Thank you for the advice; I wrote it down.' } },
      { translate: { ask: 'Type in pinyin: Could you help me correct it?', accept: ['Nín néng bāng wǒ gǎi yíxià ma?', 'Nín néng bāng wǒ gǎi ma?', 'Qǐng nín bāng wǒ gǎi yíxià.', '您能帮我改一下吗', '您能帮我改吗', '请您帮我改一下'], hint: '“You can help me”, “fix a little”, then the question word' } },
      { translate: { ask: 'Type in pinyin: Thank you for your advice.', accept: ['Xièxie nín de jiànyì.', 'Xièxie nín de jiànyì!', 'Xièxie nǐ de jiànyì.', '谢谢您的建议', '谢谢你的建议'], hint: '“Thank you” + “your” + “advice”' } },
      { listen: { text: '这个说法有点儿太客气了。', ask: 'What is she saying about your wording?', replies: ['It is a bit too formal', 'It is wrong', 'It is rude'], right: 0, why: 'Zhège shuōfǎ yǒudiǎnr tài kèqi le. 太客气 means too polite, so loosen it for a friend.' } },
      { listen: { text: '您的发音很好，声调要注意。', ask: 'What is her advice?', replies: ['Your pronunciation is good; watch the tones', 'Speak more loudly', 'Learn more words'], right: 0, why: 'Nín de fāyīn hěn hǎo, shēngdiào yào zhùyì. 发音 is pronunciation and 声调 is tone.' } },
      { note: { prompt: 'List three corrections you got or would expect, and how you will fix each one in your kit.', example: 'Tone of 请: say it falling. Too stiff: 您 → 你 for a friend. Add 下次吧 to my kind no.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Ask specific questions: 这样说自然吗？ 哪个地方不太对？ 您能帮我改一下吗？ Give permission to correct you: 请直接告诉我.',
      'Receive feedback with thanks, do not defend, and write it down. Sort it into fixes, regional notes, disputed points and things to retest.',
      'Use your own checklists for address, softening and gifts. Do not rely on an app alone: a native speaker hears tone and manners.',
      'Record a second version and compare it with the first: fewer stumbles, better tones, a warmer line. Name one clear improvement.',
    ],
    words: [
      { term: '自然 (zìrán)', means: 'natural', say: 'dzuh-rahn' },
      { term: '建议 (jiànyì)', means: 'advice; to suggest', say: 'jyen-ee' },
      { term: '改 (gǎi)', means: 'to change, to correct', say: 'guy' },
      { term: '声调 (shēngdiào)', means: 'tone', say: 'shung-dyow' },
      { term: '发音 (fāyīn)', means: 'pronunciation', say: 'fah-yin' },
      { term: '地方 (dìfang)', means: 'place, part', say: 'dee-fahng' },
      { term: '听起来 (tīng qǐlái)', means: 'to sound (like)', say: 'ting chee-lye' },
      { term: '记下来 (jì xiàlái)', means: 'to write down', say: 'jee shyah-lye' },
      { term: '说法 (shuōfǎ)', means: 'way of saying it', say: 'shwoh-fah' },
      { term: '注意 (zhùyì)', means: 'to pay attention', say: 'joo-ee' },
    ],
    homework: {
      deed: 'Get real feedback on your kit, fix it and record version two',
      how: '1) Send your recording and page to your partner or tutor, or use a session with them, and ask three specific questions in Chinese. 2) Write down every correction, thank them, and sort the notes into fix, regional note or ask again. 3) Update your kit page. 4) Record a second run-through, and write two sentences on what changed. Keep both recordings and the updated page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chin302-16',
    title: 'Project: hold the talk, finish it and show it',
    minutes: 14,
    goals: [
      'Hold the real conversation and write a thank-you afterward',
      'Package your project and describe it honestly on a résumé',
      'Tell the story in an interview and choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the finish. You will hold the real talk, thank your partner, package the project and say what it shows. A finished thing beats a plan.',
        board: {
          title: 'Finish and show',
          lines: [
            '1  hold the real talk',
            '2  thank your partner',
            '3  package: page, recording, reflection',
            '4  résumé, interview, next steps',
          ],
        },
      },
      { say: 'Before the talk, check three things: your kit page, your tea, and the hour in your partner’s time zone. Confirm the day before.' },
      {
        say: 'During the talk, use the kit but be a person. Listen, ask about them, laugh at mistakes, say 不好意思. A warm guest beats perfect Chinese.',
        board: {
          title: 'During the talk',
          lines: [
            'Use 您 and the right title',
            'Pour for your guest first',
            'One kind no, one thanks, one compliment answer',
            'Ask about them; listen more than you speak',
          ],
        },
      },
      { say: 'Afterward, send a short thank-you the same day, as in lesson ten: thanks, one good moment and a look ahead. That closes the loop.' },
      {
        check: {
          ask: 'Your talk went badly and you stumbled a lot. What is the best next step?',
          replies: ['Cancel the project', 'Thank your partner, note what happened and try again', 'Blame the app', 'Say nothing'],
          right: 1,
          why: 'Thanking and noting what happened turns a rough talk into a lesson. Real learners stumble, and the project still counts.',
        },
      },
      {
        say: 'Now package it. Put three things in one folder: the one-page kit, your best recording and a five-sentence reflection.',
        board: {
          title: 'The project folder',
          lines: [
            'The one-page kit (a PDF)',
            'Your second recording',
            'Five sentences: goal, what you did, result',
            'What you would do differently',
          ],
        },
      },
      { say: 'Write the reflection plainly. What was the goal? What did you do? What did your three checks show? What surprised you? What will you change next time?' },
      {
        say: 'On a résumé, be honest and specific. “Fluent in Mandarin” is a claim a recruiter can test.' },
      { say: 'Better: “Studying Mandarin; hosted a 25-minute practice conversation in Chinese.” It is true, and it shows what you did.',
        board: {
          title: 'On a résumé',
          lines: [
            'Skill: Mandarin, studying (say your real level)',
            'Project: hosted a Chinese tea conversation',
            'Skill: cross-cultural etiquette, written guide',
            'Use a test level only if you have taken the test',
          ],
        },
      },
      { say: 'A test result, like an HSK level, is fair to list if you took it. Never list a level you have not earned. Honest, specific lines are believed.' },
      {
        check: {
          ask: 'Which résumé line is the most honest and useful?',
          replies: ['Fluent in Mandarin', 'Native-level Chinese', 'Studying Mandarin; hosted a 25-minute Chinese conversation and wrote a manners guide', 'Knows everything about China'],
          right: 2,
          why: 'It names the level honestly and shows what you did. The others are vague claims that cannot be checked.',
        },
      },
      {
        say: 'In an interview, tell it in four parts: situation, task, action, result. Keep it to a minute, and practice it aloud in English and simple Chinese.',
        board: {
          title: 'Tell it in four parts',
          lines: [
            'Situation: I was learning Chinese',
            'Task: host a real conversation',
            'Action: built a kit, got feedback, tried again',
            'Result: a 25-minute talk and a kit',
          ],
        },
      },
      { say: 'What next? Keep a standing partner, read more with your CHIN 301 skills, and consider an HSK exam (chinesetest.cn) to measure your level.' },
      { say: 'Mrs. Qiu will play an interviewer. Answer honestly, tell your story and say what you will learn next. This is your last lab, so take it slowly.' },
      {
        lab: {
          title: 'The interview',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu plays an interviewer. “请您介绍一下自己。” Please introduce yourself.',
          steps: [
            {
              do: 'Describe your level',
              ask: 'She asks about your Chinese. Which answer is best?',
              replies: ['I am fluent.', 'I am studying Mandarin and can hold a simple conversation.', 'I know everything.'],
              right: 1,
              why: 'Honest, specific and believable. “Fluent” or “everything” are claims she can test.',
            },
            {
              do: 'Tell your project story',
              ask: 'Which answer follows situation, task, action and result?',
              replies: ['I did a project once.', 'I was learning Chinese, so I hosted a real talk with a kit I built.', 'It was fine.'],
              right: 1,
              why: 'It names the situation, the action and the result in a few clear parts. The others say nothing.',
            },
            {
              do: 'Say something in Chinese',
              ask: 'She asks you to say a line in Chinese. What fits best?',
              replies: ['我在学中文，能进行简单的对话。', '我什么都会。', 'Never mind.'],
              right: 0,
              why: 'It is honest, simple and says what you can do. The others overclaim or refuse.',
            },
            {
              do: 'Say what is next',
              ask: 'She asks what you will learn next. What is a good answer?',
              replies: ['Nothing, I am done.', 'I will keep a weekly conversation partner and take an HSK exam.', 'I might do something.'],
              right: 1,
              why: 'It names a clear next step. Saying you are done, or “something,” gives her no sense of your plan.',
            },
          ],
          record: 'Write your 30-second interview answer about the project, in four parts.',
          after: 'Honest level, a clear story, a Chinese line and a next step. That is a project that speaks for itself.',
        },
      },
      { phrase: { text: '我在学中文，能进行简单的对话。', say: 'Wǒ zài xué Zhōngwén, néng jìnxíng jiǎndān de duìhuà.', means: 'I am learning Chinese and can hold a simple conversation.' } },
      { phrase: { text: '我最近用中文招待了一位朋友。', say: 'Wǒ zuìjìn yòng Zhōngwén zhāodài le yí wèi péngyou.', means: 'Recently I hosted a friend in Chinese.' } },
      { phrase: { text: '我学会了怎样客气地拒绝和道谢。', say: 'Wǒ xuéhuì le zěnyàng kèqi de jùjué hé dàoxiè.', means: 'I learned how to refuse and thank politely.' } },
      { phrase: { text: '谢谢您今天的时间，我受益很多。', say: 'Xièxie nín jīntiān de shíjiān, wǒ shòuyì hěn duō.', means: 'Thank you for your time today; I learned a lot.' } },
      { phrase: { text: '我打算参加 HSK 考试。', say: 'Wǒ dǎsuàn cānjiā HSK kǎoshì.', means: 'I plan to take the HSK exam.' } },
      { speak: { text: '我在学中文，能进行简单的对话。', say: 'Wǒ zài xué Zhōngwén, néng jìnxíng jiǎndān de duìhuà.', means: 'I am learning Chinese and can hold a simple conversation.' } },
      { speak: { text: '谢谢您今天的时间，我受益很多。', say: 'Xièxie nín jīntiān de shíjiān, wǒ shòuyì hěn duō.', means: 'Thank you for your time today; I learned a lot.' } },
      { speak: { text: '我打算参加 HSK 考试。', say: 'Wǒ dǎsuàn cānjiā HSK kǎoshì.', means: 'I plan to take the HSK exam.' } },
      { translate: { ask: 'Type in pinyin: I plan to take the HSK exam.', accept: ['Wǒ dǎsuàn cānjiā HSK kǎoshì.', 'Wǒ dǎsuàn kǎo HSK.', 'Wǒ dǎsuàn cānjiā HSK.', '我打算参加HSK考试', '我打算参加 HSK 考试', '我打算考HSK'], hint: '“I plan to take part in” + the exam name' } },
      { translate: { ask: 'Type in pinyin: Thank you for your time today.', accept: ['Xièxie nín jīntiān de shíjiān.', 'Xièxie nín jīntiān de shíjiān!', 'Xièxie nǐ jīntiān de shíjiān.', '谢谢您今天的时间', '谢谢你今天的时间'], hint: '“Thank you” + “today’s” + “time”' } },
      { listen: { text: '请您介绍一下自己。', ask: 'What does the interviewer ask?', replies: ['Please introduce yourself', 'Please sit down', 'Please pay the bill'], right: 0, why: 'Qǐng nín jièshào yíxià zìjǐ. 介绍 is to introduce, and 自己 is yourself.' } },
      { listen: { text: '您为什么学中文？', ask: 'What does she want to know?', replies: ['Why you study Chinese', 'Where you study', 'How much it costs'], right: 0, why: 'Nín wèishénme xué Zhōngwén? 为什么 is why, and she uses 您 to be polite.' } },
      { note: { prompt: 'Write your résumé line for this project and one sentence about what you will learn next.', example: 'Hosted a 25-minute Chinese conversation; wrote a one-page manners guide. Next: weekly practice and an HSK exam.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Confirm the day before, use your kit but be a person, pour for your guest first, and send a thank-you the same day.',
      'Package the project: the one-page kit, your best recording and a five-sentence reflection (goal, what you did, result, surprise, next time).',
      'On a résumé be honest and specific. List a test level only if you took it. “Studying Mandarin; hosted a 25-minute Chinese talk” is believable.',
      'Tell the story in four parts: situation, task, action, result. Plan the next step: a standing partner, more reading, and perhaps an HSK exam.',
    ],
    words: [
      { term: '面试 (miànshì)', means: 'interview', say: 'myen-shrr' },
      { term: '简历 (jiǎnlì)', means: 'résumé', say: 'jyen-lee' },
      { term: '经验 (jīngyàn)', means: 'experience', say: 'jing-yen' },
      { term: '受益 (shòuyì)', means: 'to benefit, to learn from', say: 'shoh-ee' },
      { term: '考试 (kǎoshì)', means: 'exam', say: 'kow-shrr' },
      { term: '打算 (dǎsuàn)', means: 'to plan to', say: 'dah-swahn' },
      { term: '参加 (cānjiā)', means: 'to take part in', say: 'tsahn-jyah' },
      { term: '简单 (jiǎndān)', means: 'simple', say: 'jyen-dahn' },
      { term: '水平 (shuǐpíng)', means: 'level, standard', say: 'shway-ping' },
      { term: '自己 (zìjǐ)', means: 'oneself', say: 'dzuh-jee' },
    ],
    homework: {
      deed: 'Hold the real talk, write your reflection and finish the project',
      how: '1) Hold the 20–30 minute tea conversation with your partner or tutor, by video or in a public place, using your kit. 2) Send them a short thank-you message the same day. 3) Put the one-page kit, your best recording and a five-sentence reflection in one folder. 4) Write one honest résumé line and a 30-second interview answer in four parts. Keep the folder.',
      link: 'https://www.chinesetest.cn/',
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
  {
    ask: 'A business card says 周明, 总经理. You meet him at a meeting. How do you address him?',
    replies: ['周明，你好', '周总，您好', '小周，您好', '周总，你们好'],
    right: 1,
    why: 'Surname plus the title on the card, with the polite 您: 周总，您好. A full name is not an address, and 你们 is plural.',
  },
  {
    ask: 'Which sentence is the gracious way to ask a waiter for the menu?',
    replies: ['菜单给我。', '你给我菜单，快点。', '要菜单。', '不好意思，麻烦您给我一份菜单。'],
    right: 3,
    why: '不好意思 and 麻烦您 open softly, and 一份 is the measure word. The other three are commands.',
  },
  {
    ask: 'You want a quieter room. Which sentence is a polite request rather than a complaint?',
    replies: ['这里有点儿吵。', '这里有点儿太吵了。', '能不能小声一点儿？', '这里一点儿吵。'],
    right: 2,
    why: '能不能 … 一点儿 makes a soft request. 有点儿 before an adjective hints at a complaint, and 一点儿吵 is misplaced.',
  },
  {
    ask: 'You are hosting six people at dinner. What should you do before you order?',
    replies: ['Ask 大家有什么忌口吗？', 'Order your own favorites', 'Ask for the bill', 'Pour wine for everyone'],
    right: 0,
    why: 'A host asks first about foods to avoid, spice and allergies. Then you order dishes everyone can eat.',
  },
  {
    ask: 'A manager toasts you, and you do not drink alcohol. Which reply is graceful?',
    replies: ['Look away', '我不喝，别倒了。', '谢谢，我以茶代酒，祝您身体健康。', '你喝吧，我不喝。'],
    right: 2,
    why: 'Raise tea in place of wine, thank him and add a wish. You still join the toast, without making an issue of it.',
  },
  {
    ask: 'Which amount would many people avoid in a wedding red envelope?',
    replies: ['66', '88', '600', '250'],
    right: 3,
    why: '250 is slang for a fool (二百五). 66 and 88 are loved for their sound, and 600 is smooth and even.',
  },
  {
    ask: 'A visitor hands you a business card. What is the best response?',
    replies: ['Put it in your back pocket', 'Take it with both hands, read it and set it in front of you', 'Write notes on it', 'Take it with one hand and keep talking'],
    right: 1,
    why: 'Both hands and a moment to read show respect. A back pocket or writing on the card is careless.',
  },
  {
    ask: 'You set up a call with a manager in Shanghai. What should your message include?',
    replies: ['The date, the time and 北京时间', 'Only “soon”', 'Only the hour', 'A voice message with no day'],
    right: 0,
    why: 'People in two countries need the date, the hour and the time zone. China keeps one time, 北京时间, all year.',
  },
  {
    ask: 'Your delivery will be late. What is the best order for telling the client?',
    replies: ['Blame, facts, ask', 'Offer a fix, blame, apologize', 'Apologize, give the facts and the new date, offer a fix, ask if it works', 'Ask, apologize, wait'],
    right: 2,
    why: 'Apology, facts, fix and a question protect her face and keep work moving. Blame and delay make things worse.',
  },
  {
    ask: 'You want a Chinese speaker to help you practice. What is the right way to ask?',
    replies: ['Add them on WeChat without asking', 'Ask politely, say it is practice, give a time and a way out', 'Send a recording to their whole company', 'Share your home address to meet'],
    right: 1,
    why: 'A polite ask with a reason, a time and a way out respects them. Adding or sharing without asking, or giving your address, is not safe or kind.',
  },
];
