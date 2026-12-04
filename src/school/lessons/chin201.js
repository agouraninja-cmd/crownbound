// CHIN 201 — Telling Stories in Chinese (the past). Professor Jianhong
// Shangguan, the Teahouse Room in the Moon Gate Pavilion. Chinese verbs never
// change for tense, so the class teaches how time is shown instead: time words
// and 了 (a finished action), 过 and 没 (experience, and "did not"), the
// 是 … 的 pattern (when, where, how, with whom), and 先, 然后, 以后, … 的时候
// to put events in order. Simplified characters, as used in mainland China.
// A `say` line gives the pinyin first, then a plain-letter respelling; the
// pinyin shows the tone changes you actually hear for 一 and 不, not for the
// third tone. Stations: 0 the demonstration table, 1 the teahouse table (Mrs.
// Qiu), 2 the newspaper board (Old Zhang). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin201-1',
    title: 'No past tense: time words, and 了 for a finished action',
    minutes: 14,
    goals: [
      'Show when something happened with a time word',
      'Use 了 after a verb to say an action was completed',
      'Know when a past event gets no 了 at all',
    ],
    steps: [
      {
        say: 'Welcome back. You can order, bargain and ask the way. Now you will tell what happened. First, a surprise: a Chinese verb never changes.',
        board: {
          title: 'CHIN 201 · Telling Stories',
          lines: [
            'English: go → went → gone',
            'Chinese: 去 qù — always 去',
            'So how do we know it was yesterday?',
            'Time words + the little word 了 (le)',
          ],
        },
      },
      { say: 'In English the verb carries the time. In Chinese a time word carries it. 去 is 去 today, yesterday, or next year. Listeners just look for the time word.' },
      {
        say: 'Time words go before the verb, as you learned in CHIN 102. Here are the ones for the past. Say them aloud.',
        board: {
          title: 'Time words for the past',
          lines: [
            '昨天 zuótiān — yesterday',
            '前天 qiántiān — the day before yesterday',
            '上星期 shàng xīngqī — last week',
            '去年 qùnián — last year',
            '刚才 gāngcái — a moment ago',
          ],
        },
      },
      { phrase: { text: '我昨天去超市。', say: 'Wǒ zuótiān qù chāoshì. · woh dzwoh-tyen chyew chow-shrr', means: 'I went to the supermarket yesterday.' } },
      { say: '昨天 already tells everyone it is past. In speech you will usually hear 了 added too, as you will see soon. Time lives in the words, not in the verb.' },
      {
        check: {
          ask: 'Which sentence means “I watched a movie last week”?',
          replies: ['我看电影上星期。', '我明天看电影。', '我上星期看电影。'],
          right: 2,
          why: 'The time word goes before the verb: 上星期看电影. The first puts it at the end, and 明天 means tomorrow.',
        },
      },
      {
        say: 'Now 了, one of the most-used words in Chinese. It is NOT a past marker. It says the action reached its end: it got done. It sits right after the verb.',
        board: {
          title: 'Verb + 了 + amount + thing',
          lines: [
            '我买了一本书。 Wǒ mǎi le yì běn shū.',
            '   I bought a book.',
            '她喝了两杯茶。 Tā hē le liǎng bēi chá.',
            '   She drank two cups of tea.',
          ],
        },
      },
      { phrase: { text: '我买了一本书。', say: 'Wǒ mǎi le yì běn shū. · woh my luh ee bun shoo', means: 'I bought a book.' } },
      { phrase: { text: '她喝了两杯茶。', say: 'Tā hē le liǎng bēi chá. · tah huh luh lyahng bay chah', means: 'She drank two cups of tea.' } },
      {
        say: 'After 了 come a number and a thing. A bare 我买了书 often leaves the listener waiting: and then? Add an amount, a “this” word, or a second action.',
        board: {
          title: 'After 了, finish the thought',
          lines: [
            '我买了三个苹果。 three apples',
            '我买了这本书。 this book',
            '我喝了很多茶。 a lot of tea',
            '很多 hěn duō — a lot',
          ],
        },
      },
      {
        say: '了 has a second home, at the end of a sentence. There it says: this is done, this is news. 我到了, I have arrived. 你吃饭了吗？ Have you eaten?',
        board: {
          title: '了 at the end: it is done',
          lines: [
            '我到了。 Wǒ dào le.  I have arrived.',
            '你吃饭了吗？ Nǐ chī fàn le ma?',
            '   Have you eaten?',
            '吃了。 Chī le.  Yes, I have.',
          ],
        },
      },
      { phrase: { text: '你吃饭了吗？', say: 'Nǐ chī fàn le ma? · nee chrr fahn luh mah', means: 'Have you eaten?' } },
      { phrase: { text: '我到了。', say: 'Wǒ dào le. · woh dow luh', means: 'I have arrived.' } },
      { say: 'Two places, two jobs. After the verb, 了 says that action reached its end. At the end of a sentence, it says the situation is done or has changed.' },
      {
        check: {
          ask: 'A friend asks 你吃饭了吗？ You have eaten. What do you answer?',
          replies: ['我吃饭。', '吃了。', '我明天吃。'],
          right: 1,
          why: '吃了 says the eating is done. 我吃饭 just describes eating, and 明天 is tomorrow.',
        },
      },
      { say: 'A test for 了: did this event come to an end, once, with a result? Then use 了. Is it a habit or a state, with no single finish? Then leave it out.' },
      {
        say: 'One warning. 了 is not “past”. A habit in the past is not a finished event, so it gets no 了. 我小时候每天喝牛奶: as a child I drank milk every day.',
        board: {
          title: 'A habit has no 了',
          lines: [
            '我小时候每天喝牛奶。',
            '   Wǒ xiǎoshíhou měitiān hē niúnǎi.',
            '   As a child I drank milk every day.',
            '小时候 xiǎoshíhou — when I was little',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is a past HABIT, and so needs no 了? (以前 means “in the past”.)',
          replies: ['以前我每天喝茶。', '我昨天看了两本书。', '我买了三个苹果。'],
          right: 0,
          why: '“Every day” makes it a habit, not one finished event. The other two are single events with an amount, so they take 了.',
        },
      },
      {
        say: 'Time to practice. Mrs. Qiu is pouring tea at the teahouse table. She will ask what you did yesterday. Answer her in Chinese.',
      },
      {
        lab: {
          title: 'What did you do yesterday?',
          at: 1,
          intro: 'Come over to the teahouse table. Mrs. Qiu has poured two small cups and wants to hear about your day.',
          steps: [
            { do: 'Sit down with Mrs. Qiu', see: 'She asks: “你昨天做什么了？” Nǐ zuótiān zuò shénme le? What did you do yesterday? (做 zuò means to do.)' },
            {
              do: 'Say you went to the supermarket',
              ask: 'Which answer says “I went to the supermarket yesterday”?',
              replies: ['我昨天去超市了。', '我昨天去超市吗。', '我去昨天超市。'],
              right: 0,
              why: 'Time word first, then the verb, and 了 at the end to say it is done. 吗 makes a question, and 昨天 cannot come after 去.',
            },
            {
              do: 'Say you bought two books',
              ask: 'Which sentence is complete?',
              replies: ['我买两本了书。', '我了买两本书。', '我买了两本书。'],
              right: 2,
              why: '了 goes straight after the verb, then the amount and the thing: 买了两本书.',
            },
            { do: 'Ask her back', see: 'You say “您呢？” Nín ne? And you? She smiles: “我昨天喝了很多茶！” Wǒ zuótiān hē le hěn duō chá. I drank a lot of tea yesterday.' },
          ],
          record: 'Write three things you did yesterday, in pinyin, each with a time word.',
          after: 'Time word, verb, 了, and an amount. With those four you can tell most of your day.',
        },
      },
      { say: 'Good. You told your day without changing one verb. That is the whole skill: choose the right time word, and mark what is finished with 了.' },
      { speak: { text: '我昨天去超市了。', say: 'Wǒ zuótiān qù chāoshì le. · woh dzwoh-tyen chyew chow-shrr luh', means: 'I went to the supermarket yesterday.' } },
      { speak: { text: '我买了一本书。', say: 'Wǒ mǎi le yì běn shū. · woh my luh ee bun shoo', means: 'I bought a book.' } },
      { speak: { text: '你吃饭了吗？', say: 'Nǐ chī fàn le ma? · nee chrr fahn luh mah', means: 'Have you eaten?' } },
      { translate: { ask: 'Type in pinyin: I went to the supermarket yesterday.', accept: ['wǒ zuótiān qù chāoshì', 'wǒ zuótiān qù le chāoshì', 'wǒ zuótiān qù chāoshì le', 'zuótiān wǒ qù chāoshì', 'zuótiān wǒ qù le chāoshì', 'zuótiān wǒ qù chāoshì le', '我昨天去超市', '我昨天去了超市', '我昨天去超市了', '昨天我去超市', '昨天我去了超市', '昨天我去超市了'], hint: 'I + yesterday + go + supermarket (+ le)' } },
      { translate: { ask: 'Type in pinyin: I bought a book.', accept: ['wǒ mǎi le yì běn shū', 'wǒ mǎi le yī běn shū', '我买了一本书'], hint: 'buy + le + one + běn + book' } },
      { translate: { ask: 'Type in pinyin: She drank two cups of tea.', accept: ['tā hē le liǎng bēi chá', '她喝了两杯茶', '他喝了两杯茶'], hint: 'hē + le + two cups + tea' } },
      { listen: { text: '我昨天喝了三杯茶', ask: 'What did the speaker say?', replies: ['Drank three cups of tea yesterday', 'Will drink three cups of tea tomorrow', 'Drinks three cups of tea every day'], right: 0, why: 'Wǒ zuótiān hē le sān bēi chá. 昨天 and 了 together: a finished action in the past.' } },
      { listen: { text: '你吃饭了吗', ask: 'What is she asking?', replies: ['Do you want to eat?', 'Will you eat tomorrow?', 'Have you eaten?'], right: 2, why: 'Nǐ chī fàn le ma? The 了 before 吗 asks whether it is done: have you eaten?' } },
      { note: { prompt: 'In your own words: Chinese has no past tense. What two things show that something happened?', example: 'a time word like 昨天; 了 after the verb for a finished action' } },
      { pause: PAUSE },
    ],
    recap: [
      'Chinese verbs never change. A time word before the verb (昨天, 上星期, 去年) tells when.',
      '了 right after the verb says the action was finished, and wants an amount or a second thought: 买了一本书.',
      '了 at the end of a sentence says it is done or it is news: 我到了. 你吃饭了吗？',
      'Past habits and states get no 了: 我小时候每天喝牛奶.',
    ],
    words: [
      { term: '昨天 (zuótiān)', means: 'yesterday', say: 'dzwoh-tyen' },
      { term: '前天 (qiántiān)', means: 'the day before yesterday', say: 'chyen-tyen' },
      { term: '上星期 (shàng xīngqī)', means: 'last week', say: 'shahng sheeng-chee' },
      { term: '去年 (qùnián)', means: 'last year', say: 'chyew-nyen' },
      { term: '刚才 (gāngcái)', means: 'a moment ago', say: 'gahng-tsigh' },
      { term: '了 (le)', means: 'finished-action marker', say: 'luh (light)' },
      { term: '以前 (yǐqián)', means: 'before; in the past', say: 'ee-chyen' },
      { term: '小时候 (xiǎoshíhou)', means: 'when I was little', say: 'shyow-shrr-hoh' },
      { term: '做 (zuò)', means: 'to do, to make', say: 'dzwoh (falling)' },
      { term: '很多 (hěn duō)', means: 'a lot, many', say: 'hun dwoh' },
      { term: '到 (dào)', means: 'to arrive', say: 'dow (falling)' },
      { term: '牛奶 (niúnǎi)', means: 'milk', say: 'nyoh-nigh' },
    ],
    homework: {
      deed: 'Tell your day in Chinese: six sentences about yesterday',
      how: 'On paper, write six sentences about what you did yesterday, in pinyin. Each needs a time word like 昨天 and a verb. Put 了 after the verb in at least three, with an amount (买了两本书, 喝了一杯茶). Read them aloud once. Then text one sentence to someone who studies Chinese, or say it to the mirror.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin201-2',
    title: 'Have you ever? 过 for experience, 没 for “did not”',
    minutes: 14,
    goals: [
      'Say you have done something before with 过',
      'Say you did not or have never with 没',
      'Tell 了 and 过 apart',
    ],
    steps: [
      {
        say: 'Last time was one event, finished. Now your life so far. Have you ever been to China? Have you ever eaten dumplings? That is 过, guo.',
        board: {
          title: 'Have you ever? 过 guo',
          lines: [
            '我去过中国。 Wǒ qùguo Zhōngguó.',
            '   I have been to China.',
            '你吃过饺子吗？ Nǐ chīguo jiǎozi ma?',
            '   Have you ever eaten dumplings?',
          ],
        },
      },
      { say: '过 sits right after the verb, like 了, light and quick: guo. It says this has happened to you at least once, and it is now behind you.' },
      { phrase: { text: '我去过中国。', say: 'Wǒ qùguo Zhōngguó. · woh chyew-gwoh johng-gwoh', means: 'I have been to China.' } },
      { phrase: { text: '你吃过饺子吗？', say: 'Nǐ chīguo jiǎozi ma? · nee chrr-gwoh jyow-dzuh mah', means: 'Have you ever eaten dumplings?' } },
      { say: 'Think of 过 as a stamp in a passport. Each thing you have done gets a stamp. 没 … 过 means that page is still blank.' },
      {
        say: 'To say you have not, put 没 méi before the verb. 过 stays. Never use 不 here, because 不 is for what you do not do or will not do.',
        board: {
          title: '没 + verb + 过',
          lines: [
            '我没去过中国。 Wǒ méi qùguo Zhōngguó.',
            '   I have not been to China.',
            '他没吃过饺子。 Tā méi chīguo jiǎozi.',
            '   He has never eaten dumplings.',
            '✗ 我不去过中国',
          ],
        },
      },
      {
        say: '没 also negates a plain past event, and then 了 disappears. With an action verb, 没 and 了 do not sit together: the “not” already says it did not happen.',
        board: {
          title: '没 replaces 了',
          lines: [
            '我昨天去了超市。 I went yesterday.',
            '我昨天没去超市。 I did not go yesterday.',
            '✗ 我昨天没去了超市',
            '没 = 没有 méiyǒu: both are fine',
          ],
        },
      },
      {
        check: {
          ask: 'How do you say “I did not buy books yesterday”?',
          replies: ['我昨天不买了书。', '我昨天没买书。', '我昨天没买了书。'],
          right: 1,
          why: '没 + the verb, with no 了: 没买书. 不 is for habits and plans, and 没 and 了 do not go together here.',
        },
      },
      { phrase: { text: '我没吃过饺子。', say: 'Wǒ méi chīguo jiǎozi. · woh may chrr-gwoh jyow-dzuh', means: 'I have never eaten dumplings.' } },
      { say: 'Chinese usually answers a question by repeating its verb, not by saying yes or no. 你去过吗？ 去过. Or 没去过. Short and complete.' },
      {
        say: 'A 了 question gets the same treatment: 你吃了吗？ 吃了, or 没有. Two extras make an answer richer: 次 cì for “times”, and 从来 cónglái for “never ever”.',
        board: {
          title: 'How many times? Never ever',
          lines: [
            '我去过两次。 Wǒ qùguo liǎng cì.',
            '   I have been twice.',
            '我从来没去过。 Wǒ cónglái méi qùguo.',
            '   I have never, ever been.',
            '从来没 + verb + 过: never, not once',
          ],
        },
      },
      { phrase: { text: '我去过两次。', say: 'Wǒ qùguo liǎng cì. · woh chyew-gwoh lyahng tsrr', means: 'I have been twice.' } },
      { phrase: { text: '我从来没去过中国。', say: 'Wǒ cónglái méi qùguo Zhōngguó. · woh tsohng-ligh may chyew-gwoh johng-gwoh', means: 'I have never been to China.' } },
      {
        check: {
          ask: 'A friend asks if you have ever eaten Peking duck (烤鸭 kǎoyā). You never have. What do you say?',
          replies: ['我不吃过。', '我没吃了。', '我没吃过。'],
          right: 2,
          why: '没吃过: 没 for “not”, 过 for the experience. 不 can’t go with 过, and 没 does not take 了 here.',
        },
      },
      { say: '过 can follow almost any verb: 吃过, 看过, 去过, 喝过, 买过. Try it with every verb you know, and ask yourself whether you have.' },
      {
        say: 'Now the difference between 了 and 过. 去了北京: you made that trip and it is the news, so it is a particular event. 去过北京: it is part of your life story.',
        board: {
          title: '了 or 过?',
          lines: [
            '我去了北京。 I went to Beijing (the trip is news).',
            '我去过北京。 I have been to Beijing (in my life).',
            '昨天 + 了: one event',
            '你……过吗？ Have you ever…?',
          ],
        },
      },
      {
        check: {
          ask: 'A friend asks 你去过北京吗？ You have been once. Which answer is the natural yes?',
          replies: ['去过。', '去了。', '去过了不。'],
          right: 0,
          why: 'The question has 过, so the answer repeats it: 去过. A “have you ever” question is about experience, not one particular trip.',
        },
      },
      { say: 'It matters. 你去了吗？ asks whether you went to one particular thing. 你去过吗？ asks whether you ever have. Same verb, a different question.' },
      { say: 'Old Zhang, the newspaper reader, has put some questions up on his board. Go and answer them. Use 过 and 没, and watch for the trap with 不.' },
      {
        lab: {
          title: 'Old Zhang’s questions',
          at: 2,
          intro: 'Come over to the newspaper board. Old Zhang has pinned up a few “have you ever” questions for you to answer.',
          steps: [
            { do: 'Read the board', see: 'Three notes hang there: 你去过北京吗？ 你吃过饺子吗？ 你看过中文报纸吗？ (报纸 bàozhǐ means newspaper.) Old Zhang says: “One by one.”' },
            {
              do: 'Answer the dumplings question',
              ask: 'You have never eaten dumplings. Which answer is right?',
              replies: ['我没吃了饺子。', '我不吃过饺子。', '我没吃过饺子。'],
              right: 2,
              why: '没吃过: not, with the experience marker. 不 and 了 are both wrong here.',
            },
            {
              do: 'Listen to Old Zhang’s answer',
              ask: 'About Beijing, he says 我去过三次. What does he mean?',
              replies: ['I have been three times.', 'I went three days ago.', 'I will go three times.'],
              right: 0,
              why: 'Wǒ qùguo sān cì: 过 for experience and 次 for times. He has been to Beijing three times in his life.',
            },
            { do: 'Answer 你呢?', see: 'You say “我没看过。” Wǒ méi kànguo. I never have. He chuckles: “没关系！” Méi guānxi. That’s all right. “Start with the headlines.”' },
          ],
          record: 'Write two things you have done and two you have never done, in pinyin.',
          after: 'Experience and absence: 过 and 没. Between them you can tell somebody who you are.',
        },
      },
      { say: 'Notice that you never needed “ever” or “have”. 过 carries both. Chinese packs a lot into a small syllable.' },
      { speak: { text: '我去过中国。', say: 'Wǒ qùguo Zhōngguó. · woh chyew-gwoh johng-gwoh', means: 'I have been to China.' } },
      { speak: { text: '我没吃过饺子。', say: 'Wǒ méi chīguo jiǎozi. · woh may chrr-gwoh jyow-dzuh', means: 'I have never eaten dumplings.' } },
      { speak: { text: '我昨天没去超市。', say: 'Wǒ zuótiān méi qù chāoshì. · woh dzwoh-tyen may chyew chow-shrr', means: 'I did not go to the supermarket yesterday.' } },
      { translate: { ask: 'Type in pinyin: I have been to China.', accept: ['wǒ qùguo zhōngguó', 'wǒ qù guo zhōngguó', '我去过中国'], hint: 'I + qù + guo + China' } },
      { translate: { ask: 'Type in pinyin: I did not go to the supermarket yesterday.', accept: ['wǒ zuótiān méi qù chāoshì', 'wǒ zuótiān méiyǒu qù chāoshì', 'zuótiān wǒ méi qù chāoshì', 'zuótiān wǒ méiyǒu qù chāoshì', '我昨天没去超市', '我昨天没有去超市', '昨天我没去超市', '昨天我没有去超市'], hint: 'yesterday + méi + go + supermarket, no le' } },
      { translate: { ask: 'Type in pinyin: He has never eaten dumplings.', accept: ['tā méi chīguo jiǎozi', 'tā cónglái méi chīguo jiǎozi', 'tā méiyǒu chīguo jiǎozi', 'tā cónglái méiyǒu chīguo jiǎozi', '他没吃过饺子', '他从来没吃过饺子', '她没吃过饺子', '她从来没吃过饺子', '他没有吃过饺子', '他从来没有吃过饺子'], hint: 'he + méi + chī + guo + dumplings' } },
      { listen: { text: '我没去过中国', ask: 'What does the speaker say?', replies: ['I have never been to China.', 'I went to China yesterday.', 'I do not want to go to China.'], right: 0, why: 'Wǒ méi qùguo Zhōngguó. 没 and 过 together: never been.' } },
      { listen: { text: '你吃过饺子吗', ask: 'What does she ask?', replies: ['Did you eat dumplings yesterday?', 'Have you ever eaten dumplings?', 'Do you like dumplings?'], right: 1, why: 'Nǐ chīguo jiǎozi ma? 过 makes it “have you ever”, not “did you yesterday”.' } },
      { explain: { ask: 'Explain to a friend when to use 了 and when to use 过, with one example of each.', look: ['了', '过', 'finished', 'experience', 'ever'], model: '了 right after the verb says a particular action was completed (我买了一本书). 过 says you have done it at least once in your life (我去过北京). A “have you ever” question uses 过.' } },
      { pause: PAUSE },
    ],
    recap: [
      '过 right after the verb says you have done it before: 我去过中国. Ask with 吗: 你吃过饺子吗？',
      '没 before the verb says it did not happen or has not: 我没去过. Never use 不 with 过.',
      'With an action verb, 没 and 了 do not appear together: 我昨天去了超市 becomes 我昨天没去超市.',
      '次 counts the times (去过两次), and 从来没 means never ever.',
    ],
    words: [
      { term: '过 (guo)', means: 'have ever (experience marker)', say: 'gwoh (light)' },
      { term: '没 (méi)', means: 'not (for what did not happen)', say: 'may (rising)' },
      { term: '次 (cì)', means: 'time, occasion', say: 'tsrr (falling)' },
      { term: '从来 (cónglái)', means: 'all along (with 没: never)', say: 'tsohng-ligh' },
      { term: '饺子 (jiǎozi)', means: 'dumplings', say: 'jyow-dzuh' },
      { term: '报纸 (bàozhǐ)', means: 'newspaper', say: 'bow-jrr' },
      { term: '中国 (Zhōngguó)', means: 'China', say: 'johng-gwoh' },
      { term: '北京 (Běijīng)', means: 'Beijing', say: 'bay-jeeng' },
      { term: '烤鸭 (kǎoyā)', means: 'roast duck', say: 'cow-yah' },
      { term: '没关系 (méi guānxi)', means: 'no problem, it’s fine', say: 'may gwahn-shee' },
    ],
    homework: {
      deed: 'Write five “have you ever” questions in Chinese',
      how: 'Write five questions in the form 你……过吗？ (你吃过饺子吗？ 你去过中国吗？ 你看过中文报纸吗？) with verbs you know. Answer each about yourself in writing: 去过 or 没去过, 吃过 or 没吃过. Then ask two real people the English version and write what they said in Chinese: 他去过, 她没吃过.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin201-3',
    title: 'When, where and how it happened: the 是 … 的 pattern',
    minutes: 14,
    goals: [
      'Ask and tell when, where and how a past event happened with 是 … 的',
      'Put the thing you are talking about first: 这本书是我买的',
      'Say “not” with 不是 … 的, never 没',
    ],
    steps: [
      {
        say: 'So far you said that something happened. Now people want details: when, how, with whom. For those, Chinese wraps the sentence in 是 … 的.',
        board: {
          title: '是 … 的 : the details',
          lines: [
            '我去了北京。 I went to Beijing. (the news)',
            '我是昨天去的。 Wǒ shì zuótiān qù de.',
            '   It was yesterday that I went.',
            '是 before the detail · 的 at the end',
          ],
        },
      },
      {
        say: 'The event is already known. You both know I came. What you ask is when, where, how or who. Put 是 before that detail, and 的 at the end.',
        board: {
          title: 'The pattern',
          lines: [
            'Subject + 是 + DETAIL + verb + 的',
            '我是昨天来的。 Wǒ shì zuótiān lái de.',
            '   I came yesterday.',
            '你是什么时候来的？ — When did you come?',
          ],
        },
      },
      { phrase: { text: '你是什么时候来的？', say: 'Nǐ shì shénme shíhou lái de? · nee shrr shun-muh shrr-hoh ligh duh', means: 'When did you come?' } },
      { phrase: { text: '我是昨天来的。', say: 'Wǒ shì zuótiān lái de. · woh shrr dzwoh-tyen ligh duh', means: 'I came yesterday.' } },
      {
        say: 'For where, the detail is 在 and a place. You know 在 from CHIN 104. 大学 dàxué is a university.',
        board: {
          title: 'Where it happened',
          lines: [
            '你是在哪儿学的中文？',
            '   Nǐ shì zài nǎr xué de Zhōngwén?',
            '   Where did you learn Chinese?',
            '我是在大学学的。 Wǒ shì zài dàxué xué de.',
          ],
        },
      },
      {
        say: 'For how, the detail is 怎么, or a way of going. 坐 zuò, to ride, you know from CHIN 104. For with whom, use 跟 … 一起: with someone.',
        board: {
          title: 'How, and with whom',
          lines: [
            '你是怎么来的？ — How did you come?',
            '我是坐地铁来的。 Wǒ shì zuò dìtiě lái de.',
            '我是跟朋友一起来的。',
            '   Wǒ shì gēn péngyou yìqǐ lái de.',
          ],
        },
      },
      { phrase: { text: '我是坐地铁来的。', say: 'Wǒ shì zuò dìtiě lái de. · woh shrr dzwoh dee-tyeh ligh duh', means: 'I came by subway.' } },
      { phrase: { text: '我是跟朋友一起来的。', say: 'Wǒ shì gēn péngyou yìqǐ lái de. · woh shrr gun pung-yoh ee-chee ligh duh', means: 'I came with a friend.' } },
      { say: 'You can also stress who did it: 是我做的 means “it was me who did it”. 是 goes before the person, and 的 closes the sentence.' },
      {
        check: {
          ask: 'A friend asks 你是怎么去的？ You went by train (火车 huǒchē). What do you say?',
          replies: ['我坐火车是去的。', '我去了坐火车。', '我是坐火车去的。'],
          right: 2,
          why: '是 goes before the detail, which is “by train”: 是坐火车去的. 的 closes the sentence.',
        },
      },
      { say: 'Think of it this way: 了 announces that an event happened. 是 … 的 comments on one detail of an event that is already known. So they do not mix.' },
      {
        say: 'Four things to remember. The event must be past and known. 是 can be dropped in casual speech, but 的 stays. “Not” is 不是 … 的, never 没. And never add 了.',
        board: {
          title: 'The rules',
          lines: [
            '1. A past event, already known',
            '2. 是 may drop: 我昨天来的。  的 stays.',
            '3. 她不是昨天来的。 Not 没.',
            '4. No 了 in the verb: ✗ 我是昨天来了的',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the plain news that you went, not a detail?',
          replies: ['我去北京了。', '我是跟朋友去的。', '我是在北京买的。'],
          right: 0,
          why: '我去北京了 just reports the event (了). The other two are 是 … 的 sentences about with whom and where.',
        },
      },
      { say: 'A test: 我是昨天去的 answers “when did you go?” It would be odd as an answer to 你去了吗？, which wants 去了 or 没去.' },
      {
        say: 'When the thing itself is the topic, say it first. 这本书是我昨天买的: this book, I bought it yesterday. The thing is first, and 的 closes the sentence.',
        board: {
          title: 'The thing first',
          lines: [
            '这本书是我昨天买的。',
            '   Zhè běn shū shì wǒ zuótiān mǎi de.',
            '   I bought this book yesterday.',
            '这是在北京买的。 Bought in Beijing.',
          ],
        },
      },
      { phrase: { text: '这本书是我昨天买的。', say: 'Zhè běn shū shì wǒ zuótiān mǎi de. · juh bun shoo shrr woh dzwoh-tyen my duh', means: 'I bought this book yesterday.' } },
      { say: 'In casual talk 是 often drops: 你怎么来的？ But keep it in 不是 … 的, and keep it when you want to stress the detail.' },
      {
        check: {
          ask: 'How do you say “She did not come yesterday”, if you want to stress the day?',
          replies: ['她没是昨天来的。', '她不是昨天来的。', '她不是昨天来了。'],
          right: 1,
          why: 'Negate the detail with 不是: 不是昨天来的. 没 negates a plain event, and 了 does not belong in this pattern.',
        },
      },
      { say: 'Mrs. Qiu has some photos on the teahouse table. She wants the details of each one. Go and tell her.' },
      {
        lab: {
          title: 'Mrs. Qiu’s photographs',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu has laid out photographs, and she is full of questions about each one.',
          steps: [
            { do: 'Look at the first photo', see: 'It shows a stone bridge. She asks: “这张照片是在哪儿拍的？” Zhè zhāng zhàopiàn shì zài nǎr pāi de? Where was this photo taken? (照片 photo, 拍 to take a photo.)' },
            {
              do: 'Say it was taken in Beijing',
              ask: 'Which answer says “It was taken in Beijing”?',
              replies: ['这是在北京拍的。', '这在北京拍是的。', '这拍了在北京。'],
              right: 0,
              why: '是 + 在北京 + 拍 + 的: the detail is where. 的 closes it.',
            },
            { do: 'She asks who took it', see: 'She asks: “是谁拍的？” Shì shéi pāi de? Who took it? (谁 shéi means who.) A friend of yours did.' },
            {
              do: 'Say a friend took it',
              ask: 'Which answer says “My friend took it”?',
              replies: ['我朋友是拍的。', '是拍我朋友的。', '是我朋友拍的。'],
              right: 2,
              why: 'The detail is who, and it sits right after 是: 是我朋友拍的.',
            },
            {
              do: 'Ask her when she took hers',
              ask: 'Which question asks “When was it taken?”',
              replies: ['是哪儿拍的？', '什么拍的时候？', '是什么时候拍的？'],
              right: 2,
              why: '是什么时候拍的: 是 + the question word, then the verb and 的. 什么时候 means when.',
            },
          ],
          record: 'Pick a trip or a picture. Write three 是 … 的 sentences: when, how, with whom.',
          after: 'The photographer asks details, not news. Whenever the question is when, where, how or who, reach for 是 … 的.',
        },
      },
      { say: 'Notice that Mrs. Qiu never asked whether you took the photo. She knew you did. She wanted the details.' },
      { speak: { text: '我是昨天来的。', say: 'Wǒ shì zuótiān lái de. · woh shrr dzwoh-tyen ligh duh', means: 'I came yesterday.' } },
      { speak: { text: '我是坐地铁来的。', say: 'Wǒ shì zuò dìtiě lái de. · woh shrr dzwoh dee-tyeh ligh duh', means: 'I came by subway.' } },
      { speak: { text: '你是怎么来的？', say: 'Nǐ shì zěnme lái de? · nee shrr dzun-muh ligh duh', means: 'How did you come?' } },
      { translate: { ask: 'Type in pinyin: I came by subway.', accept: ['wǒ shì zuò dìtiě lái de', 'wǒ zuò dìtiě lái de', '我是坐地铁来的', '我坐地铁来的'], hint: 'I + shì + ride the subway + come + de' } },
      { translate: { ask: 'Type in pinyin: I learned Chinese at the university.', accept: ['wǒ shì zài dàxué xué de zhōngwén', 'wǒ shì zài dàxué xué zhōngwén de', 'wǒ zài dàxué xué de zhōngwén', '我是在大学学的中文', '我是在大学学中文的', '我在大学学的中文', '我在大学学中文的', 'wǒ zài dàxué xué zhōngwén de', 'wǒ shì zài dàxué xuéxí zhōngwén de', 'wǒ zài dàxué xuéxí zhōngwén de', '我是在大学学习中文的', '我在大学学习中文的'], hint: 'shì + zài dàxué + xué + de + Chinese' } },
      { translate: { ask: 'Type in pinyin: She did not come yesterday.', accept: ['tā bú shì zuótiān lái de', 'tā bù shì zuótiān lái de', 'tā zuótiān méi lái', 'tā zuótiān méiyǒu lái', 'zuótiān tā méi lái', '她不是昨天来的', '她昨天没来', '她昨天没有来', '昨天她没来', '他不是昨天来的', '他昨天没来', '他昨天没有来', '昨天他没来'], hint: 'she + not + yesterday + came; two ways work' } },
      { listen: { text: '我是坐火车来的', ask: 'How did the speaker come?', replies: ['By train', 'By subway', 'On foot'], right: 0, why: 'Wǒ shì zuò huǒchē lái de. 火车 is a train: the detail is how.' } },
      { listen: { text: '你是什么时候来的', ask: 'What is she asking?', replies: ['Why did you come?', 'How did you come?', 'When did you come?'], right: 2, why: 'Nǐ shì shénme shíhou lái de? 什么时候 is when.' } },
      { note: { prompt: 'Think of a trip you took. Write what happened, then the details: when, how, with whom.', example: 'I went to the beach. It was July, we drove, I went with my cousin.' } },
      { pause: PAUSE },
    ],
    recap: [
      '是 … 的 asks and tells the details of a past event: 你是什么时候来的？ 我是昨天来的.',
      'The detail goes right after 是: when, where (在 …), how (坐 …) or with whom (跟 … 一起).',
      '“Not” is 不是 … 的, never 没, and 了 is not used. In casual speech 是 can drop, 的 stays.',
      'To talk about a thing first: 这本书是我昨天买的.',
    ],
    words: [
      { term: '是……的 (shì … de)', means: 'the pattern for details of a past event', say: 'shrr … duh' },
      { term: '什么时候 (shénme shíhou)', means: 'when', say: 'shun-muh shrr-hoh' },
      { term: '怎么 (zěnme)', means: 'how', say: 'dzun-muh' },
      { term: '谁 (shéi)', means: 'who', say: 'shay' },
      { term: '坐 (zuò)', means: 'to ride, to sit', say: 'dzwoh' },
      { term: '地铁 (dìtiě)', means: 'subway', say: 'dee-tyeh' },
      { term: '火车 (huǒchē)', means: 'train', say: 'hwoh-chuh' },
      { term: '大学 (dàxué)', means: 'university', say: 'dah-shweh' },
      { term: '照片 (zhàopiàn)', means: 'photograph', say: 'jow-pyen' },
      { term: '拍 (pāi)', means: 'to take (a photo); to pat', say: 'pigh' },
      { term: '跟……一起 (gēn … yìqǐ)', means: 'together with …', say: 'gun … ee-chee' },
      { term: '朋友 (péngyou)', means: 'friend', say: 'pung-yoh' },
    ],
    homework: {
      deed: 'Describe a photo or trip with three 是……的 sentences',
      how: 'Pick a photo on your phone from a trip or an event. Write three 是……的 sentences about it in pinyin: when it was taken (是……拍的), where it was, and who was with you or who took it. Then write the question that would draw each one out: 是什么时候拍的？ 是在哪儿拍的？ 是谁拍的？ Say all six aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin201-4',
    title: 'Telling it in order: 先, 然后, 以后, … 的时候',
    minutes: 14,
    goals: [
      'Order events with 先, 然后 and 最后',
      'Place events with 以前, 以后 and … 的时候',
      'Tell a short story of your day in order',
    ],
    steps: [
      {
        say: 'You can say what happened, whether it ever did, and the details. Today you string events into a story with word order and a few small words.',
        board: {
          title: 'First, then, finally',
          lines: [
            '先 xiān — first',
            '然后 ránhòu — then, after that',
            '最后 zuìhòu — finally, in the end',
            '我先吃早饭，然后去上课。',
          ],
        },
      },
      { say: 'Read the example. Wǒ xiān chī zǎofàn, ránhòu qù shàngkè. I eat breakfast first, then go to class. Events come in the order they happen, one verb each.' },
      { phrase: { text: '我先吃早饭，然后去上课。', say: 'Wǒ xiān chī zǎofàn, ránhòu qù shàngkè. · woh shyen chrr dzow-fahn, rahn-hoh chyew shahng-kuh', means: 'I eat breakfast first, then go to class.' } },
      { say: 'You can drop 先 and just chain: 我吃早饭，然后去上课. But 先 makes the order unmistakable, and it shows you are about to say “then”.' },
      {
        say: 'Next, 以后 and 以前, after and before. They go at the END of the clause, the opposite of English. 吃了饭以后: after eating. 睡觉以前: before sleeping.',
        board: {
          title: 'After and before: at the end',
          lines: [
            '吃了饭以后，我去散步。',
            '   Chī le fàn yǐhòu, wǒ qù sànbù.',
            '   After eating, I take a walk.',
            '睡觉以前，我看书。 Shuìjiào yǐqián, wǒ kàn shū.',
          ],
        },
      },
      { phrase: { text: '吃了饭以后，我去散步。', say: 'Chī le fàn yǐhòu, wǒ qù sànbù. · chrr luh fahn ee-hoh, woh chyew sahn-boo', means: 'After eating, I take a walk.' } },
      {
        check: {
          ask: 'Which sentence says “After I ate, I went to class”?',
          replies: ['我去上课以后，吃了饭。', '吃了饭以后，我去上课。', '以后吃了饭，我去上课。'],
          right: 1,
          why: 'The first event is inside the clause with 以后 at its end: 吃了饭以后. The first reply turns the order around, and 以后 in front means “later”.',
        },
      },
      {
        say: 'One more: 后来 hòulái. It means “later”, but only about the past: 后来我回家了, later I went home. For the future, use 以后.',
        board: {
          title: '后来 vs 以后',
          lines: [
            '后来我回家了。 Later I went home. (past)',
            '以后我每天回家。 From now on I go home every day. (future)',
            '最后 = in the end, last of all',
          ],
        },
      },
      {
        say: 'Now “when”. A clause plus 的时候 means when that happens. The time clause comes first, then the main thing. 我吃饭的时候，他打电话来了.',
        board: {
          title: '…的时候: when …',
          lines: [
            '我吃饭的时候，他打电话来了。',
            '   Wǒ chī fàn de shíhou, tā dǎ diànhuà lái le.',
            '   When I was eating, he called.',
            '我小时候…。 When I was little…',
          ],
        },
      },
      { phrase: { text: '我吃饭的时候，他打电话来了。', say: 'Wǒ chī fàn de shíhou, tā dǎ diànhuà lái le. · woh chrr fahn duh shrr-hoh, tah dah dyen-hwah ligh luh', means: 'When I was eating, he called.' } },
      { say: 'Remember 小时候 from lesson one? It is short for 小的时候: when one was small. 的时候 is just a clause plus “when”.' },
      {
        say: 'Add 已经 yǐjīng, “already”. With 了 at the end it says something was already done by then. 我到家的时候，朋友已经走了: when I got home, my friend had left.',
        board: {
          title: '已经 … 了: already',
          lines: [
            '我到家的时候，朋友已经走了。',
            '   Wǒ dào jiā de shíhou, péngyou yǐjīng zǒu le.',
            '   When I got home, my friend had already left.',
            '已经 before the verb · 了 at the end',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence means “When I got home, my friend had already left”?',
          replies: ['朋友已经走了，我到家的时候。', '我到家，朋友走的时候已经了。', '我到家的时候，朋友已经走了。'],
          right: 2,
          why: 'The time clause first (到家的时候), then the main clause with 已经 before the verb and 了 at the end.',
        },
      },
      {
        say: 'Putting a story together: in a chain of events, often only the last verb wears 了. 昨天我先去超市，然后去银行，最后回家了. One 了 closes the whole story.',
        board: {
          title: 'A story in order',
          lines: [
            '昨天我先去超市，然后去银行，',
            '最后回家了。',
            'Zuótiān wǒ xiān qù chāoshì, ránhòu qù yínháng,',
            'zuìhòu huí jiā le.',
          ],
        },
      },
      { phrase: { text: '昨天我先去超市，然后去银行，最后回家了。', say: 'Zuótiān wǒ xiān qù chāoshì, ránhòu qù yínháng, zuìhòu huí jiā le.', means: 'Yesterday I went to the supermarket, then the bank, then home.' } },
      { say: 'Tell your own day aloud as you walk somewhere. Stories are easier spoken than written, and the order words will start to come on their own.' },
      {
        check: {
          ask: 'Choose the word that fits: 我先吃饭，___去上课。 (and then)',
          replies: ['最后', '然后', '以前'],
          right: 1,
          why: '然后 means “and then”, the next step. 最后 would mean the last one of all, and 以前 means before.',
        },
      },
      { say: 'Old Zhang has a short news story at the newspaper board, cut into strips and shuffled. He wants the order. Put it right.' },
      {
        lab: {
          title: 'Put the story in order',
          at: 2,
          intro: 'Come over to the newspaper board. Old Zhang has cut a short story into strips, and you must put them in order.',
          steps: [
            { do: 'Read the three strips', see: 'A: 最后他回家了。 B: 他先去超市。 C: 然后他去银行。 Old Zhang taps the board: “Which comes first?”' },
            {
              do: 'Put them in order',
              ask: 'Which order tells the story?',
              replies: ['A, B, C', 'C, A, B', 'B, C, A'],
              right: 2,
              why: '先 means first (B), 然后 means then (C), and 最后 means finally (A): B, C, A.',
            },
            {
              do: 'Read his next line',
              ask: 'He adds 他回家以后，打了电话. Which happened first?',
              replies: ['He made a call.', 'They were at the same time.', 'He got home.'],
              right: 2,
              why: '以后 follows the first event: 回家以后 means after he got home. The call came second.',
            },
            {
              do: 'Read his last line',
              ask: 'He adds 他看报纸的时候喝茶. What does it mean?',
              replies: ['He reads the paper after drinking tea.', 'He drinks tea when he reads the paper.', 'He read the paper, then drank tea.'],
              right: 1,
              why: '…的时候 means “when/while”: the two things happen together. 他看报纸的时候喝茶: he drinks tea as he reads.',
            },
          ],
          record: 'Write your own three-strip story about this morning, in pinyin, with 先, 然后, 最后.',
          after: 'Order, then 以后 and 的时候: that is how a story holds together in Chinese.',
        },
      },
      { say: 'Well done. A story in order, with the clock words in the right places: that is all a Chinese anecdote needs.' },
      { speak: { text: '我先吃早饭，然后去上课。', say: 'Wǒ xiān chī zǎofàn, ránhòu qù shàngkè. · woh shyen chrr dzow-fahn, rahn-hoh chyew shahng-kuh', means: 'I eat breakfast first, then go to class.' } },
      { speak: { text: '吃了饭以后，我去散步。', say: 'Chī le fàn yǐhòu, wǒ qù sànbù. · chrr luh fahn ee-hoh, woh chyew sahn-boo', means: 'After eating, I take a walk.' } },
      { speak: { text: '我吃饭的时候，他打电话来了。', say: 'Wǒ chī fàn de shíhou, tā dǎ diànhuà lái le.', means: 'When I was eating, he called.' } },
      { translate: { ask: 'Type in pinyin: I ate first, then went to class.', accept: ['wǒ xiān chī fàn ránhòu qù shàngkè', 'wǒ xiān chī zǎofàn ránhòu qù shàngkè', 'wǒ xiān chī le fàn ránhòu qù shàngkè', 'wǒ xiān chī fàn ránhòu qù shàngkè le', 'wǒ xiān chī zǎofàn ránhòu qù shàngkè le', '我先吃饭，然后去上课', '我先吃早饭，然后去上课', '我先吃了饭，然后去上课', '我先吃饭，然后去上课了', '我先吃早饭，然后去上课了'], hint: 'I + xiān + eat + ránhòu + go to class' } },
      { translate: { ask: 'Type in pinyin: When I got home, my friend had already left.', accept: ['wǒ dào jiā de shíhou péngyou yǐjīng zǒu le', 'wǒ dào jiā de shíhou, péngyou yǐjīng zǒu le', '我到家的时候，朋友已经走了'], hint: 'arrive home + de shíhou, friend + yǐjīng + zǒu (leave) + le' } },
      { translate: { ask: 'Type in pinyin: After eating, I took a walk.', accept: ['chī le fàn yǐhòu wǒ qù sànbù', 'chī fàn yǐhòu wǒ qù sànbù', 'chī le fàn yǐhòu wǒ qù sànbù le', 'chī fàn yǐhòu wǒ qù sànbù le', '吃了饭以后，我去散步', '吃饭以后，我去散步', '吃了饭以后，我去散步了', '吃饭以后，我去散步了'], hint: 'eat + yǐhòu at the end, then I go for a walk' } },
      { listen: { text: '我睡觉以前看书', ask: 'When does the speaker read?', replies: ['Before sleeping', 'After sleeping', 'While sleeping'], right: 0, why: 'Wǒ shuìjiào yǐqián kàn shū. 以前 ends the clause: before sleeping.' } },
      { listen: { text: '先喝茶，然后吃饭', ask: 'What happens first?', replies: ['Eating', 'Both at once', 'Drinking tea'], right: 2, why: 'Xiān hē chá, ránhòu chī fàn. 先 marks the first event: tea. Eating is next.' } },
      { note: { prompt: 'Tell yesterday in five sentences, in order, using 先, 然后 and 最后 at least once each.', example: 'Zuótiān wǒ xiān … ránhòu … zuìhòu …' } },
      { pause: PAUSE },
    ],
    recap: [
      '先, 然后, 最后 order events: first, then, finally. Word order follows the order of events.',
      '以前 and 以后 close a clause: 睡觉以前, 吃了饭以后. 后来 means later, in the past only.',
      'A clause + 的时候 means when: 我吃饭的时候, 他打电话来了. The time clause comes first.',
      '已经 … 了 says already; in a chain of events, often only the last verb carries 了.',
    ],
    words: [
      { term: '先 (xiān)', means: 'first', say: 'shyen' },
      { term: '然后 (ránhòu)', means: 'then, after that', say: 'rahn-hoh' },
      { term: '最后 (zuìhòu)', means: 'finally, in the end', say: 'dzway-hoh' },
      { term: '以后 (yǐhòu)', means: 'after, later', say: 'ee-hoh' },
      { term: '后来 (hòulái)', means: 'later (in the past)', say: 'hoh-ligh' },
      { term: '……的时候 (de shíhou)', means: 'when …, at the time of …', say: 'duh shrr-hoh' },
      { term: '已经 (yǐjīng)', means: 'already', say: 'ee-jeeng' },
      { term: '打电话 (dǎ diànhuà)', means: 'to make a phone call', say: 'dah dyen-hwah' },
      { term: '回家 (huí jiā)', means: 'to go home', say: 'hway jyah' },
      { term: '散步 (sànbù)', means: 'to take a walk', say: 'sahn-boo' },
      { term: '上课 (shàngkè)', means: 'to go to class, attend class', say: 'shahng-kuh' },
      { term: '早饭 (zǎofàn)', means: 'breakfast', say: 'dzow-fahn' },
      { term: '睡觉 (shuìjiào)', means: 'to sleep', say: 'shway-jyow' },
      { term: '银行 (yínháng)', means: 'bank', say: 'een-hahng' },
    ],
    homework: {
      deed: 'Write a five-sentence story of your day in Chinese, in order',
      how: 'Take yesterday or this morning. Write five sentences in pinyin that tell it in order: use 先, 然后 and 最后 once each, add one with 以后 or 以前, and one with 的时候. Put 了 on the last verb of the chain. Read it aloud, then tell the same story in English to see whether the order is the same.',
    },
  },
];

export const EXAM = [
  {
    ask: 'How does Mandarin show that something happened yesterday?',
    replies: ['By changing the verb’s ending', 'By a time word like 昨天 before the verb', 'By adding 吗 to the sentence', 'By putting the verb at the end'],
    right: 1,
    why: 'Chinese verbs never change. A time word (昨天, 上星期, 去年) before the verb tells when.',
  },
  {
    ask: 'Which sentence correctly says “I bought a book”?',
    replies: ['我买书了一本。', '我了买一本书。', '我买一本了书。', '我买了一本书。'],
    right: 3,
    why: '了 goes straight after the verb, followed by an amount and the thing: 买了一本书.',
  },
  {
    ask: 'Which sentence is a past habit and so does NOT take 了?',
    replies: ['以前我每天喝茶。', '我昨天买了一本书。', '我吃了三个饺子。', '她喝了两杯茶。'],
    right: 0,
    why: '“Every day” makes it a habit, not one finished event. The others are single completed events.',
  },
  {
    ask: 'A friend asks 你去过中国吗？ You have never been. What do you say?',
    replies: ['我不去过。', '我没去了。', '我没去过。', '我去不过。'],
    right: 2,
    why: '没去过: 没 for “not”, 过 for the experience. 不 cannot go with 过, and 没 does not take 了 here.',
  },
  {
    ask: 'What is the difference between 我去了北京 and 我去过北京?',
    replies: ['No difference at all', '了 is for the future, 过 is for the past', '了 reports a trip as news, 过 says it is in my experience', '了 is polite, 过 is casual'],
    right: 2,
    why: '去了 is a particular completed trip. 去过 says it is part of your life: I have been there.',
  },
  {
    ask: 'How do you say “I did not go to the supermarket yesterday”?',
    replies: ['我昨天没去超市。', '我昨天没去了超市。', '我昨天不去超市了。', '我没昨天去超市了。'],
    right: 0,
    why: '没 + verb, no 了: 我昨天没去超市. 没 and 了 do not appear together here.',
  },
  {
    ask: 'You ask 你是怎么来的？ and your friend answers 我是坐地铁来的. What is the sentence about?',
    replies: ['That he came, as news', 'That he will come', 'How he came: the detail of a known event', 'That he has never come'],
    right: 2,
    why: '是 … 的 asks about the details (when, where, how, with whom) of an event you both know happened.',
  },
  {
    ask: 'How do you say “She did not come yesterday” when the day is what matters?',
    replies: ['她没是昨天来的。', '她不是昨天来了。', '她是昨天没来的。', '她不是昨天来的。'],
    right: 3,
    why: 'Negate the detail with 不是 … 的. 没 is for a plain event and 了 has no place in this pattern.',
  },
  {
    ask: 'Which sentence means “After I ate, I went for a walk”?',
    replies: ['我去散步以后，吃了饭。', '吃了饭以后，我去散步。', '以后我吃饭，去散步。', '吃饭散步以后我去。'],
    right: 1,
    why: '以后 closes the first clause: 吃了饭以后. Then the second event follows: 我去散步.',
  },
  {
    ask: 'Which sentence means “When I got home, my friend had already left”?',
    replies: ['朋友已经走了，我到家的时候。', '我到家，已经朋友走的时候了。', '我已经到家的时候，朋友走。', '我到家的时候，朋友已经走了。'],
    right: 3,
    why: 'The time clause comes first (我到家的时候), then 朋友已经走了 with 已经 before the verb and 了 at the end.',
  },
];
