// CHIN 103 — Getting Things Done in Chinese. Professor Meilin Ouyang, the Four
// Tones Room in the Moon Gate Pavilion. The third Mandarin class: ordering at a
// restaurant (我要, 我想 and 请), the measure words 个, 杯, 瓶, 碗, 本, 张, money
// and bargaining (多少钱, 块, 太贵了), and asking for help (请问, 可以 … 吗 and
// the A-not-A question). Simplified characters, as used in mainland China. A
// `say` line gives the pinyin first, then a plain-letter respelling; pinyin
// shows the tone changes you actually hear for 一 and 不, not for the third
// tone (which the lessons describe). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin103-1',
    title: 'Wanting and ordering: 我要, 我想 and 请 at a restaurant',
    minutes: 14,
    goals: [
      'Order food and drinks with 我要 and 我想',
      'Ask politely for the menu and the bill with 请',
      'Avoid the trap of 想 before a noun',
    ],
    steps: [
      {
        say: 'Welcome back. You can greet, count and tell the time. Today you get fed. You will order a whole meal in Chinese, from the menu to the bill.',
        board: {
          title: 'CHIN 103 · Getting Things Done',
          lines: [
            '我要 wǒ yào — I want (firm and direct)',
            '我想 wǒ xiǎng — I would like to… (softer)',
            '请 qǐng — please, always at the front',
            'Today: one restaurant, from menu to bill',
          ],
        },
      },
      { say: 'A waiter reaches your table and asks the question you will hear a hundred times. Listen to the tones.' },
      { phrase: { text: '你要什么？', say: 'Nǐ yào shénme? · nee yow shun-muh', means: 'What do you want?' } },
      {
        say: 'Look at where 什么 sits. English moves “what” to the front. Chinese does not. 什么 stays right where the answer will go.',
        board: {
          title: '你要什么? — the question and the answer',
          lines: [
            '你要什么？ Nǐ yào shénme?  What do you want?',
            '我要茶。 Wǒ yào chá.  I want tea.',
            'The answer goes exactly where 什么 stood',
            '要 yào = to want; to need; to order',
            'No “do”, no reordering: 你 + 要 + 什么',
          ],
        },
      },
      { say: 'Say yào with a sharp fall, like a door shutting. Sing it down from high to low. A flat “yao” is a different word, or none at all.' },
      { phrase: { text: '我要茶。', say: 'Wǒ yào chá. · wuh yow chah', means: 'I want tea. / I’ll have tea.' } },
      { speak: { text: '我要水。', say: 'Wǒ yào shuǐ. · wuh yow shway', means: 'I’ll have water.' } },
      {
        say: 'You will meet these on almost every menu. You already know 茶, 水 and 吃. The rest are new. Each one is a very good meal.',
        board: {
          title: 'On the menu',
          lines: [
            '米饭 mǐfàn rice · 面条 miàntiáo noodles',
            '饺子 jiǎozi dumplings · 汤 tāng soup',
            '茶 chá tea · 水 shuǐ water',
            '咖啡 kāfēi coffee',
            '吃 chī to eat → 吃饺子 · 喝 hē to drink → 喝茶',
          ],
        },
      },
      {
        check: {
          ask: 'A waiter asks 你要什么？ and you want noodles. What do you say?',
          replies: ['我是面条。', '我要面条。', '面条要我。'],
          right: 1,
          why: '我要 plus the thing. 我是 means “I am”, so 我是面条 says you are the noodles. And 面条要我 says the noodles want you.',
        },
      },
      { say: 'Many Chinese menus have photos. You can always point and say 这个, zhège, “this one”, and add 请. You will drill 这 properly next lesson.' },
      { say: 'To refuse, use 不要. The 不 changes to bú before a fourth tone, and yào is fourth tone. Same rule as bú kèqi in CHIN 101.' },
      { phrase: { text: '不要，谢谢。', say: 'Bú yào, xièxie. · boo yow, shyeh-shyeh', means: 'No, thank you.' } },
      { speak: { text: '不要，谢谢。', say: 'Bú yào, xièxie. · boo yow, shyeh-shyeh', means: 'No, thank you.' } },
      {
        say: 'To be softer, use 想, xiǎng: would like. But 想 wants a verb after it, not a noun. 我想喝茶: I would like to drink tea.',
        board: {
          title: '想 xiǎng + a verb',
          lines: [
            '我想喝茶。 Wǒ xiǎng hē chá.  I’d like some tea.',
            '我想吃饺子。 Wǒ xiǎng chī jiǎozi.  I’d like dumplings.',
            'Pattern: 想 + verb (吃, 喝) + the thing',
            'DANGER: 想 + a noun = to miss that thing',
            '我想妈妈 wǒ xiǎng māma = I miss my mom',
          ],
        },
      },
      { phrase: { text: '我想喝茶。', say: 'Wǒ xiǎng hē chá. · wuh shyahng huh chah', means: 'I’d like to drink some tea.' } },
      { speak: { text: '我想吃饺子。', say: 'Wǒ xiǎng chī jiǎozi. · wuh shyahng chrr jyow-dzuh', means: 'I’d like to eat dumplings.' } },
      {
        check: {
          ask: 'You want to say “I would like to drink coffee.” Which sentence is right?',
          replies: ['我想是咖啡。', '我想咖啡。', '我想喝咖啡。'],
          right: 2,
          why: '想 needs a verb: 我想喝咖啡. Without 喝, 我想咖啡 sounds like “I miss coffee” or “I’m thinking of coffee”, not an order.',
        },
      },
      {
        say: 'Both are fine. In a restaurant, 我要 is normal and not rude. 我想要 adds a little softness, and 我想吃 is the gentlest of all.',
        board: {
          title: 'Three ways to order',
          lines: [
            '我要面条。 firm, and perfectly normal',
            '我想要面条。 “I would like noodles.”',
            '我想吃面条。 “I’d like to eat noodles.”',
            'Always add 谢谢 xièxie when it arrives',
          ],
        },
      },
      {
        say: 'Now 请. In English, “please” trails behind. In Chinese it leads: 请 plus the request. 请给我菜单. Please give me the menu.',
        board: {
          title: '请 qǐng — please',
          lines: [
            '请给我菜单。 Qǐng gěi wǒ càidān.',
            '   Please give me the menu.',
            '请坐。 Qǐng zuò.  Please sit down.',
            '给 gěi = to give · 菜单 càidān = menu',
            '请 goes first, then the request',
          ],
        },
      },
      { phrase: { text: '请给我菜单。', say: 'Qǐng gěi wǒ càidān. · cheeng gay wuh tsigh-dahn', means: 'Please give me the menu.' } },
      { speak: { text: '请给我菜单。', say: 'Qǐng gěi wǒ càidān. · cheeng gay wuh tsigh-dahn', means: 'Please give me the menu.' } },
      { say: 'To catch a waiter’s eye, call 服务员, fúwùyuán, a little louder than you would at home. It is normal there, not rude. For the bill, say 买单.' },
      { phrase: { text: '服务员，买单。', say: 'Fúwùyuán, mǎidān. · foo-woo-ywen, my-dahn', means: 'Waiter, the check, please.' } },
      { say: 'Time to try it for real. At the demonstration table I have laid out a little restaurant. You are the guest, and I am your very patient waiter.' },
      {
        lab: {
          title: 'Ordering at a restaurant table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid it like a small restaurant: a menu card, a teapot, a bowl. You are the guest.',
          steps: [
            { do: 'Sit down and open the menu card', see: 'The card lists 米饭, 面条, 饺子, 汤, 茶 and 咖啡. You can read the names now, and even point if you forget a word.' },
            {
              do: 'Wave the waiter over',
              ask: 'What do you call out?',
              replies: ['老师！ Lǎoshī!', '服务员！ Fúwùyuán!', '你好吗？ Nǐ hǎo ma?'],
              right: 1,
              why: 'Fúwùyuán is waiter or server. Lǎoshī means teacher, and nǐ hǎo ma asks how someone is.',
            },
            {
              do: 'Say what you feel like eating',
              ask: 'You say 我想面条. What does the waiter hear?',
              replies: ['I would like noodles.', 'I am noodles.', 'I miss noodles.'],
              right: 2,
              why: '想 right before a noun means to miss or to think of. To order, say 我要面条 or 我想吃面条.',
            },
            {
              do: 'Order a pot of tea',
              ask: 'Which version is the softest and most polite?',
              replies: ['茶。', '我要茶。', '我想喝茶。'],
              right: 2,
              why: 'All three work, but 我想喝茶 is the gentlest. Just 茶 alone is how people order among friends in a hurry.',
            },
            { do: 'Ask for the bill', see: 'You say 服务员，买单. She nods and brings it. In many restaurants you pay at the counter, or scan a code on the table, rather than hand money to the waiter.' },
          ],
          record: 'Write your own order for a meal you love: one sentence with 我要 and one with 我想.',
          after: 'You just ordered a whole meal in Chinese. Take this to any Chinese restaurant. They will love it.',
        },
      },
      { say: 'Notice what you did. You never said a long sentence. Real ordering is short: want, thing, please. That is why it is such a good first skill.' },
      { note: { prompt: 'In your own words: when do you use 要, when 想, and what goes wrong if 想 meets a noun?', example: '要 + noun is a firm order. 想 + verb is softer. 想 + noun means I miss it.' } },
      { translate: { ask: 'Type in pinyin: I want water.', accept: ['Wǒ yào shuǐ.', 'wo yao shui', '我要水'], hint: 'wǒ + want + water' } },
      { translate: { ask: 'Type in pinyin: I would like to drink coffee.', accept: ['Wǒ xiǎng hē kāfēi.', 'wo xiang he kafei', '我想喝咖啡'], hint: 'wǒ + would like + drink + coffee' } },
      { translate: { ask: 'Type in pinyin: Please give me the menu.', accept: ['Qǐng gěi wǒ càidān.', 'qing gei wo caidan', '请给我菜单'], hint: 'qǐng + give + me + menu' } },
      { listen: { text: '我想吃饺子。', ask: 'What does she want?', replies: ['Dumplings, to eat', 'Tea, to drink', 'Noodles, to eat'], right: 0, why: 'Wǒ xiǎng chī jiǎozi: I would like to eat dumplings. Chī is eat, and jiǎozi is dumplings.' } },
      { listen: { text: '请给我菜单。', ask: 'What did she ask for?', replies: ['The bill', 'The menu', 'Some water'], right: 1, why: 'Qǐng gěi wǒ càidān: please give me the menu. Mǎidān would have been the bill.' } },
      {
        check: {
          ask: 'Where does 请 go in “Please give me the menu”?',
          replies: ['In front: 请给我菜单', 'At the end: 给我菜单请', 'In the middle of the verb'],
          right: 0,
          why: 'In Chinese 请 leads the request. Trailing “please” is an English habit that sounds odd.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      '我要 + noun is a normal, firm order. 我想 + verb is softer.',
      '想 before a noun means to miss, so say 我想喝 or 我想吃, not 我想茶.',
      '请 leads the request: 请给我菜单. Call a waiter with 服务员, ask for the bill with 买单.',
      '什么 stays where the answer will go: 你要什么？ 我要茶.',
    ],
    words: [
      { term: '要 (yào)', means: 'to want; to need; to order', say: 'yow (falling)' },
      { term: '想 (xiǎng)', means: 'would like to; to miss; to think', say: 'shyahng (low)' },
      { term: '请 (qǐng)', means: 'please', say: 'cheeng (low)' },
      { term: '什么 (shénme)', means: 'what', say: 'shun-muh' },
      { term: '菜单 (càidān)', means: 'menu', say: 'tsigh-dahn' },
      { term: '服务员 (fúwùyuán)', means: 'waiter, server', say: 'foo-woo-ywen' },
      { term: '米饭 (mǐfàn)', means: 'cooked rice', say: 'mee-fahn' },
      { term: '面条 (miàntiáo)', means: 'noodles', say: 'myen-tyow' },
      { term: '饺子 (jiǎozi)', means: 'dumplings', say: 'jyow-dzuh' },
      { term: '汤 (tāng)', means: 'soup', say: 'tahng (high, level)' },
      { term: '咖啡 (kāfēi)', means: 'coffee', say: 'kah-fay' },
      { term: '喝 (hē)', means: 'to drink', say: 'huh (high, level)' },
      { term: '给 (gěi)', means: 'to give', say: 'gay (low)' },
      { term: '买单 (mǎidān)', means: 'the bill, please', say: 'my-dahn' },
    ],
    homework: {
      deed: 'Order a Chinese meal on paper and out loud, with 我要 and 请',
      how: 'Look up the menu of a Chinese restaurant online, or visit one. Write a three-item order in pinyin using 我要 or 我想 + a verb, plus 请 for the menu or the bill. Say it aloud three times. If you can go, say 请给我菜单 to the server. Most will smile and answer in either language.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin103-2',
    title: 'Measure words: 个, 杯, 瓶, 碗, 本, 张',
    minutes: 14,
    goals: [
      'Count things with 个, 杯, 瓶, 碗, 本 and 张',
      'Say 一 and 两 correctly before a measure word',
      'Order a quantity: 我要两杯茶',
    ],
    steps: [
      {
        say: 'In English you can say “two apples”. In Chinese you cannot say “two apple”. A counting word must sit between the number and the noun: a measure word.',
        board: {
          title: 'Number + measure word + noun',
          lines: [
            '两个苹果 liǎng gè píngguǒ  two apples',
            '一杯茶 yì bēi chá  one cup of tea',
            '三本书 sān běn shū  three books',
            'You met 个 in CHIN 102. Today: five more',
          ],
        },
      },
      { say: 'English does it too, when it has to: a cup of tea, a sheet of paper, a pair of shoes. Chinese simply does it for almost every noun.' },
      { say: '个 is the all-purpose one. If you forget the right word, 个 will be understood. But the right measure word sounds like you know the language.' },
      {
        say: 'Start with containers. A drink is counted by what it sits in: a cup or glass, 杯 bēi; a bottle, 瓶 píng; a bowl, 碗 wǎn.',
        board: {
          title: 'Containers: 杯, 瓶, 碗',
          lines: [
            '杯 bēi — cup, glass: 一杯茶 yì bēi chá',
            '瓶 píng — bottle: 一瓶水 yì píng shuǐ',
            '碗 wǎn — bowl: 一碗米饭 yì wǎn mǐfàn',
            '一碗汤 yì wǎn tāng · 一碗面条 yì wǎn miàntiáo',
            'Counted by the container, not by the drink',
          ],
        },
      },
      { say: 'Say each with the measure word on its own beat: yì-bēi-chá. Do not slide them together into one blur. Chinese syllables stay separate.' },
      { phrase: { text: '我要一杯茶。', say: 'Wǒ yào yì bēi chá. · wuh yow ee bay chah', means: 'I’ll have a cup of tea.' } },
      { phrase: { text: '请给我一瓶水。', say: 'Qǐng gěi wǒ yì píng shuǐ. · cheeng gay wuh ee peeng shway', means: 'Please give me a bottle of water.' } },
      { speak: { text: '我要一碗米饭。', say: 'Wǒ yào yì wǎn mǐfàn. · wuh yow ee wahn mee-fahn', means: 'I’ll have a bowl of rice.' } },
      {
        say: 'Did you hear 一 change? Alone it is yī. Before a fourth tone it becomes yí. Before tones one, two and three it is yì. You always write 一.',
        board: {
          title: 'How 一 changes its sound',
          lines: [
            'yí before a 4th tone: yí gè (个 is 4th)',
            'yì before 1st, 2nd, 3rd: yì bēi, yì píng, yì wǎn',
            'Writing: always 一. Only the sound changes',
            '两 liǎng: “two” before a measure word',
            '两杯茶 liǎng bēi chá, two cups of tea',
          ],
        },
      },
      {
        check: {
          ask: 'How is “one bowl” said? Remember 碗 wǎn is third tone.',
          replies: ['yī wǎn', 'yí wǎn', 'yì wǎn'],
          right: 2,
          why: 'Before a third tone 一 is yì. Yí is only for a fourth tone, as in yí gè.',
        },
      },
      {
        say: 'Next, 本 and 张. 本 counts bound things: books and notebooks. 张 counts flat things: paper, tickets, maps.',
        board: {
          title: 'Books and flat things: 本, 张',
          lines: [
            '本 běn — books: 一本书 yì běn shū',
            '张 zhāng — flat things: paper, tickets, maps',
            '一张票 yì zhāng piào  one ticket',
            '两张纸 liǎng zhāng zhǐ  two sheets of paper',
            '三张地图 sān zhāng dìtú  three maps',
          ],
        },
      },
      { phrase: { text: '我要一本书。', say: 'Wǒ yào yì běn shū. · wuh yow ee bun shoo', means: 'I’d like a book.' } },
      { phrase: { text: '我要两张票。', say: 'Wǒ yào liǎng zhāng piào. · wuh yow lyahng jahng pyow', means: 'I’d like two tickets.' } },
      { speak: { text: '我要两张票。', say: 'Wǒ yào liǎng zhāng piào. · wuh yow lyahng jahng pyow', means: 'I’d like two tickets.' } },
      { say: 'Here is a tip. Learn each noun with its measure word as one chunk: 一本书, 一张票. You learn “yì běn shū” the way you learn a tone.' },
      { say: 'A rule you saw in CHIN 102: “two” is 两 before a measure word, 两杯, 两个. But in numbers like 12 or 22 it stays 二: 十二, 二十二.' },
      {
        check: {
          ask: 'Which sentence asks for two cups of tea?',
          replies: ['我要两杯茶。', '我要二杯茶。', '我要杯两茶。'],
          right: 0,
          why: '两 goes right before the measure word, then the noun. 二杯 sounds wrong, and the order number, measure word, noun never changes.',
        },
      },
      {
        say: 'To ask how many, use 几 jǐ in the number’s place. To point, put 这 zhè (this) or 那 nà (that) there. They use the same slot.',
        board: {
          title: 'Asking and pointing',
          lines: [
            '你要几杯？ Nǐ yào jǐ bēi?  How many cups?',
            '这杯茶 zhè bēi chá  this cup of tea',
            '那本书 nà běn shū  that book',
            '这个 zhège  this one · 那个 nàge  that one',
            '这 / 那 + (number) + measure word + noun',
          ],
        },
      },
      { say: 'Why is a ticket 张? The word means to stretch open or spread out, like a sheet. Think of anything flat: paper, tickets, a table, a map.' },
      { phrase: { text: '你要几杯？', say: 'Nǐ yào jǐ bēi? · nee yow jee bay', means: 'How many cups do you want?' } },
      { say: 'Let us count a few real things now. Come with me to the table, and take your time. A wrong guess here costs nothing.' },
      {
        lab: {
          title: 'Counting what is on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have put out a cup, a bottle, a bowl, a book and a ticket. Count each one the Chinese way.',
          steps: [
            {
              do: 'Pick up two cups of tea',
              ask: 'How do you say “two cups of tea”?',
              replies: ['两个茶 liǎng gè chá', '两杯茶 liǎng bēi chá', '二杯茶 èr bēi chá'],
              right: 1,
              why: 'Tea is counted by its cup, 杯, and “two” is 两 before a measure word. 个 would be understood, but 杯 is right.',
            },
            {
              do: 'Lift three bottles of water',
              ask: 'What do you say for “three bottles of water”?',
              replies: ['三瓶水 sān píng shuǐ', '三杯水 sān bēi shuǐ', '三碗水 sān wǎn shuǐ'],
              right: 0,
              why: 'A bottle is 瓶, so sān píng shuǐ. 杯 is for a cup or glass, and 碗 for a bowl.',
            },
            {
              do: 'Turn the book over on the table',
              ask: 'Which measure word goes with a book?',
              replies: ['张 zhāng', '杯 bēi', '本 běn'],
              right: 2,
              why: '本 is for bound things such as books and notebooks. 张 is for flat sheets, and 杯 is for cups.',
            },
            {
              do: 'Slide the ticket across the table',
              ask: 'A ticket is a flat piece of card. Which word?',
              replies: ['本 běn', '张 zhāng', '碗 wǎn'],
              right: 1,
              why: '张 counts flat things: paper, tickets, maps. A ticket is a flat card, so 一张票.',
            },
            { do: 'Count it all out loud', see: 'You tap each thing as you say it: 一杯茶, 一瓶水, 一碗米饭, 一本书, 一张票. Five different words, one pattern: number, measure word, noun.' },
          ],
          record: 'Pick three objects near you and write the number, measure word and noun for each, in pinyin.',
          after: 'That is the whole trick. Memorize the measure word with its noun, as you do a tone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a measure word, and where does it go? Give two examples.',
          look: ['number', 'noun', 'between', '杯', '本', '张', '个'],
          model: 'A measure word is a counting word that sits between a number and a noun: 两杯茶 (two cups of tea), 一本书 (one book). Chinese needs one almost every time you count.',
        },
      },
      { translate: { ask: 'Type in pinyin: I want two cups of tea.', accept: ['Wǒ yào liǎng bēi chá.', 'wo yao liang bei cha', '我要两杯茶'], hint: 'wǒ yào + two + cup + tea' } },
      { translate: { ask: 'Type in pinyin: one book.', accept: ['yì běn shū', 'yi ben shu', 'yī běn shū', '一本书'], hint: 'one + bound thing + book' } },
      { translate: { ask: 'Type in pinyin: three tickets.', accept: ['sān zhāng piào', 'san zhang piao', '三张票'], hint: 'three + flat thing + ticket' } },
      { listen: { text: '我要两瓶水。', ask: 'What did she order?', replies: ['Two glasses of water', 'Two bottles of water', 'Two bowls of soup'], right: 1, why: 'Liǎng píng shuǐ: two bottles of water. 瓶 is the bottle. A glass would be 杯.' } },
      { listen: { text: '我要一碗汤。', ask: 'What did she order?', replies: ['One cup of tea', 'One bowl of rice', 'One bowl of soup'], right: 2, why: 'Yì wǎn tāng: one bowl of soup. 汤 is soup, and 碗 is the bowl it comes in.' } },
      { speak: { text: '我要一杯茶。', say: 'Wǒ yào yì bēi chá. · wuh yow ee bay chah', means: 'I’ll have a cup of tea.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Number + measure word + noun: 两杯茶, 一本书, 三张票. Chinese needs the middle word.',
      '杯 for cups and glasses, 瓶 for bottles, 碗 for bowls, 本 for books, 张 for flat things; 个 is the fallback.',
      '一 is yí before a fourth tone, yì before the others; “two” is 两 before a measure word.',
      '几 asks how many; 这 and 那 take the same slot as the number.',
    ],
    words: [
      { term: '个 (gè)', means: 'general measure word', say: 'guh (falling)' },
      { term: '杯 (bēi)', means: 'cup, glass (measure word)', say: 'bay (high, level)' },
      { term: '瓶 (píng)', means: 'bottle (measure word)', say: 'peeng (rising)' },
      { term: '碗 (wǎn)', means: 'bowl (measure word)', say: 'wahn (low)' },
      { term: '本 (běn)', means: 'bound things: books (measure word)', say: 'bun (low)' },
      { term: '张 (zhāng)', means: 'flat things: tickets, paper (measure word)', say: 'jahng (high, level)' },
      { term: '两 (liǎng)', means: 'two (before a measure word)', say: 'lyahng (low)' },
      { term: '几 (jǐ)', means: 'how many (a small number)', say: 'jee (low)' },
      { term: '这 (zhè)', means: 'this', say: 'juh (falling)' },
      { term: '那 (nà)', means: 'that', say: 'nah (falling)' },
      { term: '苹果 (píngguǒ)', means: 'apple', say: 'peeng-gwoh' },
      { term: '票 (piào)', means: 'ticket', say: 'pyow (falling)' },
      { term: '地图 (dìtú)', means: 'map', say: 'dee-too' },
    ],
    homework: {
      deed: 'Count ten things around you in Chinese, with the right measure word',
      how: 'Find ten things in your kitchen, bag and desk: cups, bottles, bowls, books, sheets of paper. Write each as number + measure word + noun in pinyin, for example liǎng píng shuǐ. Look up the noun and its measure word in a free dictionary app if you don’t know it. Then say all ten aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin103-3',
    title: 'Money and bargaining: 多少钱?, 块 and 太贵了',
    minutes: 14,
    goals: [
      'Ask a price and understand the answer, from 五毛 to 一百块',
      'Say prices with 块 and drop the last unit',
      'Bargain politely with 太贵了 and 便宜一点',
    ],
    steps: [
      {
        say: 'Time to talk money. China’s currency is the yuan, 元, but out loud everyone says 块 kuài, like “bucks”. Ready to go shopping?',
        board: {
          title: 'Money talk',
          lines: [
            '钱 qián — money',
            '块 kuài — the yuan, spoken (like “bucks”)',
            '毛 máo — a tenth of a yuan (10 máo = 1 kuài)',
            '多少钱？ Duōshao qián?  How much is it?',
          ],
        },
      },
      { phrase: { text: '这个多少钱？', say: 'Zhège duōshao qián? · juh-guh dwoh-shaow chyen', means: 'How much is this one?' } },
      { say: '多少 asks any amount, big or small. Earlier you used 几 for a small count. For prices, 多少钱 is the safe choice.' },
      {
        say: 'You will need numbers up to a hundred. After 十, you just build: 二十一 is two-ten-one. And 100 is 一百, yì bǎi.',
        board: {
          title: 'Numbers for prices',
          lines: [
            '十一 shíyī 11 · 二十 èrshí 20 · 二十五 èrshíwǔ 25',
            '九十九 jiǔshíjiǔ 99 · 一百 yì bǎi 100',
            '120 → 一百二 yì bǎi èr (the 十 is dropped)',
            '2 yuan: 两块 liǎng kuài. But 12: 十二块 shí’èr kuài',
            '22: 二十二块 · 200: 两百块 liǎng bǎi kuài',
          ],
        },
      },
      { say: 'Say shí with a rising, curled sound, then the digit. 十五 is shíwǔ, 15. Don’t confuse it with wǔshí, 50, where the five comes first.' },
      { phrase: { text: '二十五块。', say: 'Èrshíwǔ kuài. · are-shrr-woo kwigh', means: 'Twenty-five yuan.' } },
      { speak: { text: '一百块。', say: 'Yì bǎi kuài. · ee buy kwigh', means: 'One hundred yuan.' } },
      {
        say: 'Small change is easy. Say the yuan, then the next digit, and leave off the unit. 五块五 is five yuan fifty.',
        board: {
          title: 'The last unit is dropped',
          lines: [
            '5.50 → 五块五 wǔ kuài wǔ',
            '2.50 → 两块五 liǎng kuài wǔ',
            '0.50 → 五毛 wǔ máo',
            '12.80 → 十二块八 shí’èr kuài bā',
            'Last digit = 毛, but you don’t say 毛',
          ],
        },
      },
      {
        check: {
          ask: 'The seller says 三块五. How much is that?',
          replies: ['¥35', '¥3.50', '¥0.35'],
          right: 1,
          why: 'Three kuài, then five, which is five máo: ¥3.50. Thirty-five would be 三十五块.',
        },
      },
      { say: 'Shopkeepers add up your things with 一共: “一共十块”, ten yuan altogether. You will hear it at every cash register.' },
      { say: 'To ask for the total yourself, say 一共多少钱？ 一共 yígòng means “altogether”.' },
      { phrase: { text: '一共多少钱？', say: 'Yígòng duōshao qián? · ee-gong dwoh-shaow chyen', means: 'How much is it altogether?' } },
      {
        say: 'Uncle Bao sells his apples by weight. 一斤五块 means five yuan per jīn. A jīn is 500 grams, about 1.1 pounds. Markets use it.',
        board: {
          title: 'Weighing: 斤 jīn',
          lines: [
            '一斤五块 yì jīn wǔ kuài — ¥5 per jīn',
            '斤 jīn = 500 g, about 1.1 pounds',
            '两斤 liǎng jīn = 1 kg',
            '三斤 × 5 = 十五块 shíwǔ kuài',
          ],
        },
      },
      {
        solve: {
          title: 'Three jīn of apples',
          prompt: 'Uncle Bao sells apples at 四块 a jīn (4 yuan per jīn). You buy 3 jīn. How many yuan do you pay?',
          answer: 12,
          unit: 'yuan',
          accept: ['十二', 'shíèr', 'shier', '十二块'],
          hints: ['Multiply the price of one jīn by the number of jīn.', '4 × 3.'],
          solution: 'Each jīn costs 4 yuan and you buy 3. 4 × 3 = 12, so you pay 12 yuan: 十二块, shí’èr kuài.',
          after: 'Twelve yuan, 十二块. You can do market math in Chinese now.',
        },
      },
      {
        say: 'When the price is too high, say so. 太 tài means too or so, and 了 le closes it: 太贵了. Tài guì le. That is too expensive.',
        board: {
          title: '太 … 了 and 便宜',
          lines: [
            '太贵了。 Tài guì le.  That’s too expensive.',
            '贵 guì expensive · 便宜 piányi cheap',
            '便宜一点，好吗？ Piányi yìdiǎn, hǎo ma?',
            '   A little cheaper, okay?',
            '太好了！ tài hǎo le = wonderful!',
          ],
        },
      },
      { phrase: { text: '太贵了。', say: 'Tài guì le. · tigh gway luh', means: 'That’s too expensive.' } },
      { phrase: { text: '便宜一点，好吗？', say: 'Piányi yìdiǎn, hǎo ma? · pyen-yee ee-dyen, how mah', means: 'A little cheaper, okay?' } },
      { speak: { text: '太贵了。', say: 'Tài guì le. · tigh gway luh', means: 'That’s too expensive.' } },
      { speak: { text: '便宜一点，好吗？', say: 'Piányi yìdiǎn, hǎo ma? · pyen-yee ee-dyen, how mah', means: 'A little cheaper, okay?' } },
      {
        say: 'Where to bargain: open markets, small stalls, souvenir shops. Not in supermarkets or restaurants, where prices are fixed. Smile, and keep it friendly.',
        board: {
          title: 'A friendly haggle',
          lines: [
            '1. 这个多少钱？ ask the price',
            '2. 太贵了！便宜一点，好吗？',
            '3. 四块，好吗？ name a price a bit lower',
            '4. 好！ hǎo — it’s a deal',
            '5. 谢谢！ — always, with a smile',
          ],
        },
      },
      { check: {
          ask: 'A friend says 一斤八块, and you buy two jīn. What do you pay?',
          replies: ['¥10', '¥8', '¥16', '¥28'],
          right: 2,
          why: 'Eight yuan per jīn, and 两斤 is two of them: 8 × 2 = 16, so 十六块. ¥8 would be only one jīn.',
        } },
      { say: 'A practical note. Many Chinese shops now take payment by phone, but cash is still legal tender. Carry a little cash, and ask first if you are unsure.' },
      { speak: { text: '四块，好吗？', say: 'Sì kuài, hǎo ma? · suh kwigh, how mah', means: 'Four yuan, okay?' } },
      { say: 'Now you try. Uncle Bao has been selling apples to students for years, and he enjoys a good haggle. Say your lines clearly and smile.' },
      {
        lab: {
          title: 'Bargaining with Uncle Bao',
          at: 2,
          intro: 'Come over to the market stall. Uncle Bao has apples and a price card. Smile first, then haggle.',
          steps: [
            { do: 'Ask the price', see: 'You say 苹果多少钱？ Uncle Bao grins and answers: “一斤五块。” Five yuan for half a kilo.' },
            {
              do: 'Work out the price of three jīn',
              ask: 'At 五块 a jīn, how much are 三斤?',
              replies: ['十块', '十五块', '五十块'],
              right: 1,
              why: '3 × 5 = 15, so 十五块. 十块 would be two jīn, and 五十块 is ten jīn.',
            },
            {
              do: 'Tell him it is too much',
              ask: 'Which line is the friendly haggle?',
              replies: ['便宜了！', '太贵了！便宜一点，好吗？', '多少钱？一共五块。'],
              right: 1,
              why: '太贵了 says it is too expensive, and 便宜一点，好吗 asks nicely. 便宜了 would say “it’s cheap”, the opposite.',
            },
            {
              do: 'Listen to his offer',
              ask: 'He answers 好，四块！ What did he agree to?',
              replies: ['Four yuan a jīn', 'Four apples for five yuan', 'Four jīn free'],
              right: 0,
              why: 'Hǎo, sì kuài: okay, four yuan. He dropped from five to four per jīn.',
            },
            { do: 'Pay and say thanks', see: 'You count out the coins and say 谢谢. He drops in an extra apple and says 不客气, you’re welcome. A good haggle leaves both people smiling.' },
          ],
          record: 'Write your own three-line haggle for something you would like to buy: ask, haggle, thank.',
          after: 'Bargaining is a game, not a fight. You played it well.',
        },
      },
      { note: { prompt: 'Write a three-line haggle at a market for something you want. Use 多少钱, 太贵了 and 便宜一点.', example: '这个多少钱？ 太贵了！便宜一点，好吗？ 好，谢谢！' } },
      { translate: { ask: 'Type in pinyin: How much is this one?', accept: ['Zhège duōshao qián?', 'zhè ge duōshao qián', 'zhege duoshao qian', '这个多少钱'], hint: 'this one + how much + money' } },
      { translate: { ask: 'Type in pinyin: That is too expensive.', accept: ['Tài guì le.', 'tai gui le', 'tài guì', 'zhège tài guì le', '太贵了', '太贵'], hint: 'tài + expensive + le' } },
      { translate: { ask: 'Type in pinyin: twelve yuan.', accept: ['shí’èr kuài', 'shi er kuai', 'shíèr kuài', '十二块', 'shí’èr yuán', '十二元'], hint: 'ten-two + kuài' } },
      { listen: { text: '十五块。', ask: 'How much did she say?', replies: ['¥50', '¥5', '¥15'], right: 2, why: 'Shíwǔ kuài is ten-five, 15. Fifty would be wǔshí, and five is just wǔ.' } },
      { listen: { text: '太贵了，便宜一点。', ask: 'What did the customer say?', replies: ['It is cheap', 'It is too expensive; cheaper, please', 'How much is it?'], right: 1, why: 'Tài guì le is “too expensive”, and piányi yìdiǎn asks for a lower price. The customer is haggling.' } },
      { pause: PAUSE },
    ],
    recap: [
      '多少钱？ asks the price. In speech yuan are 块, and the last unit is dropped: 五块五.',
      'After 十 you just build the number: 二十五, 九十九, 一百. Two is 两块 but twelve is 十二块.',
      '太贵了 means too expensive; 便宜一点，好吗？ asks for a lower price politely.',
      'Bargain at markets and stalls, never in fixed-price shops, and always end with 谢谢.',
    ],
    words: [
      { term: '钱 (qián)', means: 'money', say: 'chyen (rising)' },
      { term: '块 (kuài)', means: 'yuan, spoken (like “bucks”)', say: 'kwigh (falling)' },
      { term: '毛 (máo)', means: 'a tenth of a yuan', say: 'mow (rising)' },
      { term: '多少 (duōshao)', means: 'how much; how many', say: 'dwoh-shaow' },
      { term: '一共 (yígòng)', means: 'altogether', say: 'ee-gong' },
      { term: '贵 (guì)', means: 'expensive', say: 'gway (falling)' },
      { term: '便宜 (piányi)', means: 'cheap', say: 'pyen-yee' },
      { term: '太 (tài)', means: 'too; so', say: 'tigh (falling)' },
      { term: '一点 (yìdiǎn)', means: 'a little', say: 'ee-dyen' },
      { term: '斤 (jīn)', means: '500 grams (about 1.1 lb)', say: 'jeen (high, level)' },
      { term: '百 (bǎi)', means: 'hundred', say: 'buy (low)' },
      { term: '好吗 (hǎo ma)', means: 'okay?', say: 'how mah' },
    ],
    homework: {
      deed: 'Say ten real prices out loud in Chinese, then haggle with a friend',
      how: 'Take a receipt, a menu or an online store and read ten prices aloud as 块 and the last digit: $3.50 becomes sān kuài wǔ (dollars work the same way for practice). Then haggle with a friend for a pretend item, using the five steps from the board. Swap roles and do it twice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin103-4',
    title: 'Asking for help: 请问, 可以吗? and A-not-A questions',
    minutes: 14,
    goals: [
      'Get a stranger’s attention with 请问',
      'Ask permission with 可以 … 吗',
      'Ask a yes-or-no question with an A-not-A pattern',
    ],
    steps: [
      {
        say: 'People are happy to help when you ask well. Today: how to open a question, ask permission, and ask a clear yes-or-no.',
        board: {
          title: 'Asking for help',
          lines: [
            '请问 qǐngwèn — excuse me, may I ask…',
            '可以 … 吗？ kěyǐ … ma? — may I… ? can I… ?',
            'A-not-A: 要不要？ 有没有？ — yes or no',
            'Short, polite and clear gets help',
          ],
        },
      },
      { say: '请问 literally means “please ask”. You say it to a stranger before the question. It is for asking, not for squeezing past someone on a bus.' },
      { phrase: { text: '请问，这个多少钱？', say: 'Qǐngwèn, zhège duōshao qián? · cheeng-wun, juh-guh dwoh-shaow chyen', means: 'Excuse me, how much is this?' } },
      { speak: { text: '请问，这个多少钱？', say: 'Qǐngwèn, zhège duōshao qián? · cheeng-wun, juh-guh dwoh-shaow chyen', means: 'Excuse me, how much is this?' } },
      { say: 'A polite stranger is a good teacher. If they answer too fast, you now have the tools to ask again. That is coming at the end of the lesson.' },
      { say: 'Say wèn with a quick fall. Then pause a little before the question. That tiny pause makes strangers turn toward you.' },
      { phrase: { text: '请问，你说英语吗？', say: 'Qǐngwèn, nǐ shuō Yīngyǔ ma? · cheeng-wun, nee shwoh eeng-yew mah', means: 'Excuse me, do you speak English?' } },
      {
        say: '可以 kěyǐ means may, or is it possible. Put it before the verb, and 吗 at the end: 我可以拍照吗？ May I take a photo?',
        board: {
          title: '可以 … 吗 — may I … ?',
          lines: [
            '我可以拍照吗？ Wǒ kěyǐ pāizhào ma?',
            '   May I take a photo?',
            '可以。 Kěyǐ.  Yes, you may.',
            '不可以。 Bù kěyǐ.  No, you may not.',
            '可以 + verb + 吗: permission, or possibility',
          ],
        },
      },
      { phrase: { text: '我可以拍照吗？', say: 'Wǒ kěyǐ pāizhào ma? · wuh kuh-yee pie-jow mah', means: 'May I take a photo?' } },
      { speak: { text: '可以给我一杯水吗？', say: 'Kěyǐ gěi wǒ yì bēi shuǐ ma? · kuh-yee gay wuh ee bay shway mah', means: 'Could you give me a glass of water?' } },
      { say: 'You may also hear a lighter answer: 行 xíng, “okay, sure”, and 不行 bù xíng, “no, can’t”. And 没问题, méi wèntí, “no problem”, is everywhere.' },
      {
        check: {
          ask: 'Which sentence asks “May I have a bowl of rice?”',
          replies: ['我可以吗给你一碗米饭', '可以我给一碗米饭吗？', '可以给我一碗米饭吗？'],
          right: 2,
          why: '可以 + verb + the thing + 吗. 可以给我一碗米饭吗: could you give me a bowl of rice? The 吗 closes the question.',
        },
      },
      { say: 'Now you have two ways to ask. One uses 吗. One says the verb twice. Both are everyday Chinese. You will hear the second one constantly.' },
      {
        say: 'Chinese has another yes-or-no question. Say the verb, then 不, then the verb again: 你要不要？ Do you want it, or not?',
        board: {
          title: 'A-not-A questions',
          lines: [
            '你要不要？ Nǐ yào bu yào?  Want it, or not?',
            '这个贵不贵？ Zhège guì bu guì?  Is this expensive?',
            '你有没有？ Nǐ yǒu méiyǒu?  Do you have one?',
            '你是不是学生？ Nǐ shì bu shì xuésheng?',
            '有 → 有没有, never 有不有',
          ],
        },
      },
      { say: 'Answer by repeating the verb: 要 or 不要, 贵 or 不贵, 有 or 没有. And never add 吗: 你要不要吗？ is wrong. One question marker only.' },
      { say: 'A 吗 question can lean toward yes, like English “You want tea?” An A-not-A question stays even-handed: “which is it?”' },
      { check: {
          ask: 'Which question means “Do you have a schoolbag?” (书包 shūbāo) as an A-not-A question?',
          replies: ['你有不有书包？', '你有书包不有？', '你有没有书包？', '你有书包没有吗？'],
          right: 2,
          why: 'The negative of 有 is 没有, so the A-not-A form is 有没有: 你有没有书包？ 有不有 is never said.',
        } },
      { phrase: { text: '你要不要茶？', say: 'Nǐ yào bu yào chá? · nee yow boo yow chah', means: 'Do you want tea, or not?' } },
      { speak: { text: '你们有没有菜单？', say: 'Nǐmen yǒu méiyǒu càidān? · nee-mun yoh may-yoh tsigh-dahn', means: 'Do you have a menu?' } },
      { say: 'Let’s practice with a real person. Xiaoyu is shy, but she is happy to help anyone who asks politely. Walk over to her desk.' },
      {
        lab: {
          title: 'Asking Xiaoyu for help',
          at: 1,
          intro: 'Come to the brush desk. Xiaoyu is practicing characters, and you would like her help. Ask the right way.',
          steps: [
            { do: 'Get her attention', see: 'You say “请问…” and she looks up with a smile: “你好！” Starting with 请问 tells a stranger that a polite question is coming.' },
            {
              do: 'Hear her question',
              ask: 'Xiaoyu asks 你要不要写字？ What is she asking?',
              replies: ['Do you want to write characters?', 'Where is the paper?', 'Did you write them already?'],
              right: 0,
              why: 'Yào bu yào is want-or-not, an A-not-A question. 写字 means to write characters. She is inviting you to try.',
            },
            {
              do: 'Answer her with the verb',
              ask: 'You do want to. What is the neatest answer?',
              replies: ['是。 Shì.', '要吗？ Yào ma?', '要。 Yào.'],
              right: 2,
              why: 'Repeat the verb: 要 for yes, 不要 for no. No one word means “yes” to every question; 是 only answers questions about “to be”.',
            },
            {
              do: 'Ask her for help with a stroke',
              ask: 'Which sentence asks “Can you help me?”',
              replies: ['你要帮我吗？', '你帮我了吗？', '你可以帮我吗？'],
              right: 2,
              why: '可以 asks if it is possible: 你可以帮我吗. 你要帮我吗 asks if she wants to, and 你帮我了吗 asks if she already did.',
            },
            { do: 'Thank her', see: 'She says 没问题！ — no problem. You say 谢谢 and she answers 不客气. Three small phrases, and someone has just helped you.' },
          ],
          record: 'Write one polite request you could make of a stranger tomorrow, starting with 请问 or 可以.',
          after: 'Good manners work in every language. A short, polite question is a gift to the person who answers it.',
        },
      },
      {
        say: 'One more help kit. When you do not understand, do not freeze. Say so. People will usually slow down for you.',
        board: {
          title: 'When you don’t understand',
          lines: [
            '我不懂。 Wǒ bù dǒng.  I don’t understand.',
            '请再说一遍。 Qǐng zài shuō yí biàn.  Say it once more.',
            '请说慢一点。 Qǐng shuō màn yìdiǎn.  Slower, please.',
            '我会说一点中文。 Wǒ huì shuō yìdiǎn Zhōngwén.',
            '   I speak a little Chinese.',
          ],
        },
      },
      { phrase: { text: '请再说一遍。', say: 'Qǐng zài shuō yí biàn. · cheeng dzigh shwoh ee byen', means: 'Please say it once more.' } },
      { speak: { text: '请说慢一点。', say: 'Qǐng shuō màn yìdiǎn. · cheeng shwoh mahn ee-dyen', means: 'Please speak a little slower.' } },
      {
        explain: {
          ask: 'In your own words: how does an A-not-A question work, and how do you answer one?',
          look: ['verb', '不', 'answer', 'repeat', '吗'],
          model: 'Say the verb, then 不, then the verb again: 你要不要？ You answer by repeating the verb, 要 or 不要. You never add 吗 to it.',
        },
      },
      { translate: { ask: 'Type in pinyin: Excuse me, do you speak English?', accept: ['Qǐngwèn, nǐ shuō Yīngyǔ ma?', 'qingwen ni shuo yingyu ma', '请问你说英语吗', 'Qǐngwèn, nǐ huì shuō Yīngyǔ ma?', '请问你会说英语吗', '你会说英语吗'], hint: 'qǐngwèn + you + speak + English + ma' } },
      { translate: { ask: 'Type in pinyin: Do you want it, or not?', accept: ['Nǐ yào bu yào?', 'nǐ yào bú yào', 'ni yao bu yao', '你要不要', 'yào bu yào'], hint: 'yào + bu + yào' } },
      { translate: { ask: 'Type in pinyin: May I take a photo?', accept: ['Wǒ kěyǐ pāizhào ma?', 'kěyǐ pāizhào ma', 'wo keyi paizhao ma', '可以拍照吗', '我可以拍照吗', 'wǒ kěyǐ pāi zhàopiàn ma', '我可以拍照片吗'], hint: 'wǒ + may + take a photo + ma' } },
      { listen: { text: '你们有没有菜单？', ask: 'What is she asking?', replies: ['Do you have a menu?', 'Do you want the menu?', 'May I see the bill?'], right: 0, why: 'Yǒu méiyǒu is the A-not-A form of 有: have or not? She wants to know whether you have a menu.' } },
      { listen: { text: '请说慢一点。', ask: 'What did the customer ask?', replies: ['Say it again', 'Speak English', 'Speak more slowly'], right: 2, why: 'Màn is slow, and yìdiǎn is a little. Qǐng shuō màn yìdiǎn: please speak a little more slowly.' } },
      { pause: PAUSE },
    ],
    recap: [
      '请问 opens a polite question to a stranger: 请问，这个多少钱？',
      '可以 + verb + 吗 asks permission or possibility. Answer 可以, 不可以, or the lighter 行 and 没问题.',
      'An A-not-A question says the verb twice with 不 between: 要不要, 有没有. Answer with the verb, and never add 吗.',
      'When lost, say 我不懂 or 请说慢一点. Asking is not a weakness, it is the lesson.',
    ],
    words: [
      { term: '请问 (qǐngwèn)', means: 'excuse me, may I ask', say: 'cheeng-wun' },
      { term: '可以 (kěyǐ)', means: 'may; can; it’s possible', say: 'kuh-yee' },
      { term: '拍照 (pāizhào)', means: 'to take a photo', say: 'pie-jow' },
      { term: '帮 (bāng)', means: 'to help', say: 'bahng (high, level)' },
      { term: '说 (shuō)', means: 'to speak, to say', say: 'shwoh (high, level)' },
      { term: '慢 (màn)', means: 'slow', say: 'mahn (falling)' },
      { term: '再 (zài)', means: 'again; then', say: 'dzigh (falling)' },
      { term: '一遍 (yí biàn)', means: 'one time through', say: 'ee byen' },
      { term: '懂 (dǒng)', means: 'to understand', say: 'dohng (low)' },
      { term: '会 (huì)', means: 'can; to know how to', say: 'hway (falling)' },
      { term: '英语 (Yīngyǔ)', means: 'English (language)', say: 'eeng-yew' },
      { term: '没问题 (méi wèntí)', means: 'no problem', say: 'may wun-tee' },
    ],
    homework: {
      deed: 'Ask five real questions in Chinese: 请问, 可以 … 吗, and A-not-A',
      how: 'Write five questions you could really ask: one with 请问, two with 可以 … 吗 and two A-not-A (要不要, 有没有, 贵不贵). Say each aloud. Then ask one of them to a real person in Chinese: a friend, a classmate, a Chinese-speaking neighbor, or a language-exchange partner.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A waiter asks 你要什么？ and you want tea. Which answer is the most natural and polite?',
    replies: ['茶要我。', '我是茶。', '我想喝茶。', '我想茶。'],
    right: 2,
    why: '想 needs a verb: 我想喝茶. 我想茶 would mean “I miss tea”, and 我是茶 says “I am tea”.',
  },
  {
    ask: 'What does 我想妈妈 mean?',
    replies: ['I miss my mom.', 'I want to be my mom.', 'I want a mom.', 'My mom wants me.'],
    right: 0,
    why: '想 before a noun means to miss or think of. That is why ordering needs a verb: 想吃, 想喝.',
  },
  {
    ask: 'Which is the correct way to say “two bowls of soup”?',
    replies: ['两个汤', '二碗汤', '两杯汤', '两碗汤'],
    right: 3,
    why: 'Soup comes in a 碗, a bowl, and “two” is 两 before a measure word: 两碗汤, liǎng wǎn tāng.',
  },
  {
    ask: 'You want three train tickets. Which measure word does 票 take?',
    replies: ['本 běn', '张 zhāng', '杯 bēi', '瓶 píng'],
    right: 1,
    why: 'Tickets are flat, and 张 counts flat things: paper, tickets, maps. 三张票, sān zhāng piào.',
  },
  {
    ask: 'The seller says 三块五. How much do you pay?',
    replies: ['¥35', '¥0.35', '¥3.50', '¥350'],
    right: 2,
    why: 'Three kuài and five máo: ¥3.50. The last unit is dropped, so you do not say 毛.',
  },
  {
    ask: 'Apples cost 五块 a jīn. How much are 四斤 (four jīn)?',
    replies: ['二十块', '九块', '四十五块', '五十四块'],
    right: 0,
    why: '4 × 5 = 20, so 二十块. A jīn is half a kilo, and the price is per jīn.',
  },
  {
    ask: 'At a market stall you want to haggle politely. Which line fits best?',
    replies: ['便宜了，谢谢！', '不要，再见！', '多少钱？一共十块。', '太贵了，便宜一点，好吗？'],
    right: 3,
    why: '太贵了 says it is too expensive, and 便宜一点，好吗 asks nicely for a lower price. 便宜了 would say “it’s cheap”.',
  },
  {
    ask: 'Which is a correct A-not-A question for “Do you want it, or not?”',
    replies: ['你要不要吗？', '你要不要？', '你不要要？', '你要吗不要？'],
    right: 1,
    why: 'Verb, 不, verb again: 你要不要. It never takes 吗, which is a different way of asking.',
  },
  {
    ask: 'Someone asks 你有没有菜单？ and you have one. What is the cleanest way to say yes?',
    replies: ['有。', '是。', '不有。', '有没有。'],
    right: 0,
    why: 'Answer an A-not-A question by repeating its verb: 有. The negative of 有 is 没有, never 不有.',
  },
  {
    ask: 'You want to ask “May I take a photo?” politely. Which sentence is right?',
    replies: ['拍照我吗可以？', '我拍照要吗？', '我可以拍照吗？', '我可以不可以拍照吗？'],
    right: 2,
    why: '可以 comes before the verb, and 吗 closes the question: 我可以拍照吗. The last one doubles the question marker, which sounds wrong.',
  },
];
